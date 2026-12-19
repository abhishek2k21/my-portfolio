---
title: File storage
slug: file-storage
section: system-design
description: A 10 MB file with a 4 MB chunk size requires 3 chunks. Delta sync uploads only the 1 changed chunk out of 4.
tags: [chunks, blob, delta]
code: none
---

## Why it matters

Re-uploading an entire file after a tiny edit makes a shared drive feel slow even though only one slice changed. An interviewer asks you to design a cloud drive. In production, the metadata row holding the file name and the large raw bytes live in separate stores because metadata changes frequently while bytes are large and immutable. In this lesson, a `10,000,000`-byte (10 MB) file with a `4,000,000`-byte (4 MB) chunk size requires `3` chunks.

## Definition

File storage splits each file into fixed-size chunks so a small edit never forces a full-file re-upload. A metadata row in a relational database stores the owner, file name, ordered chunk IDs, and version, while raw bytes live in blob storage. Delta sync compares local chunk hashes against remote hashes and uploads only the chunks that differ.

Metadata writes and blob uploads are separate network calls. Never publish a chunk ID into metadata before the blob `PUT` succeeds — otherwise readers hit missing bytes and see a broken file. When two clients edit offline and both arrive with a new version, never silently drop one; preserve both or create a conflict copy.

| | Metadata row | Blob chunk |
| --- | --- | --- |
| What it is | Owner, name, chunk IDs, version | Raw bytes of one file slice |
| Size | Small DB row (~500 B) | Up to 4,000,000 bytes in this lesson |
| How it changes | Update one chunk ID and version | Re-upload only the changed chunk |
| Common pitfall | Publishing ID before blob put | Uploading the whole file on one edit |

## Example

Brute is re-uploading the entire 10 MB file on every small edit, or storing raw file bytes inside a database BLOB column. This wastes bandwidth and slows down database backups and replication.

Better splits the file into 4 MB chunks (`ceil(10M / 4M) = 3` chunks) in blob storage, but re-uploads all chunks on edit or commits metadata before the blob upload finishes.

Optimal combines 4 MB chunking with delta sync (hash comparison), pre-signed blob upload first, and an optimistic-locked metadata commit afterward.

:::diagram
title: One changed chunk goes up
caption: The client uploads only the changed chunk to the blob store, and the metadata row publishes the new version only after the put succeeds.
lane: client | metadata row | blob store
:::

The metadata schema separates file versions from their ordered chunk manifests:

```sql illustrative
CREATE TABLE files (
  file_id     UUID PRIMARY KEY,
  owner_id    UUID NOT NULL,
  name        TEXT NOT NULL,
  version     INT NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL
);

CREATE TABLE file_chunks (
  file_id     UUID REFERENCES files(file_id),
  chunk_index INT NOT NULL,
  chunk_hash  TEXT NOT NULL,
  blob_key    TEXT NOT NULL,
  PRIMARY KEY (file_id, chunk_index)
);
```

The delta sync manifest exchange between client and metadata service looks like this:

```json
{
  "file_id": "f_101",
  "base_version": 3,
  "local_hashes": ["h1", "h9", "h3", "h4"],
  "remote_hashes": ["h1", "h2", "h3", "h4"],
  "upload_required_indexes": [1]
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Chunk count | 10,000,000 B file / 4,000,000 B chunk | 3 chunks (2 full + 1 partial 2 MB) |
| Delta upload | 4 chunks, 1 hash differs (`h9 != h2`) | 1 chunk uploaded (75% bandwidth saved) |
| Metadata row size | 500 B per file | 5 GB for 10M files |
| Upload latency (1 chunk) | 4 MB over 40 Mbps link | ~800 ms vs ~2,000 ms full file |

## Dry run

Suppose a user edits a 10 MB file so chunk index 1 changes hash from `h2` to `h9`. The client sends `local_hashes` to the metadata service. Comparing against `remote_hashes`, the server asks for only index `1`. The client uploads chunk `h9` to blob storage via `PUT` first. Once `200 OK` returns, the client commits the metadata update with `base_version: 3`; `files.version` advances to `4` and `file_chunks` index `1` points to `h9`.

## Common mistakes

- Re-uploading the entire 10 MB file when only one chunk changed.
- Publishing a chunk ID into metadata before the blob `PUT` completes.
- Silently overwriting one user's offline edit in a last-write-wins race.
- Assuming 2 chunks can hold 10,000,000 bytes (2 chunks hold only 8,000,000 bytes).

## Summary

- **Chunking.** Using `(bytes + chunk - 1) / chunk`, a 10 MB file with 4 MB chunks requires 3 chunks.
- **Delta sync.** Comparing local and remote chunk hashes uploads only modified chunks.
- **Dual storage.** Small mutable metadata rows live in SQL; large immutable bytes live in blob storage.
- **Put before publish.** Upload the blob first, then commit the chunk ID and new version in metadata.
- **Offline conflicts.** Queue changed chunks offline and preserve conflict copies on version mismatch.

## Practice

1. Why do 10,000,000 bytes with a 4,000,000-byte chunk size require 3 chunks instead of 2?

:::answer
Two chunks hold only 8,000,000 bytes. The remaining 2,000,000 bytes require a third partial chunk, which the ceiling formula `(bytes + chunk - 1) / chunk` computes.
:::

2. If local hashes are `[1, 9, 8, 4]` and remote hashes are `[1, 2, 3, 4]`, how many chunks are uploaded?

:::answer
2 chunks (index 1 and index 2), because only those two positions differ from the remote manifest.
:::

3. Why must the blob `PUT` succeed before committing the metadata row?

:::answer
If metadata commits first and the blob `PUT` fails, readers request a missing chunk and see a corrupt file. The reverse failure only leaves an orphan blob that background GC can remove.
:::

## Interview Q&A

:::qa
How is the chunk count of 3 calculated?
---
A 10,000,000-byte file divided by a 4,000,000-byte chunk gives 2 in integer division, dropping the 2,000,000-byte tail. The ceiling formula `(bytes + chunk - 1) / chunk` gives `13,999,999 / 4,000,000 = 3` chunks.
:::

:::qa
Why does delta sync avoid sending the whole file?
---
Each chunk has a cryptographic hash fingerprinting its bytes. The client uploads only chunks whose local hash differs from the remote manifest, reusing all unchanged chunks.
:::

:::qa
Why separate metadata rows from blob storage?
---
Metadata is small and queried or updated frequently by name, owner, and version, fitting a relational database. Raw bytes are large and immutable, fitting low-cost object storage.
:::

:::qa
Why is put-before-publish critical?
---
Blob upload and metadata commit are separate calls. Uploading the blob first guarantees no dangling pointers; if the metadata commit later fails, background garbage collection cleans up the orphan blob.
:::

:::qa
How do you handle offline edits and conflicts?
---
An offline client queues modified chunks locally and uploads them on reconnect. If the server's `base_version` has already advanced, the system preserves a conflict copy instead of silently overwriting.
:::

:::qa
How do pre-signed URLs scale uploads?
---
Instead of proxying 4 MB chunks through application servers, the metadata service issues a short-lived pre-signed URL so the client streams bytes directly to object storage.
:::

:::qa
What is the benefit of content-addressable storage (CAS)?
---
Keying blobs by their SHA-256 hash lets different files or versions share identical chunks via deduplication, reducing total storage footprint.
:::

:::qa
How are orphan blobs cleaned up?
---
A periodic garbage-collection job identifies blobs not referenced by any active metadata version and deletes them after a safety grace period (such as 24 hours).
:::

:::qa
What is the trade-off in choosing chunk size?
---
Chunks that are too small (e.g., 64 KB) bloat metadata tables and HTTP overhead. Chunks that are too large (e.g., 64 MB) waste bandwidth on small edits. 4 MB is a balanced default.
:::

:::qa
In what order should compression and encryption run?
---
Compress before encrypting on the client. Encrypted output looks random and cannot be compressed effectively, whereas compressing first reduces upload bytes.
:::

:::qa
How do you download large files without exhausting memory?
---
The reader fetches the ordered chunk IDs from metadata and streams each chunk sequentially to the client rather than buffering the entire file in RAM.
:::

:::qa
How does optimistic locking prevent lost metadata updates?
---
The SQL update checks `WHERE file_id = $1 AND version = $2`. If two clients race on version 3, one succeeds and the other gets `0 rows updated`, triggering a conflict flow.
:::

:::qa
Does renaming a file re-upload any chunks?
---
No. Renaming updates only the `name` column and `version` in the metadata row; `file_chunks` and blob storage remain untouched.
:::

:::qa
How are real-time sync updates pushed to other devices?
---
After a metadata commit, the server publishes an invalidation event over WebSockets or long-polling so connected clients fetch the new manifest.
:::

:::qa
How do you keep deletes safe when chunks are deduplicated?
---
Use reference counting or mark-and-sweep garbage collection so deleting one file never removes a shared chunk still referenced by another file version.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
2. [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html)
3. [PostgreSQL transactions and locking](https://www.postgresql.org/docs/current/mvcc-intro.html)
4. [HTTP Range requests (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-range-requests)
5. [MDN HTTP conditional requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
6. [Redis Pub/Sub notifications](https://redis.io/docs/latest/develop/pubsub/)

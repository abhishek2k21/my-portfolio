---
title: "Object and blob storage"
slug: object-storage
section: system-design
description: "A 25,000,000-byte file with 8,000,000-byte parts requires 4 parts, and a presigned URL issued at second 100 with 60s TTL has 10 seconds left at second 150."
tags: ["object","blob","presign"]
code: none
---

## Why it matters

A student uploads a fee receipt photo or PDF: the file is large, and the storage account key must never sit in the browser. An object store keeps each file as an immutable blob plus metadata, so you never edit one byte in the middle like a block disk. A presigned URL grants short-lived upload permission (`issued = 100s, TTL = 60s` -> `10s` left at second `150`), and multipart upload splits `25,000,000` bytes into `8,000,000`-byte parts, requiring `4` parts.

## Definition

An object pairs a raw blob (bytes) with metadata (`key`, `size`, `content-type`, `etag`). The ETag is a fingerprint of the bytes that changes whenever the object is replaced. Object stores do not support in-place middle-byte edits; a new `PUT` on the same key replaces the entire object.

A presigned URL is a cryptographically signed temporary permission scoped to one key, action (`PUT`/`GET`), and expiry (`issued + ttl`). If an upload stalls past expiry (`160s`), the client must request a fresh presign. Multipart upload splits large files into independent parts so a single failure retries only that part. Lifecycle rules move aging objects to cheaper cold tiers, and CDNs cache hot blobs at the edge while queryable metadata lives in a database.

| | Block disk | File share | Object store |
| --- | --- | --- | --- |
| What it is | Sectors by byte offset | Path and byte range | Whole blob by key + metadata |
| Byte edits | In-place middle byte | Byte-range writes | Full object replacement on `PUT` |
| Metadata | Managed by filesystem | Name and size on path | Key, size, content-type, ETag |
| When to use | Database storage volumes | Shared office folders | Receipt photos, PDFs, videos, backups |

## Example

Brute is embedding the storage account key in browser JavaScript or uploading 25 MB in a single non-resumable `PUT`: a leaked key exposes the entire bucket, and a network drop at 90% forces a full 25 MB retry.

Better is proxying the 25 MB upload through application servers: the account key stays private, but app-tier memory and network bandwidth are wasted relaying blobs.

Optimal pairs a short-lived presigned URL (`TTL = 60s`) with multipart upload (`ceil(25,000,000 / 8,000,000) = 4` parts) so the browser streams directly to object storage and retries only failed parts.

:::diagram
title: The browser puts the blob through a presign
caption: The browser receives a short-lived presigned URL and uploads multipart blob data directly to object storage without holding the account key.
lane: browser | presign | object store | blob
:::

The browser uploads part 4 directly to object storage using the presigned URL:

```http
PUT /receipts/stu_17/fee.pdf?partNumber=4&uploadId=up_99&X-Amz-Expires=60 HTTP/1.1
Host: s3.example.amazonaws.com
Content-Length: 1000000
Content-Type: application/pdf
```

The presign timing and multipart sizing contract in JSON:

```json
{
  "key": "receipts/stu_17/fee.pdf",
  "size_bytes": 25000000,
  "part_size_bytes": 8000000,
  "total_parts": 4,
  "presign_issued_sec": 100,
  "presign_ttl_sec": 60,
  "checked_at_sec": 150,
  "seconds_remaining": 10
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Multipart count | `ceil(25,000,000 / 8,000,000)` B | `4` parts (3 × 8 MB + 1 × 1 MB) |
| Exact 2-part file | `16,000,000 / 8,000,000` B | `2` parts (0 remainder) |
| Presign expiry time | Issued at `100s` + TTL `60s` | Expires at `160s` |
| Remaining TTL at 150s | `160s - 150s` | `10s` remaining (`161s` -> rejected) |
| App bandwidth saved | Direct browser-to-store upload | `25 MB` offloaded from app tier |

## Dry run

Suppose student `stu_17` uploads a `25,000,000`-byte PDF receipt. At `t = 100s`, the backend issues a presigned URL with a `60s` TTL (expiring at `t = 160s`), without exposing any storage account keys to the browser. The client splits the file into `8,000,000`-byte parts: `3` parts hold `24,000,000` bytes, so the remaining `1,000,000` bytes require part `4`. At `t = 150s`, the client `PUT`s part `4` — with `160 - 150 = 10s` left, the store accepts the part, assembles the multipart object, and returns a fresh `ETag` fingerprint.

## Common mistakes

- Trying to edit a single byte in the middle of a blob; object stores replace the entire object on `PUT`.
- Shipping the storage account key to browser code instead of issuing short-lived presigned URLs.
- Calling a presigned URL expired at second `150` when `100 + 60 = 160s` leaves `10s`.
- Answering `3` parts for `25,000,000` bytes at `8,000,000` per part; `3` parts hold only `24,000,000`.
- Treating a CDN as the source for queryable metadata; structured queries belong in a database.

## Summary

- **Object model.** An object combines raw blob bytes with metadata (`key`, `size`, `content-type`, `etag`).
- **Full replace.** Middle bytes never edit in place; a new `PUT` on the same key replaces the whole object.
- **Presigned URLs.** Issued at `100s` with `60s` TTL, the URL expires at `160s` and has `10s` left at `150s`.
- **Multipart math.** `(25,000,000 + 8,000,000 - 1) / 8,000,000 = 4` parts, allowing per-part retries.
- **Storage + DB.** CDNs cache blobs, lifecycle rules move cold objects, and relational/NoSQL DBs handle metadata queries.

## Practice

1. With `25,000,000` bytes and an `8,000,000`-byte part size, why are `4` parts required instead of `3`, and how many parts does `16,000,000` bytes need?

:::answer
Three parts hold only `24,000,000` bytes, so the remaining `1,000,000` bytes require a fourth part (`ceil = 4`). A `16,000,000`-byte file divides evenly by `8,000,000`, requiring exactly `2` parts.
:::

2. If a presigned URL is issued at second `100` with a `60s` TTL, what happens at second `150` and second `161`?

:::answer
The URL expires at `100 + 60 = 160s`. At second `150`, `10` seconds remain so the upload succeeds; at second `161`, remaining time is `-1s` and the object store rejects it with `403 Forbidden`.
:::

3. Why should you not run "find all receipts over 500 for student 17" directly against object storage?

:::answer
Object storage is optimized for get-by-key lookups, not secondary-attribute filtering. Store searchable attributes in a database, query for the matching keys, and then fetch the blobs from object storage.
:::

## Interview Q&A

:::qa
Why does an object store disallow editing one byte in the middle?
---
Object stores manage immutable blobs under keys with replication and erasure coding. Even a single-byte change would require rewriting the underlying blob, so the API exposes full-object `PUT` replacement that generates a new `ETag`.
:::

:::qa
How do presigned URLs improve both security and scalability?
---
The browser never receives the master account key; it gets only a scoped, short-lived signed URL (`TTL = 60s`). In addition, bytes flow directly from the browser to object storage, offloading bandwidth and memory from app servers.
:::

:::qa
Why is multipart upload essential for large files?
---
Splitting a 25 MB or 5 GB file into `8 MB` parts lets the client upload parts in parallel and retry only a single failed part on a network drop instead of restarting the entire file.
:::

:::qa
How do you prevent stale CDN reads when an object is updated?
---
Prefer immutable versioned keys (such as `receipt-v2.pdf`) or content-hashed keys rather than overwriting the same key, or trigger CDN invalidation whenever the object's `ETag` changes.
:::

:::qa
How do lifecycle policies reduce object storage costs?
---
Automated lifecycle rules transition rarely accessed receipts or logs after 30 or 90 days into cheaper cold storage tiers (such as S3 Glacier) while keeping the same object key.
:::

:::qa
How do you handle an incomplete multipart upload if the client drops mid-way?
---
Parts that already uploaded remain staged in object storage until a `CompleteMultipartUpload` call assembles them. Configure a bucket lifecycle abort rule (e.g., abort incomplete multipart uploads after 7 days) so abandoned parts do not accumulate silent storage charges.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
2. [Amazon S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
3. [Amazon S3 lifecycle management](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
4. [HTTP ETag header (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-etag)
5. [MDN HTTP conditional requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
6. [PostgreSQL metadata indexing](https://www.postgresql.org/docs/current/indexes-intro.html)

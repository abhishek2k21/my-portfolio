---
title: File storage
slug: file-storage
section: system-design
description: 10_000_000 bytes with a 4_000_000 byte chunk need 3 chunks. One of four hashes is uploaded.
tags: [chunks, blob, delta]
template: concept
code: java
---

## Why it matters

A small edit that uploads the whole file again makes a shared drive feel slow, even though only one piece changed. An interviewer asks for a drive. This lesson is our own model, and it is not the inside of a product. Where you'll see this in a real job: the row that holds the name and the large bytes live in different places, because the row changes often and the bytes are large. In this lesson the file is 10_000_000 bytes and the chunk is 4_000_000, so three chunks are required. Two chunks hold only 8_000_000. This is not a measured upload time from a product.

## Definition

File storage is a shared drive where a file is split into chunks, so a small edit does not upload the whole file again. The metadata row keeps the owner, the name, the chunk ids, and the version, and that row lives in a database. The bytes live in blob storage. Delta sync compares local hashes with remote hashes and sends only the chunk that differs. A conflict happens when two clients edit offline and both arrive with a new version. Do not quietly drop one version.

Think of a photo album. One photo changed, so the whole album does not travel again. Only that photo goes, and the list in the album gets a new number for it.

A tiny example: 10_000_000 bytes with a 4_000_000 byte chunk needs 3 chunks, because 2 chunks hold only 8_000_000. Hashes 1, 2, 3, 4 and hashes 1, 9, 3, 4 differ in one place, so one chunk goes up.

## How it works

### Why the count is three

`ChunkCount` sets bytes to 10000000 and the chunk to 4000000. The print is 3. The formula is `(bytes + chunk - 1) / chunk`. Both values are ints, so the remainder of a division is dropped. A plain 10000000 / 4000000 in integer division is 2, and that count is short, because the leftover still needs a chunk. Adding chunk minus one pushes a partial last piece into the next whole number. 10000000 + 4000000 - 1 is 13999999. Divide that by 4000000 and the result is 3.

Two full chunks hold 8_000_000 bytes. The file is 10_000_000. The gap is 2_000_000, so a third chunk is required. In this lesson the third chunk is not a full 4_000_000. It is the leftover. The chunk size is a lesson assumption. Change the size and the print changes. Do not say a drive product measured this size. Do not memorize the number alone. Say the input, then the formula, then the print.

### The metadata row and the delta

Metadata is the small row. It holds the owner, the name, the chunk ids, and the version. The row lives in a database because you look it up by name and the version changes often. The bytes live in blob storage because they are large and you put and get them by id. A read loads the row first. Then it fetches the blobs in chunk-id order. Then it stitches them into the file. A small edit replaces one chunk id. The other ids stay. The whole list is not written again.

Delta sync compares hashes. A hash is a fingerprint of the bytes, a small mark, not the bytes themselves. In this lesson the hashes are small ints, not real long digest strings. Local is 1, 2, 3, 4. Remote is 1, 9, 3, 4. The second place differs, 2 against 9. The first, third, and fourth places match. `DeltaChunks` starts changed at 0 and adds 1 for each pair that differs. The print is 1. The client sends only the chunk that changed. Two different places would print 2. The arrays in the file differ in one place, so the upload is one chunk. These hashes are not a product's real fingerprints. They exist so the count is visible.

### Conflict, the queue, and publish order

Two clients edit offline, and both have a new version. If you keep the later write and quietly drop the earlier one, one person's work disappears. Keep both versions, or ask the user which one stays. The version on the row is how you see that both started from the same old version and both brought a new one. Do not run "the last write wins" when both were offline.

A client that is offline does not freeze the screen waiting for the network. It builds a queue of the changed chunks. When the network returns, it sends those chunks from the queue, not the whole file. Delta sync still applies at that moment. The queue holds the chunks whose hash differed from the remote hash. A hash that matches is not sent again.

The metadata write and the blob write can fail separately. Do not publish a chunk id until the blob put has succeeded. If you write the id first and the put fails, a reader asks for an id whose bytes are not in the store. Put the blob first. After the put succeeds, write the id into the row. If the row write fails after the put, the blob is left without a row. That leftover blob is waste, and you can clean it up later. Missing bytes are a broken file, and the reader cannot open it. The put comes first, and the publish comes after.

:::diagram
title: One changed chunk goes up
caption: The client uploads only the chunk whose hash differs. The metadata row lists the chunk ids, and the blob store holds the bytes only after the put has succeeded.
lane: client | metadata row | blob store
:::

| | metadata row | blob chunk |
| --- | --- | --- |
| What it is | Owner, name, chunk ids, and version | The raw bytes of one piece of the file |
| Size | A small database row | Up to 4_000_000 bytes in this lesson |
| How it changes | One chunk id and the version change | Only the changed chunk is written again |
| When you read it | First, by the file name | After the row, in chunk id order |
| Common pitfall | Publishing an id before the blob put | Sending the whole file for one edit |

Which one should I pick? You need both. One does not stand in for the other. The name, the owner, and the version come from the metadata row. The bytes come from the blob chunk. Write the id only after the blob put has succeeded. Do not try to keep 10_000_000 bytes in the row, and do not ask a blob for the version.

## Example

Chunk count first. Then the delta. Guess: 3, then 1.

```java ChunkCount.java run
public class ChunkCount {
    public static void main(String[] args) {
        // 10_000_000 bytes, chunks of 4_000_000, rounded up
        int bytes = 10000000;
        int chunk = 4000000;
        int chunks = (bytes + chunk - 1) / chunk;
        System.out.println(chunks);
    }
}
```

**Expected output**

```output
3
```

```java DeltaChunks.java run
public class DeltaChunks {
    public static void main(String[] args) {
        // upload only the chunk whose hash differs
        int[] local = {1, 2, 3, 4};
        int[] remote = {1, 9, 3, 4};
        int changed = 0;
        for (int i = 0; i < local.length; i++) if (local[i] != remote[i]) changed += 1;
        System.out.println(changed);
    }
}
```

**Expected output**

```output
1
```

`ChunkCount` sets bytes to 10000000 and chunk to 4000000. The next line runs `(bytes + chunk - 1) / chunk`. 10000000 + 4000000 - 1 equals 13999999. Integer division by 4000000 yields 3, and the remainder is dropped. The print is 3. Two times 4000000 is 8000000, which is less than 10000000, so 2 chunks are not enough. `DeltaChunks` sets the local and remote arrays, and changed starts at 0. At index 0, 1 and 1 match. At index 1, 2 and 9 differ, so changed becomes 1. At index 2, 3 and 3 match. At index 3, 4 and 4 match. The print is 1. One hash differed, so one chunk will go up.

Try it yourself. If the remote hashes are 1, 9, 8, 4, two places differ. What would the print be? The file prints 1.

:::answer
2. Two positions differ, so changed becomes 2. In the file the remote array differs in only one place, 2 against 9, so the print is 1. The chunk count stays 3. That is the other program.
:::

## Common mistakes

- Sending the whole file again when one chunk changed.
- Publishing a chunk id in the metadata before the blob put.
- Quietly dropping one of two versions that were edited offline.
- Treating 2 chunks as enough for 10_000_000 bytes. They hold only 8_000_000.
- Calling 3 and 1 a number measured on a drive product.

## Summary

- **Chunks.** 10_000_000 bytes and a 4_000_000 byte chunk need 3, because 2 hold only 8_000_000.
- **Delta.** Hashes 1, 2, 3, 4 and 1, 9, 3, 4 differ in one place, so one chunk uploads.
- **Two stores.** The metadata row lives in the database. The bytes live in blob storage.
- **Conflict.** An offline client queues the changed chunks, and does not quietly drop one of two new versions.
- **Publish.** Write the chunk id after the blob put has succeeded, and not before.

Next comes video streaming. A file chunk is one blob. A video is many renditions of the same timeline, cut into short segments for the player.

## Practice

1. Why does `ChunkCount` print 3, and not 2?

:::answer
With 10000000 and 4000000 the ceiling formula yields 3. Two chunks hold only 8000000 bytes, which is short of the file. The leftover goes into a third chunk. This is a lesson assumption. Change the chunk size and the print changes.
:::

2. Why is `DeltaChunks` 1 when each array has four hashes?

:::answer
Of the four pairs, only the second differs, 2 against 9. The other values, 1, 3, and 4, match on both sides. Changed starts at 0 and grows once. Two differing places would print 2. The arrays in the file differ once.
:::

## Interview Q&A

:::qa
How does the chunk count come out as 3?
---
The file is 10_000_000 bytes and the chunk is 4_000_000, and both are lesson assumptions. Plain integer division gives 2 and drops the last piece. `(bytes + chunk - 1) / chunk` rounds up. Dividing 13999999 by 4000000 gives 3. Two chunks hold only 8_000_000, so the third is required. Change the input and this 3 changes. Do not turn it into a claim about a drive product's chunk size.
:::

:::qa
Why does delta sync not send the whole file?
---
Each chunk has a hash, a fingerprint of its bytes. Local is 1, 2, 3, 4 and remote is 1, 9, 3, 4. One position differs, so `DeltaChunks` prints 1. The client sends only the chunk that changed. The other three hashes match, so those bytes do not travel again. These small ints are not real digests. If two positions differ, the count becomes 2.
:::

:::qa
What do you do with two offline edits?
---
Both clients have a new version, because both started from the same old version and changed it apart. Quietly dropping one erases that person's work. Keep both versions, or ask the user which one stays. The offline client keeps the changed chunks in a queue and sends them when the network returns. The whole file is not what sits in that queue.
:::

:::qa
Why are the blob put and the metadata write separate?
---
They are different calls, so one can succeed while the other fails. Publish a chunk id only after the blob put has succeeded. The reverse order gives a reader an id whose bytes are missing. If the row fails after the put, the blob is left over, and that is waste. Missing bytes are a broken file. Keep the put first. A reader loads the metadata row first, then the blobs by id.
:::

---
title: "Object and blob storage"
slug: object-storage
section: system-design
description: "A file of 25000000 bytes with parts of 8000000 needs 4 parts, and at second 150 the presign has 10 seconds left."
tags: ["object","blob","presign"]
template: concept
code: java
---

## Why it matters

A fresher uploads a photo of the fee receipt. The file is large, and the account key must not sit in the browser. An object store keeps the whole file as one object. Changing one byte in the middle is not this design. A presigned URL, also called a presign, is a temporary permission so the browser can upload or download without that key. In this lesson the presign was issued at second 100 with a TTL of 60, so at second 150 there are 10 seconds left. Multipart upload splits a big file. A file of 25_000_000 bytes with an 8_000_000 byte part needs 4 parts, because 3 parts hold only 24_000_000. An interviewer asks why the photo is not edited the way a disk is. Where you'll see this in a real job: a receipt, a notes PDF, and a profile photo land in this store. This is not a measured bill from an app.

## Definition

An object is a blob plus its metadata. A blob is the bytes. Metadata is the key, the size, the content type, and the etag. The key is the name you look the object up by. The content type says what kind of bytes they are. The etag is a fingerprint of the bytes, so you can tell whether they changed. You do not edit one byte in the middle. You put a whole new object. A presign is a temporary permission. Multipart splits a big file into parts.

Picture a sealed envelope. To change one word you replace the whole envelope. You do not erase a single letter in the middle. A visitor slip dies in the evening. You do not hand the visitor the account key.

A tiny example: 25_000_000 bytes and a part of 8_000_000. `PartCount` prints 4.

## How it works

### Why the whole object, not one byte

A block disk gives you sectors, so byte 40 can change in place. A file share gives you a path and a byte range. An object store gives you a key. A get returns the whole blob, and a put stores a whole new blob. A middle edit is not the API's job, because the store would still rewrite the blob. A new put on the same key replaces the old bytes. The etag changes with the fingerprint. The size is the new blob's size, and the content type, such as image/jpeg, stays separate metadata. The key can stay.

To crop one corner of the receipt you put the new photo whole. The old photo does not remain on that key. If you need the old photo, keep a new key, such as receipt-v2. This lesson's code counts parts, not versions.

### Why the presign dies at second 160

If the account key reaches the browser, anyone who has it can read or write objects until you change the key. A presign is a URL on which the store has signed the key, the action, and the expiry. The browser uploads or downloads on that URL. It never holds the account key. In this lesson the URL was issued at second 100. TTL means time to live, and here it is 60 seconds. The death second is 100 + 60 = 160. At second 150, `issued + ttl - now` is 10. `PresignLeft` prints 10. At second 160, left is 0 and the URL is dead. At second 161, left is negative and the store rejects it. The file checks 150, not 161.

A short TTL exists so a leaked URL stops working soon. A leaked account key does not stop until you rotate it. A presign is a permission, not the key. If an upload stalls and second 160 passes, you need a new presign. The old URL does no more work.

### Why four parts, not three

A multipart upload cuts a big file into parts. Each part travels on its own. If one part fails, you do not send the whole file again. Parts that already arrived stay. When every part is in, the store assembles one object. Until then the user does not get the whole photo.

In this lesson the bytes are 25_000_000 and the part is 8_000_000. Plain integer division of 25_000_000 / 8_000_000 is 3. Three parts hold 24_000_000. The leftover 1_000_000 still needs a part, so 3 is wrong. The code adds `part - 1` before it divides: `(25000000 + 8000000 - 1) / 8000000` is 4. `PartCount` prints 4. Dropping the remainder would hide the fourth piece.

A file of 16_000_000 bytes at the same part size is exactly 2 parts, because 2 * 8_000_000 = 16_000_000. The file still contains 25_000_000, so it still prints 4. Do not call 4 a product's upload setting.

### Lifecycle, and a CDN caches the blob

An old receipt is rarely opened. A lifecycle rule moves it to a colder tier, a storage class that is cheaper and slower to read. You do not copy by hand. The key stays and the tier changes. This lesson does not price that bill.

A CDN can keep a copy of the blob near the user, so the same receipt image does not pull every byte from the origin. The key, the size, the content type, and the etag stay in the object store. A CDN hit does not mean the store forgot the object. If the etag changes, the cache key has to change too, or the old photo keeps showing.

A question such as every receipt for roll number 17 is not a get-by-key. That query belongs in a database. The blob stays in the object store.

:::diagram
title: The browser puts the blob through a presign
caption: The browser receives a presigned URL and puts the blob in the object store without ever holding the account key.
lane: browser | presign | object store | blob
:::

| | block disk | file share | object store |
| --- | --- | --- | --- |
| What it is | Sectors, by byte offset | A path and a byte range | A whole blob by key, plus metadata |
| How you change bytes | A middle byte can change in place | You can write a range | You put a whole new object |
| Metadata | Thin, and the filesystem keeps it aside | Name and size on the path | Key, size, content type, etag |
| When to use | A database's own disk | A shared office folder | A receipt photo, a PDF, a large file |
| Common pitfall | Treating one sector as an object | Leaving the account key on the folder | Editing a middle byte, or treating a presign as the key |

Which one should I pick? An object store for a receipt photo and a PDF. A block disk or a file share when a middle byte must change. Give the browser a presign, not the account key.


## Example

Parts first. Then the time left. Guess: 4, then 10.

```java PartCount.java run
public class PartCount {
    public static void main(String[] args) {
        // 25_000_000 bytes, parts of 8_000_000, rounded up
        int bytes = 25000000;
        int part = 8000000;
        int parts = (bytes + part - 1) / part;
        System.out.println(parts);
    }
}
```

**Expected output**

```output
4
```

`bytes` is 25000000 and `part` is 8000000. Plain `25000000 / 8000000` is 3 in integer division, and that falls short. The code computes `(25000000 + 8000000 - 1) / 8000000`. 32999999 / 8000000 is 4 in integer division. `println` writes 4. Three parts hold 24000000. The leftover 1000000 goes into the fourth part.

```java PresignLeft.java run
public class PresignLeft {
    public static void main(String[] args) {
        // issued at second 100, TTL 60, checked at second 150
        int issued = 100;
        int ttl = 60;
        int now = 150;
        int left = issued + ttl - now;
        System.out.println(left);
    }
}
```

**Expected output**

```output
10
```

`issued` is 100, `ttl` is 60, and `now` is 150. `100 + 60 - 150` is 10. The URL dies at second 160. The check is at 150, so 10 seconds remain. `println` writes 10. The code does not check 160 or 161.

Try it yourself. How many parts does a 16_000_000 byte file need at the same part size?

:::answer
2. 16000000 / 8000000 is exactly 2, with no remainder. The file still stores 25000000, so `PartCount` still prints 4. The print changes only after the byte count in the file changes.
:::


## Common mistakes

- Editing one byte in the middle of a blob. You put a whole new object.
- Handing the account key to the browser. A presign is a temporary permission, not the key.
- Calling the URL dead at second 150. Ten seconds remain. It dies at second 160.
- Saying 3 parts. Three parts hold only 24_000_000, and the fourth takes the leftover 1_000_000.
- Treating the CDN as the source of metadata. The blob can be cached. The key, the size, and the etag stay in the store.

## Summary

- **Object.** The blob is the bytes, and the metadata is the key, the size, the content type, and the etag.
- **Replace.** A middle byte does not change. A new put on the same key replaces the whole object.
- **Presign.** Issued at second 100, TTL 60, and at second 150 there are 10 seconds left.
- **Parts.** 25_000_000 bytes with an 8_000_000 byte part need 4, by the ceiling.
- **Place.** A CDN can cache the blob. Metadata you must query belongs in a database.

The next chapter is SQL and NoSQL. Metadata you must query belongs in a database. The blob stays in the object store.

## Practice

1. Why does `PartCount` print 4, not 3?

:::answer
25000000 / 8000000 is 3 in integer division, and 3 parts hold only 24000000. The leftover 1000000 needs a fourth part. The code gets 4 from `(bytes + part - 1) / part`. A file of 16000000 would be 2 at this part size, and the file still prints 4.
:::


2. How many seconds does the presign have left at second 150?

:::answer
10. It was issued at 100, the TTL is 60, and it dies at 160. 160 minus 150 is 10. `PresignLeft` prints that. At second 161, left would be negative and the URL would be rejected. The file does not check that second.
:::


## Interview Q&A

:::qa
Why can you not change one byte in the middle of an object?
---
An object store keeps a whole blob under a key. A put writes a whole new set of bytes. A middle edit would still make the store rewrite the blob, so the API does not offer that path. A new put on the same key replaces the old bytes and changes the etag. A block disk can change a sector. A receipt photo belongs in the object store, not in that in-place edit.
:::


:::qa
How long does the presign still live at second 150?
---
The URL was issued at second 100 and the TTL is 60, so it dies at second 160. 160 minus 150 is 10. `PresignLeft` prints 10. The browser never holds the account key. A short TTL exists so a leaked URL stops soon. At second 161, left is negative and the store rejects the URL.
:::


:::qa
Why do 25_000_000 bytes need 4 parts?
---
The part is 8_000_000 bytes. Three parts hold 24_000_000, which is one million short of 25_000_000. Plain integer division gives 3 and drops the leftover piece. `(25000000 + 8000000 - 1) / 8000000` gives 4. `PartCount` prints that. A failed part can be sent again without sending the whole file.
:::


:::qa
After a CDN caches the blob, where does the metadata stay?
---
A CDN can keep a copy of the blob near the user, so every download does not reach the origin. The key, the size, the content type, and the etag stay in the object store. A CDN hit does not mean the store forgot the object. If the etag changes, the cache key should change too. Listing every receipt for a roll number is a database question. The blob stays in the store.
:::

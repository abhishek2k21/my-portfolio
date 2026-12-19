---
title: Pagination
slug: pagination
section: system-design
description: An offset of 100000 plus a page of 20 touches 100020 rows, while a keyset cursor reads only 20.
tags: [pagination, offset, cursor]
code: none
---

## Why it matters

On a deep page, an API feels sluggish even though the screen only shows 20 rows. An interviewer asks how many rows the database actually scanned, not just how many reached the UI. In a real system, a short admin table on page 5 is fine with offset, while a public feed at page 5000 grinds to a halt. Under a simple lesson model—skipping 100,000 rows for a page of 20—offset touches 100,020 rows, whereas a cursor reads only 20. Those numbers are assumptions to compare the two access paths, not a measured production benchmark.

## Definition

Pagination splits a large result set into small slices so neither the database nor the client has to transfer the entire table at once. Each slice in this lesson is 20 rows.

There are two primary mechanisms:

- **Offset pagination** skips `N` rows (`OFFSET 100000 LIMIT 20`) before returning the next 20. For page `P` and size `20`, the skip is `(P - 1) * 20`. On page 1 the offset is `0`. On page 5001 the offset is `100000`, so the database walks `100020` rows to return `20`.
- **Cursor (keyset) pagination** remembers a unique, stable sort key from the last row of the previous page (for example, `id` or `(created_at, id)`). The next query asks for rows strictly after that key with `LIMIT 20`, scanning only 20 index entries with zero skipped rows.

Without a unique tie-breaker in `ORDER BY`, offset can also drift: if a new row is inserted while the user moves to page 2, rows shift and the client sees duplicates or missed items. Even with a B-tree index on the sort column, offset still has to count through the skipped entries.

## Example

To see how pagination evolves in a system design interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Return the entire list in one `SELECT * FROM orders ORDER BY created_at DESC` without any limit, or use `OFFSET (P - 1) * 20 LIMIT 20` on an unindexed timestamp. On deep pages, the database scans and discards up to 100,000 rows per request, and concurrent inserts cause duplicate rows across pages.
- **Better:** Add a composite index on `(created_at DESC, id DESC)` and cap offset at a shallow page limit (such as `P <= 50`) for admin screens that genuinely need jump-to-page links. The index avoids a full table sort, but deep pages still count through all skipped index entries.
- **Optimal:** Switch public feeds and infinite scroll to **keyset cursor pagination** using an opaque base64-encoded cursor `(created_at, id)`. Every page request seeks directly into the B-tree index and reads only `LIMIT 20` (or `21` to compute `has_more`) rows in constant index-seek time, regardless of depth.

:::diagram
title: Offset scans skipped rows while cursor seeks directly
caption: Client requests page 5001. Offset counts through 100,000 skipped index entries before reading 20 rows, whereas a keyset cursor seeks directly to the last seen id and reads 20 rows.
lane: client | api gateway | keyset index | page of 20
:::

Here is the HTTP contract and SQL schema pattern for keyset cursor pagination:

```http
GET /v1/orders?limit=20&cursor=eyJjcmVhdGVkX2F0IjoiMjAyNi0wNS0wMVQxMDowMDowMFoiLCJpZCI6OTgyNDJ9 HTTP/1.1
Host: api.example.com
Accept: application/json
```

```json
{
  "items": [
    { "id": 98241, "created_at": "2026-05-01T09:59:58Z", "total_cents": 4900 }
  ],
  "next_cursor": "eyJjcmVhdGVkX2F0IjoiMjAyNi0wNS0wMVQwOTo1ODowMFoiLCJpZCI6OTgyMjJ9",
  "has_more": true
}
```

```sql illustrative
-- Composite index supporting stable keyset pagination
CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);

-- Keyset query: fetches 21 rows to detect has_more without a separate COUNT(*)
SELECT id, created_at, total_cents
FROM orders
WHERE (created_at, id) < ('2026-05-01T10:00:00Z', 98242)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Page 1 rows scanned (offset) | `P = 1`, `size = 20`, `offset = 0` | `20` rows scanned |
| Page 5001 rows scanned (offset) | `P = 5001`, `offset = 100,000`, `size = 20` | `100,020` rows scanned (`99.98%` wasted) |
| Page 5001 rows scanned (cursor) | Keyset `(created_at, id)` seek, `limit = 20` | `20` rows scanned (`O(log N + 20)`) |
| `has_more` detection cost | Fetch `limit + 1` (`21` rows) instead of `COUNT(*)` | `1` extra row, avoids full-index count |
| Concurrent insert drift | Unique tie-breaker `id` in `ORDER BY` | `0` duplicate or skipped rows across pages |

## Dry run

Trace a client scrolling to page 5001 of an order feed with 20 items per page. Under offset pagination, the API computes `offset = (5001 - 1) * 20 = 100000` and sends `OFFSET 100000 LIMIT 20`. The database walks 100,000 index entries, discards every one of them, reads the next 20 rows, and returns 20 items—having touched 100,020 rows total. Under cursor pagination, the client sends the opaque `next_cursor` from the previous response, which decodes to `('2026-05-01T10:00:00Z', 98242)`. The database performs one B-tree seek to that tuple, reads 21 rows (`LIMIT 21`), trims the 21st row to set `has_more: true`, encodes the 20th row's `(created_at, id)` as `next_cursor`, and returns 20 rows. Total rows touched: 21, regardless of whether the user is on page 2 or page 5001.

## Common mistakes

- Reporting only the 20 returned rows and ignoring the 100,000 skipped rows that offset forces the database to scan.
- Treating `100,020` as a universal latency number rather than an input-dependent row count for `offset = 100000, size = 20`.
- Sorting by `created_at` alone without a unique tie-breaker like `id`, causing duplicate or missing rows when two records share a timestamp.
- Adding an index and assuming offset becomes `O(1)`: an index speeds up the jump, but offset still counts through all skipped keys.
- Using cursor pagination when the product strictly requires jumping directly to arbitrary page numbers like page 5000.

## Summary

- **Offset cost:** Skipping `100,000` rows for a page of `20` forces the database to touch `100,020` rows while the user only sees `20`.
- **Cursor efficiency:** Keyset pagination seeks directly after the last `(created_at, id)` and reads only `20` (or `limit + 1`) rows at any depth.
- **Stable ordering:** Always include a unique column like `id` in `ORDER BY` so concurrent inserts cannot shift rows between pages.
- **Trade-off:** Offset supports arbitrary page jumps (`P = 5001`) on small admin lists, while cursors fit deep public feeds and infinite scroll.
- **Avoid `COUNT(*)`:** Fetch `limit + 1` rows to determine `has_more` instead of running a separate full count query on every page.

## Practice

1. If an admin table uses `size = 20` and a user jumps to page `10001` (`offset = 200000`), how many rows does offset scan compared to keyset cursor pagination?

:::answer
Offset scans `200,020` rows (`200,000` skipped + `20` returned). Keyset cursor pagination still scans only `20` rows (or `21` if fetching `limit + 1` for `has_more`) because it seeks directly to the cursor key.
:::

2. Why is `ORDER BY created_at DESC` alone unsafe for pagination, even with a cursor?

:::answer
Two rows can share the exact same `created_at` timestamp. Without a unique tie-breaker like `id`, the database order between tied rows is not guaranteed, and a cursor filtering `created_at < last_ts` will skip all other rows sharing that timestamp. Including `(created_at, id)` makes the sort total and deterministic.
:::

3. How can an API tell the UI whether a "Next" button should be enabled without running `SELECT COUNT(*)`?

:::answer
Request `LIMIT 21` when the page size is `20`. If the database returns `21` rows, set `has_more: true` and return only the first `20` rows; if it returns `20` or fewer, set `has_more: false`.
:::

## Interview Q&A

:::qa
Why does `OFFSET 100000 LIMIT 20` get slower as the page number increases?
---
Even with an index on the sort column, the database must traverse and count 100,000 index entries before it can collect the 20 rows to return. Page 1 has `offset = 0` and touches 20 rows, while page 5001 has `offset = 100000` and touches 100,020 rows. The deeper the page, the more wasted work per request.
:::

:::qa
What does a keyset cursor store, and why should it be opaque to the client?
---
The cursor stores the exact sort-key tuple of the last item on the current page, such as `(created_at, id)`. Encoding it as an opaque base64 token prevents clients from parsing or forging SQL filter values and lets the backend change the internal cursor structure without breaking client integrations.
:::

:::qa
When is offset pagination still the right choice?
---
Offset is appropriate for bounded internal or admin dashboards where users expect numbered pages (1, 2, 3...) and rarely go past page 10 or 50, or when the total dataset is small. You can enforce a hard `max_offset` guard at the API layer to prevent deep-page abuse.
:::

:::qa
Why doesn't adding a B-tree index fix deep offset pagination?
---
A B-tree index eliminates the expensive full-table sort, which helps shallow pages, but standard B-trees do not maintain subtree row counts for arbitrary filtered ranges. The engine still walks 100,000 leaf entries sequentially to find where row 100,001 starts.
:::

:::qa
How do you handle `total_pages` in a cursor-paginated feed?
---
You usually drop exact `total_pages` and show `has_more` with an infinite scroll or "Load more" button. If an approximate count is needed for display, read table statistics (such as `reltuples` in PostgreSQL) or maintain a cached approximate counter rather than running `COUNT(*)` on every page request.
:::

## Problems

Read these official references to deepen your understanding of query planning, indexing, and HTTP pagination semantics:

1. [PostgreSQL LIMIT and OFFSET](https://www.postgresql.org/docs/current/queries-limit.html)
2. [PostgreSQL Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
3. [PostgreSQL Row Constructor Comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html#ROW-WISE-COMPARISON)
4. [DynamoDB Query Pagination](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [HTTP Link Header (RFC 8288)](https://www.rfc-editor.org/rfc/rfc8288.html)

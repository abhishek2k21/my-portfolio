---
title: Indexing
slug: indexing
section: system-design
description: A full scan touches all 10,000 fee rows, while an index narrows the span to 1 row in 13 halving steps, and each extra index adds a write on insert.
tags: [index, scan]
code: none
---

## Why it matters

A lookup feels slow when the database walks every row to find one record. An interviewer wants to hear how many rows a full scan touches, and how much shorter an index path is. In production, a UI screen asks for one row inside a large table. In this lesson, the table has `10,000` rows: a full scan touches all `10,000`, whereas halving the span down to `1` row takes `13` steps.

## Definition

An index is an auxiliary lookup structure that speeds up reads at the cost of extra disk space and write time. A full scan touches every row, so a `500`-row table touches `500` and a `10,000`-row table touches `10,000`. The primary key is already indexed, so lookups by `id` already have a fast path.

You add a secondary index when queries filter by another column, such as `month`. Every extra index must be updated on inserts and updates: in this lesson's model, 1 extra index means `2` writes per insert (row + index), and 2 extra indexes mean `3` writes. If `month` lookups are rare and inserts dominate, the extra index costs more than it saves. A composite index like `(month, student_id)` helps when queries filter on both columns together, because the leftmost prefix lets the engine narrow the range scan immediately.

| | Full scan | Index lookup |
| --- | --- | --- |
| What it is | Sequential walk over every row | Halving the remaining span (or B-tree traversal) |
| Lesson touches | All `10,000` rows | `13` halving steps (`10,000 -> 1`) |
| Write cost | No extra index writes | +1 write per insert per extra index |
| When to use | Need all rows or table is tiny | Lookup one `id` or filter by `month` |

## Example

Brute is running a full table scan for every `month` query with no secondary index. Even though the screen renders 1 row, the database opened all `10,000` rows behind the scenes.

Better is indexing every column blindly, including a redundant index on `id`. Reads are fast, but duplicate and unused indexes amplify write cost on every insert.

Optimal is keeping the primary key index plus a targeted B-tree index on `month` only when read frequency justifies it — cutting lookups to `13` halving steps (or 2–3 B-tree page reads) while limiting write amplification to `2` writes per insert.

:::diagram
title: Halving the fee shelf
caption: A full scan touches every one of the ten thousand fee rows, while the index narrows the span to one row in thirteen halving steps.
lane: fee clerk | full shelf | index box
:::

The SQL schema and `EXPLAIN` contract for the targeted secondary index look like this:

```sql illustrative
CREATE TABLE fee_ledger (
  fee_id     BIGINT PRIMARY KEY,
  student_id BIGINT NOT NULL,
  month      TEXT NOT NULL,
  amount     INT NOT NULL
);

CREATE INDEX idx_fee_month ON fee_ledger (month);

EXPLAIN SELECT fee_id, amount FROM fee_ledger WHERE month = '2026-04';
```

The scan versus index lookup summary in JSON:

```json
{
  "table_rows": 10000,
  "full_scan_touches": 10000,
  "binary_halving_steps": 13,
  "writes_per_insert_with_1_extra_index": 2
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Full table scan | 10,000 rows, no index on `month` | 10,000 row touches |
| Binary halving model | Integer halving `10,000 -> 1` | 13 steps (`5000..1`) |
| Real B-tree height | Fanout = 100 keys/page, 10,000 rows | ~2 to 3 page reads |
| Write amplification | Row + `idx_fee_month` | 2 writes per insert |
| Index memory footprint | ~32 B/entry × 10,000 rows | ~320 KB |

## Dry run

Suppose `fee_ledger` holds `10,000` rows and a user queries `month = '2026-04'`. Without an index, a full scan reads row 1 through row 10,000 sequentially from disk or buffer pool. In the halving model, the span starts at `10,000` and halves via integer division: `5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1` — `13` steps total. When a new fee row is inserted, the database writes the table row (with its primary key) and updates `idx_fee_month`, totaling `2` writes per insert.

## Common mistakes

- Assuming a screen showing 1 row means the database touched only 1 row; a full scan touched all `10,000`.
- Calling `13` steps a measured millisecond latency; it is the halving count for `10,000`.
- Adding a redundant secondary index on the `id` column when the primary key is already indexed.
- Forgetting write amplification: each extra index adds another write on insert (`1` extra index = `2` writes).
- Confusing the integer halving teaching model with a real B-tree's multi-way page fanout.

## Summary

- **Full scan.** Without an index on a `10,000`-row table, a lookup touches all `10,000` rows.
- **13 halving steps.** Halving `10,000` via integer division down to `1` takes `13` cuts.
- **Primary key.** `id` is already indexed, so you never add a duplicate index for it.
- **Write trade-off.** One extra index turns an insert into `2` writes, and two extra indexes mean `3` writes.
- **Workload fit.** Add a secondary index only when read queries on that column are frequent enough to pay for the write cost.

## Practice

1. On a `10,000`-row table, how many touches does a full scan make, and how many cuts does the binary halving model take?

:::answer
A full scan touches all `10,000` rows. The binary halving model takes `13` steps (`5000, 2500, ..., 1`) using integer division from `10,000` down to `1`.
:::

2. If the span starts at `16` rows instead of `10,000`, how many integer halving steps does the lookup take?

:::answer
4 steps. The span narrows `16 -> 8 -> 4 -> 2 -> 1`, which is `4` cuts. Both scan touches and step counts scale with table size.
:::

3. When `fee_id` is already the primary key and you add one index on `month`, how many writes does each insert perform?

:::answer
2 writes: the table row (including its primary key) and the `month` index entry. You do not count a third write for the primary key.
:::

## Interview Q&A

:::qa
Why is a full table scan so expensive here?
---
Without an index, the database does not know where matching rows live, so it reads all `10,000` rows. Even if the UI displays only 1 row, disk I/O and CPU are spent scanning the other `9,999` rows.
:::

:::qa
How do 13 halving steps compare to a real B-tree index?
---
13 steps is a binary halving (`fanout = 2`) mental model. A real B-tree stores 100+ keys per page, so locating a row among `10,000` entries typically takes only 2 to 3 page reads.
:::

:::qa
Why should you not add a second index on the primary key?
---
The primary key already maintains a unique index. Adding another index on the same column does not speed up lookups; it only wastes disk space and adds an extra write on every insert and update.
:::

:::qa
When should you skip adding a secondary index?
---
When queries on that column are rare and the table is write-heavy. Each extra index adds another write per insert (2 extra indexes = 3 writes), which can degrade write throughput.
:::

:::qa
How does a covering index speed up reads even further?
---
When all columns requested by a query are included in the index itself (an index-only scan), the database skips reading the main table heap pages, avoiding extra random disk I/O.
:::

:::qa
Why does column order matter in a composite index?
---
A B-tree index follows the leftmost prefix rule. An index on `(month, student_id)` speeds up `WHERE month = '2026-04'` and `WHERE month = '2026-04' AND student_id = 42`, whereas filtering only by `student_id = 42` cannot use the leading column and falls back to a scan.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [PostgreSQL indexes introduction](https://www.postgresql.org/docs/current/indexes-intro.html)
2. [PostgreSQL B-Tree indexes](https://www.postgresql.org/docs/current/btree.html)
3. [PostgreSQL EXPLAIN query plans](https://www.postgresql.org/docs/current/using-explain.html)
4. [Amazon DynamoDB secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)
5. [Amazon RDS indexing best practices](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html)
6. [Redis indexing and sorted sets](https://redis.io/docs/latest/develop/data-types/sorted-sets/)

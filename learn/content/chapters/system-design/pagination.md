---
title: Pagination
slug: pagination
section: system-design
description: Offset 100000 aur page 20 milkar 100020 rows scan karte hain, jabki keyset cursor sirf 20 padhta hai.
tags: [pagination, offset, cursor]
code: none
---

## Why it matters

Gehri page pe API dheemi lagti hai, jabki screen pe sirf 20 rows dikhti hain. Interviewer poochta hai ki database ne asal mein kitni rows scan ki, sirf itni nahi jitni UI tak pahunchi. Asli system mein chhoti admin table ka page 5 offset se theek chalta hai, par public feed pe page 5000 atak jaata hai. Is lesson ke model mein—100,000 rows skip karke 20 ka page—offset 100,020 rows chhuta hai, jabki cursor sirf 20 padhta hai. Yeh numbers dono paths ko compare karne ki assumptions hain, kisi production app ka naapa hua benchmark nahi.

## Definition

Pagination ek bade result set ko chhote tukdon mein baantta hai taaki na database aur na client ko poori table ek saath bhejni pade. Is lesson mein har page ka size 20 rows hai.

Do mukhya tarike hain:

- **Offset pagination** `N` rows skip karta hai (`OFFSET 100000 LIMIT 20`) aur phir agli 20 deta hai. Page `P` aur size `20` ke liye skip `(P - 1) * 20` hai. Page 1 pe offset `0` hai. Page 5001 pe offset `100000` hai, isliye database `20` rows dene ke liye `100020` rows chalta hai.
- **Cursor (keyset) pagination** pichhle page ki aakhri row ka unique, stable sort key yaad rakhta hai (jaise `id` ya `(created_at, id)`). Agla query us key ke bilkul baad se `LIMIT 20` maangta hai, aur bina koi row skip kiye sirf 20 index entries padhta hai.

`ORDER BY` mein unique tie-breaker na ho to offset galti bhi karta hai: agar user ke page 2 pe jaate waqt nayi row insert ho jaaye, to rows khisak jaati hain aur client ko duplicate ya missing items dikhte hain. B-tree index hone par bhi offset ko skip ki gayi entries ginni padti hain.

## Example

System design interview mein pagination ko **brute**, **better**, aur **optimal** ke order mein samjho:

- **Brute:** Poori list ek saath `SELECT * FROM orders ORDER BY created_at DESC` se bina limit ke bhej dena, ya bina index wale timestamp pe `OFFSET (P - 1) * 20 LIMIT 20` chalana. Gehri pages pe database har request pe 100,000 rows scan karke fek deta hai, aur concurrent inserts se duplicate rows aati hain.
- **Better:** `(created_at DESC, id DESC)` pe composite index lagao aur admin screens ke liye shallow page cap (jaise `P <= 50`) rakho jahan seedhe page number pe jaana zaroori ho. Index full sort bachata hai, par gehri pages pe skip entries phir bhi ginni padti hain.
- **Optimal:** Public feeds aur infinite scroll ke liye **keyset cursor pagination** use karo, jisme opaque base64 cursor `(created_at, id)` hota hai. Har request seedha B-tree index mein seek karti hai aur depth chahe jo ho, constant time mein sirf `LIMIT 20` (ya `has_more` ke liye `21`) rows padhti hai.

:::diagram
title: Offset skipped rows ginta hai jabki cursor seedha seek karta hai
caption: Client page 5001 maangta hai. Offset 20 rows padhne se pehle 100,000 skipped entries ginta hai, jabki keyset cursor seedha aakhri id pe seek karke 20 rows padhta hai.
lane: client | api gateway | keyset index | page of 20
:::

Keyset cursor pagination ka HTTP contract aur SQL schema pattern yeh hai:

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
-- Stable keyset pagination ke liye composite index
CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);

-- Keyset query: alag COUNT(*) ke bina has_more check karne ke liye 21 rows fetch karo
SELECT id, created_at, total_cents
FROM orders
WHERE (created_at, id) < ('2026-05-01T10:00:00Z', 98242)
ORDER BY created_at DESC, id DESC
LIMIT 21;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Page 1 rows scanned (offset) | `P = 1`, `size = 20`, `offset = 0` | `20` rows scanned |
| Page 5001 rows scanned (offset) | `P = 5001`, `offset = 100,000`, `size = 20` | `100,020` rows scanned (`99.98%` bekaar) |
| Page 5001 rows scanned (cursor) | Keyset `(created_at, id)` seek, `limit = 20` | `20` rows scanned (`O(log N + 20)`) |
| `has_more` check ki cost | `COUNT(*)` ke bajaye `limit + 1` (`21` rows) lo | `1` extra row, full count bachta hai |
| Concurrent insert drift | `ORDER BY` mein unique tie-breaker `id` | `0` duplicate ya skipped rows |

## Dry run

Maan lo ek client 20 items per page wali order feed ke page 5001 pe scroll karta hai. Offset pagination mein API `offset = (5001 - 1) * 20 = 100000` nikaalti hai aur `OFFSET 100000 LIMIT 20` bhejti hai. Database 100,000 index entries chalta hai, un sabko fekta hai, agli 20 rows padhta hai, aur 20 items lautata hai—kul 100,020 rows chhukar. Cursor pagination mein client pichhle response ka opaque `next_cursor` bhejta hai, jo `('2026-05-01T10:00:00Z', 98242)` pe decode hota hai. Database us tuple pe ek B-tree seek karta hai, `LIMIT 21` rows padhta hai, 21st row ko hata kar `has_more: true` set karta hai, 20th row ka `(created_at, id)` naye `next_cursor` mein encode karta hai, aur 20 rows lautata hai. Kul chhui gayi rows: 21, chahe user page 2 pe ho ya page 5001 pe.

## Common mistakes

- Sirf screen pe dikhne wali 20 rows bolna aur un 100,000 chhupi rows ko bhool jaana jo offset database se scan karwata hai.
- `100,020` ko universal latency maanna, jabki yeh `offset = 100000, size = 20` ki row ginti hai.
- `id` jaise unique tie-breaker ke bina sirf `created_at` pe sort karna, jisse ek hi timestamp pe duplicate ya missing rows aati hain.
- Yeh sochna ki B-tree index lagane se offset `O(1)` ho jaayega: index jump tez karta hai, par skip entries phir bhi ginni padti hain.
- Wahan cursor lagana jahan product ko seedhe page 5000 pe jump karna zaroori ho.

## Summary

- **Offset ki cost:** `100,000` rows skip karke `20` ka page maangne par database `100,020` rows chhuta hai, jabki user sirf `20` dekhta hai.
- **Cursor ki speed:** Keyset pagination aakhri `(created_at, id)` ke baad seedha seek karta hai aur kisi bhi depth pe sirf `20` (ya `limit + 1`) rows padhta hai.
- **Stable order:** `ORDER BY` mein hamesha `id` jaisa unique column rakho taaki concurrent inserts se pages ke beech rows na khiskein.
- **Trade-off:** Chhoti admin lists ke liye offset seedha page jump (`P = 5001`) deta hai, jabki gehri public feeds aur infinite scroll ke liye cursor sahi hai.
- **`COUNT(*)` se bacho:** Har page pe alag count query chalane ke bajaye `limit + 1` rows fetch karke `has_more` pata karo.

## Practice

1. Agar ek admin table `size = 20` use karti hai aur user page `10001` (`offset = 200000`) pe jump karta hai, to offset kitni rows scan karega aur keyset cursor kitni?

:::answer
Offset `200,020` rows scan karega (`200,000` skipped + `20` returned). Keyset cursor pagination phir bhi sirf `20` rows (ya `has_more` ke liye `21`) scan karega kyunki woh seedha cursor key pe seek karta hai.
:::

2. Sirf `ORDER BY created_at DESC` pagination ke liye unsafe kyun hai, cursor ke saath bhi?

:::answer
Do rows ka `created_at` timestamp bilkul ek jaisa ho sakta hai. `id` jaise unique tie-breaker ke bina database un tied rows ka order pakka nahi rakhta, aur `created_at < last_ts` wala cursor us timestamp ki baaki rows skip kar dega. `(created_at, id)` se order deterministic banta hai.
:::

3. Bina `SELECT COUNT(*)` chalaye API UI ko kaise batayegi ki "Next" button dikhana hai ya nahi?

:::answer
Page size `20` ke liye `LIMIT 21` maango. Agar database `21` rows lautata hai to `has_more: true` set karke pehli `20` rows bhejo; agar `20` ya usse kam aayein to `has_more: false` set karo.
:::

## Interview Q&A

:::qa
Page number badhne ke saath `OFFSET 100000 LIMIT 20` dheema kyun hota jaata hai?
---
Sort column pe index hone par bhi database ko 100,000 index entries walk aur count karni padti hain tab jaakar woh 20 rows utha paata hai. Page 1 pe `offset = 0` hai aur 20 rows chhuti hain, jabki page 5001 pe `offset = 100000` hai aur 100,020 rows chhuti hain. Page jitna gehra hoga, har request pe utna hi bekaar kaam badhega.
:::

:::qa
Keyset cursor mein kya store hota hai, aur client ke liye ise opaque kyun rakhna chahiye?
---
Cursor mein current page ke aakhri item ka exact sort-key tuple hota hai, jaise `(created_at, id)`. Ise opaque base64 token mein encode karne se clients SQL filter values ko parse ya forge nahi kar paate aur backend bina client tode cursor ka format badal sakta hai.
:::

:::qa
Offset pagination kab abhi bhi sahi choice hoti hai?
---
Offset un bounded internal ya admin dashboards ke liye theek hai jahan users ko numbered pages (1, 2, 3...) chahiye aur koi page 10 ya 50 se aage nahi jaata, ya jahan kul data chhota ho. API layer pe ek `max_offset` guard laga kar deep-page abuse roka ja sakta hai.
:::

:::qa
Kya B-tree index lagane se deep offset pagination theek ho jaati hai?
---
B-tree index mehnga full-table sort hata deta hai jo shallow pages mein madad karta hai, par standard B-trees filtered ranges ke liye subtree row counts nahi rakhte. Engine ko row 100,001 tak pahunchne ke liye phir bhi 100,000 leaf entries ginni padti hain.
:::

:::qa
Cursor-paginated feed mein `total_pages` kaise handle karte hain?
---
Aksar exact `total_pages` hata kar `has_more` ke saath infinite scroll ya "Load more" button dikhate hain. Agar dikhane ke liye approximate count chahiye, to har page pe `COUNT(*)` chalane ke bajaye table statistics (jaise PostgreSQL mein `reltuples`) ya cached approximate counter padho.
:::

## Problems

Query planning, indexing, aur HTTP pagination semantics ko gehrai se samajhne ke liye yeh official docs padho:

1. [PostgreSQL LIMIT and OFFSET](https://www.postgresql.org/docs/current/queries-limit.html)
2. [PostgreSQL Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
3. [PostgreSQL Row Constructor Comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html#ROW-WISE-COMPARISON)
4. [DynamoDB Query Pagination](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [HTTP Link Header (RFC 8288)](https://www.rfc-editor.org/rfc/rfc8288.html)

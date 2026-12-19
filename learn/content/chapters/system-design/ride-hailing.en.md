---
title: Ride dispatch
slug: ride-hailing
section: system-design
description: "Geo-indexed radius search narrows city-wide drivers to 12 nearby candidates, and an atomic lock assigns 1 free car so the second rider gets 0."
tags: [dispatch, radius, lock]
code: none
---

## Why it matters

When a rider requests a pickup, you cannot scan every driver across an entire city, nor can you let two riders claim the same car at the exact same instant. Ride dispatch splits the problem into two distinct steps: **spatial supply discovery** (finding nearby drivers inside a radius) and **exclusive car assignment** (acquiring an atomic lock on one free vehicle). Under this lesson's baseline—a radius holding `12` nearby drivers, with `1` free car and `2` competing riders—the first rider acquires the lock (`1`) and the second rider receives `0` for that vehicle.

## Definition

Ride dispatch coordinates real-time driver locations and exclusive trip claims:

- **Geospatial radius (supply discovery):** Partitions the map into cells (such as Geohash or H3 hexagons) and queries only cells overlapping a pickup radius (`e.g. 3 km`). In this lesson, the radius returns `12` nearby drivers—a small candidate set, not the whole city.
- **Stale location caveat:** Because drivers move continuously and GPS pings arrive every few seconds, a driver who just left the radius or accepted another trip may still appear in the `12`-driver candidate list until the location TTL expires.
- **Atomic assignment lock:** A short-lived compare-and-set / `SET NX EX` lock (or transactional `UPDATE ... WHERE status = 'AVAILABLE'`) on `car_id` so two concurrent riders never book the same car.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Store driver `(lat, lon)` in a relational table and run a full-table distance scan (`SELECT ... WHERE haversine(...) < 3km`) on every ride request, then update `driver.status = 'BUSY'` with a plain `read-then-write`. Both city-wide scans and race conditions fail under concurrent demand.
- **Better:** Index drivers in an in-memory **Geohash / Redis GEO** store (`GEOSEARCH`) to narrow candidates to `12` nearby drivers without scanning the city, then check availability in the app before writing. The spatial query is fast, but without an atomic lock, two riders reading `seats = 1` simultaneously both assign themselves to the same car.
- **Optimal:** Maintain hot driver locations in **Redis GEO** (or H3 sharded by city) with a `10 s` GPS TTL, fetch the `12` nearby candidates, rank by ETA, and claim the top car using an **atomic conditional lock** (`SET lock:car:<id> rider_id NX EX 15` or PostgreSQL `UPDATE ... WHERE status = 'FREE' RETURNING *`) so rider 1 gets `1` and rider 2 gets `0` and falls back to the next candidate.

:::diagram
title: Radius search finds 12 drivers and an atomic lock assigns 1 car
caption: Dispatch queries the geo index for 12 nearby drivers within the pickup radius, then acquires an atomic car lock so rider 1 claims the free car and rider 2 receives 0.
lane: competing riders | dispatch api | geo index (12) | atomic car lock
:::

Here is the HTTP dispatch contract, Redis GEO + lock commands, and relational trip claim schema:

```http
POST /v1/rides/dispatch HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "rider_id": "rdr_501",
  "pickup": { "lat": 12.9716, "lon": 77.5946 },
  "radius_km": 3
}
```

```json
{
  "ride_id": "ride_9910",
  "status": "MATCHED",
  "driver_id": "drv_108",
  "nearby_candidates": 12,
  "lock_ttl_sec": 15
}
```

```sql illustrative
-- Atomic claim: succeeds for exactly 1 competing rider
UPDATE drivers
SET status = 'DISPATCHED', current_ride_id = 'ride_9910'
WHERE driver_id = 'drv_108'
  AND status = 'AVAILABLE'
RETURNING driver_id;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Nearby supply (geo radius) | `3 km` radius in Geo/H3 index | `12` candidate drivers (not whole city) |
| Competing riders on 1 free car | `1` free car, `2` concurrent riders | Rider 1 gets `1`, Rider 2 gets `0` |
| Driver GPS ping load | `100k` active drivers, ping every `4 s` | `25,000` writes/sec to geo store |
| Redis GEO query latency | `GEOSEARCH` returning `12` drivers | `~1–3 ms` p99 in-memory |
| Driver accept lock TTL | `15 s` offer window (`SET NX EX 15`) | Auto-releases if driver ignores offer |

## Dry run

Trace two riders (`rdr_501` and `rdr_502`) requesting a pickup in the same neighborhood where the geo index holds `12` drivers inside a `3 km` radius, but only `1` car (`drv_108`) is actually `AVAILABLE`. First, both dispatch requests query `GEOSEARCH` and receive the same `12` nearby drivers in `~2 ms`. Next, both attempt to claim `drv_108`. Without a lock, both read `seats = 1` and both return `MATCHED`—double-booking the car. With an atomic lock (`SET lock:car:drv_108 rdr_501 NX EX 15` or conditional `UPDATE ... WHERE status = 'AVAILABLE'`), `rdr_501` arrives first, acquires the lock (`1`), and transitions `drv_108` to `DISPATCHED`. Milliseconds later, `rdr_502` attempts the same claim, receives `0` (already locked/dispatched), and immediately loops to the next available candidate—or queues if no other free car exists in the `12`-driver radius.

## Common mistakes

- Confusing the `12` drivers returned by the geo radius with the total driver count of the entire city.
- Assuming all `12` drivers inside the radius are free and ready to accept; radius discovery is supply filtering, not availability locking.
- Reading `seats > 0` in application memory and writing back separately without an atomic lock, causing two riders to book the same car.
- Persisting every `4`-second GPS ping to a disk-backed relational database instead of an in-memory geo index with short TTLs.
- Holding the car lock indefinitely if a driver's phone goes offline instead of using a `15`-second TTL (`EX 15`).

## Summary

- **Two-step dispatch:** First narrow city-wide supply to `12` nearby drivers via a geo radius, then acquire an atomic lock on `1` free car.
- **Exclusive claim:** With `1` free car and `2` competing riders, an atomic lock gives `1` to the winner and `0` to the second rider.
- **Radius vs. status:** A geo radius only lists who is physically nearby (subject to `4 s` GPS staleness); availability requires an atomic state check.
- **In-memory geo:** Serve `25,000+` GPS updates/sec and `1–3 ms` radius queries from Redis GEO or sharded H3 indexes rather than full-table SQL scans.
- **Expiring locks:** Attach a short TTL (`15 s`) to dispatch locks so an unanswered driver offer automatically releases the car back to supply.

## Practice

1. If a city has `50,000` active drivers and a `3 km` radius query returns `12` drivers, what happens if you skip the geo index and scan all `50,000` rows per request?

:::answer
Every dispatch request forces a full-table `O(N)` Haversine distance calculation across `50,000` rows, burning CPU and database I/O. A Geohash/H3 or Redis GEO index narrows the search to the `12` nearby candidates in `~1–3 ms`.
:::

2. Why can `1` car still be double-booked even after the geo index returns the exact `12` nearby drivers?

:::answer
Because the geo query only discovers candidates; it does not lock them. If two riders read `available = 1` concurrently and neither uses an atomic compare-and-set (`SET NX` or `UPDATE ... WHERE status = 'AVAILABLE'`), both claim the same car.
:::

3. Why must a driver-offer lock have a short TTL (such as `15` seconds)?

:::answer
If the matched driver ignores the offer or loses cellular signal, an indefinite lock would freeze that car out of the supply pool. A `15`-second TTL ensures the lock expires automatically so the car can be offered to another rider.
:::

## Interview Q&A

:::qa
How do you partition driver locations so radius queries stay fast at city scale?
---
Divide the map into spatial cells using Geohash or Uber's H3 hexagons and store active drivers in an in-memory geo index (like Redis GEO) sharded by city/region. Queries only inspect the target cell and its immediate neighbors, returning the `12` nearby drivers in a few milliseconds.
:::

:::qa
How do you prevent two concurrent riders from matching with the same driver?
---
Use an atomic claim operation: either `SET lock:car:<driver_id> <ride_id> NX EX 15` in Redis or `UPDATE drivers SET status = 'DISPATCHED' WHERE driver_id = $1 AND status = 'AVAILABLE' RETURNING *` in PostgreSQL. Exactly one rider gets `1` (success), and the other gets `0` and moves to the next candidate.
:::

:::qa
Why shouldn't every 4-second driver GPS ping go straight to PostgreSQL?
---
`100,000` drivers pinging every `4` seconds generate `25,000` writes/sec of ephemeral location data. Writing that churn to disk-backed relational indexes creates massive WAL and vacuum overhead; keep live coordinates in an in-memory geo store with a `10–15 s` TTL and persist only trip start/end events to SQL.
:::

:::qa
What happens when a driver leaves the radius just before a rider queries?
---
Because GPS pings arrive every few seconds, location data is slightly stale, so that driver may still appear among the `12` radius candidates. The dispatch ranker filters out offline or distant drivers and falls back to the next candidate if the lock or ETA check fails.
:::

:::qa
How does the dispatch flow behave if the top-ranked driver rejects or times out?
---
The `15`-second offer lock expires (or is explicitly deleted on reject), returning `drv_108` to `AVAILABLE`. The dispatch orchestrator immediately advances down the ranked list of remaining candidates from the `12` nearby drivers without making the rider re-submit.
:::

## Problems

Read these official references on geospatial indexing, atomic locks, and conditional updates:

1. [Redis Geospatial Indexes](https://redis.io/docs/latest/develop/data-types/geospatial/)
2. [Redis Distributed Locks (SET NX)](https://redis.io/docs/latest/develop/use/patterns/distributed-locks/)
3. [PostgreSQL UPDATE RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
4. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
5. [DynamoDB Conditional Writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.ConditionalUpdate)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)

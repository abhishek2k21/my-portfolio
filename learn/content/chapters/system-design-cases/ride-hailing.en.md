---
title: "Ride hailing"
slug: ride-hailing
section: system-design-cases
description: "Drivers report location on a grid. A match reads nearby cells, then one conditional assign."
tags: ["ride-hailing","geo","match"]
code: none
---

## Why it matters

Finding a nearby driver by scanning every active driver's coordinates on every ride request collapses immediately under location updates. Drivers are constantly moving, so the spatial index must answer "who is near this pickup point?" by reading a tiny local slice rather than scanning the entire fleet.

Matching also introduces a strict concurrency requirement: two riders requesting a car at the same instant—or two dispatch workers offering the same ride—must never end up believing they both claimed the same driver or assigned the same ride twice.

## Requirements

The system must ingest periodic location pings from active drivers and accept ride requests from riders. When a rider requests a trip, the matcher locates nearby available drivers, offers the ride, and assigns at most one driver to that ride.

A second accept for an already-assigned ride (or a second ride assigned to an already-busy driver) must fail cleanly. Dynamic surge pricing, ETA routing graphs, and map tile rendering are out of scope for this baseline design.

## Estimates

Assume 10,000 active drivers in a metro region, each reporting their GPS coordinates every 5 seconds. That produces `10,000 / 5 = 2,000` location writes per second across the spatial index. Ride-matching reads are far less frequent than location pings, but each match must stay bounded to a handful of grid cells rather than scanning all 10,000 driver rows.

| Assumption | Value |
| --- | --- |
| Drivers | 10000 |
| Update interval | 5 seconds |
| Location writes per second | 2000 |
| Match | rider cell plus neighbor cells |

If a product change lowers the GPS ping interval from 5 seconds to 1 second, location writes jump fivefold to 10,000 writes per second. Size the spatial index for that write rate before adding sophisticated ranking logic.

## High-level design

A location writer service ingests driver pings, maps `(lat, lon)` to a spatial cell ID (such as a Geohash or H3 cell), and updates the driver's latest position in the cell index. When a rider requests a trip, the match service queries the rider's cell and its immediate neighbors, ranks nearby candidates, and claims the match using a single atomic conditional update.

:::diagram
title: Locations in, one assignment out
caption: Drivers write a cell id often. A ride request reads that cell and its neighbors, then one conditional update assigns a single driver.
lane: driver | location writer | cell index
lane: rider | match | cell index | conditional assign
:::

The conditional database update—not the push notification to the driver's phone—is the canonical source of truth for who owns the ride.

## Deep dive

The cell index stores only each driver's latest coordinates, availability status, and current cell ID (such as a Geohash prefix), overwriting the previous entry on every 5-second ping rather than appending an unbounded GPS breadcrumb log. Attach a short TTL (such as 30 seconds) to each driver entry so a driver whose app crashes or loses signal automatically drops out of the active pool instead of appearing as a ghost car on the map. Trip-history replay, if needed, belongs in a separate append-only stream.

When matching a rider, querying only the rider's exact cell misses a driver who is 100 meters away across a grid boundary. Reading the rider's cell plus its 8 surrounding neighbor cells (a 3x3 grid window) ensures boundary drivers are included while keeping the candidate set small enough to sort by straight-line or road distance in memory. If the highest-ranked driver declines or fails to respond within a short offer window, the matcher simply moves to the next candidate in the sorted list.

Once a candidate driver is chosen, claim the assignment with an atomic conditional update on the ride (and/or driver) row: `UPDATE rides SET driver_id = ?, status = 'ASSIGNED' WHERE ride_id = ? AND status = 'REQUESTED'`. If `0` rows are updated, another matcher or driver already claimed the ride, so the worker stops or moves to the next candidate. Never hold a database lock while waiting for a driver's phone to respond over mobile networks; dispatch offers asynchronously with a short acceptance timeout, and let the conditional update decide the winner.

## Trade-offs

Choosing finer grid cells shrinks the number of drivers returned per cell, which keeps sorting fast in dense downtown areas, at the cost of reading more neighbor cells in sparse suburbs to find enough candidates. Coarser cells require fewer cell lookups, but can return hundreds of drivers in a busy city center that all have to be filtered and sorted.

Increasing the driver ping frequency from every 5 seconds to every 1 second gives matchers fresher coordinates and smoother map animations, at the cost of multiplying location write throughput by 5x. Similarly, skipping the conditional `WHERE status = 'REQUESTED'` check makes the assignment path look simpler, but guarantees double-assigned rides whenever two dispatchers race.

Finally, storing only the latest position in the in-memory cell index keeps memory tiny and writes fast, while giving up historical route playback unless you fork pings to a separate time-series or log store.

## Summary

- 10,000 drivers reporting every 5 seconds generate 2,000 location writes per second.
- Index drivers by spatial grid cell (Geohash or H3) so matches read the rider's cell plus adjacent neighbors instead of scanning all drivers.
- Store only each driver's latest location and availability in the hot spatial index.
- Use an atomic conditional update (`WHERE status = 'REQUESTED'`) as the single source of truth for ride assignment.
- Never hold database locks across slow mobile push calls to a driver's phone.

## Practice

1. If 10,000 drivers report their location every 5 seconds, what is the location write rate?

:::answer
`10,000 / 5 = 2,000` location writes per second.
:::

2. Which spatial cells does the match service query for a rider's pickup location?

:::answer
The rider's current cell and its immediate neighboring cells (e.g., a 3x3 window), avoiding a full scan of all 10,000 drivers.
:::

3. In a conditional ride assignment update, what does `0` rows updated mean?

:::answer
Another worker or driver already claimed the ride first; this candidate did not win the assignment.
:::

## Interview Q&A

:::qa
Why use a spatial cell index instead of querying raw latitude/longitude across all drivers?
---
Scanning all 10,000 drivers on every ride request does not scale, whereas hashing `(lat, lon)` into a grid cell turns lookup into a bounded read of one cell and its neighbors.
:::

:::qa
Why must the matcher read neighboring cells in addition to the rider's cell?
---
A rider standing near a cell boundary could be 50 meters from an available driver sitting just across the border in an adjacent cell.
:::

:::qa
How does a conditional update prevent double-assigning a ride?
---
Two dispatch workers racing to assign the same ride both execute `WHERE ride_id = ? AND status = 'REQUESTED'`. The database serializes the row lock so only one sees `1` row updated; the loser sees `0` and aborts.
:::

:::qa
What location state should live in the hot spatial index?
---
Only the driver's latest `(lat, lon)`, cell ID, and availability status—not full historical GPS trails, which belong in an offline analytics or trip-replay store.
:::

:::qa
What is out of scope in this baseline ride-hailing design?
---
Dynamic surge pricing, turn-by-turn map tile rendering, and road-network ETA routing. Keeping them separate isolates the core location-ingestion and atomic-matching problem.
:::

## Problems

Review these reference docs for the load balancers, caches, queues, and storage primitives used across this design.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)

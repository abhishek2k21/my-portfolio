---
title: Shuttle board
slug: shuttle-board
section: sde-projects
description: The board says how many hops sit between two stops, and when the next shuttle leaves.
tags: [project, shuttle-board]
template: guide
code: none
---

## Why it matters

The campus shuttle question is not a list of stops. The question is how many hops sit between the gate and the lab, and at what time the next bus leaves.

A stop is a node in a graph. The line between two stops is an edge. Here each edge is one hop. There is no weight. A weight exists when one line is longer or costlier than another. Here you only want the count of buses you change.

The way to count hops is BFS. BFS means breadth-first search. Near stops come first, then the stops beyond them. The first time you reach a stop, that path has the fewest hops, because every edge is the same.

If there is no path, the answer is `-1`. `-1` is not zero. Zero is when from and to are the same stop. You are already there, so the hops are zero. `-1` means no edge takes you there at all.

The next shuttle comes from the timetable. It is the first departure after the time now. A bus that has already left is not next.

The MVP is one route. The stretch is many routes, and their hops stay apart. Time lives in a database column.

In an interview you can show a BFS distance and one SQL timetable as separate points.

## Features

This section builds the board for one route first. Many routes come after both hop and next pass their tests.

| | MVP | stretch |
| --- | --- | --- |
| What | One route, hops and next | Many routes |
| API | hops, next | a route id |
| Data | edges and departures | a route column |
| Done | A known path returns hops, no path returns -1 | Two routes stay separate |

The MVP is finished when a known path returns hops and no path returns `-1`. The stretch is finished when the counts of two routes do not leak into each other.

## Chapters

From these links, take the graph and the timetable.

- [Shortest path](../../dsa/shortest-path/)
- [Graphs](../../dsa/graphs-bfs-dfs/)
- [Joins](../../sql/joins/)
- [Filtering](../../sql/filtering-sorting/)
- [REST](../../spring/rest-controller/)

From shortest path, take this difference. When each edge has its own weight, Dijkstra runs. When each edge is one hop, BFS is enough. Do not use Dijkstra here. It does extra work and the answer is the same, and you show the wrong tool.

From graphs, take the order of BFS. Put a stop on a queue, mark it visited, and put its neighbours on later. Without visited, the same stop keeps spinning.

From joins, attach a departure to its stop. The next query reads the stop row and its departures together.

From filtering, take `depart_at > now`. Sorting brings the soonest time to the top. Limit keeps one row.

From REST, hops and next are separate paths. Do not mix them into one response. A rider sometimes asks only for hops, and sometimes only for the time.

## Architecture

In the diagram the rider asks the board for hops. The hop counter counts edges. The timetable reads the next departure.

:::diagram
title: Hops then the next bus
caption: The board counts hops between stops, then reads the timetable for the next departure after now.
lane: rider | hop counter | timetable
:::

The rider sends from and to. The hop counter builds the graph from the edges table. That graph is not written into the code on every request. When the table changes, the hops change, without a new deploy.

The counter runs BFS. It starts at from. Each edge adds one hop. The moment it reaches to, that number is the answer. If it never reaches to, the answer is `-1`.

The timetable is a separate table. Next is the departure at that stop which is after now and which is the soonest. The hop count does not change this time. There are two questions. How many hops. Which bus.

In the stretch, a route id sits on both the edge and the departure. BFS takes only the edges of that route. Do not add the route column in the MVP.

## Data and API

`GET /hops?from=&to=` returns the distance. Both query params are stop ids. If from and to are the same, the answer is `0`. If a path exists, the answer is the hop count. If no path exists, the answer is `-1`.

`GET /next?stop=` returns the next departure. The answer should include the time and the stop id. A row from before now is not in this answer. If no row is coming, return an empty answer. Do not return `-1`. `-1` is the signal for hops, not for time.

The tables are these. Stops have an id and a name. Edges have a from stop and a to stop. Departures have a stop id and a depart time. In the stretch, both tables gain a route id.

Build the graph from the edges. Do not hard-code the stop list inside the request. Hard-code means writing `0, 1, 3` into the code. For a test you insert rows. You do not hide them in the code.

Here is a sample you will put in test data. An edge from `0` to `1`, and an edge from `1` to `3`. From `0` to `3` is two hops. From `0` to `0` is zero hops. From `0` to `9` is `-1` when no edge reaches `9`.

For next, keep departures. One row is before now, and one row is after now. The answer is the later row. The earlier row is not called next.

## Milestones

Each line is true only after you have seen the number in the response.

1. Hops on a path. Done when: stop 0 to stop 3 returns two hops, on the sample data with one stop in between.
2. No path. Done when: the answer is -1.
3. The next departure. Done when: the first row after now comes back.

For the first check, insert the edges written above. For the second check, pick a stop that no edge reaches. For the third check, the test sets the time now itself, so the same row comes back tomorrow.

## Hints

Build the graph from the edges table. Keep BFS like the program in the graph lesson. Forgetting the visited set turns one stop into hops again and again, and the number never stops.

The next query is this. `depart_at > now order by depart_at limit 1`. `now` is the database time, not a string. A string compare can show `9:00` as later than `10:00` when the format is text.

Keep `-1` and `0` apart in one helper. Do not run BFS when the stop is the same. Return `0` first. Otherwise a bug will turn zero into `-1`.

Write Dijkstra when you add weights. The MVP has no weight column. If an interviewer asks, say each edge is one hop, so BFS is the search.

In the stretch, route id is a filter in the query, not an if beside it. If the edges of two routes walk in one list, the hop count is a lie. In the MVP, keep rows for one route only, so this bug does not arrive yet.

## Testing and deployment

On the sample path, the answer is `2`, where `0` to `3` is two edges away. The same stop returns `0`. A disconnected stop returns `-1`. Next does not return a row from before now, and it does return the first row after now.

Also insert a graph with a cycle, such as `0` to `1` and `1` to `0`. The hop from `0` to `1` must be one, not unlimited. That is the visited test.

Each test inserts its own edges and departures and clears them after. An old edge steals the next test's `-1`.

Keep one database file on your machine. Use Docker when the stretch splits the timetable and the hop counter into separate processes. The health check passes when, after a restart, the same edges return the same hops. A graph hidden in code stays old after a restart even when the table has changed.

## Resume

Fill the brackets after you have counted the lookups yourself.

- Built a campus shuttle board. Hop count and next departure. `[your measured lookups]` lookups ran.
- No path returns -1. Those lookups were `[your measured misses]`.
- The timetable comes from SQL. The routes were `[your measured routes]`.

The first blank counts `/hops` and `/next` calls you ran in a test or a demo. The second counts hop answers that were `-1`. The third counts routes you stored in the table. Do not write a guess. If the MVP has one route, write the count that is actually in the table.

## Interview Q&A

:::qa
Who counts the hops?
---
BFS counts the hops. Each edge is one hop, with no weight. The queue looks at a near stop first, so the number you get is the fewest hops. Dijkstra belongs when edges have different weights. There is no weight column here, so BFS is enough. Without a visited set, the same search gets stuck in a cycle.
:::

:::qa
Which row is next?
---
Next is the first departure after the time now. The query sorts `depart_at` in increasing order and takes one row. A bus that has already left is not in this answer. If no row is coming, the answer is empty. You do not send `-1` here, because `-1` is what you return when there is no hop path.
:::

:::qa
What does -1 mean?
---
`-1` means there is no path. It is not a distance of zero. Zero is when from and to are the same stop, because the rider is already at that stop. Do not turn these into one number. The client shows `-1` as the shuttle does not reach this stop, and it shows `0` as you are already there.
:::

:::qa
Why is the graph not written into the code on every request?
---
Stops and edges live in the table. A new stop is an inserted row, not a code change. A hard-coded graph drifts away from the table, and after a restart it still shows the old path. BFS runs on the rows that are in the table now. In the stretch, the route id filters those same rows.
:::

## Pitfalls

- Using Dijkstra when every edge is one hop. The tool is wrong, even if the number comes out the same.
- Calling a past departure next. Next is only the first row after now.
- Hard-coding the graph into the code on every request. When the table changes, the hops do not.
- Turning `-1` and `0` into the same answer. One means no path, and the other means the rider is already there.
- Walking the edges of many routes together. The hop count then includes a stop from another route.

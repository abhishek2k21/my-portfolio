---
title: Shuttle board
slug: shuttle-board
section: sde-projects
description: How many hops from stop to stop. The next shuttle on the timetable.
tags: [project, shuttle-board]
template: guide
code: none
---

## Why it matters

A campus shuttle question is not a CRUD list of stops. The question is how many hops from the gate to the lab and what time the next bus is. In an interview you can show a BFS distance and a SQL timetable.

Point 1. Stops are graph nodes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. An edge is one hop, not a weight. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The next shuttle is the first timetable row after now. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The MVP is one route. The stretch is many routes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. Distance -1 means there is no path. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time column lives in the database. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One route, hops and next | Many routes |
| API | hops, next | a route id |
| Data | edges and departures | a route column |
| Done | A known path returns hops, no path returns -1 | Two routes stay separate |

## Chapters

- [Shortest path](../../dsa/shortest-path/)
- [Graphs](../../dsa/graphs-bfs-dfs/)
- [Joins](../../sql/joins/)
- [Filtering](../../sql/filtering-sorting/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: Hops then the next bus
caption: The board counts hops between stops, then reads the timetable for the next departure after now.
lane: rider | hop counter | timetable
:::

## Data and API

`GET /hops?from=&to=` returns the distance. `GET /next?stop=` returns the next departure.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Hops on one path.
Done when: 0 to 3 is two hops.

2. No path.
Done when: the result is -1.

3. Next departure.
Done when: the first row after now.

## Hints

Build the graph from an edges table. Keep BFS like the chapter program. The next query is `depart_at > now order by depart_at limit 1`.

Point 1. Stops are graph nodes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. An edge is one hop, not a weight. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The next shuttle is the first timetable row after now. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The MVP is one route. The stretch is many routes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. Distance -1 means there is no path. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time column lives in the database. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

A connected pair returns 2. A disconnected stop returns -1. Next does not return a row from before now.

Point 1. Stops are graph nodes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. An edge is one hop, not a weight. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. The next shuttle is the first timetable row after now. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The MVP is one route. The stretch is many routes. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. Distance -1 means there is no path. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The time column lives in the database. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a campus shuttle board with hop count and the next departure. It served `[your measured lookups]` lookups.
- No path returns -1. Those lookups were `[your measured misses]`.
- The timetable comes from SQL. There were `[your measured routes]` routes.

## Interview Q&A

:::qa
Who counts hops?
---
BFS, every edge is one hop. There is no weight. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Which row is next?
---
The first departure after now. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
What does -1 mean?
---
No path. Not a distance of zero. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Using Dijkstra when every edge is one hop.
- Calling a past departure the next one.
- Hard-coding the graph on every request.
- Putting many routes into the MVP.


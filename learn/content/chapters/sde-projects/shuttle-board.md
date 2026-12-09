---
title: Shuttle board
slug: shuttle-board
section: sde-projects
description: Stop se stop kitne hop. Agli shuttle ka time table.
tags: [project, shuttle-board]
template: guide
code: none
---

## Why it matters

Campus shuttle ka sawal CRUD stops ki list nahi hai. Sawal yeh hai ki gate se lab kitne hop hain aur agli gaadi ka time kya hai. Interview mein aap BFS distance aur ek SQL timetable dikha sakte ho.

Point 1. Stops graph ke nodes hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Edge ek hop hai, weight nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Next shuttle time table se aata hai, ab se baad ka pehla. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. MVP ek route. Stretch kai routes. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. Distance -1 matlab raasta nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time column database mein hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek route, hops aur next | Kai routes |
| API | hops, next | route id |
| Data | edges, departures | route column |
| Done | Known path pe hop, no path -1 | Do routes alag |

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

`GET /hops?from=&to=` distance deta hai. `GET /next?stop=` agli departure deta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Hops ek path pe.
Ho gaya jab: 0 se 3 do hop.

2. Koi path nahi.
Ho gaya jab: -1.

3. Next departure.
Ho gaya jab: ab se baad ki pehli row.

## Hints

Graph ko edges table se banao. BFS ko chapter ke program jaisa rakho. Next query `depart_at > now order by depart_at limit 1`.

Point 1. Stops graph ke nodes hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Edge ek hop hai, weight nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Next shuttle time table se aata hai, ab se baad ka pehla. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. MVP ek route. Stretch kai routes. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. Distance -1 matlab raasta nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time column database mein hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Path wale pair pe 2. Juda hue stop pe -1. Next ab se pehle ki row na de.

Point 1. Stops graph ke nodes hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Edge ek hop hai, weight nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Next shuttle time table se aata hai, ab se baad ka pehla. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. MVP ek route. Stretch kai routes. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. Distance -1 matlab raasta nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time column database mein hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Campus shuttle board banaya. Hop count aur next departure. `[your measured lookups]` lookups hue.
- Bina path ke -1. Aise lookups `[your measured misses]` the.
- Timetable SQL se aati hai. Routes `[your measured routes]` the.

## Interview Q&A

:::qa
Hop kaun ginata hai?
---
BFS, har edge ek hop. Weight nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Next kaun si row?
---
Ab se baad ki pehli departure. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
-1 ka matlab?
---
Raasta nahi. Zero distance nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Dijkstra jab sab edges ek hop hon.
- Past departure ko next kehna.
- Graph ko har request pe hard-code.
- Kai routes ko MVP mein.


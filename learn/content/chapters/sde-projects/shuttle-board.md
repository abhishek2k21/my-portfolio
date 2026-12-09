---
title: Shuttle board
slug: shuttle-board
section: sde-projects
description: Board batata hai do stops ke beech kitne hop hain, aur agli shuttle kab chhutegi.
tags: [project, shuttle-board]
template: guide
code: none
---

## Why it matters

Campus shuttle ka sawal stops ki list nahi hai. Sawal yeh hai ki gate se lab kitne hop hain, aur agli gaadi kis time chhutegi.

Stop graph ka node hai. Do stops ke beech ki line edge hai. Yahan har edge ek hop hai. Weight nahi hai. Weight tab hota hai jab ek line doosri se lambi ya mehengi ho. Yahan aap sirf gaadi badalne ki ginti chahte ho.

Hop ginne ka tarika BFS hai. BFS ka matlab hai breadth-first search. Pehle paas wale stops, phir unke aage wale. Jo stop pehle milta hai, wahi sabse kam hop ka raasta hai, kyunki har edge ek jaisa hai.

Raasta na ho to jawab `-1` hai. `-1` zero nahi hai. Zero tab hota hai jab from aur to ek hi stop hon. Aap pehle se wahan ho, isliye hop zero hain. `-1` ka matlab hai koi edge aapko wahan le hi nahi jaati.

Agli shuttle time table se aati hai. Ab ke time ke baad ki pehli departure. Jo gaadi nikal chuki hai, woh next nahi hai.

MVP ek route hai. Stretch kai routes hain, aur unke hop alag rehte hain. Time database ke column mein hai.

Interview mein aap BFS distance aur ek SQL timetable alag se dikha sakte ho.

## Features

Is section mein pehle ek route ka board banta hai. Kai routes tab aate hain jab hop aur next dono test se pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek route, hops aur next | Kai routes |
| API | hops, next | route id |
| Data | edges, departures | route column |
| Done | Known path pe hop, no path -1 | Do routes alag |

MVP tab khatam hai jab pata raasta hop de aur bina raaste ke `-1` aaye. Stretch tab khatam hai jab do routes ki ginti ek doosre mein na ghusen.

## Chapters

In links se graph aur time table ka hissa lo.

- [Shortest path](../../dsa/shortest-path/)
- [Graphs](../../dsa/graphs-bfs-dfs/)
- [Joins](../../sql/joins/)
- [Filtering](../../sql/filtering-sorting/)
- [REST](../../spring/rest-controller/)

Shortest path se yeh farq lo. Jab har edge ka weight alag ho to Dijkstra chalta hai. Jab har edge ek hop ho to BFS kaafi hai. Yahan Dijkstra mat lagao. Woh zyada kaam karega aur jawab wahi hoga, lekin aap galat tool dikhaoge.

Graphs se BFS ka order lo. Queue mein stop daalo, visited mark karo, neighbour baad mein daalo. Visited ke bina ek hi stop ghumti rehti hai.

Joins se departure ko stop se jodo. Next query stop ki row aur uske departures ek saath padhti hai.

Filtering se `depart_at > now` lo. Sort se sabse chhoti aane wali time upar aati hai. Limit ek row rakhta hai.

REST se hops aur next alag path hon. Dono ko ek response mein mat gholo. Rider kabhi sirf hop maangta hai, kabhi sirf time.

## Architecture

Diagram mein rider board se hop maangta hai. Hop counter edges ginata hai. Timetable agli departure padhti hai.

:::diagram
title: Hops then the next bus
caption: The board counts hops between stops, then reads the timetable for the next departure after now.
lane: rider | hop counter | timetable
:::

Rider from aur to bhejta hai. Hop counter edges ki table se graph banata hai. Woh graph har request pe code mein likha hua nahi hota. Table badlegi to hop bhi badlega, bina naye deploy ke.

Counter BFS chalata hai. From se shuru karta hai. Har edge ek hop jodti hai. To milte hi woh number jawab hai. To na mile to `-1`.

Timetable alag table hai. Next us stop ki woh departure hai jo ab se baad hai aur sabse paas hai. Hop count is time ko nahi badalta. Do sawal hain. Kitne hop. Kab ki gaadi.

Stretch mein route id edge aur departure dono pe hai. BFS sirf us route ki edges uthata hai. MVP mein route column mat jodo.

## Data and API

`GET /hops?from=&to=` distance deta hai. Dono query param stop id hain. From aur to same hon to `0`. Raasta ho to hop ka number. Raasta na ho to `-1`.

`GET /next?stop=` agli departure deta hai. Jawab mein time aur stop id hona chahiye. Ab se pehle ki koi row is jawab mein nahi aati. Koi aane wali row na ho to khali jawab do, `-1` mat do. `-1` hop ka signal hai, time ka nahi.

Tables yeh hain. Stops mein id aur naam. Edges mein from stop aur to stop. Departures mein stop id aur depart time. Stretch mein dono tables pe route id aata hai.

Graph ko edges se banao. Request ke andar stops ki list hard-code mat karo. Hard-code ka matlab hai code mein `0, 1, 3` likh dena. Test ke liye aap rows insert karte ho, code mein nahi.

Ek sample jo aap test data mein daaloge. Edge `0` se `1`, aur `1` se `3`. `0` se `3` do hop hain. `0` se `0` zero hop hain. `0` se `9` tab `-1` hai jab `9` tak koi edge na ho.

Next ke liye departures rakho. Ek row ab se pehle, ek row ab se baad. Jawab baad wali row hai. Pehle wali row next nahi kehlati.

## Milestones

Har line tab sach hai jab aapne number response mein dekha ho.

1. Hops ek path pe. Ho gaya jab: stop 0 se stop 3 do hop aayein, us sample data pe jisme beech mein ek stop hai.
2. Koi path nahi. Ho gaya jab: jawab -1 ho.
3. Next departure. Ho gaya jab: ab se baad ki pehli row aaye.

Pehle check mein wahi edges insert karo jo upar likhi hain. Doosre check mein ek aisa stop lo jo kisi edge se juda na ho. Teesre check mein ab ka time test khud set kare, taaki kal bhi wahi row aaye.

## Hints

Graph ko edges table se banao. BFS ko graph wale chapter ke program jaisa rakho. Visited set bhoolna ek hi stop ko baar baar hop bana deta hai, aur number kabhi rukta nahi.

Next query seedha yeh hai. `depart_at > now order by depart_at limit 1`. `now` database ka time ho, string na ho. String compare `9:00` ko `10:00` se bada dikha sakta hai agar format text hai.

`-1` aur `0` ko ek helper mein alag rakho. Same stop pe BFS mat chalao. Pehle hi `0` lautao. Warna koi bug zero ko `-1` bana dega.

Dijkstra tab likho jab aap weight jodoge. MVP mein weight column hai hi nahi. Interviewer pooche to bolo har edge ek hop hai, isliye BFS.

Route id stretch mein filter hai, `if` ki jagah query mein. Do routes ki edges ek list mein ghumengi to hop jhootha ho jaayega. MVP mein ek hi route ki rows rakho, taaki yeh bug abhi na aaye.

## Testing and deployment

Path wale pair pe `2`, us sample pe jisme `0` se `3` do edge door hai. Same stop pe `0`. Juda hue stop pe `-1`. Next ab se pehle ki row na de, aur ab se baad ki pehli row de.

Ek cycle wala graph bhi daalo, jaise `0` se `1` aur `1` se `0`. Hop `0` se `1` ek hona chahiye, unlimited nahi. Yeh visited ka test hai.

Har test apni edges aur departures insert kare aur baad mein saaf kare. Purani edge agle test ka `-1` chura leti hai.

Local pe ek database file rakho. Docker tab jab stretch mein timetable aur hop counter alag process hon. Health check tab pass hai jab restart ke baad wahi edges se wahi hop aaye. Code mein chhupa graph restart pe purana reh jaata hai jab table badal chuki ho.

## Resume

Bracket tab bharo jab aapne lookups khud gine hon.

- Campus shuttle board banaya. Hop count aur next departure. `[your measured lookups]` lookups hue.
- Bina path ke jawab -1 hota hai. Aise lookups `[your measured misses]` the.
- Timetable SQL se aati hai. Routes `[your measured routes]` the.

Pehli ginati `/hops` aur `/next` calls ki hai jo aapne test ya demo mein chalaayi. Doosri un hops ki hai jinka jawab `-1` tha. Teesri un routes ki hai jo aapne table mein rakhe. Andaza mat likho. MVP mein routes ek hi ho to wahi likho jo table mein hai.

## Interview Q&A

:::qa
Hop kaun ginata hai?
---
BFS hop ginata hai. Har edge ek hop hai, weight nahi. Queue paas wale stop ko pehle dekhti hai, isliye jo number milta hai woh sabse kam hop hai. Dijkstra tab chahiye jab edges ka weight alag ho. Yahan weight column hai hi nahi, isliye BFS kaafi hai. Visited set ke bina yahi search ek cycle mein atak jaati hai.
:::

:::qa
Next kaun si row hai?
---
Next ab ke time ke baad ki pehli departure hai. Query `depart_at` ko badhte order mein sort karti hai aur ek row leti hai. Jo gaadi nikal chuki hai woh is jawab mein nahi aati. Koi aane wali row na ho to jawab khali hota hai. `-1` yahan nahi bhejte, kyunki `-1` tab hota hai jab hop ka raasta na ho.
:::

:::qa
-1 ka matlab kya hai?
---
`-1` ka matlab hai raasta nahi hai. Zero distance nahi hai. Zero tab hota hai jab from aur to ek hi stop hon, kyunki rider pehle se us stop pe hai. In dono ko ek number mat banao. Client `-1` pe yeh dikhata hai ki shuttle is stop tak nahi jaati, aur `0` pe yeh dikhata hai ki aap utar chuke ho.
:::

:::qa
Graph har request pe code mein kyun nahi likhte?
---
Stops aur edges table mein hain. Naya stop aaye to row insert hoti hai, code change nahi. Hard-code wala graph table se alag ho jaata hai, aur restart ke baad bhi purana raasta dikhata hai. BFS un rows se chalta hai jo ab table mein hain. Stretch mein route id unhi rows pe filter lagata hai.
:::

## Pitfalls

- Dijkstra laga dena jab saari edges ek hop hon. Tool galat hai, chahe number sahi nikle.
- Past departure ko next keh dena. Next sirf ab ke baad ki pehli row hai.
- Graph ko har request pe code mein hard-code kar dena. Table badlegi to hop nahi badlega.
- `-1` aur `0` ko ek hi jawab bana dena. Ek mein raasta nahi, doosre mein rider pehle se wahan hai.
- Kai routes ki edges ek saath ghum lena. Hop doosre route ka stop gin leta hai.

---
title: Notice feed
slug: notice-feed
section: sde-projects
description: A small hostel notice is copied into each member list. A large notice is stored once and pulled.
tags: [project, notice-feed]
template: guide
code: none
---

## Why it matters

Copying every notice into every person's list gets expensive when the hostel is large. Fanout is fine for a small group. A large group stores one copy and pulls. This is a small form of a news feed, not a clone of a company.

Point 1. A small group gets an inbox row per member. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A large group stores one notice row and a cursor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pagination uses a cursor, not a deep offset. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The read cursor is a separate column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is the small group. The stretch is the large-group pull. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The author id sits on the notice. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | Small-group fanout | Large-group pull |
| API | post notice, get feed | a cursor page |
| Data | inbox rows | one notice plus a cursor |
| Done | Each member gets one row | A large group is one write |

## Chapters

- [News feed](../../system-design/news-feed/)
- [Pagination](../../system-design/pagination/)
- [Indexes](../../sql/indexes/)
- [REST](../../spring/rest-controller/)
- [Queues](../../dsa/queue-deque/)

## Architecture

:::diagram
title: Copy or pull
caption: A small hostel copies the notice into each inbox. A large hostel stores one notice and each member pulls the next page.
lane: author | notice store | member inbox
:::

## Data and API

`POST /notices` takes text and a group id. `GET /feed?cursor=` returns the next page.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Fanout in a small group.
Done when: each member has one inbox row.

2. A feed page.
Done when: the next page follows the cursor.

3. A read cursor.
Done when: the same notice is not stuck at the top.

## Hints

Make the cursor the last id. Do not skip with a huge offset. Keep the group-size cutoff as a named constant and comment it.

Point 1. A small group gets an inbox row per member. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A large group stores one notice row and a cursor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pagination uses a cursor, not a deep offset. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The read cursor is a separate column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is the small group. The stretch is the large-group pull. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The author id sits on the notice. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

After a post to two members there are two inbox rows. Without a cursor you get the first page. With a cursor you get the next.

Point 1. A small group gets an inbox row per member. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. A large group stores one notice row and a cursor. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Pagination uses a cursor, not a deep offset. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The read cursor is a separate column. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is the small group. The stretch is the large-group pull. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. The author id sits on the notice. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a hostel notice feed. A small group uses fanout. It sent `[your measured notices]` notices.
- The feed uses cursor pagination. A typical page was `[your measured page size]`.
- The large-group stretch stores one copy. The cutoff was `[your chosen member cutoff]` members.

## Interview Q&A

:::qa
When fanout?
---
When the members are few. One row each. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
When pull?
---
When the group is past the cutoff. One notice row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
What is the cursor?
---
The last id. Not an offset. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Fanout for every group.
- A deep page through offset.
- Mixing the read cursor into the notice row.
- Claiming a company's feed internals.


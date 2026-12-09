---
title: Notice feed
slug: notice-feed
section: sde-projects
description: In a small hostel the notice is copied into each member list, and in a large hostel the notice is saved once.
tags: [project, notice-feed]
template: guide
code: none
---

## Why it matters

Copying one post into every member's list is fine while the group is small. When the hostel is large, that copy gets expensive. One notice becomes a huge number of rows, and one write stalls.

The small-group way is fanout. Fanout means writing one copy of the notice into each member's inbox row. The member reads their own list. They do not have to pick their notices out of the whole hostel.

The large-group way is pull. The notice is saved once. Each member asks for the next page. The page cursor is the last notice id the member has seen. A cursor means I have read up to here. The next page is the notices after that id.

Do not take a deep page with an offset. An offset means skip this many rows and then read. If a new notice arrives in the middle, the start of the page moves, and a deep number reads slowly.

The read cursor is a separate column. Do not mix it into the notice row. What each member has read is different.

The MVP is the small group. The stretch is pull for a large group. This is your hostel board. Do not claim the internal design of a company's feed.

## Features

This section builds the small group first. The large group comes after the fanout test passes.

| | MVP | stretch |
| --- | --- | --- |
| What | Small-group fanout | Large-group pull |
| API | post notice, get feed | a cursor page |
| Data | inbox rows | one notice plus a cursor |
| Done | Each member gets one row | A large group is one write |

The MVP is finished when each member has one inbox row. The stretch is finished when a large group writes one notice, not a copy for each member.

## Chapters

From these links, take the feed idea, not a company story.

- [News feed](../../system-design/news-feed/)
- [Pagination](../../system-design/pagination/)
- [Indexes](../../sql/indexes/)
- [REST](../../spring/rest-controller/)
- [Queues](../../dsa/queue-deque/)

From the news feed lesson, take the difference between fanout and pull. A small group gets a copy. A large group gets one row, and the reader comes to it. If that lesson uses a company as an example, do not turn the example into a fact about your hostel.

From pagination, take the cursor. The rows after the last id are the next page. Do not bring a deep offset page in here.

From indexes, take the column the feed query uses. For an inbox, that is member id and notice id. For pull, that is group id and notice id. Without an index, every page walks the whole table.

From REST, keep post and get apart. The page cursor arrives on the query string, not in the body.

From queues, remember the order. A new notice should not appear behind an old one. The order is created time or id, not a list in memory.

## Architecture

In the diagram the author writes a notice. In a small hostel the store copies it into each inbox. In a large hostel one notice stays, and the member pulls the next page.

:::diagram
title: Copy or pull
caption: A small hostel copies the notice into each inbox. A large hostel stores one notice and each member pulls the next page.
lane: author | notice store | member inbox
:::

The author sends text and a group id. The store looks at the group size. If the size is under the constant in your code, it writes an inbox row for each member. If the size is over the constant, it writes only one notice row. You choose that constant and you write it in a comment. There is no fixed universal number.

The member asks for the feed. In a small group the answer is that member's inbox rows. In a large group the answer is the notices in that group that come after the member's cursor. Both shapes can arrive from one get, and the query inside is different. The client receives the next cursor for the page. If there is no next page, the cursor is empty.

The read cursor sits on the member's own row. It does not sit on the notice row. Two members can read the same notice at different times.

## Data and API

`POST /notices` takes text and a group id. The author id is written on the notice. Do not trust a name from the body once you have a logged-in user. In the MVP you may send the author id directly, and the column still lives on the notice.

`GET /feed?cursor=` returns the next page. An empty cursor means the first page. A cursor means the notices after that id. Keep the page size small and make it a constant. The answer contains the notices and the next cursor. If there is no next page, the cursor is empty.

The small-group tables are these. A notice has id, author id, group id, text, and created time. An inbox has member id and notice id. A large group does not get inbox rows. The read cursor is a separate table with member id and last notice id.

The cutoff is one named constant in code. The comment says a group under it is fanout and a group over it is pull. That number reaches the resume only after you have chosen it. Do not write a company's number here.

Run one small case. The group has Meera and Arun. You post a notice. The inbox has two rows. Meera takes the first page with no cursor. She uses the last id as the cursor and asks for the feed again. The second page does not put the first notice at the top. Once the read cursor is saved, that notice does not sit at the top again.

## Milestones

Each line is true only after you have counted the rows.

1. Fanout in a small group. Done when: each member has one inbox row.
2. A page of the feed. Done when: the next page arrives after the cursor.
3. The read cursor. Done when: the same notice does not sit at the top again.

For the first check, one post to two members leaves two inbox rows. For the second check, the last id of the first page becomes the cursor and returns the second page, and the first notice is not in that second page. For the third check, save the read cursor and load the feed again. A notice already read is not at the top.

## Hints

Make the cursor the last id. Do not leave a large number in `offset`. If a new row arrives in the middle, an offset page can skip two notices or show one notice twice. A query for rows after an id stays stable while ids increase.

Keep the group-size cutoff as one constant. Do not write a magic number on every request. The comment says you chose the number for this exercise. If you change it later, you change one place.

Write fanout in one transaction. The notice row and all inbox rows commit together. A half fanout shows that some members got the notice and some did not.

Do not turn the read cursor into an update of the notice. `last_read_id` belongs on the member's row. The notice row stays the same for every member.

Do not start the large group before the MVP. First the inbox for two members is correct. Then, above the cutoff, check one notice and zero inbox rows.

Put an index on member id, and on group id plus notice id. Without an index the feed can look right and run slowly, and you write a slowness number only after you have measured it yourself.

## Testing and deployment

After a post to two members, there are two inbox rows. With no cursor, the first page arrives in the order the notices were created. With a cursor, the second page arrives without the first notice.

One member's read does not change another member's page. The read cursor is separate.

After a post to a group over the cutoff, there is one notice row and there are zero inbox rows. That is the stretch test. Do not treat it as a failure before the MVP passes.

Keep one database file on your machine. Use Docker when the stretch splits readers and writers into separate processes. The health check passes when, after a restart, the same notices and the same inbox rows show up. A feed kept in memory is empty after a restart.

## Resume

Fill the brackets after you have counted them from your own run. The cutoff is the number you chose in the constant, not a claim from outside.

- Built a hostel notice feed. Small groups use fanout. `[your measured notices]` notices were posted.
- The feed uses cursor pagination. A typical page was `[your measured page size]`.
- The large-group stretch keeps one copy. The cutoff was `[your chosen member cutoff]` members.

The first blank counts posted notices. The second is the page size you kept in the constant and saw in the test. The third is the cutoff you wrote in code. Do not turn them into guesses.

## Interview Q&A

:::qa
When do you use fanout?
---
Fanout is used when the group is small. One inbox row is written for each member, so the member reads their own list directly. When the group is large, that copy creates a great many rows on every post. The cutoff is a constant in your code, which you chose yourself. Do not quote a company's internal number here.
:::

:::qa
When do you use pull?
---
Pull is used when the group is over the cutoff. The notice is written once. Each member asks for the feed and takes the page after the cursor. An inbox copy is not created. One post stays one write. What the member has read lives in a separate read cursor, not on the notice row.
:::

:::qa
What is a cursor, and why not an offset?
---
A cursor is the id of the last notice that went on this page. The next page is the rows after that id. An offset reads by skipping a count of rows. If a new notice arrives in the middle, the offset page moves, and a very large offset runs slowly. While ids keep increasing, the cursor query does not put the same notices back at the top.
:::

:::qa
Why is this not a company's feed?
---
This is your hostel notice board. Fanout and pull are two ways you chose for a small group and a large group. They do not tell you how a company stores its feed internally. In an interview, talk about your cutoff, your cursor, and your inbox row. Do not describe their internal design.
:::

## Pitfalls

- Using fanout for every group. A large group turns one post into a great many rows.
- Taking a deep page with an offset. The page moves as soon as a new notice arrives.
- Mixing the read cursor into the notice row. What each member has read is different.
- Stating a company's internal feed design as a fact. This is your hostel board.
- Committing a half fanout. Some members get the notice and some do not.

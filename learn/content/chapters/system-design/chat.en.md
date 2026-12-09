---
title: Chat
slug: chat
section: system-design
description: A small group of 8 members stores 8 copies. A large room writes the message once and has members pull it.
tags: [chat, fanout, pull]
template: concept
code: java
---

## Why it matters

A small group can keep its own stored copy of a message for each member. A large room cannot, because the write grows with the members. An interviewer asks whether the copy is made at write time or at read time. Where you'll see this in a real job: a short list opens an inbox quickly, and a large room stores one body. This lesson assumes a group of 8 members prints 8, and a large room prints 1. That is not an internal group size from any chat company. Read 8 as an input.

## Definition

Fanout on write keeps one stored copy of the message in each member's inbox. Pull keeps the message once, and each member reads it by opening the room. A read receipt is a separate write. It is not an extra copy of the body, and it is not inside the 8 or the 1.

A tiny example: 8 members, 8 stored copies. A large room, 1 stored body. A group of 5 has 5 copies. The room still stays at 1.

## How it works

### The small group

`FanoutWrites` keeps members at 8 and prints 8. Each member has a stored copy. Opening the inbox is a read of that copy. The write paid the cost up front. This lesson's group is 8. A group of 5 would print 5 if you change the input. Do not treat 8 as a product limit.

The read is cheap because the copy is already in your place. The work is on the write. When members grow, copies grow. That is why this shape is fine while the list is small. On a large list the same shape inflates the write. 8 copies means 8 bodies, not 8 people measured by a company.

### The large room

`PullReads` prints 1. The body is stored once. Members pull. Pull means opening the room and reading that same copy. The write does not grow with the size of the room. Each open does one read. You choose this when a copy per member would multiply the write by a large list. The lesson does not name a list size past 8. That 8 is only the contrast.

The cost of pull is that the reader does the work. The cost of fanout is that the sender does the work for everyone. Both store the message. The difference is the count of copies: 8 or 1.

### The receipt is separate

A receipt writes that member M saw message X. That is a second write. If you hide it inside the message write, the estimate of writes goes wrong. Eight members can send receipts, and those are not eight extra bodies. The body count stays 8 or 1. The receipt sits beside it, not inside it.

An online push is not a storage count either. You can send a signal after you write the inbox. The stored copies are still 8 in the small group. Do not add the signal into the 8. In the large room the signal does not turn 1 into 2.

### Bytes

Storage of the body is copies times the body. The programs print the copy count, 8 and 1, not a byte total. If you assume a body size later, multiply by 8 for the group and by 1 for the room. That size will be your assumption. The program did not measure it. Do not join it to a company's message size.

:::diagram
title: Eight inboxes or one room copy
caption: A small group writes one stored copy into each member inbox. A large room writes the message once, and each member pulls that same copy.
lane: sender | eight inboxes | one room copy
:::

| | small group | large room |
| --- | --- | --- |
| What it is | One stored copy per member | One stored message, and members pull |
| Syntax | writes equal the member count, here 8 | one write for the body |
| When to use | The list is small and the inbox read should be cheap | The room is large and a copy per member would inflate the write |
| Performance or memory | 8 copies of the body in this lesson | 1 copy of the body, and each open is a read |
| Common pitfall | Using this shape for a huge room | Hiding a read receipt inside that 1 write |

Which one should you pick? Fanout on a short list, because the read is cheap and the write is 8. Pull on a large room, because the write stays 1 and each open is a read. A receipt is a third count. With 5 members the copies are 5.

## Example

First the small group. The members are 8, and the print is 8. One message, eight stored copies.

```java FanoutWrites.java run
public class FanoutWrites {
    public static void main(String[] args) {
        // a group of 8 gets one stored copy each
        int members = 8;
        System.out.println(members);
    }
}
```

**Expected output**

```output
8
```

Now the large room. The message is stored once. The print is 1.

```java PullReads.java run
public class PullReads {
    public static void main(String[] args) {
        // a large room stores the message once
        int writes = 1;
        System.out.println(writes);
    }
}
```

**Expected output**

```output
1
```

8 means eight bodies. 1 means the room's body is one. If a receipt arrives, that is a new row. Do not add it into the 1 and make 2, and do not add it into the 8 and make 9. Both programs are counting storage of the message, not the receipt. A push signal is not in this count either.

Try it yourself. If the fanout group is 5, how many stored copies are there?

:::answer
5. The program prints 8 because the members in this lesson are 8. A new group is a new input. The room still keeps 1 body. The receipt does not sit inside that 5.
:::

## Common mistakes

- Calling 8 a group limit from a chat company.
- Writing a copy per member in a large room too, then being surprised by the size of the write.
- Hiding a read receipt inside the write of the message body.
- Reading the pull's 1 as proof that the read is free. The open does a read.
- Adding a push signal into the stored copies.
- Claiming the internal storage of a product. This is the lesson's model.

## Summary

- **Fanout.** A group of 8 members stores 8 copies of one message.
- **Pull.** A large room keeps the body once, and members read it by opening the room.
- **Receipt.** Seen is a separate write. It is not inside the 8 or the 1.
- **Bytes.** The program gives the copy count. You multiply by the body size later.
- **Input.** A group of 5 has 5 copies. The page's 8 is wrong for that input.

## Practice

1. A fanout group has 5 members. How many stored copies are there?

:::answer
5. One member, one copy. The program on this page prints 8 because members are set to 8. 5 is a new input. The room's pull does not change with that arithmetic. It stays 1.
:::

2. Does a read receipt turn `PullReads` from 1 into 2?

:::answer
No. A receipt is a separate write. The message body is still stored once. The receipt row is not inside that 1. Count it on its own. In the fanout of 8, a receipt does not change the count of bodies either.
:::

## Interview Q&A

:::qa
What is the storage difference between a small group and a large room?
---
In a small group, fanout writes one copy for each member. Fanout on write means one stored copy in each inbox. In this lesson the members are 8, so the print is 8. A large room keeps the message once and members pull it, so the print is 1. Pull means opening that same copy and reading it. The write grows with members in the first shape. In the second shape the write stays 1 and the read happens on each open. This is not a company's group size.
:::

:::qa
Why is a read receipt not part of the message write?
---
A receipt is the fact that a member saw the message. It is not the text of the body. If you add it into the 8 copies, you mix bodies and receipts. If you add it into the 1, the room's body becomes two, which is wrong. A separate write needs a separate estimate. The programs in this lesson print only copies of the body. A push signal is not in this count either.
:::

:::qa
How would you say 8 and 1?
---
First say that this is a lesson assumption. The group has 8 members, one stored copy each, and the print is 8. The room writes once, and the print is 1. If the listener makes the group 5, do not repeat 8. The copies are 5. The room stays 1. Do not call these numbers measured internals of a chat product. Do not add a receipt into either count.
:::

:::qa
Why is fanout not always the fast shape?
---
Fanout makes the read cheap because the copy is already in the inbox. The write gets expensive when members grow. In this lesson that cost is 8 copies. On a large list the same cost blows up, so the room pulls and keeps the write at 1. Ask what fast means: a fast write, or a fast read. This contrast does not give you both at once.
:::

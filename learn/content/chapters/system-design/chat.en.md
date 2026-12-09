---
title: Chat
slug: chat
section: system-design
description: A small group of 8 stores one copy per member, and a large room stores the message once so members can pull it.
tags: [chat, fanout, pull]
template: concept
code: java
---

## Why it matters

A small group can keep one copy in each member's inbox. A large room cannot, because the write grows with the member list. An interviewer asks about fanout on write versus pull on read. The lesson assumption is that a group of 8 prints 8, and a large room prints 1. That is not a group size from inside a chat company. Read 8 as an input.

## Definition

Fanout on write stores one copy of the message in each member's inbox. Pull stores the message once, and each member reads it when they open the room. A read receipt is a separate write. It is not an extra copy of the body, and it does not fold into the 8 or the 1.

Think of a small dinner. You write the plan on each person's card. Eight cards, eight copies. In a hall you pin one notice on the board, and people walk up to read it. The notice was written once.

## How it works

### The small group

`FanoutWrites` sets members to 8 and prints 8. Each member has a stored copy. Opening the inbox is a read of your own copy. The write paid the cost up front. This lesson's group is 8. A group of 5 would print 5 if you changed the input. Do not treat 8 as a product limit.

The read is cheap because the copy is already in your place. The work is on the write. As members grow, copies grow. This shape is the right one when the list is small. On a large list the same shape inflates the write.

### The large room

`PullReads` prints 1. The body is stored once. Members pull. The write does not grow with the size of the room. Each open does a read. You choose this when a copy per member would multiply the write by a large list. The lesson does not name that list's size beyond the contrast with 8.

The cost of pull is that the reader does the work. The cost of fanout is that the sender does the work for everyone. Both store the message. The difference is the copy count: 8 or 1.

### The receipt is separate

A receipt records that member M saw message X. That is another write. If you hide it inside the message write, the estimate of writes is wrong. Eight members can send receipts, and those are not eight extra bodies. The body count stays 8 or 1. The receipt sits beside that, not inside it.

An online push is not the storage count either. You can send a signal after the inbox write. The stored copies are still 8 in the small group. Do not add the signal into the 8.

### Bytes

Storage of the body is copies times the body. The programs print the copy counts, 8 and 1, not a byte total. If you later assume a size for the body, multiply by 8 for the group and by 1 for the room. That size would be your assumption. The program did not measure it. Do not attach it to a company's message size.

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

Say this: on the small group the write is 8, and on the large room the write is 1. A receipt is a third count, not either of those. 8 is this page's group. With 5 members the copies are 5.


## Example

First the small group. There are 8 members, and the print is 8. One message, eight stored copies.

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

8 means eight bodies, not eight people you measured at a company. 1 means the room's body is one. When a receipt arrives, that is a new row. Do not add it into the 1 to make 2, and do not add it into the 8 to make 9. Both programs are counting storage of the message, not the receipt.

Try it yourself. If the fanout group is 5, how many stored copies are there?

:::answer
5. The program prints 8 because this lesson's members are 8. A new group is a new input. The room still stores 1 body. The receipt is not inside those 5.
:::


## Common mistakes

- Calling 8 a group limit from a chat company.
- Writing a copy per member in a large room, then being surprised by the size of the write.
- Hiding a read receipt inside the write of the message body.
- Treating the pull's 1 as proof that the read is free. The open still reads.
- Adding a push signal into the stored copies.
- Claiming the internal storage of WhatsApp or any other product. This is a lesson model.

## Summary

- **Fanout.** A group of 8 members stores 8 copies of one message.
- **Pull.** A large room keeps the body once, and members read it when they open the room.
- **Receipt.** A seen mark is a separate write. It does not sit inside the 8 or the 1.
- **Bytes.** The program gives the copy count. You multiply by a body size later.
- **Input.** A group of 5 has 5 copies. The page's 8 is wrong for that input.

## Practice

1. A fanout group has 5 members. How many stored copies are there?

:::answer
5. One member, one copy. The program on this page prints 8 because members is set to 8. 5 is a new input. The room's pull does not follow that arithmetic. It stays 1.
:::

2. Does a read receipt change `PullReads` from 1 to 2?

:::answer
No. The receipt is a separate write. The message body is still stored once. The receipt row is not inside that 1. Count it on its own. In the fanout of 8, a receipt does not change the body count either.
:::

## Interview Q&A

:::qa
What is the storage difference between a small group and a large room?
---
In the small group, fanout writes one copy per member. In this lesson there are 8 members, so the print is 8. A large room stores the message once and members pull it, so the print is 1. The write grows with members in the first shape. In the second shape the write stays 1 and the read happens on each open. This is not a company's group size.
:::

:::qa
Why is a read receipt not part of the message write?
---
A receipt is the fact that a member saw the message. It is not the body text. If you add it into the 8 copies, you mix bodies and receipts. If you add it into the 1, the room's body becomes two, which is wrong. A separate write needs a separate estimate. The programs in this lesson print only the copies of the body.
:::

:::qa
How do you say 8 and 1?
---
First say this is a lesson assumption. The group has 8 members, one stored copy each, and the print is 8. The room writes once, and the print is 1. If the listener makes the group 5, do not repeat 8. The copies are 5. The room stays 1. Do not call these numbers measured internals from a chat product.
:::

:::qa
Why is fanout not always the fast choice?
---
Fanout makes the read cheap because the copy is already in the inbox. The write gets expensive as members grow. In this lesson that cost is 8 copies. On a large list the same cost blows up, so the room pulls and keeps the write at 1. Ask which side should be fast: the write or the read. This contrast does not give you both at once.
:::

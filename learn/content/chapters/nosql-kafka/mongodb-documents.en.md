---
title: "Documents and embed"
slug: mongodb-documents
section: nosql-kafka
description: "Keep a small menu inside the restaurant document. Point at a shared city with an id only. No Mongo process is running."
tags: ["mongodb", "document", "embed", "reference"]
code: java
template: concept
---

## Why it matters

One restaurant screen wants the name, the menu, and the city together. The menu belongs to that restaurant and it is small, so it can live inside the document. The city belongs to many restaurants, so a copy in every document breaks a rename. In the wrong place one read looks cheap and the update becomes expensive. An interviewer asks for embed, reference, and a lost update. Where you'll see this in a real job, a menu screen asks two questions first: who owns this data, and how big is it.

## Definition

A document database, in the style of MongoDB, keeps collections. A collection is a list of documents. A document is a record like JSON, and the English name is document. Embed means a small owned thing lives inside that same record. Reference means only an id is stored, and the name is read from somewhere else.

A small example: inside restaurant `r1`, Annapurna, the menu is idli at 40 and dosa at 70. City id `c9` is a reference, and a second read returns Pune.

## How it works

### The id stays stable, and the menu stays inside

Think of a collection as a folder and a document as one file in that folder. The file name is the id, `r1`. Inside are the name and the menu. Do not make the id the name. The spelling of Annapurna can change. The id does not. Two restaurants can share a name. They cannot share an id. This is like a primary key, without the SQL word. Do not make the price the id either. Price changes. The id stays stable.

An embedded array means the items do not arrive without the restaurant in this read. You open the restaurant and the menu is there. There is no second query. Index 0 is the first item. Price is a number, not a string. If some document stores price `"40"` as a string, the sum breaks. The application check belongs here. The database in this model does not run that check. Give an item its own id when you want to update it later, such as dosa. An update by index drifts if the array order changes. A fixed list of two items can use an index. A changing list uses an item id. Do not make one rule for both.

A document's size should stay inside a limit. A huge menu, a thousand items, makes one document heavy. In this simple model every read lifts the whole document. So embed is for a small list. A large list goes to another collection and joins by reference. Two items are small. A thousand is large. The middle number is the team's question. Do not invent a number.

### The benefit of one read and the cost of a whole write

The dosa price is not in a table outside the restaurant. People who keep every dish as a separate row need two reads. Embed makes one read enough when the list is small. The cost is that you wanted only dosa and the whole menu was lifted. On two items this is cheap. On a thousand items it is expensive. Embed is for one screen, not for analytics where you want the average of every dosa. For an average, items are easier in their own collection. A projection in the next chapter will cut fields. Here the read is the whole document.

The update rule is this, even though this program has no update code. To set the dosa price to 80 you read the whole document, find dosa in the array, change the number, and write the document. If two people write together, one price can disappear. That is a lost update. A real database keeps a version or a lock. We do not have that code. An embed update is a write of the whole document, not of one column. If there are two writers, talk about a version.

Copying a menu into every restaurant is fine when the menu belongs to that restaurant. Annapurna's menu is its own, so embed it. Do not embed a global dish catalog that a hundred restaurants share. The price will change in one place and a hundred copies will stay old. That is the job of a reference or a separate collection.

### Owner, size, and a copy

A reference is for when many documents share one thing. City id `c9` is Pune for many restaurants. One read brings the menu. A second read brings the city name. The cost of two reads is fine when the city changes rarely. If you copy the city into every document, a rename of Pune means writing every restaurant.

A reference can break. `c9` can be deleted while a restaurant still holds it. That is a dangling id. The application either does not delete a city while a restaurant uses it, or it handles a missing city on read. A foreign key in SQL can stop this. In a document model it is often the application's job. Embed does not have this cost, because the menu dies inside the restaurant. Embed is like composition. A reference is like an association.

| | Embed | Reference |
| --- | --- | --- |
| What it is | A small owned thing inside the document | Only an id, the name lives elsewhere |
| Syntax | `menu[1]` dosa 70 | `city id=c9`, a second read |
| When to use | This document owns it and the list is small | Many documents share one thing |
| Speed or memory | One read, and the whole document is lifted | Two reads, and the shared row stays in one place |
| Common pitfall | A thousand items, or a lost update from two writers | A dangling id, or an old copy after a rename |

Which one should you pick? The menu belongs to this restaurant and it has two items, so embed it. The city belongs to many restaurants, so use a reference.

Denormalize means keeping a copy on purpose, so a read is fast. You can copy the city name onto the restaurant if a rename happens once a year and an old copy is acceptable. That is not a reference. It is a copy. If a menu screen can show an old name, the copy can be fine. If a bill needs the correct city, keep one source. Do not hide the trade.

Both programs write `concept-model` in a comment. No Mongo port is open. Indexes, replicas, and shards are not in this chapter. Shape first. When you install Mongo on your own machine, ask this same owner and size question on the documents.

## Example

Restaurant `r1` holds two prices. Is the dosa price 40 or 70? Guess.

```java MenuDocumentDemo.java run
public class MenuDocumentDemo {
    public static void main(String[] args) {
        // concept-model: one restaurant document with an embedded menu. Not MongoDB.
        System.out.println("collection restaurants");
        System.out.println("doc id=r1 name=Annapurna");
        System.out.println("embedded menu[0] idli 40");
        System.out.println("embedded menu[1] dosa 70");
        System.out.println("read dosa price=70");
    }
}
```

Will the last line print 40 or 70? Guess.
**Expected output**

```output
collection restaurants
doc id=r1 name=Annapurna
embedded menu[0] idli 40
embedded menu[1] dosa 70
read dosa price=70
```

The collection name is restaurants. The id is `r1` and the name is Annapurna. Index 0 is idli at 40. Index 1 is dosa at 70. The last line reads 70 from that same array. There is no network round. The price is not outside the restaurant.

The menu is inside and the city is outside. Is the second read Pune or Mumbai? Guess.

```java EmbedVsRefDemo.java run
public class EmbedVsRefDemo {
    public static void main(String[] args) {
        // concept-model: embed a small menu, point at a shared city. Not a live server.
        System.out.println("embed menu inside restaurant");
        System.out.println("reference city id=c9");
        System.out.println("one read returns idli 40 and dosa 70");
        System.out.println("second read returns city name=Pune");
    }
}
```

Is the city line Pune, or only an id? Guess.
**Expected output**

```output
embed menu inside restaurant
reference city id=c9
one read returns idli 40 and dosa 70
second read returns city name=Pune
```

The first line is the embed. The second line is only id `c9`. The third line is both dishes in one read. The fourth line is the name from the second read. The menu arrived with the restaurant. The city arrived apart, because many restaurants share Pune.

Try it yourself. The stored document has dosa at 70, and you write `dosa = 80` only on a local number, without writing the document back. What does the next read show?

:::answer
The next read still shows 70. A new embed price is not on the document until the whole document is written. A local number does not edit the document by itself. With two writers, that whole write can erase the other price. This program has no update code.
:::

## Common mistakes

- Making the id the restaurant name or the price. Both change, and the id does not.
- Embedding a thousand-item menu only because this restaurant owns it. Size is a separate question.
- Copying a shared city into every document, so a rename of Pune stays half done.
- Storing price as a string. The sum breaks. The application needs a number check.
- Leaving a whole-document write from two writers without a version. One price can disappear.

## Summary

- **Id.** `r1` stays stable. The spelling of Annapurna can change, and the price cannot become the id.
- **Embed.** Idli at 40 and dosa at 70 arrive in one read, because the menu is small and belongs to this restaurant.
- **Reference.** City `c9` belongs to many restaurants, so the name arrives on a second read.
- **Write.** An embed update writes the whole document, and with two writers one price can disappear.
- **Size.** At a thousand items even your own menu is heavy. At two items, embed is the right call.

The next chapter is Filter and projection, where Asha's orders sum to 250 and the chef does not reach the client.

## Practice

1. What is the dosa price in this document, and what is the id?

:::answer
The dosa price is 70, on the second menu item. Idli at 40 is first. The id is `r1` and the name is Annapurna. Do not make the price the id. One read is enough because the list has two items.
:::

2. Why is the menu embedded and the city a reference?

:::answer
The menu belongs to this restaurant and it is small, so embed gives one read. The city belongs to many restaurants, so `c9` is a reference and a second read returns Pune. A copy of Pune in every document breaks a rename. If `c9` is deleted, the id can dangle.
:::

## Interview Q&A

:::qa
How do you decide between embed and reference?
---
There are two questions. Does the data belong to this document and is it small? The menu does, so embed it. Do many documents share it? The city does, so use a reference. Also look at size. A thousand-line menu is heavy even when it is yours. Embed gives one read and the update writes the whole document. A reference needs a second read and the id can dangle.
:::

:::qa
Why is the document id not the name?
---
The spelling of Annapurna can change. The id `r1` does not. Two restaurants can share a name, and they cannot share an id. This is like a primary key. Do not make the price the id either, because price changes. In the print, id and name are separate.
:::

:::qa
How does a lost update happen on an embed?
---
Two people read the whole document, change different prices, and both write. The price of the one who writes later remains. The other disappears. A real database keeps a version. That code is not in this model. The rule is that an embed write is the whole document, not one column.
:::

:::qa
What is the difference between denormalize and a reference?
---
Denormalize is a copy on purpose, so the read is fast. A reference is an id, and the name lives in one place. A copy can show an old name. If a menu screen can show an old city, a copy can be fine. If a bill needs the correct city, keep one source. Do not call a copy a reference.
:::

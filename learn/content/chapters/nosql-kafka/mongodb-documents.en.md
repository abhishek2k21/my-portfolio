---
title: "Documents and embed"
slug: mongodb-documents
section: nosql-kafka
description: "Keep a menu inside one restaurant document, and keep a shared city as a reference. No server is running."
tags: [mongodb, document, embed, reference]
---

## Introduction

A document database, in the style of MongoDB, keeps collections. A collection is a list of documents. A document is a JSON-like record that can hold fields and arrays. In this chapter one restaurant is Annapurna, id r1, and inside it a menu array: idli at 40 and dosa at 70. The price of dosa comes back as 70 in one read. This is not a menu database from Zomato. The program is a concept model. No Mongo server is running.

The second decision is embed versus reference. Embed means keeping a small thing inside the document, such as the menu. Reference means keeping only an id, such as city id c9, and reading the name from somewhere else. Pune can be the city of many restaurants. Copying it into every menu breaks updates. So the city is a reference and the menu is embedded. The second program shows these two lines.

## 1. Collection and document

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Collection and document
subtitle: Like Zomato showing Annapurna kept with one id
nodes: Collection | Id | Name
captions: restaurants | r1 | Annapurna
pill: ok | focus
step: 1. Collection | The collection name is restaurants. | focus: 0
step: 2. Id | Id r1 finds that one document. | focus: 1
step: 3. Name | The name Annapurna is a field, not the id. | focus: 2
:::

### 1.1 Id and fields

:::steps
title: Id and fields
subtitle: Like Zomato and Id and fields
nodes: Collection | Id | Name
captions: restaurants | r1 | Annapurna
pill: ok | focus
step: 1. Collection | The collection name is restaurants. | focus: 0
step: 2. Id | Id r1 finds that one document. | focus: 1
step: 3. Name | The name Annapurna is a field, not the id. | focus: 2
:::

Think of a collection as a folder and a document as one file in that folder. The file name is the id, r1. Inside are the name and the menu. Do not make the id the name. The spelling of Annapurna can change. The id cannot. Two restaurants can share a name. They cannot share an id. This is like a primary key, without the SQL word. The print collection restaurants and doc id=r1 name=Annapurna says this. No index file was built. We are only reading that the id is separate.

A document's size should stay inside a limit. A huge menu, a thousand items, makes one document heavy. In this simple model every read lifts the whole document. So embed is for a small list. A large list goes to another collection and joins by reference. We have two items, idli and dosa. Embed is right. At a thousand items the decision changes. Do not invent a number. Two is small, a thousand is large, and the middle is the team's question.

### 1.2 An array inside

:::steps
title: An array inside
subtitle: Like Zomato and An array inside
nodes: Menu | Idli | Dosa
captions: embed | 40 | 70
pill: ok | focus
step: 1. Menu | The menu array is inside the document. | focus: 0
step: 2. Idli | Idli is the first item, price 40. | focus: 1
step: 3. Dosa | Dosa is the second, price 70. | focus: 2
:::

An embedded array means the items do not arrive without the restaurant in this read. You open the restaurant and the menu is there. There is no second query. The print embedded menu 0 idli 40 and menu 1 dosa 70 is this. Index 0 is first. Price is a number, not a string. If some document stores price 40 as a string, the sum breaks. The application check belongs here. The database in this model does not check. A concept model only prints.

Give an item inside the array its own id when you want to update it later, such as the dosa price. Updating by index drifts if the order changes. Keep an item id d1. Our print uses an index, because the list has two items and the order is fixed. In an interview, say: a small fixed list can use an index, and a changing list should use an item id. Do not make one rule for both.

## 2. One read

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: One read
subtitle: Like Zomato showing the dosa price taken from inside the document
nodes: Open | Scan | Price
captions: doc | menu | 70
pill: ok | focus
step: 1. Open | Open opens restaurant r1. | focus: 0
step: 2. Scan | Scan looks through the menu array for dosa. | focus: 1
step: 3. Price | Price returns 70. | focus: 2
:::

### 2.1 70 comes back directly

:::steps
title: 70 comes back directly
subtitle: Like Zomato and 70 comes back directly
nodes: Open | Scan | Price
captions: doc | menu | 70
pill: ok | focus
step: 1. Open | Open opens restaurant r1. | focus: 0
step: 2. Scan | Scan looks through the menu array for dosa. | focus: 1
step: 3. Price | Price returns 70. | focus: 2
:::

MenuDocumentDemo prints a last line read dosa price=70. It comes from the second item in the array. There is no network round. One object, one loop. In real Mongo this would be one find, and a projection could exist. Here the loop is the find. The point is that the price is not in a table outside the restaurant. People who keep every dish as a separate row need two reads. Embed makes one read enough when the list is small.

The cost of one read is that you wanted only dosa and the whole menu was lifted. On two items this is cheap. On a thousand items it is expensive. A projection in the next chapter will cut fields. For now the read is the whole document. In an interview, say this cost. Do not say only the benefit. Embed is for one screen, not for analytics where you want the average of every dosa. For an average, items are easier in their own collection.

Inside restaurant r1, idli is 40 and dosa is 70. The dosa price comes back as 70.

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

**Expected output**

```output
collection restaurants
doc id=r1 name=Annapurna
embedded menu[0] idli 40
embedded menu[1] dosa 70
read dosa price=70
```

### 2.2 An update on one document

:::steps
title: An update on one document
subtitle: Like Zomato and An update on one document
nodes: Find | Set | Save
captions: r1 | price | one write
pill: ok | focus
step: 1. Find | Find loads the document by id. | focus: 0
step: 2. Set | Set changes the dosa price. | focus: 1
step: 3. Save | Save writes that same document back. | focus: 2
:::

There is no update in this program, but the rule is this. To set the dosa price to 80 you read the whole document, find dosa in the array, change the number, and write the document. If two people write together, one price can disappear. That is a lost update. A real database keeps a version or a lock. We do not have that. In an interview, say: an embed update is a write of the whole document, not of one column. If there are two writers, keep a version. There is one writer now.

Copying a menu into every restaurant is fine when the menu belongs to that restaurant. Do not embed a global dish catalog that a hundred restaurants share. The price will change in one place and a hundred copies will stay old. That is the job of a reference or a separate collection. Annapurna's menu is its own, so embed it. If it were a catalog, reference it by id. A different sentence, a different shape.

## 3. Embed or reference

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Embed or reference
subtitle: Like Zomato showing the menu inside and the city outside
nodes: Embed | Ref | Read
captions: menu | c9 | Pune
pill: ok | focus
step: 1. Embed | Embed keeps the menu inside the restaurant. | focus: 0
step: 2. Ref | The ref keeps city id c9, not the name. | focus: 1
step: 3. Read | A second read brings Pune from somewhere else. | focus: 2
:::

### 3.1 The city is shared

:::steps
title: The city is shared
subtitle: Like Zomato and The city is shared
nodes: Embed | Ref | Read
captions: menu | c9 | Pune
pill: ok | focus
step: 1. Embed | Embed keeps the menu inside the restaurant. | focus: 0
step: 2. Ref | The ref keeps city id c9, not the name. | focus: 1
step: 3. Read | A second read brings Pune from somewhere else. | focus: 2
:::

EmbedVsRefDemo prints four lines. The menu is embedded because it is read with the restaurant. City id c9 is a reference because many restaurants share Pune. One read brings the menu, idli 40 and dosa 70. A second read brings the city name Pune. The cost of two reads is fine when the city changes rarely and many people use it. If you copy the city into one read, a rename of Pune means writing every restaurant.

A reference can break. c9 can be deleted while a restaurant still holds it. That is a dangling id. The application either does not delete a city while a restaurant uses it, or it handles a missing city on read. A foreign key in SQL can stop this. In a document model it is often the application's job. Say this cost. Embed does not have this cost, because the menu dies inside the restaurant. It is like composition. A reference is like an association.

The menu is embedded. City c9 is a reference and a second read returns Pune.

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

**Expected output**

```output
embed menu inside restaurant
reference city id=c9
one read returns idli 40 and dosa 70
second read returns city name=Pune
```

### 3.2 When a copy is fine

:::steps
title: When a copy is fine
subtitle: Like Zomato and When a copy is fine
nodes: Own | Share | Pick
captions: menu | city | rule
pill: ok | focus
step: 1. Own | Own data, which belongs only to this document, should be embedded. | focus: 0
step: 2. Share | Shared data, which belongs to many documents, should be a reference. | focus: 1
step: 3. Pick | Also look at size: do not embed a very large list. | focus: 2
:::

The rule is two questions. Does this thing belong to this document? The menu does, so embed it. Does it belong to many documents? The city does, so reference it. The third question is size. Even your own menu, at a thousand lines, is heavy to embed. Then a separate collection, even though it is yours. Do not collapse the rule into one line. There are two questions: owner and size. In an interview, say both. If you say only owner, a large menu will get stuck.

Denormalize means keeping a copy on purpose, so a read is fast. You can copy the city name onto the restaurant if a rename happens once a year and you can live with an old copy. That is not a reference. It is a copy. The cost is that the name can be wrong. If a menu screen can show an old name, the copy is fine. If a bill needs the correct city, keep a reference or one source. This is the trade between correct data and a fast read. Do not hide it.

## 4. What the server does not do

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: What the server does not do
subtitle: Like Zomato showing the print not treated as a query engine
nodes: Print | No | Next
captions: lines | port | filter
pill: ok | focus
step: 1. Print | The print shows the shape. | focus: 0
step: 2. No | No means no Mongo port was opened. | focus: 1
step: 3. Next | The next chapter is filter and projection. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Like Zomato and Concept model
nodes: Print | No | Next
captions: lines | port | filter
pill: ok | focus
step: 1. Print | The print shows the shape. | focus: 0
step: 2. No | No means no Mongo port was opened. | focus: 1
step: 3. Next | The next chapter is filter and projection. | focus: 2
:::

Both programs write concept-model in a comment. The page then knows this is not a verified production driver. You are learning embed and reference. You are not running a Mongo shell. When you install Mongo on your machine, apply this same decision to documents. Until then the print is the syllabus. Do not write a false claim, such as that we joined a cluster.

Indexes, replicas, and shards are not in this chapter. The embed decision can be made without them. Add them later, when a read is slow. Shape first. The next chapter is queries: a filter of Asha's orders and a projection of only name and price. A server will not run there either. The loop is the query. Filter means which documents. Projection means which fields.

### 4.2 A one line decision

:::steps
title: A one line decision
subtitle: Like Zomato and A one line decision
nodes: Menu | City | Size
captions: embed | ref | watch
pill: ok | focus
step: 1. Menu | The menu is small and owned, so embed it. | focus: 0
step: 2. City | The city is shared, so reference it. | focus: 1
step: 3. Size | If the size is large, keep it apart even when it is owned. | focus: 2
:::

Remember: r1 Annapurna, menu idli 40 and dosa 70, and the dosa price is 70 in one read. City c9 is Pune on a second read. Embed is like composition. A reference is like an association and it can break. An update is of the whole document. Talk about a version when there are two writers. The code is not there yet. We are not writing their schema.

In an interview, first say the benefit of one read, then the cost of lifting the whole document, then why a copy of a shared city can be wrong. Three lines, a full answer. Do not only say embed is good. Say for which question it is good. The document chapter ends here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A collection holds documents. The id is r1, not the restaurant name. | Id stays stable.
line: The menu is embedded, so dosa at 70 comes back in one read. | Two items.
line: The city is a reference, because many restaurants share Pune. | Second read.
line: An embed update writes the whole document. | Lost update if two writers.
line: A large menu should not stay embedded only because it is owned. | Owner and size.
line: This print is a concept model. No Mongo port is open. | No server.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Collection and document.** Think of a collection as a folder and a document as one file in that folder. The file name is the id, r1. Inside are the name and the menu. Do not make the id the name. The spelling of Annapurna can change. The id cannot. Two restaurants can share a name. They cannot share an id. This is like a primary key, without the SQL word. The print collection restaurants and doc id=r1 name=Annapurna says this. No index file was built. We are only reading that the id is separate.
- **2. One read.** MenuDocumentDemo prints a last line read dosa price=70. It comes from the second item in the array. There is no network round. One object, one loop. In real Mongo this would be one find, and a projection could exist. Here the loop is the find. The point is that the price is not in a table outside the restaurant. People who keep every dish as a separate row need two reads. Embed makes one read enough when the list is small.
- **3. Embed or reference.** EmbedVsRefDemo prints four lines. The menu is embedded because it is read with the restaurant. City id c9 is a reference because many restaurants share Pune. One read brings the menu, idli 40 and dosa 70. A second read brings the city name Pune. The cost of two reads is fine when the city changes rarely and many people use it. If you copy the city into one read, a rename of Pune means writing every restaurant.
- **4. What the server does not do.** Both programs write concept-model in a comment. The page then knows this is not a verified production driver. You are learning embed and reference. You are not running a Mongo shell. When you install Mongo on your machine, apply this same decision to documents. Until then the print is the syllabus. Do not write a false claim, such as that we joined a cluster.

## Practice Questions

1. What is the dosa price in this document?

:::answer
**Answer:** 70. It sits on the second menu item.

1. Idli at 40 is first.
2. One read is enough.
3. The id is r1 and the name is Annapurna.

**Edges:** Do not make the price the id.
:::

2. Why is the menu embedded and the city a reference?

:::answer
**Answer:** The menu belongs to this restaurant and it is small. The city belongs to many restaurants.

1. A copy of Pune in every document breaks a rename.
2. A second read brings the city name.
3. A dangling id is possible.

**Edges:** If the menu is large, think about embed again.
:::

3. What does an embed update write?

:::answer
**Answer:** The whole document. Not one column.

1. Find dosa, change the price, write the document.
2. With two writers one price can disappear.
3. A real database keeps a version or a lock.

**Edges:** This program has no update code.
:::

4. When does an update by index drift?

:::answer
**Answer:** When the array order changes. Then keep an item id.

1. A fixed list of two items can use an index.
2. A changing list uses an id.
3. Do not make one rule for both.

**Edges:** Keep price as a number, not a string.
:::

5. What is the difference between denormalize and a reference?

:::answer
**Answer:** Denormalize is a copy on purpose. A reference is an id and the name lives in one place.

1. A copy gives a fast read and can show an old name.
2. If a bill needs the correct city, keep one source.
3. Do not hide the trade.

**Edges:** If a menu screen can show an old name, a copy can be fine.
:::

6. Why is this not a Mongo server?

:::answer
**Answer:** There is no port. The print is a concept model. The embed decision can be made without a cluster.

1. Indexes and shards come later, when a read is slow.
2. The next chapter is a filter.
3. Do not invent a schema.

**Edges:** r1 and c9 are study ids.
:::

## Assignment

Write a concept-model document: restaurant r1, name Annapurna, and a menu with idli at 40 and dosa at 70. Print the dosa price. Do not embed the city. Keep city id c9 and print Pune from a separate map. In a comment, say why you would drop embed at a thousand items. Do not open a socket. Do not store price as a string.

## Q&A

:::qa
How do you decide between embed and reference?
---
Two questions. Does the data belong to this document and is it small? The menu does, so embed it. Do many documents share it? The city does, so use a reference. Also look at size. A thousand-line menu is heavy even when it is yours.

Embed gives one read and the update writes the whole document. A reference needs a second read and the id can dangle. Say both costs. Do not only say one read.
:::

:::qa
Why is the document id not the name?
---
The spelling of Annapurna can change. The id r1 does not. Two restaurants can share a name. They cannot share an id. This is like a primary key.

Do not make the price the id either. Price changes. The id stays stable. In the print, id and name are separate.
:::

:::qa
What is the cost of one read?
---
You wanted only dosa and the whole menu was lifted. On two items that is cheap. On a thousand it is expensive. Analytics, such as the average of every dosa, is easier in a separate collection.

A projection in the next chapter will cut fields. For now the read is the whole document. Say both the benefit and the cost.
:::

:::qa
How does a lost update happen on an embed?
---
Two people read the whole document, change different prices, and both write. The price of the one who writes later remains. The other disappears.

A real database keeps a version. That code is not in this model. In an interview, say the rule: an embed write is the whole document. If there are two writers, use a version.
:::

:::qa
When is denormalize acceptable?
---
When the copy is on purpose, the read must be fast, and an old name is acceptable. If a menu screen can show an old city, a copy can be fine.

If a bill needs the correct city, keep one source. Do not call a copy a reference. If the trade is hidden, it becomes a bug.
:::

:::qa
Why is this chapter not a MongoDB driver?
---
There is no server and no port. Java objects show the shape. The comment says concept-model. A claim that we joined a cluster would be false.

The decision is still real: embed a small owned menu, reference a shared city. When you install Mongo, ask this on the documents. Indexes come later.
:::


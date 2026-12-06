---
title: NoSQL MongoDB
slug: nosql-mongodb
section: sql
description: Documents, collections, embed versus reference, CRUD, aggregation, and indexes. When SQL still wins.
tags: [sql, nosql, mongodb, document, index]
---

## Introduction

SQL tables give every row the same columns. NoSQL means "not only SQL": the data does not have to live only in a table. MongoDB is a document database. A document is one BSON object. BSON (Binary JSON) is a binary format that looks like JSON, but it stores extra types such as number, date, and id. JSON is text. BSON is the binary form of that idea.

A collection is a group of documents. It plays a role near a table, but every document does not need the same fields. A field is one name and its value inside a document. A database is a named group of collections. `_id` is the key on every document. A row is one record in a SQL table. A column is a fixed name on that table. A document is a different shape from a row, and a collection is a different shape from a table, and both still hold "one order" and "all the orders".

The numbers in this chapter are lesson numbers. They are not a company's private counts. Order `_id` 1 is user Asha, city Delhi, items Dosa 80 and Chai 20, amount 100, and the status becomes paid. Order `_id` 2 is user Neel, city Pune, item Idli 40, amount 40. The Java programs print these numbers with arrays and ints. They are not a live Mongo server.

This chapter answers five questions. What do document, collection, field, database, and `_id` mean? When do you embed items, and when do you reference a shared user with `userId`? What do `insertOne`, `find`, `updateOne` with `$set`, and `deleteOne` change, and which documents do `$gt` and `$in` drop? How does an aggregation pipeline of `$match`, `$group`, and `$sort` sum amount by city? Why does `createIndex` stop a scan, and why does SQL still win for many-to-many reports and strict constraints?

## 1. Document, collection, field, and _id

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek order ko ek document maanta hai, items usi document mein embed karke.
en: IRCTC keeps one order as one document, with the items embedded inside it. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: One order, one document
subtitle: Like IRCTC keeping one order inside one document
nodes: database | collection | document | field
captions: group | orders | _id 1 | Dosa 80
pill: ok | embedded
step: 1. Database | A named group of collections | focus: 0
step: 2. collection | collection: Asha, Dosa 80, and Chai 20 | focus: 1
step: 3. _id | We set 1 so the key is visible | focus: 2
step: 4. field | In "One order, one document", field is the last stop, after document. The note "Dosa 80" is what you check on this stop: field means Dosa 80 at this moment. | focus: 3
:::

### 1.1 The words

:::steps
title: The words
subtitle: Like a worked trace of The words
nodes: _id | user | city | status
captions: start | check | result | edge
pill: ok | trace
step: 1. _id | A document is the object for one order. | focus: 0
step: 2. user | In this lesson the fields are _id, user, city, status, amount, and items. | focus: 1
step: 3. city | The first item is Dosa with amount 80. | focus: 2
step: 4. status | The second is Chai with amount 20. | focus: 3
:::

A document is the object for one order. In this lesson the fields are `_id`, `user`, `city`, `status`, `amount`, and `items`. `items` is an array. The first item is Dosa with amount 80. The second is Chai with amount 20. A SQL row holds that array in one cell only when you use a special type. Otherwise you want a second table. The point of a document is that data you always read together can live together.

The collection is named `orders`. The documents sit in it. A database is the group of those collections. The names in the shell are lesson names. A field is one pair, such as `city` and `Delhi`. `_id` is the field MongoDB uses as the primary key. We set `_id` to 1 so the printout can show 1. If you omit `_id`, the server builds an ObjectId. An ObjectId is a 12-byte id, usually shown as hex text. Do not expect that generated id to be the number 1.

BSON is different because the type is stored too. The amount 100 is a number. The string `"100"` is another type. A later `$gt` or `$sum` will not treat that string as one hundred. Store amount as a number.

### 1.2 Shape and key edges

Documents in one collection do not need the same fields. Order 2 can omit a field that order 1 has. A query for that field does not select the document that omitted it. Edge case: a missing field is not a stored null. In MongoDB the filter `{ city: null }` matches a null city and a missing city. `{ city: "Delhi" }` matches only the string Delhi. The lower-case word `delhi` does not match, because this comparison cares about case.

Edge case: a second `insertOne` with `_id` 1 fails with a duplicate key error. The first document stays. Two documents cannot both have `_id` 1. Edge case: a `find` that matches nothing is not an error. The result is empty.

## 2. Embed or reference

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: user ka phone user document par rakhe aur har order par sirf userId rakhe.
en: Uber keeps the phone on the user document and store only a userId on each order. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Where the phone lives
subtitle: Like Uber changing a phone on the user once
nodes: embed | reference | stale
captions: 1 write | 1 write | 2 copies
pill: warn | 2 copies
step: 1. Embed | One order holds the phone, one write | focus: 0
step: 2. Reference | userId points at the user | focus: 1
step: 3. Stale | Two embedded copies need two writes | focus: 2
:::

### 2.1 Snapshot or shared phone

:::steps
title: Snapshot or shared phone
subtitle: Like a worked trace of Snapshot or shared phone
nodes: userId | reference/phone-writes/1 | Snapshot | shared
captions: start | check | result | edge
pill: ok | trace
step: 1. userId | Embed means the child data sits inside the parent document. | focus: 0
step: 2. reference/phone-writes/1 | Asha's order embeds Dosa and Chai because the screen reads the items with the order. | focus: 1
step: 3. Snapshot | One read returns the order and both items. | focus: 2
step: 4. shared | The prices 80 and 20 are a snapshot of what that order cost. | focus: 3
:::

Embed means the child data sits inside the parent document. Asha's order embeds Dosa and Chai because the screen reads the items with the order. One read returns the order and both items. The prices 80 and 20 are a snapshot of what that order cost. If the menu price changes tomorrow, this old order should still show 80 and 20. That old price is the receipt. It is not a bug.

A reference means the document stores an id, not a copy of the shared data. The user's phone is data that many orders share. Each order can store `userId`, and the phone can live on the user document. When the phone changes, you write the user once. Each order reads the new phone through `userId`. The Java line `reference|phone-writes|1` is that one write.

When two items are always read with the order, embed the items. When a user is shared by many orders, store a reference, so a phone change is one write.

### 2.2 Three counts, and deep embed

The program prints three lines. They are three different counts. Do not read them as three slices of one single scene.

`embed|phone-writes|1` means one order stored the phone inside itself. Updating that order fixes that order only. One write.

`reference|phone-writes|1` means the phone lives on the user. One write fixes the user. Orders that store only `userId` do not each need a phone write.

`stale-copies|2` means two orders each embedded the same phone. A phone change needs two writes. If you write only one order, the other copy stays old. That is the stale copy. Two copies, two writes.

| Situation | Phone writes |
| --- | --- |
| One order embeds the phone | 1 |
| Reference, phone on the user | 1 |
| Two orders each embed the phone | 2 |

Edge case: a reference can point at a user that is not there. The order still exists. The phone read finds nothing. The app has to decide what to show. Embed does not have that hole, because the copy is inside the order, but then you own the stale-copy problem.

Edge case: embedding too deep makes large documents, and a copy can go stale at every level. An order inside a user, a user inside a city, a city inside a region. MongoDB's published BSON document limit is 16 MB. A document past that limit is rejected. A large document is also slow to send. Embed the items you always read with the parent. Reference the user that many orders share.

```java EmbedOrRef.java run
public class EmbedOrRef {
    public static void main(String[] args) {
        // concept-model
        // one embedded order stores the phone inside, so one order update fixes that order only; if two orders embedded the same phone, two writes are needed; a reference fixes the user once.
        int embedPhoneWrites = 1;
        int referencePhoneWrites = 1;
        int staleCopies = 2;
        System.out.println("embed|phone-writes|" + embedPhoneWrites);
        System.out.println("reference|phone-writes|" + referencePhoneWrites);
        System.out.println("stale-copies|" + staleCopies);
    }
}
```

**Expected output**

```output
embed|phone-writes|1
reference|phone-writes|1
stale-copies|2
```

The first line is one embedded order. The second line is the reference. The third line is two stale copies. Use these numbers with that meaning.

## 3. CRUD and query operators

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek order insert kare, use city se dhoondhe, aur status ko paid set kare.
en: Google Maps inserts an order, find it by city, and set the status to paid. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Create, read, update, delete
subtitle: Like Google Maps inserting an order, finding it, and marking it paid
nodes: insertOne | find | $set | deleteOne
captions: create | Delhi | paid | one
pill: ok | CRUD
step: 1. insertOne | Order 1 is Asha, Dosa and Chai | focus: 0
step: 2. find | city Delhi returns that order | focus: 1
step: 3. $set | status becomes paid, other fields stay | focus: 2
step: 4. deleteOne | In "Create, read, update, delete", deleteOne is the last stop, after $set. The note "one" is what you check on this stop: deleteOne means one at this moment. | focus: 3
:::

### 3.1 Four verbs

:::steps
title: Four verbs
subtitle: Like a worked trace of Four verbs
nodes: insertOne | open | find | updateOne
captions: start | check | result | edge
pill: ok | trace
step: 1. insertOne | CRUD means create, read, update, and delete. | focus: 0
step: 2. open | We insert order 1 and order 2. | focus: 1
step: 3. find | Order 1 has user Asha, city Delhi, a starting status of open, amount 100, and items Dosa 80 and Chai 20. | focus: 2
step: 4. updateOne | Order 2 has user Neel, city Pune, amount 40, and item Idli 40. | focus: 3
:::

CRUD means create, read, update, and delete.

`insertOne` creates one document. We insert order 1 and order 2. Order 1 has user Asha, city Delhi, a starting status of `open`, amount 100, and items Dosa 80 and Chai 20. Order 2 has user Neel, city Pune, amount 40, and item Idli 40.

`find` reads documents that match a filter. A find for city Delhi returns only Asha's order. Neel is in Pune, so that find does not return him.

`updateOne` changes one document. `$set` changes only the fields you name. `{ $set: { status: "paid" } }` on `_id` 1 sets status to paid. User, city, amount, and items stay as they were. `$set` does not replace the whole document. A full replace is `replaceOne`, and we are not using it here. If you `$set` a field that was missing, the field is added.

`deleteOne` deletes one document. `deleteOne` on `_id` 2 would remove Pune. The model does not do that delete, because the city sum must still show Pune 40. A second `deleteOne` of the same `_id` deletes nothing. The document is already gone, and that is not an error. `deleteMany` deletes every match. `updateOne` changes one match, even when the filter could match many documents.

Edge case: with the filter `{ city: "Delhi" }` and two Delhi orders, `updateOne` changes only one of them. Edge case: `updateOne` on `_id` 9 matches nothing. Zero documents change. Without upsert it does not insert a new order. We are not using upsert. Asha stays paid only because the match was `_id` 1.

### 3.2 $gt and $in

`$gt` means greater than. `{ amount: { $gt: 50 } }` keeps Delhi 100 and drops Pune 40, because 40 is not greater than 50. The value 50 itself does not match `$gt: 50`. For equality write `{ amount: 50 }` or `$eq`, not `$gt`.

`$in` means the value is in a list. `{ city: { $in: ["Delhi", "Pune"] } }` keeps both orders. Edge case: `$in` with an empty list matches nothing. `{ city: { $in: ["Mumbai"] } }` is an empty result too. An empty result is not an error.

Edge case: a missing amount does not satisfy `$gt`. The document is skipped. Do not treat it as zero unless you stored the number 0.

## 4. Aggregation pipeline

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: city ke hisaab se amount ka sum ek pipeline se nikaale.
en: Zomato sums order amounts by city with a match, group, and sort pipeline. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Sum by city
subtitle: Like Zomato adding amounts by city and then sorting
nodes: $match | $group | $sort
captions: keep | sum | order
pill: ok | two cities
step: 1. $match | amount greater than 0 | focus: 0
step: 2. $group | Delhi 100 and Pune 40 | focus: 1
step: 3. $sort | Higher total first | focus: 2
:::

### 4.1 Match, group, sort

:::steps
title: Match, group, sort
subtitle: Like a worked trace of Match, group, sort
nodes: $match | { $match: { amount: { $gt: 0 | $gt: 50 | $group
captions: start | check | result | edge
pill: ok | trace
step: 1. $match | An aggregation pipeline is an ordered array of stages. | focus: 0
step: 2. { $match: { amount: { $gt: 0 | The output of one stage is the input of the next stage. | focus: 1
step: 3. $gt: 50 | filters, in the same spirit as a find filter. | focus: 2
step: 4. $group | keeps both lesson orders, because 100 and 40 are both greater than 0. | focus: 3
:::

An aggregation pipeline is an ordered array of stages. The output of one stage is the input of the next stage.

`$match` filters, in the same spirit as a find filter. `{ $match: { amount: { $gt: 0 } } }` keeps both lesson orders, because 100 and 40 are both greater than 0. Do not put `$gt: 50` here, or Pune 40 would fall away and the Java city lines would lose a row.

`$group` puts documents into buckets. `_id: "$city"` means the bucket key is the city field. The dollar sign means "the value of this field", not a price. `$sum: "$amount"` adds the numeric amount in that bucket. Delhi's bucket is 100. Pune's bucket is 40.

`$sort: { total: -1 }` orders the buckets by the sum, high to low. `-1` means descending. `1` means ascending. Delhi 100 comes before Pune 40.

Edge case: a `$sort` before `$group` sorts the input documents. `$group` does not promise to keep that order. If the report needs an order, sort again after the group.

Edge case: `$sum` adds the top-level `amount` number. It does not walk into the `items` array for you. That is why Asha's order stores amount 100, which is 80+20, and Neel's order stores amount 40. `$sum` skips a string amount. A missing amount adds nothing.

Edge case: a document with no city groups under null. An empty collection produces no group rows. If you delete the Pune order, the result does not grow a fake `Pune 0`. The city disappears.

### 4.2 The shell and the model

The next block is the shell for this lesson story. Its numbers are the Java numbers.

Illustrative. This shell was not executed by the site build. The Java program below prints the same lesson numbers.

```text
db.orders.insertOne({_id: 1, user: "Asha", city: "Delhi", status: "open", amount: 100, items: [{name: "Dosa", amount: 80}, {name: "Chai", amount: 20}]})
db.orders.insertOne({_id: 2, user: "Neel", city: "Pune", status: "open", amount: 40, items: [{name: "Idli", amount: 40}]})
db.orders.find({city: "Delhi"})
db.orders.updateOne({_id: 1}, {$set: {status: "paid"}})
db.orders.aggregate([{$match: {amount: {$gt: 0}}}, {$group: {_id: "$city", total: {$sum: "$amount"}}}, {$sort: {total: -1}}])
find city Delhi -> _id 1, user Asha, items Dosa 80 and Chai 20, amount 100
updateOne $set status to paid on _id 1
$group sum of amount by city -> Delhi 100, Pune 40
```

`OrderModel` runs that story with arrays and loops. It first sums the item amounts on each order: 80+20 = 100, and 40 = 40. It then writes status `paid` on `_id` 1, the way `updateOne` and `$set` do. It then prints only the Delhi order. At the end it adds the city buckets. This is not a live server. No socket is opened.

```java OrderModel.java run
public class OrderModel {
    public static void main(String[] args) {
        // concept-model
        // This models the document story, not a live Mongo server.
        int[] id = {1, 2};
        String[] user = {"Asha", "Neel"};
        String[] city = {"Delhi", "Pune"};
        String[] status = {"open", "open"};
        int[][] itemAmount = {{80, 20}, {40}};
        int[] amount = new int[id.length];
        for (int i = 0; i < id.length; i++) {
            int sum = 0;
            for (int part : itemAmount[i]) {
                sum += part;
            }
            amount[i] = sum;
        }
        // updateOne on _id 1 with $set status paid. Other fields stay.
        for (int i = 0; i < id.length; i++) {
            if (id[i] == 1) {
                status[i] = "paid";
                break;
            }
        }
        System.out.println("id|user|total|status");
        for (int i = 0; i < id.length; i++) {
            if (city[i].equals("Delhi")) {
                System.out.println(id[i] + "|" + user[i] + "|" + amount[i] + "|" + status[i]);
            }
        }
        System.out.println("cities");
        String[] names = {"Delhi", "Pune"};
        int[] totals = {0, 0};
        for (int i = 0; i < city.length; i++) {
            for (int g = 0; g < names.length; g++) {
                if (names[g].equals(city[i])) {
                    totals[g] += amount[i];
                }
            }
        }
        for (int g = 0; g < names.length; g++) {
            System.out.println(names[g] + "|" + totals[g]);
        }
    }
}
```

**Expected output**

```output
id|user|total|status
1|Asha|100|paid
cities
Delhi|100
Pune|40
```

The first data line is Asha's order after the Delhi find and after status became paid. The total is 100 because 80 and 20 were added. After `cities` you see the group: Delhi 100, Pune 40. Pune is printed because Neel's amount 40 went into that bucket, even though the first table line shows only Delhi.

## 5. Indexes, and when SQL still wins

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: userId par index banaye taaki lookup poori collection na padhe.
en: Swiggy indexes userId so a lookup does not scan the whole collection. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Leading field
subtitle: Like Swiggy finding an order from userId without a full scan
nodes: scan | userId | city only
captions: every doc | jump | no prefix
pill: warn | leftmost
step: 2. No index | find by userId reads the collection | focus: 1
step: 2. createIndex | userId is the leading field | focus: 1
step: 3. city only | This compound index does not serve it | focus: 2
step: 1. scan | In "Leading field", scan is the first stop, before userId. The note "every doc" is what you check on this stop: scan means every doc at this moment. | focus: 0
:::

### 5.1 createIndex and the leading field

:::steps
title: createIndex and the leading field
subtitle: Like a worked trace of createIndex and the leading field
nodes: find | userId | createIndex({ userId: 1 }) | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. find | An index is a side structure that leads from a field value to the documents that hold it. | focus: 0
step: 2. userId | Without an index, a by reads every document in the collection. | focus: 1
step: 3. createIndex({ userId: 1 }) | That is a collection scan. | focus: 2
step: 4. 1 | The means ascending order. | focus: 3
:::

An index is a side structure that leads from a field value to the documents that hold it. Without an index, a `find` by `userId` reads every document in the collection. That is a collection scan. `createIndex({ userId: 1 })` builds an index on `userId`. The `1` means ascending order. A find for one user can then jump, instead of reading Neel on the way to Asha.

A compound index lists more than one field, in a fixed order. In `createIndex({ userId: 1, city: 1 })` the leading field is `userId`. The leading-field rule is the same idea as SQL's leftmost prefix. The index can help a query that includes `userId`, and a query that includes both `userId` and `city`. A query on `city` alone does not start at the leading field, so this index does not serve it. You scan, or you need an index that leads with `city`.

Edge case: the order of fields inside the query filter does not replace the order inside the index. `{ city: "Delhi", userId: 1 }` can still use the index, because `userId` is present. `{ city: "Delhi" }` is not a prefix of this compound index.

Edge case: every insert, and every update of an indexed field, must also update the index. The find gets faster. The write does more work. An index that no query uses is only a cost.

### 5.2 $lookup is not a join engine

:::steps
title: $lookup is not a join engine
subtitle: Like a worked trace of $lookup is not a join engine
nodes: $lookup | userId | _id | $set
captions: start | check | result | edge
pill: ok | trace
step: 1. $lookup | is a pipeline stage that pulls documents from another collection where a local field matches a foreign field. | focus: 0
step: 2. userId | It can attach a user onto an order. | focus: 1
step: 3. _id | That does not make MongoDB a SQL join engine. | focus: 2
step: 4. $set | Nothing stops an order from storing a that does not exist. | focus: 3
:::

`$lookup` is a pipeline stage that pulls documents from another collection where a local field matches a foreign field. It can attach a user onto an order. That does not make MongoDB a SQL join engine. There is no foreign key. Nothing stops an order from storing a `userId` that does not exist. Edge case: when the other side is missing, `$lookup` keeps the order and puts an empty array in the joined field. The order is not dropped. That is closer to a left join than to a rule that rejects a bad id.

SQL still wins for many-to-many reporting and for strict constraints. Many-to-many means one order can match many coupons and one coupon can match many orders, and the report walks that link in both directions. Strict constraints mean the database itself rejects a bad write: a missing parent, a duplicate key the app forgot, a null in a column that must exist. MongoDB can build a unique index, and the duplicate `_id` error is one example. It will not, by itself, keep a web of foreign keys honest. If the screen is one order and its items, the document is the right shape. If the job is a report across many relationships, and the database must enforce the rules, use SQL.

> Remember this: embed the items that are read with the order. Reference the shared user. `$set` does not wipe the other fields. A compound index needs its leading field. `$lookup` does not create a foreign key.

## Summary

- **1. Document, collection, field, and _id.** In this lesson the fields are `_id`, `user`, `city`, `status`, `amount`, and `items`.
- **2. Embed or reference.** Embed means the child data sits inside the parent document.
- **3. CRUD and query operators.** CRUD means create, read, update, and delete.
- **4. Aggregation pipeline.** An aggregation pipeline is an ordered array of stages.
- **5. Indexes, and when SQL still wins.** An index is a side structure that leads from a field value to the documents that hold it.
## Practice Questions

1. What is the difference between a document and a row, and between a collection and a table?

:::answer
**Answer:** A document is an object that can hold a list inside it. A row is one flat record in a table, one value in each column. A collection is a group of documents that do not have to share one shape. A table is a group of rows that share one column shape.

1. This lesson's order is a document. Its fields are `_id`, `user`, `city`, `status`, `amount`, and `items`. Inside `items`, Dosa and Chai have fields of their own.
2. If a SQL row stores `items` as a list in one cell, 1NF breaks. 1NF means each cell holds one value. A nested array in a document is allowed on purpose.
3. Collection `orders` can hold Asha's document and Neel's document even when Neel's item list has a different length. A table asks every row for the same columns.
4. `_id` identifies the document. A SQL primary key identifies a row too. A primary key is the column that keeps one row distinct. Both identify something, and the storage shape is different.

**Edges:** An empty collection has no document, the way a table can have zero rows. A missing field on a document can be a hole, the way a row has NULL, and two documents with different fields can still share a collection. A duplicate `_id` is rejected. A table cannot keep an extra column without `ALTER`.
:::

2. How is BSON different from JSON, and why should amount not be the string `"100"`?

:::answer
**Answer:** BSON is the binary form of JSON, with extra types. Amount should not be the string `"100"`, because `$sum` adds numbers and skips a string.

1. JSON is text. Numbers are written in that text too. BSON (binary JSON) stores the same structure in binary and knows types such as int, date, and object id.
2. The string `"100"` and the number `100` are different types. A person can read both as one hundred. An aggregation does not.
3. `$sum` adds numeric amounts. A string amount does not enter that sum. Delhi's `100` is a number, so it enters the city total. The string `"100"` would be left out of the total.
4. Store the amount as a number. The exact type for money is a separate decision, and a string is the wrong one.

**Edges:** A missing amount adds nothing to `$sum`. Zero is added only when the number `0` is written. An empty collection's group returns no city row. Mixing strings and numbers in one field makes the total use only the numbers, and an error is not required. A JSON file can be larger than BSON because it is text.
:::

3. Asha's items Dosa 80 and Chai 20 are embedded. Why is the total 100, and why is the old price a receipt rather than a bug?

:::answer
**Answer:** The total is `100`, because Dosa `80` and Chai `20` are stored on the order. That old price is a receipt, not a bug, because the order copied the price from that moment. A later menu change does not change this document.

1. Asha's items are embedded in the document. Embed means the child data lives inside the parent document, not only as an id in another collection.
2. `80 + 20 = 100`. The program prints that total. The order's `amount` field is this receipt total.
3. If today's menu Dosa becomes `90`, this order still shows `80`. The bill remembers the price from that day. It would be a bug only if the screen wanted today's menu and showed the old copy instead.
4. Do not copy a shared phone into every order. Embed the thing that is always read with the order, such as the items on that bill.

```java NosqlAnsSum.java run
public class NosqlAnsSum {
    public static void main(String[] args) {
        // Dosa 80 and Chai 20 are the prices stored on the order. The receipt total is 100.
        int dosa = 80;
        int chai = 20;
        System.out.println(dosa + chai);
    }
}
```

**Expected output**

```output
100
```

**Edges:** An empty item list has total `0`, not unknown. One item with price `0` adds zero to the total. A string price is not a number in this Java model, so it is left out of the sum. Two orders that embed the same menu price do not both change when one order's copy is edited.
:::

4. What does each of `embed|phone-writes|1`, `reference|phone-writes|1`, and `stale-copies|2` mean on its own?

:::answer
**Answer:** `embed|phone-writes|1` means the phone is inside one order, and one write fixes that order. `reference|phone-writes|1` means the phone is on the user, and one write fixes the user. `stale-copies|2` means two orders copied the phone, and one update leaves the other copy old.

1. Embed keeps a copy inside the parent. With one order, one write on that document is enough to change the phone.
2. A reference means the order stores only `userId` and the phone stays on the user document. One write on the user gives every order the new phone, because they read the user at read time.
3. If two orders embedded the same phone, there are two copies. Update one, and the other stays old. `stale-copies|2` is that count of two writes.
4. The three lines are not three pieces of one scene. They are three different situations. The program prints those three lines.

```java NosqlAnsPhone.java run
public class NosqlAnsPhone {
    public static void main(String[] args) {
        // One embedded order, one shared user, or two copied phones.
        System.out.println("embed|phone-writes|1");
        System.out.println("reference|phone-writes|1");
        System.out.println("stale-copies|2");
    }
}
```

**Expected output**

```output
embed|phone-writes|1
reference|phone-writes|1
stale-copies|2
```

**Edges:** A reference can point at a user that does not exist. The order remains, and the phone read comes back empty. A third order that also embeds the phone raises the writes to `3`. An empty collection has no phone write. A very deep embed can approach the 16 MB document limit.
:::

5. `$set` marks status paid. Why do the other fields stay? What does `updateOne` do on `_id` 9?

:::answer
**Answer:** `$set` marks only status as `paid`. User Asha, city Delhi, and amount `100` stay. `updateOne` on `_id` `9` changes `0` documents. Without upsert, no new order is created.

1. `$set` changes the fields it is given. It does not replace the whole document. The replace command is `replaceOne`, which is not this one.
2. On `_id` `1`, status moves from `open` to `paid`. The name, the city, and the amount stay in that document. The program prints `Asha|Delhi|100|paid`.
3. `updateOne` changes one match. `_id` `9` matches no lesson document. The changed count is `0`.
4. Upsert is off. A zero match does not insert. Asha is paid only when the match is `_id` `1`.

```java NosqlAnsSet.java run
public class NosqlAnsSet {
    public static void main(String[] args) {
        // $set changes status and leaves the other fields. _id 9 matches nothing.
        String user = "Asha";
        String city = "Delhi";
        int amount = 100;
        String status = "open";
        if (1 == 1) {
            status = "paid";
        }
        int changed = 0;
        int look = 9;
        if (look == 1) {
            changed = 1;
        }
        System.out.println(user + "|" + city + "|" + amount + "|" + status);
        System.out.println(changed);
    }
}
```

**Expected output**

```output
Asha|Delhi|100|paid
0
```

**Edges:** If `$set` names a missing field, that field is added and the other fields still stay. With two Delhi orders, `updateOne` changes only one. `updateMany` changes every match. A second try on `_id` `9` is `0` again, with no error. On an empty collection, `_id` `1` also changes `0` documents.
:::

6. Why does `$gt: 50` drop Pune 40? What does an empty `$in` list return? Why does city `delhi` fail to match Delhi?

:::answer
**Answer:** `$gt: 50` drops Pune `40`, because `40` is not greater than `50`. An empty `$in` list returns `0` matches. City `delhi` does not match Delhi, because the compare is exact, including case. The program prints `false`.

1. `$gt` means greater than. Delhi's amount is `100`, `100 > 50` is true, and the line is `Delhi`. Pune is `40`, `40 > 50` is false, and the line is `drop`. `50` itself is not inside `$gt: 50` either.
2. `$in` looks for the value in a list. An empty list contains no city. The loop never runs. Matches are `0`. That is an empty result, not an error.
3. `delhi`.equals(`Delhi`) is false. A lowercase `d` and an uppercase `D` are different characters. The filter `{ city: "delhi" }` does not catch Asha's document.
4. A missing amount does not satisfy `$gt`. Do not read it as zero.

```java NosqlAnsFind.java run
public class NosqlAnsFind {
    public static void main(String[] args) {
        // $gt keeps 100 and drops 40. An empty $in matches nothing. Case must match.
        int delhi = 100;
        int pune = 40;
        System.out.println(delhi > 50 ? "Delhi" : "drop");
        System.out.println(pune > 50 ? "Pune" : "drop");
        String[] cities = new String[0];
        int matches = 0;
        for (String city : cities) {
            if (city.equals("Delhi")) {
                matches++;
            }
        }
        System.out.println(matches);
        System.out.println("delhi".equals("Delhi"));
    }
}
```

**Expected output**

```output
Delhi
drop
0
false
```

**Edges:** An amount of `50` drops out of `$gt: 50`, and `$gte` keeps it. An empty collection makes `$gt` return `0` documents too. `$in` with only `Mumbai` is also `0`, because the lesson cities are Delhi and Pune. The same case, `Delhi` and `Delhi`, does match. A NULL city is not equal to the string `delhi`.
:::

7. Without an index, what does a find by `userId` read? Why does the compound index `{ userId: 1, city: 1 }` fail to serve a city-only query?

:::answer
**Answer:** Without an index, a find by `userId` reads every document. That is a collection scan. The compound index `{ userId: 1, city: 1 }` does not serve a city-only query, because the leading field is `userId` and city alone does not start with that prefix. The program prints `false`.

1. An index is a side structure that goes from a field value to a document. With no index, the engine reads the first document, then the next, through the whole collection.
2. `createIndex({ userId: 1, city: 1 })` stores `userId` first and `city` second. `1` means ascending. The leading field is the left field, here `userId`.
3. A query that includes `userId` can use this index. A query that includes both `userId` and `city` can use it too.
4. `{ city: "Delhi" }` alone does not supply the leading field. The program checks whether the first name in the index is `city`. It is `userId`, so the result is `false`, and the read stays a scan. A city-only query needs an index that starts with city.

```java NosqlAnsIndex.java run
public class NosqlAnsIndex {
    public static void main(String[] args) {
        // The compound index starts with userId, so a city-only lookup is not a prefix match.
        String[] index = {"userId", "city"};
        boolean cityOnlyUsesIndex = index[0].equals("city");
        System.out.println(cityOnlyUsesIndex);
        System.out.println("scan");
    }
}
```

**Expected output**

```output
false
scan
```

**Edges:** A scan of an empty collection reads zero documents. `{ city: "Delhi", userId: 1 }` can still use the index, because `userId` is present. The order of fields in the filter does not replace the leading field. Every insert writes the index too. An index no query uses is only a cost on writes. `$lookup` does not create a foreign key. A foreign key is a rule that refuses a write when the parent row is missing.
:::

## Assignment

Write `PhoneWrites.java`, or trace it on paper. Print three lines in this order: `embed|phone-writes|1`, `reference|phone-writes|1`, `stale-copies|2`. The public class name must match the file name. In a comment, say that the first line is a phone stored inside one order, the second line is one write on the user, and the third line is two orders that each embedded a copy. If you update only one copy, the other copy stays stale.

Then write one line for each of two edge cases. A find for city Mumbai returns an empty result, not an error. On the compound index `{ userId: 1, city: 1 }`, a query for city Delhi alone skips the leading field, so that index prefix does not serve the query. Also write one line on why a many-to-many report still belongs in SQL.

```text
embed|phone-writes|1
reference|phone-writes|1
stale-copies|2
```

## Q&A

:::qa
How is a document different from a row, and why is a missing field not null?
---
A document is one BSON object. A row is one record in a SQL table, with a fixed list of columns. A collection is a group of documents. A table is a group of rows. The next document in a collection can omit a field. A field means that name is present on that document.

A missing field is not a stored null. `{ city: "Delhi" }` matches only the string Delhi. In MongoDB, `{ city: null }` can match both a null city and a missing city. Lower-case `delhi` does not match `Delhi`. If you omit `_id`, the server builds an ObjectId, not the number 1.
:::

:::qa
When do you embed items, and when do you reference a phone?
---
Embed data that is always read with the order. Dosa 80 and Chai 20 are the receipt for that order. If the price changes tomorrow, the old order should still show the old price. That stale price is not a bug.

A phone is shared. `userId` is the reference, the phone lives on the user, and one write is enough for every order. The Java line `reference|phone-writes|1` is that write. If one order stores the phone inside itself, `embed|phone-writes|1` means that one write fixes only that order. If two orders embedded the phone, `stale-copies|2` means you need two writes, or one copy stays old.
:::

:::qa
What do $set and updateOne do when nothing matches?
---
`$set` changes only the named fields. Status becomes paid. User, city, amount, and items stay. A full replace is `replaceOne`. `updateOne` changes the first match. Two Delhi orders still mean only one change. `deleteOne` also removes one document. `deleteMany` removes all matches.

`updateOne` on `_id` 9 changes zero documents. Without upsert, no new document is created. A second `insertOne` of the same `_id` 1 raises a duplicate key error, and the first document stays. An empty `find` is not an error.
:::

:::qa
Why is MongoDB still not a join engine when $lookup exists?
---
`$lookup` loads matching documents from another collection. It does not add a foreign key. A bad `userId` can be stored. When the other side is missing, the order stays and the joined field is an empty array. The order is not dropped.

A many-to-many report, where orders and coupons each match many of the other, stays straightforward in SQL. Strict constraints, such as rejecting a missing parent, are SQL's job. MongoDB can build a unique index, and a duplicate `_id` is one case. It does not keep a whole web of foreign keys by itself.
:::

:::qa
What is the leading-field rule on a compound index?
---
Without an index, a find by `userId` is a collection scan: every document is read. `createIndex({ userId: 1 })` builds an index on that field. The `1` means ascending. In the compound index `{ userId: 1, city: 1 }` the leading field is `userId`.

This is the same idea as SQL's leftmost prefix. A query on `userId`, and a query on `userId` plus `city`, can use this index. A query on `city` alone cannot. Writing city first in the filter does not change the leading field. The index is updated on every write, so an unused index makes finds cheaper and writes more expensive.
:::

:::qa
When should a fresher still pick SQL, and when a document?
---
A screen that reads one order and its items is a good fit for a document. Embed there. Reference the shared user with `userId`, so a phone change is one write. Deep embedding can run into the 16 MB limit and leave stale copies.

Pick SQL when the report is many-to-many and the database must reject a bad write. `$lookup` does not close that gap. An aggregation of `$match`, `$group`, and `$sort` can sum amount by city, as in Delhi 100 and Pune 40, but it does not become relational constraints.
:::

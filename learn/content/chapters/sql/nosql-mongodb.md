---
title: NoSQL MongoDB
slug: nosql-mongodb
section: sql
description: Document, collection, embed, reference, CRUD, aggregation, aur index. SQL kab jeetta hai.
tags: [sql, nosql, mongodb, document, index]
---

## Introduction

SQL tables mein har row ke columns same hote hain. NoSQL ka matlab hai "not only SQL": data ko sirf table mein rakhna zaroori nahi. MongoDB ek document database hai. Document ek BSON object hai. BSON (Binary JSON) ek binary format hai jo JSON jaisa dikhta hai, lekin number, date, aur id ko alag types mein rakhta hai. JSON text hai. BSON usi idea ka binary roop hai.

Collection documents ka group hai. Yeh table jaisa lagta hai, lekin har document ke fields same hone zaroori nahi. Field document ke andar ek naam aur uski value hai. Database collections ka named group hai. `_id` har document ki key hai. Row SQL ki ek record hai. Column table ka fixed naam hai. Document row nahi hota, collection table nahi hoti, phir bhi dono "ek order" aur "saare orders" ka kaam karte hain.

Is chapter ke numbers lesson numbers hain. Yeh kisi company ka private count nahi hai. Order `_id` 1 user Asha hai, city Delhi, items Dosa 80 aur Chai 20, amount 100, status baad mein paid. Order `_id` 2 user Neel hai, city Pune, item Idli 40, amount 40. Java programs in numbers ko arrays aur ints se print karte hain. Woh live Mongo server nahi hain.

Is chapter mein paanch sawal hain. Document, collection, field, database, aur `_id` ka matlab kya hai? Items ko embed kab karte hain, aur shared user ko reference (`userId`) kab? `insertOne`, `find`, `updateOne` with `$set`, aur `deleteOne` kya badalte hain, aur `$gt` aur `$in` kaun sa document chhodte hain? Aggregation pipeline `$match`, `$group`, `$sort` city ka sum kaise nikalta hai? `createIndex` scan ko kyun rokta hai, aur many-to-many report aur strict constraints par SQL kyun jeetta rehta hai?

## 1. Document, collection, field, and _id

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek order ko ek document maanta hai, items usi document mein embed karke.
en: IRCTC keeps one order as one document, with the items embedded inside it. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Ek order, ek document
subtitle: Jaise IRCTC ek order ko ek document mein rakhe
nodes: database | collection | document | field
captions: group | orders | _id 1 | Dosa 80
pill: ok | embedded
step: 1. Database | Collections ka named group hai | focus: 0
step: 2. collection | collection: Asha, Dosa 80, Chai 20 andar hain | focus: 1
step: 3. _id | Hum 1 khud dete hain | focus: 2
step: 4. field | "Ek order, ek document" mein field aakhri stop hai, document ke baad. Neeche likha "Dosa 80" batata hai ki is stop pe kya dekhna hai: field ka matlab yahan Dosa 80 hai. | focus: 3
:::

### 1.1 The words

:::steps
title: The words
subtitle: Jaise The words ko chhote example se trace karo
nodes: _id | user | city | status
captions: shuru | check | result | edge
pill: ok | trace
step: 1. _id | Document ek order ka object hai. | focus: 0
step: 2. user | Is lesson mein uske fields hain: _id, user, city, status, amount, aur items. | focus: 1
step: 3. city | Pehla item Dosa hai, amount 80. | focus: 2
step: 4. status | Doosra Chai hai, amount 20. | focus: 3
:::

Document ek order ka object hai. Is lesson mein uske fields hain: `_id`, `user`, `city`, `status`, `amount`, aur `items`. `items` ek array hai. Pehla item Dosa hai, amount 80. Doosra Chai hai, amount 20. SQL ki ek row is array ko ek cell mein tabhi rakhti hai jab aap koi khaas type use karo, warna doosri table chahiye. Document ka fayda yahi hai: jo data saath mein padha jaata hai, woh saath mein reh sakta hai.

Collection ka naam `orders` hai. Uske andar documents hain. Database un collections ka group hai. Shell mein jo naam hain woh lesson ke naam hain. Field ek pair hai, jaise `city` aur `Delhi`. `_id` woh field hai jise MongoDB primary key ki tarah use karta hai. Hum `_id` ko 1 dete hain taaki print mein 1 dikhe. Agar aap `_id` chhod do, to server ObjectId banata hai. ObjectId 12 byte ka id hai, aksar hex text ki tarah dikhta hai. Us generated id ko 1 expect mat karo.

BSON isliye alag hai kyunki type bhi store hota hai. Amount 100 number hai. String `"100"` doosri type hai. Baad ka `$gt` ya `$sum` us string ko sau nahi maanega. Amount ko number rakho.

### 1.2 Shape and key edges

Ek collection ke documents ke fields same hone zaroori nahi. Order 2 woh field chhod sakta hai jo order 1 ke paas hai. Us field ki query us document ko nahi chunti jo field chhod gaya. Edge case: missing field null ke barabar nahi hai. MongoDB mein filter `{ city: null }` null city ko bhi pakadta hai aur missing city ko bhi. `{ city: "Delhi" }` sirf string Delhi pakadta hai. Chhote akshar wala `delhi` match nahi hota, kyunki yeh comparison case ko maanta hai.

Edge case: `_id` 1 ko `insertOne` se doosri baar daalne par duplicate key error aata hai. Pehla document wahi rehta hai. Do documents ka `_id` 1 nahi ho sakta. Edge case: khali `find` jo kisi document se match na kare, error nahi hai. Result khali hota hai.

## 2. Embed or reference

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: user ka phone user document par rakhe aur har order par sirf userId rakhe.
en: Uber keeps the phone on the user document and store only a userId on each order. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Phone kahan rahe
subtitle: Jaise Uber phone ko ek baar user par badle
nodes: embed | reference | stale
captions: 1 write | 1 write | 2 copies
pill: warn | 2 copies
step: 1. Embed | Ek order ke andar phone, ek write | focus: 0
step: 2. Reference | userId user ki taraf ishara hai | focus: 1
step: 3. Stale | Do copies, do writes chahiye | focus: 2
:::

### 2.1 Snapshot or shared phone

:::steps
title: Snapshot or shared phone
subtitle: Jaise Snapshot or shared phone ko chhote example se trace karo
nodes: userId | reference/phone-writes/1 | Snapshot | shared
captions: shuru | check | result | edge
pill: ok | trace
step: 1. userId | Embed ka matlab hai bachcha data parent document ke andar hai. | focus: 0
step: 2. reference/phone-writes/1 | Asha ka order Dosa aur Chai ko embed karta hai, kyunki screen items ko order ke saath padhti hai. | focus: 1
step: 3. Snapshot | Ek read order aur dono items laata hai. | focus: 2
step: 4. shared | 80 aur 20 us order ki keemat ka snapshot hain. | focus: 3
:::

Embed ka matlab hai bachcha data parent document ke andar hai. Asha ka order Dosa aur Chai ko embed karta hai, kyunki screen items ko order ke saath padhti hai. Ek read order aur dono items laata hai. 80 aur 20 us order ki keemat ka snapshot hain. Kal menu ka price badle, to yeh purana order phir bhi 80 aur 20 dikhana chahiye. Yeh purani price receipt hai. Yeh bug nahi hai.

Reference ka matlab hai document id rakhta hai, shared data ki copy nahi. User ka phone kai orders ka common data hai. Har order `userId` rakhe, phone user document par rahe. Phone badle to aap user ko ek baar likho. Har order naya phone `userId` se padhega. Java ki line `reference|phone-writes|1` wahi ek write hai.

Do orders agar items ko hamesha saath padhte hain, to items embed karo. User jo kai orders mein share ho, use reference rakho, taaki phone change ek write rahe.

### 2.2 Three counts, and deep embed

Program teen lines print karta hai. Yeh teen alag counts hain. Ek hi scene ke teen tukde mat samajh lena.

`embed|phone-writes|1` ka matlab hai ek order ne phone apne andar rakha. Us order ko update karne se sirf wahi order theek hota hai. Ek write.

`reference|phone-writes|1` ka matlab hai phone user par hai. Ek write user ko theek karta hai. Jo orders sirf `userId` rakhte hain, un par alag phone write nahi chahiye.

`stale-copies|2` ka matlab hai do orders ne wahi phone embed kiya. Phone change par do writes chahiye. Agar aap sirf ek order likho, doosri copy purani reh jaati hai. Woh stale copy hai. Do copies, do writes.

| Situation | Phone writes |
| --- | --- |
| One order embeds the phone | 1 |
| Reference, phone on the user | 1 |
| Two orders each embed the phone | 2 |

Edge case: reference aise user ki taraf point kar sakta hai jo hai hi nahi. Order phir bhi maujood hai. Phone ki read khali aati hai. App ko decide karna hota hai kya dikhana hai. Embed mein yeh hole nahi hota, kyunki copy order ke andar hai, lekin phir stale copy aapki zimmedari hai.

Edge case: bahut gehra embed bade documents banata hai aur har level par copy purani ho sakti hai. Order user ke andar, user city ke andar, city region ke andar. MongoDB ka published BSON document limit 16 MB hai. Usse bada document reject hota hai. Bada document bhejne mein bhi dheema hota hai. Woh items embed karo jo parent ke saath hamesha padhe jaate hain. Shared user ko reference rakho.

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

Pehli line ek embedded order hai. Doosri line reference hai. Teesri line do stale copies hain. In numbers ko chapter mein isi matlab se use karo.

## 3. CRUD and query operators

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek order insert kare, use city se dhoondhe, aur status ko paid set kare.
en: Google Maps inserts an order, find it by city, and set the status to paid. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Chaar kaam
subtitle: Jaise Google Maps order ko insert, find, aur paid kare
nodes: insertOne | find | $set | deleteOne
captions: create | Delhi | paid | one
pill: ok | CRUD
step: 1. insertOne | Order 1 Asha, Dosa aur Chai hai | focus: 0
step: 2. find | city Delhi wahi order hai | focus: 1
step: 3. $set | status paid, baaki fields reh jaati hain | focus: 2
step: 4. deleteOne | "Chaar kaam" mein deleteOne aakhri stop hai, $set ke baad. Neeche likha "one" batata hai ki is stop pe kya dekhna hai: deleteOne ka matlab yahan one hai. | focus: 3
:::

### 3.1 Four verbs

:::steps
title: Four verbs
subtitle: Jaise Four verbs ko chhote example se trace karo
nodes: insertOne | open | find | updateOne
captions: shuru | check | result | edge
pill: ok | trace
step: 1. insertOne | CRUD ka matlab hai create, read, update, delete. | focus: 0
step: 2. open | Hum order 1 aur order 2 dono insert karte hain. | focus: 1
step: 3. find | Order 1 mein user Asha, city Delhi, status shuru mein open, amount 100, aur items Dosa 80 aur Chai 20 hain. | focus: 2
step: 4. updateOne | Order 2 mein user Neel, city Pune, amount 40, item Idli 40 hai. | focus: 3
:::

CRUD ka matlab hai create, read, update, delete.

`insertOne` ek document banata hai. Hum order 1 aur order 2 dono insert karte hain. Order 1 mein user Asha, city Delhi, status shuru mein `open`, amount 100, aur items Dosa 80 aur Chai 20 hain. Order 2 mein user Neel, city Pune, amount 40, item Idli 40 hai.

`find` filter se documents padhta hai. `find` city Delhi sirf Asha ka order deta hai. Neel Pune mein hai, isliye woh is find mein nahi aata.

`updateOne` ek document badalta hai. `$set` sirf diye gaye fields badalta hai. `{ $set: { status: "paid" } }` `_id` 1 par status ko paid karta hai. User, city, amount, aur items wahi rehte hain. `$set` poora document replace nahi karta. Poori replace `replaceOne` hai, jo hum yahan use nahi kar rahe. Agar `$set` woh field de jo missing thi, to field add ho jaati hai.

`deleteOne` ek document hataata hai. `deleteOne` `_id` 2 par Pune hata dega. Model mein hum yeh delete nahi karte, kyunki city sum mein Pune 40 rehna chahiye. Doosri `deleteOne` usi `_id` par kuch nahi hatati. Document pehle se gaya hai, yeh error nahi hota. `deleteMany` har match hataata hai. `updateOne` ek match badalta hai, chahe filter kai documents pakad sakta ho.

Edge case: filter `{ city: "Delhi" }` aur do Delhi orders hon, to `updateOne` sirf ek ko badlega. Edge case: `updateOne` `_id` 9 par kuch match nahi karta. Zero documents badalte hain. Bina upsert ke naya order insert nahi hota. Hum upsert use nahi kar rahe. Asha tabhi paid rehti hai jab match `_id` 1 ho.

### 3.2 $gt and $in

`$gt` ka matlab greater than hai. `{ amount: { $gt: 50 } }` Delhi 100 ko rakhta hai aur Pune 40 ko chhodta hai, kyunki 40, 50 se bada nahi hai. 50 bhi `$gt: 50` mein nahi aata. Barabar ke liye `{ amount: 50 }` ya `$eq` likho, `$gt` nahi.

`$in` ka matlab hai value list mein hai. `{ city: { $in: ["Delhi", "Pune"] } }` dono orders rakhta hai. Edge case: khali list wala `$in` kuch match nahi karta. `{ city: { $in: ["Mumbai"] } }` bhi khali result hai. Khali result error nahi hai.

Edge case: missing amount `$gt` ko satisfy nahi karta. Document skip hota hai. Use zero mat samajhna, jab tak aapne number 0 likha na ho.

## 4. Aggregation pipeline

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: city ke hisaab se amount ka sum ek pipeline se nikaale.
en: Zomato sums order amounts by city with a match, group, and sort pipeline. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: City ka sum
subtitle: Jaise Zomato city ka amount jod kar sort kare
nodes: $match | $group | $sort
captions: keep | sum | order
pill: ok | two cities
step: 1. $match | amount 0 se bada hai | focus: 0
step: 2. $group | Delhi 100 aur Pune 40 | focus: 1
step: 3. $sort | Bada total pehle aata hai | focus: 2
:::

### 4.1 Match, group, sort

:::steps
title: Match, group, sort
subtitle: Jaise Match, group, sort ko chhote example se trace karo
nodes: $match | find | { $match: { amount: { $gt: 0 | $gt: 50
captions: shuru | check | result | edge
pill: ok | trace
step: 1. $match | Aggregation pipeline stages ki ordered array hai. | focus: 0
step: 2. find | Ek stage ka output agle stage ka input hota hai. | focus: 1
step: 3. { $match: { amount: { $gt: 0 | filter karta hai, ke filter jaisa. | focus: 2
step: 4. $gt: 50 | dono lesson orders rakhta hai, kyunki 100 aur 40 dono 0 se bade hain. | focus: 3
:::

Aggregation pipeline stages ki ordered array hai. Ek stage ka output agle stage ka input hota hai.

`$match` filter karta hai, `find` ke filter jaisa. `{ $match: { amount: { $gt: 0 } } }` dono lesson orders rakhta hai, kyunki 100 aur 40 dono 0 se bade hain. `$gt: 50` yahan mat lagana, warna Pune 40 gir jaayega aur Java wali dono cities nahi bachengi.

`$group` documents ko buckets mein daalta hai. `_id: "$city"` ka matlab hai bucket ki key city field hai. Dollar sign ka matlab hai "is field ki value", price nahi. `$sum: "$amount"` us bucket ke numeric amount ko jodta hai. Delhi ka bucket 100 hai. Pune ka bucket 40 hai.

`$sort: { total: -1 }` buckets ko sum se lagata hai, bade se chhote. `-1` descending hai. `1` ascending hai. Delhi 100, Pune 40 se pehle aata hai.

Edge case: `$sort` agar `$group` se pehle ho, to woh input documents ko sort karta hai. `$group` us order ko wada nahi karta. Report ka order chahiye to group ke baad phir sort karo.

Edge case: `$sum` top-level `amount` number jodta hai. Woh `items` array ke andar khud nahi ghumta. Isliye hum Asha ke order par amount 100 rakhte hain, jo 80+20 hai, aur Neel par amount 40. String amount `$sum` chhod deta hai. Missing amount kuch add nahi karta.

Edge case: jis document mein city nahi, woh null bucket mein jaata hai. Khali collection koi group row nahi deti. Pune order delete karoge to result mein `Pune 0` nahi aayega. City gayab ho jaati hai.

### 4.2 The shell and the model

Agle block ka shell lesson ki kahani dikhata hai. Uske numbers Java ke numbers hain.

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

`OrderModel` wahi kahani arrays aur loops se chalata hai. Pehle har order ke item amounts ka sum amount banata hai: 80+20 = 100, aur 40 = 40. Phir `_id` 1 par status `paid` likhta hai, jaise `updateOne` aur `$set`. Phir sirf Delhi wala order print karta hai. Ant mein city buckets jodta hai. Yeh live server nahi hai. Koi socket nahi khulta.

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

Pehli data line find Delhi ke baad, status paid ke baad, Asha ka order hai. Total 100 hai kyunki 80 aur 20 jude. `cities` ke baad group hai: Delhi 100, Pune 40. Pune isliye print hota hai kyunki Neel ka amount 40 bucket mein gaya, chahe pehli table line sirf Delhi dikhati hai.

## 5. Indexes, and when SQL still wins

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: userId par index banaye taaki lookup poori collection na padhe.
en: Swiggy indexes userId so a lookup does not scan the whole collection. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Leading field
subtitle: Jaise Swiggy userId se seedha order dhoondhe
nodes: scan | userId | city only
captions: har doc | jump | no prefix
pill: warn | leftmost
step: 2. No index | userId ki find poori collection padhti hai | focus: 1
step: 2. createIndex | userId leading field hai | focus: 1
step: 3. city only | Is compound index ka prefix nahi hai | focus: 2
step: 1. scan | "Leading field" mein scan pehla stop hai, userId se pehle. Neeche likha "har doc" batata hai ki is stop pe kya dekhna hai: scan ka matlab yahan har doc hai. | focus: 0
:::

### 5.1 createIndex and the leading field

:::steps
title: createIndex and the leading field
subtitle: Jaise createIndex and the leading field ko chhote example se trace karo
nodes: userId | find | createIndex({ userId: 1 }) | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. userId | Index ek side structure hai jo field value se documents tak le jaata hai. | focus: 0
step: 2. find | Bina index ke par collection ka har document padhti hai. | focus: 1
step: 3. createIndex({ userId: 1 }) | Ise collection scan kehte hain. | focus: 2
step: 4. 1 | Phir ek user ki find seedha us user par ja sakti hai, Neel ko padhte hue Asha tak nahi. | focus: 3
:::

Index ek side structure hai jo field value se documents tak le jaata hai. Bina index ke `userId` par `find` collection ka har document padhti hai. Ise collection scan kehte hain. `createIndex({ userId: 1 })` `userId` par index banata hai. `1` ascending order hai. Phir ek user ki find seedha us user par ja sakti hai, Neel ko padhte hue Asha tak nahi.

Compound index ek se zyada fields ko fixed order mein rakhta hai. `createIndex({ userId: 1, city: 1 })` mein `userId` leading field hai. Leading-field rule wahi idea hai jo SQL ka leftmost prefix hai. Index us query ki madad karta hai jisme `userId` ho, aur us query ki bhi jisme `userId` aur `city` dono hon. Sirf `city` wali query leading field se shuru nahi hoti, isliye yeh index uska kaam nahi karta. Scan hoga, ya aisa index chahiye jo `city` se shuru ho.

Edge case: query filter mein fields ka order index ke order ki jagah nahi le sakta. `{ city: "Delhi", userId: 1 }` phir bhi index use kar sakta hai, kyunki `userId` maujood hai. `{ city: "Delhi" }` is compound index ka prefix nahi hai.

Edge case: har insert, aur indexed field ka har update, index ko bhi likhta hai. Find tez hoti hai. Write par kaam badhta hai. Jo index koi query use na kare, woh sirf kharcha hai.

### 5.2 $lookup is not a join engine

:::steps
title: $lookup is not a join engine
subtitle: Jaise $lookup is not a join engine ko chhote example se trace karo
nodes: $lookup | userId | _id | $set
captions: shuru | check | result | edge
pill: ok | trace
step: 1. $lookup | pipeline ka stage hai jo doosri collection se documents kheenchta hai, jahan local field foreign field se milti hai. | focus: 0
step: 2. userId | Woh user ko order par laga sakta hai. | focus: 1
step: 3. _id | Isse MongoDB SQL join engine nahi ban jaata. | focus: 2
step: 4. $set | Koi rule order ko aise se nahi rokta jo exist hi na karta ho. | focus: 3
:::

`$lookup` pipeline ka stage hai jo doosri collection se documents kheenchta hai, jahan local field foreign field se milti hai. Woh user ko order par laga sakta hai. Isse MongoDB SQL join engine nahi ban jaata. Foreign key nahi hai. Koi rule order ko aise `userId` se nahi rokta jo exist hi na karta ho. Edge case: jab doosri side missing ho, `$lookup` order ko rakhta hai aur joined field mein khali array daalta hai. Order drop nahi hota. Yeh left join jaisa hai, bad id ko reject karne wala rule nahi.

SQL ab bhi many-to-many reporting aur strict constraints par jeetta hai. Many-to-many ka matlab hai ek order kai coupons se mil sakta hai aur ek coupon kai orders se, aur report us link ko dono disha mein chalti hai. Strict constraints ka matlab hai database khud galat write ko rokta hai: missing parent, duplicate key jo app bhool gayi, null us column mein jo hona hi chahiye. MongoDB unique index kar sakta hai, aur duplicate `_id` error uska ek example hai. Woh apne aap foreign keys ka jaal imaandaar nahi rakhta. Agar screen ek order aur uske items hai, to document sahi shape hai. Agar kaam kai relationships ki report hai aur rules database ko enforce karne hain, to SQL use karo.

> Yaad rakho: items jo order ke saath padhe jaate hain, unhe embed karo. Shared user ko reference karo. `$set` baaki fields nahi mitata. Compound index ko leading field chahiye. `$lookup` foreign key nahi banata.

## Summary

- **1. Document, collection, field, and _id.** Is lesson mein uske fields hain: `_id`, `user`, `city`, `status`, `amount`, aur `items`.
- **2. Embed or reference.** Embed ka matlab hai bachcha data parent document ke andar hai.
- **3. CRUD and query operators.** CRUD ka matlab hai create, read, update, delete.
- **4. Aggregation pipeline.** Aggregation pipeline stages ki ordered array hai.
- **5. Indexes, and when SQL still wins.** Index ek side structure hai jo field value se documents tak le jaata hai.
- items jo order ke saath padhe jaate hain, unhe embed karo. Shared user ko reference karo. `$set` baaki fields nahi mitata. Compound index ko leading field chahiye. `$lookup` foreign key nahi banata.
## Practice Questions

1. Document aur row mein kya farak hai, aur collection aur table mein kya farak hai?

:::answer
**Jawab:** Document ek object hai jo andar list rakh sakta hai. Row ek table ka flat record hai, har column mein ek value. Collection documents ka group hai jinka shape same hona zaroori nahi. Table rows ka group hai jinka column shape same hota hai.

1. Is lesson ka order document hai. Uske fields hain `_id`, `user`, `city`, `status`, `amount`, aur `items`. `items` ke andar Dosa aur Chai ki apni fields hain.
2. SQL row mein `items` ko ek cell ki list bana doge to 1NF tootta hai. 1NF ka matlab hai har cell ek value. Document mein nested array jaane-boojh kar allowed hai.
3. Collection `orders` mein Asha ka document aur Neel ka document dono ho sakte hain, chahe Neel ke items ki lambai alag ho. Table har row pe wahi columns maangti hai.
4. `_id` document ko pehchanta hai. SQL ki primary key bhi row ko pehchanti hai. Primary key woh column hai jo ek row ko alag rakhta hai. Dono ka kaam pehchaan hai, storage ka shape alag hai.

**Edges:** Khali collection mein koi document nahi, table ki zero rows jaisa. Document se field gayab ho to row ka NULL jaisa hole ho sakta hai, lekin alag fields wale do documents ek collection mein reh sakte hain. Duplicate `_id` reject hota hai. Table extra column bina `ALTER` ke nahi rakh sakti.
:::

2. BSON JSON se kaise alag hai, aur amount ko string `"100"` kyun nahi rakhna chahiye?

:::answer
**Jawab:** BSON JSON ka binary roop hai, extra types ke saath. Amount ko string `"100"` nahi rakhna chahiye, kyunki `$sum` number jodta hai aur string ko chhod deta hai.

1. JSON text hai. Numbers bhi text mein likhe jaate hain. BSON (binary JSON) wahi structure binary mein rakhta hai aur int, date, aur object id jaise types jaanta hai.
2. String `"100"` aur number `100` alag types hain. Insaan dono ko sau padh leta hai. Aggregation nahi.
3. `$sum` numeric amount jodta hai. String amount us jod mein nahi jaata. Delhi ka `100` number hai, isliye city total mein aata hai. `"100"` hota to total chhoot jaata.
4. Amount ko number rakho. Paise ka exact type alag faisla hai, lekin string galat faisla hai.

**Edges:** Missing amount `$sum` mein kuch nahi jodta, zero tab jodta hai jab number `0` likha ho. Khali collection ka group koi city row nahi deta. String aur number ek hi field pe mix hon to total sirf numbers ka hota hai, error zaroori nahi. JSON file BSON se badi ho sakti hai, kyunki woh text hai.
:::

3. Asha ke items Dosa 80 aur Chai 20 embed hain. Total 100 kyun hai, aur yeh purani price receipt kyun hai, bug kyun nahi?

:::answer
**Jawab:** Total `100` hai, kyunki Dosa `80` aur Chai `20` order pe stored hain. Yeh purani price receipt hai, bug nahi, kyunki order ne us waqt ki price copy kar li. Menu baad mein badle to yeh document nahi badalta.

1. Asha ke items document ke andar embed hain. Embed ka matlab hai bachcha data parent document ke andar hai, alag collection mein sirf id nahi.
2. `80 + 20 = 100`. Program yahi total chhapta hai. Order ki `amount` field yahi receipt total hai.
3. Menu ki aaj ki Dosa `90` ho jaaye to bhi yeh order `80` dikhata hai. Bill usi din ki price yaad rakhti hai. Yeh bug tab hota jab screen aaj ka menu dikhana chahti aur purani copy dikha deti.
4. Shared phone ko har order mein copy mat karo. Jo cheez order ke saath hamesha padi rehti hai, jaise us bill ke items, use embed karo.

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

**Edges:** Khali items list ka total `0` hai, unknown nahi. Ek item `0` price ka total mein zero jodta hai. String price is Java model mein number nahi, jod chhoot jaati. Do orders ek hi menu price embed karein to ek order ki copy badalne se doosra order nahi badalta.
:::

4. `embed|phone-writes|1`, `reference|phone-writes|1`, aur `stale-copies|2` teenon ka apna matlab kya hai?

:::answer
**Jawab:** `embed|phone-writes|1` ek order ke andar phone hai, ek write usi order ko theek karti hai. `reference|phone-writes|1` phone user pe hai, ek write user ko theek karti hai. `stale-copies|2` do orders ne phone copy kiya, ek update doosri copy ko purana chhod deta hai.

1. Embed parent ke andar copy rakhta hai. Ek order ho to phone badalne ki ek write us document pe kaafi hai.
2. Reference ka matlab hai order sirf `userId` rakhe aur phone user document pe rahe. User ki ek write har order ko naya phone dilaati hai, kyunki woh padhte waqt user ko dekhte hain.
3. Do orders ne wahi phone embed kiya ho to do copies hain. Ek ko update karo, doosri purani reh jaati hai. `stale-copies|2` yahi do writes ka hisaab hai.
4. Teen lines ek hi scene ke teen tukde nahi. Teen alag situations hain. Program wahi teen lines chhapta hai.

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

**Edges:** Reference aise user ki taraf point kar sakta hai jo hai hi nahi. Order reh jaata hai, phone ki read khali aati hai. Teesra order bhi phone embed kare to writes `3` ho jaati hain. Khali collection pe koi phone write nahi. Bahut gehra embed 16 MB ki document limit ke kareeb le jaa sakta hai.
:::

5. `$set` status ko paid karta hai. Baaki fields kyun rehti hain? `updateOne` `_id` 9 par kya karta hai?

:::answer
**Jawab:** `$set` sirf status ko `paid` karta hai. User Asha, city Delhi, aur amount `100` rehte hain. `updateOne` `_id` `9` pe `0` documents badalta hai. Bina upsert ke naya order nahi banta.

1. `$set` diye gaye fields badalta hai. Poora document replace nahi karta. Replace ka command `replaceOne` hai, yeh nahi.
2. `_id` `1` pe status `open` se `paid` hota hai. Naam, sheher, aur amount usi document mein rehte hain. Program `Asha|Delhi|100|paid` chhapta hai.
3. `updateOne` ek match badalta hai. `_id` `9` kisi lesson document se nahi milta. Badli hui ginnti `0` hai.
4. Upsert nahi hai. Zero match pe insert nahi hota. Asha tabhi paid rehti hai jab match `_id` `1` ho.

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

**Edges:** `$set` missing field de to field add ho jaati hai, baaki phir bhi rehti hain. Do Delhi orders pe `updateOne` sirf ek ko badalta hai. `updateMany` har match badalta hai. Doosri baar `_id` `9` pe phir `0` hai, error nahi. Khali collection pe `_id` `1` bhi `0` badalta hai.
:::

6. `$gt: 50` Pune 40 ko kyun chhodta hai? Khali `$in` list kya deti hai? City `delhi` Delhi se match kyun nahi karti?

:::answer
**Jawab:** `$gt: 50` Pune `40` ko chhodta hai, kyunki `40` `50` se bada nahi. Khali `$in` list `0` match deti hai. City `delhi` Delhi se match nahi karti, kyunki compare case samet exact hai. Program `false` chhapta hai.

1. `$gt` greater than hai. Delhi ki amount `100` hai, `100 > 50` true hai, line `Delhi` hai. Pune `40` hai, `40 > 50` false hai, line `drop` hai. `50` khud bhi `$gt: 50` mein nahi aata.
2. `$in` value ko list mein dhoondhta hai. Khali list mein koi city nahi. Loop ek baar nahi chalta. Matches `0` hain. Yeh error nahi, khali result hai.
3. `delhi`.equals(`Delhi`) false hai. Chhota `d` aur bada `D` alag characters hain. Filter `{ city: "delhi" }` Asha ke document ko nahi pakadta.
4. Missing amount `$gt` ko satisfy nahi karti. Use zero mat samajhna.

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

**Edges:** Amount `50` `$gt: 50` se girti hai aur `$gte` use rakhta. Khali collection pe `$gt` bhi `0` documents deta hai. `$in` mein sirf `Mumbai` ho to bhi `0`, kyunki lesson cities Delhi aur Pune hain. Case same ho, `Delhi` aur `Delhi`, to match hota hai. NULL city string `delhi` ke barabar nahi.
:::

7. Bina index `userId` ki find kya padhti hai? Compound index `{ userId: 1, city: 1 }` sirf city par kyun kaam nahi karta?

:::answer
**Jawab:** Bina index, `userId` ki find har document padhti hai. Ise collection scan kehte hain. Compound index `{ userId: 1, city: 1 }` city-only query ko nahi kaam deta, kyunki leading field `userId` hai aur sirf city us prefix se shuru nahi hoti. Program `false` chhapta hai.

1. Index side structure hai jo field value se document tak le jaata hai. Bina index ke engine pehla document, phir agla, poori collection padhta hai.
2. `createIndex({ userId: 1, city: 1 })` pehle `userId`, phir `city` rakhta hai. `1` ascending hai. Leading field baaya field hai, yahan `userId`.
3. Query mein `userId` ho to yeh index kaam karta hai. `userId` aur `city` dono hon to bhi kaam karta hai.
4. Sirf `{ city: "Delhi" }` leading field nahi deta. Program check karta hai ki index ka pehla naam `city` hai ya nahi. Woh `userId` hai, isliye `false`, aur padhai scan rehti hai. City se shuru hone wala alag index chahiye.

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

**Edges:** Khali collection ki scan zero documents padhti hai. `{ city: "Delhi", userId: 1 }` phir bhi index use kar sakta hai, kyunki `userId` maujood hai. Filter ke likhne ka order leading field ki jagah nahi le sakta. Har insert index ko bhi likhta hai. Jo index koi query use na kare, woh sirf likhai ka kharcha hai. `$lookup` foreign key nahi banata. Foreign key woh rule hai jo parent row ke bina likhai rok de.
:::

## Assignment

`PhoneWrites.java` likho, ya kaagaz par trace karo. Teen lines isi order mein print karo: `embed|phone-writes|1`, `reference|phone-writes|1`, `stale-copies|2`. Public class ka naam file ke naam jaisa rakho. Comment mein likho ki pehli line ek order ke andar phone hai, doosri line user par ek write hai, aur teesri line do orders ki embedded copy hai. Agar aap sirf ek copy update karo to doosri stale reh jaati hai.

Phir do edge cases ek-ek line mein likho. `find` city Mumbai khali result deta hai, error nahi. Compound index `{ userId: 1, city: 1 }` par sirf city Delhi ki query leading field chhodti hai, isliye woh index prefix is query ka kaam nahi karta. SQL wala many-to-many report ab bhi SQL mein kyun rahega, yeh bhi ek line mein likho.

```text
embed|phone-writes|1
reference|phone-writes|1
stale-copies|2
```

## Q&A

:::qa
Document row se alag kaise hai, aur missing field null kyun nahi hai?
---
Document ek BSON object hai. Row SQL table ki ek record hai, fixed columns ke saath. Collection documents ka group hai. Table rows ka group hai. Ek collection mein agla document koi field chhod sakta hai. Field ka matlab us document par woh naam maujood hai.

Missing field null nahi hota. `{ city: "Delhi" }` sirf string Delhi pakadta hai. `{ city: null }` MongoDB mein null city aur missing city dono ko pakad sakta hai. Chhote `delhi` bade `Delhi` se match nahi karta. `_id` chhodoge to ObjectId banega, number 1 nahi.
:::

:::qa
Items embed kab karte hain, aur phone reference kab?
---
Jo data order ke saath hamesha padha jaaye, use embed karo. Dosa 80 aur Chai 20 us order ki receipt hain. Kal price badle, to purana order purani price dikhana chahiye. Woh stale price bug nahi hai.

Phone shared hai. `userId` reference hai, phone user par hai, ek write sab orders ke liye kaafi hai. Java `reference|phone-writes|1` yahi hai. Ek order ke andar phone ho to `embed|phone-writes|1`: woh ek write sirf us order ko theek karta hai. Do orders ne phone embed kiya ho to `stale-copies|2`: do writes chahiye, warna ek copy purani reh jaati hai.
:::

:::qa
$set aur updateOne khali match par kya karte hain?
---
`$set` sirf naam wale fields badalta hai. Status paid ho jaata hai. User, city, amount, aur items reh jaate hain. Poori replace `replaceOne` hai. `updateOne` pehla match badalta hai. Do Delhi orders hon to bhi ek hi badlega. `deleteOne` bhi ek hataata hai. `deleteMany` sab hataata hai.

`_id` 9 par `updateOne` zero documents badalta hai. Bina upsert naya document nahi banta. Doosri `insertOne` usi `_id` 1 par duplicate key error deti hai, pehla document rehta hai. Khali `find` error nahi hai.
:::

:::qa
$lookup hone ke baad bhi Mongo join engine kyun nahi hai?
---
`$lookup` doosri collection se matching documents laata hai. Foreign key nahi lagta. Galat `userId` store ho sakta hai. Jab doosri side missing ho, order reh jaata hai aur joined field khali array hota hai. Order drop nahi hota.

Many-to-many report, jahan order aur coupon dono disha mein kai saath judte hain, SQL mein seedha rehti hai. Strict constraints, jaise missing parent ko reject karna, SQL ka kaam hai. Unique index aur duplicate `_id` MongoDB kar sakta hai. Poora foreign key jaal nahi.
:::

:::qa
Compound index par leading field rule kya hai?
---
Bina index ke `userId` ki find collection scan hai: har document padha jaata hai. `createIndex({ userId: 1 })` us field par index banata hai. `1` ascending hai. Compound index `{ userId: 1, city: 1 }` mein leading field `userId` hai.

Yeh SQL ke leftmost prefix jaisa idea hai. `userId` wali query, aur `userId` plus `city` wali query, is index se madad le sakti hai. Sirf `city` nahi le sakti. Filter mein city pehle likhna leading field ko nahi badalta. Index har write par update hota hai, isliye bekaar index find ki keemat write par deta hai.
:::

:::qa
Fresher SQL kab chune, aur document kab?
---
Ek screen jo ek order aur uske items padhti hai, document ke liye sahi hai. Embed wahan karo. Shared user ko `userId` se reference karo, taaki phone ek write rahe. Gehra embed 16 MB limit tak ja sakta hai aur copies purani karta hai.

SQL chuno jab report many-to-many ho aur database ko galat write rokna ho. `$lookup` is gap ko band nahi karta. Aggregation `$match`, `$group`, `$sort` city ka sum nikal sakti hai, jaise Delhi 100 aur Pune 40, lekin woh relational constraints nahi ban jaati.
:::

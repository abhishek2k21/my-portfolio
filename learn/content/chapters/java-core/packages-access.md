---
title: Packages & Access Modifiers
slug: packages-access
section: java-core
description: Packages, imports, built-in API packages, aur access modifiers.
tags: [packages, import, access]
---

## Introduction

Package ek folder ka naam hai jo class ko uske parivar mein rakhta hai. Abhishek, jab project mein do classes ka naam `Order` ho, to compiler ko bhi aur aapko bhi pata hona chahiye kaun sa order payments ka hai aur kaun sa shop ka. `shop.orders.OrderId` aur `shop.payments` alag jagah hain. Naam same ho to bhi package unhe alag rakhta hai.

Is chapter mein chaar hisse hain. Pehle package kyun hai aur `package` line folder se kaise judti hai. Phir Java ke built-in packages: `java.lang`, `java.util`, aur `java.io`. Phir apna package kaise naam do aur `import` kab likho. Ant mein access modifiers: `private`, default, `protected`, aur `public`.

Backend project bina package ke ek hi lambi list ban jaata hai. UPI ka charge class, Card ka fee class, aur order id class ek hi default package mein hon to private aur public ka faisla dhundhla ho jaata hai. Package boundary batati hai ki kaun sa type bahar ke code ke liye hai aur kaun sa andar ka raaz hai. Access modifier us boundary ki taala hai.

Neeche ke programs poori files hain. `OrderId` ki `package` line hataani nahi hai. Woh line hi is lesson ka pehla rule hai. Compile ka `-d` flag sirf yahan samjhaaya jayega, kisi program ke code ke andar nahi.

## 1. Packages in Java

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: orders ko com.flipkart.orders jaisa package folder deta hai.
en: IRCTC gives orders a package folder such as com.flipkart.orders. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Package is a folder
subtitle: Jaise IRCTC orders ko com.flipkart.orders mein rakhe
nodes: com.flipkart | orders | OrderId
captions: company root | package | class file
pill: ok | named
step: 2. package line folder hai | com.flipkart.orders ka matlab orders folder hai | focus: 1
step: 2. Class file us folder mein | OrderId.java wahi pe rehti hai | focus: 1
step: 1. com.flipkart | "Package is a folder" mein com.flipkart pehla stop hai, orders se pehle. Neeche likha "company root" batata hai ki is stop pe kya dekhna hai: com.flipkart ka matlab yahan company root hai. | focus: 0
step: 3. OrderId | "Package is a folder" mein OrderId aakhri stop hai, orders ke baad. Neeche likha "class file" batata hai ki is stop pe kya dekhna hai: OrderId ka matlab yahan class file hai. | focus: 2
:::

### 1.1 Why packages

:::steps
title: Why packages
subtitle: Jaise Why packages ko chhote example se trace karo
nodes: AccessDemo | List | java.util.List | shop.orders
captions: shuru | check | result | edge
pill: ok | trace
step: 1. AccessDemo | Bina package ke saari classes ek hi unnamed default package mein padti hain. | focus: 0
step: 2. List | Chhoti file, jaise AccessDemo, seekhne ke liye wahan reh sakti hai. | focus: 1
step: 3. java.util.List | Asli shop ke code mein yeh jaldi toot jaata hai. | focus: 2
step: 4. shop.orders | Do libraries dono naam ki class laa sakti hain. | focus: 3
:::

Bina package ke saari classes ek hi unnamed default package mein padti hain. Chhoti file, jaise `AccessDemo`, seekhne ke liye wahan reh sakti hai. Asli shop ke code mein yeh jaldi toot jaata hai. Do libraries dono `List` naam ki class laa sakti hain. Package unke poore naam alag kar deta hai. `java.util.List` aur kisi aur parivar ka `List` ek saath reh sakte hain.

Package access ka boundary bhi hai. Jis member pe koi modifier nahi, woh sirf apne package tak dikhta hai. Doosre package ki class use nahi dekh sakti. Isse aap andar ke helpers ko public kiye bina rakh sakte ho. Bahar sirf woh class dikhegi jo doosri teams ko chahiye, jaise order id banane wali public class.

Naam padhne se kaam bhi dikhta hai. `shop.orders` orders ka code hai. `shop.payments` UPI aur Card ka code hai. Naya banda repo kholta hai aur folder se andaaza laga leta hai. Sau classes ek folder mein hon to search hi kaam ban jaata hai. Package woh pehli sorting hai, framework se pehle.

Default package ki ek limit yaad rakhni hai. Named package ki class default package ki class ko import nahi kar sakti. Isliye `Secret` ko hamesha bina package ke mat chhodna jab use `shop.orders` se bulana ho. Seekhne ki chhoti file default package mein theek hai. Jo class kal ko doosri file use karegi, uska package naam aaj hi rakh do.

### 1.2 package and folder

`package` file ki pehli statement hoti hai. Comments usse upar ho sakte hain. `package shop.orders;` ka matlab hai: is file ka class `shop.orders` parivar ka hai. Folder bhi wahi raasta hone chahiye: `shop` ke andar `orders`, uske andar file. Class ka naam file ke naam se match karta hai. Public class `OrderId` file `OrderId.java` mein rahegi.

```java OrderId.java run
package shop.orders;

public class OrderId {
    public static void main(String[] args) {
        // package name is the folder, class name is the file
        String id = "ORD-17";
        System.out.println(id);
        System.out.println(id.startsWith("ORD"));
    }
}
```

**Expected output**

```output
ORD-17
true
```

`id` ek local variable hai. Uspe access modifier nahi lagta. `"ORD-17"` print hota hai, phir `startsWith("ORD")` true deta hai, kyunki text usi prefix se shuru hota hai. `startsWith` case-sensitive hai. `"ord"` hota to false aata. `String` yahan bina import ke milta hai, kyunki woh `java.lang` mein hai. Woh agle section ka topic hai.

Class file ko package ke folder mein hona chahiye, tabhi `java` command use dhoondhti hai. `javac -d . OrderId.java` compiler se kehta hai: `.class` ko is directory ke neeche package wale folder mein likho. Dot ka matlab current directory hai. Command ke baad `shop/orders/OrderId.class` ban jaati hai. Chalane ka command `java shop.orders.OrderId` hai. Sirf `java OrderId` tab kaam nahi karega, kyunki poora naam package ke saath hai.

`-d` na do to compiler `OrderId.class` ko current folder mein likh deta hai. Package line phir bhi `shop.orders` kehti hai. JVM `shop/orders/OrderId.class` dhoondhti hai aur use nahi milta. Error class missing jaisa dikhega, chahe `.class` file aapke saamne padi ho. Woh galat jagah padi hoti hai. `-d` woh jagah banaata hai. Source file ko bhi `shop/orders/` mein rakhna acchi aadat hai, taaki aadmi aur compiler ek hi nakshe pe hon.

Package ka naam chhote letters mein rakho. Words ke beech dot. `shop.orders` theek hai. `Shop.Orders` chala to bhi padhne mein class ke naam se ulajhta hai, kyunki class PascalCase hoti hai. Ek company ka lamba naam `com.shop.orders` hota hai. Is course ka chhota naam `shop.orders` kaafi hai.

## 2. API built-in packages

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: string ko java.lang se leta hai aur list ko java.util se.
en: Uber takes String from java.lang and a list from java.util. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Built-in packages
subtitle: Jaise Uber String bina import ke java.lang se le
nodes: java.lang | java.util | java.io
captions: automatic | needs import | streams
pill: ok | found
step: 1. String apne aap milta hai | java.lang har file mein maan liya jaata hai | focus: 0
step: 2. ArrayList import maange | java.util chup chap nahi aata | focus: 1
step: 3. java.io | "Built-in packages" mein java.io aakhri stop hai, java.util ke baad. Neeche likha "streams" batata hai ki is stop pe kya dekhna hai: java.io ka matlab yahan streams hai. | focus: 2
:::

### 2.1 java.lang

:::steps
title: java.lang
subtitle: Jaise java.lang ko chhote example se trace karo
nodes: java.lang | String | System | Integer
captions: shuru | check | result | edge
pill: ok | trace
step: 1. java.lang | Java ki buniyaadi library hai. | focus: 0
step: 2. String | String, System, Integer, Math, Object, aur exceptions ka bada hissa yahin rehta hai. | focus: 1
step: 3. System | Compiler is package ko aapke har file mein khud import maan leta hai. | focus: 2
step: 4. Integer | bhi isi package se aata hai. | focus: 3
:::

`java.lang` Java ki buniyaadi library hai. `String`, `System`, `Integer`, `Math`, `Object`, aur exceptions ka bada hissa yahin rehta hai. Compiler is package ko aapke har file mein khud import maan leta hai. Isliye `OrderId` mein `import java.lang.String` nahi likha. `System.out.println` bhi isi package se aata hai.

`java.lang` ko explicitly import karna galat nahi, sirf bekaar hai. Padhne wala sochega ki `String` koi khaas local type hai. Use chhod do. Jab koi error kehe ki `String` nahi mila, to masla import ka nahi hota. Masla JDK ka hota hai, ya file ka extension, ya aapne `string` chhote s se likh diya. Java case-sensitive hai. `java.lang.String` ka `S` bada hai.

Is package mein kuch classes aisi hain jinhe aap roz bina soche use karte ho. `Object` har class ka parent hai. `Exception` aur `RuntimeException` agle chapters mein aayenge. `Integer` wrapper hai. Inka ghar `java.lang` hai, isliye inke liye `import` line nahi dikhegi. Jab ghar koi aur package ho, line dikhegi.

`java.lang` ke andar subpackages bhi hain, jaise reflection wala package. Star import `java.lang.*` un subpackages ko nahi kholta. Automatic import bhi sirf `java.lang` ki seedhi classes tak hai. Subpackage ko aap tab likhoge jab uska kaam lo. Abhi ke programs ko uski zaroorat nahi.

### 2.2 java.util and java.io

`java.util` kaam ke collections aur helpers ka package hai. `List`, `ArrayList`, `Set`, `Map`, `Objects`, aur date ke purane types yahin se aate hain. Yeh automatic nahi hai. File ke upar `import java.util.ArrayList;` likhna padta hai, warna compiler `ArrayList` ko nahi pehchanta. Collections wale chapter mein wahi import dikhega.

`java.io` streams aur files ka purana package hai. `InputStream`, `Reader`, `IOException` yahin rehte hain. Backend mein file ya network ka byte stream aksar in types tak pahunchta hai, chahe upar koi library ho. Naya code aksar `java.nio.file` use karta hai, jisme `Path` aur `Files` hain. Dono ko jaan lo. `java.io` byte aur character streams ka naam hai. `java.nio.file` file system ka seedha naam hai. Is chapter ka program unhe chalaata nahi, kyunki yahan topic package ka pata lagana hai.

`java.util` aur `java.io` ko `java.lang` ki tarah chup chap mat maan lena. Bhool gaye to error "cannot find symbol" aati hai. Symbol woh naam hai jo compiler ke saamne nahi hai. Import us naam ko uske package se saamne laata hai. Package ka folder disk pe JDK ke andar hota hai. Aapko woh source har baar nahi likhna.

Ek aur built-in parivar `java.time` hai, dates ke liye. Use `java.util.Date` se alag rakhna. Naya backend code `java.time` pe rehta hai. Purana code `java.util` ki date pe atka ho sakta hai. Package ka naam dekh ke pata chalta hai kaun si peedhi hai. Yahi wajah hai ki poora naam padhna seekho, sirf class ka chhota naam nahi.

## 3. Organizing your packages

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: orders aur payments ko alag package naam deta hai.
en: Google Maps gives orders and payments two different package names. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Separate packages
subtitle: Jaise Google Maps orders aur payments ko alag package de
nodes: shop.orders | import | shop.payments
captions: order types | short name | payment types
pill: ok | linked
step: 1. Kaam se naam rakho | Order id aur fee alag folders mein hain | focus: 0
step: 2. Doosre package ko import | Same package bina import dikhta hai | focus: 1
step: 3. shop.payments | "Separate packages" mein shop.payments aakhri stop hai, import ke baad. Neeche likha "payment types" batata hai ki is stop pe kya dekhna hai: shop.payments ka matlab yahan payment types hai. | focus: 2
:::

### 3.1 A name like shop.orders

:::steps
title: A name like shop.orders
subtitle: Jaise A name like shop.orders ko chhote example se trace karo
nodes: shop.orders | shop.payments | Payment | Upi
captions: shuru | check | result | edge
pill: ok | trace
step: 1. shop.orders | Apna package ka naam kaam se rakho, company ke slogan se nahi. | focus: 0
step: 2. shop.payments | orders ka code hai: id, status, list of items. | focus: 1
step: 3. Payment | UPI aur Card ka code hai: charge, fee, receipt. | focus: 2
step: 4. Upi | ko payments ke private fee formula ki zaroorat nahi honi chahiye. | focus: 3
:::

Apna package ka naam kaam se rakho, company ke slogan se nahi. `shop.orders` orders ka code hai: id, status, list of items. `shop.payments` UPI aur Card ka code hai: charge, fee, receipt. `shop.orders` ko payments ke private fee formula ki zaroorat nahi honi chahiye. Use `Payment` jaisa public type chahiye. Andar ka `Upi` class usi payments package mein reh sakta hai.

Naam stable rakho. Package badalne se har import badalta hai aur git ka diff shor karta hai. Pehle kaam ke hisaab se ek chhota tree banao. `shop` root. Uske neeche `orders` aur `payments`. Aur gehra tree tab banao jab ek folder mein itni classes ho jaayein ki scroll thakne lage. Pehle din hi `shop.orders.internal.helper.util` mat likho. Woh naam chhupane ke liye hota hai, samajhne ke liye nahi.

Class ka naam package ke andar unique hona chahiye. `shop.orders.OrderId` ek hai. Doosri `OrderId` rakhni ho to doosra package do. File ka folder package se match kare. `src/shop/orders/OrderId.java` ek aam layout hai. `src` source ka root hai. `javac -d out` us root se class files ko `out/shop/orders/` mein likhta hai. `out` ko run karte waqt classpath pe rakhte ho. Chhote example mein `-d .` current folder ko hi output root bana deta hai.

Package line aur folder mein farak ho to compiler error dega jab source layout strict ho, aur runtime error tab dega jab class file galat jagah ho. Dono ko ek rakho. Comment se package nahi badalta. Sirf `package` line badalti hai, aur uske saath folder bhi.

### 3.2 import

`import` ek chhota naam laata hai. `import java.util.ArrayList;` ke baad aap file mein `ArrayList` likh sakte ho. Bina import ke aap har jagah `java.util.ArrayList` likhoge. Woh chalta hai, aur kabhi kabhi do `List` naam ke beech farak dikhane ke liye poora naam behtar hota hai. Roz ke code mein import saaf rehta hai.

`import java.util.*;` us package ki saari types laata hai, subpackages nahi. `java.util.concurrent` alag package hai. Uski class ke liye alag import chahiye. Star import se naam ki takkar ho sakti hai jab do packages mein same class naam ho. Shuru mein ek ek class import karo, taaki file ke upar dikhe ki yeh file kis pe depend karti hai.

Same package ki classes ko import ki zaroorat nahi. `shop.orders` ki do files ek dusre ko seedha naam se dekh sakti hain, jab access allow kare. `java.lang` ki tarah yeh bhi automatic hai, par sirf usi package tak. `shop.payments.Upi` ko `shop.orders` se tab dikhega jab `Upi` public ho aur aap import likho.

Static import alag hai: `import static java.lang.Math.max;`. Usse `max` seedha chalta hai. Shuru mein use kam rakho. Padhne wale ko method ka ghar dikhna chahiye. `Math.max` zyada saaf hai. Is chapter ke programs ko static import ki zaroorat nahi.

Import runtime pe code copy nahi karta. Woh sirf compiler ke liye naam hai. Unused import program ko bada nahi banata, par woh jhoot bolta hai ki yeh file us type ko use karti hai. Jo import use nahi ho, use hata do.

## 4. Access modifiers

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: order id ko public rakhta hai aur fee field ko private.
en: Zomato keeps an order id public and a fee field private. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Four doors
subtitle: Jaise Zomato private fee ko package ke bahar roke
nodes: private | default | protected | public
captions: class | package | subclass | everywhere
pill: ok | guarded
step: 1. private sirf class mein | secret.code bahar nahi dikhta | focus: 0
step: 4. public contract bahar | OrderId doosre package tak ja sakti hai | focus: 3
step: 2. default | "Four doors" mein default private aur protected ke beech hai. Neeche likha "package" batata hai ki is stop pe kya dekhna hai: default ka matlab yahan package hai. | focus: 1
step: 3. protected | "Four doors" mein protected default aur public ke beech hai. Neeche likha "subclass" batata hai ki is stop pe kya dekhna hai: protected ka matlab yahan subclass hai. | focus: 2
:::

### 4.1 private

:::steps
title: private
subtitle: Jaise private ko chhote example se trace karo
nodes: private | Secret.code | main | open
captions: shuru | check | result | edge
pill: ok | trace
step: 1. private | sabse chhota darwaza hai. | focus: 0
step: 2. Secret.code | Member sirf usi class ke andar dikhta hai. | focus: 1
step: 3. main | Doosri class same package mein ho tab bhi field nahi dikhti. | focus: 2
step: 4. open | usi class ke andar hai, isliye code ko padh sakta hai aur use return kar sakta hai. | focus: 3
:::

`private` sabse chhota darwaza hai. Member sirf usi class ke andar dikhta hai. Doosri class same package mein ho tab bhi `private` field nahi dikhti. `Secret.code` isi liye `main` se chhupa hai. `open` usi class ke andar hai, isliye `open` code ko padh sakta hai aur use return kar sakta hai.

```java AccessDemo.java run
class Secret {
    private int code = 7;

    int open() {
        return code;
    }
}

public class AccessDemo {
    public static void main(String[] args) {
        // code is private; outsiders use open()
        Secret secret = new Secret();
        System.out.println(secret.open());
    }
}
```

**Expected output**

```output
7
```

`new Secret()` allowed hai kyunki `Secret` aur `AccessDemo` same file mein hain, yani same default package mein, aur `Secret` ka class khud public nahi hai par package ke andar dikhta hai. `secret.open()` 7 deta hai. `secret.code` likhoge to compiler rokega. Comment yahi keh raha hai: code private hai, bahar wale `open()` use karte hain.

`open` pe koi modifier nahi. Woh default access hai, agle subsection ka naam. Same package ki `AccessDemo` use call kar sakti hai. Agar `AccessDemo` kisi aur package mein hoti, to bina modifier wala `open` bhi gayab ho jaata. Private usse bhi sakht hai: same package bhi kaafi nahi.

Local variable `code` jaisa access modifier nahi leta. Modifier fields, methods, aur constructors pe lagta hai. Class khud top level pe `private` nahi ho sakti. `Secret` bina modifier ke hai, isliye woh package-private class hai. File ka public class `AccessDemo` hai, isliye file ka naam `AccessDemo.java` hai. Ek file mein ek hi public class. Yeh rule package ke andar bhi wahi hai.

Private ko encapsulation ka taala samjho, jo pichhle chapter ka `pin` tha. Yahan wahi taala `code` pe hai. Package badalne se private khulta nahi. Private package se chhota hai.

### 4.2 default protected public

:::steps
title: default protected public
subtitle: Jaise default protected public ko chhote example se trace karo
nodes: shop.orders | protected | Gift | Box
captions: shuru | check | result | edge
pill: ok | trace
step: 1. shop.orders | Modifier na likho to default access hota hai. | focus: 0
step: 2. protected | Ise package-private bhi kehte hain. | focus: 1
step: 3. Gift | Same package ki class dekh sakti hai. | focus: 2
step: 4. Box | Doosre package ki class nahi dekh sakti, chahe woh subclass ho. | focus: 3
:::

Modifier na likho to default access hota hai. Ise package-private bhi kehte hain. Same package ki class dekh sakti hai. Doosre package ki class nahi dekh sakti, chahe woh subclass ho. Helper method jo sirf `shop.orders` ke andar chahiye, use bina keyword ke chhod sakte ho. Bahar ki team use call nahi kar payegi.

`protected` default se ek rasta aur kholta hai. Same package to dekh hi sakta hai. Doosre package ki subclass bhi inherited member ko dekh sakti hai. `Gift` `Box` ka beta hai aur `size` protected hai. `read` usi beta class ke andar `size` return karta hai.

```java GiftDemo.java run
class Box {
    protected int size = 4;
}

class Gift extends Box {
    int read() {
        return size;
    }
}

public class GiftDemo {
    public static void main(String[] args) {
        // the child reads the protected field
        Gift gift = new Gift();
        System.out.println(gift.read());
    }
}
```

**Expected output**

```output
4
```

`Gift` ke paas apna `size` field likha nahi hai. Woh `Box` se aata hai. `read` use 4 return karta hai. `main` `gift.read()` print karta hai. Yeh file ek hi default package mein hai, isliye subclass wala rasta saaf dikhta hai. Protected ki extra taakat tab dikhti hai jab `Gift` doosre package mein ho aur `Box` is package mein. Tab default `size` subclass ko nahi milta. Protected milta hai. Unrelated class doosre package mein `size` nahi padh sakti, protected hone ke baad bhi.

`public` sabse khula hai. Doosra package, subclass, aur bahar ka koi bhi code use dekh sakta hai, jab class khud bhi un tak pahunchti ho. `OrderId` public hai kyunki `java` command use launch karti hai. Public class ka naam file se match hota hai. Public method wohi rakho jo doosre package ka contract ho, jaise `charge`. Andar ka helper public mat karo sirf isliye ki compile ruk gaya. Pehle socho ki doosra package use sach mein maangta hai ya nahi.

| Modifier | Same class | Same package | Subclass, doosra package | Har jagah |
| --- | --- | --- | --- | --- |
| private | haan | nahi | nahi | nahi |
| default | haan | haan | nahi | nahi |
| protected | haan | haan | haan | nahi |
| public | haan | haan | haan | haan |

Protected ka subclass wala haan inherited access ke baare mein hai. `Gift` apna `size` padhta hai. Doosre package mein kisi aur object ke protected field ko uski marzi se chhedna alag, aur zyada sakht, rule hai. Is chapter ke program ko itna kaafi hai: beta class `read` ke zariye size nikal sakti hai, aur bahar ka code seedha field na chhede to design saaf rehta hai.

Chunte waqt is order mein socho. Field almost hamesha private. Package ke andar ka helper default. Jo beta class doosre package se extend karegi, uske liye protected, aur woh bhi kam. Jo doosri team ya doosra package call karega, woh public. UPI aur Card ka public method `charge` ho sakta hai. Unka fee constant agar bahar nahi badalna, to field private hi rahe.

> Yaad rakho: package ka naam folder hai, class ka naam file hai. private class tak, default package tak, protected package aur subclass tak, public har us jagah tak jahan class khud dikhti ho.

## Summary

- **1. Packages in Java.** Bina package ke saari classes ek hi unnamed default package mein padti hain.
- **2. API built-in packages.** `java.lang` Java ki buniyaadi library hai.
- **3. Organizing your packages.** Apna package ka naam kaam se rakho, company ke slogan se nahi.
- **4. Access modifiers.** Member sirf usi class ke andar dikhta hai.
- package ka naam folder hai, class ka naam file hai. private class tak, default package tak, protected package aur subclass tak, public har us jagah tak jahan class khud dikhti ho.
## Practice Questions

1. `package shop.orders;` ke baad class file kis folder mein honi chahiye, aur `java` command pe poora naam kya likhoge?

:::answer
**Jawab:** Class file `shop/orders/` folder mein honi chahiye, aur `java` command pe poora naam `java shop.orders.OrderId` likhna hai.

`package shop.orders;` class ka parivar batati hai. Har dot ek folder ki deewar hai. Dry run seedha isi naam pe hai.

1. Pehla hissa `shop` hai, matlab pehla folder `shop`.
2. Doosra hissa `orders` hai, matlab `shop` ke andar `orders`.
3. Public class `OrderId` hai, isliye source file `OrderId.java` hai aur compiler ki class file `shop/orders/OrderId.class` hai.
4. `java` launcher ko chhota naam nahi chahiye. Woh `shop.orders.OrderId` dhoondhta hai: package, dot, class. `java OrderId` is parivar ko chhod deta hai.
5. Neeche wala program khud `shop.orders` mein hai. `getName()` wahi poora naam lautata hai jo launcher use karta hai.

```java PackageFolderAnswer.java run
package shop.orders;

public class PackageFolderAnswer {
    public static void main(String[] args) {
        // the class file follows the package folders
        System.out.println("shop/orders");
        System.out.println("java shop.orders.OrderId");
        System.out.println(PackageFolderAnswer.class.getName());
    }
}
```

**Expected output**

```output
shop/orders
java shop.orders.OrderId
shop.orders.PackageFolderAnswer
```

**Edges:** Package line hata do to class unnamed default package mein chali jaati hai. Tab `shop/orders` folder banta hi nahi, aur command sirf `java ClassName` rehti hai. Ek hi class ho tab bhi package line apna folder maangti hai. Khali naam, jaise sirf `shop` bina doosre hisse ke, `shop.orders` wala rasta nahi banata.
:::

2. `javac -d . OrderId.java` `-d` ke bina wali compile se alag kya karta hai?

:::answer
**Jawab:** `javac -d . OrderId.java` `.class` ko current directory ke neeche package wale folder mein likhta hai: `shop/orders/OrderId.class`. `-d` na ho to compiler `OrderId.class` ko seedha current folder mein chhod deta hai, jabki package line JVM se `shop/orders/` ke andar ki file maangti hai.

`-d` compiler ka output root hai. Dot ka matlab woh folder hai jahan command chali. Dry run `OrderId` pe hai.

1. Source ki pehli statement `package shop.orders;` hai.
2. `-d .` root ko current directory banata hai.
3. Compiler us root ke andar `shop` banata hai, uske andar `orders`, uske andar `OrderId.class`.
4. Chalane ki command `java shop.orders.OrderId` usi path ko dhoondhti hai. Extension `.class` command pe nahi likhte.
5. Bina `-d` ke class file root pe seedhi padti hai. JVM phir bhi `shop/orders/OrderId.class` dekhti hai, file saamne hone ke baad bhi use nahi milti.

Program package ka naam aur woh path print karta hai jo `-d .` banata hai.

```java JavacOutputRootAnswer.java run
package shop.orders;

public class JavacOutputRootAnswer {
    public static void main(String[] args) {
        // -d . writes the class file under the package folders
        System.out.println("shop/orders/OrderId.class");
        System.out.println(JavacOutputRootAnswer.class.getPackageName());
    }
}
```

**Expected output**

```output
shop/orders/OrderId.class
shop.orders
```

**Edges:** `-d out` likhoge to file `out/shop/orders/OrderId.class` banegi, aur classpath pe `out` chahiye. Default package ki akeli class pe `-d .` koi extra folder nahi banata. Package line galat folder se alag ho to class file galat jagah padti hai aur launch miss ho jata hai.
:::

3. `OrderId` `String` use karta hai, phir bhi `import` kyun nahi hai? `ArrayList` pe import kyun hoga?

:::answer
**Jawab:** `OrderId` `String` bina import ke use karta hai kyunki `String` `java.lang` mein rehti hai, aur compiler har file mein `java.lang` maan leta hai. `ArrayList` `java.util` mein hai. Woh package automatic nahi hai, isliye `import java.util.ArrayList;` chahiye, warna poora naam `java.util.ArrayList` likhna padega.

`OrderId` ke numbers pe dry run:

1. `String id = "ORD-17"` text banata hai. `String` class hai, `string` chhote s se alag naam hai.
2. Pehli print seedha woh text hai: `ORD-17`.
3. `startsWith("ORD")` shuru ke teen characters `O`, `R`, `D` se milata hai. Teeno mile, isliye `true`.
4. Wahi text `"ord"` se milao to `false` aata, kyunki yeh check case-sensitive hai.
5. `ArrayList` bina import ke "cannot find symbol" deta hai. Symbol woh naam hai jo compiler ke saamne nahi hai. Import us naam ko `java.util` se saamne lata hai.

Program ek id list mein daalta hai. Size `1` isliye hai kyunki ek hi `add` hua.

```java LangImportAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class LangImportAnswer {
    public static void main(String[] args) {
        // String is in java.lang; ArrayList needs its own import
        String id = "ORD-17";
        List<String> ids = new ArrayList<>();
        ids.add(id);
        System.out.println(id);
        System.out.println(id.startsWith("ORD"));
        System.out.println(ids.size());
    }
}
```

**Expected output**

```output
ORD-17
true
1
```

**Edges:** Khali string `""` pe `startsWith("ORD")` false hai. Ek character `"O"` bhi false hai, kyunki baaki do characters hain hi nahi. `java.lang` ka subpackage, jaise reflection wala, automatic import mein nahi aata. `import java.lang.String` likhna galat nahi, sirf bekaar hai.
:::

4. `import java.util.*` `java.util.concurrent` ki class kyun nahi laata?

:::answer
**Jawab:** `import java.util.*` sirf `java.util` ki seedhi types laata hai. `java.util.concurrent` alag package hai. Star uske andar nahi ghusta. `ConcurrentHashMap` ke liye alag import chahiye, ya har jagah poora naam.

1. `*` ka matlab usi ek package ki classes aur interfaces hai.
2. `concurrent` dot ke baad naya package naam hai, `java.util` ki class nahi.
3. `List` aur `ArrayList` star se mil jaati hain. Program pehli line `list` print karta hai.
4. `ConcurrentHashMap` star se nahi milti. Is file ne poora naam likha, `put("pool", 1)` kiya, aur doosri line `1` hai.
5. Do packages mein same chhota naam ho to star takraar chhupa sakta hai. Tab ek type ko poora naam dena saaf rehta hai.

Subpackage ka rule yahi hai: folder ke andar ka folder apne aap import nahi hota.

```java StarImportLimitAnswer.java run
import java.util.*;

public class StarImportLimitAnswer {
    public static void main(String[] args) {
        // java.util.* does not open the concurrent subpackage
        List<String> row = new ArrayList<>();
        row.add("list");
        java.util.concurrent.ConcurrentHashMap<String, Integer> jobs =
                new java.util.concurrent.ConcurrentHashMap<>();
        jobs.put("pool", 1);
        System.out.println(row.get(0));
        System.out.println(jobs.get("pool"));
    }
}
```

**Expected output**

```output
list
1
```

**Edges:** `import java.util.ArrayList;` bhi `concurrent` ko nahi laata. Khali list pe `get(0)` girta hai, is program ne ek item daala hai. `java.util.concurrent.atomic` aur bhi andar ka package hai. `java.util.*` use bhi nahi kholta. Ek hi class chahiye ho to star ki jagah usi class ka import likho.
:::

5. `AccessDemo` `secret.code` kyun nahi padh sakta, aur `secret.open()` 7 kyun de sakta hai?

:::answer
**Jawab:** `AccessDemo` `secret.code` nahi padh sakta kyunki `code` private hai. Private ka matlab sirf usi class ka andar hai. Same package ki doosri class bhi kaafi nahi. `secret.open()` 7 isliye deta hai kyunki `open` `Secret` ke andar likha hai aur wahi se `code` padhta hai.

Chapter wale object pe dry run. Field ki shuruaat 7 hai.

1. `new Secret()` object banata hai. `code` ke andar 7 pada hai.
2. `AccessDemo.main` doosri class hai. `secret.code` likhte hi compiler rokta hai.
3. `open` ka body `return code;` hai. Yeh call `Secret` ke method ke andar chalti hai, isliye private field dikhti hai.
4. Return value 7 hai. `main` wahi print karta hai.
5. `open` pe koi modifier nahi. Yeh default access hai: same package ki class call kar sakti hai. Private usse chhota darwaza hai.

Program wahi 7 `Vault.open` se nikalta hai. Class ka naam alag hai taaki file akeli compile ho. Rule wahi hai.

```java PrivateFieldAnswer.java run
class Vault {
    private int code = 7;

    int open() {
        return code;
    }
}

public class PrivateFieldAnswer {
    public static void main(String[] args) {
        // the private field stays inside Vault; open reads it
        Vault secret = new Vault();
        System.out.println(secret.open());
    }
}
```

**Expected output**

```output
7
```

**Edges:** Doosre package se default wala `open` bhi gayab ho jata hai. Private to same package mein bhi nahi khulta. Local variable pe `private` lagta hi nahi. Modifier field, method, aur constructor pe lagta hai. Ek hi object ho aur `code` 7 ho, tab bhi bahar se dot se padhna band hai.
:::

6. Default access aur `protected` mein farak kya hai jab subclass doosre package mein ho?

:::answer
**Jawab:** Default access same package tak hai. Subclass doosre package mein ho to default member use nahi milta. `protected` same package ko milta hai, aur doosre package ki subclass ko inherited member ke taur pe bhi milta hai.

`Gift` aur `Box` pe dry run. `size` ki shuruaat 4 hai.

1. `Box` ke paas `protected int size = 4` hai.
2. `Gift extends Box`. `Gift` ne apna `size` field nahi likha. Woh `Box` se aata hai.
3. `read()` `return size;` karta hai. Call beta class ke andar hai, isliye inherited field 4 return hoti hai.
4. `main` `gift.read()` print karta hai. Pehli line 4 hai.
5. Same package ki unrelated class bhi protected field padh sakti hai. Program ki doosri line wahi 4 hai, `Neighbor` se.
6. Ab `Gift` ko doosre package mein socho. `protected size` `read()` ke zariye milta rahega. `size` agar default hota to us doosre package ki subclass use nahi chhu paati.

Protected ka extra rasta tab khulta hai jab subclass package boundary cross kare.

```java ProtectedReadAnswer.java run
class Parcel {
    protected int size = 4;
}

class Wrap extends Parcel {
    int read() {
        return size;
    }
}

class Neighbor {
    int peek(Parcel parcel) {
        return parcel.size;
    }
}

public class ProtectedReadAnswer {
    public static void main(String[] args) {
        // a child reads the inherited field; a same-package neighbor can too
        Wrap wrap = new Wrap();
        System.out.println(wrap.read());
        System.out.println(new Neighbor().peek(wrap));
    }
}
```

**Expected output**

```output
4
4
```

**Edges:** Doosre package ki unrelated class `size` nahi padh sakti, protected hone ke baad bhi. Woh rasta sirf subclass ke inherited use ke liye hai. Field ki shuruaat 4 hai, isliye naya object bhi khali nahi hota. Subclass agar apna `size` likh de to `read` us naye field ko dekhegi, parent wala 4 chhup jayega. Ek hi package mein default aur protected dono `Neighbor` ko dikhte hain. Farak doosre package pe nikalta hai.
:::

7. Ek file mein public class kaun si hai, `Secret` ya `AccessDemo`, aur file ka naam usse kaise judta hai?

:::answer
**Jawab:** File ki public class `AccessDemo` hai, `Secret` nahi. `Secret` pe koi modifier nahi, woh package-private class hai. Jis file mein ek public class ho, us file ka naam usi class se match karta hai: `AccessDemo.java`.

1. Top-level class `private` nahi ho sakti. `Secret` bina keyword ke same package tak dikhti hai.
2. `AccessDemo` pe `public` likha hai. Compiler file ka naam `AccessDemo.java` maangta hai.
3. Ek source file mein public class ek hi hoti hai. Doosri class `Secret` usi file mein reh sakti hai, bina public ke.
4. `main` `Secret` banata hai aur `open()` se 7 nikalta hai. `code` private hai, seedha dot se nahi aata.
5. Program ne yahi rule apne public naam pe dikhaya. Pehli line file ke public type ka naam hai. Doosri line 7 hai.

`Secret.java` naam rakhoge jab public class `AccessDemo` ho, to compile rukega.

```java PublicFileNameAnswer.java run
class HiddenCode {
    private int code = 7;

    int open() {
        return code;
    }
}

public class PublicFileNameAnswer {
    public static void main(String[] args) {
        // the public class name is the file name
        System.out.println(PublicFileNameAnswer.class.getSimpleName());
        System.out.println(new HiddenCode().open());
    }
}
```

**Expected output**

```output
PublicFileNameAnswer
7
```

**Edges:** Dono classes package-private hon to file ka naam kisi ek se match karna zaroori nahi rehta. Public class aate hi naam usi se judta hai. Ek hi class ho aur woh public ho to file ka naam wahi hota hai. `HiddenCode` jaisa helper public mat banao jab tak doosra package use sach mein na maange.
:::

## Assignment

`shop.payments` package mein `Fee.java` likho. Public class ka naam `Fee` rakho, taaki file ka naam match kare. Ek private int field rakho jisme Card ki flat fee ho, jaise 10. Constructor us fee ko set kare. Ek public method `card(int amount)` amount mein fee jod ke return kare. Ek public method `upi(int amount)` amount ko waise ka waisa return kare, kyunki UPI pe yeh fee nahi lagti.

Package line file ki pehli statement rakho. Source ko `shop/payments/Fee.java` mein rakho. Compile `javac -d . shop/payments/Fee.java` se karo, taaki class file `shop/payments/Fee.class` bane. Run `java shop.payments.Fee` se karo. `main` 200 pe dono methods print kare. UPI wali line 200 honi chahiye. Card wali line 210, agar fee 10 hai.

Rules:

- `package` line mat hatana aur use comment mat bana dena.
- Fee ka field private rakho. `main` field ko dot se mat padhe.
- `javac` ka `-d` program ke andar nahi, terminal ki command mein hai.
- Doosre package se is class ko tabhi use karna jab class aur method public hon. Assignment ko ek hi package mein poora kar sakte ho.
- Program compile ho aur do numbers print kare.

Bonus: same package mein ek package-private class `Slip` banao jiska method bina modifier ke ho. `Fee` use call kar sake, yeh dekho. Phir socho ki `shop.orders` se woh method bina public kiye kyun nahi dikhega. Use public karne se pehle yeh likh ke dekho ki bahar ki team ko slip sach mein chahiye ya nahi.

## Q&A

:::qa
package aur folder ka rishta kya hai?
---
`package shop.orders;` class ko us parivar ka poora naam deta hai: `shop.orders.OrderId`. Folder bhi `shop/orders/` hona chahiye. Class ka naam file ka naam hai. Public class `OrderId` ki file `OrderId.java` hai. Comment program mein yahi kehta hai.

`javac -d . OrderId.java` class file ko usi folder tree mein likhta hai. Uske bina `.class` current folder mein pad jaati hai aur `java shop.orders.OrderId` use nahi dhoondhti. `-d` output ka root batata hai. Source ko bhi wahi tree mein rakhoge to aap aur compiler ek nakshe pe ho.
:::

:::qa
java.lang ko import kyun nahi likhte, aur java.util ko kyun likhte hain?
---
`java.lang` automatic hai. `String`, `System`, `Integer`, aur `Object` bina import ke milte hain. `OrderId` isi wajah se seedha `String` use karta hai. `import java.lang.String` likhna bekaar hai. `string` chhote s se nahi chalega, kyunki naam case-sensitive hai.

`java.util` aur `java.io` automatic nahi hain. `ArrayList` chahiye to `import java.util.ArrayList;` likho, ya har jagah poora naam likho. `import java.util.*` us package ki types laata hai, `java.util.concurrent` jaise subpackage ko nahi. `java.io` streams ka ghar hai. File system ka naya ghar `java.nio.file` hai. Package ka naam dekh ke pata chalta hai class kahan rehti hai.
:::

:::qa
private, default, protected, aur public ka chhota naksah kya hai?
---
`private` sirf usi class ke andar hai. `Secret.code` isi liye `main` se chhupa hai, aur `open` use andar se 7 return kar sakta hai. Default, yani koi modifier nahi, same package tak hai. Doosre package ki subclass ko bhi default nahi milta.

`protected` same package ko milta hai, aur doosre package ki subclass ko inherited member ke taur pe milta hai. `Gift` `Box.size` ko `read` mein isi rishte se padhta hai aur 4 print hota hai. `public` har us jagah hai jahan class khud dikhti ho. Field ko private rakho. Bahar ka contract, jaise order id ki public class, public rakho.
:::

:::qa
Default package mein class rakhne ki limit kya hai?
---
Bina `package` line ke class unnamed default package mein hoti hai. `AccessDemo` aur `GiftDemo` seekhne ke liye wahan hain. Named package ki class us default package ki class ko import nahi kar sakti. Chhoti demo file ke bahar yeh limit kaam rok deti hai.

Jo class doosri file use karegi, uska naam `shop.orders` ya `shop.payments` jaisa rakh do. UPI aur Card ki classes payments package mein sahi baithengi. Order id `shop.orders` mein sahi baithegi. Dono ka public contract import se judega. Andar ke helpers default access pe reh sakte hain.
:::

:::qa
Same package ki class ke liye import kyun nahi chahiye?
---
Compiler same package ki types ko khud dekh leta hai, jaise `java.lang` ko dekh leta hai. `shop.orders` ki do files ek dusre ka naam seedha likh sakti hain, jab member ka access allow kare. Doosre package ka type chahiye to import ya poora naam chahiye.

Import code ki copy nahi hai. Woh compiler ke liye chhota naam hai. Unused import hata do, taaki file ke upar jhoot na ho. Do packages mein same chhota naam ho to ek ko poora naam do, jaise `java.util.List`, aur doosre ko chhoda hua import. Takraar tab saaf dikhti hai.
:::

:::qa
javac -d program ke andar kyun nahi likhte?
---
`-d` compiler ka flag hai, Java ka statement nahi. Use terminal pe likhte ho: `javac -d . OrderId.java`. Program ki `package` line batati hai parivar kaun sa hai. `-d` batata hai `.class` kis output root ke neeche banna chahiye. Dono milke `shop/orders/OrderId.class` banate hain.

Run karte waqt `java shop.orders.OrderId` likhte ho. `.class` extension nahi likhte, aur package ka prefix chhodte nahi. Sirf class ka chhota naam tab chalega jab class default package mein ho. `OrderId` default package mein nahi hai. Uski package line file mein rehti hai.
:::

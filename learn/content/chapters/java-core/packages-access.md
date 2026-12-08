---
title: Packages & Access Modifiers
slug: packages-access
section: java-core
description: Packages, imports, built-in API packages, aur access modifiers.
tags: [packages, import, access]
---

## Why it matters

Package ek folder ka naam hai jo class ko uske parivar mein rakhta hai. Abhishek, jab project mein do classes ka naam `Order` ho, to compiler ko bhi aur aapko bhi pata hona chahiye kaun sa order payments ka hai aur kaun sa shop ka. `shop.orders.OrderId` aur `shop.payments` alag jagah hain. Naam same ho to bhi package unhe alag rakhta hai.

Is chapter mein chaar hisse hain. Pehle package kyun hai aur `package` line folder se kaise judti hai. Phir Java ke built-in packages: `java.lang`, `java.util`, aur `java.io`. Phir apna package kaise naam do aur `import` kab likho. Ant mein access modifiers: `private`, default, `protected`, aur `public`.

Backend project bina package ke ek hi lambi list ban jaata hai. UPI ka charge class, Card ka fee class, aur order id class ek hi default package mein hon to private aur public ka faisla dhundhla ho jaata hai. Package boundary batati hai ki kaun sa type bahar ke code ke liye hai aur kaun sa andar ka raaz hai. Access modifier us boundary ki taala hai.

## Definition

Package related classes ka folder hai, lowercase naam se, jaise shop.orders. import class ko bina har baar package likhe use karne deta hai. public har jagah dikhta hai. protected package mein aur subclasses mein dikhta hai. Default, bina keyword, sirf package hai. private sirf class hai.

## Example

Brute force har class ko default package mein daalta hai aur har field public kar deta hai. Better step package ka naam rakhta hai aur class ko upar import karta hai. Optimal access sabse chhota hai jo caller ko kaam karne de: field ke liye private, same folder ke helper ke liye package-private, us type ke liye public jo doosre packages ko dikhe. Chauda modifier brute shortcut hai.

#### 1.2 package and folder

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

Package ka naam chhote letters mein rakho. Words ke beech dot. `shop.orders` theek hai. `Shop.Orders` chala to bhi padhne mein class ke naam se ulajhta hai, kyunki class PascalCase hoti hai. Ek company ka lamba naam `com.shop.orders` hota hai. Is course ka chhota naam `shop.orders` kaafi hai.

#### 2.1 java.lang

`java.lang` Java ki buniyaadi library hai. `String`, `System`, `Integer`, `Math`, `Object`, aur exceptions ka bada hissa yahin rehta hai. Compiler is package ko aapke har file mein khud import maan leta hai. Isliye `OrderId` mein `import java.lang.String` nahi likha. `System.out.println` bhi isi package se aata hai.

Is package mein kuch classes aisi hain jinhe aap roz bina soche use karte ho. `Object` har class ka parent hai. `Exception` aur `RuntimeException` agle chapters mein aayenge. `Integer` wrapper hai. Inka ghar `java.lang` hai, isliye inke liye `import` line nahi dikhegi. Jab ghar koi aur package ho, line dikhegi.

`java.lang` ke andar subpackages bhi hain, jaise reflection wala package. Star import `java.lang.*` un subpackages ko nahi kholta. Automatic import bhi sirf `java.lang` ki seedhi classes tak hai. Subpackage ko aap tab likhoge jab uska kaam lo. Abhi ke programs ko uski zaroorat nahi.

#### 2.2 java.util and java.io

`java.util` kaam ke collections aur helpers ka package hai. `List`, `ArrayList`, `Set`, `Map`, `Objects`, aur date ke purane types yahin se aate hain. Yeh automatic nahi hai. File ke upar `import java.util.ArrayList;` likhna padta hai, warna compiler `ArrayList` ko nahi pehchanta. Collections wale chapter mein wahi import dikhega.

#### 3.1 A name like shop.orders

Package line aur folder mein farak ho to compiler error dega jab source layout strict ho, aur runtime error tab dega jab class file galat jagah ho. Dono ko ek rakho. Comment se package nahi badalta. Sirf `package` line badalti hai, aur uske saath folder bhi.

#### 3.2 import

Static import alag hai: `import static java.lang.Math.max;`. Usse `max` seedha chalta hai. Shuru mein use kam rakho. Padhne wale ko method ka ghar dikhna chahiye. `Math.max` zyada saaf hai. Is chapter ke programs ko static import ki zaroorat nahi.

Import runtime pe code copy nahi karta. Woh sirf compiler ke liye naam hai. Unused import program ko bada nahi banata, par woh jhoot bolta hai ki yeh file us type ko use karti hai. Jo import use nahi ho, use hata do.

#### 4.1 private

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

`open` pe koi modifier nahi. Woh default access hai, agle subsection ka naam. Same package ki `AccessDemo` use call kar sakti hai. Agar `AccessDemo` kisi aur package mein hoti, to bina modifier wala `open` bhi gayab ho jaata. Private usse bhi sakht hai: same package bhi kaafi nahi.

Private ko encapsulation ka taala samjho, jo pichhle chapter ka `pin` tha. Yahan wahi taala `code` pe hai. Package badalne se private khulta nahi. Private package se chhota hai.

#### 4.2 default protected public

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

> Yaad rakho: package ka naam folder hai, class ka naam file hai. private class tak, default package tak, protected package aur subclass tak, public har us jagah tak jahan class khud dikhti ho.

## Dry run

OrderId ORD-17 print karta hai. Class ne woh text ek number se banaya, aur package woh tarika hai jis se doosri class ne OrderId dhoonda. AccessDemo 7 print karta hai. Woh 7 us modifier se padha gaya jo file ne use kiya. Agar field private hoti aur reader doosri class hoti, print compile na hota. GiftDemo 4 print karta hai. Trace karo kaun si class 4 padh sakti thi, aur kaun sa modifier use legal banata hai.

## Common mistakes

- Public field isliye kyunki import mushkil laga. Import public fields nahi maangta.
- Yeh expect karna ki private subclass ko dikhe. Subclass protected ya method use karti hai.
- Package names mein capital. Woh compile ho jaate hain aur phir class names jaise dikhte hain.
- Alag packages ki do classes bina import aur bina full name ke ek doosre ko call karein.

## Summary

- **1. Packages in Java.** Bina package ke saari classes ek hi unnamed default package mein padti hain.
- **2. API built-in packages.** `java.lang` Java ki buniyaadi library hai.
- **3. Organizing your packages.** Apna package ka naam kaam se rakho, company ke slogan se nahi.
- **4. Access modifiers.** Member sirf usi class ke andar dikhta hai.
- package ka naam folder hai, class ka naam file hai. private class tak, default package tak, protected package aur subclass tak, public har us jagah tak jahan class khud dikhti ho.

## Practice

1. `package shop.orders;` ke baad class file kis folder mein honi chahiye, aur `java` command pe poora naam kya likhoge?

:::answer
**Jawab:** Class file `shop/orders/` folder mein honi chahiye, aur `java` command pe poora naam `java shop.orders.OrderId` likhna hai. `package shop.orders;` class ka parivar batati hai. Har dot ek folder ki deewar hai. Dry run seedha isi naam pe hai. 1.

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
:::

2. `javac -d . OrderId.java` `-d` ke bina wali compile se alag kya karta hai?

:::answer
**Jawab:** `javac -d . OrderId.java` `.class` ko current directory ke neeche package wale folder mein likhta hai: `shop/orders/OrderId.class`. `-d` na ho to compiler `OrderId.class` ko seedha current folder mein chhod deta hai, jabki package line JVM se `shop/orders/` ke andar ki file maangti hai.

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
:::

3. `OrderId` `String` use karta hai, phir bhi `import` kyun nahi hai? `ArrayList` pe import kyun hoga?

:::answer
**Jawab:** `OrderId` `String` bina import ke use karta hai kyunki `String` `java.lang` mein rehti hai, aur compiler har file mein `java.lang` maan leta hai. `ArrayList` `java.util` mein hai. Woh package automatic nahi hai, isliye `import java.util.ArrayList;` chahiye, warna poora naam `java.util.ArrayList` likhna padega.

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
:::

## Interview Q&A

:::qa
package aur folder ka rishta kya hai?
---
`package shop.orders;` class ko us parivar ka poora naam deta hai: `shop.orders.OrderId`. Folder bhi `shop/orders/` hona chahiye. Class ka naam file ka naam hai. Public class `OrderId` ki file `OrderId.java` hai. Comment program mein yahi kehta hai. `javac -d . OrderId.java` class file ko usi folder tree mein likhta hai.
:::

:::qa
java.lang ko import kyun nahi likhte, aur java.util ko kyun likhte hain?
---
`java.lang` automatic hai. `String`, `System`, `Integer`, aur `Object` bina import ke milte hain. `OrderId` isi wajah se seedha `String` use karta hai. `import java.lang.String` likhna bekaar hai. `string` chhote s se nahi chalega, kyunki naam case-sensitive hai. `java.util` aur `java.io` automatic nahi hain. `ArrayList` chahiye to `import java.util.ArrayList;` likho, ya har jagah poora naam likho.
:::

:::qa
private, default, protected, aur public ka chhota naksah kya hai?
---
`private` sirf usi class ke andar hai. `Secret.code` isi liye `main` se chhupa hai, aur `open` use andar se 7 return kar sakta hai. Default, yani koi modifier nahi, same package tak hai. Doosre package ki subclass ko bhi default nahi milta.
:::

:::qa
Default package mein class rakhne ki limit kya hai?
---
Bina `package` line ke class unnamed default package mein hoti hai. `AccessDemo` aur `GiftDemo` seekhne ke liye wahan hain. Named package ki class us default package ki class ko import nahi kar sakti. Chhoti demo file ke bahar yeh limit kaam rok deti hai.
:::

:::qa
Same package ki class ke liye import kyun nahi chahiye?
---
Compiler same package ki types ko khud dekh leta hai, jaise `java.lang` ko dekh leta hai. `shop.orders` ki do files ek dusre ka naam seedha likh sakti hain, jab member ka access allow kare. Doosre package ka type chahiye to import ya poora naam chahiye. Import code ki copy nahi hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Packages](https://docs.oracle.com/javase/tutorial/java/package/packages.html)
2. [Creating a package](https://docs.oracle.com/javase/tutorial/java/package/createpkgs.html)
3. [Using package members](https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html)
4. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
5. [The package tutorial](https://docs.oracle.com/javase/tutorial/java/package/index.html)
6. [java.base](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/module-summary.html)

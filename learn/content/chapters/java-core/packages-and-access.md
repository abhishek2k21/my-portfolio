---
title: Packages aur access
slug: packages-and-access
section: java-core
description: Package type ka folder hai. public, protected, package-private, aur private batate hain kaun member use kar sakta hai.
tags: [package, access, private]
template: concept
---

## Why it matters

Agar har field khula chhod diya jaaye, toh desk, receipt printer, aur koi bhi helper balance ko badal sakta hai. `private` ne yeh dikkat ek file ke andar rok di, lekin ek asli program kai files aur folders mein faila hota hai. Package uske baad ki boundary hoti hai: `campus` package ki kisi class ko `library` package ke package-only field ko padhne ki permission nahi honi chahiye, jabki doosre folder ki subclass ko ek `protected` hook ki zaroorat pad sakti hai. Interview mein aapse yeh chaaron access levels pooche jaate hain, aur yeh rule bhi ki package ka naam hi uske folder ka path hota hai. Asli job mein aap aisi card class banayenge jise doosre packages construct kar sakein, lekin uska internal note count apne hi package ke andar secure rahe.

## Definition

Package woh folder hota hai jisme aapki class ya type rakhi hoti hai, aur iska naam dots ke saath likha jata hai. Access modifiers yeh decide karte hain ki kaun si doosri types kisi field ya method ko use kar sakti hain. Java mein chaar access levels hote hain: `public`, `protected`, koi modifier nahi (package-private), aur `private`.

Chhota example: `campus` package ke andar usi package ki doosri class `card.balance` ko `80` print kar sakti hai, lekin `secret` sirf `Wallet` khud padh sakta hai.

## How it works

### Naam hi folder hai

Pehli line `package campus;` ka matlab hai ki yeh file `campus` naam ke folder mein rakhi hai, aur is public type ka poora naam `campus.AccessDesk` hai. Isi tarah `package campus.library;` ka matlab `campus/library` folders hote hain—yeh dots sirf sajaawat ke liye nahi hote, balki har dot ek subfolder batata hai. Agar file galat folder mein rakhi ho, toh code compile nahi hota. Jo class `public` hai, uska naam file ke naam se milna zaroori hai, aur usi file ki baaki classes bina `public` ke likhi jaati hain taaki woh sirf usi package ke andar dikhein.

Ab tak aap unnamed package mein kaam kar rahe the, jahan woh files jaati hain jinke upar koi `package` line nahi hoti. Woh bhi ek asli package hai, bas bina naam ka, lekin bade program ke liye yeh acchi jagah nahi hai kyunki har type use share karti hai. Jab aapki class ko alag-alag jagah se dhoondha jana ho, toh use ek sahi package folder mein rakhein.

### Chaar darwaze

`private` ka matlab hai sirf wahi class. `Staff` class `Wallet` ko extend karti hai, phir bhi woh `secret` nahi padh sakti, isliye `Wallet` ka ek `public` method hi us text ko return karta hai. Yahi baat humne encapsulation chapter mein padhi thi, jo ab in chaar levels mein sabse strict level hai.

Koi modifier na lagana package access kehlata hai, jise log default access bhi kehte hain—halanki iske liye `default` keyword nahi likha jata. Aap bas `int balance;` likhte hain, aur `campus` package ki har type (`AccessDesk` aur `Staff` samet) ise padh sakti hai, jabki doosre package ki class nahi padh sakti. Is chapter ke runnable programs ek hi file aur ek hi package mein hain isliye yeh proof same package ka hai; doosre package se `balance` padhne ki koshish compile nahi hogi. Is error ko "theek" karne ke liye field ko kabhi `public` mat banaiye—agar doosre package ko sach mein woh number chahiye, toh ek `public` method banaiye.

`protected` ka matlab hai package access aur saath mein subclasses. `Staff` `marksFromChild` ke zariye `marks` ko padh sakti hai kyunki woh `Wallet` ki subclass hai, aur agar koi subclass doosre package mein hoti toh woh bhi `marks` padh sakti thi. Doosre package ki aisi class jo `Wallet` ko extend na kare, ise nahi padh sakti, lekin usi package ki sibling class `AccessDesk` `marks` padh sakti hai kyunki `protected` mein poora current package shamil hota hai. Yeh galti mat kariyega ki "`protected` ka matlab sirf subclasses hota hai"—isme apna package bhi aata hai.

`public` ka darwaza har package ke liye khula hota hai. Yahan `label` aur constructors `public` hain taaki jo bhi caller class ko dekh sake, woh inhe call kar sake. Dhyaan rakhein ki class ka apna level aur member ka level do alag checks hote hain: `public` class ko doosre packages naam le kar use kar sakte hain, jabki bina modifier wali class sirf apne package mein dikhti hai. Agar `Wallet` `public` na ho, toh doosra package `Wallet` ka naam hi nahi le sakta, chahe uske andar ka method `public` hi kyun na ho.

| | public | protected | koi modifier nahi | private |
| --- | --- | --- | --- | --- |
| Kya hai | Har package | Yeh package, aur subclasses | Sirf yeh package | Sirf yeh class |
| Syntax | `public int label()` | `protected int marks;` | `int balance;` | `private int secret;` |
| Kab use karo | Action jo doosra code call kare | Hook jo doosre package ka child dekhe | Helper jo ek folder share kare | Data aur steps jo class mein rahein |
| Speed ya memory | Extra cost nahi | Extra cost nahi | Extra cost nahi | Extra cost nahi |
| Common pitfall | Field public karke door ki class ko cheat dena | Sochna ki package ke bahar non-subclass padh lega | Doosre folder se dikhne ki ummeed | Subclass se dikhne ki ummeed |

Aapko kaun sa chunna chahiye? Notes ya secret rakhne wale fields ko `private` rakhein, aur jo actions doosre packages ko call karne hon unhe ek `public` class par `public` banayein. Package access un helper classes ke liye rakhein jo ek hi folder mein kaam karti hain, aur `protected` ko sirf kisi subclass ke liye rare hook ki tarah use karein, na ki naram `public` samajh kar.

Library card ke example mein fields `private` the aur methods par koi modifier nahi tha, yani woh sirf usi package ke liye the. Jab tak sab kuch ek unnamed file mein tha, tab tak yeh kaafi tha, lekin jaise hi doosra package slip print karega, `slip` method aur card class dono ko `public` banana hoga, jabki `titles` `private` hi rahega.

## Example

Is file ki sabhi classes `campus` package mein hain. Chaar output lines guess karo (dhyaan dein ki `AccessDesk` aur `Staff` kabhi `secret` ko seedhe access nahi karte).

```java AccessDesk.java run
package campus;

public class AccessDesk {
    public static void main(String[] args) {
        // same package can read the unmarked field; private stays inside
        Wallet card = new Wallet(80);
        System.out.println(card.balance);
        System.out.println(card.label());
        Staff staff = new Staff(70);
        System.out.println(staff.marksFromChild());
        System.out.println(staff.balance);
    }
}

class Wallet {
    private int secret = 5;
    int balance;
    protected int marks;

    public Wallet(int opening) {
        balance = opening;
        marks = opening;
    }

    public String label() {
        return "secret " + secret;
    }
}

class Staff extends Wallet {
    public Staff(int opening) {
        super(opening);
    }

    public int marksFromChild() {
        return marks;
    }
}
```

**Expected output**

```output
80
secret 5
70
70
```

Kyunki `balance` par koi modifier nahi hai (package-private) aur `AccessDesk` `campus` package mein hai, `card.balance` aur `staff.balance` dono compile hote hain aur `80` aur `70` print karte hain. `label()` `public` hai aur `Wallet` ke andar chalta hai, isliye woh `private int secret` ko padh kar `"secret 5"` return kar sakta hai, jabki `staff.secret` compile nahi hoga bhale hi `Staff` `Wallet` ko extend karta ho. `Staff` `marks` ko seedhe padh sakta hai kyunki `marks` `protected` hai.

Agle example mein dot wala package naam nested folders ko dikhata hai, aur `Book.title()` ek `public` method ke zariye bahar aata hai.

```java FolderName.java run
package campus.library;

public class FolderName {
    public static void main(String[] args) {
        // campus.library is the folders campus and library
        System.out.println("campus.library");
        Book book = new Book("Java");
        System.out.println(book.title());
    }
}

class Book {
    private String name;

    Book(String name) {
        this.name = name;
    }

    public String title() {
        return name;
    }
}
```

**Expected output**

```output
campus.library
Java
```

Yeh file `campus/library` folder mein rakhi hai, jo `package campus.library;` se match karta hai. Kyunki `Book` par `public` nahi likha hai, sirf `campus.library` package ki classes hi `Book` ka naam le sakti hain; koi doosra package `Book` ko use nahi kar payega bhale hi `title()` `public` ho. Doosre packages se `Book` use karne ke liye `public class Book` (`Book.java` mein) banana hoga.

Khud try karo. `Wallet` `campus` package mein hai aur `balance` par koi modifier nahi hai. Agar `library` package ki koi class `card.balance` print karne ki koshish kare, toh kya hoga aur sahi fix kya hai?

:::answer
Yeh compile nahi hoga kyunki package-private (`balance` bina kisi modifier ke) sirf `campus` package ke andar hi dikhta hai, `library` mein nahi. `balance` ko `public` karne ke bajay (jisse koi bhi package use overwrite kar sake), `Wallet` ko `public` class banao aur ek `public` getter method do, jabki field ko `private` ya package-private hi rakho.
:::

## Common mistakes

- `package campus;` likh kar file ko root folder mein hi chhod dena—folder path package ke naam se match hona zaroori hai.
- Package-private access ke liye field par `default` keyword likh dena—package access ka matlab hai koi bhi access modifier na likhna.
- Yeh maan lena ki `protected` sirf subclasses ke liye hota hai; usi package ki baaki classes bhi `protected` members ko padh sakti hain.
- Sirf isliye field ko `public` kar dena ki doosre package ko uska number chahiye, jabki wahan ek `public` method dena chahiye.
- Non-`public` class par method ko `public` bana dena aur phir sochna ki doosra package class ko access kyun nahi kar pa raha.
- Multi-file project ko unnamed package mein chhod dena, jisse poore project mein har package-private member khula reh jata hai.

## Summary

- **Folders aur packages match karte hain:** `package campus.library;` `campus/library` path ko batata hai, aur class ke poore naam mein package shamil hota hai.
- **`private`:** Sirf declaring class ke andar dikhta hai—subclasses bhi ise seedhe access nahi kar saktin.
- **Koi modifier nahi (package-private):** Sirf usi package ki classes ko dikhta hai; iske liye koi keyword nahi likhte.
- **`protected`:** Usi package ko aur kisi bhi package mein maujood subclasses ko dikhta hai.
- **`public`:** Har jagah dikhta hai, basharte class khud bhi `public` declare ki gayi ho.

Agle chapter mein aap Exceptions seekhoge, jo galat input ya out-of-bounds index jaise failures ko aisi structured values banate hain jinhein aap throw aur catch kar sakte ho.

## Practice

1. `campus` package mein `Wallet.balance` par koi modifier nahi hai aur `secret` `private` hai. `AccessDesk` (jo `campus` mein hi hai) `card.balance` aur `card.label()` print karta hai. Opening balance `80` aur `secret` `5` ke liye dono outputs kya honge?

:::answer
`card.balance` `80` print karega kyunki `AccessDesk` usi package mein hai, aur `card.label()` `secret 5` print karega kyunki `label()` `Wallet` ke andar chalta hai jahan `secret` visible hai. `AccessDesk` seedhe `card.secret` ko access nahi kar sakta; woh compile nahi hoga.
:::

2. `Wallet` par `marks` `protected` hai, aur `Staff extends Wallet` `marksFromChild()` se `marks` return karta hai. Opening `70` ke liye yeh kya return karega, aur kya kisi doosre package ki non-subclass `marks` ko padh sakti hai?

:::answer
Yeh `70` return karega kyunki `Staff` `Wallet` ki subclass hai (aur usi package mein bhi hai). Doosre package ki non-subclass `marks` ko nahi padh sakti—`protected` sirf same package aur doosre packages ki subclasses ko access deta hai, unrelated external classes ko nahi.
:::

## Interview Q&A

:::qa
Java mein package kya hota hai?
---
Package ek namespace hai jo directory path se map hota hai, jismein dots subfolders ko alag karte hain—jaise `package campus.library;` `campus/library` folder ko dikhata hai aur `FolderName` ka poora naam `campus.library.FolderName` banata hai. Bina `package` line wali files unnamed package mein jati hain, jo chhote single-file demos ke liye theek hai par bade projects ke liye nahi.
:::

:::qa
Java mein chaar access levels kaun se hain?
---
Sabse khule se sabse strict tak: `public` (kisi bhi package se accessible), `protected` (same package aur kisi bhi package mein subclasses), koi modifier nahi / package-private (sirf same package), aur `private` (sirf declaring class). Top-level class khud `public` ya package-private ho sakti hai—agar class `public` nahi hai, toh doosre packages uske `public` methods ko bhi call nahi kar sakte.
:::

:::qa
Kya `protected` ka matlab sirf subclasses hota hai?
---
Nahi. `protected` usi package ki kisi bhi class ko *aur* doosre packages ki subclasses ko access deta hai. Sirf doosre packages ki non-subclasses ko hi roka jata hai.
:::

:::qa
Agar kisi doosre package ko field ki value chahiye, toh bhi field ko `private` kyun rakhein?
---
Field ko `public` karne se koi bhi package use padh aur overwrite kar sakta hai, jisse validation rules toot sakte hain. Field ko `private` rakh kar ek `public` method dene se aap value ko safely return kar sakte ho (aur updates ko validate kar sakte ho) bina field ko khule chhode.
:::

:::qa
Pichhle chapters ke single-file programs bina `package` line ke kaise compile ho gaye?
---
Bina `package` declaration wali files unnamed package mein rakhi jati hain. Kyunki ek hi file ki sabhi classes wahi unnamed package share karti hain, wahan package-private aur `public` ek jaisa behave karte hain, jabki `private` ab bhi `main` jaisi doosri classes ko rokta hai. Package boundaries tab zaroori hoti hain jab code kai packages mein faila ho.
:::

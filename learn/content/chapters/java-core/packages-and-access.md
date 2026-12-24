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

Same package. Chaar lines guess karo. `secret` doosri classes print nahi karti.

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

`balance` pe modifier nahi, aur `AccessDesk` `campus` mein hai, isliye pehli line 80 hai. `label` public hai aur `Wallet` ke andar chalti hai, isliye `secret` padh sakti hai aur `secret 5` print karti hai. `Staff` `marks` padhti hai kyunki woh subclass hai aur `marks` protected hai. Aakhri line `staff.balance` hai, phir wahi package. `staff.secret` compile nahi hota, subclass ho ya na ho. Fix `label` hai. Woh secret ko us roop mein deti hai jo bahar dekh sake.

Dotted package do folders hain. Book ka title public method se bahar aata hai.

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

File `campus/library` mein rehti hai, `package` line se milti hui. `Book` `public` nahi, isliye sirf yeh package use naam le sakta hai. `name` private hai. `title` public hai, aur `FolderName` usi package mein hai, isliye call dono wajah se legal hai. Doosra package `Book` nahi likh sakta chahe `title` public ho, kyunki class khud public nahi. Jab book ka zikr aur jagah hona ho, fix `public class Book` hai.

Khud try karo. `Wallet` `campus` mein hai. `balance` pe modifier nahi. Package `library` ki class `card.balance` print karne ki koshish karti hai. Kya hota hai? Imaan daar rasta kya hai?

:::answer
Yeh compile nahi hota. Koi modifier nahi ka matlab sirf yeh package, aur library doosra package hai. Field public karna compile kara dega aur kisi ko bhi likhne dega. Imaan daar rasta public Wallet pe public method hai jo woh number de jo doosra package dekh sake, aur field private ya package-private rahe.
:::

## Common mistakes

- `package campus;` likh kar file top folder mein chhod dena. Naam aur folder milne chahiye.
- "default" sun kar field pe keyword `default` likh dena. Package access modifier ka na hona hai.
- `protected` ko sirf subclasses samajhna. Same package bhi padh sakta hai.
- Door ki class ko ek number chahiye isliye field public kar dena. Method jodo.
- Method public karke class ko public na karna, phir hairaan hona ki doosra package type ka naam kyun nahi le pata.
- Bada program unnamed package mein chhodna taaki har type har package-level member dekh sake.

## Summary

- **Folder.** `package campus.library` path `campus/library` hai. Public type ke poore naam mein yeh shamil hai.
- **private.** Sirf class. Subclass ko padhne ka haq nahi milta.
- **Koi modifier nahi.** Sirf wahi package. Likhne ko koi keyword nahi.
- **protected.** Package, aur subclasses chahe doosre package mein hon.
- **public.** Har package, aur doosre packages type ka naam tabhi lete hain jab class khud public ho.

Aage failed borrow ya galat index ek aisi value ban sakti hai jise aap pakad sako. Sirf woh crash nahi jise aap sirf bayaan karo. Woh exception hai.

## Practice

1. Package `campus` mein `Wallet.balance` pe modifier nahi aur `secret` private hai. `campus` ki `AccessDesk` `balance` print karti hai, aur `label` secret print karti hai. Opening 80 aur secret 5 pe woh do results kya hain?

:::answer
balance 80 print hota hai kyunki AccessDesk usi package mein hai. label secret 5 print karti hai kyunki method Wallet ke andar chalti hai, jahan private dikhta hai. AccessDesk seedha secret print nahi kar sakti. Woh call compile nahi hoti. Public method hi rasta hai.
:::

2. `marks` `Wallet` pe protected hai. `Staff extends Wallet` aur `marks` return karti hai. Opening 70 pe woh kya return karti hai? Kya doosre package ki woh class jo `Wallet` extend na kare, `marks` padh sakti hai?

:::answer
Yeh 70 return karti hai. Subclass protected marks padh sakti hai, aur yeh subclass usi package mein bhi hai. Doosre package ki class jo Wallet extend na kare, marks nahi padh sakti. Protected naram public nahi hai. Doosre package ko subclass chahiye, ya public method.
:::

## Interview Q&A

:::qa
Package kya hai?
---
Package type ka folder hai, har folder ke liye dots ke saath. package campus.library ka matlab file campus/library mein hai, aur public class FolderName ka poora naam campus.library.FolderName hai. Package line aur folders milne chahiye, warna file compile nahi hoti. Bina package line wali types unnamed package share karti hain, jo ek example ke liye theek hai aur asli program ka ghar nahi.
:::

:::qa
Chaar access levels kya hain?
---
public har package hai. protected same package hai aur subclasses kahin bhi. Koi modifier nahi sirf same package hai, aur aap keyword nahi likhte. private sirf declare karne wali class hai, isliye subclass private field nahi padh sakti. Class ka apna access level bhi hota hai. Jo class public nahi, use doosra package naam nahi le sakta, public method call karne ke liye bhi.
:::

:::qa
Kya protected ka matlab sirf subclasses hai?
---
Nahi. Same package ki types protected member padh sakti hain chahe woh class extend na karein. Doosre packages ki subclasses bhi padh sakti hain. Doosre package ki non-subclass nahi padh sakti. Log protected ko halka private sunte hain aur poore package ko bina matlab andar kar dete hain, ya door ki class se ummeed rakhte hain aur woh compile nahi hoti. Rule yeh kaho: package aur subclasses.
:::

:::qa
Field private kyun rahe agar doosre package ko number chahiye?
---
Public field kisi bhi package ko likhne deta hai, jo encapsulation wale chapter ka method wala niyam gira deta hai. Public method number de sakti hai, check kar sakti hai, ya badlav mana kar sakti hai. Field private rehta hai. Package access beech ka chunav hai jab sirf usi folder ki types member dekhein. Library card ki shelf private rehti hai. Agar doosra package slip print kare, method slip public hoti hai aur class public.
:::

:::qa
Pehle ke chapters bina package line ke kyun compile hue?
---
Bina package line wali file unnamed package mein hai. Ab tak har example usi ek package mein tha, isliye ek file ke andar package access aur public access ek jaise dikhe. private phir bhi asli tha, isliye main private balance nahi padh sakti thi. Folder ka boundary tab dikhta hai jab doosra package ho. Yeh chapter wahi boundary hai. Agla chapter yeh hai ki method kya karti hai jab kaam fail ho.
:::

---
title: Packages aur access
slug: packages-and-access
section: java-core
description: Package type ka folder hai. public, protected, package, aur private batate hain kaun member use kar sakta hai.
tags: [package, access, private]
template: concept
---

## Why it matters

Har field khula ho to desk, receipt, aur koi bhi helper balance likh sakte hain. `private` ne yeh ek file ke andar roka. Asli program kai files hota hai. Folder agla boundary hai. `campus` ki type `library` ke package-only field ko nahi padhe, aur doosre folder ki subclass ko ek protected hook chahiye ho sakta hai. Interviewer chaar level chahta hai aur yeh rule ki package ka naam folder hai. Asli job mein card type ko doosre packages construct kar sakein, aur note count apne package ke andar rahe.

## Definition

Package woh folder hai jisme type rehti hai, dotted naam se likha hua. Access modifiers faisla karte hain kaun si doosri types field ya method use kar sakti hain: `public`, `protected`, koi modifier nahi, ya `private`.

Library ki building socho. `public` saamne ka darwaza hai. Bina modifier wala staff corridor hai, sirf jo us wing mein pehle se hon. `protected` corridor hai aur doosri wing ka child office. `private` ek kamre ka lockbox hai.

Chhota example: package `campus` mein usi package ki doosri class `card.balance` ko `80` print karti hai, aur `secret` sirf `Wallet` padh sakta hai.

## How it works

### Naam hi folder hai

Pehli line `package campus;` ka matlab file `campus` naam ke folder mein hai, aur public type ka poora naam `campus.AccessDesk` hai. Gehra naam `package campus.library;` folders `campus/library` hai. Dots folders hain, sajaawat nahi. File galat folder mein ho to compile nahi hoti. Jo class `public` hai, uska naam file se milna chahiye, jo aap pehle se karte ho. Usi file ki baaki classes `public` nahi hoti aur sirf package ke andar dikhti hain.

Ab tak aap unnamed package mein the, woh files jinki `package` line nahi. Woh bhi asli package hai, bina naam ka, aur bade program ke liye buri jagah hai kyunki har type use share karti hai. Folder ka naam do jab type dhoondhi jaani ho.

### Chaar darwaze

`private` sirf class hai. `Staff` `Wallet` ko extend karti hai aur phir bhi `secret` nahi padh sakti. `Wallet` ki public method padh sakti hai, aur text return karti hai. Yahi encapsulation wala chapter hai, ab chaar level mein se ek.

Koi modifier nahi, package access hai. Log ise default access bhi kehte hain. Iske liye keyword `default` nahi hai. Aap sirf `int balance;` likhte ho. `campus` ki har type ise padh sakti hai, `AccessDesk` aur `Staff` samet. Doosre package ki type nahi padh sakti. Is chapter ka chaltaa hua proof same package hai, kyunki har program ek file aur ek package hai. Doosre package wala use compile nahi hota. Use "theek" karne ke liye field public mat banao. Jab doosre package ko number sach mein chahiye, fix public method hai.

`protected` package access hai aur subclasses. `Staff` `marks` ko `marksFromChild` se padhti hai chahe `marks` `Wallet` pe declare ho. Doosre package ki subclass bhi `marks` padh sakti. Doosre package ki woh class jo `Wallet` extend na kare, nahi padh sakti. Same package mein sibling `AccessDesk` bhi `marks` padh sakti hai, kyunki protected mein package shamil hai. Yeh mat suno ki "protected ka matlab sirf subclasses". Package bhi hai.

`public` har package hai. `label` aur yahan ke constructors public hain taaki jo caller type ko dekh sake, call kar sake. Public class woh type hai jise doosre packages naam le sakein. Bina modifier wali class sirf apne package mein dikhti hai, isliye doosra package `Wallet` ka naam hi nahi le sakta, chahe uspe public method ho. Class ka darwaza aur member ka darwaza do check hain. Dono khule hone chahiye.

| | public | protected | koi modifier nahi | private |
| --- | --- | --- | --- | --- |
| Kya hai | Har package | Yeh package, aur subclasses | Sirf yeh package | Sirf yeh class |
| Syntax | `public int label()` | `protected int marks;` | `int balance;` | `private int secret;` |
| Kab use karo | Action jo doosra code call kare | Hook jo doosre package ka child dekhe | Helper jo ek folder share kare | Data aur steps jo class mein rahein |
| Speed ya memory | Extra cost nahi | Extra cost nahi | Extra cost nahi | Extra cost nahi |
| Common pitfall | Field public karke door ki class ko cheat dena | Sochna ki package ke bahar non-subclass padh lega | Doosre folder se dikhne ki ummeed | Subclass se dikhne ki ummeed |

Kaun sa chunoon? Notes ya secret wala field `private` hai. Action jo doosra package call kare, `public` type pe `public` hai. Package access un types ke liye hai jo folder pehle se share karti hon. `protected` child ke liye rare hook hai, naram public nahi.

Library card ke fields private the aur methods pe koi modifier nahi tha, matlab "yeh package". Woh kaafi tha jab har class ek unnamed file mein thi. Jaise hi doosra package slip print kare, `slip` public honi chahiye aur card ki class public. `titles` private rehta hai.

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

`balance` pe modifier nahi, aur `AccessDesk` `campus` mein hai, isliye pehli line 80 hai. `label` public hai aur `Wallet` ke andar chalti hai, isliye `secret` padh sakti hai aur `secret 5` print karti hai. `Staff` `marks` padhti hai kyunki woh subclass hai aur `marks` protected hai. Aakhri line `staff.balance` hai, phir wahi package. `staff.secret` compile nahi hota, subclass ho ya na ho. Fix `label` hai, jo secret ko us roop mein deti hai jo bahar dekh sake.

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

Khud try karo. `Wallet` `campus` mein hai, `balance` pe modifier nahi, aur package `library` ki class `card.balance` print karne ki koshish karti hai. Kya hota hai, aur imaan daar darwaza kya hai?

:::answer
Yeh compile nahi hota. Koi modifier nahi ka matlab sirf yeh package, aur library doosra package hai. Field public karna compile kara dega aur kisi ko bhi likhne dega. Imaan daar darwaza public Wallet pe public method hai jo woh number de jo doosra package dekh sake, aur field private ya package-private rahe.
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

Aage failed borrow ya galat index ek aisi value ban sakti hai jise aap pakad sako, sirf woh crash nahi jise aap sirf bayaan karo. Woh exception hai.

## Practice

1. Package `campus` mein `Wallet.balance` pe modifier nahi aur `secret` private hai. `campus` ki `AccessDesk` `balance` print karti hai, aur `label` secret print karti hai. Opening 80 aur secret 5 pe woh do results kya hain?

:::answer
balance 80 print hota hai kyunki AccessDesk usi package mein hai. label secret 5 print karti hai kyunki method Wallet ke andar chalti hai, jahan private dikhta hai. AccessDesk seedha secret print nahi kar sakti. Woh call compile nahi hoti. Public method darwaza hai.
:::

2. `marks` `Wallet` pe protected hai. `Staff extends Wallet` aur `marks` return karti hai. Opening 70 pe woh kya return karti hai, aur kya doosre package ki woh class jo `Wallet` extend na kare, `marks` padh sakti hai?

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

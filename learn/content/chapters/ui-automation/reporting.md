---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "Report check ka naam, pass ya fail, aur dekhne ki jagah likhti hai. Screenshot ka naam clue hai, proof tab hai jab koi use khole."
tags: ["report", "screenshot", "fail"]
code: java
template: concept
---

## Why it matters

Sirf green bar yeh nahi kehti kaun sa check tha aur fail par kya dikha. Interviewer poochta hai ki line mein naam kyun hai aur screenshot proof kyun nahi. Asli job mein login ki fail line ke saath shot ka naam hota hai, aur insaan use khol kar dekhta hai. Is chapter mein koi browser start nahi hota, koi file disk par nahi likhi jaati, aur koi command output nahi hai.

## Definition

Report woh line hai jo check ka naam, pass ya fail, aur dekhne ki jagah likhti hai. English mein isi line ko report kehte hain. Screenshot ka naam ek clue hai. Woh proof tab banta hai jab koi insaan use khole.

Chhota example pass par `login pass` hai. Fail par `login fail` hai aur agli line `shot login-fail.png` hai. Program yeh naam print karta hai. Woh png file nahi banata. Koi browser start nahi hota.

## How it works

### Naam, result, aur jagah

Line mein pehla shabd check ka naam hai. Yahan naam `login` hai. Doosra shabd `pass` ya `fail` hai. Bina naam ke green yeh nahi batata kaun sa case hara ya laal hua. Kal koi aur log padhega. Woh aapko phone nahi karega. Line ko khud bolna chahiye. Is chapter mein koi browser start nahi hota. Koi file likhi nahi jaati. Print fixed hai. Yeh command output nahi hai.

Pass par itna kaafi hai: `login pass`. Fail par jagah bhi chahiye. Jagah is lesson mein shot ka naam hai, `login-fail.png`. Naam predictable hai. Check ka naam, phir fail, phir png. Koi random suffix nahi, taaki output har run par same rahe. Asli run mein time lag sakta hai. Yahan time nahi hai.

### Screenshot clue hai, proof nahi

`shot login-fail.png` yeh kehta hai ki dekhne ki jagah yeh naam hai. Yeh yeh nahi kehta ki aapne picture dekh li. Picture tab proof hai jab koi use khole aur screen par wahi fail dikhe. Band file kuch sabit nahi karti. Ho sakta hai shot purana ho, galat check ka ho, ya khaali ho. Isliye report mein naam clue hai. Insaan ka kholna proof hai.

Program file nahi likhta. `println` sirf string deta hai. Disk par `login-fail.png` nahi banti. Aap directory mein use mat dhoondhna. Jab aap apni machine par asli run chalaoge tab shot banta hai, aur tab bhi use kholna padta hai. Yeh build woh file nahi banati. Koi browser start nahi hota, isliye kholne ko pixels hain hi nahi.

### Pass par shot default nahi

Har pass par png suite ko bhari karti hai aur log use kholte nahi. Fail par naam zaroori hai, kyunki wahi woh pal hai jab screen galat thi. Pehla program sirf `login pass` print karta hai. Shot ki line nahi hai. Doosra program fail hai, isliye do lines hain. Yeh choice baad mein disk bachati hai. Abhi disk par kuch hai hi nahi. Choice pehle seekho.

Agar pass par bhi shot rakhna ho to alag flag hota hai. Default nahi. Is lesson mein default pass par naam aur result hai. Fail par result aur shot ka naam hai. Dono ko ek format mein mat mila dena warna pass ki line bhi png maangegi. Report padhne wale ko fail jaldi dikhni chahiye.

### Kahan dekho

"Kahan dekho" fail ka teesra hissa hai. Naam batata hai kaun sa check. Result batata hai kya hua. Shot ka naam batata hai kaun si file kholni hai. Teeno ke bina aap green bar ke saamne ruk jaate ho. Login fail ho aur shot ka naam `cart-fail.png` ho to aap galat screen khologe. Isliye naam check se banta hai: `login-fail.png`. Cart ka shot alag hoga. Is program mein sirf login hai.

Report library yahan nahi chalti. Allure ya koi html file nahi banti. Aap line ka shape seekhte ho. Library baad mein isi shape ko sundar bana sakti hai. Sundar panel bina naam ke phir bhi adhoora hai. Pehle text sahi rakho. Koi browser start nahi hota.

Fail ki line ko baad mein dhoondhna tab sasta hai jab naam stable ho. `login fail` kal bhi `login fail` hai. Random id wala shot naam, jaise `shot-9f3.png`, agle din kisi ko nahi batata ki yeh login tha. Isliye `login-fail.png` check ke naam se banta hai. Pass ki line chhoti rehti hai taaki log fail ko beech ki lambi list mein khoein nahi. Agar pass aur fail dono par same lambai ho to aankh `fail` shabd ko chhod sakti hai. Doosra program do lines isliye rakhta hai. Pehli result hai. Doosri jagah hai. Jagah file ka wada nahi hai. Woh string hai.

Ek aur baat line ke order ki hai. Naam pehle aata hai, result uske baad, shot sabse aakhir mein. Ulta order mein aankh pehle png dekhti hai aur check ka naam baad mein. Review mein pehle yeh chahiye ki kaun sa check fail hua. Picture uske baad khulti hai, aur tab bhi tab jab koi use khole. Is page ne pixels banaye hi nahi. Print ko screenshot mat kehna. Print clue hai.

| | Report ki line | Sirf green bar |
| --- | --- | --- |
| Kya hai | Naam, pass ya fail, aur dekhne ki jagah | Rang, bina case ke |
| Syntax | `login pass` ya `login fail` aur shot | Ek hi green |
| Kab use karo | Jab log baad mein padhein | Is lesson mein kaafi nahi |
| Speed ya memory | Ek chhoti line, png yahan banti nahi | Bar halka hai aur kuch batata nahi |
| Common pitfall | Shot ko bina khole proof maan lena | Fail par kaun sa login tha, yeh gayab |

Report ki line chuno. Shot ka naam clue hai. Proof tab hai jab koi insaan file khole. Yeh program file likhta nahi.

## Example

Pehla program pass likhta hai. Line se pehle guess karo.

```java PassLine.java run
public class PassLine {
    public static void main(String[] args) {
        // the check passed, so the report names it
        System.out.println("login pass");
    }
}
```

**Expected output**

```output
login pass
```

Naam `login` hai aur result `pass` hai. Shot ki line nahi hai, kyunki pass par default shot nahi. Koi file nahi bani. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program fail aur shot ka naam likhta hai. Dono lines se pehle guess karo.

```java FailShot.java run
public class FailShot {
    public static void main(String[] args) {
        // the check failed; the shot name is a clue, and no file is written
        System.out.println("login fail");
        System.out.println("shot login-fail.png");
    }
}
```

**Expected output**

```output
login fail
shot login-fail.png
```

Pehli line check aur result hai. Doosri line dekhne ki jagah hai. `login-fail.png` disk par nahi bani. Naam clue hai. Koi insaan use yahan khol nahi sakta, kyunki file hai hi nahi. Koi browser start nahi hota.

Khud try karo. Fail cart ka ho. Shot ki line kya honi chahiye, aur kya file banegi?

:::answer
Line `shot cart-fail.png` honi chahiye, check ke naam se. `login-fail.png` galat screen dikhayegi. Is chapter ka program file nahi likhta. Naam print hota hai. Proof tab hai jab koi asli png khole.
:::

## Common mistakes

- Sirf green bar dikhana, check ka naam gayab rakhna.
- `login-fail.png` ko is program ka banaya hua file maan lena. Yahan koi file nahi likhi jaati.
- Shot ko bina khole proof maan lena.
- Pass par bhi har baar png ka naam jod dena.
- Login ki fail par `cart-fail.png` likh dena.

## Summary

- **Line.** Report check ka naam, pass ya fail, aur dekhne ki jagah likhti hai.
- **Pass.** `login pass` kaafi hai. Shot ki line default nahi hai.
- **Fail.** `login fail` ke saath `shot login-fail.png` aata hai.
- **Clue.** Screenshot ka naam jagah batata hai. Proof tab hai jab koi use khole.
- **Koi file nahi.** Program sirf print karta hai. Disk par png nahi banti aur koi browser start nahi hota.

Agla chapter Data-Driven UI hai. Wahan ek flow kai rows par chalta hai, aur khaali naam fail hai.

## Practice

1. Login check pass hai. Report ki line kya hai, aur shot kyun nahi?

:::answer
`login pass`. Pass par shot default nahi hai, kyunki har pass ki png log kholte nahi aur suite bhari ho jaati hai. Naam aur result line mein hain. Koi file disk par nahi banti.
:::

2. Login fail hai. Do lines kya hain, aur `login-fail.png` proof kyun nahi?

:::answer
`login fail` aur `shot login-fail.png`. Naam clue hai. Program file likhta nahi, isliye kholne ko kuch hai hi nahi. Proof tab banta hai jab koi insaan asli picture khole aur wahi fail dekhe. Band naam screen nahi hai.
:::

## Interview Q&A

:::qa
Report ki line mein kya hota hai?
---
Line check ka naam, pass ya fail, aur fail par dekhne ki jagah rakhti hai. Is lesson mein pass par login pass hai. Fail par login fail hai aur shot login-fail.png hai. Bina naam ke green yeh nahi batati kaun sa case tha. Koi browser start nahi hota.
:::

:::qa
Screenshot proof kyun nahi hai?
---
Naam sirf clue hai ki kaun si file kholni hai. Proof tab hai jab koi insaan picture khole aur screen par wahi fail dikhe. Band file purani ho sakti hai, galat check ki ho sakti hai, ya khaali ho sakti hai. Is program ne file likhi hi nahi. Print ko pixels mat samajhna.
:::

:::qa
Pass par shot default kyun nahi?
---
Har pass ki png suite ko bhari karti hai aur log use kholte nahi. Fail woh pal hai jab screen galat thi, isliye wahan naam zaroori hai. Is lesson ka pehla program sirf login pass print karta hai. Doosra fail par shot ka naam jodta hai. Default ko pass par mat rakhna.
:::

:::qa
Yeh chapter file kyun nahi likhta?
---
Aap pehle line ka shape seekhte ho. Disk par login-fail.png banana is page ka kaam nahi hai. Print naam aur result deta hai. Asli run aapki machine par shot bana sakti hai, aur tab bhi use kholna padta hai. Koi browser start nahi hota. Yeh command output nahi hai.
:::

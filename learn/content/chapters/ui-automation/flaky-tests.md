---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "Flaky test bina product change ke pass aur fail hota hai. Wajah fixed sleep, animation, ya shared data hai. Pehle fail padho."
tags: ["flaky", "shared-data", "sleep"]
code: java
template: concept
---

## Why it matters

Ek hi build kabhi pass ho aur kabhi fail ho to product nahi badla, check hil gayi. Fixed sleep, animation, aur shared data teen aam wajah hain. Interviewer poochta hai ki green rerun product ko theek kyun nahi sabit karta. Asli job mein do checks ek shared counter par jud jaati hain aur doosri check fail ho jaati hai. Is chapter mein koi browser start nahi hota, aur fail pehle padho, rerun baad mein.

## Definition

Flaky test woh check hai jo bina product change ke kabhi pass hoti hai aur kabhi fail. English mein isi hilne ko flaky kehte hain. Product wahi rehta hai. Jo cheez check ke bahar hilti hai, wahi result badalti hai.

Chhota example shared counter hai. Do checks usme ek ek jodti hain, total 2 ho jaata hai, aur print `fail` hai kyunki expected 1 tha. Jab har check apna number rakhe to print `pass` phir `pass` hai. Koi browser start nahi hota.

## How it works

### Product nahi badla

Flaky ka pehla test yeh hai: build same hai, code same hai, result alag hai. Agar product badla hota to dono runs mein wahi naya bug dikhta, ya fix ke baad hamesha pass. Yahan ek run fail hai aur doosra pass, bina commit ke. Iska matlab check ne kisi aur cheez par bharosa kiya. Woh cheez product nahi thi. Is chapter mein koi browser start nahi hota. Numbers source mein hain. Koi command output nahi hai. Print fixed hai, taaki model khud flaky na ho.

Teen aam wajah hain. Fixed sleep kabhi kaafi lamba hota hai aur kabhi nahi. Animation mein element dikhta hai par abhi hil raha hota hai, isliye click purani jagah par padta hai. Shared data mein do checks ek hi number, ek hi row, ya ek hi coupon use karti hain. Pehli check use badal deti hai. Doosri purani value maangti hai aur fail ho jaati hai. Teenon mein product wahi reh sakta hai.

### Shared counter fail kyun hai

Pehla program `shared` ko 0 se shuru karta hai. Pehli check 1 jodti hai. Doosri check phir 1 jodti hai. Total 2 hai. Check yeh maangti thi ki add ke baad number 1 ho, jaise akeli check karti. `shared == 1` jhooth hai, isliye print `fail` hai. Product ne kuch nahi badla. Doosri add ne data badla. Wahi flake hai, clock ke bina, taaki aap use gin sako.

Agar aap turant rerun karo aur is baar counter reset ho jaaye to print pass ho sakta hai. Woh green yeh sabit nahi karta ki product theek hai. Usne yeh dikhaya ki is run mein data saaf tha. Pichhli fail ab bhi sach thi. Usne kaha ki do checks ek number share kar rahi thi. Green rerun us sentence ko mitaata nahi. Isliye bola jaata hai: jo rerun green ho jaaye, woh product ko theek sabit nahi karta.

### Pehle fail padho

Rerun se pehle fail ki line padho. Yahan line `fail` hai aur wajah total 2 hai. Agar aap print mita kar dubara chalao to 2 gayab ho jaata hai. Log ke paas sirf naya pass rehta hai. Ticket band ho jaata hai. Agle din wahi share wapas aata hai. Padhna sasta hai. Rerun mehnga hai jab wajah likhi hi na ho.

Apna number doosra program dikhata hai. `check` ke andar `own` 0 se shuru hota hai, 1 jodta hai, aur 1 se milta hai. Har call naya local hai. Pehli call `pass` hai. Doosri call bhi `pass` hai, kyunki woh pehli wali value nahi dekhti. Dono checks ab share nahi karti. Product phir wahi hai. Farq data ka scope hai. Shared field method ke bahar thi. Own field method ke andar hai.

### Sleep aur animation bhi flake hain

Fixed sleep flake isliye hai kyunki machine ki speed har run par same nahi hoti. Kabhi element sleep ke andar aa jaata hai aur check pass hoti hai. Kabhi baad mein aata hai aur check fail. Product nahi badla. Animation mein button visible hai par abhi slide kar raha hai. Click us box par padta hai jo ab khali hai. Kabhi animation khatam ho chuki hoti hai aur click lag jaata hai. Phir green. Phir se, green product ko theek nahi sabit karta.

In dono ko is lesson ka program clock se nahi dikhata, kyunki clock har run par hil sakti hai. Shared counter wahi baat fixed numbers se dikhata hai. Wajah likho: sleep, animation, ya shared data. Phir us wajah ko hatao. Rerun uske baad ek baar dekho, pehle nahi. Koi browser start nahi hota. Yahan koi sleep call nahi hai.

| | Shared counter | Apna number |
| --- | --- | --- |
| Kya hai | Do checks ek int par jodti hain | Har check apna local rakhti hai |
| Syntax | `shared = shared + 1` do baar | Method ke andar `own = 0` |
| Kab use karo | Is lesson mein fail dikhane ke liye | Jab har check akeli honi chahiye |
| Speed ya memory | Ek int, par total 2 aur fail | Ek int per call, dono pass |
| Common pitfall | Green rerun ko product ka proof maan lena | Field ko method ke bahar chhod dena |

Apna number chuno jab do checks ek doosre ka data na badlein. Shared counter is lesson mein fail hai. Green rerun product ko theek sabit nahi karta.

## Example

Pehla program do baar ek hi counter par jodta hai. Print se pehle guess karo.

```java SharedCount.java run
public class SharedCount {
    public static void main(String[] args) {
        // two checks add to one shared counter, so the expected 1 fails
        int shared = 0;
        shared = shared + 1;
        shared = shared + 1;
        if (shared == 1) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
fail
```

Do adds ke baad `shared` 2 hai. Expected 1 tha, isliye `fail` hai. Product nahi badla. Data share hua. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program har check ko apna number deta hai. Dono lines se pehle guess karo.

```java OwnCount.java run
public class OwnCount {
    static String check() {
        int own = 0;
        own = own + 1;
        if (own == 1) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // each check keeps its own value, so both pass
        System.out.println(check());
        System.out.println(check());
    }
}
```

**Expected output**

```output
pass
pass
```

Har call `own` ko 0 se shuru karti hai aur 1 tak le jaati hai. Dono `pass` hain. Pehli call doosri ko nahi chhedti. Koi browser start nahi hota. Yahi shared counter ka fix hai, rerun nahi.

Khud try karo. Shared counter par teen checks jod do, expected ab bhi 1 ho. Print kya hoga?

:::answer
`fail`. Teen adds total 3 banate hain, aur 3 kabhi 1 nahi hota. Zyada checks share ko aur door le jaati hain. Fix yeh hai ki har check apna number rakhe. Ek green rerun is total ko theek sabit nahi karta.
:::

## Common mistakes

- Fail ko bina padhe turant rerun kar dena.
- Green rerun ko product theek hone ka proof maan lena.
- Fixed sleep ko flake ka ilaaj maan lena. Woh khud wajah hai.
- Do checks ko ek hi counter, row, ya coupon par chhod dena.
- Animation ke dauran click karna aur hilaav ko product bug bol dena.

## Summary

- **Flaky.** Check bina product change ke pass aur fail hoti hai.
- **Teen wajah.** Fixed sleep, animation, aur shared data. Program shared data dikhata hai.
- **Fail.** Do checks ek counter par jodti hain, total 2 hota hai, print `fail` hai.
- **Apna number.** Har check apna 1 rakhti hai, isliye print `pass` phir `pass` hai.
- **Rerun.** Jo rerun green ho jaaye, woh product ko theek sabit nahi karta. Pehle fail padho.

Agla chapter Cross-Browser Checks hai. Wahan ek hi case kai browser names par likha jaata hai.

## Practice

1. Do checks ek shared counter par ek ek jodti hain aur expected 1 hai. Result kya hai, aur product kyun doshi nahi?

:::answer
Print `fail` hai, kyunki total 2 hai. Product nahi badla. Doosri check ne pehli wali value par aur ek jod diya. Green rerun tab pass dikha sakta hai jab counter reset ho. Woh product ko theek sabit nahi karta.
:::

2. Har check apna `own` 0 se shuru kare. Do calls kya print karti hain?

:::answer
`pass` phir `pass`. Har call ka local 1 tak jaata hai aur 1 se milta hai. Doosri call pehli ka number nahi dekhti. Yahi share ka fix hai. Koi browser start nahi hota.
:::

## Interview Q&A

:::qa
Flaky test kya hai?
---
Flaky test woh check hai jo bina product change ke kabhi pass hoti hai aur kabhi fail. Build aur code same rehte hain. Result isliye badalta hai kyunki check ne sleep, animation, ya shared data par bharosa kiya. Product doshi tab hai jab har run wahi fail dikhaye. Ek baar ka hilna abhi flake ki shak hai.
:::

:::qa
Shared counter fail kyun karta hai?
---
Do checks ek hi int par ek ek jodti hain. Pehli ke baad number 1 hai. Doosri use 2 bana deti hai. Check 1 maangti thi, isliye print fail hai. Har check apna local rakhe to dono pass hain. Product dono programs mein same hai. Farq data ke scope ka hai.
:::

:::qa
Green rerun product ko theek kyun nahi sabit karta?
---
Green rerun sirf itna kehta hai ki is run mein check pass hui. Pichhli fail mit-ti nahi. Ho sakta hai counter reset ho gaya ho, animation is baar ruk gayi ho, ya sleep is baar kaafi ho. Pehle fail ki line padho aur wajah likho. Rerun uske baad ek baar dekho. Use proof mat banao.
:::

:::qa
Fixed sleep aur animation flake kyun hain?
---
Machine ki speed har run par same nahi hoti, isliye fixed sleep kabhi element ko pakad leta hai aur kabhi nahi. Animation mein button dikhta hai par hil raha hota hai, aur click purani jagah par padta hai. Kabhi click lag jaata hai. Dono mein product wahi reh sakta hai. Is lesson ka program clock nahi chalata. Shared counter wahi baat fixed numbers se dikhata hai.
:::

---
title: Ride dispatch
slug: ride-hailing
section: system-design
description: Is lesson ki radius mein 12 drivers hain, aur ek car ka lock doosre rider ko 0 de deta hai.
tags: [dispatch, radius, lock]
template: concept
code: java
---

## Why it matters

Ek rider car maangta hai aur aap sheher ke har driver ko nahi ginte. Bina radius aur bina lock ke aap yeh nahi rok sakte ki ek car do riders ko mil jaye. Asli job mein location purani ho sakti hai, isliye radius ek assumption hai. Interviewer poochta hai supply kaun si hai, aur ek car do riders ko kaise nahi milti. Yeh lesson mein radius ke andar 12 drivers hain. Ek car aur do riders hain. Pehla 1 paata hai, doosra 0.

## Definition

Ride dispatch paas ki supply se ek car chunta hai aur use ek rider ke liye lock karta hai. Radius yeh batati hai kin drivers ko ginna hai. Lock yeh rokta hai ki doosra rider wahi car le le. Ranking ka formula is lesson mein nahi hai.

Chhota example yeh hai. `NearbyCount` 12 print karta hai. `OneCar` pehle 1 print karta hai, phir 0. Seats 1 se start hoti hain. Pehla rider car leta hai. Doosra kuch nahi paata. 12 sheher ka total nahi hai.

## How it works

### Radius

`NearbyCount` 12 print karta hai. Yeh un drivers ki ginti hai jo is lesson ki radius ke andar hain. Aap in 12 ko supply maante ho. Poore sheher ki ginti yahan nahi hai. Radius badlo to 12 badal sakta hai. 12 ek measured city nahi hai. Location thodi purani ho to ek driver jo nikal chuka hai ab bhi is 12 mein dikh sakta hai. Yeh radius ki kamzori hai. Isse matching score mat banao.

Aap 12 ko assignment mat samajhna. Itne drivers paas hain, iska matlab yeh nahi ki sab free hain. Free car alag ginti hai. Is lesson mein free car 1 thi, isliye doosra rider 0 lekar laut gaya. Radius sirf supply dikhati hai. Radius 4 ho to print 4 hota. Lock ka rule nahi badalta.

In 12 ke beech aap kaise rank karte ho, yeh is chapter ka claim nahi. Ek asli dispatch service apna formula rakh sakti hai, aur woh formula aapke paas nahi hai. Lesson sirf itna karta hai: supply ki ginti, phir ek lock. Score na ho to bhi do sawal alag rehte hain. Kaun paas hai, aur kisko car mili. Hum yahan kisi company ka ranking algorithm nahi likhte.

### Lock

`OneCar` ek car aur do riders dikhata hai. `seats` 1 se shuru hota hai. Pehla rider `seats > 0` dekhta hai, isliye `first` 1 hai, aur seats 0 ho jata hai. Doosra rider 0 dekhta hai, isliye `second` 0 hai. Print 1 hai, phir 0. Woh ghatao hi lock hai. Bina iske doosra read purane seats pe bhi 1 likh sakta hai, aur ek car ke do riders ho jayenge.

Lock radius ki jagah nahi leta. Radius 12 de sakti hai aur phir bhi ek hi car free ho. Aap 12 mein se ek car chunte ho, phir use lock karte ho. Doosra rider usi car pe 0 paata hai. Woh kisi aur free car ki line mein ja sakta hai. Is lesson mein free car ek hi thi, isliye doosra kuch nahi paata. Radius 4 ho tab bhi `OneCar` 1 phir 0 chhapta hai.

:::diagram
title: One car inside the radius
caption: Lesson ki radius mein 12 drivers hain. Lock akeli free car pehle rider ko deta hai, aur doosra rider bina car ke reh jata hai.
lane: riders | car lock | nearby drivers
:::

| | radius count | assignment lock |
| --- | --- | --- |
| Kya hai | Kaun paas hai | Kisko car milti hai |
| Lesson number | Radius ke andar 12 drivers | 1 car, agle rider ko 0 |
| Kya rokta hai | Is lesson mein poore sheher ka scan | Do riders ka ek car lena |
| Failure | Purani location nikal chuke driver ko gin leti hai | Lock na ho to 1 aur 1 |
| Common pitfall | 12 ko sheher ka total kehna | Radius dekh kar lock chhod dena |

Kaun sa pehle? Pehle radius se supply. Phir ek car pe lock. 12 ranking score nahi hai. 1 aur 0 assignment hai. Dono numbers lesson assumption hain. 4 sirf yeh dikhata hai ki radius badalne se supply badalti hai.

Dobara. Radius 12 drivers rakhti hai. Ek car, do riders. Pehla 1, doosra 0, kyunki seats lock ke baad 0 hai. Bina lock dono 1 le sakte the.

## Example

Pehle supply. Phir lock. Guess yeh hai. Pehle 12, phir 1 aur 0.

```java NearbyCount.java run
public class NearbyCount {
    public static void main(String[] args) {
        // lesson radius holds 12 drivers
        int drivers = 12;
        System.out.println(drivers);
    }
}
```

**Expected output**

```output
12
```

```java OneCar.java run
public class OneCar {
    public static void main(String[] args) {
        // one car, two riders: the second gets nothing after the lock
        int seats = 1;
        int first = seats > 0 ? 1 : 0;
        seats = seats - first;
        int second = seats > 0 ? 1 : 0;
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
1
0
```

`NearbyCount` 12 print karta hai. Yeh radius ke andar ki supply hai, sheher ka total nahi. `OneCar` 1 phir 0 print karta hai. Seats 1 se start hote hain. Pehla rider car leta hai, seats 0, doosra kuch nahi. Ghatao lock hai. Agar dono ne purani seats padh li hoti, dono 1 print kar sakte the. Ek car ke do riders, wahi failure hai. 12 is assignment ko prove nahi karta. Woh alag ginti hai.

Khud try karo. Radius mein 4 drivers hon to `NearbyCount` kya print kare, aur `OneCar` badle?

:::answer
4, kyunki radius badli. `OneCar` phir bhi 1 phir 0 print karega, kyunki lock ek car aur do riders ka hai, drivers ki ginti ka nahi. 12 is lesson ki radius hai. Bina lock dono lines 1 ho sakti thi.
:::

## Common mistakes

- 12 ko poore sheher ka total kehna.
- 12 ko kisi company ka matching score kehna.
- Radius dekh kar lock chhod dena.
- Doosre rider ka 0 bhool kar dono ko 1 dena.
- Purani location ko taza supply kehna.
- Lesson ke 12 ko measured city traffic kehna. 4 bhi wahi rule ka doosra input hai.

## Summary

- **Radius.** Is lesson ki radius 12 drivers rakhti hai, aur wahi supply hai jise aap ginte ho. 4 ek chhota input hai.
- **Lock.** Ek car pe pehla rider 1 paata hai, seats 0 ho jati hain, doosra rider 0 paata hai.
- **Dono alag.** 12 yeh nahi kehta ki car kisko mili. 1 aur 0 yeh kehte hain.
- **Bina lock.** Dono riders purani seats padh kar 1 le sakte hain, aur ek car do ko mil jati hai.
- **Koi formula nahi.** Ranking kisi company ka matching algorithm nahi hai. Lesson supply aur lock dikhata hai.

## Practice

1. Do riders aur ek car. Doosra rider kya paata hai, aur kyun?

:::answer
0. `OneCar` seats ko 1 se 0 kar deta hai jab pehla rider car le leta hai. Doosra `seats > 0` pe fail hota hai. Yahi lock hai. Bina is ghatao ke dono 1 le sakte the. Radius ka 12, ya 4, is line ko nahi badalta.
:::

2. 12 matching score kyun nahi hai?

:::answer
12 un drivers ki ginti hai jo is lesson ki radius ke andar hain. Yeh sheher ka total nahi, aur kisi company ka rank formula nahi. Car kaun lega, yeh lock ke 1 aur 0 se aata hai. Radius 4 karo to print 4 hoga. Assignment ka rule nahi badlega jab tak car ek hai aur riders do hain.
:::

## Interview Q&A

:::qa
Radius 12 kyun print karti hai?
---
`NearbyCount` is lesson ki supply print karta hai. 12 drivers us radius ke andar hain jise aap dekhte ho. Poora sheher is ginti mein nahi hai. Radius badi karo to number badal sakta hai, isliye 12 ek law nahi hai. Radius 4 ho to print 4 hota. Purani location ek nikal chuke driver ko is 12 mein rakh sakti hai. Us nuksan ko matching score mat kehna.
:::

:::qa
Ek car do riders ko kaise nahi milti?
---
`OneCar` seats 1 se shuru karta hai. Pehla rider 1 leta hai aur seats 0 ho jati hain. Doosra rider 0 paata hai. Print 1 hai, phir 0. Ghatao hi lock hai. Agar doosra bhi purani value 1 padh le, dono ko car mil jati hai. Radius 12 is bug ko nahi rokti. Lock alag kadam hai. Drivers 4 hon tab bhi yahi 1 aur 0 rehte hain.
:::

:::qa
Kya yeh kisi company ka matching algorithm hai?
---
Nahi. Ek asli dispatch service drivers ko kisi formula se rank kar sakti hai, aur woh formula is lesson mein nahi hai. Aap yahan do cheezein seekh rahe ho: radius ke andar supply ginna, aur ek car ko ek rider tak lock karna. 12 supply hai. 1 aur 0 assignment hai. 4 sirf radius badalne ka sample hai. Unhe kisi product ke andar ka design mat kehna.
:::

:::qa
Location purani ho to kya toot ta hai?
---
Radius us driver ko gin sakti hai jo ja chuka hai. Supply ki ginti 12 dikhegi jab paas actually kam log hon. Yeh radius ka failure hai. Lock phir bhi ek hi car ko do riders se bachata hai, kyunki seats 1 se 0 hoti hain. Purani location ranking ko sach nahi banati. Lesson mein ranking formula hai hi nahi. 4 drivers wala input bhi isi radius ka doosra number hai, lock nahi.
:::

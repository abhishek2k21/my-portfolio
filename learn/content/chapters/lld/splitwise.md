---
title: "Bill baantna"
slug: splitwise
section: lld
description: "300 ko 3 se baantna 100 hai. 100 ko 3 se baantna 33 hai, remainder 1."
tags: ["split","bill","remainder"]
code: java
---

## Why it matters

Jo split remainder chupke gira de woh paise banata hai ya khota hai. 100 ko 3 se divide sabke liye 33 nahi hai bina bache ke. Class ko share aur remainder bolna hai, aur group ko bolna hai kisne pay kiya.

## Definition

GroupBill.settle share 100 return karta hai jab 300, 3 se divide ho. Main phir kahani ka naam leta hai: A ne 300 pay kiye, B A ko 100 dena hai, C A ko 100 dena hai. A pehle hi pay kar chuka, isliye A, A ko nahi dena. ShareMath integer share aur remainder return karta hai. 300 aur 3 hai share 100 remainder 0. 100 aur 3 hai share 33 remainder 1. Remainder woh rupaya hai jo aapne assign nahi kiya. Use print se hata dena kitab ko unbalanced chhupa deta hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

A ne 300 diye. Teen log baantte hain. B aur C har ek A ko 100 denge.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

300 poora divide hota hai. 100 ko 3 se divide karne pe remainder 1 bachta hai.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

300 / 3 hai 100. share 100 print karo, phir A, B, aur C ki teen sentences. Phir 300 % 3 hai 0, isliye remainder 0. 100 / 3 hai 33 aur 100 % 3 hai 1. Kisi ko woh extra rupaya lena hoga, warna shares 100 pe wapas nahi judte. Yeh file remainder report karti hai. Woh insaan nahi chunti.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Even: share 100, A ne 300 pay kiye, B 100 dena hai, C 100 dena hai. Math: 300 pe remainder 0, 100 pe remainder 1. 33 plus 33 plus 33 hai 99, 100 nahi. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Floating division use karke 33.33 ko settled rupaya kehna.
- Remainder gira kar phir bhi kehna ki bill poori baant gayi.
- A se phir charge karna jab A ne poora bill pay kar diya.
- Extra rupaya kise mile yeh chunna bina yeh kahe ki aapne chuna.

## Summary

- 300 ko 3 se divide karne pe share 100 hai. Remainder 0 hai.
- A ne 300 pay kiye. B aur C har ek A ko 100 denge.
- 100 ko 3 se divide karne pe share 33 remainder 1 hai.
- 33 teen baar 99 hai. Gayab rupaya remainder hai.
- Math remainder report karta hai. Woh use assign nahi karta.

## Practice

1. settle(300, 3) kya print karta hai?

:::answer
share 100.
:::

2. A ko kaun dena hai?

:::answer
B aur C, 100 har ek. A ne 300 pay kiye.
:::

3. 100 ko 3 se baantna kya hai?

:::answer
share 33 remainder 1.
:::

## Interview Q&A

:::qa
Integer division kyun?
---
Is lesson mein rupaya poora number hai. 33.33 is model mein coin ki tarah nahi diya ja sakta.
:::

:::qa
Remainder kis liye hai?
---
Bill ka woh hissa jo abhi kisi ko nahi diya. Use chhupao aur shares galat total judenge. Printed line ek input pe rule hai.
:::

:::qa
A, A ko kyun nahi dena?
---
A ne merchant ko pay kiya. Baaki A ko lautate hain. A ka apna share 300 mein pehle se tha.
:::

:::qa
File kya karne se mana karti hai?
---
Chunna ki kaun sa dost extra rupaya lega. Woh product rule hai jo aapko bolna hai, chhupa modulo nahi.
:::

:::qa
Baad ki class kya hai?
---
Kisne kise pay kiya uska ledger. Share method hisaab rehta hai. Ledger record hai. Printed line ek input pe rule hai.
:::

## Problems

Ab yeh padho. Yeh Java tutorial aur API pages hain classes, interfaces, aur maps ke liye.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)

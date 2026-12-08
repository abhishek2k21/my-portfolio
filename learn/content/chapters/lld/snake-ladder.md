---
title: "Saanp aur seedhi"
slug: snake-ladder
section: lld
description: "Square 14 token ko 7 bhejta hai. 20 se aage ka roll nahi hilta. Square 3, 11 pe chadhta hai."
tags: ["snake","ladder","board"]
code: java
---

## Why it matters

Board ek map hai, ifs ki chain nahi. Square ya to jump karta hai ya nahi. Token roll jodta hai, aakhri square ke paar jaane se mana karta hai, phir board se poochta hai woh square asal mein kahan girta hai. Saanp aur seedhi same tarah ke jump hain, disha alag hai.

## Definition

SnakeBoard head se tail store karta hai. land tail return karta hai jab square key ho, warna square khud. 14, 7 pe jaata hai. 8, 8 rehta hai. JumpPath.step roll jodta hai. Agar yog 20 se bada ho, token nahi hilta. Warna jump map lagta hai. 10 plus 4 hai 14, aur 14, 7 se milta hai. 1 plus 2 hai 3, aur 3, 11 se milta hai. 18 plus 5 hai 23, jo 20 se aage hai, isliye result ab bhi 18 hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

14 se 7 tak saanp. Square 8 pe koi jump nahi.

```java SnakeSlide.java run
class SnakeBoard {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void snake(int head, int tail) {
        jump.put(head, tail);
    }

    int land(int square) {
        Integer next = jump.get(square);
        if (next == null) {
            return square;
        }
        return next;
    }
}

public class SnakeSlide {
    public static void main(String[] args) {
        // Snake head 14 sends the token back to 7. Square 8 has no snake.
        SnakeBoard board = new SnakeBoard();
        board.snake(14, 7);
        System.out.println("14 -> " + board.land(14));
        System.out.println("8 -> " + board.land(8));
    }
}
```

**Expected output**

```output
14 -> 7
8 -> 8
```

10 se roll 4, 14 pe lagta hai aur 7 pe fisalta hai. 1 se roll 2 seedhi se 11 pe jaata hai. 18 se roll 5, 20 paar karta, isliye token rukta hai.

```java TokenMove.java run
class JumpPath {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void link(int from, int to) {
        jump.put(from, to);
    }

    int step(int token, int roll) {
        int raw = token + roll;
        if (raw > 20) {
            return token;
        }
        Integer next = jump.get(raw);
        if (next == null) {
            return raw;
        }
        return next;
    }
}

public class TokenMove {
    public static void main(String[] args) {
        // Roll 4 from 10 hits snake 14 and goes to 7. A roll past 20 stays put.
        JumpPath path = new JumpPath();
        path.link(14, 7);
        path.link(3, 11);
        System.out.println("token " + path.step(10, 4));
        System.out.println("token " + path.step(1, 2));
        System.out.println("token " + path.step(18, 5));
    }
}
```

**Expected output**

```output
token 7
token 11
token 18
```

Saanp wali file sirf land karti hai. Woh roll nahi karti. 14 se 7 banta hai. 8 se 8. Move wali file roll karti hai. token 7, token 11, token 18. Seedhi aur saanp link share karte hain. Disha sirf woh number hai jo aapne store kiya, neeche ya upar.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

14, 7 se milta hai. 8 apne aap se milta hai. 10+4, 14 pe girta hai phir 7. 1+2, 3 pe girta hai phir 11. 18+5 hai 23, mana, token 18 pe rehta hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Saanp aur seedhi ko do classes banana jinhe token ko jaanna pade.
- 20 ke paar jaana aur phir doosre rule se wapas aana.
- Aakhri square check karne se pehle jump lagana.
- Yeh bhoolna ki bina entry wala square normal land hai.

## Summary

- Jump square se square ka map hai. Saanp aur seedhi dono entries hain.
- 14, 7 pe girta hai. 8, 8 pe girta hai.
- 10 plus 4, 7 banta hai kyunki 14 saanp hai.
- 1 plus 2, 11 banta hai kyunki 3 seedhi hai.
- 20 se aage ka roll token ko wahin chhodta hai. Print token 18 hai.

## Practice

1. 14 kahan girta hai?

:::answer
7. Yahi saanp hai.
:::

2. 10 se roll 4 kahan khatam hota hai?

:::answer
7 pe. Raw square 14 hai, phir jump.
:::

3. 18 se roll 5 ka kya hota hai?

:::answer
Token 18 pe rehta hai. 23, 20 se aage hai.
:::

## Interview Q&A

:::qa
Ek map kyun?
---
Token ek sawal poochta hai: yeh square mujhe kahan bhejta hai? Neeche ya upar bhejne ki wajah value hai, doosra type nahi.
:::

:::qa
Overshoot kab check hota hai?
---
Jump se pehle. Jo roll 20 paar kare woh us square ka saanp nahi dekhta jahan aap pahunche hi nahi.
:::

:::qa
Bina entry wala square kya hai?
---
Aap wahin rehte ho. 8, 8 return karta hai. Printed line ek input pe rule hai. Printed line ek input pe rule hai.
:::

:::qa
Kya jump ki chain ho sakti hai?
---
Yeh map stored square return karta hai aur us square ko phir nahi dekhta. Saanp se doosre saanp ke liye woh loop chahiye jo aapne nahi likha.
:::

:::qa
Board ka kaam aur token ka kaam kya hai?
---
Board map ka maalik hai. Token current square aur 20 ke rule ka maalik hai. Printed line ek input pe rule hai.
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

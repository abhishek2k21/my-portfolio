---
title: "Saanp aur seedhi"
slug: snake-ladder
section: lld
description: "Square 14 token ko 7 bhejta hai. 8 pe koi jump nahi. 20 se aage ka roll token ko nahi hilata. Square 3 seedhi se 11 hai."
tags: ["snake", "ladder", "board"]
code: java
template: concept
---

## Why it matters

Snake and Ladder ka board ek simple map hai, alag-alag `if` statements ki lambi chain nahi. Har square ya to kisi doosre square par jump karta hai ya wahin rehta hai, aur har turn par token roll jodkar check karta hai ki woh aakhri square ke paar na nikal jaaye, phir board se puchta hai ki aage kahan jaana hai. Interviewer aksar poochta hai ki saanp aur seedhi ke liye alag classes kyun nahi banayi gayin. Asli design mein link ki direction us number se decide hoti hai jo map mein store hai, kisi alag class type se nahi.

## Definition

Board ek map hai jo ek square ko uske next square se jodta hai—English mein is link ko jump kehte hain. Agar square ke liye map mein entry hai to token wahan chala jaata hai, warna usi square par rehta hai; aur agar dice roll token ko aakhri square se aage le jaaye, to token bilkul nahi hilta.

Chhota example: `14` ka jump `7` par hai, `8` ki koi entry nahi hai isliye woh `8` par hi rehta hai, aur `18` par `5` roll karne se `23` banta hai (jo `20` se bada hai), isliye token `18` par hi ruka rehta hai.

## How it works

### Ek map, do dishaayein

`SnakeBoard` ek `HashMap` mein head se tail ke jumps store karta hai: `snake(14, 7)` `put` karta hai, aur `land(square)` `jump.get(square)` call karta hai. Jab `get` `null` deta hai to `land` square khud return karta hai, aur entry milne par tail return karta hai—isliye `land(14)` `7` aur `land(8)` `8` aata hai (`8` koi error nahi, bas ek normal square hai).

Saanp aur seedhi dono bilkul wahi `put` use karte hain: `14` se `7` neeche ki taraf aur `3` se `11` upar ki taraf jaata hai, aur direction sirf stored numbers se pata chalti hai. Alag `Snake` aur `Ladder` classes banane par token ko check karna padta ki woh kis type par gira, jabki map use seedha next number de deta hai. Ek hi square par doosra `put` purani entry ko replace kar deta hai, isliye ek square par ek hi jump rehta hai.

Kyunki `HashMap` ka iteration order fixed nahi hota, yeh program poora map print nahi karta; balki `get` se ek-ek square puchta hai taaki har run mein output (`14 -> 7` aur `8 -> 8`) bilkul deterministic rahe.

### End check jump se pehle

`JumpPath.step` sabse pehle `raw = token + roll` nikalta hai. Agar `raw > 20` ho, to woh jump map dekhe bina turant `token` return kar deta hai—kyunki `20` aakhri square hai aur `23` board par hai hi nahi, isliye pehle `get(23)` karne se aise square ka jump lag sakta tha jahan token kabhi pahuncha hi nahi.

`raw > 20` check bilkul strict hai: `raw == 20` par token land kar sakta hai (aur agar `20` par entry ho to jump bhi lagega), jabki `18 + 5` `23` hone par `step(18, 5)` `18` return karta hai aur roll waste ho jaata hai—token na aage badhta hai aur na peeche jaata hai.

Baaki do calls dekhein: `10 + 4` `14` hai jo `20` se kam hai, aur `get(14)` se `7` milta hai (`token 7`); `1 + 2` `3` hai, aur `get(3)` se `11` milta hai (`token 11`). Seedhi (`link(3, 11)`) aur saanp (`link(14, 7)`) dono ek hi `link` method se judte hain.

### Ek hop, doosra nahi

`land` aur `step` sirf ek baar `get` call karte hain. Jab `14` par `7` milta hai, to token `7` par hi ruk jaata hai—bhale hi `7` par bhi koi entry kyun na ho, code `get(7)` dubara call nahi karta. Chain jump ke liye loop ya recursion lagana padta, jo yeh file jaan-bujh kar nahi karti; interview mein saaf kaho ki ek lookup ke baad rukna hai.

`SnakeSlide` bina dice roll ke sirf `land` dikhata hai, jabki `TokenMove` roll jodkar `20` ki boundary check karta hai aur ek hop leta hai. Dono `HashMap` use karte hain—pehli file mein method ka naam `snake` hai aur doosri mein `link`, kyunki wahi method saanp aur seedhi dono ko `put` karta hai.

| | Jump square | Plain square |
| --- | --- | --- |
| Kya hai | Map next number rakhta hai | `get` `null` hai |
| Syntax | `jump.put(14, 7)` | `return square` |
| Kab use karo | Saanp ya seedhi ho | Square seedha land ho |
| Speed ya memory | Ek entry, ek `get` | Ek `get`, koi extra object nahi |
| Common pitfall | Doosri hop maan lena | `8` ko error samajhna |

Entry ho to next number chuno. Entry na ho to square khud chuno. `20` ke paar roll pe map dekho hi mat.

## Example

`14` aur `8` kahan girenge? Dono lines output se pehle guess karo.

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

`get(14)` `7` hai, isliye pehli line `14 -> 7` hai. `get(8)` `null` hai, isliye method square khud return karta hai. `8 -> 8` error nahi hai. Yeh file roll nahi jodti.

Ab teen rolls. `10` se `4`, `1` se `2`, `18` se `5`. Teen lines output se pehle guess karo.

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

`10 + 4` `14` hai, jump `7` hai. `1 + 2` `3` hai, jump `11` hai. `18 + 5` `23` hai, jo `20` se bada hai. Method `18` return karta hai. `get(23)` chalta hi nahi. Seedhi aur saanp dono `link` se aaye.

Khud try karo. `step(8, 2)` is path pe kya hai? `10` pe koi link nahi.

:::answer
`10`. `8 + 2` `10` hai. `10` `20` se bada nahi. `get(10)` `null` hai, isliye method `raw` return karta hai. Yeh plain land hai, `8 -> 8` jaisa. Jump tab hota jab `14` ya `3` pe gire.
:::

## Common mistakes

- Saanp aur seedhi ko do classes banana jinhe token ko type poochna pade.
- `20` ke paar nikal kar phir jump lagana. `23` board pe hai hi nahi.
- End check se pehle `get` karna. Token us square pe gaya hi nahi.
- `8` ko missing error maan lena. Bina entry wala square wahi rehta hai.
- `7` pe doosri jump maan lena. Yeh code ek `get` karta hai, chain nahi.

## Summary

- **Ek map.** Head se tail `put` hota hai. `14` `7` deta hai. `8` `8` rehta hai.
- **Disha.** `3` se `11` upar hai aur `14` se `7` neeche. Dono `link` hain, alag class nahi.
- **End pehle.** `raw > 20` pe token nahi hilta. `18 + 5` `23` hai, return `18` hai.
- **Ek hop.** `10 + 4` `14` pe girta hai aur `7` pe rukta hai. `get(7)` nahi hota.
- **Plain square.** `null` ka matlab error nahi. Matlab yahin raho.

Agla chapter Vending machine hai, jahan coin box vend ya cancel se zero pe lautata hai.

## Practice

1. `step(16, 4)` kya return karega jab `20` pe koi link na ho?

:::answer
`20`. `16 + 4` `20` hai. `20 > 20` false hai, isliye token nahi rukta. `get(20)` `null` hai, isliye return `20` hai. `>` barabar ko bahar nahi maanta. `21` hota to token `16` pe rehta, kyunki `21 > 20` true hai aur map dekha nahi jaata.
:::

2. `snake(14, 7)` ke baad `snake(14, 3)` ho. `land(14)` kya hai?

:::answer
`3`. Doosra `put` usi key pe pehli value ko replace kar deta hai. Map ek head pe ek tail rakhta hai. `7` gayab ho jaata hai. Sample aisa doosra put nahi karta. Ek head, ek next square. Doosri entry pehli ko mita deti hai.
:::

## Interview Q&A

:::qa
Saanp aur seedhi alag class kyun nahi?
---
Dono ek hi kaam hain: is square se us square. `14` se `7` neeche hai. `3` se `11` upar hai. `JumpPath.link` dono ko `put` karta hai. Token ko type nahi poochna padta. Woh `get` se next number leta hai, ya square khud. Alag class token ko yeh jaanne pe majboor karegi ki saanp hai ya seedhi. Map woh farak number mein rakhta hai.
:::

:::qa
18 plus 5 token ko 18 pe kyun chhodta hai?
---
`raw` `23` hai. Check `raw > 20` true hai, isliye method purana `token` return karta hai. `jump.get(23)` chalta hi nahi. Token us square pe gaya hi nahi, isliye wahan ka jump lagna jhoot hota. Roll barbaad hota hai. Token piche nahi jaata. `20` barabar hota to check fail hota aur land hota, kyunki operator `>` hai.
:::

:::qa
Square 8 error kyun nahi hai?
---
`land` `get` karta hai. `8` pe entry nahi hai, isliye `next` `null` hai aur method square khud return karta hai. Print `8 -> 8` hai. Missing key ka matlab normal land hai, crash nahi. Jump tab hai jab `put` ho, jaise `14` se `7`. Plain square board ka hissa hai.
:::

:::qa
14 se 7 ke baad 7 pe aur jump kyun nahi?
---
`get(14)` ek baar hota hai aur `7` return hota hai. Method `7` pe dubara `get` nahi karta. Agar `7` pe bhi entry hoti, yeh file use follow nahi karti. Ek hop rule hai. Chain tab hoti jab return pe phir `land` call ho. Woh call yahan nahi hai. `token 7` aakhri square hai is roll ka.
:::

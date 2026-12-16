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

Board ek map hai, alag if ki lambi chain nahi. Square ya to kisi aur square pe jump karta hai, ya wahi rehta hai. Token roll jodta hai, aakhri square ke paar jaane se mana karta hai, phir board se poochta hai woh square kahan girta hai. Interviewer poochta hai saanp aur seedhi alag class kyun nahi. Asli job mein ek link ka direction stored number hai, alag type nahi.

## Definition

Board square se uske next square ka map hai. English mein is link ko jump kehte hain. Entry ho to token wahan jaata hai. Entry na ho to token usi square pe rehta hai. Roll aakhri square se aage nikal jaaye to token hilta hi nahi.

Chhota example: `14` ka jump `7` hai. `8` ka koi entry nahi, isliye `8` rehta hai. `18` pe roll `5` total `23` hai, jo `20` se bada hai, isliye token `18` pe rehta hai.

## How it works

### Ek map, do dishaayein

`SnakeBoard` `HashMap` rakhta hai, head se tail. `snake(14, 7)` `put` karta hai. `land` `jump.get(square)` karta hai. `null` ho to square khud return hota hai. Entry ho to tail return hota hai. `land(14)` `7` hai. `land(8)` `8` hai. `8` error nahi hai. Bina entry wala square normal land hai.

Saanp aur seedhi same `put` hain. `14` se `7` neeche hai. `3` se `11` upar hai. Class ke paas sign nahi hai. Disha woh number hai jo aapne store kiya. Do classes, ek snake aur ek ladder, token ko yeh jaanne pe majboor karti hain ki kaun sa type hai. Map token ko sirf next number deta hai. Doosra `put` usi head pe pehli entry ko replace kar deta hai. Sample ek head pe ek hi link rakhta hai.

`HashMap` iteration ka order fixed nahi hota. Yeh program map ko poora print nahi karta. Woh `get` se ek square maangta hai. Output deterministic rehta hai. Poora map print karoge to order har run badal sakta hai. Isliye lines `14 -> 7` aur `8 -> 8` hain, map ka dump nahi.

### End check jump se pehle

`JumpPath.step` pehle `raw = token + roll` karta hai. `raw > 20` ho to method `token` return karta hai. Jump map us branch pe dekha hi nahi jaata. `20` aakhri square hai. `23` board pe hai hi nahi. Agar aap pehle `get(23)` karo, aap us square ka jump lagaoge jahan token pahuncha hi nahi. Check pehle isliye hai.

`raw > 20` strict hai. `raw == 20` andar jaata hai. `18 + 2` `20` hota aur jump hota agar `20` pe entry ho. Sample yeh roll nahi karta. `18 + 5` `23` hai, isliye `step(18, 5)` `18` return karta hai. Token wahi rehta hai. Roll barbaad hota hai, piche nahi jaata aur aage bhi nahi.

`10 + 4` `14` hai. `14` `20` se bada nahi. `get(14)` `7` hai. Print `token 7` hai. `1 + 2` `3` hai. `get(3)` `11` hai. Print `token 11` hai. Seedhi aur saanp ek hi `link` method se judte hain. `link(14, 7)` aur `link(3, 11)`.

### Ek hop, doosra nahi

`land` aur `step` ek baar `get` karte hain. `14` `7` deta hai. Agar `7` pe bhi koi entry hoti, yeh code use follow nahi karta. Return `7` hai, `get(7)` nahi. Chain alag rule hogi. Is file mein ek hop hai. Interview mein bolo: ek lookup, phir rukna. Doosri jump tab hoti jab method apne return pe dubara `land` call kare. Woh call yahan nahi hai.

`SnakeSlide` roll nahi karta. Woh sirf `land` dikhata hai. `TokenMove` roll jodta hai, end check karta hai, phir ek hop. Dono map `HashMap` hain. Pehli file method ka naam `snake` hai. Doosri file ka naam `link` hai, kyunki wahi method seedhi bhi rakhta hai. Kaam `put` hi hai.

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

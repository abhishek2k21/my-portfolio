---
title: Consistent hashing
slug: consistent-hashing
section: system-design
description: Keys 0 se 9, modulo 4 se modulo 3 pe, 7 keys hilti hain, jabki ring sirf hatne wale node ki 2 keys hilata hai.
tags: [hash, ring]
template: concept
code: java
---

## Why it matters

Fee key har baar machine badalti hai jab aap desk jodte ya hatate ho, to lagbhag har student hilta hai. Interviewer yeh sunna chahta hai ki kitni keys hilti hain, sirf ring ka naam nahi. Asli job mein char counters fee slips rakhte hain, aur ek counter din ke liye band hota hai. Is lesson mein keys 0 se 9 hain. Modulo 4, phir modulo 3, unmein se 7 hilata hai. 100 ka ring, stations 0, 25, 50, aur 75, sirf woh 2 keys hilata hai jo 75 pe point karti thin. Yeh counts assumptions hain. Yeh kisi college app ki naapi hui move nahi hai, aur kisi company ka traffic nahi hai.

## Definition

Modulo key ko key aur node count ke remainder se rakhta hai. Count badlo to zyadatar remainders badal jaate hain. Hash ring har key ko clockwise agle station pe rakhta hai. Station hatao to sirf woh keys chalti hain jo usi station pe point karti thin.

Train ko samajh lo. Modulo har seat ko dobara number deta hai jab ek coach utar jaaye, isliye zyadatar passengers coach badalte hain. Ring stations ka gola hai. Jinka agla stop khula hai, woh baithe rehte hain. Sirf band station ke passengers aage chalte hain.

Chhota example: `ModuloMove` 7 print karta hai. `RingMove` 2 print karta hai.

## How it works

### Modulo

`ModuloMove` keys 0 se 9 tak chalta hai. Key tab hilti hai jab `key % 4` aur `key % 3` alag hon. Keys 0, 1, aur 2 wahi remainder rakhti hain, kyunki dono divisors key se bade hain. Keys 3, 4, 5, 6, 7, 8, aur 9 badalti hain. 10 mein se 7 moves. Key 3 sabse saaf hai: 3 modulo 4 se 3 hai, aur 3 modulo 3 se 0 hai, isliye woh purane node se jaati hai. Program asli slips nahi hilata. Yeh ginta hai ki in das keys mein se kitni desk badalti.

Char nodes aur phir teen nodes is lesson ke hain. Agar 5 se 4 pe giro, remainders dubara chalao. Print 7 sirf 4 phir 3 pe hai, keys 0 se 9 pe. Jo 7 yaad rakhe aur node count badle, woh move galat ginega.

### Ring

`RingMove` das keys ko 100 ke gole pe rakhta hai: 0, 10, 20, 30, 40, 50, 60, 70, 80, aur 90. Stations 0, 25, 50, aur 75 hain. Agla station woh hai jiski clockwise distance sabse chhoti ho. Station key pe ya key se aage ho to distance station minus key hai. Station peeche ho to distance wrap karti hai: station plus 100 minus key. Distance 0 ka matlab hai key usi station pe hai.

Hatne se pehle keys 60 aur 70 station 75 pe point karti hain. Key 60, 75 se 15 steps hai, aur 0 se lambe raaste 40 steps, isliye 75 jeetta hai. Key 70, 75 se 5 steps hai. Key 80 pehle se 0 ke zyada paas hai, wrap 20, 75 se nahi. 75 ke baad stations 0, 25, aur 50 hain. Keys 60 aur 70 ab station 0 leti hain. Baaki har key apna station rakhti hai. Program un farq ko ginta hai aur 2 print karta hai.

Ring ki jeet yahi chhoti move hai. Keemat un do keys ki hai jo hilti hain: woh bhara station chhodti hain aur agle pe girti hain, jo zyada busy ho jaata hai. Is lesson mein har station pe extra points nahi hain. Ek point kaafi hai 2 dekhne ke liye. Shard wala chapter id se desk chun sakta hai. Yeh chapter sirf yeh poochta hai ki desk hatne pe kya hota hai.

:::diagram
title: Band station ki keys hilti hain
caption: Keys 60 aur 70 station 75 pe point karti thin. Station hatne pe sirf woh do keys aage chalkar station 0 pe jaati hain.
lane: key 60 | station 75 | station 0
:::

| | modulo | hash ring |
| --- | --- | --- |
| Kya hai | Key ko node count se divide karke remainder | Gole pe clockwise agla station |
| Syntax | key % 4, phir key % 3 | 100 ke gole pe sabse chhoti wrap distance |
| Kab use karo | Node count fixed rahe | Node hat sake |
| Performance ya memory | 10 mein se 7 keys hilti hain | 10 mein se 2 keys hilti hain |
| Common pitfall | Node hatne pe modulo ko stable maan lena | Ek station band hone pe har key ko hilta samajhna |

Kaun si placement chunein? Modulo jab char counters char hi rahen. Ring jab counter band ho sake, kyunki sirf uski keys chalni chahiye. Print ke saath inputs bolo. Saat keys 0 se 9 hain, 4 nodes se 3. Do keys 60 aur 70 hain, jo station 75 pe point karti thin. Ring ki baaki aath keys wahin rehti hain.

## Example

Prints ka guess: 7, phir 2.

```java ModuloMove.java run
public class ModuloMove {
    public static void main(String[] args) {
        // keys 0..9 move when the node count drops from 4 to 3
        int moved = 0;
        for (int key = 0; key < 10; key++) {
            if (key % 4 != key % 3) moved++;
        }
        System.out.println(moved);
    }
}
```

**Expected output**

```output
7
```

```java RingMove.java run
public class RingMove {
    public static void main(String[] args) {
        // only keys that pointed at the removed node 75 move
        int[] keys = {0, 10, 20, 30, 40, 50, 60, 70, 80, 90};
        int[] nodes = {0, 25, 50, 75};
        int moved = 0;
        for (int key : keys) {
            int before = next(key, nodes);
            int after = next(key, new int[] {0, 25, 50});
            if (before != after) moved++;
        }
        System.out.println(moved);
    }
    static int next(int key, int[] nodes) {
        int best = nodes[0];
        int bestDist = 1000;
        for (int node : nodes) {
            int dist = node >= key ? node - key : node + 100 - key;
            if (dist < bestDist) {
                bestDist = dist;
                best = node;
            }
        }
        return best;
    }
}
```

**Expected output**

```output
2
```

Modulo mein keys 0, 1, aur 2 rehti hain. Baaki saat desk badalti hain. Ring pe band hone se pehle owners yeh hain: 0, 10, aur 20 station 0 ya 25 ki taraf, 30 se 50 station 50 ki taraf, 60 aur 70 station 75 pe, aur 80 aur 90 pehle se 0 pe wrap karti hain. 75 hatao to sirf 60 aur 70 badalti hain, dono station 0 pe. Yahi poori print hai.

Khud try karo. Modulo keys sirf 0, 1, aur 2 hoti to 4 nodes se 3 pe kitni hilti?

:::answer
0. In keys ka remainder 4 pe aur 3 pe same hai. File phir bhi 7 print karti hai, kyunki woh keys 0 se 9 chalti hai. Is sawal mein ring ka 2 nahi badalta.
:::

## Common mistakes

- 7 ko yaad rakhna bina keys 0 se 9 aur 4 se 3 ke drop ke.
- Yeh kehna ki hata hua node har key hilata hai. Is ring pe sirf station 75 ki 2 keys hilti hain.
- Key 80 ko move maan lena. Woh pehle se station 0 pe point karti thi.
- 7 ya 2 ko college desk ki naapi hui migration kehna.
- Har station pe kai points jodna aur phir bhi is file se 2 expect karna.

## Summary

- **Modulo.** Keys 0 se 9, 4 nodes se 3, 7 keys hilti hain.
- **Wahin.** Keys 0, 1, aur 2 wahi remainder rakhti hain, baaki saat hilti hain.
- **Ring.** Stations 0, 25, 50, aur 75 ek 100 ke gole pe hain.
- **Do keys.** Sirf 60 aur 70 station 75 pe thin, isliye wahi do station 0 tak chalti hain.
- **Assumption.** Keys ya stations badlo to prints badalti hain. 7 aur 2 isi input ke hain.

## Practice

1. Kaun si modulo keys hilti hain, aur `ModuloMove` kya print karta hai?

:::answer
Keys 3, 4, 5, 6, 7, 8, aur 9 hilti hain, kyunki unka remainder 4 pe aur 3 pe alag hai. Keys 0, 1, aur 2 rehti hain. Program 7 print karta hai. Inputs keys 0 se 9 hain aur 4 nodes se 3 ka drop hai.
:::

2. Ring keys 80 aur 90 station 75 hatne pe kyun rehti hain?

:::answer
Unka clockwise agla station pehle se 0 hai. Key 80 station 0 tak 20 wrap karti hai, jo 75 se paas hai. Key 90 wrap 10 karti hai. 75 hatane se yeh choice nahi badalti, isliye woh 2 ka hissa nahi hain.
:::

## Interview Q&A

:::qa
Modulo 7 keys kyun hilata hai?
---
`ModuloMove` keys 0 se 9 ke liye `key % 4` ko `key % 3` se compare karta hai. Keys 0, 1, aur 2 wahi remainder rakhti hain. Keys 3 se 9 nahi. Key 3 remainder 3 se remainder 0 pe jaati hai. Changes ki ginti 7 hai. Print is drop ki hai, 4 nodes se 3. Alag node count ko naya loop chahiye.
:::

:::qa
Station 75 hatne pe kaun si ring keys hilti hain?
---
Sirf keys 60 aur 70. Band hone se pehle 60 station 75 se 15 steps hai aur 70 station 75 se 5 steps hai, aur dono station 0 se zyada paas hain. Baad mein stations 0, 25, aur 50 hain, isliye woh do keys station 0 leti hain. Key 80 pehle se 0 pe wrap karti thi. `RingMove` farq ginta hai aur 2 print karta hai.
:::

:::qa
Distance formula kya karti hai?
---
Yeh 100 ke gole pe clockwise steps naapti hai. Station key pe ya key se aage ho to distance station minus key hai. Station peeche ho to distance station plus 100 minus key hai. Sabse chhoti distance jeetti hai. Tie pe array ka pehla station rehta hai, haalanki in keys pe tie nahi hai. Yeh lesson ka ring hai, kisi product ka trace nahi.
:::

:::qa
Modulo kab kaafi hai?
---
Jab node count fixed rahe. Char counters jo char hi rahen `key % 4` rakh sakte hain, aur is lesson mein kuch nahi hilta. Ring tab jagah banata hai jab counter band ho sake, kyunki tab sirf us counter ki keys chalti hain. Yahan woh 2 keys hain, 7 ki jagah. Keemat bhi bolo: station 0 keys 60 aur 70 leta hai aur zyada busy ho jaata hai.
:::

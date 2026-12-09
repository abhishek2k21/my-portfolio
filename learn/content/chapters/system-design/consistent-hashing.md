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

Jo key har baar machine badalti hai jab aap machine jodte ya hatate ho, woh lagbhag har key ko hilati hai. Interviewer yeh sunna chahta hai ki kitni keys hilti hain. Asli job mein pool se ek machine nikalti hai, aur aapko pata hona chahiye kaun si keys copy karni hain. Is lesson mein keys 0 se 9 hain. Modulo 4, phir modulo 3, unmein se 7 hilata hai. 100 ka ring, stations 0, 25, 50, aur 75, sirf woh 2 keys hilata hai jo 75 pe point karti thin. Yeh counts assumptions hain jinhe aap dubara chala sakte ho.

## Definition

Consistent hashing ek tareeka hai yeh chunne ka ki kaun si machine key rakhe, taaki ek machine jodne pe sirf chhota hissa hile. Wahi idea tab dikhta hai jab ek machine chali jaaye: sirf woh keys chalti hain jo usi machine pe point karti thin. Modulo key ko key aur machine count ke remainder se rakhta hai. Count badlo to zyadatar remainders badal jaate hain.

Chhota example: `ModuloMove` 7 print karta hai. `RingMove` 2 print karta hai.

## How it works

### Modulo

`ModuloMove` keys 0 se 9 tak chalta hai. Key tab hilti hai jab `key % 4` aur `key % 3` alag hon. Keys 0, 1, aur 2 wahi remainder rakhti hain, kyunki dono divisors key se bade hain. Keys 3, 4, 5, 6, 7, 8, aur 9 badalti hain. 10 mein se 7 moves. Key 3 sabse saaf hai: 3 modulo 4 se 3 hai, aur 3 modulo 3 se 0 hai, isliye woh purani machine se jaati hai. Program ginta hai ki in das keys mein se kitni machine badalti.

Char machines aur phir teen machines is lesson ki hain. Agar 5 se 4 pe giro, remainders dubara chalao. Print 7 sirf 4 phir 3 pe hai, keys 0 se 9 pe. Ek machine jodna is drop ka ulta hai. Jo hissa hilta hai woh keys hain jinka remainder badalta hai. Is gini hui drop mein woh hissa 7 keys hai, aur 0, 1, aur 2 rehti hain.

### Ring

`RingMove` das keys ko 100 ke gole pe rakhta hai: 0, 10, 20, 30, 40, 50, 60, 70, 80, aur 90. Stations 0, 25, 50, aur 75 hain. Agla station woh hai jiski clockwise distance sabse chhoti ho. Station key pe ya key se aage ho to distance station minus key hai. Station peeche ho to distance wrap karti hai: station plus 100 minus key. Distance 0 ka matlab hai key usi station pe hai.

Hatne se pehle keys 60 aur 70 station 75 pe point karti hain. Key 60, 75 se 15 steps hai, aur 0 se lambe raaste 40 steps, isliye 75 jeetta hai. Key 70, 75 se 5 steps hai. Key 80 pehle se 0 ke zyada paas hai, wrap 20, 75 se nahi. Key 90 station 0 tak wrap 10 karti hai. 75 ke baad stations 0, 25, aur 50 hain. Keys 60 aur 70 ab station 0 leti hain. Baaki har key apna station rakhti hai. Program un farq ko ginta hai aur 2 print karta hai.

Band hone se pehle owners yeh hain. Keys 0, 10, aur 20 station 0 ya 25 ki taraf hain. Keys 30, 40, aur 50 station 50 ki taraf hain. Keys 60 aur 70 station 75 pe hain. Keys 80 aur 90 pehle se 0 pe wrap karti hain. 75 hatao to sirf 60 aur 70 badalti hain. Isi gole pe ek station jodna sirf un keys ko hilayega jo naye station ko paas paayein. Yeh lesson hatane ko ginta hai, aur woh ginti 10 mein se 2 hai. Jo do keys hilti hain woh station 0 pe girti hain, jo zyada busy ho jaata hai. Is lesson mein har station pe ek point hai. Ek point kaafi hai 2 dekhne ke liye.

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

Kaun si placement chunein? Modulo jab machine count fixed rahe. Ring jab machine ja sake ya aa sake, kyunki sirf chhota hissa hilna chahiye. Print ke saath inputs bolo. Saat keys 0 se 9 hain, 4 machines se 3. Do keys 60 aur 70 hain, jo station 75 pe point karti thin. Ring ki baaki aath keys wahin rehti hain.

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

Modulo mein keys 0, 1, aur 2 rehti hain. Baaki saat machine badalti hain: 3, 4, 5, 6, 7, 8, aur 9. Ring pe station 75 hatao to sirf keys 60 aur 70 badalti hain, dono station 0 pe. Key 60 station 75 se 15 steps thi. Key 70 station 75 se 5 steps thi. Key 80 pehle se wrap 20 se station 0 pe thi. Key 90 wrap 10 karti thi. Yahi poori print 2 hai.

Khud try karo. Modulo keys sirf 0, 1, aur 2 hoti to 4 machines se 3 pe kitni hilti?

:::answer
0. In keys ka remainder 4 pe aur 3 pe same hai. File phir bhi 7 print karti hai, kyunki woh keys 0 se 9 chalti hai. Is sawal mein ring ka 2 nahi badalta. Keys 60 aur 70 phir bhi wahi ring keys hain jo hilti hain.
:::

## Common mistakes

- 7 ko yaad rakhna bina keys 0 se 9 aur 4 machines se 3 ke drop ke.
- Yeh kehna ki hata hui machine har key hilati hai. Is ring pe sirf station 75 ki 2 keys hilti hain.
- Key 80 ko move maan lena. Woh pehle se station 0 pe point karti thi, wrap 20. Key 90 wrap 10 karti hai aur woh bhi rehti hai.
- 7 ya 2 ko naapi hui migration kehna. Yeh is input ke counts hain. Key 3 remainder 3 se remainder 0 pe jaati hai.
- Har station pe kai points jodna aur phir bhi is file se 2 expect karna.

## Summary

- **Modulo.** Keys 0 se 9, 4 machines se 3, 7 keys hilti hain. Machine jodna ya hatana zyadatar remainders badal deta hai.
- **Wahin.** Keys 0, 1, aur 2 wahi remainder rakhti hain, aur keys 3 se 9 hilti hain.
- **Ring.** Stations 0, 25, 50, aur 75 ek 100 ke gole pe hain. Keys 0, 10, 20, 30, 40, 50, 60, 70, 80, aur 90 pe hain.
- **Do keys.** Sirf 60 aur 70 station 75 pe thin. Key 60 15 steps door hai aur key 70 5 steps door hai, isliye wahi do station 0 tak chalti hain.
- **Assumption.** Keys ya stations badlo to prints badalti hain. 7 aur 2 isi input ke hain. Key 80 wrap 20 karti hai aur rehti hai.

Agla chapter load balancer hai: ek aisa front door jo requests ko machines pe phailata hai.

## Practice

1. Kaun si modulo keys hilti hain, aur `ModuloMove` kya print karta hai?

:::answer
Keys 3, 4, 5, 6, 7, 8, aur 9 hilti hain, kyunki unka remainder 4 pe aur 3 pe alag hai. Keys 0, 1, aur 2 rehti hain. Program 7 print karta hai. Inputs keys 0 se 9 hain aur 4 machines se 3 ka drop hai. Key 3 remainder 3 se remainder 0 pe jaati hai.
:::

2. Ring keys 80 aur 90 station 75 hatne pe kyun rehti hain?

:::answer
Unka clockwise agla station pehle se 0 hai. Key 80 station 0 tak 20 wrap karti hai, jo 75 se paas hai. Key 90 wrap 10 karti hai. 75 hatane se yeh choice nahi badalti, isliye woh 2 ka hissa nahi hain. Keys 60 aur 70 hilti hain, kyunki 60 station 75 se 15 steps hai aur 70 station 75 se 5 steps hai.
:::

## Interview Q&A

:::qa
Modulo 7 keys kyun hilata hai?
---
`ModuloMove` keys 0 se 9 ke liye `key % 4` ko `key % 3` se compare karta hai. Keys 0, 1, aur 2 wahi remainder rakhti hain. Keys 3, 4, 5, 6, 7, 8, aur 9 nahi. Key 3 remainder 3 se remainder 0 pe jaati hai. Changes ki ginti 10 mein se 7 hai. Print is drop ki hai, 4 machines se 3. 5 machines se 4 ka drop naya loop maangta hai. Ek machine jodna isi tarah ka remainder change hai.
:::

:::qa
Station 75 hatne pe kaun si ring keys hilti hain?
---
Sirf keys 60 aur 70. Band hone se pehle 60 station 75 se 15 steps hai aur 70 station 75 se 5 steps hai, aur dono station 0 se zyada paas hain. 60 se 0 tak lamba raasta 40 steps hai, isliye hatne se pehle 75 jeetta hai. Baad mein stations 0, 25, aur 50 hain, isliye woh do keys station 0 leti hain. Key 80 pehle se wrap 20 se 0 pe thi. `RingMove` farq ginta hai aur 2 print karta hai.
:::

:::qa
Distance formula kya karti hai?
---
Yeh 100 ke gole pe clockwise steps naapti hai. Station key pe ya key se aage ho to distance station minus key hai. Station peeche ho to distance station plus 100 minus key hai. Sabse chhoti distance jeetti hai. Tie pe array ka pehla station rehta hai, haalanki in keys pe tie nahi hai. Key 70 station 75 se 5 steps hai. Key 90 station 0 tak wrap 10 karti hai. Yeh lesson ka ring hai, aur aap ise dubara chala sakte ho.
:::

:::qa
Modulo kab kaafi hai?
---
Jab machine count fixed rahe. Char machines jo char hi rahen `key % 4` rakh sakti hain, aur us fixed count pe is lesson mein kuch nahi hilta. Ring tab jagah banata hai jab machine ja sake ya aap ek jod do, kyunki tab sirf chhota hissa chalta hai. Yahan hatana 7 ki jagah 2 keys hilata hai. Station 0 keys 60 aur 70 leta hai aur zyada busy ho jaata hai. Baaki aath keys rehti hain, 80 wrap 20 ke saath aur 90 wrap 10 ke saath.
:::

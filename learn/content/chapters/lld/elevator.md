---
title: "Ek lift"
slug: elevator
section: lld
description: "Press 3 floor ko 0 se 3 le jaata hai. Press 9 reject hai aur floor nahi hilta. Direction up, down, ya stay hai."
tags: ["elevator", "shaft", "direction"]
code: java
template: concept
---

## Why it matters

Elevator interview aksar bahut jaldi multi-lift scheduler par chala jaata hai, jabki pehle ek single shaft ke paas apna floor, legal range, aur direction hona zaroori hai. Agar `5` floor wali building mein `press` floor ko `9` set kar de, to baad ka saara schedule galat state par chalega. Interviewer aksar poochta hai ki reject hone ke baad lift kis floor par hai. Asli systems mein range check hamesha assignment se pehle hota hai, aur direction ko alag field mein store karne ke bajaye har call par compute kiya jaata hai.

## Definition

Ek lift shaft sirf apni valid range ke andar ke floors par hi move karta hai—English mein is limit ko shaft range kehte hain. Is program mein range `0` se `5` inclusive hai; iske bahar ka koi bhi target `reject` return karta hai aur `floor` ko bilkul nahi chhuta.

Chhota example: `press(3)` `from 0 to 3` deta hai, `press(9)` `reject 9` deta hai aur floor `3` par hi rehta hai, aur jab floor pehle se `1` ho tab `call(1)` `stay 1 1` deta hai, error nahi.

## How it works

### Default floor 0 hai, aur check pehle hai

`ShaftLift.floor` ek `int` instance field hai jise constructor set nahi karta. Java mein instance `int` automatically `0` se shuru hota hai (local variable ki tarah explicitly assign karna zaroori nahi hota), isliye pehli call bina `floor = 0` likhe `0` se shuru hoti hai.

`press` ke andar sabse pehle `target < 0 || target > 5` check hota hai: agar true ho to yeh turant `"reject " + target` return kar deta hai aur `floor = target` nahi chalta; agar false ho to `from` purana floor save karta hai, `floor = target` update hota hai, aur `"from " + from + " to " + floor` return hota hai. Check pehle rakhne se illegal target kabhi `floor` ko kharab nahi kar sakta—agar aap pehle assign aur baad mein check karo, to `press(9)` floor ko `9` kar dega jabki line `reject` bolegi.

`main` mein `press(3)` range ke andar hai, isliye `from 0 to 3` print hota hai aur floor `3` ban jaata hai. Uske baad `press(9)` reject branch mein jaakar `reject 9` print karta hai aur `floor` `3` par hi rehta hai. Kyunki check `< 0` aur `> 5` hai, `0` aur `5` dono valid hain, jabki `-1`, `6`, aur `9` reject hote hain.

### Direction do numbers se nikalta hai

`CallLift.call` bhi pehle wahi range check karta hai, phir direction ko field banane ke bajaye ek local string mein nikalta hai: `target > floor` par `"up"`, `target < floor` par `"down"`, aur barabar hone par `"stay"`. Phir `from` save karke `floor = target` set hota hai aur `dir + " " + from + " " + floor` return hota hai.

`main` ko trace karein: `0` se `call(4)` par `4 > 0` hone se `up 0 4` milta hai; phir `call(1)` par `1 < 4` hone se `down 4 1` milta hai; aur aakhir mein `call(1)` par dono barabar hone se `stay 1 1` milta hai. Jis floor par lift pehle se khadi hai wahi dabana koi error nahi hai—`stay` batata hai ki valid range ke andar zero movement hui, jabki `reject` ka matlab hai target `0..5` ke bahar tha.

Direction ko field na banane se woh doosra conflicting fact nahi banta. Agar direction field hota aur reject path use update karna bhool jaata, to lift hile bina bhi `"up"` memory mein atka reh sakta tha. Har call par local string compute karne se sirf `floor` hi single source of truth rehta hai.

### Ek shaft pehle, scheduler baad mein

Do lifts, request queue, aur nearest-car logic tabhi kaam ke hain jab ek single shaft galat floor par na ja sake. Is chapter mein sirf ek object hai jiska state `floor` hai, valid range `0` se `5` hai, aur direction sirf output ke liye calculate hota hai.

`PressFloor` direction ke bajaye `from` aur `to` dikhata hai, jabki `LiftCall` `up`, `down`, aur `stay` jodta hai. Dono mein range check bilkul same hai aur floor `0` se shuru hota hai—dono ko alag classes mein isliye rakha gaya hai taaki pehli file sirf reject dikhaye aur doosri direction.

| | Range ke andar | Range ke bahar |
| --- | --- | --- |
| Kya hai | Floor naya target banta hai | Floor purana rehta hai |
| Syntax | `floor = target`, phir from aur to | `"reject "` + target |
| Kab use karo | `0` se `5`, `3` aur `4` samet | `9`, ya `0` se neeche |
| Speed ya memory | Ek compare, ek assign | Ek compare, assign nahi |
| Common pitfall | `stay` ko error maan lena | Pehle assign, phir check, floor `9` ho |

Check pass ho to assign karo. Check fail ho to `reject` do aur floor chhodo. Direction ko field mat banao.

## Example

Shaft `0` se shuru hota hai. `press(3)` aur `press(9)` kya bolenge? Dono lines output se pehle guess karo.

```java PressFloor.java run
class ShaftLift {
    int floor;

    String press(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        int from = floor;
        floor = target;
        return "from " + from + " to " + floor;
    }
}

public class PressFloor {
    public static void main(String[] args) {
        // Press floor 3 from the ground. Floor 9 is outside this shaft.
        ShaftLift lift = new ShaftLift();
        System.out.println(lift.press(3));
        System.out.println(lift.press(9));
    }
}
```

**Expected output**

```output
from 0 to 3
reject 9
```

`3` range mein hai. `from` `0` hai, phir floor `3` hota hai. `9` `> 5` hai. Method return kar deta hai. `floor = target` chalta hi nahi. Floor `3` rehta hai, chahe doosri line sirf `reject 9` bole.

Ab direction. `4`, phir `1`, phir wahi `1`. Teen lines output se pehle guess karo.

```java LiftCall.java run
class CallLift {
    int floor;

    String call(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        String dir = target > floor ? "up" : target < floor ? "down" : "stay";
        int from = floor;
        floor = target;
        return dir + " " + from + " " + floor;
    }
}

public class LiftCall {
    public static void main(String[] args) {
        // Up to 4, then down to 1. The same floor is a stay.
        CallLift lift = new CallLift();
        System.out.println(lift.call(4));
        System.out.println(lift.call(1));
        System.out.println(lift.call(1));
    }
}
```

**Expected output**

```output
up 0 4
down 4 1
stay 1 1
```

`4 > 0` hai, isliye `up`, phir floor `4`. `1 < 4` hai, isliye `down`, phir floor `1`. Teesri call same number hai. Na up, na down. `stay 1 1` hai. Yeh reject nahi hai. `1` range mein hai.

Khud try karo. Floor `3` hai aur `press(5)` ho. Line kya hogi, aur `press(9)` uske baad floor kya chhodega?

:::answer
`from 3 to 5`. `5` `> 5` nahi hai, isliye assign hota hai. Uske baad `press(9)` `reject 9` hai. Assignment nahi hoti. Floor `5` rehta hai, `9` nahi banta. `5` top hai aur legal hai. `6` reject hota.
:::

## Common mistakes

- `floor = target` check se pehle likhna, taaki `9` reject ke bawajood floor ban jaaye.
- Direction ko field rakhna aur reject path pe use update karna bhoolna.
- `stay` ko error maan lena. Same floor range ke andar hai.
- `5` ko bahar maan lena. Check `> 5` hai, `>= 5` nahi.
- Do lifts ka scheduler likhna jab ek shaft abhi `9` ko rokta nahi.

## Summary

- **Range.** Floor `0` se `5` hai. Instance `int` `0` se shuru hota hai.
- **Press 3.** `from 0 to 3` floor ko `3` karta hai. `press(9)` `reject 9` hai aur floor `3` rehta hai.
- **Check pehle.** Illegal branch `floor = target` chalti hi nahi.
- **Direction.** `up`, `down`, aur `stay` do numbers se nikalte hain. Woh field nahi hain.
- **Stay.** `call(1)` jab floor `1` ho `stay 1 1` hai. Yeh reject nahi hai.

Agla chapter Splitwise hai, jahan bill ka share aur remainder dono print hote hain.

## Practice

1. Nayi `ShaftLift` pe `press(0)` kya return karega? Floor pehle se `0` hai.

:::answer
`from 0 to 0`. `0` `< 0` nahi hai aur `> 5` nahi hai, isliye reject nahi. `from` `0` hai aur assign `0` hi likhta hai. Yeh stay jaisa same floor hai, lekin `PressFloor` shabd `stay` nahi bolta. Woh from aur to bolta hai. `LiftCall` isi case pe `stay 0 0` kehta.
:::

2. `call(6)` floor `1` pe kya karega, aur direction kyun nahi niklega?

:::answer
`reject 6`. `6 > 5` hai, isliye method return kar deta hai. `dir` wali line uske baad hai, woh chalti hi nahi. Floor `1` rehta hai. Up, down, ya stay tab bante hain jab target range mein ho. Bahar ka number direction ka sawal hai hi nahi.
:::

## Interview Q&A

:::qa
Reject ke baad floor 3 pe kyun rehta hai?
---
`press(3)` floor ko `3` kar deta hai, kyunki `3` range mein hai. `press(9)` `target > 5` paata hai aur `"reject 9"` return karta hai. `floor = target` us if ke andar nahi hai. Agar assign pehle hota, floor `9` ban jaata aur reject jhoot hota. Building `5` pe khatam hai. Illegal target field ko chhuta nahi.
:::

:::qa
Direction field kyun nahi hai?
---
Shabd is call ke do numbers se banta hai. `target > floor` up hai, `target < floor` down hai, warna stay. Woh local string hai. Method ke baad sirf `floor` bachta hai. Agar direction field ho, reject path use update karna bhool sakti hai aur shabd `up` reh jaata hai jab floor hila nahi. Ek fact, floor, do sources se behtar hai.
:::

:::qa
stay aur reject mein kya farak hai?
---
`stay 1 1` ka matlab target range mein hai aur floor ke barabar hai. Assign hota hai, number wahi rehta hai. Yeh error nahi hai. `reject 9` ka matlab target `0` se `5` ke bahar hai. Assign hota hi nahi. User ne wahi floor dabaya jahan cabin hai, to stay. User ne building ke bahar ka floor dabaya, to reject.
:::

:::qa
0 aur 5 legal kyun hain, 9 kyun nahi?
---
Check `target < 0 || target > 5` hai. `0` aur `5` dono comparisons false hain, isliye andar jaate hain. `5` top floor hai, bahar nahi. `9` `> 5` hai, isliye reject. `-1` bhi reject hota, kyunki woh `0` se chhota hai. Sample `9` dikhata hai. Barabar wala end shamil hai, kyunki operator `>` hai, `>=` nahi.
:::

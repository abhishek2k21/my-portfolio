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

Lift ka interview jaldi scheduler ban jaata hai, jabki ek shaft ke paas floor, legal range, aur is call ka direction hai. Agar press floor ko `9` kar de jab building `5` pe khatam hoti hai, baad ka schedule jhoot floor pe chalega. Interviewer poochta hai reject ke baad floor kahan hai. Asli job mein range check assignment se pehle hota hai. Direction alag field nahi hota jo update bhool jaaye.

## Definition

Ek shaft sirf un floors pe jaata hai jo uski range mein hon. English mein is hadd ko shaft range kehte hain. Is program mein range `0` se `5` hai, dono end shamil. Bahar ka target `reject` hai aur `floor` assign nahi hota.

Chhota example: `press(3)` `from 0 to 3` deta hai. `press(9)` `reject 9` deta hai. Floor `3` pe rehta hai. `call(1)` jab floor `1` ho to `stay 1 1` hai, error nahi.

## How it works

### Default floor 0 hai, aur check pehle hai

`ShaftLift.floor` ek `int` field hai. Constructor use set nahi karta. Instance `int` `0` se shuru hota hai. Local variable aisa nahi karta. Woh assign maangta hai. Isliye pehli line ka `from` `0` hai, bina `floor = 0` likhe.

`press` pehle `target < 0 || target > 5` dekhta hai. True ho to `"reject "` + target return hota hai. `floor = target` us branch mein hai hi nahi. False ho to `from` purana floor pakadta hai, phir `floor = target`, phir `"from "` + from + `" to "` + floor. Order isliye hai taaki illegal target floor ko chhue hi nahi. Agar aap pehle assign karo aur phir check karo, `press(9)` floor ko `9` kar dega aur `reject` jhoot hoga. Building `5` pe khatam hai. Floor `9` ek aisi jagah hai jahan cabin hai hi nahi.

`main` `press(3)` karta hai. `3` range mein hai. Line `from 0 to 3` hai. Floor ab `3` hai. `press(9)` reject hai. Assignment nahi hoti. Floor `3` rehta hai. Sample doosri line ke baad floor print nahi karta. Rule yahi hai: reject branch field ko nahi likhti. `0` aur `5` legal hain, kyunki check `< 0` aur `> 5` hai, barabar nahi. `6` aur `-1` reject hain. Sample `9` dikhata hai.

### Direction do numbers se nikalta hai

`CallLift.call` wahi range check pehle karta hai. Legal target pe direction ek local string hai, field nahi. `target > floor` ho to `up`. `target < floor` ho to `down`. Warna `stay`. Phir `from` save hota hai, `floor = target` hota hai, aur return `dir + " " + from + " " + floor` hai.

`call(4)` floor `0` se: `4 > 0`, isliye `up 0 4`. Floor ab `4` hai. `call(1)`: `1 < 4`, isliye `down 4 1`. Floor ab `1` hai. `call(1)`: `1` na bada hai na chhota, isliye `stay 1 1`. Assign `floor = 1` dubara hota hai. Number wahi rehta hai. Stay error nahi hai. User ne wahi floor dabaya jahan cabin hai. Print yeh kehti hai ki move ki lambai zero hai. Reject alag hai. Reject range ke bahar hai. Stay range ke andar same floor hai.

Direction field isliye nahi kyunki woh doosra fact ban jaata hai. Reject path use update karna bhool sakti hai, aur shabd `up` reh jaata hai jab floor hila hi nahi. Local string is call ke do numbers se banti hai aur method ke baad gayab ho jaati hai. Jo bachta hai woh sirf `floor` hai. Agli call phir se shabd nikalti hai. Do sources nahi hain jo disagree kar sakein.

### Ek shaft pehle, scheduler baad mein

Do lifts, queue, aur nearest-car tab kaam ke hain jab ek shaft jhoot floor pe na jaaye. Yeh chapter ek object rakhta hai. `floor` uska fact hai. Range `0` se `5` hai. Direction print ka hissa hai, stored state nahi. Agar aap direction ko field banaoge to har return path, reject samet, use likhe. Ek path chhootega to print jhoot hogi. Compute karna us bug ko method ke bahar hi nahi aane deta.

`PressFloor` direction nahi bolta. Woh from aur to bolta hai. `LiftCall` shabd jodta hai. Dono ka range check same hai. Alag class isliye hai taaki pehli file sirf reject dikhaye, aur doosri file up, down, aur stay dikhaye. Floor dono mein `0` se shuru hota hai.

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

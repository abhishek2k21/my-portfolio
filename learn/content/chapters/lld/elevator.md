---
title: "Ek lift, ek shaft"
slug: elevator
section: lld
description: "Lift floor 0 se 3 jaati hai, floor 9 reject hota hai, aur up, down, stay alag lines hain."
tags: [elevator, floor, lld]
---

## Introduction

Lift ka version one ek shaft hai jisme floors 0 se 5 hain. Shuru floor 0 hai. press(3) line from 0 to 3 deta hai aur floor 3 ho jata hai. press(9) reject 9 deta hai, floor nahi badalta. Doosra program direction dikhata hai: up 0 4, down 4 1, stay 1 1. Yeh Google ke office ki lift ka live controller nahi hai. Numbers lesson ke hain. Do lifts, weight sensor, aur door timer version two hain. Abhi ek car, ek integer floor.

Class ShaftLift floor rakhti hai aur press target check karti hai. 0 se 5 ke andar hone pe from aur to print hote hain. Bahar hone pe reject, aur field same rehti hai. CallLift wahi range use karti hai aur up, down, ya stay jodti hai. Edge current floor dubara dabana stay hai, move nahi. Edge doosra range ke bahar ka number hai jo floor ko chhedta nahi. Agar reject pe bhi floor 9 ho jaye to shaft toot gaya.

## 1. Range

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Range
subtitle: Jaise Google floors 0 se 5 dikhaye
nodes: Low | High | Out
captions: 0 | 5 | 9
pill: ok | focus
step: 1. Low | 0 allowed hai. | focus: 0
step: 2. High | 5 allowed hai. | focus: 1
step: 3. Out | 9 allowed nahi. | focus: 2
:::

Requirement: a person presses a floor and the lift moves if that floor exists. Class lift, method press. Floors 0, 1, 2, 3, 4, 5. Yeh Google ke building floor count nahi hai. 0 ground hai is lesson mein. Negative floor reject hai, 6 bhi reject hai. Range requirement mein likho, code mein magic number akele mat chhodo bina bolen.

### 1.1 0 se 5

:::steps
title: 0 se 5
subtitle: Jaise Google aur 0 se 5
nodes: Low | High | Out
captions: 0 | 5 | 9
pill: ok | focus
step: 1. Low | 0 allowed hai. | focus: 0
step: 2. High | 5 allowed hai. | focus: 1
step: 3. Out | 9 allowed nahi. | focus: 2
:::

Dry run boundaries: press(0) jab floor 0 ho to stay jaisa move hai, from 0 to 0. press(5) from 0 to 5 hoga agar start 0 hai. press(9) reject. Program pehli call 3 hai, 0 aur 5 paper pe hain. Edge off-by-one hai. Agar check target > 5 ki jagah target >= 5 ho to floor 5 reject ho jayega, jo shaft ka top hai. Top allowed hona chahiye. Google jaisi campus building ka real top yahan guess mat karo. Lesson top 5 hai.

Negative ka dry run press(-1) reject -1 hona chahiye, floor 0 pe rahe. Program yeh call nahi karta. Edge negative ko neeche ki building samajh lena hai. Version one mein basement nahi hai. Interview mein bolo the range is closed at both ends, 0 and 5 included, and anything else is reject. Open range alag hota. Yahan closed hai.

### 1.2 Ek car

:::steps
title: Ek car
subtitle: Jaise Google aur Ek car
nodes: Car | Floor | Button
captions: one | integer | press
pill: ok | focus
step: 1. Car | Ek hi lift hai. | focus: 0
step: 2. Floor | State ek integer hai. | focus: 1
step: 3. Button | press us integer ko badalta hai. | focus: 2
:::

Do lifts version two hain. Dry run ek floor field hai. Edge abhi se List of cars bana dena aur pehli car ko bhool jana. Google jaisi office mein kai lifts hoti hain. Lesson ek car se direction saaf rakhta hai. Jab do cars hon, har car ka apna floor hoga. Shared ek floor do cars ko ek hi jagah khada kar dega, jo jhoot hai.

Door aur weight is trace mein nahi. Dry run move tabhi hota hai jab floor allowed ho, door ki baat nahi. Edge door closed ka flag jodna aur use update na karna. Phir do sach ho jayenge. Version one door nahi jaanta. Bolo door is version two. Pehle from aur to sahi karo.

## 2. Press

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Press
subtitle: Jaise Google 0 se 3, 9 reject dikhaye
nodes: Start | Move | Reject
captions: floor 0 | to 3 | 9 stays out
pill: ok | focus
step: 1. Start | Floor 0 hai. | focus: 0
step: 2. Move | 3 allowed hai, floor 3 ho jata hai. | focus: 1
step: 3. Reject | 9 bahar hai, floor 3 rehta hai. | focus: 2
:::

PressFloor do lines print karta hai: from 0 to 3, phir reject 9. Pehli call floor ko 3 karti hai. Doosri call floor ko 9 nahi karti. Yeh Google ka elevator log nahi hai. Trace ka point yeh hai ki reject state ko na chhede. Agar doosri line ke baad floor 9 hota to check late hai.

### 2.1 3 phir 9

:::steps
title: 3 phir 9
subtitle: Jaise Google aur 3 phir 9
nodes: Start | Move | Reject
captions: floor 0 | to 3 | 9 stays out
pill: ok | focus
step: 1. Start | Floor 0 hai. | focus: 0
step: 2. Move | 3 allowed hai, floor 3 ho jata hai. | focus: 1
step: 3. Reject | 9 bahar hai, floor 3 rehta hai. | focus: 2
:::

Dry run padho. from 0 to 3 ka matlab purana floor 0 save hua, phir field 3 hui, phir string bani. reject 9 ka matlab check fail hua aur field assign nahi hui. Edge assign pehle aur check baad mein. Tab reject ke bawajood floor 9 ho jayega aur agla press from 9 se shuru hoga, jo shaft ke bahar hai. Program check pehle karta hai. Interview mein order bolo: validate, then assign. Google jaisi building ka button bhi invalid floor ignore karta hai. Yahan wahi idea ek if hai.

from aur to dono chahiye. Dry run sirf to 3 hota to aap start bhool sakte. Edge message mein sirf target print karna. Caller ko pata nahi chalega lift kahan thi. Isliye dono numbers hain. 0 lesson ka start hai, koi ground floor survey nahi. Agli call isi updated floor se chalegi. Program doosri call reject hai, isliye floor 3 pe ruk jata hai. Paper pe press(5) uske baad from 3 to 5 hoga.

Yeh program floor 3 tak jaata hai aur floor 9 ko reject karta hai.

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

### 2.2 Check ka order

:::steps
title: Check ka order
subtitle: Jaise Google aur Check ka order
nodes: Read | Test | Write
captions: old floor | range | new floor
pill: ok | focus
step: 1. Read | Purana floor save karo. | focus: 0
step: 2. Test | Target range mein hai ya nahi. | focus: 1
step: 3. Write | Sirf pass pe field likho. | focus: 2
:::

Order dry run: read 0, test 3, write 3, print. Phir read 3, test 9, print reject, no write. Edge test ke andar hi write chhupa dena, jaise method jo hamesha field badal de aur kabhi kabhi string reject de. Output reject ho aur state galat ho. Test ko state se alag assert karo. Floor field ko print karne ka tarika agla press hai. Reject ke baad press(1) from 3 to 1 hona chahiye, from 9 to 1 nahi.

Return string hi state ka proof hai is program mein. Dry run do println hain. Edge boolean return karna aur floor side se dekhna. Caller ko from aur to chahiye. Boolean sirf if ke andar hai. Google jaisi app screen pe floor number dikhati hai. Lesson wahi number string mein rakhta hai. Alag getter version two ho sakta hai. Abhi message kaafi hai.

## 3. Direction

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Direction
subtitle: Jaise Google up, down, aur stay dikhaye
nodes: Up | Down | Stay
captions: 0 to 4 | 4 to 1 | 1 to 1
pill: ok | focus
step: 1. Up | 4, 0 se bada hai, isliye up. | focus: 0
step: 2. Down | 1, 4 se chhota hai, isliye down. | focus: 1
step: 3. Stay | 1, 1 ke barabar hai, isliye stay. | focus: 2
:::

LiftCall teen lines print karta hai: up 0 4, down 4 1, stay 1 1. Direction target aur current ke compare se banta hai, alag enum file se nahi. Yeh Google ka dispatch algorithm nahi hai. Stay tab hai jab target current ke barabar ho. Reject range ke bahar hai, stay range ke andar same floor hai. Dono ko ek shabd mat do.

### 3.1 Teen shabd

:::steps
title: Teen shabd
subtitle: Jaise Google aur Teen shabd
nodes: Up | Down | Stay
captions: 0 to 4 | 4 to 1 | 1 to 1
pill: ok | focus
step: 1. Up | 4, 0 se bada hai, isliye up. | focus: 0
step: 2. Down | 1, 4 se chhota hai, isliye down. | focus: 1
step: 3. Stay | 1, 1 ke barabar hai, isliye stay. | focus: 2
:::

Dry run step by step. Start 0. call(4): 4 > 0, dir up, floor 4, line up 0 4. call(1): 1 < 4, dir down, floor 1, line down 4 1. call(1): 1 == 1, dir stay, floor 1, line stay 1 1. Edge stay ko move bolna. Floor nahi badla, phir bhi koi animation chala dena jhoot hai. Program stay print karta hai taaki same button dikhe. Google jaisi building mein same floor ka button light ho sakta hai. Lesson light nahi, shabd stay hai.

Reject is program ki teesri line nahi hai. call(9) reject 9 hona chahiye aur direction up ya down nahi, kyunki move hua hi nahi. Dry run 9 ko chhodta hai taaki teen direction saaf dikhein. Edge reject ko down bol dena kyunki 9 bada hai. 9 range mein nahi, compare se pehle return. Interview mein order bolo: range first, then compare. Ulta order invalid floor ko up dikha dega.

Yeh program up, down, aur stay teen direction print karta hai.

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

### 3.2 Compare

:::steps
title: Compare
subtitle: Jaise Google aur Compare
nodes: Greater | Less | Equal
captions: up | down | stay
pill: ok | focus
step: 1. Greater | Target bada ho to up. | focus: 0
step: 2. Less | Target chhota ho to down. | focus: 1
step: 3. Equal | Barabar ho to stay. | focus: 2
:::

Teen branches exhaustive hain integers pe. Dry run teeno ko chhuta hai: greater, less, equal. Edge ek branch gayab. Agar equal ko up mein jod do, target > floor ki jagah target >= floor, to stay line up 1 1 ban jayegi. Same floor ko move kehna galat hai. Test mein teeno lines rakho. Ek line gayab ho to woh branch ka bug chhup jayega. Google jaisi app analytics alag rakhti hai. Lesson teen println rakhta hai.

Direction string hai, enum nahi, taaki output seedha dikhe. Dry run up, down, stay. Edge typo ups. Caller switch toot jayega. Constants ek jagah rakho agar version two mein enum aaye. Abhi teen literals test se match karte hain. Unhe rename karoge to expected badlega. Chup chaap UP mat likh dena.

## 4. Do lifts baad mein

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Do lifts baad mein
subtitle: Jaise Google nearest version two dikhaye
nodes: One | Pick | Later
captions: this car | no choice | version two
pill: ok | focus
step: 1. One | Sirf ek car hai, choice nahi. | focus: 0
step: 2. Pick | Button isi car pe lagta hai. | focus: 1
step: 3. Later | Nearest ko naam do, code nahi. | focus: 2
:::

Do lifts hone pe sawal hai kaun si car button legi. Version one yeh sawal nahi poochta, kyunki car ek hai. Dry run usi car ka floor badalta hai. Nearest car version two hai. Google jaisi building yeh karti hogi. Lesson distance guess nahi karta. Pehle ek car ka from, to, aur reject sahi hai.

### 4.1 Nearest nahi

:::steps
title: Nearest nahi
subtitle: Jaise Google aur Nearest nahi
nodes: One | Pick | Later
captions: this car | no choice | version two
pill: ok | focus
step: 1. One | Sirf ek car hai, choice nahi. | focus: 0
step: 2. Pick | Button isi car pe lagta hai. | focus: 1
step: 3. Later | Nearest ko naam do, code nahi. | focus: 2
:::

Paper pe do cars socho, floors 0 aur 4, button 3. Nearest 4 hai kyunki farak 4 se 3 sirf 1 hai aur 0 se 3 ka farak 3 hai. Dry run yeh choose nahi karta. Edge abhi se nearest likh dena aur single car ke from 0 to 3 ko hata dena. Interviewer pehle single trace maangega. Bolo I can name nearest later. Distance formula version two ka hai. Absolute value abhi test mein nahi hai.

Same direction wala rule bhi version two hai. Dry run up ke baad down dikhata hai, bina kisi queue ke. Edge request list bana dena jab ek press bhi proof nahi. Ek integer floor kaafi hai. Queue tab jab kai buttons ek car pe wait karein. Google jaisi building ki queue yahan nahi hai. Bolo the queue is a list of integers inside the range, and reject still happens before enqueue.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise Google aur Close
nodes: Move | Reject | Stay
captions: 0 to 3 | 9 | same floor
pill: ok | focus
step: 1. Move | from 0 to 3 bolo. | focus: 0
step: 2. Reject | reject 9 bolo, floor nahi badla. | focus: 1
step: 3. Stay | stay 1 1 alag shabd hai. | focus: 2
:::

Close script. from 0 to 3. reject 9. up 0 4. down 4 1. stay 1 1. Dry run yahi paanch lines hain, do programs mein. Edge check after assign, aur equal ko up mein milana. Door aur nearest ko version two kaho. Google ka controller mat describe karo. Aapne ek integer ka state dikhaya.

Agla chapter bill split hai, lift nahi. Floor 3 ko rupee mat bana dena, kyunki unit alag hai. Dry run ke numbers range ke hain, paise nahi. Har problem apna unit rakhti hai. Expected lines ko roughly same mat bolo. 9 reject hai, 5 allowed hai. Yahi farq yaad rakho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Press 3 moves the lift from 0 to 3. Press 9 is rejected. | 3 se 0 se 3. 9 reject.
line: After reject the floor stays 3. It does not become 9. | Reject ke baad floor 3 rehta hai.
line: Up, down, and stay are three compares: greater, less, and equal. | Up, down, stay teen compare hain.
line: Stay is inside the shaft. Reject is outside it. | Stay andar hai, reject bahar.
line: Floors 0 and 5 are both allowed. 6 is not. | 0 aur 5 allowed hain. 6 nahi.
line: Nearest and a second lift are version two. One car comes first. | Nearest baad mein. Pehle ek car.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Range.** Dry run boundaries: press(0) jab floor 0 ho to stay jaisa move hai, from 0 to 0. press(5) from 0 to 5 hoga agar start 0 hai. press(9) reject. Program pehli call 3 hai, 0 aur 5 paper pe hain. Edge off-by-one hai. Agar check target > 5 ki jagah target >= 5 ho to floor 5 reject ho jayega, jo shaft ka top hai. Top allowed hona chahiye. Google jaisi campus building ka real top yahan guess mat karo. Lesson top 5 hai.
- **2. Press.** Dry run padho. from 0 to 3 ka matlab purana floor 0 save hua, phir field 3 hui, phir string bani. reject 9 ka matlab check fail hua aur field assign nahi hui. Edge assign pehle aur check baad mein. Tab reject ke bawajood floor 9 ho jayega aur agla press from 9 se shuru hoga, jo shaft ke bahar hai. Program check pehle karta hai. Interview mein order bolo: validate, then assign. Google jaisi building ka button bhi invalid floor ignore karta hai. Yahan wahi idea ek if hai.
- **3. Direction.** Dry run step by step. Start 0. call(4): 4 > 0, dir up, floor 4, line up 0 4. call(1): 1 < 4, dir down, floor 1, line down 4 1. call(1): 1 == 1, dir stay, floor 1, line stay 1 1. Edge stay ko move bolna. Floor nahi badla, phir bhi koi animation chala dena jhoot hai. Program stay print karta hai taaki same button dikhe. Google jaisi building mein same floor ka button light ho sakta hai. Lesson light nahi, shabd stay hai.
- **4. Do lifts baad mein.** Paper pe do cars socho, floors 0 aur 4, button 3. Nearest 4 hai kyunki farak 4 se 3 sirf 1 hai aur 0 se 3 ka farak 3 hai. Dry run yeh choose nahi karta. Edge abhi se nearest likh dena aur single car ke from 0 to 3 ko hata dena. Interviewer pehle single trace maangega. Bolo I can name nearest later. Distance formula version two ka hai. Absolute value abhi test mein nahi hai.

## Practice Questions

1. press(3) aur press(9) kya dete hain?

:::answer
**Jawab:** from 0 to 3, phir reject 9. Floor 9 nahi banta.

1. Start 0 rakho.
2. 3 allowed hai, assign karo.
3. 9 pe assign mat karo.
4. reject 9 likho.

**Edges:** Assign pehle ho to floor 9 ho jayega.
:::

2. up, down, stay kis compare se bante hain?

:::answer
**Jawab:** Target bada up, chhota down, barabar stay.

1. 0 se 4 up hai.
2. 4 se 1 down hai.
3. 1 se 1 stay hai.
4. Equal ko up mein mat milao.

**Edges:** >= up bana dega to stay line bigad jayegi.
:::

3. Floor 5 allowed hai ya nahi?

:::answer
**Jawab:** Haan. Range closed hai, 0 aur 5 dono andar hain.

1. 0 ko allowed likho.
2. 5 ko allowed likho.
3. 6 ko reject likho.
4. >= 5 wala check hatao.

**Edges:** Off-by-one top floor ko bahar phenk deta hai.
:::

4. Stay aur reject mein farq kya hai?

:::answer
**Jawab:** Stay range ke andar same floor hai. Reject range ke bahar hai.

1. 1 dubara press karo, stay.
2. 9 press karo, reject.
3. Direction reject pe mat lagao.
4. Range check pehle rakho.

**Edges:** 9 ko down bolna galat compare hai.
:::

5. Do lifts abhi kyun nahi?

:::answer
**Jawab:** Ek car ka trace pehle. Nearest version two hai.

1. Ek floor field rakho.
2. from 0 to 3 match karo.
3. Nearest ko sirf naam do.
4. Shared floor do cars ke liye mat rakho.

**Edges:** Nearest likh kar single trace hata dena interview mein kamzor hai.
:::

6. Reject ke baad floor kya hona chahiye?

:::answer
**Jawab:** 3, kyunki 9 assign nahi hua. Agla move from 3 se hoga.

1. press 3 ke baad floor 3 hai.
2. press 9 reject hai.
3. Field mat likho.
4. Paper pe from 3 to 1 socho.

**Edges:** Late check floor ko 9 bana deta hai.
:::

## Assignment

Ek lift likho jo 0 se start ho. press(3) se from 0 to 3 print karo aur press(9) se reject 9, floor 9 mat karna. Doosri class mein up 0 4, down 4 1, aur stay 1 1 print karo. Door aur nearest code mat likho. Keyboard se mat padho. Public class file jaisi ho. Yeh Google ka controller nahi hai.

## Q&A

:::qa
Press ka trace kya hai?
---
Floor 0 se start. press(3) from 0 to 3 deta hai aur floor 3 hota hai. press(9) reject 9 deta hai aur floor 3 rehta hai.

Check assign se pehle hai. Late check floor ko 9 bana deta hai. Yeh Google ka log nahi hai.
:::

:::qa
Direction ki teen lines kya hain?
---
up 0 4, down 4 1, stay 1 1. Greater up hai, less down hai, equal stay hai.

Equal ko up mein mat milao. Stay move nahi hai. Reject ko direction mat do. Range check pehle hai.
:::

:::qa
Range closed kyun hai?
---
0 aur 5 dono floors hain. Unhe reject karna off-by-one hai. 6 aur -1 reject hain. Basement version one mein nahi hai.

Top 5 lesson ka hai, kisi building ka survey nahi. Google ke floor count ko guess mat karo.
:::

:::qa
Stay aur reject alag kyun hain?
---
Stay target current ke barabar hai aur range ke andar hai. Floor nahi badalta, phir bhi call valid hai. Reject target shaft ke bahar hai aur assign nahi hota.

9 ko down bolna compare ko range se pehle chala deta hai. Pehle range, phir compare.
:::

:::qa
Do lifts ko abhi code kyun nahi karte?
---
Kyunki ek car ka from aur to abhi proof hai. Nearest distance version two hai. Shared floor do cars ko ek jagah khada kar dega.

Queue bhi baad mein, jab kai buttons wait karein. Reject enqueue se pehle rahega.
:::

:::qa
Message mein from aur to dono kyun hain?
---
Sirf target se caller bhool jayega lift kahan thi. from 0 to 3 start aur end dono dikhata hai.

Boolean return yeh nahi batata. String hi proof hai is program mein. Getter version two ho sakta hai.
:::


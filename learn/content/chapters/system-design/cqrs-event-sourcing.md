---
title: "CQRS and event sourcing"
slug: cqrs-event-sourcing
section: system-design
description: "Events +100, -30, aur +10 ka fold 80 hai, aur log 10 minus applied 7 ka lag 3 hai."
tags: ["cqrs", "event-sourcing", "projection"]
template: concept
code: java
---

## Why it matters

Fee account ki screen ek number dikhati hai, lekin us number ke peeche alag facts ho sakte hain. Interviewer poochta hai ki current row sach hai ya events ka log sach hai. Asli job mein balance wala page ek updated row se chal sakta hai, aur history wala page un facts se banta hai. Bina log ke aap yeh nahi bata sakte ki 30 kab kata. Yeh lesson assumption hai: events +100, -30, aur +10 ka fold 80 hai. Log mein 10 events hain aur projection ne 7 lagaye, isliye lag 3 hai. Yeh kisi product ka naapa hua traffic nahi hai.

## Definition

CQRS ka matlab command query responsibility segregation hai. Write model aur read model ek hi shape nahi hote. Command state badalne ki request hai. Write side rules check karti hai aur ek fact append karti hai. Read side projection hai, ek aisi table jo ek screen ke sawal ke liye bani ho. Woh facts laga kar banti hai, aur kuch events se peeche ho sakti hai.

Event sourcing ka matlab yeh hai ki events ka log source of truth hai, ek current row nahi. Current state fold hai. Fold mein aap 0 se shuru karte ho aur har event lagate ho.

Passbook socho. Har line ek fact hai, jaise +100. Current balance alag slip pe likha ho sakta hai. Jhagda ho to lines dubara judti hain, slip sach nahi maani jaati.

Chhota example: +100, -30, aur +10 `FoldBalance` mein 80 print karte hain. Log 10 aur applied 7 `ProjectionLag` mein 3 print karte hain.

## How it works

### Command fact nahi hai

Command request hai. "Fee account se 30 hatao" command hai. Event woh fact hai jo ho chuka, jaise -30. Write side pehle rule dekhti hai. Is lesson ki kahani mein balance 0 se neeche nahi jaana chahiye. Rule pass ho to fact log ke end pe judta hai. Purani line badalti nahi. Append isliye hai kyunki baad mein aap likhai ka order padh sakte ho. Current row sirf aakhri number rakhti hai. Usmein +100, -30, aur +10 alag nahi dikhte.

`FoldBalance` array `{100, -30, 10}` rakhta hai. `balance` 0 se shuru hota hai. Pehla event 100 jodta hai, balance 100 hota hai. Doosra -30 jodta hai, balance 70 hota hai. Teesra 10 jodta hai, balance 80 hota hai. Print 80 hai. Yahi fold hai. Wahi array dubara chalao to wahi 80 aata hai. Ek updated row yeh dubara nahi bana sakti agar beech ki lines mit chuki hon. 100, phir 70, phir 80 is lesson ke kadam hain. Inputs badlo to aakhri number badlega. Rule nahi badlega: zero se shuru karo, har event jodo.

### Projection screen ke liye hai

Read model write model ki nakal nahi hoti. Projection ek table hai jo ek screen ke sawal ke shape mein bani hai. Balance screen ko ek number chahiye. History screen ko teen lines chahiye. Dono tables alag ho sakti hain, kyunki dono sawal alag hain. Reader lamba log shuru se nahi ghumta. Har screen pe poora log padhna mehnga ho sakta hai. Reader projection padhta hai.

Projection log se peeche chal sakti hai. Worker events ek ek karke lagata hai. `ProjectionLag` `logged` 10 aur `applied` 7 rakhta hai. Farq 10 minus 7 hai, print 3 hai. Woh teen events log mein hain aur screen pe abhi nahi. User purana balance dekh sakta hai. Isliye "command likha, screen turant badli" ka wada mat karo jab projection alag chal rahi ho. Lag 3 is lesson ka assumption hai. Log 12 aur applied 7 hota to farq 5 hota. Peeche chalna rule hai. 3 ko kisi product ka naapa hua delay mat kaho.

### Rebuild aur shape ka daam

Projection galat ho to use hata kar log dubara fold karo. 0 se shuru, har event, naya 80. Sach log mein hai, screen mein nahi. Current row pe yeh raasta nahi hai. Wahan purana number chala gaya, aur aap use wapas nahi la sakte.

Daam do jagah dikhta hai. Pehla, har event store hota hai. Chhoti screen ke liye yeh extra jagah hai, kyunki aapne sirf aakhri 80 chahiye tha aur aapne poori list rakh li. Doosra, event ka shape badle to consumers badalne padte hain. Naya field aaya aur purani projection use na samjhe, to fold ruk sakta hai ya galat number bana sakta hai. Purani line ko chupchap edit mat karo. Naya event type jodo, ya version rakho, taaki purana consumer purani line padh sake.

Jahan ek updated row kaafi hai, wahan event sourcing mat lagao. Sirf current balance, bina history ke, ek row se chal sakta hai. Wahan lag nahi hota, extra log nahi hota, aur shape badalne ka darr nahi hota. History, rebuild, ya alag screen chahiye tab log aur projection lo.

:::diagram
title: Command fact banta hai, phir screen
caption: Command rule ke baad event log mein judta hai. Projection us fact ko ek screen ki table pe lagati hai, aur reader teen events peeche ho sakta hai.
lane: command | event log | projection | reader
:::

| | one current row | event log plus projection |
| --- | --- | --- |
| Kya hai | Aakhri balance ek row mein | Facts ka log, screen alag table |
| Screen kaise padho | Wohi row seedha padho | Projection padho, log mat ghumo |
| Purani bug kaise theek karo | Purana number wapas nahi aata | Log dubara fold karo, 0 se 80 |
| Kab use karo | Sirf current balance | History, rebuild, alag screens |
| Common pitfall | 30 kab kata, yeh pata nahi | Lag 3, shape badle to consumers |

Kaun sa chunoon? Sirf aakhri balance ho to ek updated row. History ya dubara fold chahiye to event log aur projection. 80 aur 3 is lesson ke outputs hain. Inputs badlo to prints badlenge.

Dobara. Fold 0 se +100, phir -30, phir +10 karta hai aur 80 deta hai. Projection 10 mein se 7 laga chuki hai, isliye 3 peeche hai. Log sach hai jab aapko history chahiye. Row kaafi hai jab aapne history chhod di ho.

## Example

Pehle fold. Phir lag. Guess: 80, phir 3.

```java FoldBalance.java run
public class FoldBalance {
    public static void main(String[] args) {
        // fold +100, -30, +10 from a zero balance
        int[] events = {100, -30, 10};
        int balance = 0;
        for (int event : events) balance += event;
        System.out.println(balance);
    }
}
```

**Expected output**

```output
80
```

```java ProjectionLag.java run
public class ProjectionLag {
    public static void main(String[] args) {
        // 10 events are in the log and 7 are applied to the read model
        int logged = 10;
        int applied = 7;
        System.out.println(logged - applied);
    }
}
```

**Expected output**

```output
3
```

`FoldBalance` ki comment kehti hai ki fold zero balance se shuru hota hai. `events` wali line `{100, -30, 10}` rakhti hai. Agli line `balance` ko 0 karti hai. Loop har event ko balance mein jodta hai. Pehle 100. Phir 100 aur -30 milkar 70. Phir 70 aur 10 milkar 80. `println` 80 likhta hai. Is file mein current row nahi hai. Sirf events hain, aur fold unse aakhri number banata hai.

`ProjectionLag` ki comment kehti hai ki log mein 10 events hain aur read model pe 7 lage hain. `logged` 10 hai. `applied` 7 hai. `println` 10 minus 7 likhta hai, yaani 3. Woh 3 screen pe abhi nahi aaye. Yeh ghadi ka time nahi hai. Yeh baaki events ki ginti hai. Dono numbers lesson ke inputs hain.

Khud try karo. Sirf +100 aur -30 fold karo to kitna banta hai? File kya print karti hai?

:::answer
70. 100 aur -30 ka yog 70 hai. File `{100, -30, 10}` fold karti hai, isliye 80 print hota hai. Teesra event hatao to 70 banta hai. `ProjectionLag` phir bhi 3 print karta hai, kyunki uske inputs 10 aur 7 hain.
:::

## Common mistakes

- Current row ko history ka sach kehna, jabki 30 kab kata yeh row nahi batati.
- Lag 3 ko zero maan lena. Projection log se peeche chal sakti hai.
- Event ki purani line edit karna. Log ke end pe naya fact judta hai.
- Event ka shape badal kar purane consumers chhod dena.
- Jahan ek updated row kaafi hai wahan bhi poora event log rakhna.

## Summary

- **Fold.** +100, -30, aur +10 zero se jud kar balance 80 banate hain.
- **Lag.** Log 10 aur applied 7 ka farq 3 hai, projection peeche chal sakti hai.
- **Sach.** History chahiye to event log source of truth hai, ek current row nahi.
- **Rebuild.** Purani screen galat ho to log dubara fold hota hai, 0 se lekar 80 tak.
- **Daam.** Har event store hota hai, aur shape badle to consumers badalne padte hain.

Agle chapter mein chat hai. Chat ka message ek event hai, jise aap thread mein fold kar sakte ho. Woh chapter chhote group ka fanout aur bade group ka pull dikhata hai.

## Practice

1. `FoldBalance` kya print karta hai, aur 80 kaise banta hai?

:::answer
80. Events 100, -30, aur 10 hain. Balance 0 se shuru hota hai. Pehle 100, phir 70, phir 80. Yeh fold hai. Is program mein current row nahi hai. Wahi teen events dubara chalao to wahi 80 aata hai.
:::

2. Projection 3 peeche kyun ho sakti hai?

:::answer
Log mein 10 events hain aur projection ne 7 lagaye. `ProjectionLag` 10 minus 7 print karta hai, jo 3 hai. Reader tab purani screen dekhta hai. Command likhte hi screen badal gayi, yeh wada mat karo jab worker baaki events abhi laga raha ho.
:::

## Interview Q&A

:::qa
Fold 80 kyun print hota hai?
---
`FoldBalance` balance ko 0 rakhta hai aur `{100, -30, 10}` ke har event ko jodta hai. 0 aur 100 milkar 100 hote hain. 100 aur -30 milkar 70 hote hain. 70 aur 10 milkar 80 hote hain. `println` wahi 80 likhta hai. Yahi fold hai: shuru zero, har fact lagao, aakhri number current state. Current row is file mein nahi hai. Array badloge to print badlega, zero se jodne ka rule nahi.
:::

:::qa
Projection lag 3 ka matlab kya hai?
---
Log mein 10 events hain aur read model pe 7 lag chuke hain. `ProjectionLag` 10 minus 7 print karta hai, isliye 3. Woh teen facts sach ho chuke hain, screen pe abhi nahi. Projection log se peeche chal sakti hai kyunki worker alag chal raha hota hai. User purana balance dekh sakta hai. 3 is lesson ka assumption hai, kisi product ka naapa hua delay nahi. Log aur applied badlo to farq badlega.
:::

:::qa
Event log aur ek current row mein farq kya hai?
---
Current row sirf aakhri balance rakhti hai. Usse yeh nahi pata chalta ki +100 hua, phir -30, phir +10. Event log har fact append karta hai, purani line edit nahi hoti. Screen projection padhti hai, jo un facts se bani table hai. Bug purani projection mein ho to aap log ko 0 se dubara fold karte ho aur 80 wapas bana lete ho. Sirf row ho to purana number chala gaya.
:::

:::qa
Event sourcing kab nahi lagana?
---
Jahan ek updated row kaafi ho, jaise sirf current balance, bina history ke. Wahan extra log, lag, aur event ke shape ka kharcha bekaar hai. Shape badle to purane consumers badalne padte hain, nahi to fold galat number bana sakta hai. History, rebuild, ya alag screen chahiye tab log rakho aur projection alag banao. Is lesson ke prints 80 aur 3 hain. Unhe product ka traffic mat kaho.
:::

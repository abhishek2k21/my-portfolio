---
title: Bulkheads
slug: bulkheads
section: system-design
description: Pay ka pool 0 hai, aur search ke paas apne 4 permits ab bhi bache hain.
tags: [bulkhead, pool, permits]
template: concept
code: java
---

## Why it matters

Ek dheema dependency shared pool ke saare threads le jaaye, to jo kaam theek hai woh bhi ruk jaata hai. Interviewer poochta hai ki aap pools ko alag kyun rakhte ho, aur slow call har thread kyun nahi leni chahiye. Asli job mein payment latak sakti hai jabki search ab bhi jawab de sakti hai. Yeh lesson assumption hai: pay pool exhaust ho chuka hai, program 0 print karta hai, aur search pool ke 4 permits bache hain. In numbers ko kisi company ka naapa hua thread count mat samajhna.

## Definition

Bulkhead ek deewar hai do pools ke beech. Pay ke permits alag hain. Search ke permits alag hain. Pay ke 0 ho jayein to search phir bhi apne 4 se kaam karti hai. Shared pool mein aisa nahi hota, kyunki dheemi call har permit le leti hai.

Jahaaz ke kamre socho. Ek kamra paani se bhar jaaye to doosra kamra band rehta hai. Bina deewar ke poora jahaaz doobta hai.

Chhota example: pay print 0. Search print 4. Dheemi dependency har thread nahi leti.

## How it works

### Shared pool

Ek hi pool ho to pay aur search ek hi daftar se permit maangte hain. Pay slow hai, har call permit pakad kar wait karti hai. Chaar permits hon to chaaron pay ke paas ja sakte hain. Search ko 0 milta hai, haalaanki search ki dependency theek hai. User ko lagta hai poori app gayi. Gayi nahi. Ek pool gaya. Yahi bulkhead ka sawal hai: nuksan ko usi kamre mein rakho jisne use kiya.

Bina limit ke queue aur bura hai. Pay ke kaam memory mein badhte jaate hain, process phir bhi dabti hai. Deewar tab deewar hai jab doosri taraf ka permit haath nahi aata. Is lesson mein hum queue ki lambai nahi chapte. Hum permits chhodte hain jo bache hain.

### Do pools

`PayEmpty` pay ko 0 rakhta hai aur 0 print karta hai. Matlab pay ka pool exhaust hai. Nayi pay call us pool se permit nahi legi. Woh search ke 4 ko cheen nahi sakti. `SearchLeft` search ko 4 rakhta hai aur 4 print karta hai. Dono program ek saath yahi kahani hain: ek taraf 0, doosri taraf 4. Aap inhe alag alag na padho. Farq hi poora design hai.

Permit ek call chalane ka haq hai. 0 ka matlab hai ab haq khatam. 4 ka matlab hai ab bhi chaar search calls chal sakti hain. Lesson size yahi hai. Aap search ko 4 isliye dekh rahe ho kyunki file mein 4 likha hai. Production graph nahi hai. Capacity 10 hoti to print 10 hota, aur baat wahi rehti: pay use na chheen sake.

Pay ke 0 hone ke baad nayi pay call kya kare? Bounded queue mein thodi der ruke, ya turant fail kare. Dono deewar ke andar hain. Unbounded queue deewar mein ched hai, kyunki kaam memory mein jaata hai aur process phir bhi gir sakti hai. Yeh chapter queue ki ginti nahi karta. Yeh chapter yeh dikhata hai ki search ke permits bache hain.

### Breaker se farq

Circuit breaker call band karta hai jab dependency fail ho. Bulkhead threads ko alag rakhta hai jab ek dependency slow ho, chahe woh fail na bhi ho. Dono chahiye. Pay pe breaker, aur pay ka apna pool. Breaker open ho to aap call hi nahi bhejte. Pool alag ho to jo call gayi, woh search ka thread nahi leti. Is chapter ke program breaker nahi kholte. Woh sirf permits chhapte hain.

Ek badi galati: pool itna bada rakh dena ki deewar bekaar ho. Pay ke 1000 permits aur search ke 4, to pay phir bhi machine kha sakti hai. Deewar ka size us hisse jitna hona chahiye jitna aap us dependency ko dena chahte ho. 4 is lesson ka search hissa hai. Use yaad mat rakho jaise kisi ne servers gine hon.


| | shared pool | bulkhead |
| --- | --- | --- |
| Pools | Pay aur search ek hi pool | Pay ka pool alag, search ka alag |
| Pay slow | Search ke permits bhi 0 ho sakte hain | Pay 0 rehta hai, search ke 4 bache |
| Lesson print | Dono 0 dikhte, yeh files woh nahi kartin | PayEmpty 0, SearchLeft 4 |
| Thread | Ek dependency har thread le leti hai | Deewar ke bahar ka kaam chalta rehta hai |
| Galati | Isko sirf breaker samajh lena | Pool itna bada ki deewar bekaar ho |

Kaun sa chunoon? Jahan ek slow dependency doosre kaam ko maar sake, wahan alag pool. Chhoti app, ek hi dependency, to shared pool kaafi ho sakta hai. Do dependencies ek process mein hon to deewar rakho. 0 aur 4 ko company measurement mat kaho. Inputs badlo to print badlega. Baat nahi badlegi: dheemi call har thread nahi legi.


## Example

Pehle pay pool. Phir search pool. Guess: 0, phir 4.

```java PayEmpty.java run
public class PayEmpty {
    public static void main(String[] args) {
        // the pay pool is exhausted
        int pay = 0;
        System.out.println(pay);
    }
}
```

**Expected output**

```output
0
```

```java SearchLeft.java run
public class SearchLeft {
    public static void main(String[] args) {
        // the search pool still has its own permits
        int search = 4;
        System.out.println(search);
    }
}
```

**Expected output**

```output
4
```

`PayEmpty` koi hisaab nahi karta. Pay pehle se 0 hai, print 0 hai. Woh 0 batata hai ki pay ke paas permit nahi bacha. `SearchLeft` search ko 4 rakhta hai, pay ka 0 use chhoo nahi sakta, print 4 hai. Agar dono ek shared number hote, search bhi 0 hota. File ne unhe alag variables isliye rakhe hain. Aap 4 ko "search tez hai" mat padho. 4 bache hue haq hain. Pay ki dheemapan un haq ko nahi le gayi.

Dono prints ek saath padho. Exhausted pool 0. Sehatmand pool 4. Yahi bulkhead hai. Lesson assumption hai, naapi hui capacity nahi.


## Common mistakes

- Shared pool ko bulkhead keh dena, jab pay search ke threads le sake.
- 0 aur 4 ko kisi company ka measured thread count keh dena.
- Bulkhead aur circuit breaker ko ek hi cheez samajh lena.
- Unbounded queue rakh dena, taaki deewar ke baad bhi memory bhare.
- Pay ka pool itna bada rakhna ki woh machine phir bhi kha jaye.
- Search ke 4 permits ko speed ka proof samajhna. Woh bachi hui ginti hai.

## Summary

- **Deewar.** Pay ka pool aur search ka pool alag hain, isliye ek doosre ko nahi bharta.
- **Pay.** Pool exhaust hai. `PayEmpty` 0 print karta hai. Nayi call yahin se permit nahi leti.
- **Search.** Apne 4 permits bache hain. `SearchLeft` 4 print karta hai.
- **Farq.** Breaker call band karta hai. Bulkhead thread ko doosre kamre se door rakhta hai.
- **Assumption.** 0 aur 4 lesson inputs hain. Kisi fleet ka naapa hua size nahi.

## Practice

1. `PayEmpty` kya print karta hai, aur 0 ka matlab kya hai?

:::answer
0. Pay pool exhaust hai, koi permit nahi bacha. Nayi pay call search ke permits nahi cheen sakti. Yeh kisi company ka thread graph nahi hai. 0 is file ka lesson input hai.
:::

2. Search ab bhi kitne permits dikhata hai, aur shared pool mein yeh kyun nahi milta?

:::answer
4. `SearchLeft` apna number chhapa hai. Shared pool mein pay ki dheemi calls woh 4 bhi le jaati. Deewar ki wajah se search ke haq bache rehte hain. 4 badloge to print badlega, alag pool ki baat nahi badlegi.
:::

## Interview Q&A

:::qa
Bulkhead shared pool se alag kyun hai?
---
Shared pool mein pay aur search ek hi permits maangte hain. Pay slow ho to woh saare threads wait mein le jaati hai, aur search ko 0 milta hai chahe search theek ho. Bulkhead do pools rakhta hai. Is lesson mein pay 0 hai aur search 4 hai. `PayEmpty` 0 print karta hai, `SearchLeft` 4. Dheemi dependency apne kamre mein rehti hai. Doosra kamra chalta rehta hai.
:::

:::qa
Circuit breaker aur bulkhead mein farq kya hai?
---
Breaker tab call band karta hai jab failures threshold cross kar jaayein. Open state mein aap dependency ko call hi nahi karte. Bulkhead fail hone ka wait nahi karta. Woh threads ko pehle se alag rakhata hai, taaki ek slow call doosre pool ka permit na le. Dono ek saath chahiye. Is chapter ke program sirf permits chhapte hain, breaker nahi kholte. 0 aur 4 usi permit ki kahani hain.
:::

:::qa
Pay ke permits 0 hon to nayi pay call kya kare?
---
Woh search se permit nahi leti. Bounded queue mein thodi der ruk sakti hai, ya turant fail ho sakti hai. Dono faisle pay ki deewar ke andar hain. Unbounded queue ched hai, kyunki kaam memory mein badhta hai aur process phir bhi gir sakti hai. Yeh lesson queue nahi chhapta. Yeh 0 chhapta hai, matlab pay ka haq khatam hai, aur search ka 4 us faisle se alag hai.
:::

:::qa
Kya 4 ek production measurement hai?
---
Nahi. 4 is file ka lesson input hai. `SearchLeft` wahi number print karta hai. Aap use 10 karoge to print 10 hoga, aur baat yahi rahegi ki pay us number ko chheen nahi sakta. Interview mein bolo: alag pools, exhausted side 0, healthy side ke permits bache. Kisi company ne chaar threads naape, aisa claim mat karo. Number badlo to print badalta hai.
:::

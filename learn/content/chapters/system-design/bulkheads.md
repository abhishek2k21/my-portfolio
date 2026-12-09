---
title: Bulkheads
slug: bulkheads
section: system-design
description: Pay ka pool 0 hai, isliye search apne 4 permits se ab bhi kaam kar sakti hai.
tags: [bulkhead, pool, permits]
template: concept
code: java
---

## Why it matters

Ek dheemi call shared pool ke saare threads le jaaye to theek kaam bhi ruk jaata hai. Aap bina alag limit ke yeh nahi rok sakte. Asli job mein payment latak sakti hai, aur search ko jawab dena chahiye. Interviewer poochta hai ki pools alag kyun hain. Yeh lesson mein pay pool 0 hai aur search ke 4 permits bache hain. In numbers ko kisi company ka thread count mat samajhna.

## Definition

Ek hissa fail ho, ya dheema ho, to uske paas apni limit hoti hai. Woh limit isliye hoti hai taaki woh har thread use na kar sake. Isi ko bulkhead kehte hain.

Pay ka pool alag hai. Search ka pool alag hai. Pay ke permits 0 ho jayein to search apne 4 permits se kaam karti rehti hai. Shared pool mein yeh nahi hota. Dheemi call wahan har permit le leti hai.

Chhota example yeh hai. `PayEmpty` 0 print karta hai. `SearchLeft` 4 print karta hai. 0 ka matlab hai pay ka haq khatam hai. 4 ka matlab hai search ki chaar calls ab bhi chal sakti hain. Yeh lesson ke inputs hain.

## How it works

### Shared pool

Ek hi pool ho to pay aur search ek hi jagah se permit maangte hain. Permit ek call chalane ka haq hai. Pay slow hai. Har pay call permit pakad kar wait karti hai. Chaar permits hon to chaaron pay ke paas ja sakte hain. Search ko 0 milta hai. Search ki dependency theek ho sakti hai. User ko phir bhi lagta hai poori app gayi. Gayi nahi. Ek pool gaya.

Yahi sawal hai. Nuksan usi hisse mein rehna chahiye jisne use kiya. Bina limit ke queue aur bura hota hai. Pay ke kaam memory mein badhte jaate hain. Process phir bhi dabti hai. Limit tab kaam karti hai jab doosri taraf ka permit haath nahi aata.

Is lesson mein hum queue ki lambai nahi chapte. Hum woh permits chhodte hain jo bache hain. Search ke bache hue permits hi yahan dikhte hain.

### Do pools

`PayEmpty` pay ko 0 rakhta hai aur 0 print karta hai. Matlab pay ka pool exhaust hai. Nayi pay call us pool se permit nahi legi. Woh search ke 4 ko cheen nahi sakti. `SearchLeft` search ko 4 rakhta hai aur 4 print karta hai. Ek taraf 0 hai. Doosri taraf 4 hai. Aap inhe alag na padho. Farq hi design hai.

Aap 4 isliye dekh rahe ho kyunki file mein 4 likha hai. Yeh production graph nahi hai. Capacity 10 hoti to print 10 hota. Baat wahi rehti. Pay us number ko nahi chheen sakti.

Pay ke 0 hone ke baad nayi pay call kya kare? Bounded queue mein thodi der ruke, ya turant fail kare. Dono faisle pay ki limit ke andar hain. Unbounded queue limit mein ched hai. Kaam memory mein jaata hai. Process phir bhi gir sakti hai. Yeh chapter queue ki ginti nahi karta. Yeh chapter yeh dikhata hai ki search ke permits bache hain.

### Breaker se farq

Circuit breaker call band karta hai jab dependency fail ho. Bulkhead threads ko alag rakhta hai jab ek dependency slow ho. Fail na bhi ho tab bhi alag pool chahiye. Dono chahiye. Pay pe breaker ho. Pay ka apna pool bhi ho.

Breaker open ho to aap call hi nahi bhejte. Pool alag ho to jo call gayi, woh search ka thread nahi leti. Is chapter ke program breaker nahi kholte. Woh sirf permits chhapte hain. 0 aur 4 usi permit ki ginti hai.

Ek badi galati yeh hai. Pool itna bada rakh do ki limit bekaar ho jaye. Pay ke 1000 permits hon aur search ke 4 hon. Pay phir bhi machine kha sakti hai. Limit ka size utna hona chahiye jitna aap us dependency ko dena chahte ho. 4 is lesson ka search hissa hai. Use yaad mat rakho jaise kisi ne servers gine hon.

| | shared pool | bulkhead |
| --- | --- | --- |
| Pools | Pay aur search ek hi pool | Pay ka pool alag, search ka alag |
| Pay slow | Search ke permits bhi 0 ho sakte hain | Pay 0 rehta hai, search ke 4 bache |
| Lesson print | Dono 0 dikhte, yeh files woh nahi kartin | PayEmpty 0, SearchLeft 4 |
| Thread | Ek dependency har thread le leti hai | Deewar ke bahar ka kaam chalta rehta hai |
| Galati | Isko sirf breaker samajh lena | Pool itna bada ki deewar bekaar ho |

Kaun sa chunoon? Jahan ek slow dependency doosre kaam ko rok sake, wahan alag pool. Chhoti app mein ek hi dependency ho to shared pool kaafi ho sakta hai. Do dependencies ek process mein hon to alag limit rakho. 0 aur 4 company measurement nahi hain. Input badlo to print badlega. Baat nahi badlegi. Dheemi call har thread nahi legi.

## Example

Pehle pay pool. Phir search pool. Guess yeh hai. Pehle 0, phir 4.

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

`PayEmpty` koi hisaab nahi karta. Pay pehle se 0 hai. Print 0 hai. Woh 0 batata hai ki pay ke paas permit nahi bacha. Nayi pay call yahin se haq nahi leti.

`SearchLeft` search ko 4 rakhta hai. Pay ka 0 use chhoo nahi sakta. Print 4 hai. Agar dono ek shared number hote to search bhi 0 hota. File ne unhe alag variables isliye rakhe hain.

Aap 4 ko "search tez hai" mat padho. 4 bache hue haq hain. Pay ki dheemapan un haq ko nahi le gayi. Dono prints ek saath padho. Exhausted pool 0 hai. Doosra pool 4 hai. Yahi bulkhead hai. Yeh lesson assumption hai. Naapi hui capacity nahi.

## Common mistakes

- Shared pool ko bulkhead keh dena, jab pay search ke threads le sake.
- 0 aur 4 ko kisi company ka measured thread count keh dena.
- Bulkhead aur circuit breaker ko ek hi cheez samajh lena.
- Unbounded queue rakh dena, taaki limit ke baad bhi memory bhare.
- Pay ka pool itna bada rakhna ki woh machine phir bhi kha jaye. 1000 permits isi galati ka sample hain.
- Search ke 4 permits ko speed ka proof samajhna. Woh bachi hui ginti hai.

## Summary

- **Alag limit.** Pay ka pool aur search ka pool alag hain, isliye ek doosre ko nahi bharta.
- **Pay.** Pool exhaust hai. `PayEmpty` 0 print karta hai. Nayi call yahin se permit nahi leti.
- **Search.** Apne 4 permits bache hain. `SearchLeft` 4 print karta hai.
- **Breaker.** Breaker call band karta hai. Bulkhead thread ko doosre pool se door rakhta hai.
- **Assumption.** 0, 4, aur 10 lesson inputs hain. 1000 permits wali limit bekaar ho sakti hai.

## Practice

1. `PayEmpty` kya print karta hai, aur 0 ka matlab kya hai?

:::answer
0. Pay pool exhaust hai. Koi permit nahi bacha. Nayi pay call search ke permits nahi cheen sakti. Yeh kisi company ka thread graph nahi hai. 0 is file ka lesson input hai.
:::

2. Search ab bhi kitne permits dikhata hai, aur shared pool mein yeh kyun nahi milta?

:::answer
4. `SearchLeft` apna number chhapta hai. Shared pool mein pay ki dheemi calls woh 4 bhi le jaati. Alag limit ki wajah se search ke haq bache rehte hain. 4 badloge to print badlega. Capacity 10 ho to print 10 hoga. Alag pool ki baat nahi badlegi.
:::

## Interview Q&A

:::qa
Bulkhead shared pool se alag kyun hai?
---
Shared pool mein pay aur search ek hi permits maangte hain. Pay slow ho to woh saare threads wait mein le jaati hai. Search ko 0 milta hai, chahe search theek ho. Bulkhead do pools rakhta hai. Is lesson mein pay 0 hai aur search 4 hai. `PayEmpty` 0 print karta hai. `SearchLeft` 4 print karta hai. Dheemi dependency apni limit mein rehti hai. Doosra pool chalta rehta hai.
:::

:::qa
Circuit breaker aur bulkhead mein farq kya hai?
---
Breaker tab call band karta hai jab failures threshold cross kar jaayein. Open state mein aap dependency ko call hi nahi karte. Bulkhead fail hone ka wait nahi karta. Woh threads ko pehle se alag rakhta hai, taaki ek slow call doosre pool ka permit na le. Dono ek saath chahiye. Is chapter ke program sirf permits chhapte hain. Breaker nahi kholte. 0 aur 4 usi permit ki kahani hain.
:::

:::qa
Pay ke permits 0 hon to nayi pay call kya kare?
---
Woh search se permit nahi leti. Bounded queue mein thodi der ruk sakti hai, ya turant fail ho sakti hai. Dono faisle pay ki limit ke andar hain. Unbounded queue ched hai, kyunki kaam memory mein badhta hai aur process phir bhi gir sakti hai. Yeh lesson queue nahi chhapta. Yeh 0 chhapta hai. Matlab pay ka haq khatam hai. Search ka 4 us faisle se alag hai.
:::

:::qa
Kya 4 ek production measurement hai?
---
Nahi. 4 is file ka lesson input hai. `SearchLeft` wahi number print karta hai. Aap use 10 karoge to print 10 hoga. Baat yahi rahegi ki pay us number ko chheen nahi sakta. Pay ke 1000 permits ho to limit bekaar ho sakti hai, kyunki pay machine phir bhi kha sakti hai. Interview mein bolo: alag pools, exhausted side 0, healthy side ke permits bache. Kisi company ne chaar threads naape, aisa claim mat karo.
:::

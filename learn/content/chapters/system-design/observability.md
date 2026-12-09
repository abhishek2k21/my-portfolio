---
title: Observability
slug: observability
section: system-design
description: Das lakh calls ka 0.1 percent budget 1000 failures hai, aur 999000 calls pass honi chahiye.
tags: [logs, metrics, slo]
template: concept
code: java
---

## Why it matters

Bina signal ke aap andhere mein restart karte ho, aur pata nahi chalta kaunsi call mari. Aap log, metric, aur trace ke bina yeh nahi bata sakte ki system ne kya kiya. Asli job mein ek error ki line se phone nahi bajta. Budget jalne se bajta hai. Interviewer chahta hai ki chaaron signal alag bol do. Yeh lesson mein das lakh calls ka 0.1 percent, yaani 1000 failures, aur 999000 calls pass honi chahiye.

## Definition

Logs, metrics, aur traces woh signals hain jo batate hain system ne kya kiya. Isi ko observability kehte hain. Log ek event hai. Metric ek number hai. Trace ek request ke hops hain.

SLO ek budget hai jo aap promise karte ho. SLI woh number hai jo aap naapte ho. Alert woh page hai jo insaan ko uthata hai. Yeh teen signals ka naam nahi badalte.

Chhota example yeh hai. `ErrorBudget` 1000000 ko 1000 se bhaagta hai aur 1000 print karta hai. `GoodCalls` 999000 print karta hai. 1000 failures ka budget hai. 999000 calls pass honi chahiye. Yeh kisi company ka naapa hua error rate nahi hai.

## How it works

### Log

Log ek event hai. Is request ne yeh kiya, is waqt, is id ke saath. Ek failure ki detail yahin milti hai. Aap request id se usi call ki lines jodte ho. Das lakh lines ek page nahi hain. Koi insaan unhe padh kar nahi uthata.

Agar har error pe phone bajega to log noise ban jaayega. Asli budget chhoot jaayega. Log ko rakhna hai. Log ko hi alert nahi banana. Vendor ke das products ki list yeh chapter nahi hai. Tool ka naam signal nahi badalta. Event event rehta hai, chahe file mein ho ya kisi collector mein. Aap yeh poochte ho: yeh line kis call ki hai.

### Metric aur budget

Metric ek number hai jo waqt ke saath jaata hai. `ErrorBudget` requests ko 1000000 rakhta hai aur 1000 se bhaagta hai. 1000000 / 1000 = 1000. Comment kehta hai yeh das lakh ka 0.1 percent hai. Program 1000 print karta hai. Woh 1000 failures ka budget hai, is lesson mein. Har failure ek budget ki unit hai. 1000 se aage aap promise tod chuke ho.

`GoodCalls` 1000000 mein se 1000 ghataata hai aur 999000 print karta hai. Matlab 999000 calls pass honi chahiye agar budget poora 1000 failures ka hai. Yeh success ka floor hai. Aap 1000 failures aur 999000 success ko jodoge to wapas 1000000. Hisaab isliye seedha hai kyunki lesson ne percent ko 1000 se bhaag kar likha hai. 0.1 percent = 1/1000.

SLO promise hai. Is lesson mein 99.9 percent success hai. Uska ulta 0.1 percent failure budget hai. SLI woh ratio hai jo aap sach mein ginte ho. Budget woh bacha hua hissa hai jo aap ab bhi karch kar sakte ho. Budget jal raha ho, ya khatam ho, tab page bajta hai. Ek error ki line pe nahi. Pachaas charts ki deewar pe bhi nahi, jab tak unmein se ek chart budget na ho.

### Trace

Trace ek request ke hops hain. Gateway, phir search, phir ek store. Har hop ek span hai. Metric bole "dheema". Trace bole "kaunsa hop". Trace log nahi hai, kyunki woh ek event ki diary nahi. Trace budget bhi nahi hai, kyunki hops ki list promise nahi hoti.

Aap trace tab kholte ho jab number pehle se bata chuka ho ki kuch galat hai. Har request ka trace rakh lena mehnga ho sakta hai. Lesson yahan sample nahi chhapta. Woh sirf naam alag rakhta hai. Hum yahan product ki list nahi ginte.

### Kaunsa page

Insaan ko woh page jagata hai jo budget ke burn se juda ho. Jaise is ghante mein failures budget ka bada hissa kha gaye. Tab aap uthte ho. Pehle log kholo. Phir trace. Ulta karoge to raat bhar lines padhte rahoge. Subah pata chalega ki budget kal hi khatam tha.

Page kam hona chahiye. Har metric pe page nahi. Sirf woh signal jo promise todta hai, ya todne ke kareeb hai. 1000 aur 999000 ko graph pe chipka kar company ka SLO mat kehna. Yeh is file ke inputs hain. Requests 100000 hote to budget 100 hota, kyunki bhaag ab bhi 1000 se hai. Percent same rehta hai. Ginti badalti hai. Yaad rakhne layak formula hai. Fixed outage nahi.

| | log | metric | trace | SLO |
| --- | --- | --- | --- | --- |
| Kya hai | Ek event | Ek number | Request ke hops | Failure ka budget |
| Kab | Ek call ki detail | Rate aur budget jalna | Kaunsa hop dheema hai | Promise kya thi |
| Is lesson mein | Event, ginti nahi | 1000 failures | Hops, koi product list nahi | 0.1 percent, 999000 pass |
| Page | Har line se insaan nahi uthata | Budget burn pe uthata hai | Trace clue hai, page nahi | Budget khatam, tab page |
| Galati | Log ko hi alert bana dena | Number ko trace keh dena | Har request ka trace rakh lena | SLO ko tool ka naam kehna |

Kaun sa signal chunoon? Charon chahiye. Kaam alag hai. Log detail hai. Metric ginti hai. Trace hops hain. SLO budget hai. Page sirf budget pe hai. Vendor ki catalogue is sawal ka jawab nahi hai.

## Example

Pehle budget. Phir woh calls jo pass honi chahiye. Guess yeh hai. Pehle 1000, phir 999000.

```java ErrorBudget.java run
public class ErrorBudget {
    public static void main(String[] args) {
        // 0.1 percent of one million requests
        int requests = 1000000;
        int budget = requests / 1000;
        System.out.println(budget);
    }
}
```

**Expected output**

```output
1000
```

```java GoodCalls.java run
public class GoodCalls {
    public static void main(String[] args) {
        // the calls that must succeed if the budget is 1000
        int good = 1000000 - 1000;
        System.out.println(good);
    }
}
```

**Expected output**

```output
999000
```

`ErrorBudget` 1000000 ko 1000 se bhaagta hai. Integer bhaag 1000 deta hai. Woh 0.1 percent hai, kyunki 1/1000 wahi percent hai. Program 1000 print karta hai. `GoodCalls` 1000000 mein se wahi 1000 ghataata hai. 999000 chhodta hai. Dono mil kar poori ginti hain. 999000 + 1000 = 1000000.

Aap sirf 1000 yaad rakhoge to success ka floor chhoot jaayega. Sirf 999000 yaad rakhoge to yeh bhool jaoge ki budget failures ki ginti hai. Yeh page nahi hai. Yeh budget ka size hai. Page tab banta hai jab asli failures is 1000 ke kareeb jaayein. Lesson ne failures naape nahi. Usne ijazat ki ginti chhapi hai. Requests 100000 hoti to budget 100 hota. 99.9 percent wahi promise rehti.

## Common mistakes

- Har log line pe page bhej dena, taaki insaan noise mein budget chhod de.
- 1000 aur 999000 ko kisi company ka measured error rate keh dena.
- Log, metric, trace, aur SLO ko ek hi monitoring keh dena.
- Vendor ke products ki list ko hi observability samajh lena.
- Trace ko budget keh dena, ya budget ko ek hop ki list keh dena.
- SLI aur SLO ko ek naam de dena. Ek naap hai. Doosra promise hai.

## Summary

- **Log.** Ek event hai. Detail yahin hai. Har line se insaan nahi uthata.
- **Metric.** Ek number hai. Is lesson mein budget 1000 failures hai, das lakh ka 0.1 percent.
- **Trace.** Ek request ke hops hain. Dheeme number ke baad kaunsa hop, yeh batata hai.
- **SLO.** Promise aur budget hai. 999000 calls pass honi chahiye is assumption pe, yaani 99.9 percent.
- **Page.** Insaan tab uthata hai jab budget jale. Tool ki catalogue se nahi.

## Practice

1. `ErrorBudget` kya print karta hai, aur woh number kya hai?

:::answer
1000. Das lakh requests ko 1000 se bhaaga, yaani 0.1 percent, jo 1/1000 hai. Yeh failures ka budget hai. Company ka naapa hua rate nahi. Requests 100000 hoti to budget 100 hota. Bhaag ka 1000 same reh sakta hai.
:::

2. Budget 1000 ho to kitni calls pass honi chahiye?

:::answer
999000. `GoodCalls` 1000000 minus 1000 karta hai. Dono hisse mil kar das lakh hain. Yeh success ka floor hai, 99.9 percent ki promise ke saath. Page tab hai jab failures is 1000 ko kha jaayein, har ek error line pe nahi.
:::

## Interview Q&A

:::qa
Log, metric, trace, aur SLO alag kyun hain?
---
Log ek event hai, ek call ki detail. Metric ek number hai, jaise failures ki ginti. Trace us request ke hops hain, taaki dheeme number ka hop pata chale. SLO budget hai. Is lesson mein das lakh ka 0.1 percent, yaani 1000 failures, aur 999000 calls pass. Yeh 99.9 percent success hai. Charon ko monitoring keh dena jawab nahi hai. Har ek ka sawal alag hai. Tool ka naam un sawalon ko nahi badalta.
:::

:::qa
Kaunsa page insaan ko jagata hai?
---
Woh page jo error budget ke burn se juda ho. Jab failures is lesson ke 1000 ke kareeb jaayein, tab aap uthte ho. Har log line pe phone nahi bajta, kyunki das lakh lines mein se kai error roz aa sakte hain aur budget phir bhi bacha ho sakta hai. Uthne ke baad log kholo, phir trace. Ulta order raat bhar padhta hai aur subah batata hai ki promise kal toot chuki thi.
:::

:::qa
1000 aur 999000 aate kahan se hain?
---
`ErrorBudget` 1000000 ko 1000 se bhaagta hai, print 1000. Woh 0.1 percent hai, kyunki 1/1000 wahi hissa hai. `GoodCalls` 1000000 mein se 1000 ghataata hai, print 999000. Jod 1000000 hi hai. Yeh lesson inputs hain. Das lakh ki jagah 100000 hota to budget 100 hota. Percent wahi, ginti badal jaati. 99.9 percent wahi promise rehti. Inhe kisi dashboard ka screenshot mat kehna.
:::

:::qa
Vendor ki list kyun jawab nahi hai?
---
Observability signal ka naam hai, product ka catalogue nahi. Log event rehta hai chahe aap use kisi bhi collector mein bhejo. Metric number rehta hai. Trace hops rehte hain. SLO budget rehta hai. Interview mein products ginane se yeh nahi pata chalta ki page kab bajega. Page budget pe bajta hai. Pehle char signals alag karo. Phir bolo insaan kis signal pe uthata hai.
:::

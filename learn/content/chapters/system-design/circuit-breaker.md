---
title: Circuit breaker
slug: circuit-breaker
section: system-design
description: Teen failures breaker ko open karti hain, aur half-open pe sirf ek trial chalta hai.
tags: [breaker, failure, half-open]
template: concept
code: java
---

## Why it matters

Ek dheeme program ko baar baar call karna baaki threads ko bhi wait mein daal deta hai. Bahut si failures ke baad thodi der call band karo, taaki aur load na daalo. Interviewer teen states maangta hai, aur yeh poochta hai ki failure ke baad call kyun rukti hai. Asli job mein payment call fail ho to search ko usi wait mein nahi ulajhna chahiye. Yeh lesson assumption hai: teen failures pe program 1 print karta hai. Half-open pe ek trial allowed hai, woh bhi 1 print karta hai. In numbers ko kisi company ka naapa hua graph mat samajhna.

## Definition

Circuit breaker ka matlab hai ki bahut si failures ke baad aap thodi der call band kar do, taaki aur load na daalo. Yeh call ke aage ek chhota state machine hai. Closed mein call jaati hai aur failures ginte hain. Open mein aap dependency ko call nahi karte, turant fail karte ho. Dependency woh doosra program hai jispe aap call karte ho. Half-open mein sirf ek trial jaata hai, taaki uthte hue program pe bheed na gire.

Chhota example: teen failures, print 1. Half-open flag 1 ho to trials bhi 1 hain. Loop 2 hota to print 0 hota, kyunki 2, 3 se chhota hai.

## How it works

### Closed

Closed mein call dependency tak jaati hai. Har failure counter badhata hai. `OpenAfter` failures ko 0 se shuru karta hai aur loop teen baar badhata hai. Teen ke baad `failures >= 3` sach hai, isliye program 1 print karta hai. Is lesson mein 1 ka matlab hai: breaker open ho gaya. 0 ka matlab hota: abhi closed raho. Aap threshold ko 3 isliye dekh rahe ho kyunki yahi is file ka input hai. Production SLO nahi hai.

Success pe ek asli breaker count ko wapas 0 karta hai. Yeh chhota program success path nahi dikhata. Woh sirf open hone ka faisla dikhata hai. Agar aap loop ko 2 baar chalao, 2 >= 3 jhoot hai, print 0 hoga. Teen poora hona chahiye.

Timeout bhi failure hai, warna dheemi call kabhi return nahi karti aur thread wait mein reh jaata hai. Breaker tab kaam ka hai jab call ruk kar failure gine. Bina timeout ke closed state mein bhi pool bhar sakta hai. Yahan yaad rakho: open tab madad karta hai jab aap call ko chhod chuke ho.

### Open

Open ka matlab hai ab call mat bhejo. Aap fallback dete ho, ya seedha error, dependency ke wait ke bina. Threads wahan baith kar timeout tak nahi ruke. Yahi wajah hai breaker ki. Retry ki tight loop open ke dauran wahi nuksan hai jo aap rokna chahte the. Retry ka matlab hai fail ke baad phir se try karna. Log mein failure likh sakte ho. Call nahi.

Ek timer, jo is program mein nahi hai, baad mein state ko half-open karta hai. Timer chhota ho to aap uthte hue host pe jaldi laut te ho. Timer lamba ho to users ko der tak fallback dikhta hai. Dono lesson choices hain. In files mein timer nahi chalta, isliye output stable rehta hai.

### Half-open

Half-open pe ek trial allowed hai. `HalfOpenTrial` `open` ko 1 rakhta hai. `open == 1` sach hai, trials 1 hai, print 1 hai. Agar flag 0 hota, trials 0 hote, matlab koi trial nahi. Comment yahi kehta hai: half open ke dauran ek trial.

Woh ek trial pass ho to state closed hoti hai aur count 0. Fail ho to state phir open hoti hai. Ek se zyada trial bhej doge to jo host ab utha hai, uspe wahi bheed aa jayegi jisne use giraaya tha. Isliye half-open ek darwaza hai, ek naya flood nahi.

Doosre callers us ek trial ka result wait karte hain, ya fallback lete hain. Woh khud trial nahi ban te. Yahi half-open aur closed ka farq hai. Closed mein har call jaati hai. Half-open mein ginti 1 hai, is lesson ke hisaab se.

| | closed | open | half-open |
| --- | --- | --- | --- |
| Call | Dependency tak jaati hai | Call band, fallback ya error | Sirf ek trial |
| Failure | Count badhta hai | Nayi call count nahi badhati | Trial fail ho to phir open |
| Is lesson ka print | Teen ke baad 1, matlab open | Open ho chuka, call mat bhejo | Flag 1 pe trials 1 |
| Thread | Reply ka wait ho sakta hai | Wait nahi, turant jawab | Ek caller try karta hai |
| Galati | Timeout na gino to dheema call chip jati hai | Open mein tight retry | Kai trials ek saath |

Kaun sa state chunoon? Aap chunte nahi, machine chalti hai. Teen failures closed se open. Phir ek trial half-open. Pass pe closed, fail pe open. 3 aur 1 ko yaad mat rakho jaise company ne naapa ho. Threshold badlo to `OpenAfter` ka 1, 0 ban sakta hai. Half-open ka ek trial badal kar 5 kar doge to recovering host phir dabega. Yeh lesson inputs hain.

Fallback ko sach mat banao. Khali cart dikhana theek hai jab payment down ho. Seat confirm dikhana theek nahi, kyunki seat mili nahi. Open state jhoot bol kar success na likhe.

## Example

Pehle teen failures. Phir half-open ka ek trial. Dono program 1 print karte hain, alag wajah se.

```java OpenAfter.java run
public class OpenAfter {
    public static void main(String[] args) {
        // three failures open the breaker
        int failures = 0;
        for (int i = 0; i < 3; i++) failures++;
        System.out.println(failures >= 3 ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

```java HalfOpenTrial.java run
public class HalfOpenTrial {
    public static void main(String[] args) {
        // one trial is allowed while half open
        int open = 1;
        int trials = open == 1 ? 1 : 0;
        System.out.println(trials);
    }
}
```

**Expected output**

```output
1
```

`OpenAfter` mein loop `i` ko 0, 1, 2 chalata hai. Har baar failures badhta hai, ant mein 3. 3 >= 3 sach hai, isliye 1. Woh 1 state ka naam nahi chapta. Woh haan hai: threshold poori hui, breaker open. `HalfOpenTrial` failures nahi ginta. Woh sirf yeh kehta hai ki half-open flag 1 hai to trials 1 hain. Dono 1 ek jaise dikhte hain, matlab alag hai. Pehla open hone ka signal hai. Doosra allowed trial ki ginti hai.

In dono ko mila kar padho. Pehle teen failures, print 1, ab open. Baad mein half-open, print 1, ek trial. Aap beech mein sau retries nahi jodte. Lesson itna hi hai.

## Common mistakes

- Open state mein tight retry chala dena, breaker ka maksad hi mit jaata hai.
- Teen failures ko kisi company ka measured threshold keh dena.
- Half-open pe kai trials ek saath bhej dena.
- Timeout ko failure na ginna, taaki dheemi call hamesha closed mein atki rahe.
- Open fallback mein jhoot ka success likh dena, jaise seat mil gayi ho.
- Ek hi breaker ko do alag dependencies pe share kar dena.

## Summary

- **Breaker.** Bahut si failures ke baad thodi der call band karo, taaki aur load na daalo.
- **Closed.** Call jaati hai, aur teen failures pe yeh lesson 1 print karke open kehta hai.
- **Open.** Aap dependency ko call nahi karte. Fallback ya error turant milta hai.
- **Half-open.** Ek trial allowed hai. Flag 1 pe program trials 1 print karta hai.
- **Assumption.** 3 aur 1 lesson inputs hain. Company ka naapa hua graph nahi. Do failures pe print 0 hota.

## Practice

1. `OpenAfter` teen failures pe kya print karta hai, aur 1 ka matlab kya hai?

:::answer
1. Loop failures ko 3 tak le jaata hai, aur 3 >= 3 sach hai. 1 ka matlab hai breaker open ho gaya. Yeh company ka outage count nahi hai. Loop 2 hota to print 0 hota, kyunki 2 >= 3 jhoot hai.
:::

2. Half-open flag 1 ho to kitne trials allowed hain?

:::answer
1. `HalfOpenTrial` `open == 1` pe trials 1 rakhta hai aur 1 print karta hai. Flag 0 hota to trials 0 hote. Ek se zyada trial recovering host pe wahi bheed lautata hai.
:::

## Interview Q&A

:::qa
Closed, open, aur half-open mein farq kya hai?
---
Circuit breaker bahut si failures ke baad thodi der call band karta hai, taaki aur load na daalo. Closed mein har call dependency tak jaati hai aur failure count badhta hai. Teen failures pe is lesson ka program 1 print karta hai, matlab open. Open mein aap call nahi bhejte, turant fallback ya error dete ho, taaki threads wait mein na phansen. Half-open mein sirf ek trial jaata hai. Trial pass ho to closed, fail ho to phir open. Teen states ka kaam alag hai, naam yaad rakhne se kaam nahi chalta.
:::

:::qa
Open state mein call band kyun karte ho?
---
Kyunki fail ho raha program pe retry threads ko rok leti hai. Retry ka matlab hai fail ke baad phir se try karna. Jo users search ya koi aur kaam kar rahe hain, woh bhi us wait mein ulajh sakte hain agar pool shared ho. Open ka jawab turant hota hai. Aap dependency ke timeout tak nahi baithe. Tight retry open ke dauran breaker ko bekaar bana deti hai. Call tab wapas jaati hai jab half-open ka ek trial yeh dikha de ki host jawab de raha hai.
:::

:::qa
Half-open pe ek se zyada trial kyun nahi?
---
Host abhi utha hai. Sau callers ek saath gaye to wahi load laut aata hai jisne use pehle giraya. Is lesson mein flag 1 hai aur trials 1 hai, program 1 print karta hai. Doosre callers us ek result ka wait karte hain ya fallback lete hain. Woh khud trial nahi ban te. Ek trial fail ho to state open rehti hai. Pass ho to closed, aur tab normal calls wapas shuru hoti hain.
:::

:::qa
Kya teen failures ek production measurement hai?
---
Nahi. Yeh is file ka lesson input hai. `OpenAfter` loop teen baar badhata hai aur 1 print karta hai kyunki 3 >= 3. Aap threshold 5 rakhoge to yahi program 0 print karega jab tak loop 5 na ho. Do baar ka loop 0 print karta hai, kyunki 2 >= 3 jhoot hai. Interview mein bolo: state machine closed, open, half-open hai, aur threshold ek assumption hai jo badalne pe print badalta hai. Kisi company ne teen naapa, aisa claim mat karo.
:::

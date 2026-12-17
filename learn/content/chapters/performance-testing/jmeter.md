---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
description: "JMeter plan ek XML file hai. Thread group 10 threads aur 5 second ramp rakhta hai, sampler GET /cards/1 bhejta hai, aur result file result.jtl mein save hoti hai."
tags: ["jmeter", "sampler", "thread-group"]
code: none
template: concept
---

## Why it matters

Graph akela yeh nahi batata ki kitne threads chale, kaun sa URL maanga gaya, aur rows kis file mein girin. Bina plan file ke aap 180 ms ko kisi bhi request ka number bana dete ho. Interviewer thread group, sampler, aur listener alag poochta hai, aur non-GUI command bhi poochta hai. Asli job mein `desk.jmx` repo mein rehti hai, aur job wahi file CLI se chalati hai. Yeh page JMeter start nahi karta.

## Definition

JMeter test plan ek XML file hai jo load test ka shape rakhti hai. English mein ise test plan kehte hain. Thread group threads ka count aur ramp rakhta hai. HTTP sampler ek request likhta hai. Result collector samples ko file mein save karta hai. Chhota example: `num_threads` 10 hai, `ramp_time` 5 hai, request GET `https://example.com/cards/1` hai, aur file `result.jtl` hai. 10, 5, aur baad ka p95 lesson numbers hain.

## How it works

### CLI plan ko GUI ke bina chalati hai

JMeter ki window plan likhne ke liye hoti hai. Job window nahi khol sakti, kyunki window ek insaan ka click maangti hai. Isliye command non-GUI mode use karti hai. `-n` ka matlab window band hai. `-t desk.jmx` plan file ka path hai. `-l result.jtl` har sample ki row us file mein likhta hai. `-e -o report` us file se HTML report folder banata hai. Char flags isliye ek saath hain kyunki run, log, aur report alag kaam hain. Sirf `-n -t` chalaoge to test chal sakta hai aur padhne ko file na bache. Report folder khali tab banta hai jab jtl pehle se maujood ho. Isliye `-l` `-e` se pehle aata hai.

```sh
jmeter -n -t desk.jmx -l result.jtl -e -o report
```

`desk.jmx` ka naam lesson ka naam hai. Aap apni file ka naam rakh sakte ho, par command ka shape yahi rehta hai. Report folder pehle se bhara ho to JMeter us path ko overwrite karne se rokta hai. Isliye job nayi run se pehle purana `report` folder hata deti hai. Yeh detail command ke flags se aati hai, kisi graph ke rang se nahi.

### Thread group count aur ramp alag rakhta hai

`ThreadGroup.num_threads` kitne threads ek saath kaam karenge, yeh number hai. Is lesson mein woh 10 hai. 10 ka matlab das log nahi hai. Das threads hain jo wahi sampler chalate hain. `ThreadGroup.ramp_time` un das ko kitni second mein shuru kare, yeh number hai. Is lesson mein woh 5 hai. Ramp isliye hai kyunki das threads ek hi millisecond mein start hon to sawal spike ban jaata hai, jabki aapne chhota steady load poocha tha. 5 second ka matlab har aadhe second ke kareeb ek naya thread aata hai. Scheduler yahan false hai, kyunki duration alag property hai aur is fragment ka sawal count aur ramp hai. 10 aur 5 lesson numbers hain, kisi company ka traffic nahi.

Loop yahan ek baar hai. Ek loop isliye kaafi hai kyunki chapter ka sawal request ka shape hai, ghante ka hold nahi. Agar loops 1 ki jagah bahut bada number ho, to samples 10 se kahin zyada ho jaate hain aur summary ka matlab badal jaata hai. Aap loop tab badalte ho jab sawal badalna ho.

### Sampler URL ko chaar hisson mein likhta hai

HTTP sampler ek request hai. JMeter URL ko ek lambi string ki tarah nahi rakhta. Protocol, domain, path, aur method alag properties hain, kyunki report ko pata hona chahiye ki kaun sa hissa badla. Is fragment mein protocol `https` hai, domain `example.com` hai, path `/cards/1` hai, aur method `GET` hai. GET isliye hai kyunki card padhna hai, naya card banana nahi. Path khali chhodoge to row save ho jaayegi aur baad mein yeh nahi pata chalega ki home page maanga gaya ya card. Domain alag isliye hai taaki aap path same rakh kar host badal sako. `example.com` lesson host hai. Aap baad mein apna host likhte ho. Sampler response ka time khud decide nahi karta. Time sample ke baad aata hai, request ke shape ke baad nahi.

### Result collector row ko yaad nahi rehne deta

Result collector request nahi bhejta. Woh har sample ki row `result.jtl` mein likhta hai. `-l` aur collector ka filename same rakho, warna ek command ek file likhe aur collector doosri. HTML report usi jtl ko padhti hai. Bina collector ya bina `-l` ke run khatam ho sakti hai aur aapke paas sirf ek feeling reh jaati hai ki tez tha. Feeling har reader pe badalti hai. File wahi rehti hai. Listener ka purana naam bhi yahi kaam hai: result save karna. Is fragment mein class `ResultCollector` hai aur test name `Summary` hai. Graph ki zaroorat tab padti hai jab rows pehle se file mein hon.

| | Thread group | HTTP sampler | Result collector |
| --- | --- | --- | --- |
| Kya hai | Threads ka count aur ramp | Ek HTTP request | Samples ki file |
| Syntax | `num_threads` 10, `ramp_time` 5 | GET `https://example.com/cards/1` | `filename` `result.jtl` |
| Kab use karo | Sawal ka size likhna ho | Kaun sa URL hai yeh likhna ho | Rows baad mein padhni hon |
| Speed ya memory | Khud request nahi bhejta | Ek path, ek method | Rows rakhta hai, request nahi |
| Common pitfall | 10 ko company traffic keh dena | Path khali chhod dena | Run ko yaad se pass keh dena |

Teeno rakho, kyunki count, request, aur saved rows alag kaam hain. Ek gayab ho to report ka sawal adhoora reh jaata hai.

Lesson summary yeh hai: 10 samples, 0 errors, p95 180 ms. Yeh kisi company ka measurement nahi hai. 180 ms isliye ek number hai taaki aap column ka naam seekho. p95 ka matlab hai ki 95 percent in lesson samples ka time 180 ms ya usse kam tha. Har thread ne 180 wait kiya, yeh line yeh nahi kehti. Errors 0 ka matlab is lesson row mein koi sample fail nahi hua. Time aur errors alag columns hain. Dono ko ek word tez mat banao.

## Example

Plan ka hissa neeche hai. Thread group pehle aata hai, sampler uske hash tree mein aata hai, collector usi tree mein result file ka naam rakhta hai. Aap in elements ko `desk.jmx` ke test plan ke neeche paste kar sakte ho.

```xml
<ThreadGroup guiclass="ThreadGroupGui" testclass="ThreadGroup" testname="Readers">
  <stringProp name="ThreadGroup.num_threads">10</stringProp>
  <stringProp name="ThreadGroup.ramp_time">5</stringProp>
  <boolProp name="ThreadGroup.scheduler">false</boolProp>
</ThreadGroup>
<hashTree>
  <HTTPSamplerProxy guiclass="HttpTestSampleGui" testclass="HTTPSamplerProxy" testname="Get card">
    <stringProp name="HTTPSampler.domain">example.com</stringProp>
    <stringProp name="HTTPSampler.protocol">https</stringProp>
    <stringProp name="HTTPSampler.path">/cards/1</stringProp>
    <stringProp name="HTTPSampler.method">GET</stringProp>
  </HTTPSamplerProxy>
  <hashTree/>
  <ResultCollector guiclass="SummaryReport" testclass="ResultCollector" testname="Summary">
    <stringProp name="filename">result.jtl</stringProp>
  </ResultCollector>
  <hashTree/>
</hashTree>
```

`num_threads` 10 lesson count hai. `ramp_time` 5 lesson seconds hain. Path `/cards/1` card number 1 maangta hai. Collector `result.jtl` likhta hai, wahi naam jo `-l` flag use karta hai.

Neeche wali summary ek lesson sample hai. Errors kitne hain, yeh guess karo.

```output
summary = 10 samples, 0 errors, p95 180 ms
```

Samples 10 hain, kyunki lesson mein 10 threads aur ek loop hai. Errors 0 hain. p95 180 ms hai. Teeno numbers lesson summary ke hain. Inhe company ke dashboard ka hafte ka result mat kaho. Command `-e -o report` isi jtl se folder banati hai.

Khud try karo. Ramp time 0 kar do aur threads 10 hi rehne do. Sawal kaun sa ban jaata hai?

:::answer
Das threads ek hi pal mein start ho jaate hain. Steady load ki jagah sawal spike jaisa ho jaata hai, chahe path wahi `/cards/1` ho. Ramp 5 isliye alag property hai taaki start dheere ho. 0 aur 5 dono lesson numbers hain.
:::

## Common mistakes

- Sirf GUI ka screenshot rakhna aur `desk.jmx` repo mein na rakhna.
- `num_threads` 10 ko kisi company ka live traffic keh dena.
- Sampler ka path khali chhod dena, taaki row yeh na kahe ki card maanga gaya.
- `-l` ka naam aur collector ka `filename` alag rakh dena.
- p95 180 ms ko har user ka wait keh dena. Yeh lesson summary ka percentile hai.

## Summary

- **Command.** `jmeter -n -t desk.jmx -l result.jtl -e -o report` plan chalati hai aur report folder banati hai.
- **Thread group.** `num_threads` 10 hai aur `ramp_time` 5 hai. Dono lesson numbers hain.
- **Sampler.** GET `https://example.com/cards/1` protocol, domain, path, aur method mein likha hai.
- **Collector.** `ResultCollector` rows `result.jtl` mein likhta hai, taaki report ke paas file ho.
- **Lesson summary.** 10 samples, 0 errors, p95 180 ms ek lesson sample hai, company ka measurement nahi.

Agla chapter k6 hai. Wahan ek script `vus` aur `duration` options mein rakhti hai aur `k6 run script.js` se chalti hai.

## Practice

1. `jmeter -n -t desk.jmx -l result.jtl -e -o report` mein `-n`, `-l`, aur `-e -o` alag-alag kya karte hain?

:::answer
`-n` window ke bina chalata hai. `-t` plan file `desk.jmx` hai. `-l` samples `result.jtl` mein likhta hai. `-e -o report` us file se HTML report folder banata hai. Bina `-l` ke report ke paas rows nahi hoti. 10 samples wali summary ek lesson sample hai.
:::

2. Thread group mein `ramp_time` 5 kyun hai jab `num_threads` pehle se 10 hai?

:::answer
10 threads ka count hai. 5 un threads ko start karne ki der hai, second mein. Bina ramp ke das threads ek pal mein shuru ho jaate hain aur sawal spike ban sakta hai. Dono lesson numbers hain. Sampler phir bhi GET `/cards/1` hi rehta hai.
:::

## Interview Q&A

:::qa
JMeter plan ke teen hisse kaun se hain, aur command kaun si hai?
---
Thread group threads ka count aur ramp rakhta hai. HTTP sampler ek request hai, is lesson mein GET https://example.com/cards/1. Result collector rows result.jtl mein likhta hai. Command jmeter -n -t desk.jmx -l result.jtl -e -o report hai. -n window band rakhta hai taaki job wahi file chala sake.
:::

:::qa
num_threads 10 aur ramp_time 5 ka matlab kya hai?
---
10 das threads hain, das log nahi. 5 woh seconds hain jinmein yeh threads start hote hain, taaki sab ek millisecond mein na uthen. Dono is lesson ke numbers hain. Inhe kisi company ke traffic ka measurement mat kaho. Sampler alag hai, woh URL likhta hai.
:::

:::qa
Sampler path khali kyun nahi chhodte?
---
Path yeh kehta hai ki kaun sa card maanga gaya. Khali path pe home page aur /cards/1 ek jaise dikhte hain, aur saved row baad mein galat sawal padh leti hai. Is fragment mein path /cards/1 hai, method GET hai, domain example.com hai. Protocol https alag property hai kyunki JMeter URL ko hisson se jodta hai.
:::

:::qa
Result collector request kyun nahi bhejta?
---
Collector ka kaam sample ki row file mein rakhna hai. Request HTTP sampler bhejta hai. Agar collector bhi request bheje, to aap yeh nahi bata paoge ki time kahan se aaya. result.jtl woh file hai jise -l flag aur HTML report dono padhte hain. Bina file ke 180 ms sirf ek yaad reh jaati hai.
:::

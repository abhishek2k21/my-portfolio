---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
description: "JMeter plan mein thread group, sampler, aur listener hota hai. GUI yahan open nahi hai. Path ke bina sampler reject hota hai."
tags: ["jmeter", "sampler", "thread-group"]
code: java
template: concept
---

## Why it matters

Plan ka screenshot buttons dikhata hai, aur woh yeh nahi kehta ki users kaun se hain, request kaun si hai, aur result kahan save hua. Bina in teen naam ke aap graph padh nahi sakte, kyunki aap yeh nahi jaante ki graph kis sawal ka hai. Interviewer thread group, sampler, aur listener alag-alag poochta hai, aur yeh bhi poochta hai ki path khali ho to kya karna hai. Asli job mein review plan file ka hota hai jo repo mein rehti hai. GUI ka screenshot us file ki jagah nahi leta, aur is page pe GUI open nahi hai.

## Definition

JMeter plan ke teen hisse hain: thread group, sampler, aur listener. Thread group users hai. Sampler request hai. Listener result save karta hai. English mein in teen ko thread group, sampler, aur listener kehte hain. GUI is page pe open nahi hai. Aap naam seekhte ho, buttons nahi.

Chhota example: sampler ka path khali string hai. Program `reject` print karta hai. Path ke bina yeh pata nahi chalta ki request checkout thi ya home page. Save hui row baad mein padhi nahi ja sakti.

## How it works

### Thread group users hai

Thread group isliye pehla hissa hai kyunki bina count ke sampler yeh nahi kehta ki sawal kitna bada hai. Ek request ek functional check ho sakti hai. Kai scripts ek saath wahi request bhejein, tab performance ka sawal banta hai. Thread group woh count rakhta hai. Woh khud request nahi bhejta. Woh sirf yeh kehta hai kitni scripts chalengi. Is page pe koi number thread group ke andar measure nahi hua. Agar aap baad mein count likho, use lesson assumption kaho. Yeh kisi company ka traffic nahi hai. GUI band hone ka matlab yeh nahi ki hissa gayab hai. Hissa ka naam file mein rehta hai. Aap wahi naam bolte ho.

### Sampler request hai, aur path zaroori hai

Sampler ek request hai. Request tab adhoori hai jab path khali ho. Path woh hissa hai jo kehta hai kaun sa URL chalna hai. Checkout aur home page alag sawal hain. Dono ko ek khali sampler mein daal doge to result row yeh nahi bata payegi ki kaun sa sawal poocha gaya. Isliye khali path pe program `reject` kehta hai. Reject ka matlab plan save karne layak nahi hai. Aap pehle path likhte ho, phir baaki plan ki baat karte ho. Sampler response bhi nahi padhta yahan. Woh kaam listener ki saved row ka hai. Sampler ka kaam request ka shape likhna hai: method aur path. Method ke bina bhi request adhoori hoti hai, par is page ka program sirf path check karta hai, kyunki path hi woh hissa hai jo do pages ko alag karta hai.

### Listener result save karta hai

Listener request nahi bhejta. Woh row save karta hai taaki baad mein samples, errors, aur time padhe ja sakein. Bina listener ke run ho sakta hai aur padhne ke liye kuch na bache. Tab aap yaad se bolte ho ki tez tha. Yaad ek feeling hai. Saved row wahi rehti hai. Isliye teen hisse ek set hain. Thread group count deta hai, sampler request deta hai, listener row rakhta hai. Ek gayab ho to sawal badal jata hai. Listener graph bana sakta hai, par is page pe graph nahi hai. Aap sirf yeh seekhte ho ki result ko save karna plan ka hissa hai, baad ka optional kaam nahi.

Neeche ka outline example hai. Yeh woh file nahi hai jise JMeter ne khola ho. GUI yahan open nahi hai, aur koi plan run nahi hua.

```text
thread group: users
sampler: GET /checkout
listener: save the row
```

### Order file mein kyun hai

Teen naam usi order mein hain jis order mein aap plan padhte ho. Pehle yeh jaano kitni scripts hain, phir yeh jaano request ka path kya hai, phir yeh jaano row kahan save hogi. Ulta padhoge to aap result ko dekh kar count guess karoge. Guess plan ko ulta padhna hai. Order file ka hissa hai. GUI is order ko buttons mein chhupa sakti hai. Text fence use chhupata nahi. Isliye outline upar se neeche padha jaata hai. Koi number is outline mein measure nahi hua. `/checkout` lesson path hai. Use company ke traffic se mat jodo.

| | Thread group | Sampler | Listener |
| --- | --- | --- | --- |
| Kya hai | Users ka count | Ek request | Saved result |
| Syntax | `thread-group` | `sampler` plus a path | `listener` |
| Kab use karo | Sawal ka size likhna ho | Kaun sa path hai yeh likhna ho | Row baad mein padhni ho |
| Speed ya memory | Khud request nahi bhejta | Ek path, ek request | Row rakhta hai, request nahi |
| Common pitfall | Count ko company traffic keh dena | Path khali chhod dena | Run ko yaad se pass keh dena |

Teeno rakho, kyunki count, request, aur saved row alag kaam hain. Ek ke bina plan ka sawal adhoora reh jaata hai.

Is page ka koi number measured result nahi hai. Outline mein `/checkout` ek lesson path hai. JMeter ne use khola nahi. Aap shape pehchante ho. Aap dashboard claim nahi karte.

## Example

Pehla program teen naam print karta hai. Output se pehle guess karo: pehli line kya hai?

```java PlanParts.java run
public class PlanParts {
    public static void main(String[] args) {
        // three parts of a JMeter plan, named without the GUI
        System.out.println("thread-group");
        System.out.println("sampler");
        System.out.println("listener");
    }
}
```

**Expected output**

```output
thread-group
sampler
listener
```

Pehli line users ka hissa hai. Doosri request hai. Teesri saved result hai. Program GUI nahi kholta. Woh sirf teen naam us order mein rakhta hai jis order mein aap plan padhte ho: pehle count, phir request, phir row.

Doosra program khali path dekhta hai. Path `""` hai. Line kya hogi?

```java SamplerPath.java run
public class SamplerPath {
    public static void main(String[] args) {
        // a sampler with no path is rejected
        String path = "";
        if (path.isEmpty()) {
            System.out.println("reject");
        } else {
            System.out.println("keep");
        }
    }
}
```

**Expected output**

```output
reject
```

`isEmpty` true hai, isliye line `reject` hai. `keep` tab hota jab path mein kuch ho. Khali path isliye reject hai kyunki saved row baad mein yeh nahi bata payegi ki request kaun si thi. Yeh JMeter ka live error dialog nahi hai. Yeh lesson ka rule hai, plain Java mein.

Khud try karo. Path `"/checkout"` ho to program kaun si line print karega, aur kyun?

:::answer
Path khali nahi hai, isliye line `keep` hogi. Sampler ke paas path hai, to request ka shape likha ja sakta hai. Yeh phir bhi JMeter ka run nahi hai. GUI open nahi hai. `keep` sirf itna kehta hai ki path maujood hai.
:::

## Common mistakes

- GUI ke buttons ko plan ka plan maan lena. Plan teen naam hai, screenshot nahi.
- Sampler ko path ke bina save karna. Khali path `reject` hai.
- Listener ko optional sochna. Bina saved row ke result yaad reh jaata hai.
- Thread group ke count ko kisi company ka traffic keh dena. Is page pe measurement nahi hai.
- Teeno naam ek hi word "plan" mein mila dena. Interview teen alag poochta hai.

## Summary

- **Teen hisse.** Plan mein thread group, sampler, aur listener hota hai. GUI is page pe open nahi hai.
- **Thread group.** Yeh users hai, matlab kitni scripts chalengi. Yeh khud request nahi bhejta.
- **Sampler.** Yeh request hai. Path khali ho to plan `reject` hota hai, kyunki row baad mein nahi padhi ja sakti.
- **Listener.** Yeh result save karta hai. Bina uske run yaad ban kar reh jaata hai.
- **Example outline.** Text fence ek example hai. Yeh woh file nahi hai jise JMeter ne khola ho.

Agla chapter k6 Script Shape hai. Wahan aap function aur options alag karoge, aur 10 virtual users ko lesson option kahoge.

## Practice

1. Thread group, sampler, aur listener ka kaam ek-ek line mein kya hai?

:::answer
Thread group users ka count rakhta hai. Sampler ek request hai, aur uske paas path hona chahiye. Listener result ki row save karta hai. Teeno alag hain. GUI is page pe open nahi hai, aur outline example text hai, woh file nahi jise JMeter ne khola ho.
:::

2. Sampler ka path khali ho to program kya print karta hai, aur wajah kya hai?

:::answer
Program `reject` print karta hai. Khali path yeh nahi kehta ki request checkout thi ya home page. Saved row baad mein galat sawal padh legi. Path likhne ke baad hi sampler rehne layak hai. Yeh JMeter ka live dialog nahi hai.
:::

## Interview Q&A

:::qa
JMeter plan ke teen hisse kaun se hain?
---
Thread group, sampler, aur listener. Thread group users hai, matlab kitni scripts chalengi. Sampler request hai, aur uske paas path hota hai. Listener result save karta hai taaki baad mein row padhi ja sake. GUI is page pe open nahi hai. Aap naam bolte ho, buttons nahi.
:::

:::qa
Sampler ka path khali kyun nahi chhodte?
---
Path yeh kehta hai kaun si request chali. Checkout aur home page alag sawal hain. Khali path pe dono ek jaise dikhte hain, isliye lesson `reject` kehta hai. Saved row baad mein yeh nahi bata payegi ki sawal kya tha. Pehle path likho, phir plan ki baaki baat karo.
:::

:::qa
Listener request kyun nahi bhejta?
---
Listener ka kaam row save karna hai. Request sampler bhejta hai. Agar listener bhi request bhejne lage, to aap yeh nahi bata paoge ki result kahan se aaya. Bina listener ke run ho sakta hai aur padhne ko kuch na bache. Tab tez ek yaad reh jaati hai, saved row nahi.
:::

:::qa
Is page pe JMeter kyun start nahi hota?
---
Is page ka sawal plan ka shape hai, button ka dabana nahi. GUI open nahi hai. Text fence ka outline example hai. Woh file nahi hai jise JMeter ne khola ho. Aap thread group, sampler, aur listener pehchante ho. Live graph is chapter ka result nahi hai.
:::

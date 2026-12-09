---
title: "CI/CD rollouts and production security"
slug: cicd-rollouts
section: system-design
description: "200 requests ka 5 percent canary 10 hai, aur 6 instances batch 2 mein 3 rolling steps lete hain."
tags: ["cicd", "canary", "rollout"]
template: concept
code: java
---

## Why it matters

Nayi build ek saath sab users pe chadh jaaye to ek bug sabko lagta hai. Interviewer poochta hai ki pehle kitna traffic naya code dekhta hai, aur rollback pehle se bola hai ya baad mein ummeed hai. Asli job mein fee page ki nayi build pehle chhote hisse pe jaati hai, secret git mein nahi hota, aur deploy wala login customer table nahi padhta. Yeh lesson assumption hai: 200 requests ka 5 percent 10 hai. 6 instances, batch 2, steps 3 hain. Yeh kisi product ka naapa hua deploy nahi hai.

## Definition

CI ka matlab pipeline har change ko build aur test karti hai. CD ka matlab tested build production tak ja sakti hai. Rollout woh tarika hai jis se traffic nayi build pe shift hota hai. Blue-green do poori copies rakhta hai aur ek kadam mein switch karta hai. Canary pehle chhota hissa bhejta hai. Rolling thodi instances ek saath badalta hai.

Do notice boards socho. Blue-green poora board ek saath badal deta hai. Canary pehle das logon ko naya board dikhata hai. Rolling boards ko do-do karke badalta hai, beech mein purana aur naya dono latke rehte hain.

Chhota example: `CanarySlice` 10 print karta hai. `RollingSteps` 3 print karta hai.

## How it works

### Teen tarike

Blue-green do poori copies chalata hai. Purani copy blue ho, nayi green. Traffic ek switch mein green pe chala jata hai. Pehla pal jis mein naya build dikhe, us pal sab traffic naya hai. Rollback wapas blue pe switch hai. Daam yeh hai ki aap do poori copies ka kharcha dete ho, switch se pehle bhi. Galat switch sabko ek saath lagta hai, agar aapne pehle chhota hissa na dekha ho.

Canary pehle chhota hissa bhejta hai. `CanarySlice` `traffic` 200 aur `percent` 5 rakhta hai. Expression pehle guna karta hai, phir 100 se bhagta hai. 200 guna 5 hai 1000, aur 1000 bhaag 100 hai 10. Print 10 hai. Baaki 190 purani build pe rehte hain, is lesson ki tasveer mein. Integer mein 5 bhaag 100 zero hota hai, isliye divide pehle mat karo. File pehle guna karti hai, isliye 10 aata hai. 10 requests rare bug chhod sakti hain. Canary theek dikhe aur baaki traffic baad mein gire, yeh ho sakta hai.

Rolling instances ko thodi thodi karke badalta hai. `RollingSteps` `instances` 6 aur `batch` 2 rakhta hai. 6 bhaag 2 hai 3. Print 3 hai. Har step 2 instances badalta hai. 6, 2 se poora kat ta hai, bachi hui instance nahi. Un 3 steps ke dauran jo instances abhi nahi badli, woh purana code chala rahi hain. Purana aur naya dono serve karte hain. Dono ko ek doosre ka data sehna padta hai, warna beech ka request toot sakta hai.

### Flag, secret, aur rollback

Feature flag running code ke andar ka switch hai. Build machines pe deploy ho chuki ho, aur naya behavior band reh sakta hai. Canary traffic ko nayi build pe bhejta hai. Flag behavior ko chhote hisse pe khol sakta hai jab build pehle se har machine pe ho. Dono ka maqsad ek hai: galat change sabko ek saath na lage. Is lesson mein canary ka number 10 hai. Flag ka alag percent nahi hai.

Secret password ya key hai jo app ko chahiye. Woh git repo mein commit nahi hota. Repo padhne wala har aadmi secret padh leta. Secret alag store mein rehta hai. Deploy identity woh login hai jis se pipeline chalti hai. Least privilege ka matlab hai us login ke paas sirf zaroori hak hon. Woh nayi build kheench sakti hai aur jo secret store use chahiye use padh sakti hai. Customer table padhna uska kaam nahi. Extra hak se ek galat pipeline customer ki rows le ja sakti hai.

Rollback woh plan hai jo aap shuru se pehle bolte ho. "Canary ke 10 requests galat dikhen to traffic purani build pe wapas." Canary bigadne ke baad ummeed rakhna plan nahi hai. Blue-green pe plan switch wapas hai. Rolling pe plan yeh hai ki badli hui instances pe purani build laut aaye, aur aage ki batch ruk jaye.

:::diagram
title: Canary pehle chhota hissa dekhta hai
caption: Pipeline nayi build banati hai, canary pehle 10 requests dekhta hai, aur baaki fleet tab badalti hai jab woh hissa theek lage.
lane: pipeline | canary | rest of fleet
:::

| | blue-green | canary | rolling |
| --- | --- | --- | --- |
| Kya hai | Do poori copies, ek switch | Pehle chhota hissa | Thodi instances ek saath |
| Pehle kitna traffic naya build dekhta hai | Switch pe sab | 200 ka 5 percent, yaani 10 | Pehla batch, 6 mein se 2 |
| Rollback | Wapas purani copy pe switch | Slice band, traffic purani build pe | Badli instances pe purani build |
| Kab use karo | Do copies ka kharcha theek ho | Pehle 10 requests dekhni hon | Do poori copies na ho |
| Common pitfall | Galat switch sabko lagta hai | 10 requests rare bug chhod sakti hain | 3 steps mein dono code chalte hain |

Kaun sa chunoon? Do poori copies ka paisa ho aur ek switch chahiye to blue-green. Pehle 10 dekhne hon to canary. Do copies na ho to rolling, aur beech mein dono code ko sehna padega. Prints 10 aur 3 hain. Traffic ya batch badlo to prints badlenge.

Dobara. 200 ka 5 percent 10 hai. 6 instances, batch 2, teen steps hain. Secret git mein nahi jaata. Deploy login customer table nahi padhti. Rollback pehle bola jata hai.

## Example

Pehle canary. Phir rolling. Guess: 10, phir 3.

```java CanarySlice.java run
public class CanarySlice {
    public static void main(String[] args) {
        // 5 percent of 200 requests
        int traffic = 200;
        int percent = 5;
        System.out.println(traffic * percent / 100);
    }
}
```

**Expected output**

```output
10
```

```java RollingSteps.java run
public class RollingSteps {
    public static void main(String[] args) {
        // 6 instances, 2 at a time
        int instances = 6;
        int batch = 2;
        System.out.println(instances / batch);
    }
}
```

**Expected output**

```output
3
```

`CanarySlice` ki comment kehti hai ki yeh 200 requests ka 5 percent hai. `traffic` 200 hai. `percent` 5 hai. Agli line `traffic * percent / 100` print karti hai. 200 guna 5 hai 1000. 1000 bhaag 100 hai 10. Integer divide yahan poora hai. `println` 10 likhta hai. Baaki requests is print mein nahi hain. Print sirf pehla hissa hai.

`RollingSteps` ki comment kehti hai ki 6 instances hain, ek baar mein 2. `instances` 6 hai. `batch` 2 hai. `println` 6 bhaag 2 likhta hai, yaani 3. Har step do instances badalta hai. Jo abhi nahi badli, woh purana code chala rahi hain. Dono numbers lesson ke inputs hain, kisi deploy ka naapa hua time nahi.

Khud try karo. 200 ka 10 percent kitna hai? File kya print karti hai?

:::answer
20. 200 guna 10, bhaag 100, 20 hai. File percent 5 rakhti hai, isliye 10 print hota hai. `RollingSteps` phir bhi 3 print karta hai, kyunki 6 aur 2 nahi badle.
:::

## Common mistakes

- 10 ko poora traffic kehna. Woh 200 ka 5 percent hai, baaki 190 purane pe hain.
- Rolling ke dauran sirf naya code chal raha hai, yeh kehna. 3 steps mein dono chalte hain.
- Percent ko pehle 100 se bhaag dena. Integer mein 5 bhaag 100 zero hai.
- Secret ko git repo mein rakhna, ya deploy login ko customer table padhne dena.
- Rollback ko canary ke bigadne ke baad sochna. Plan shuru se pehle bolte ho.

## Summary

- **Canary.** 200 requests ka 5 percent 10 hai, baaki purani build pe rehte hain.
- **Rolling.** 6 instances batch 2 mein 3 steps lete hain, aur beech mein dono code chalte hain.
- **Blue-green.** Do poori copies ek switch se badalti hain, rollback wapas switch hai.
- **Flag.** Build deploy ho sakti hai jabki naya behavior switch se band rahe.
- **Hak.** Secret git mein nahi hota, aur deploy login customer table nahi padhti.

Agle chapter mein news feed hai. Feed ka fanout ek write path hai, jise aap har follower ko bhejne se pehle canary karoge.

## Practice

1. `CanarySlice` kya print karta hai, aur 10 kaise banta hai?

:::answer
10. Traffic 200 hai aur percent 5 hai. Pehle guna, 1000, phir 100 se bhag, 10. Yeh pehla hissa hai. Baaki 190 is print mein nahi hain. Divide pehle karoge to integer mein 5 bhaag 100 zero ho jaata hai, isliye file guna pehle karti hai.
:::

2. Rolling ke 3 steps mein purana aur naya code kyun ek saath chalte hain?

:::answer
`RollingSteps` 6 ko 2 se bhagta hai aur 3 print karta hai. Har step sirf 2 instances badalta hai. Jo 4 abhi purani hain, woh purana code chala rahi hain. Isliye beech ke requests dono builds pe ja sakte hain. Dono ko ek doosre ka data sehna padta hai. Blue-green aisa beech nahi rakhta, woh ek switch mein sab badal deta hai.
:::

## Interview Q&A

:::qa
Canary 10 kaise banta hai?
---
`CanarySlice` traffic 200 aur percent 5 rakhta hai. Expression `traffic * percent / 100` hai. 200 guna 5 hai 1000, aur 1000 bhaag 100 hai 10. Integer divide yahan poora hai. Baaki 190 purani build pe rehte hain, is lesson ki tasveer mein. Agar 100 se pehle bhag doge to 5 bhaag 100 integer mein 0 hai. 10 requests rare bug chhod sakti hain, isliye canary theek dikhna baaki fleet ki guarantee nahi hai.
:::

:::qa
Rolling ke 3 steps mein kya dikhta hai?
---
`RollingSteps` 6 instances ko batch 2 se bhagta hai aur 3 print karta hai. Har step 2 instances nayi build pe jaati hain. Jo abhi nahi badli, woh purana code chala rahi hain, isliye purana aur naya dono serve karte hain. 6, 2 se poora kat ta hai. Dono builds ko ek doosre ka data sehna padta hai. Rollback ka matlab aage ki batch rokna aur badli hui instances pe purani build lautana hai.
:::

:::qa
Feature flag deploy se alag kyun hai?
---
Deploy build ko machines pe le jaata hai. Feature flag us running code ke andar ka switch hai. Build har jagah ho sakti hai aur naya behavior band reh sakta hai. Canary traffic ka hissa hai: is lesson mein 200 ka 5 percent, yaani 10. Flag us hisse se alag switch hai, taaki behavior chhote group pe khule jab build pehle se lagi ho. Dono galat change ko sabse door rakhte hain. Flag ka alag percent is file mein nahi hai.
:::

:::qa
Deploy identity customer table kyun nahi padhti?
---
Deploy identity woh login hai jis se pipeline chalti hai. Least privilege ka matlab hai uske paas sirf zaroori hak hon. Woh nayi build kheench sakti hai aur jo secret store use chahiye use padh sakti hai. Customer ki rows padhna deploy ka kaam nahi hai. Extra hak se ek galat pipeline un rows ko le ja sakti hai. Secret git repo mein bhi nahi jaata, kyunki repo padhne wala har aadmi use dekh leta. Rollback ka plan is hak se alag hai, aur woh shuru se pehle bola jata hai.
:::

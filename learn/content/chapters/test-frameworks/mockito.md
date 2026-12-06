---
title: "Mockito as a Counter"
slug: mockito
section: test-frameworks
description: "verify ka model ek counter hai. send ek baar pass. save bina send fail send called 0. Mail nahi jaati."
tags: [mockito, mock, verify]
---

## Introduction

Mockito ek fake object banata hai aur verify se dekhta hai ki method kitni baar call hua. Yahan fake ek counter hai. MockNotify send ek baar karta hai aur pass send called 1 print karta hai. MockMiss save karta hai, send nahi, aur fail send called 0 print karta hai. Dono concept-model hain. org.mockito nahi hai. Netflix ko mail nahi jaati. Classroom order saved hai. Aap network nahi kholte. Aap number badhate ho. Number hi verify hai.

Fresher asli email bhej kar test karta hai. Woh dheela hai aur bahar ki duniya pe depend karta hai. Fake andar rehta hai. Netflix jaisi app notification bhejti hogi. Aap unka provider claim nahi karte. Aap counter rakhte ho. Agar send 0 hai to feature toota hai, chahe UI pass ho. Verify yahi pakadta hai. Assert sirf return value dekhe to send chhoot sakta hai. Dono chahiye: return aur call count.

## 1. Counter

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Counter
subtitle: Jaise Netflix ek aur zero dikhaye
nodes: Send | Count | Pass | Text
captions: once | 1 | line | saved
pill: ok | focus
step: 1. Send | send order saved ek baar. | focus: 0
step: 2. Count | sends 1 ho jata hai. | focus: 1
step: 3. Pass | pass send called 1. | focus: 2
step: 4. Text | Text argument hai, assert nahi. | focus: 3
:::

### 1.1 Ek call

:::steps
title: Ek call
subtitle: Jaise Netflix aur Ek call
nodes: Send | Count | Pass | Text
captions: once | 1 | line | saved
pill: ok | focus
step: 1. Send | send order saved ek baar. | focus: 0
step: 2. Count | sends 1 ho jata hai. | focus: 1
step: 3. Pass | pass send called 1. | focus: 2
step: 4. Text | Text argument hai, assert nahi. | focus: 3
:::

MockNotify sends ko 0 se shuru karta hai. send usse 1 karta hai. if 1 ke barabar ho to pass. Netflix notification ek baar jaani chahiye, do baar nahi aur zero nahi. Classroom mein do baar ka test nahi hai. Aap ek exact count maangte ho. times(1) yahi hai. Text order saved print nahi hota result mein, kyunki sawal count hai, text nahi. Text alag assert ho sakta hai. Use mat milao. Ek sawal: kitni baar. Sample ek baar hai.

Static counter is file mein ek test ke liye hai. Do test methods is counter ko share karenge to doosra pehle ka 1 dekh lega. Netflix ke suite mein yeh flaky hai. Aap har test se pehle 0 karo, ya counter ko test ke andar rakho. Sample mein ek hi main hai, isliye safe hai. Jab aap doosra test jodog, reset likhna. Parallel mein static aur kharab. Mockito har test naya mock deta hai. Aapka static woh nahi karta. Farq note karo.

Mockito verify ka model ek counter hai. send ek baar hua to pass send called 1.

```java MockNotify.java run
public class MockNotify {
    static int sends = 0;

    static void send(String text) {
        sends = sends + 1;
    }

    public static void main(String[] args) {
        // concept-model
        send("order saved");
        if (sends == 1) {
            System.out.println("pass send called 1");
        } else {
            System.out.println("fail send called " + sends);
        }
    }
}
```

**Expected output**

```output
pass send called 1
```

### 1.2 Miss

:::steps
title: Miss
subtitle: Jaise Netflix aur Miss
nodes: Save | Zero | Fail | Bug
captions: no send | 0 | line | real
pill: ok | focus
step: 1. Save | save send nahi karta. | focus: 0
step: 2. Zero | Counter 0 rehta hai. | focus: 1
step: 3. Fail | fail send called 0. | focus: 2
step: 4. Bug | Yeh feature bug hai. | focus: 3
:::

MockMiss save ke andar send nahi hai. Comment kehta hai no send on this path. Counter 0. Line fail send called 0. Netflix save ke baad mail na jaye to user ko pata nahi. UI success dikha sakta hai. Verify fail dikhayega. Aap dono assert rakhte ho. Sirf UI pass jhooth ho sakta hai. Sirf counter bina save ke bhi adhoora hai. Sample save call karta hai phir count dekhta hai. Order yahi hai. Pehle action, phir verify.

0 ko pass mat samajho. Kabhi kabhi log kehte hain koi error nahi aaya. Error nahi aana send hona nahi hai. Netflix silent fail yahi hai. Aapka fail line usse pakadta hai. expected 1 actual 0 likh sakte ho. Sample chhota hai: fail send called 0. Number hai. Bare fail nahi. Assertions wala format yahan bhi hai. Count bhi ek actual hai.

save ke baad send nahi hua. Counter 0 hai. fail send called 0.

```java MockMiss.java run
public class MockMiss {
    static int sends = 0;

    static void save() {
        // no send on this path
    }

    public static void main(String[] args) {
        // concept-model
        save();
        if (sends == 1) {
            System.out.println("pass send called 1");
        } else {
            System.out.println("fail send called " + sends);
        }
    }
}
```

**Expected output**

```output
fail send called 0
```

## 2. Kya mock hai

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kya mock hai
subtitle: Jaise Netflix fake behaviour dikhaye
nodes: Fake | Real | Slow | Fast
captions: counter | mail | no | yes
pill: ok | focus
step: 1. Fake | Counter fake notifier hai. | focus: 0
step: 2. Real | Asli mail nahi jaati. | focus: 1
step: 3. Slow | Asli mail dheeli hai. | focus: 2
step: 4. Fast | Counter tez aur deterministic hai. | focus: 3
:::

### 2.1 Asli nahi

:::steps
title: Asli nahi
subtitle: Jaise Netflix aur Asli nahi
nodes: Fake | Real | Slow | Fast
captions: counter | mail | no | yes
pill: ok | focus
step: 1. Fake | Counter fake notifier hai. | focus: 0
step: 2. Real | Asli mail nahi jaati. | focus: 1
step: 3. Slow | Asli mail dheeli hai. | focus: 2
step: 4. Fast | Counter tez aur deterministic hai. | focus: 3
:::

Mock asli collaborator ki jagah hai. Notifier asli hota to SMTP hota. Woh network hai, is course mein mana. Counter local hai. Netflix provider ka URL yahan nahi. Aap send method khud likhte ho jo sirf number badhata hai. Woh stub hai. Verify alag step hai, if. Mockito dono karta hai: stub aur verify. Aap dono ko alag dekhte ho. Stub ne send ko count kiya. Verify ne 1 maanga. Miss mein stub save hai jo count nahi karta. Verify phir bhi 1 maangta hai. Fail sahi hai.

Spy asli object ko wrap karta hai. Yahan spy nahi hai. Aap pura fake rakhte ho. Netflix ke half-real tests mushkil hote hain. Classroom mein full fake theek hai. Agar aap asli method call karoge to mail ja sakti hai. Mat karo. Comment no send on this path yahi yaad dilata hai. Assignment mein bhi asli client mat banao. Counter kaafi hai.

### 2.2 Kitni baar

:::steps
title: Kitni baar
subtitle: Jaise Netflix aur Kitni baar
nodes: Zero | One | Two | Exact
captions: miss | ok | bug | number
pill: ok | focus
step: 1. Zero | 0 miss hai. | focus: 0
step: 2. One | 1 expected hai. | focus: 1
step: 3. Two | 2 alag bug hai. | focus: 2
step: 4. Exact | Exact count likho. | focus: 3
:::

times(1) aur times(2) alag hain. Do baar send double mail hai. Netflix user ko do mail bura lagega. Sample mein 2 nahi hai. Aap nayi class mein send do baar karke fail expected 1 actual 2 dikha sakte ho. Zero alag hai, kabhi nahi. Two alag hai, zyada. Ek hi fail shabd dono ko chhupa dega. Number likho. MockMiss 0 dikhata hai. MockNotify 1 dikhata hai. Teesra 2 hoga. Teen counts, teen meanings.

Argument bhi verify hota hai. order saved versus order failed. Sample text check nahi karta. Count kaafi hai is chapter mein. Netflix template id alag assert hai. Aap use mat milao jab tak chapter yeh na ho. Ek baar count. Phir text. Nayi class mein text equals kar sakte ho. Purane programs ko text assert mat bana dena. Unka output count pe locked hai.

## 3. Kya nahi

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kya nahi
subtitle: Jaise Netflix network aur static share dikhaye
nodes: Mail | Http | Sleep | Reset
captions: no | no | no | yes
pill: ok | focus
step: 1. Mail | Mail nahi. | focus: 0
step: 2. Http | HTTP nahi. | focus: 1
step: 3. Sleep | Sleep nahi. | focus: 2
step: 4. Reset | Do tests hon to counter 0. | focus: 3
:::

### 3.1 Band

:::steps
title: Band
subtitle: Jaise Netflix aur Band
nodes: Mail | Http | Sleep | Reset
captions: no | no | no | yes
pill: ok | focus
step: 1. Mail | Mail nahi. | focus: 0
step: 2. Http | HTTP nahi. | focus: 1
step: 3. Sleep | Sleep nahi. | focus: 2
step: 4. Reset | Do tests hon to counter 0. | focus: 3
:::

Mockito ke bahane se bhi network mat kholo. Netflix API call yahan nahi. Counter local hai. Sleep se mail ka wait mat karo. Woh flaky hai. Aap number turant dekhte ho. Deterministic hai. Do test methods likho to pehle sends = 0. Warna doosra fail galat hoga. Sample ek main hai. Assignment mein agar do checks hon to reset dikhana. Purani file ek hi check hai. Use mat badalna.

Real object ko mock mat karo jo aapka hi code ho aur sasta ho. Total ka mock mat banao. Use seedha chalao. Mock tab jab collaborator bahar ka ho, mail, payment, clock. Netflix total andar hai, mail bahar. Aap mail ko mock karte ho, total ko nahi. Sample mein total nahi hai. Sirf send hai. Sahi collaborator chuna hai. Galat mock test ko bekaar banata hai. Woh sirf aapka fake pass karta hai.

### 3.2 Track close

:::steps
title: Track close
subtitle: Jaise Netflix aur Track close
nodes: Method | Assert | Rows | Verify
captions: junit | equals | three | count
pill: ok | focus
step: 1. Method | Test ek method tha. | focus: 0
step: 2. Assert | Message mein numbers the. | focus: 1
step: 3. Rows | Teen rows ek loop. | focus: 2
step: 4. Verify | Count ek verify. | focus: 3
:::

Framework track ka close. Aapne JUnit method dekha, assert ka message, teen data rows, parallel ka fixed join, TestNG group, aur ab mock ka counter. Netflix mail nahi gayi. Kisi ka jar nahi chala. Aap if, array, aur int se yeh sab dikha sakte ho. Agle track performance hai, code none, kyunki JMeter aur k6 yahan start nahi honge. Numbers wahan lesson assumptions honge. Yahan numbers exact hain: 1 aur 0.

Assignment: nayi class jo send do baar kare aur fail expected 1 actual 2 print kare, aur ek alag check jo counter 0 pe fail send called 0 print kare. concept-model comment likho. MockNotify.java mat badalna. Mail mat bhejna aur Netflix URL mat likhna. Do lines kaafi hain. Agar dono checks ek hi static counter pe hon to beech mein sends = 0 dikhao, warna doosra check pehle ka number utha lega.

## 4. Bolna

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Bolna
subtitle: Jaise Netflix times one dikhaye
nodes: Fake | One | Zero | No
captions: counter | pass | fail | mail
pill: ok | focus
step: 1. Fake | Counter fake hai. | focus: 0
step: 2. One | 1 pass hai. | focus: 1
step: 3. Zero | 0 fail hai. | focus: 2
step: 4. No | Mail nahi gayi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Netflix aur Minute
nodes: Fake | One | Zero | No
captions: counter | pass | fail | mail
pill: ok | focus
step: 1. Fake | Counter fake hai. | focus: 0
step: 2. One | 1 pass hai. | focus: 1
step: 3. Zero | 0 fail hai. | focus: 2
step: 4. No | Mail nahi gayi. | focus: 3
:::

Ek minute: I verify that send was called once. A miss prints fail send called 0. I do not send real mail. Netflix is the story. The jar is not here, so a counter is the mock. Phir dono lines dikhao. Itna kaafi hai. SMTP ka host mat likho. Count likho.

Agar woh poochein do baar kya hoga, to bolo yeh alag bug hai, expected 1 actual 2, aur woh nayi class mein dikhega. Zero ka matlab kabhi nahi. Two ka matlab zyada. Dono fail hain, lekin reason alag hai. Netflix user ko do mail bhi bura lagta hai aur zero mail bhi. Aap exact times maangte ho, koi bhi number nahi. Yahi verify hai, aur sample abhi sirf 0 aur 1 dikhata hai.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Netflix aur Yaad
nodes: Count | Reset | Outside | Exact
captions: 1 | 0 | mail | number
pill: ok | focus
step: 1. Count | Exact 1. | focus: 0
step: 2. Reset | Do tests pe 0. | focus: 1
step: 3. Outside | Bahar wale ko mock karo. | focus: 2
step: 4. Exact | 0 aur 2 alag hain. | focus: 3
:::

Char lines yaad rakho. Exact count maango, koi bhi number nahi. Reset tab jab do tests ek counter share karen. Sirf bahar wale collaborator ko mock karo, jaise mail, apne total ko nahi. 0 aur 2 alag bugs hain. Netflix sirf story hai. Mail nahi gayi. Yahi mockito chapter hai. Framework track yahin band hota hai, bina kisi jar ke.

Aap ab bol sakte ho: test method, assert message, three rows, fixed parallel join, group, aur verify count. Sab kuch bina jar ke, sirf if aur array se. Agle track mein JMeter aur k6 ke numbers lesson assumptions honge, aur code none rahega kyunki woh tools yahan start nahi honge. Yahan 0 aur 1 exact hain aur har run same hain. Dono duniya alag hain. Aap farq jaante ho aur interview mein alag alag bol sakte ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I verify that send was called once. | Main verify karta hoon send ek baar hua.
line: Zero calls is a fail, not a quiet pass. | Zero calls fail hai, chuppa pass nahi.
line: I do not send real mail. | Main asli mail nahi bhejta.
line: I reset the counter before the next test. | Agle test se pehle counter reset karta hoon.
line: I mock the outside collaborator, not my own total. | Bahar wale ko mock karta hoon, apne total ko nahi.
line: There is no Mockito jar on this page. | Is page pe Mockito jar nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Counter.** MockNotify sends ko 0 se shuru karta hai. send usse 1 karta hai. if 1 ke barabar ho to pass. Netflix notification ek baar jaani chahiye, do baar nahi aur zero nahi. Classroom mein do baar ka test nahi hai. Aap ek exact count maangte ho. times(1) yahi hai. Text order saved print nahi hota result mein, kyunki sawal count hai, text nahi. Text alag assert ho sakta hai. Use mat milao. Ek sawal: kitni baar. Sample ek baar hai.
- **2. Kya mock hai.** Mock asli collaborator ki jagah hai. Notifier asli hota to SMTP hota. Woh network hai, is course mein mana. Counter local hai. Netflix provider ka URL yahan nahi. Aap send method khud likhte ho jo sirf number badhata hai. Woh stub hai. Verify alag step hai, if. Mockito dono karta hai: stub aur verify. Aap dono ko alag dekhte ho. Stub ne send ko count kiya. Verify ne 1 maanga. Miss mein stub save hai jo count nahi karta. Verify phir bhi 1 maangta hai. Fail sahi hai.
- **3. Kya nahi.** Mockito ke bahane se bhi network mat kholo. Netflix API call yahan nahi. Counter local hai. Sleep se mail ka wait mat karo. Woh flaky hai. Aap number turant dekhte ho. Deterministic hai. Do test methods likho to pehle sends = 0. Warna doosra fail galat hoga. Sample ek main hai. Assignment mein agar do checks hon to reset dikhana. Purani file ek hi check hai. Use mat badalna.
- **4. Bolna.** Ek minute: I verify that send was called once. A miss prints fail send called 0. I do not send real mail. Netflix is the story. The jar is not here, so a counter is the mock. Phir dono lines dikhao. Itna kaafi hai. SMTP ka host mat likho. Count likho.

## Practice Questions

1. MockNotify kya print karta hai?

:::answer
**Jawab:** pass send called 1.

1. send ek baar hota hai.
2. Text result mein nahi hai.
3. Mail nahi jaati.
4. concept-model hai.

**Edges:** Netflix provider URL nahi hai.
:::

2. MockMiss kya print karta hai?

:::answer
**Jawab:** fail send called 0. save send nahi karta.

1. 0 pass nahi hai.
2. UI pass jhooth ho sakta hai.
3. Pehle action, phir verify.
4. Number message mein hai.

**Edges:** Silent fail yahi hai.
:::

3. Static counter do tests mein kyun kharab hai?

:::answer
**Jawab:** Doosra pehle ka 1 dekh lega. Reset 0 karo. Mockito naya mock deta hai.

1. Sample ek main hai isliye safe.
2. Parallel mein aur kharab.
3. Assignment mein reset dikhao.
4. Purani file mat badalna.

**Edges:** Har test ka apna counter.
:::

4. Total ko mock kyun nahi karte?

:::answer
**Jawab:** Woh aapka sasta code hai. Seedha chalao. Mock bahar wale ko, jaise mail.

1. Galat mock sirf fake pass karta hai.
2. Sample mein sirf send hai.
3. Payment aur clock bhi bahar hain.
4. Network mat kholo.

**Edges:** SMTP yahan mana hai.
:::

5. times 2 times 0 se alag kyun hai?

:::answer
**Jawab:** Zero kabhi nahi. Two zyada. Dono fail hain. Number likho.

1. Sample mein 2 nahi hai.
2. Nayi class mein dikhao.
3. Do mail bhi bura hai.
4. Ek shabd dono ko chhupata hai.

**Edges:** Exact count maango.
:::

6. Text verify is chapter mein kyun nahi?

:::answer
**Jawab:** Sawal count hai. Text alag assert hai. Output count pe locked hai.

1. order saved print nahi hota result mein.
2. Nayi class mein text equals kar sakte ho.
3. Purana program mat badalna.
4. Ek sawal ek assert.

**Edges:** Template id alag hai.
:::

## Assignment

Nayi class: send do baar, fail expected 1 actual 2. Alag check counter 0 pe fail. Agar ek hi counter ho to beech mein reset dikhao. concept-model. Mail mat bhejna. MockNotify.java mat badalna. Netflix URL nahi. Do lines.

## Q&A

:::qa
Mockito verify yahan kya hai?
---
Ek counter. send ek baar pass send called 1. save bina send fail send called 0.

Mail nahi jaati. Jar nahi hai. Netflix provider claim nahi. concept-model hai.
:::

:::qa
UI pass aur verify fail kaise saath ho sakte hain?
---
Screen success dikha sakti hai jab mail na gayi ho. Counter 0 woh baat pakadta hai.

Sirf return value kaafi nahi. Call count alag assert hai.
:::

:::qa
Static counter kyun reset karte ho?
---
Doosra test pehle ka 1 dekh lega. Har test se pehle 0. Mockito naya mock deta hai, static nahi.

Parallel mein yeh aur flaky hai. Sample ek main hai isliye theek hai.
:::

:::qa
Total ko mock kyun nahi karte?
---
Woh aapka sasta code hai. Seedha chalao. Mock mail, payment, ya clock ko.

Galat mock sirf fake ko pass karta hai. Sample ne sahi collaborator chuna, send.
:::

:::qa
times 0 aur times 2 dono fail kyun hain?
---
Expected 1 hai. Zero kabhi nahi. Two double mail hai. Number likho.

Sample 0 aur 1 dikhata hai. 2 nayi class mein. Ek shabd dono ko chhupa dega.
:::

:::qa
Network kyun nahi kholte mock ke naam pe?
---
Mock andar rehta hai. SMTP bahar hai aur mana hai. Sleep se wait flaky hai.

Counter turant deterministic hai. Netflix URL yahan nahi hai.
:::


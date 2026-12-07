---
title: "API Contracts"
slug: contracts
section: api-testing
description: "Contract woh keys aur states hain jinpe consumer bharosa karta hai. id, state, amount. PLACED aur PAID allow hain."
tags: [contract, consumer, schema]
---

## Introduction

Contract woh agreement hai jo producer aur consumer ke beech mein hai: kaun si keys hongi, kaun se values allowed hain. ContractCheck body mein id, state, aur amount dhundhta hai. Teeno hon to pass contract. amount gayab ho to fail missing amount. id aur amount dono gayab hon to fail missing id,amount. ConsumerExpect PLACED aur PAID ko pass kehta hai aur UNKNOWN ko fail. Yeh Zerodha ka live order API nahi hai. Yeh classroom order hai. Koi schema server nahi. Koi socket nahi. List aapke code mein hai.

Fresher response ko dekh kar assert likhta hai, list pehle nahi. Kal producer key hata de aur aapka test tab toot-e jab user toot chuka ho. Contract pehle likha jata hai. Zerodha jaisi trading API mein state ka matlab paisa hota hai. Aap unka state machine claim nahi karte. Aap do allowed states rakhte ho. UNKNOWN fail hai. Missing key ka naam fail line mein hai taaki aap jaano kya gaya. Sirf fail contract bolna kamzor hai.

## 1. Keys

### 1.1 List

ContractCheck array need mein id, state, amount rakhta hai. Jo key body mein key= ke roop mein na ho, uska naam judta hai. Khaali list pass contract. Ek naam fail missing amount. Do naam fail missing id,amount. Order array ka order hai, body ka nahi. Zerodha jaisi response keys kisi order mein aa sakti hain. Aapka fail order stable hai. Stable order se output match hota hai aur log padhte hain. Body mein state=PLACED hai teesre sample mein, isliye state naam mein nahi aata. id aur amount aate hain. Aap dekh sakte ho ki maujood key chhupti nahi, gayab dikhti hai.

Value sahi hai ya nahi, yeh is program ka kaam nahi. amount=0 bhi pass contract hai kyunki key hai. Value ka negative pehle chapter mein tha. Contract presence hai. Zerodha amount 0 alag bug hai. Use is line mein mat ghusaao. Do asserts: keys present, then value in range. Ek assert dono chhupa dega. Sample teesra body state=PLACED hai, amount missing, id missing. Line fail missing id,amount hai. state present hai isliye list mein nahi. Yahi exactness chahiye.

id, state, aur amount teeno hon to pass. Jo key gayab ho uska naam fail mein aata hai.

```java ContractCheck.java run
public class ContractCheck {
    static String missing(String body) {
        String[] need = {"id", "state", "amount"};
        String out = "";
        for (String key : need) {
            if (!body.contains(key + "=")) {
                if (!out.isEmpty()) {
                    out = out + ",";
                }
                out = out + key;
            }
        }
        if (out.isEmpty()) {
            return "pass contract";
        }
        return "fail missing " + out;
    }

    public static void main(String[] args) {
        // Lesson contract. No schema server is called.
        System.out.println(missing("id=10;state=PLACED;amount=100"));
        System.out.println(missing("id=10;state=PLACED"));
        System.out.println(missing("state=PLACED"));
    }
}
```

**Expected output**

```output
pass contract
fail missing amount
fail missing id,amount
```

### 1.2 Allowed states

ConsumerExpect do states allow karta hai. PLACED aur PAID pass. UNKNOWN fail. Naya state aaye to fail, jab tak aap use list mein na daalo. Zerodha jaisa order CANCELLED ho sakta hai. Aap use allow nahi karte jab tak lesson na kahe. Chup chap pass karna consumer ko todega. Fail better hai. Aap list chhoti rakhte ho. Sample teen lines hain. CANCELLED nayi class mein fail hona chahiye. Purani file mein use pass mat bana dena.

State key maujood ho aur value UNKNOWN ho to contract presence pass aur value fail. Do lines. Zerodha consumer dono chahta hai. Aap ek program mein dono mat ghusaao is sample mein. ContractCheck presence. ConsumerExpect value. Milakar poora contract. Interview mein bolo: presence first, allowed values second. UNKNOWN ko missing mat kaho. Key hai. Value galat hai. Shabd alag rakho.

Consumer PLACED aur PAID accept karta hai. UNKNOWN fail hai. Yeh classroom states hain.

```java ConsumerExpect.java run
public class ConsumerExpect {
    static String expect(String state) {
        if (state.equals("PLACED") || state.equals("PAID")) {
            return "pass state " + state;
        }
        return "fail state " + state;
    }

    public static void main(String[] args) {
        // Allowed states for the lesson consumer. No network.
        System.out.println(expect("PLACED"));
        System.out.println(expect("PAID"));
        System.out.println(expect("UNKNOWN"));
    }
}
```

**Expected output**

```output
pass state PLACED
pass state PAID
fail state UNKNOWN
```

## 2. Consumer

### 2.1 Kaun todta hai

Consumer woh code hai jo id se order kholta hai aur state se agla kaam karta hai. Producer woh hai jo JSON bhejta hai. Contract beech mein hai. Test consumer ki list ko code mein rakhta hai. Zerodha jaisa app producer aur consumer alag teams ho sakte hain. Aap unki teams claim nahi karte. Aap classroom mein ek list rakhte ho jo dono padh sakein. List change ho to dono ke tests ek saath badlen. Sirf consumer ka test badlega to producer ko pata nahi chalega. Version likho. lesson-contract-1. Agle change pe lesson-contract-2.

Breaking change woh hai jo purani key hata de ya state ka matlab badal de. Nayi optional key breaking nahi, jab tak consumer use required na maan le. amount ko required banana breaking hai agar pehle optional tha. Zerodha jaisa change release note maangta hai. Aap classroom mein note likho: amount is now required. Bina note ke ContractCheck achanak fail hoga aur log samjhenge test kharab hai. Test sahi hai. Contract badla. Note woh farq dikhata hai.

### 2.2 Schema ka naam

Schema ek formal file ho sakti hai. Yahan array hai. Zerodha ka OpenAPI file claim nahi karte. Aap teen strings se shuru karte ho. Jab file aaye, test usi file ko padhe, copy na kare. Do copies judna bhool jaati hain. Abhi ek array, ek sach. Server jo schema serve kare, yahan nahi hai. Call mana hai. Aap local list chalate ho. Local list samajh aaye to remote schema baad mein aasan hai. Ulta mushkil hai.

Consumer test producer ke unit test ki jagah nahi hai. Producer apni list apne tests mein rakhe. Consumer apni. Dono same file share karte hain to better. Zerodha jaisi monorepo mein yeh hota hoga. Aap claim nahi karte. Aap classroom mein ek class ContractCheck rakhte ho jo dono padh sakein. Duplicate list mat likho ConsumerExpect ke andar keys ki. State list alag hai. Key list alag hai. Do lists, do sawal. Milao mat.

## 3. Fail ka naam

### 3.1 Line

Line itni honi chahiye ki producer jaane kaun si key gayi. fail missing id,amount theek hai. fail contract kharab hai. State ka fail alag line hai. Zerodha producer ko dono chahiye. Aap ek paragraph mein mat likho. Do lines. Version lesson-contract-1 note mein. Program version print nahi karta taaki output keys pe rahe. Aap note jodte ho. Jab list badle, version badlo aur purana output nayi class mein rakho. Purani class purana contract hai. History hai.

Extra key contract ko nahi todti jab tak list use required na kahe. Body mein note=hi ho aur id state amount hon to pass. Sample mein extra nahi hai. Aap jaante ho loop sirf need array dekhta hai. Extra ignore hai. Zerodha extra field bhej sakta hai. Aap use fail mat karo bina list ke. Ignore safe hai jab consumer use na padhe. Padhe to list mein daalo. Chup chap padhna, list mein na hona, woh bug hai. Test tab fail nahi karega. Isliye consumer code aur list saath review karo.

### 3.2 Track close

API track ka close. Aapne status family seekhi, collection model kiya, Postman test model kiya, REST Assured ka naam if se dikhaya, body key se padhi, header demo-token se check kiya, negative teen reasons alag kiye, aur ab contract ki missing keys. Zerodha ka server nahi chhua. Kisi ka nahi. Agla track JUnit aur TestNG ka model hai. Wahan annotation ka naam aayega aur jar nahi aayega. Checks wahi rahenge. Naam badlega.

Aakhri sentence: a contract names the keys and the allowed values before the user breaks. I print the missing names. I fail unknown states. I do not call the network. Zerodha is the story. Yeh sentence interview ke liye kaafi hai. Programs ki lines iske peeche hain. Aap unhe chala chuke ho jab emit ne Java check kiya hoga, ya aap khud chalaoge. Output exact hai. List chhoti hai. Chhoti list sach bolti hai.

## 4. Version

### 4.1 Do files

Contract badle to purana test mat todo. Nayi class banao. Zerodha jaisa client purana app abhi bhi purana response padhta hai. Aap lesson-contract-1 ko ContractCheck rehne do. lesson-contract-2 nayi class mein amount optional hata kar required rakhe, ya naya state allow kare. Note likho. Bina note ke doosra insaan soochega aapne bug fix kiya. Aapne agreement badla. Agreement ka change alag commit hai. Bug fix alag.

Dono versions ek saath chal sakte hain jab tak purana client hai. Test bhi dono chalaye. Zerodha ka versioning scheme claim nahi karte. Aap -1 aur -2 se kaam chalate ho. Jab purana client khatam ho, tab purana test hatao, note ke saath. Chup chap hataana history khoti hai. Sample ka ContractCheck tab tak rehta hai jab tak yeh page hai. Aap use homework se mat overwrite karo.

### 4.2 Assignment

Assignment: nayi class jisme need array id, state, amount, note ho. Body bina note ke fail missing note. Consumer side CANCELLED fail state CANCELLED. Concept-model nahi, seedha Java. Zerodha URL nahi. ContractCheck.java mat badalna. Note mein likho lesson-contract-2 adds note and still rejects CANCELLED. Output do ya teen lines. Real order id nahi.

API track yahin khatam. Aapke paas status, collection, asserts, body parser, header, negatives, aur contract hai. Zerodha se lekar Razorpay tak stories thi, calls nahi. Agle track mein JUnit ka structure model hoga. Aap inhi pass fail lines ko test method ka naam doge. Jar phir missing hoga. If rahega. Aap taiyar ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A contract names the keys before the user breaks. | Contract keys ka naam user ke tootne se pehle leta hai.
line: I print the missing key names. | Main missing key ke naam print karta hoon.
line: Unknown states fail. | Unknown states fail hote hain.
line: Presence and allowed values are two checks. | Presence aur allowed values do checks hain.
line: I do not call a schema server. | Main schema server ko call nahi karta.
line: An old contract stays until the old client is gone. | Purana contract tab tak rehta hai jab tak purana client hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Keys.** ContractCheck array need mein id, state, amount rakhta hai. Jo key body mein key= ke roop mein na ho, uska naam judta hai. Khaali list pass contract. Ek naam fail missing amount. Do naam fail missing id,amount. Order array ka order hai, body ka nahi. Zerodha jaisi response keys kisi order mein aa sakti hain. Aapka fail order stable hai. Stable order se output match hota hai aur log padhte hain. Body mein state=PLACED hai teesre sample mein, isliye state naam mein nahi aata. id aur amount aate hain. Aap dekh sakte ho ki maujood key chhupti nahi, gayab dikhti hai.
- **2. Consumer.** Consumer woh code hai jo id se order kholta hai aur state se agla kaam karta hai. Producer woh hai jo JSON bhejta hai. Contract beech mein hai. Test consumer ki list ko code mein rakhta hai. Zerodha jaisa app producer aur consumer alag teams ho sakte hain. Aap unki teams claim nahi karte. Aap classroom mein ek list rakhte ho jo dono padh sakein. List change ho to dono ke tests ek saath badlen. Sirf consumer ka test badlega to producer ko pata nahi chalega. Version likho. lesson-contract-1. Agle change pe lesson-contract-2.
- **3. Fail ka naam.** Line itni honi chahiye ki producer jaane kaun si key gayi. fail missing id,amount theek hai. fail contract kharab hai. State ka fail alag line hai. Zerodha producer ko dono chahiye. Aap ek paragraph mein mat likho. Do lines. Version lesson-contract-1 note mein. Program version print nahi karta taaki output keys pe rahe. Aap note jodte ho. Jab list badle, version badlo aur purana output nayi class mein rakho. Purani class purana contract hai. History hai.
- **4. Version.** Contract badle to purana test mat todo. Nayi class banao. Zerodha jaisa client purana app abhi bhi purana response padhta hai. Aap lesson-contract-1 ko ContractCheck rehne do. lesson-contract-2 nayi class mein amount optional hata kar required rakhe, ya naya state allow kare. Note likho. Bina note ke doosra insaan soochega aapne bug fix kiya. Aapne agreement badla. Agreement ka change alag commit hai. Bug fix alag.
- **5. Edge.** Zerodha OpenAPI claim nahi hai.

## Practice Questions

1. ContractCheck teeno bodies pe kya karta hai?

:::answer
**Jawab:** pass contract, fail missing amount, fail missing id,amount.

1. Order array ka hai.
2. state teesre mein maujood hai.
3. Value check nahi hota.
4. Schema server nahi hai.

**Edges:** Zerodha OpenAPI claim nahi hai.
:::

2. UNKNOWN state kyun fail hai?

:::answer
**Jawab:** Allow list mein nahi hai. PLACED aur PAID hain.

1. Nayi state tab tak fail.
2. CANCELLED nayi class mein fail.
3. UNKNOWN missing nahi hai.
4. Do lines, presence aur value.

**Edges:** Chup chap pass mat karo.
:::

3. amount=0 contract pe pass kyun ho sakta hai?

:::answer
**Jawab:** Key maujood hai. Value ka range alag assert hai.

1. Do asserts mat milao.
2. 0 alag bug hai.
3. Presence pehle.
4. Sample teesri line id aur amount gayab hai.

**Edges:** Ek assert dono chhupa dega.
:::

4. Breaking change kya hai?

:::answer
**Jawab:** Purani key hatana ya state ka matlab badalna. Nayi optional key breaking nahi.

1. amount required banana breaking ho sakta hai.
2. Note likho.
3. Bina note ke test kharab lagega.
4. Version badlo.

**Edges:** Agreement ka change bug fix nahi hai.
:::

5. Extra key fail kyun nahi?

:::answer
**Jawab:** Loop sirf need array dekhta hai. Consumer na padhe to ignore safe hai.

1. Padhe to list mein daalo.
2. Chup chap padhna bug hai.
3. Test tab fail nahi karega.
4. Code aur list saath review karo.

**Edges:** Zerodha extra field bhej sakta hai, claim nahi.
:::

6. Purana contract overwrite kyun nahi karte?

:::answer
**Jawab:** Purana client purana response padhta hai. Nayi class nayi list. Note ke bina history khoti hai.

1. lesson-contract-1 rehne do.
2. -2 nayi class hai.
3. Homework se sample mat badlo.
4. Do commits alag hain.

**Edges:** Chup chap hatana kharab hai.
:::

## Assignment

Nayi class jisme keys id, state, amount, note hon. Bina note ke fail missing note. CANCELLED pe fail state CANCELLED. Seedha Java, koi URL nahi. ContractCheck.java mat badalna. Note likho: lesson-contract-2 adds note and still rejects CANCELLED. Zerodha order id mat likhna.

## Q&A

:::qa
API contract kya hai?
---
Keys aur allowed values ki list jo consumer pe bharosa karta hai. id, state, amount. PLACED aur PAID. UNKNOWN fail.

Yeh Zerodha ka live API nahi. Schema server nahi. List code mein hai. Missing ka naam line mein hai.
:::

:::qa
fail contract kamzor kyun hai?
---
Producer ko pata nahi kaun si key gayi. fail missing id,amount bolta hai. State ka fail alag line hai.

Version note mein hai. Program version print nahi karta taaki output keys pe rahe.
:::

:::qa
amount=0 contract pass kyun hai?
---
Key hai. Value ka range alag assert hai. Ek assert dono chhupa dega.

Presence pehle, allowed value baad. UNKNOWN missing nahi hai.
:::

:::qa
Breaking change aur bug fix alag kyun hain?
---
Agreement badla, bug nahi. Note aur version chahiye. Purana test mat todo jab purana client ho.

Nayi optional key breaking nahi. Required banana breaking ho sakta hai.
:::

:::qa
Extra key ko ignore kyun karte ho?
---
Loop sirf need array dekhta hai. Consumer na padhe to safe hai. Padhe to list mein daalo.

Chup chap padhna bug hai jo test nahi pakdega. Code aur list saath review karo.
:::

:::qa
Do lists kyun hain?
---
Keys alag sawal hai, allowed states alag. ConsumerExpect ke andar key list duplicate mat likho.

Producer aur consumer same file share kar sakte hain. Do copies judna bhool jaati hain.
:::


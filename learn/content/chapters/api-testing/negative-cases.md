---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "Khali amount, type abc, aur qty -1 teeno fail hain. Missing aur empty alag hain. Koi request nahi jaati."
tags: [negative, validation, api]
---

## Introduction

Negative case woh hai jahan galat input ka expected bhi galat result hai, crash nahi, saaf error. NegativeCase teen rows print karta hai: fail amount required, fail amount type, fail qty range. EmptyField amount key na ho to fail missing amount, amount= khaali ho to fail empty amount, amount=100 pe pass amount present. Yeh Ola ka live fare API nahi hai. Yeh classroom ride request hai. Koi socket nahi. Teen galat inputs teen alag shabd hain. Ek shabd invalid unhe chhupa deta hai.

Fresher negative ko ek hi 400 maan leta hai. 400 family hai. Andar ka reason alag hai. Required, type, aur range teeno client hain aur teeno ka fix alag hai. Ola jaisi app pe amount khali, amount text, aur qty negative teeno ho sakte hain. Aap unhe ek ticket mein nahi daalte. Header wala 401 is chapter ka topic nahi. Yahan body hai. Pehle header saaf, phir yeh rows. Ek galat cheez ek row.

## 1. Teen rows

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Teen rows
subtitle: Jaise Ola required type range dikhaye
nodes: Empty | Type | Range | Split
captions: required | abc | qty | three
pill: ok | focus
step: 1. Empty | Khali amount required hai. | focus: 0
step: 2. Type | abc type hai. | focus: 1
step: 3. Range | qty -1 range hai. | focus: 2
step: 4. Split | Teen lines teen bugs hain. | focus: 3
:::

### 1.1 Alag shabd

:::steps
title: Alag shabd
subtitle: Jaise Ola aur Alag shabd
nodes: Empty | Type | Range | Split
captions: required | abc | qty | three
pill: ok | focus
step: 1. Empty | Khali amount required hai. | focus: 0
step: 2. Type | abc type hai. | focus: 1
step: 3. Range | qty -1 range hai. | focus: 2
step: 4. Split | Teen lines teen bugs hain. | focus: 3
:::

NegativeCase field aur value leta hai. amount aur khali string required. amount aur abc type. qty aur -1 range. Baaki pass, sample mein nahi chalta. Ola jaisi fare request mein amount aur qty dono hote hain. Aap ek hi field mein teeno galat mat daalo. Teen calls, teen lines. Expected status in sab pe 400 ho sakta hai, lekin message alag hona chahiye. Sirf 400 assert karoge to type bug required jaisa dikhega. Message ya code ke andar ka reason likho. Program reason print karta hai, sirf 400 nahi.

Range aur type alag hain. abc number hai hi nahi. -1 number hai aur range ke bahar hai. Boundary chapter yahin judta hai. Ola ka qty 1 se 4 classroom ho sakta hai, unka rule nahi. -1 excluded hai. 0 bhi excluded ho sakta hai, sample mein nahi. Aap 0 ko nayi class mein chala sakte ho. Purani teen lines mat badalna. abc ko range mat kaho. Range tab jab parse ho sake. Parse na ho to type. Order: pehle type, phir range. Ulta order abc ko range bol dega.

Teen negative rows: khali amount, type abc, qty -1. Teeno fail alag shabd se.

```java NegativeCase.java run
public class NegativeCase {
    static String run(String field, String value) {
        if (field.equals("amount") && value.isEmpty()) {
            return "fail amount required";
        }
        if (field.equals("amount") && value.equals("abc")) {
            return "fail amount type";
        }
        if (field.equals("qty") && value.equals("-1")) {
            return "fail qty range";
        }
        return "pass";
    }

    public static void main(String[] args) {
        // Lesson negatives. No request is sent.
        System.out.println(run("amount", ""));
        System.out.println(run("amount", "abc"));
        System.out.println(run("qty", "-1"));
    }
}
```

**Expected output**

```output
fail amount required
fail amount type
fail qty range
```

### 1.2 Missing aur empty

:::steps
title: Missing aur empty
subtitle: Jaise Ola aur Missing aur empty
nodes: Miss | Blank | Full | Word
captions: no key | amount= | 100 | clear
pill: ok | focus
step: 1. Miss | id=1 mein amount key nahi. | focus: 0
step: 2. Blank | amount=; khali value hai. | focus: 1
step: 3. Full | amount=100 pass hai. | focus: 2
step: 4. Word | Teen shabd alag hain. | focus: 3
:::

EmptyField pehle amount= dhundhta hai. Na mile to fail missing amount. Mile aur amount=; ho ya end amount= ho to fail empty amount. Warna pass amount present. id=1 missing hai. amount=;id=1 empty hai. amount=100;id=1 pass hai. Ola jaisi request mein dono bugs aate hain. Client ne key bhooli, ya key bheji aur value nahi. Server ka fix alag hai. Aapka assert alag hai. BodyCheck wala missing name yahi idea hai. Yahan amount pe detail hai. Dono programs ek kahani hain.

amount=0 empty nahi hai. Woh value 0 hai, range ka sawal. Sample use empty nahi maanta kyunki 0 ke baad digit hai, khaali nahi. Ola fare 0 alag bug ho sakta hai. Use required mat kaho. Aap nayi class mein amount=0 ko range fail kar sakte ho. Yahan pass amount present hoga agar aap check sirf presence ka chalao. Isliye do programs hain. EmptyField presence. NegativeCase meaning. Presence ke bina meaning jhooth ho sakta hai. Pehle key, phir value ka matlab.

Amount key na ho to missing. amount= khali ho to empty. amount=100 pass hai.

```java EmptyField.java run
public class EmptyField {
    static String check(String body) {
        if (!body.contains("amount=")) {
            return "fail missing amount";
        }
        if (body.contains("amount=;") || body.endsWith("amount=")) {
            return "fail empty amount";
        }
        return "pass amount present";
    }

    public static void main(String[] args) {
        // Three lesson bodies. Nothing is posted.
        System.out.println(check("id=1"));
        System.out.println(check("amount=;id=1"));
        System.out.println(check("amount=100;id=1"));
    }
}
```

**Expected output**

```output
fail missing amount
fail empty amount
pass amount present
```

## 2. Ek galat cheez

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Ek galat cheez
subtitle: Jaise Ola ek row ek bug dikhaye
nodes: Row | Second | Hide | Split
captions: one | later | no | cases
pill: ok | focus
step: 1. Row | Ek row mein ek galat value. | focus: 0
step: 2. Second | Doosri galti doosri row. | focus: 1
step: 3. Hide | Dono ek saath chhup jaate hain. | focus: 2
step: 4. Split | Teen rows teen fixes. | focus: 3
:::

### 2.1 Mat milao

:::steps
title: Mat milao
subtitle: Jaise Ola aur Mat milao
nodes: Row | Second | Hide | Split
captions: one | later | no | cases
pill: ok | focus
step: 1. Row | Ek row mein ek galat value. | focus: 0
step: 2. Second | Doosri galti doosri row. | focus: 1
step: 3. Hide | Dono ek saath chhup jaate hain. | focus: 2
step: 4. Split | Teen rows teen fixes. | focus: 3
:::

amount abc aur qty -1 ek hi body mein hon to aap nahi jaante kaun sa error pehle aaya. Server ek hi message de sakta hai. Doosra bug chhoot jayega. Ola jaisi validation pehli error pe ruk sakti hai. Aap teen alag bodies bhejte ho, model mein teen alag calls. Har call ek bug. Fix ke baad sirf wahi row pass hoti hai, baaki nahi. Ek mixed body pass ho jaye to aap sochoge sab theek hai. Jhooth. Split rows sach dikhati hain.

Happy path ko negative row mat banao. amount=100 alag hai. Use NegativeCase mein pass branch hai jo sample nahi chhodta. Aap use jaan boojh kar alag rakhte ho. Ola fare 100 classroom hai. Negative folder mein happy path rakhoge to log use smoke samajhenge. Folders yaad hain: negative aakhir mein. Smoke alag. Is chapter ka program negative folder ka model hai. Happy path status chapter mein tha. Wapas mat milao.

### 2.2 Expected error

:::steps
title: Expected error
subtitle: Jaise Ola aur Expected error
nodes: Code | Word | Crash | Write
captions: 400 | reason | no | both
pill: ok | focus
step: 1. Code | 400 expected ho sakta hai. | focus: 0
step: 2. Word | Reason alag hona chahiye. | focus: 1
step: 3. Crash | Crash expected nahi hai. | focus: 2
step: 4. Write | Dono likho, code aur reason. | focus: 3
:::

Negative ka pass yeh hai ki error wahi hai jo aapne likha. 500 aana fail hai, kyunki aapne client error expect kiya. Ola server crash ko negative pass mat kaho. Woh alag bug hai. Aapka assert do cheezein maange: status 400 aur reason amount required. Ek ho aur doosra na ho to fail. Program abhi reason print karta hai, status number nahi, kyunki number pichhle chapter mein hai. Aap note mein 400 jod do. Dono milakar poora expected hain. Sirf reason ya sirf 400 adhoora hai.

Crash ka matlab stack trace. Use expected mat banao. Ola app crash kare to woh bug hai, negative case ka pass nahi. Aap stack ko report mein poora paste mat karo. Pehli line aur request ka naam. Token nahi. Classroom mein stack hai hi nahi. Program fail amount required deta hai, exception nahi. Agar aap throw lagaoge to output badlega aur test crash dikhega. Mat lagana. Return string. String assert hai.

## 3. Contract se pehle

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Contract se pehle
subtitle: Jaise Ola kaun si key honi chahiye dikhaye
nodes: Need | Miss | List | Pass
captions: three | amount | names | all
pill: ok | focus
step: 1. Need | id state amount teeno chahiye. | focus: 0
step: 2. Miss | Jo gayab ho uska naam aayega. | focus: 1
step: 3. List | Ek se zyada comma se judenge. | focus: 2
step: 4. Pass | Teeno hon to pass contract. | focus: 3
:::

### 3.1 Keys

:::steps
title: Keys
subtitle: Jaise Ola aur Keys
nodes: Need | Miss | List | Pass
captions: three | amount | names | all
pill: ok | focus
step: 1. Need | id state amount teeno chahiye. | focus: 0
step: 2. Miss | Jo gayab ho uska naam aayega. | focus: 1
step: 3. List | Ek se zyada comma se judenge. | focus: 2
step: 4. Pass | Teeno hon to pass contract. | focus: 3
:::

Agle chapter ka contract teen keys maangega. Negative is chapter mein value galat hai. Contract mein key gayab hai. Dono paas hain aur alag hain. Ola ride response mein id aur state hone chahiye. Aap amount bhi maangte ho classroom mein. Program missing names print karega. Aap pehle negative values saaf karo. Phir keys ki list. List ke bina aap har response ko dekh kar naya assert likhte rahoge. List ek baar likhi jati hai.

Value galat aur key gayab ek saath ho to do rows. amount=abc ek row. amount key hi na ho doosri. Ola client dono galti kar sakta hai. Aap ek body mein dono mat chhupao. EmptyField missing aur empty dikhata hai. NegativeCase type aur range. Milakar chaar bugs. Char tickets ya char rows. Ek invalid ticket nahi. Yahi quality hai negative testing ki.

### 3.2 Assignment

:::steps
title: Assignment
subtitle: Jaise Ola aur Assignment
nodes: New | Zero | Word | No
captions: class | range | reason | url
pill: ok | focus
step: 1. New | Nayi class. | focus: 0
step: 2. Zero | amount=0 range fail. | focus: 1
step: 3. Word | Reason print karo. | focus: 2
step: 4. No | URL nahi. | focus: 3
:::

Assignment: amount=0 ko fail qty ya amount range print karo, abc ko type, khali ko required. Seedha Java. Ola URL nahi. NegativeCase.java mat badalna. Teen lines. 0 ko required mat kaho. Type pehle sochna, phir range. Aap order comment mein likho. Output fixed. Real fare mat likhna. 0 classroom hai.

Is chapter ka close: teen reasons, missing alag empty se, ek row ek bug, 500 negative ka pass nahi. Ola story hai. Call nahi. Agla chapter contract ki list hai. Wahan keys ka naam aayega jo honi chahiye, value ke sahi hone se pehle. Pehle key maujood, phir value theek. Yahi order EmptyField aur NegativeCase milkar dikhate hain.

## 4. Bolna

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Bolna
subtitle: Jaise Ola teen shabd dikhaye
nodes: Three | Split | Empty | No
captions: rows | bugs | key | call
pill: ok | focus
step: 1. Three | required type range. | focus: 0
step: 2. Split | Ek row ek bug. | focus: 1
step: 3. Empty | missing aur empty alag. | focus: 2
step: 4. No | Call nahi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Ola aur Minute
nodes: Three | Split | Empty | No
captions: rows | bugs | key | call
pill: ok | focus
step: 1. Three | required type range. | focus: 0
step: 2. Split | Ek row ek bug. | focus: 1
step: 3. Empty | missing aur empty alag. | focus: 2
step: 4. No | Call nahi. | focus: 3
:::

Ek minute: negative tests expect a clear client error, not a crash. I split required, type, and range. I also split a missing key from an empty value. I do not send the request. Ola is the story. Phir NegativeCase ki teen lines aur EmptyField ki teen lines. Itna kaafi hai. Sirf 400 bolna adhoora hai. Reason bolo.

Agar woh poorein kitne negative kaafi hain, to bolo jitne alag reasons hon. Infinite strings nahi. abc ek type ka representative hai. -1 ek range ka. Khali ek required ka. Equivalence yahan bhi hai. Ola ke saare galat inputs aapka homework nahi. Teen representatives aur missing versus empty. Yahi set hai.

### 4.2 Aage list

:::steps
title: Aage list
subtitle: Jaise Ola aur Aage list
nodes: Keys | Names | Allow | Done
captions: id | missing | states | track
pill: ok | focus
step: 1. Keys | id state amount. | focus: 0
step: 2. Names | Gayab naam print hoga. | focus: 1
step: 3. Allow | PLACED aur PAID allow hain. | focus: 2
step: 4. Done | Phir API track band. | focus: 3
:::

Contract chapter last hai is track ka. Woh batayega kaun si keys honi chahiye aur kaun se state allow hain. Ola ride PLACED ya PAID ho sakti hai classroom mein. UNKNOWN fail. Aap negative values ke baad yeh list padhoge. List bina negative ke adhoori hai, negative bina list ke bhi. Dono chahiye. Phir API track khatam. JUnit agle track mein inhi checks ko annotation ka naam dega, bina jar ke.

Aaj teen rows aur teen empty lines yaad rakho. Unhe ek shabd invalid mein mat ghusaana. Required, type, aur range alag fixes hain. Missing key aur empty value bhi alag hain. Ola story hai, live fare nahi. Numbers classroom hain. Call nahi hui. Yahi bolna hai interview mein. Contract ka program phir missing keys ka naam lega, value ke sahi hone se pehle. Aap pehle presence, phir meaning. Aap taiyar ho kyunki teen representatives aapke paas hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A negative case expects a clear client error. | Negative case saaf client error expect karta hai.
line: Required, type, and range are three different fails. | Required, type, aur range teen alag fails hain.
line: A missing key is not an empty value. | Missing key empty value nahi hai.
line: One row holds one mistake. | Ek row mein ek galti.
line: 500 is not a pass for a negative test. | 500 negative test ka pass nahi hai.
line: I did not send the ride request. | Maine ride request nahi bheji.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen rows.** NegativeCase field aur value leta hai. amount aur khali string required. amount aur abc type. qty aur -1 range. Baaki pass, sample mein nahi chalta. Ola jaisi fare request mein amount aur qty dono hote hain. Aap ek hi field mein teeno galat mat daalo. Teen calls, teen lines. Expected status in sab pe 400 ho sakta hai, lekin message alag hona chahiye. Sirf 400 assert karoge to type bug required jaisa dikhega. Message ya code ke andar ka reason likho. Program reason print karta hai, sirf 400 nahi.
- **2. Ek galat cheez.** amount abc aur qty -1 ek hi body mein hon to aap nahi jaante kaun sa error pehle aaya. Server ek hi message de sakta hai. Doosra bug chhoot jayega. Ola jaisi validation pehli error pe ruk sakti hai. Aap teen alag bodies bhejte ho, model mein teen alag calls. Har call ek bug. Fix ke baad sirf wahi row pass hoti hai, baaki nahi. Ek mixed body pass ho jaye to aap sochoge sab theek hai. Jhooth. Split rows sach dikhati hain.
- **3. Contract se pehle.** Agle chapter ka contract teen keys maangega. Negative is chapter mein value galat hai. Contract mein key gayab hai. Dono paas hain aur alag hain. Ola ride response mein id aur state hone chahiye. Aap amount bhi maangte ho classroom mein. Program missing names print karega. Aap pehle negative values saaf karo. Phir keys ki list. List ke bina aap har response ko dekh kar naya assert likhte rahoge. List ek baar likhi jati hai.
- **4. Bolna.** Ek minute: negative tests expect a clear client error, not a crash. I split required, type, and range. I also split a missing key from an empty value. I do not send the request. Ola is the story. Phir NegativeCase ki teen lines aur EmptyField ki teen lines. Itna kaafi hai. Sirf 400 bolna adhoora hai. Reason bolo.

## Practice Questions

1. Teen negative reasons kya hain?

:::answer
**Jawab:** amount required, amount type, qty range.

1. Sirf 400 kaafi nahi.
2. abc range nahi hai.
3. -1 number hai.
4. Teen calls teen bodies hain.

**Edges:** Ola ka live fare nahi hai.
:::

2. missing amount aur empty amount mein farq?

:::answer
**Jawab:** missing mein key nahi. empty mein amount= hai aur value nahi.

1. id=1 missing hai.
2. amount=; empty hai.
3. amount=100 pass hai.
4. amount=0 empty nahi hai.

**Edges:** 0 range ka sawal hai.
:::

3. Ek body mein do galtiyan kyun nahi?

:::answer
**Jawab:** Server ek message de sakta hai. Doosra bug chhoot jayega.

1. Alag calls alag bugs hain.
2. Mixed body ka pass jhooth ho sakta hai.
3. Happy path negative folder mein nahi.
4. Pehli error pe rukna possible hai.

**Edges:** Teen rows sach dikhati hain.
:::

4. 500 negative ka pass kyun nahi?

:::answer
**Jawab:** Aapne client error expect kiya. Crash alag bug hai.

1. Stack poora paste mat karo.
2. Program string return karta hai.
3. throw mat lagana.
4. Reason aur 400 dono likho.

**Edges:** Crash expected nahi hai.
:::

5. Kitne negative kaafi hain?

:::answer
**Jawab:** Jitne alag reasons. abc ek type, -1 ek range, khali ek required.

1. Infinite strings nahi.
2. Equivalence yahan hai.
3. Saare Ola inputs homework nahi.
4. Representatives ka set hai.

**Edges:** Missing versus empty extra split hai.
:::

6. Type aur range ka order kya hai?

:::answer
**Jawab:** Pehle type, phir range. Parse na ho to range mat kaho.

1. abc type hai.
2. -1 range hai.
3. 0 nayi class mein hai.
4. Comment mein order likho.

**Edges:** Ulta order abc ko range bol dega.
:::

## Assignment

Nayi class: amount khaali pe required, abc pe type, 0 pe range. Seedha Java, koi URL nahi, koi throw nahi. NegativeCase.java mat badalna. Ola fare mat likhna. Teen lines. Order comment mein likho: type then range.

## Q&A

:::qa
Negative API case kya expect karta hai?
---
Saaf client error, crash nahi. required, type, aur range alag shabd hain. Sirf 400 adhoora hai.

Ola ka live fare nahi hai. Call nahi hoti. Ek row ek bug hai.
:::

:::qa
missing aur empty amount alag kyun hain?
---
Key gayab alag bug hai, value khaali alag. Server ka fix alag hai. Assert alag hai.

id=1 missing hai. amount=; empty hai. amount=100 pass hai. 0 empty nahi hai.
:::

:::qa
Do galtiyan ek body mein kyun nahi?
---
Pehli error doosri ko chhupa sakti hai. Mixed body ka pass jhooth ho sakta hai.

Alag calls. Happy path negative folder mein nahi. Smoke alag hai.
:::

:::qa
500 ko negative pass kyun nahi kehte?
---
Aapne 400 aur reason expect kiya. Crash alag bug hai. Stack poora paste nahi karte.

Program string return karta hai. throw output ko crash bana dega.
:::

:::qa
Kitne negative cases kaafi hain?
---
Jitne alag reasons. Ek representative per class. abc, -1, aur khali. Saare strings nahi.

Equivalence yahan kaam karti hai. Ola ke har input ko cover karne ka waada nahi.
:::

:::qa
Type range se pehle kyun hai?
---
Parse na ho to range ka matlab nahi. abc ko range bolna galat fix hai.

-1 parse hota hai aur bahar hai. 0 alag class ho sakti hai. Nayi file mein dikhao.
:::


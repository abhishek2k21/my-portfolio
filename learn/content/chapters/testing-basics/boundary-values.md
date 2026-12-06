---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "Boundary allowed range ka edge hota hai. Included aur excluded values ko program print karta hai."
tags: [boundary, bva, off-by-one]
---

## Introduction

Boundary allowed range ka edge hota hai. Yeh woh aakhri value hai jo abhi rule ke andar hai, aur woh pehli value hai jo bahar hai. Boundary value analysis un edges ko jaan boojh kar check karti hai, kyunki comparison sign yahin galat hota hai. Greater-than ki jagah greater-than-or-equal chhoot jaye to min value reject ho jaati hai. Lesson range 1 se 100 hai. Yeh Paytm ka transfer limit nahi hai. Yeh classroom assumption hai. Included values 1 aur 100 hain. Excluded neighbours 0 aur 101 hain. Beech ka 50 tab likho jab edge pass ho chuka ho.

Do tarike sunne ko milte hain. Two-point sirf min aur max likhta hai. Three-point min-1, min, min+1 aur max-1, max, max+1 likhta hai. Is chapter ka program three-point print karta hai, kyunki excluded value bina chale aap sign prove nahi kar sakte. Java code asli logic hai. Koi testing jar nahi hai aur koi network call nahi hai. Output deterministic hai: har run pe wahi lines. Aap expected output se apna run match karoge. Fresher SDET ko yeh list interview mein whiteboard pe likhni aani chahiye, tool khole bina.

## 1. Chhe points

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Chhe points
subtitle: Jaise Paytm range ka edge dikhaye dikhaye
nodes: Min | Just in | Max | Out
captions: edge | next | edge | neighbour
pill: ok | focus
step: 1. Min | Min included hota hai jab range closed ho. | focus: 0
step: 2. Just in | Min plus one andar ka sample hai. | focus: 1
step: 3. Max | Max bhi included hota hai is lesson mein. | focus: 2
step: 4. Out | Min minus one aur max plus one excluded hain. | focus: 3
:::

### 1.1 Andar aur bahar

:::steps
title: Andar aur bahar
subtitle: Jaise Paytm aur Andar aur bahar
nodes: Min | Just in | Max | Out
captions: edge | next | edge | neighbour
pill: ok | focus
step: 1. Min | Min included hota hai jab range closed ho. | focus: 0
step: 2. Just in | Min plus one andar ka sample hai. | focus: 1
step: 3. Max | Max bhi included hota hai is lesson mein. | focus: 2
step: 4. Out | Min minus one aur max plus one excluded hain. | focus: 3
:::

Closed range ka matlab hai dono ends shamil hain. Lesson amount 1 se 100 tak allowed hai, 1 aur 100 dono included. 0 excluded hai kyunki woh min se ek kam hai. 101 excluded hai kyunki woh max se ek zyada hai. 2 aur 99 andar hain, lekin woh edge nahi hain. Unhe isliye likhte hain taaki off-by-one sirf end pe na ho, ek kadam andar bhi sahi ho. Agar aap sirf 50 check karte ho to sign galat hone pe bhi happy path pass ho sakta hai. Bug tab nikalta hai jab user exactly 1 ya exactly 100 bhejta hai. Isliye boundary list happy path se pehle aati hai.

Open range alag hota hai. Agar rule kehta hai amount 100 se kam hona chahiye, to 100 excluded hai aur 99 included hai. Aap requirement ka shabd padho: between, up to, less than, at least. In shabdon ka sign alag hai. Lesson ko closed rakho jab tak requirement open na kahe. Paytm jaisi payment app mein limits hoti hain, yahan aap unhe guess nahi karte. Aap 1 aur 100 ko classroom numbers bolte ho. Interviewer ko bhi yeh batao taaki woh samjhe aap real limit claim nahi kar rahe. Phir aap six values ki list likho aur har value ke saamne included ya excluded likho.

### 1.2 Sign ka bug

:::steps
title: Sign ka bug
subtitle: Jaise Paytm aur Sign ka bug
nodes: Want | Code | Miss | Case
captions: rule | sign | min | list
pill: ok | focus
step: 1. Want | Rule kehta hai value min se max tak hai. | focus: 0
step: 2. Code | Code kabhi sirf greater-than likh deta hai. | focus: 1
step: 3. Miss | Min value reject ho jati hai. | focus: 2
step: 4. Case | Included min wala case us bug ko pakadta hai. | focus: 3
:::

Sabse common boundary bug off-by-one hota hai. Developer `value > min` likh deta hai jab rule `value >= min` tha. Min input error dega aur min+1 pass hoga. Agar aapke cases mein sirf min+1 hai to bug chhoot jayega. Isliye included min alag case hai. Max pe ulta hota hai: `value < max` max ko bahar phenk deta hai jab rule max ko andar maanta hai. Excluded neighbour yeh prove karta hai ki aapne range ko dono taraf band kiya, sirf andar nahi khola. Teen messages socho: too small, ok, too big. Har boundary value unme se ek message se judti hai.

Case title mein value aur expected message dono rakho. 'amount 0 shows too small' aur 'amount 1 shows ok' alag hain. Data column mein sirf number rakho taaki kal range 1 se 200 ho jaye to aap six values dubara nikal sako. Formula yaad rakho: min-1, min, min+1, max-1, max, max+1. Invalid range jahan min max se bada ho, woh alag negative case hai, boundary list nahi. Agar field integer nahi hai to pehle type ka case likho, phir boundary. 'abc' amount boundary nahi hai. Woh invalid class hai, jo agle chapter ka topic hai. Yahan sirf number ke edge pe raho.

## 2. Program jo list print kare

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Program jo list print kare
subtitle: Jaise Paytm included excluded print kare dikhaye
nodes: Below | Min | Max | Above
captions: 0 | 1 | 100 | 101
pill: ok | focus
step: 1. Below | 0 excluded print hota hai. | focus: 0
step: 2. Min | 1 aur 2 included print hote hain. | focus: 1
step: 3. Max | 99 aur 100 included print hote hain. | focus: 2
step: 4. Above | 101 excluded print hota hai. | focus: 3
:::

### 2.1 Amount 1 se 100

:::steps
title: Amount 1 se 100
subtitle: Jaise Paytm aur Amount 1 se 100
nodes: Below | Min | Max | Above
captions: 0 | 1 | 100 | 101
pill: ok | focus
step: 1. Below | 0 excluded print hota hai. | focus: 0
step: 2. Min | 1 aur 2 included print hote hain. | focus: 1
step: 3. Max | 99 aur 100 included print hote hain. | focus: 2
step: 4. Above | 101 excluded print hota hai. | focus: 3
:::

Pehla program BoundaryCheck ek method mark rakhta hai. Value min aur max ke beech hai, dono ends shamil, to woh included return karta hai. Warna excluded. Main chhe samples banata hai: min-1, min, min+1, max-1, max, max+1. Loop unhe fixed order mein print karta hai. Koi Scanner nahi hai, koi random nahi hai, koi socket nahi hai. Isliye output har run pe same rehta hai. Aap javac se compile karke java BoundaryCheck chala sakte ho aur neeche di gayi lines se match kar sakte ho. Yeh concept-model nahi hai. Yeh wahi comparison hai jo aap case mein likhte ho.

Output padhte waqt sirf shabd included ya excluded mat dekho. Number bhi dekho. 0 excluded sahi hai. 1 included sahi hai. Agar kisi din code `>` ho jaye to 1 excluded print hoga aur aapka expected output fail karega. Yahi test ka maksad hai. Lesson range ko comment mein likha hai taaki reader yeh na samjhe ki yeh Paytm ka live limit hai. Aap apne assignment mein range badal sakte ho, lekin tab expected output bhi badlega. Course ka sample 1 aur 100 pe locked hai taaki page ka output check ho sake. Apna experiment alag file mein karna, is file ko quietly edit karke green mat banana.

Yeh program ek lesson range ke included aur excluded values print karta hai. Koi test library nahi chahiye, aur koi network call nahi hoti.

```java BoundaryCheck.java run
public class BoundaryCheck {
    static String mark(int value, int min, int max) {
        if (value >= min && value <= max) {
            return "included";
        }
        return "excluded";
    }

    public static void main(String[] args) {
        // Inclusive lesson range. The neighbours just outside are excluded.
        int min = 1;
        int max = 100;
        int[] samples = {min - 1, min, min + 1, max - 1, max, max + 1};
        for (int value : samples) {
            System.out.println(value + " " + mark(value, min, max));
        }
    }
}
```

**Expected output**

```output
0 excluded
1 included
2 included
99 included
100 included
101 excluded
```

### 2.2 Password length

:::steps
title: Password length
subtitle: Jaise Paytm aur Password length
nodes: Short | Min | Max | Long
captions: 7 | 8 | 16 | 17
pill: ok | focus
step: 1. Short | 7 excluded hai. | focus: 0
step: 2. Min | 8 aur 9 included hain. | focus: 1
step: 3. Max | 15 aur 16 included hain. | focus: 2
step: 4. Long | 17 excluded hai. | focus: 3
:::

Doosra program wahi idea length pe lagata hai. Lesson rule: password length 8 se 16, dono ends included. 7 bahut chhota hai, 17 bahut lamba. 9 aur 15 yeh dikhate hain ki edge ke ek kadam andar ab bhi included hai. Program characters ka content check nahi karta, sirf length. Special character ka rule alag case hai. Use is boundary list mein mat ghusaana. Paytm jaisi app ka asli password policy yahan nahi hai. Aap 8 aur 16 ko classroom numbers ki tarah padho. Output phir se included aur excluded shabdon mein hai, taaki aap dono programs ko ek nazar mein compare kar sako.

Dono programs isliye alag hain taaki aap formula ko ek hi example se na baandho. Amount aur length dono pe min, max, aur neighbours nikalte hain. Interviewer range badal de to aap formula dobara lagao, purani list ratta mat maro. Agar woh pooche two-point kaafi hai kya, to bolo three-point excluded ko dikhata hai, two-point sirf ends dikhata hai. Dono valid style hain. Is page pe three-point hai kyunki excluded value print honi chahiye. Aap khud ek chhota table banao: value, included ya excluded, message. Program ki line us table ki ek row hai.

Doosra program password length ki boundary dikhata hai. 8 se 16 included hai. 7 aur 17 excluded hain. Yeh kisi app ka asli rule nahi hai.

```java PasswordLength.java run
public class PasswordLength {
    static String mark(int length) {
        if (length >= 8 && length <= 16) {
            return "included";
        }
        return "excluded";
    }

    public static void main(String[] args) {
        // Lesson bounds for a password length, printed in a fixed order.
        int[] lengths = {7, 8, 9, 15, 16, 17};
        for (int length : lengths) {
            System.out.println(length + " " + mark(length));
        }
    }
}
```

**Expected output**

```output
7 excluded
8 included
9 included
15 included
16 included
17 excluded
```

## 3. Case kaise likho

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Case kaise likho
subtitle: Jaise Paytm ek value ek row dikhaye
nodes: Value | Expect | Message | Split
captions: number | word | text | row
pill: ok | focus
step: 1. Value | Har row mein ek hi number hota hai. | focus: 0
step: 2. Expect | Included ya excluded usi row mein hota hai. | focus: 1
step: 3. Message | User ko dikhne wala text alag column hai. | focus: 2
step: 4. Split | 0 aur 1 ko ek case mein mat jodo. | focus: 3
:::

### 3.1 Ek value ek row

:::steps
title: Ek value ek row
subtitle: Jaise Paytm aur Ek value ek row
nodes: Value | Expect | Message | Split
captions: number | word | text | row
pill: ok | focus
step: 1. Value | Har row mein ek hi number hota hai. | focus: 0
step: 2. Expect | Included ya excluded usi row mein hota hai. | focus: 1
step: 3. Message | User ko dikhne wala text alag column hai. | focus: 2
step: 4. Split | 0 aur 1 ko ek case mein mat jodo. | focus: 3
:::

Boundary case tab weak hota hai jab ek step mein 'try 0, 1, and 100' likha ho. Fail yeh nahi batayega kaun sa number toota. Har number ki apni row honi chahiye, apna expected message ke saath. 0 pe too small. 1 pe ok. 100 pe ok. 101 pe too big. Preconditions mein likho ki user demo account pe hai aur field khali se shuru hoti hai. Steps mein sirf itna: amount bhara, submit dabaya. Expected mein exact message. Agar message abhi requirement mein nahi hai to analysis question khol do aur pass assume mat karo. Yeh wahi STLC habit hai jo pehle chapter mein thi.

Do fields ek saath boundary pe hon to combinations badh jaati hain. Amount aur note length dono ke six values hon to 36 rows. Aap har combination nahi chalate. Aap ek field ko valid beech pe lock karke doosri field ki boundary chalate ho, phir ulta. Is technique ko kabhi kabhi boundary combination kehte hain. Lesson mein pehle ek field master karo. Password length aur amount ko ek case mein mat daalo. Paytm jaisa form kai fields rakhta hoga. Aap classroom mein ek field se shuru karte ho taaki expected result ek column mein rahe. Jab ek field saaf ho, tab doosri field ki list banao.

### 3.2 Jo boundary nahi hai

:::steps
title: Jo boundary nahi hai
subtitle: Jaise Paytm aur Jo boundary nahi hai
nodes: Type | Empty | Middle | Class
captions: abc | blank | 50 | set
pill: ok | focus
step: 1. Type | abc type ka case hai. | focus: 0
step: 2. Empty | Khali field required ka case hai. | focus: 1
step: 3. Middle | 50 happy path hai, edge nahi. | focus: 2
step: 4. Class | Bahut chhote numbers ek class banate hain. | focus: 3
:::

Har galat input boundary nahi hota. abc type mismatch hai. Khali string required-field case hai. 50 valid middle hai, edge nahi. 0 boundary hai kyunki woh min ka padosi hai. -1000 bhi too small hai, lekin woh 0 ke saath same class mein hai. Aap -1000 ko tab extra chalate ho jab class ke andar koi alag rule ho, jaise overflow. Warna 0 us class ka representative kaafi hai, aur 0 boundary bhi hai. Agle chapter mein equivalence class ka matlab aur gehra hoga. Yahan itna jaan lo ki boundary class ka edge hai, class ka har member nahi.

Report mein boundary fail ko aise likho: input 1, expected ok, actual too small, build id, rule text '1 to 100 inclusive, lesson'. Isse developer ko sign dikhta hai. 'Amount validation failed' kamzor hai. Aap program ka output bhi attach kar sakte ho kyunki woh same comparison print karta hai. Agar product ka message alag shabd use karta hai to expected ko product ke shabd se likho, program ke shabd se nahi. Program included aur excluded sikhata hai. Product too small aur ok dikha sakta hai. Dono ko map karo, copy mat karo bina dekhe. Yeh farq fresher ko careful banata hai.

## 4. Whiteboard habit

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Whiteboard habit
subtitle: Jaise Paytm chhe numbers yaad se likho dikhaye
nodes: Read | Ends | Neighbours | Say
captions: rule | min max | plus minus | aloud
pill: ok | focus
step: 1. Read | Pehle inclusive ya exclusive decide karo. | focus: 0
step: 2. Ends | Phir min aur max likho. | focus: 1
step: 3. Neighbours | Phir char padosi nikalo. | focus: 2
step: 4. Say | Har number ka message zor se bolo. | focus: 3
:::

### 4.1 Formula

:::steps
title: Formula
subtitle: Jaise Paytm aur Formula
nodes: Read | Ends | Neighbours | Say
captions: rule | min max | plus minus | aloud
pill: ok | focus
step: 1. Read | Pehle inclusive ya exclusive decide karo. | focus: 0
step: 2. Ends | Phir min aur max likho. | focus: 1
step: 3. Neighbours | Phir char padosi nikalo. | focus: 2
step: 4. Say | Har number ka message zor se bolo. | focus: 3
:::

Interview whiteboard pe formula likho, phir numbers. Range poocho: inclusive hai ya nahi? Agar woh na bataye to aap assumption bol ke aage badho: I will treat both ends as included unless you say otherwise. Phir six numbers likho aur har ek ka expected. Beech ka ek number tab likho jab woh pooche happy path. Aap 50 ko boundary mat kaho. Aap yeh bhi bolo ki abc alag case hai. Is se interviewer ko pata chalta hai aap edges aur invalid types ko mix nahi karte. Paytm ki public site recharge amounts dikhati hai. Whiteboard ke numbers lesson hain, Paytm ki limit nahi.

Time kam ho to kam se kam char values bolo: min-1 excluded, min included, max included, max+1 excluded. Min+1 aur max-1 tab jodo jab time ho. Char values bhi zero values se behtar hain. Sirf happy path bolna boundary testing nahi hai. Aap apne notes mein ek chhota box banao jisme formula ho, taaki kal range badle to aap panic na karo. Program wahi box hai jo machine chala sakti hai. Aap box ko haath se bhi chala sakte ho. Dono ka output match karna hi aaj ka assignment hai, ek nayi range pe.

### 4.2 Galat list

:::steps
title: Galat list
subtitle: Jaise Paytm aur Galat list
nodes: Only mid | Only ends | Mixed | Fix
captions: 50 | 1 100 | abc | six
pill: ok | focus
step: 1. Only mid | Sirf 50 boundary list nahi hai. | focus: 0
step: 2. Only ends | Sirf 1 aur 100 excluded ko chhupate hain. | focus: 1
step: 3. Mixed | abc ko number list mein mat daalo. | focus: 2
step: 4. Fix | Formula se six lines dubara likho. | focus: 3
:::

Weak list ki pehchan yeh hai ki excluded value gayab hai. Agar aapke notes mein sirf 1, 50, 100 hain to aapne bahar wala sign check nahi kiya. 0 aur 101 ko add karo. Doosri weak list woh hai jisme 1 ko excluded likha hai bina requirement ke. Closed lesson mein 1 included hai. Teesri weak list numbers aur abc ko ek table mein ek expected se jodti hai. Unhe alag karo. Aap program chala kar dekh sakte ho ki 0 excluded aur 1 included print hota hai. Agar aapka hand table isse alag hai to table galat hai, program nahi, kyunki program lesson rule ko seedha likhta hai.

Is chapter ke baad aap equivalence class padhoge. Wahan aap seekhoge ki 0, -1, aur -1000 ek hi too-small class ho sakte hain, aur boundary us class ka edge 0 hai. Dono ideas saath kaam karte hain. Pehle class banao, phir us class ki boundary pick karo. Aaj aapne edges print kar liye. Kal aap representatives pick karoge. Paytm jaisa system dono ideas roz use kar sakta hai. Aap yahan sirf lesson numbers le ja rahe ho. Koi private limit, koi real account, koi network call is page pe nahi hai. Program khatam hote hi process rukti hai, kyunki main ka loop chhota aur fixed hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A boundary is the edge of an allowed range. | Boundary allowed range ka edge hai.
line: I will list the included value and the excluded neighbour. | Included value aur excluded padosi dono likho.
line: Zero is excluded and one is included for the lesson range. | Lesson range mein zero excluded hai aur one included hai.
line: A middle value alone can miss an off-by-one bug. | Sirf beech ki value off-by-one chhod sakti hai.
line: These numbers are a classroom assumption. | Yeh numbers classroom assumption hain.
line: Each boundary value gets its own row. | Har boundary value ki apni row hoti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chhe points.** Closed range ka matlab hai dono ends shamil hain. Lesson amount 1 se 100 tak allowed hai, 1 aur 100 dono included. 0 excluded hai kyunki woh min se ek kam hai. 101 excluded hai kyunki woh max se ek zyada hai. 2 aur 99 andar hain, lekin woh edge nahi hain. Unhe isliye likhte hain taaki off-by-one sirf end pe na ho, ek kadam andar bhi sahi ho. Agar aap sirf 50 check karte ho to sign galat hone pe bhi happy path pass ho sakta hai. Bug tab nikalta hai jab user exactly 1 ya exactly 100 bhejta hai. Isliye boundary list happy path se pehle aati hai.
- **2. Program jo list print kare.** Pehla program BoundaryCheck ek method mark rakhta hai. Value min aur max ke beech hai, dono ends shamil, to woh included return karta hai. Warna excluded. Main chhe samples banata hai: min-1, min, min+1, max-1, max, max+1. Loop unhe fixed order mein print karta hai. Koi Scanner nahi hai, koi random nahi hai, koi socket nahi hai. Isliye output har run pe same rehta hai. Aap javac se compile karke java BoundaryCheck chala sakte ho aur neeche di gayi lines se match kar sakte ho. Yeh concept-model nahi hai. Yeh wahi comparison hai jo aap case mein likhte ho.
- **3. Case kaise likho.** Boundary case tab weak hota hai jab ek step mein 'try 0, 1, and 100' likha ho. Fail yeh nahi batayega kaun sa number toota. Har number ki apni row honi chahiye, apna expected message ke saath. 0 pe too small. 1 pe ok. 100 pe ok. 101 pe too big. Preconditions mein likho ki user demo account pe hai aur field khali se shuru hoti hai. Steps mein sirf itna: amount bhara, submit dabaya. Expected mein exact message. Agar message abhi requirement mein nahi hai to analysis question khol do aur pass assume mat karo. Yeh wahi STLC habit hai jo pehle chapter mein thi.
- **4. Whiteboard habit.** Interview whiteboard pe formula likho, phir numbers. Range poocho: inclusive hai ya nahi? Agar woh na bataye to aap assumption bol ke aage badho: I will treat both ends as included unless you say otherwise. Phir six numbers likho aur har ek ka expected. Beech ka ek number tab likho jab woh pooche happy path. Aap 50 ko boundary mat kaho. Aap yeh bhi bolo ki abc alag case hai. Is se interviewer ko pata chalta hai aap edges aur invalid types ko mix nahi karte. Paytm ki public site recharge amounts dikhati hai. Whiteboard ke numbers lesson hain, Paytm ki limit nahi.

## Practice Questions

1. Range 1 se 100 inclusive pe kaun si values included hain aur kaun si excluded?

:::answer
**Jawab:** 1, 2, 99, aur 100 included hain. 0 aur 101 excluded hain. 50 beech ka happy path hai, edge nahi.

1. Min aur max ko included likho jab range closed ho.
2. Min-1 aur max+1 ko excluded likho.
3. Min+1 aur max-1 ko inside sample rakho.
4. 50 ko boundary list ka substitute mat banao.

**Edges:** Agar rule less than 100 ho to 100 excluded ho jata hai.
:::

2. Off-by-one bug boundary pe kaise chhupta hai?

:::answer
**Jawab:** Code greater-than likh de jab rule greater-than-or-equal ho. Min reject ho aur min+1 pass ho jaye.

1. Included min ka alag case rakho.
2. Excluded neighbour se bahar wala sign dikhao.
3. Sirf beech ka 50 is bug ko chhod sakta hai.
4. Title mein value aur message dono rakho.

**Edges:** Max pe less-than wala sign max ko bahar phenk sakta hai.
:::

3. Two-point aur three-point mein kya farq hai?

:::answer
**Jawab:** Two-point sirf min aur max likhta hai. Three-point neighbours bhi likhta hai, isliye excluded value dikhti hai.

1. Is page ka program three-point print karta hai.
2. Dono style valid hain.
3. Time kam ho to kam se kam char values bolo.
4. Formula likho, list ratta mat maro.

**Edges:** Happy path akela boundary testing nahi kehlata.
:::

4. Password length 8 se 16 pe 7 aur 17 kya hain?

:::answer
**Jawab:** 7 aur 17 excluded hain. 8, 9, 15, aur 16 included hain. Yeh lesson rule hai, asli policy nahi.

1. Program sirf length dekhta hai.
2. Special character alag case hai.
3. Output mein included aur excluded shabd aate hain.
4. Amount wale program se formula compare karo.

**Edges:** Character content ko is list mein mat milao.
:::

5. abc amount ki boundary kyun nahi hai?

:::answer
**Jawab:** abc type mismatch hai. Boundary number range ka edge hai. Type ka case alag likho.

1. Khali field required case hai.
2. 0 min ka padosi hai, isliye boundary hai.
3. -1000 same too-small class mein ho sakta hai.
4. Overflow ho to extra value chalao.

**Edges:** Ek table mein abc aur 1 ko ek expected se mat jodo.
:::

6. Do fields ki boundary ek saath kaise test karoge?

:::answer
**Jawab:** Ek field ko valid middle pe lock karo, doosri ki six values chalao, phir swap karo. 36 combinations zaroor nahi.

1. Pehle ek field master karo.
2. Amount aur length ko ek case mein mat daalo.
3. Expected result ek column mein rakho.
4. Phir doosri field ki list banao.

**Edges:** Saari combinations tab chalao jab requirement explicitly cross rule de.
:::

## Assignment

Ek nayi closed range choose karo, jaise age 18 se 60. Six values likho aur har ek ke saamne included ya excluded likho. Phir ek chhota Java program banao jo wahi lines print kare, BoundaryCheck jaisa, lekin apni range ke saath. Scanner mat use karna aur network mat kholna. Alag se ek weak list likho jisme sirf beech ki value ho, aur ek line mein bolo woh list kaun sa bug chhod deti hai.

## Q&A

:::qa
Boundary value analysis kya hai?
---
Boundary allowed range ka edge hota hai. Analysis un edges ko check karti hai: last included value aur first excluded value. Lesson range 1 se 100 pe 0 excluded hai aur 1 included hai, 100 included hai aur 101 excluded hai.

Beech ka 50 happy path hai. Sign galat ho to happy path pass reh sakta hai aur edge fail hota hai. Isliye edges pehle likhte hain. Yeh Paytm ka live limit nahi hai. Yeh classroom range hai.
:::

:::qa
Program concept-model kyun nahi hai?
---
Kyunki woh asli comparison chalaata hai. Mark method value ko min aur max se compare karta hai aur included ya excluded print karta hai. Koi missing jar pretend nahi ho rahi.

Koi network, Scanner, ya random nahi hai. Output fixed hai. Aap use javac se compile kar sakte ho. Concept-model tab lagta hai jab code Selenium ya JUnit jaise tool ka natak kare jo is machine pe maujood nahi hai.
:::

:::qa
Inclusive aur exclusive range interview mein kaise handle karoge?
---
Pehle poochte ho range closed hai ya open. Between aur up to aksar ends ko shamil karte hain. Less than end ko bahar rakhta hai. Assumption bol ke aage badhte ho agar jawab na mile.

Phir formula lagate ho. Closed 1 se 100 pe 1 included hai. Open less than 100 pe 100 excluded hai aur 99 last included ho sakta hai. Requirement ka shabd sign banata hai.
:::

:::qa
Ek step mein kai boundary values kyun nahi likhte?
---
Fail yeh nahi batata kaun sa number toota. 0, 1, aur 100 ka expected message alag hai. Alag rows se retest ek value pe ho sakta hai.

Data column mein number rakho aur message alag column mein. Range badle to formula se nayi rows banao. Purani mixed step ko copy mat karte raho.
:::

:::qa
Do fields par 36 cases kyun nahi chalate?
---
Har field ki six values ka product jaldi badhta hai aur zyada tar rows nayi information nahi detin. Aap ek field ko valid middle pe lock karke doosri ki boundary chalate ho.

Cross rule ho to requirement use likhe. Bina cross rule ke combinations cost badhate hain. Pehle ek field ki list saaf karo.
:::

:::qa
Boundary aur equivalence class ka rishta kya hai?
---
Equivalence class un inputs ka set hai jinhe rule ek jaisa treat kare. Boundary us set ka edge hai. Too-small class mein 0, -1, aur -1000 ho sakte hain, aur edge 0 hai.

Aap class ke andar se ek representative chunte ho aur edge ko alag se check karte ho. Agle chapter mein representative program print hoga. Dono ideas ek suite banate hain.
:::


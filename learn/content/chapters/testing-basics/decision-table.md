---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "Kai conditions milkar ek action choose karti hain. Table har important combination dikhati hai."
tags: [decision-table, conditions, rules]
---

## Introduction

Decision table tab use hoti hai jab ek action kai haan-naa conditions pe depend kare. Ek amount ki class equivalence se ban jaati hai. Login mein teen conditions hain: user sahi hai, password sahi hai, account active hai. Action allow, blocked, ya deny hota hai. Table ka har column ek combination hai. Aap combinations ko andha 8 tak nahi le jaate jab kuch columns impossible hon. Lesson rules IRCTC ki asli login policy nahi hain. Yeh classroom table hai. Program LoginRule char columns print karta hai. RefundRule delivered, time, aur quality se action print karta hai.

Fresher conditions ko paragraph mein chhupa deta hai. Paragraph mein 'and' aur 'or' gum ho jaate hain. Table unhe column banati hai. Har condition ki ek row hoti hai. Neeche action ki row hoti hai. Aap column ko test case bana dete ho: preconditions woh conditions hain jo true hain, expected result action hai. Is se missing combination dikhta hai. Agar aapne inactive account ko sirf sahi password ke saath dekha aur galat password ke saath nahi, to table ka khali column sawal ban jaata hai. Khali column ko chupane se better hai use impossible ya deferred likh dena.

## 1. Conditions aur actions

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Conditions aur actions
subtitle: Jaise IRCTC ek column ek combination dikhaye
nodes: Cond | Column | Action | Case
captions: row | mix | result | test
pill: ok | focus
step: 1. Cond | Har condition ek row hoti hai. | focus: 0
step: 2. Column | Har column ek combination hota hai. | focus: 1
step: 3. Action | Action neeche likha hota hai. | focus: 2
step: 4. Case | Column ek test case ban sakta hai. | focus: 3
:::

### 1.1 Table ka shape

:::steps
title: Table ka shape
subtitle: Jaise IRCTC aur Table ka shape
nodes: Cond | Column | Action | Case
captions: row | mix | result | test
pill: ok | focus
step: 1. Cond | Har condition ek row hoti hai. | focus: 0
step: 2. Column | Har column ek combination hota hai. | focus: 1
step: 3. Action | Action neeche likha hota hai. | focus: 2
step: 4. Case | Column ek test case ban sakta hai. | focus: 3
:::

Shape ko chhota rakho. Upar conditions, neeche actions. Login lesson mein teen condition rows hain aur ek action row. Char columns kaafi hain is page ke program ke liye: sab true pe allow, password true aur inactive pe blocked, password false pe deny, user false pe deny. Aap aur columns jod sakte ho jab combination naya action de. Same action wale kai columns ko kabhi kabhi ek rule mein bana dete hain, jaise user false ho to baaki conditions matter nahi karti, action deny hai. Is collapse ko likh ke rakho. Chup chap columns hataoge to reader sochega aap bhool gaye.

Har column ka naam uske action se rakho, C1 C2 se nahi. 'allow', 'blocked', 'deny-password', 'deny-user' padhne mein seedhe hain. Test case title wahi naam le sakta hai. Data mein user, password, aur active ke flags hote hain. Expected mein action hota hai. IRCTC jaisi booking site kai rules rakhti hogi. Aap yahan sirf teen flags ki lesson table padhte ho. Aap asli account state claim nahi karte. Aap yeh dikhate ho ki aap combination ko paragraph se table mein la sakte ho. Wahi skill refund table pe dobara lagegi.

### 1.2 Impossible column

:::steps
title: Impossible column
subtitle: Jaise IRCTC aur Impossible column
nodes: Ask | Mark | Drop | Keep
captions: can | word | safe | trace
pill: ok | focus
step: 1. Ask | Pooche kya yeh combination ho sakta hai. | focus: 0
step: 2. Mark | Impossible likho, khaali mat chhodo. | focus: 1
step: 3. Drop | Tab column hatao jab reason likha ho. | focus: 2
step: 4. Keep | Deferred combination ko list mein rakho. | focus: 3
:::

Teen boolean conditions se aath combinations bante hain. Sab aath test karna hamesha zaroori nahi. Kuch combination system de hi nahi sakta. Maan lo inactive account ka password check hota hi nahi. Tab 'inactive aur galat password' alag action nahi dega, woh pahunchta hi nahi. Aap us column pe impossible likhte ho aur ek line mein reason. Program abhi us column ko print nahi karta. Woh char reachable columns print karta hai. Aap interview mein bolo: I list the full grid, then I mark impossible columns with a reason, then I test the rest. Full grid ke bina aap bhool jaate ho.

Deferred aur impossible alag hain. Impossible ho hi nahi sakta. Deferred is sprint mein nahi hai. Dono ko ek shabd se mat likho. Deferred column ka case agle round ki entry mein aa sakta hai. Impossible column ka case likhna waste hai aur kabhi kabhi fake data banata hai jo production mein nahi milta. Lesson mein aap char columns chalate ho aur baaki ko notebook mein mark karte ho. IRCTC ka naam is table ko real booking rule nahi banata. Aap classroom flags use karte ho: true aur false, koi live user id nahi.

## 2. Login table

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Login table
subtitle: Jaise IRCTC char lines print hon dikhaye
nodes: Allow | Block | Pass | User
captions: all | inactive | bad | unknown
pill: ok | focus
step: 1. Allow | Teen true pe allow print hota hai. | focus: 0
step: 2. Block | Sahi password aur inactive pe blocked print hota hai. | focus: 1
step: 3. Pass | Galat password pe deny print hota hai. | focus: 2
step: 4. User | Galat user pe deny print hota hai. | focus: 3
:::

### 2.1 Char reachable columns

:::steps
title: Char reachable columns
subtitle: Jaise IRCTC aur Char reachable columns
nodes: Allow | Block | Pass | User
captions: all | inactive | bad | unknown
pill: ok | focus
step: 1. Allow | Teen true pe allow print hota hai. | focus: 0
step: 2. Block | Sahi password aur inactive pe blocked print hota hai. | focus: 1
step: 3. Pass | Galat password pe deny print hota hai. | focus: 2
step: 4. User | Galat user pe deny print hota hai. | focus: 3
:::

LoginRule method decide teen boolean leta hai. Agar teeno true hon to allow. Agar user aur password true hon lekin active false ho to blocked, kyunki pehli if fail ho jaati hai aur doosri if user aur password dekhti hai. Baaki sab deny hai, chahe password galat ho ya user galat ho. Main char lines fixed order mein print karta hai. Order table ke columns ka order hai. Koi server, koi database, koi sleep nahi. Output har run pe same hai. Aap lines ko table ke neeche action row ki tarah padh sakte ho. Yeh JUnit nahi hai. Yeh plain if hai jo pass fail ki jagah action ka naam print karta hai.

Blocked aur deny ko ek mat samjho. Blocked ka matlab credentials sahi hain aur account band hai. Deny ka matlab credentials fail hain. User ko dono ka message alag milna chahiye, lesson ke hisaab se. Agar product dono pe same text dikhaye to aap expected ko product ke text se likho aur table mein phir bhi alag action rakho jab tak requirement unhe merge na kare. Merge tab karo jab business kahe dono ka treatment same hai. Program abhi alag shabd print karta hai taaki aap farq dekho. IRCTC jaisi site pe message copy claim nahi hai. Aap allow, blocked, deny seekh rahe ho.

Decision table ka chhota model hai. User, password, aur active flag se action print hota hai. Koi server call nahi hai.

```java LoginRule.java run
public class LoginRule {
    static String decide(boolean userOk, boolean passOk, boolean active) {
        if (userOk && passOk && active) {
            return "allow";
        }
        if (userOk && passOk) {
            return "blocked";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // Lesson login table. Each line is one column of the table.
        System.out.println("user pass active -> " + decide(true, true, true));
        System.out.println("user pass inactive -> " + decide(true, true, false));
        System.out.println("user bad-pass active -> " + decide(true, false, true));
        System.out.println("bad-user pass active -> " + decide(false, true, true));
    }
}
```

**Expected output**

```output
user pass active -> allow
user pass inactive -> blocked
user bad-pass active -> deny
bad-user pass active -> deny
```

### 2.2 Case banana

:::steps
title: Case banana
subtitle: Jaise IRCTC aur Case banana
nodes: Setup | Step | Expect | Id
captions: flags | submit | action | name
pill: ok | focus
step: 1. Setup | Flags ko preconditions mein likho. | focus: 0
step: 2. Step | Submit ek hi step ho sakta hai. | focus: 1
step: 3. Expect | Action expected result hai. | focus: 2
step: 4. Id | Column ka naam case id ban sakta hai. | focus: 3
:::

Har reachable column ek case hai. Preconditions: demo user exists, password matches, account active. Steps: open login, submit. Expected: home is shown, action allow. Doosra case: same user, account inactive, expected blocked message. Teesra: bad password, expected deny. Chautha: unknown user, expected deny. Char cases, char expected. Inhe ek exploratory session mein mix mat karo. Exploratory alag type hai. Yahan aap scripted columns chala rahe ho taaki combination na chhoote. Build id har run pe likho. Lesson accounts fake hain. Aap real passenger id is table mein nahi daalte.

Agar ek condition numeric ho to use equivalence se pehle class mein baanto, phir table mein haan-naa banao. Amount valid hai ya nahi, yeh ek condition hai jiski peeche classes hain. Table mein aap 'amount valid' likhte ho, 37 alag amounts nahi. 37 amounts class ka kaam hai. Table combination ka kaam hai. Dono tools ek form pe milte hain. Pehle classes, phir conditions, phir columns. Is order se aap 8 guna 6 ka darr nahi palte. Aap chhote tables palte ho. IRCTC jaisa form kai fields rakh sakta hai. Aap lesson mein teen flags pe rukte ho.

## 3. Refund table

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Refund table
subtitle: Jaise IRCTC teen inputs ek action dikhaye
nodes: Late | Quality | Pack | Open
captions: deny | refund | replace | deny
pill: ok | focus
step: 1. Late | Time window ke bahar deny hota hai. | focus: 0
step: 2. Quality | Quality issue pe refund hota hai. | focus: 1
step: 3. Pack | Packaging issue pe replace hota hai. | focus: 2
step: 4. Open | Jo deliver hi nahi hua uspe deny hota hai. | focus: 3
:::

### 3.1 Lesson policy

:::steps
title: Lesson policy
subtitle: Jaise IRCTC aur Lesson policy
nodes: Late | Quality | Pack | Open
captions: deny | refund | replace | deny
pill: ok | focus
step: 1. Late | Time window ke bahar deny hota hai. | focus: 0
step: 2. Quality | Quality issue pe refund hota hai. | focus: 1
step: 3. Pack | Packaging issue pe replace hota hai. | focus: 2
step: 4. Open | Jo deliver hi nahi hua uspe deny hota hai. | focus: 3
:::

RefundRule teen inputs leta hai: delivered, within two hours, quality. Agar delivered false hai ya window false hai to deny. Dono true hon aur quality true ho to refund. Dono true hon aur quality false ho to replace, yaani packaging jaisa lesson reason. Main char lines print karta hai: late deny, quality refund, pack replace, open deny. Open ka matlab order abhi deliver nahi hua, chahe time flag true ho. Program short-circuit karta hai: pehli condition fail hote hi deny. Yeh IRCTC ya kisi food app ki asli refund policy nahi hai. Do hours classroom number hai. Aap use change karoge to expected lines bhi change hongi.

Is table ko login table se compare karo. Login mein inactive ka apna action tha, blocked. Refund mein late aur open dono deny hain, lekin reason alag hai, isliye lines alag hain: late deny aur open deny. Same action, alag cause, alag case. Aap report mein sirf deny count karke reason mat ganvao. Bug tab useful hai jab cause likha ho. Quality refund aur pack replace yeh dikhate hain ki ek hi time window mein bhi action badal sakta hai. Condition quality ko bhoolna common miss hai. Table use dikha deti hai kyunki uski apni row hai.

Refund table teen inputs se action choose karti hai. Delivered, time window, aur quality. Yeh kisi company ki asli policy nahi hai.

```java RefundRule.java run
public class RefundRule {
    static String action(boolean delivered, boolean withinTwoHours, boolean quality) {
        if (!delivered || !withinTwoHours) {
            return "deny";
        }
        if (quality) {
            return "refund";
        }
        return "replace";
    }

    public static void main(String[] args) {
        // Fixed rows so the printed order matches the lesson table.
        System.out.println("late " + action(true, false, true));
        System.out.println("quality " + action(true, true, true));
        System.out.println("pack " + action(true, true, false));
        System.out.println("open " + action(false, true, true));
    }
}
```

**Expected output**

```output
late deny
quality refund
pack replace
open deny
```

### 3.2 Collapse likh ke

:::steps
title: Collapse likh ke
subtitle: Jaise IRCTC aur Collapse likh ke
nodes: Full | Same | Rule | Trace
captions: grid | action | one | why
pill: ok | focus
step: 1. Full | Pehle poori grid ka sketch rakho. | focus: 0
step: 2. Same | Same action wale columns ko dekho. | focus: 1
step: 3. Rule | Ek sentence mein collapse likho. | focus: 2
step: 4. Trace | Case us sentence se juda rahe. | focus: 3
:::

Collapse ka sentence aisa hota hai: if the order is not delivered or the window has passed, deny, regardless of quality. Is sentence ke bina koi sochega aapne quality ko late order pe test karna bhool diya. Aapne jaan boojh kar use cover kiya, kyunki guard pehle deny kar deta hai. Sentence woh decision record hai. Use test plan ke risks mein bhi rakh sakte ho. Agle chapter bug lifecycle hai, usse pehle aap table ko case se jodna seekh rahe ho. Ek column, ek case, ek action, ek cause. Chaar cheezein ek line mein. Fresher ko yahi sentence interview mein chahiye.

Program ko table ka proof ki tarah use karo, product ka proof nahi. Woh batata hai lesson rule kya print karega. Product alag message dikha sakta hai. Aap map likho: refund means the lesson screen shows Refund started. Agar screen alag text dikhaye to case fail hai ya map galat hai. Dono ko check karo. Map ko update tab karo jab requirement badle, fail ko chhupane ke liye nahi. Yahi regression wali habit hai. Decision table expected result ko stable rakhti hai kyunki action ka naam pehle se likha hai. Naam ke bina expected 'works' reh jaata hai.

## 4. Kab table banani hai

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Kab table banani hai
subtitle: Jaise IRCTC paragraph se columns dikhaye
nodes: And | Or | Else | Draw
captions: both | either | branch | grid
pill: ok | focus
step: 1. And | Do conditions ek saath hon to table socho. | focus: 0
step: 2. Or | Koi ek condition action badle to table socho. | focus: 1
step: 3. Else | Else branch chhupa combination hai. | focus: 2
step: 4. Draw | Paper pe grid pehle, tool baad mein. | focus: 3
:::

### 4.1 Signal

:::steps
title: Signal
subtitle: Jaise IRCTC aur Signal
nodes: And | Or | Else | Draw
captions: both | either | branch | grid
pill: ok | focus
step: 1. And | Do conditions ek saath hon to table socho. | focus: 0
step: 2. Or | Koi ek condition action badle to table socho. | focus: 1
step: 3. Else | Else branch chhupa combination hai. | focus: 2
step: 4. Draw | Paper pe grid pehle, tool baad mein. | focus: 3
:::

Table banane ka signal paragraph mein 'and', 'or', aur 'unless' hai. Login tab allow jab user sahi ho and password sahi ho and account active ho. Refund deny unless delivered and within two hours. In shabdon ko dekhte hi aap grid kholo. Agar sentence mein sirf ek condition hai to equivalence kaafi hai, table zaroori nahi. Over-table bhi ek waste hai. Teen alag single-field rules ko ek badi table mat banao jab woh ek doosre ko affect nahi karte. Unhe alag classes mein rakho. Table tab hai jab combination action badalta hai.

Tool ki zaroorat nahi. Paper, ya yeh Java program, kaafi hai. Aap columns ko comments mein bhi likh sakte ho, lekin running program better hai kyunki output check hota hai. Is chapter ke dono programs concept-model nahi hain. Woh rule ko seedha chalate hain. Baad ke tracks mein JUnit annotation ka natak hoga, wahan comment lagega. Yahan if hi kaafi hai. IRCTC jaisi site ka tester bhi pehle table banata hoga, lekin aap unka internal sheet claim nahi karte. Aap apni char lines aur char refund lines ko whiteboard pe dubara bana sakte ho.

### 4.2 Review

:::steps
title: Review
subtitle: Jaise IRCTC aur Review
nodes: Grid | Mark | Run | Map
captions: all | why | four | words
pill: ok | focus
step: 1. Grid | Poori grid ka sketch rakho. | focus: 0
step: 2. Mark | Impossible aur deferred alag likho. | focus: 1
step: 3. Run | Reachable columns ko program se match karo. | focus: 2
step: 4. Map | Action ko screen text se map karo. | focus: 3
:::

Review ke char sawal: kya grid poori hai? Kya impossible ka reason likha hai? Kya program ki lines un columns se match karti hain? Kya action ka screen text map hai? Char mein se ek na ho to table adhoori hai. Aap use test plan mein scope ki tarah jod sakte ho: is sprint mein char login columns aur char refund columns. Baaki deferred. Yeh exit criteria ka hissa ban sakta hai. Agle chapter mein bug ka raasta hai, New se lekar Reopened tak. Table fail hone pe aap wahi bug khologe. Action expected tha, screen kuch aur dikha, build id yeh hai.

Assignment mein aap ek chhoti table khud banaoge, teen conditions se, aur batoge kaun sa column impossible hai aur kyun. Phir ek Java method un reachable columns ko fixed order mein print karega. Scanner nahi, network nahi. Expected output aap khud likhoge aur run se match karoge. Is page ke LoginRule aur RefundRule ko edit karke apna rule mat chhupana. Nayi class, naya file name. Public class ka naam file se match hona chahiye. Yahi habit baaki Java chapters mein chalegi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A decision table shows one combination in each column. | Har column ek combination hai.
line: Allow needs a valid user, a valid password, and an active account. | Allow ke liye user, password, aur active teeno chahiye.
line: Blocked and deny are different causes. | Blocked aur deny alag cause hain.
line: I mark an impossible column with a reason. | Impossible column pe reason likhta hoon.
line: Deferred means later, not impossible. | Deferred baad mein hai, impossible nahi.
line: I write a sentence when I collapse columns. | Columns collapse karun to ek sentence likhta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Conditions aur actions.** Shape ko chhota rakho. Upar conditions, neeche actions. Login lesson mein teen condition rows hain aur ek action row. Char columns kaafi hain is page ke program ke liye: sab true pe allow, password true aur inactive pe blocked, password false pe deny, user false pe deny. Aap aur columns jod sakte ho jab combination naya action de. Same action wale kai columns ko kabhi kabhi ek rule mein bana dete hain, jaise user false ho to baaki conditions matter nahi karti, action deny hai. Is collapse ko likh ke rakho. Chup chap columns hataoge to reader sochega aap bhool gaye.
- **2. Login table.** LoginRule method decide teen boolean leta hai. Agar teeno true hon to allow. Agar user aur password true hon lekin active false ho to blocked, kyunki pehli if fail ho jaati hai aur doosri if user aur password dekhti hai. Baaki sab deny hai, chahe password galat ho ya user galat ho. Main char lines fixed order mein print karta hai. Order table ke columns ka order hai. Koi server, koi database, koi sleep nahi. Output har run pe same hai. Aap lines ko table ke neeche action row ki tarah padh sakte ho. Yeh JUnit nahi hai. Yeh plain if hai jo pass fail ki jagah action ka naam print karta hai.
- **3. Refund table.** RefundRule teen inputs leta hai: delivered, within two hours, quality. Agar delivered false hai ya window false hai to deny. Dono true hon aur quality true ho to refund. Dono true hon aur quality false ho to replace, yaani packaging jaisa lesson reason. Main char lines print karta hai: late deny, quality refund, pack replace, open deny. Open ka matlab order abhi deliver nahi hua, chahe time flag true ho. Program short-circuit karta hai: pehli condition fail hote hi deny. Yeh IRCTC ya kisi food app ki asli refund policy nahi hai. Do hours classroom number hai. Aap use change karoge to expected lines bhi change hongi.
- **4. Kab table banani hai.** Table banane ka signal paragraph mein 'and', 'or', aur 'unless' hai. Login tab allow jab user sahi ho and password sahi ho and account active ho. Refund deny unless delivered and within two hours. In shabdon ko dekhte hi aap grid kholo. Agar sentence mein sirf ek condition hai to equivalence kaafi hai, table zaroori nahi. Over-table bhi ek waste hai. Teen alag single-field rules ko ek badi table mat banao jab woh ek doosre ko affect nahi karte. Unhe alag classes mein rakho. Table tab hai jab combination action badalta hai.

## Practice Questions

1. Decision table kab banate ho?

:::answer
**Jawab:** Jab kai conditions milkar action choose karen. And, or, aur unless paragraph mein signal hain.

1. Ek hi condition ho to equivalence kaafi ho sakti hai.
2. Combination action badle tab table banti hai.
3. Alag fields ko bina interaction ke mat jodo.
4. Paper pe grid pehle banao.

**Edges:** Over-table bhi waste hai.
:::

2. Login lesson mein allow kab hota hai?

:::answer
**Jawab:** Jab user sahi ho, password sahi ho, aur account active ho. Teeno true.

1. Inactive pe blocked hota hai agar password sahi ho.
2. Galat password pe deny hota hai.
3. Galat user pe deny hota hai.
4. Program char lines fixed order mein print karta hai.

**Edges:** Blocked aur deny ka message lesson mein alag hai.
:::

3. Impossible aur deferred mein farq kya hai?

:::answer
**Jawab:** Impossible ho hi nahi sakta. Deferred is sprint mein nahi hai, baad mein ho sakta hai.

1. Impossible pe reason ki ek line likho.
2. Deferred ko agle round ki entry mein rakho.
3. Dono ko ek shabd mat do.
4. Program sirf reachable columns print karta hai.

**Edges:** Full grid ke bina column bhool jaate hain.
:::

4. Refund lesson mein late aur open dono deny hain phir bhi alag kyun?

:::answer
**Jawab:** Action same hai, cause alag hai. Late window khatam hone se hai. Open deliver na hone se hai.

1. Lines alag print hoti hain.
2. Report mein sirf deny count karke reason mat ganvao.
3. Quality same window mein refund ya replace choose karti hai.
4. Do hours classroom number hai.

**Edges:** Yeh kisi company ki asli refund policy nahi hai.
:::

5. Numeric field ko table mein kaise laate ho?

:::answer
**Jawab:** Pehle equivalence se classes, phir table pe ek haan-naa condition: amount valid.

1. 37 amounts table ke columns nahi hain.
2. Classes pehle, columns baad mein.
3. Interaction na ho to fields alag rakho.
4. Chhoti table better hai.

**Edges:** Combination hi table ka kaam hai.
:::

6. Collapse sentence kyun likhte ho?

:::answer
**Jawab:** Taaki reader jaane aapne column jaan boojh kar cover kiya, bhoola nahi. Guard pehle deny karta hai.

1. Sentence decision record hai.
2. Use risk ya scope mein rakh sakte ho.
3. Chup chap column mat hatao.
4. Case us sentence se juda rahe.

**Edges:** Bina sentence ke log sochte hain aap bhool gaye.
:::

## Assignment

Teen conditions wali ek lesson table banao, login ya refund copy nahi. Poori grid ka sketch likho, phir impossible ya deferred mark karo aur reason likho. Reachable columns ke liye ek Java class likho jo actions fixed order mein print kare. Public class ka naam file se match kare. Expected output khud likho. Scanner aur network mat use karna. Is page ke LoginRule ko edit mat karna.

## Q&A

:::qa
Decision table equivalence se kaise alag hai?
---
Equivalence ek field ke inputs ko same treatment ke groups mein baantti hai. Decision table kai conditions ke combination se ek action choose karti hai.

Amount valid hai ya nahi, yeh class ka kaam hai. User, password, aur active milkar allow karte hain ya nahi, yeh table ka kaam hai. Dono ek form pe mil sakte hain. Pehle classes, phir columns.
:::

:::qa
Aath combinations mein se aap kitne chalate ho?
---
Reachable wale. Impossible ko reason ke saath mark karke chhodte ho. Deferred ko agle round mein rakhte ho. Program char login lines print karta hai kyunki wahi lesson ke reachable columns hain.

Full grid phir bhi sketch hoti hai. Bina sketch ke column bhool jaata hai. Count company ka nahi, is table ka hai.
:::

:::qa
Blocked aur deny ko alag kyun rakhte ho?
---
Cause alag hai. Blocked mein credentials sahi hain aur account band hai. Deny mein credentials fail hain. User ko lesson mein alag message milna chahiye.

Product same text dikhaye to expected product ke text se likho, lekin actions tab tak alag rakho jab tak requirement merge na kahe. Program alag shabd print karta hai taaki farq dikhe.
:::

:::qa
Refund mein quality late order pe test kyun nahi hoti?
---
Kyunki guard pehle deny kar deta hai jab window khatam ho. Quality tak pahunchta hi nahi. Yeh bhool nahi hai. Collapse sentence is decision ko likhti hai.

Bina sentence ke reviewer sochega column missing hai. Sentence ke saath woh jaanta hai aapne rule padha. Do hours classroom number hai, asli policy nahi.
:::

:::qa
Program product ka proof kyun nahi hai?
---
Program lesson rule print karta hai. Product alag screen text dikha sakta hai. Aap map likhte ho: refund ka matlab screen pe Refund started.

Screen alag ho to ya case fail hai ya map galat hai. Map ko requirement badalne pe update karo, green chhupane ke liye nahi. Table action ka naam stable rakhti hai.
:::

:::qa
Column se test case kaise banta hai?
---
Preconditions mein true flags, steps mein submit, expected mein action. Column ka naam case ka title ban sakta hai. Char columns char cases hain.

Unhe ek exploratory session mein mat milao. Build id likho. Real passenger id mat daalo. Lesson accounts fake hain. Same action ho to bhi alag cause alag case rehta hai.
:::


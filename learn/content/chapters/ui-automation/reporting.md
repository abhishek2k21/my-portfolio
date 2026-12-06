---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "Pass pe naam, fail pe screenshot ka lesson file. Report library nahi chalti. Naam disk pe file nahi banata."
tags: [report, screenshot, fail]
---

## Introduction

Report woh line hai jo baad mein koi padh sake bina aapke. Pass pe test ka naam aur shabd pass. Fail pe naam, shabd fail, aur screenshot ka file naam. ReportLine cart pass aur pay fail shot lesson-cart.png print karta hai. ShotName cart-pass.png aur pay-fail.png banata hai. Yeh LinkedIn ka private dashboard nahi hai. Yeh classroom run hai. Koi HTML report nahi banti, koi png bytes nahi likhi jaati. Concept-model hai kyunki Allure ya Extent jaisi library yahan nahi hai. Naam hi report ka skeleton hai.

Fresher sirf green bar dikhata hai. Green bar yeh nahi kehta kaun sa case tha aur fail pe kya dikha. Line mein naam hona chahiye. Fail pe file ka naam hona chahiye taaki baad mein insaan dhund sake. LinkedIn jaisi feed pe screenshot useful hota hai kyunki UI badalti hai. Aap unki feed claim nahi karte. Aap lesson-cart.png rakhte ho. File exist karti hai ya nahi, is chapter ka sawal nahi. Sawal yeh hai ki naam predictable ho. cart-pass.png padh kar pata chale kaun sa test aur kya result.

## 1. Ek line

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Ek line
subtitle: Jaise LinkedIn pass ya fail dikhaye
nodes: Pass | Fail | Name | Shot
captions: cart | pay | word | png
pill: ok | focus
step: 1. Pass | cart pass chhota hai. | focus: 0
step: 2. Fail | pay fail shot ke saath hai. | focus: 1
step: 3. Name | Test ka naam pehle aata hai. | focus: 2
step: 4. Shot | Sirf fail pe file ka naam. | focus: 3
:::

### 1.1 Do results

:::steps
title: Do results
subtitle: Jaise LinkedIn aur Do results
nodes: Pass | Fail | Name | Shot
captions: cart | pay | word | png
pill: ok | focus
step: 1. Pass | cart pass chhota hai. | focus: 0
step: 2. Fail | pay fail shot ke saath hai. | focus: 1
step: 3. Name | Test ka naam pehle aata hai. | focus: 2
step: 4. Shot | Sirf fail pe file ka naam. | focus: 3
:::

ReportLine boolean leta hai. true pe naam aur pass. false pe naam, fail, aur lesson-cart.png. Dono tests ek hi png naam use karte hain is sample mein, taaki aap dekho ki fail ka attachment fixed string hai. Asli run mein naam test se banna chahiye, ShotName wahi karta hai. LinkedIn jaisi page pe har fail ka alag shot hona chahiye warna aap galat screen dekhoge. Classroom mein pehle fixed naam seekho, phir dynamic naam. Green bar yahan nahi hai. Text hai. Text copy ho sakta hai. Bar nahi.

Pass pe screenshot optional hai. Har pass pe png banana suite ko bhari karta hai aur log dekhte nahi. Fail pe naam zaroori hai. LinkedIn jaisi review meeting fail ki line padhti hai. Aap meeting claim nahi karte. Aap line likhte ho. Agar pass pe bhi shot rakhna ho to alag flag rakho, default nahi. Program default mein pass pe shot nahi lagata. Yeh choice disk bachati hai jab aap baad mein sachchi file banoge. Abhi disk pe kuch nahi banta. Choice pehle seekho.

Pass pe sirf naam. Fail pe screenshot ka lesson file name. Report library nahi chalti.

```java ReportLine.java run
public class ReportLine {
    static String line(String name, boolean pass) {
        if (pass) {
            return name + " pass";
        }
        return name + " fail shot lesson-cart.png";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(line("cart", true));
        System.out.println(line("pay", false));
    }
}
```

**Expected output**

```output
cart pass
pay fail shot lesson-cart.png
```

### 1.2 Naam ka formula

:::steps
title: Naam ka formula
subtitle: Jaise LinkedIn aur Naam ka formula
nodes: Test | Status | Dot | Read
captions: cart | pass | png | clear
pill: ok | focus
step: 1. Test | Pehle test ka naam. | focus: 0
step: 2. Status | Phir pass ya fail. | focus: 1
step: 3. Dot | Phir .png. | focus: 2
step: 4. Read | Naam padh kar result pata chale. | focus: 3
:::

ShotName test aur status ko jod kar file naam banata hai. cart aur pass se cart-pass.png. pay aur fail se pay-fail.png. Dash beech mein hai taaki naam kate. Space nahi, kyunki space baad mein command todta hai. LinkedIn jaisi report mein space wale naam mushkil hote hain. Aap classroom mein dash rakhte ho. Program file nahi kholta. Woh string return karta hai. Aap us string ko ReportLine ke shot se match kar sakte ho jab aap khud jodna chahein. Sample mein ReportLine fixed lesson-cart.png use karta hai. Dono programs alag sawal hain: kab shot lagana hai, aur naam kaisa hona chahiye.

Naam mein secret mat daalo. User id, token, ya real profile url file naam mein nahi. LinkedIn profile ka real slug yahan nahi aayega. cart aur pay kaafi hain. Agar aap engine jodna chahein to webkit-pay-fail.png, pichhle chapter jaisa. Use ShotName mein mat ghusaao. Nayi class. Purana output locked hai. Status sirf pass ya fail rakho. Flaky teesra status ho sakta hai baad mein, abhi nahi. Do shabd se report simple rehti hai. Teesra shabd tab jab aap do runs ka evidence likh chuke ho.

Screenshot ka naam test aur status se banta hai. File disk pe nahi likhi jaati.

```java ShotName.java run
public class ShotName {
    static String file(String test, String status) {
        return test + "-" + status + ".png";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(file("cart", "pass"));
        System.out.println(file("pay", "fail"));
    }
}
```

**Expected output**

```output
cart-pass.png
pay-fail.png
```

## 2. Line ka matlab

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Line ka matlab
subtitle: Jaise LinkedIn kaun padhega dikhaye
nodes: You | Dev | Next | Exit
captions: today | fix | day | page
pill: ok | focus
step: 1. You | Aaj aap line likhte ho. | focus: 0
step: 2. Dev | Developer fail ki line padhta hai. | focus: 1
step: 3. Next | Kal aap khud bhool jaoge. | focus: 2
step: 4. Exit | Exit report in lines ka count hai. | focus: 3
:::

### 2.1 Reader

:::steps
title: Reader
subtitle: Jaise LinkedIn aur Reader
nodes: You | Dev | Next | Exit
captions: today | fix | day | page
pill: ok | focus
step: 1. You | Aaj aap line likhte ho. | focus: 0
step: 2. Dev | Developer fail ki line padhta hai. | focus: 1
step: 3. Next | Kal aap khud bhool jaoge. | focus: 2
step: 4. Exit | Exit report in lines ka count hai. | focus: 3
:::

Report future ke liye hai. Aaj aap jaante ho pay kyun fail hua. Kal nahi. Line mein naam, result, aur shot ka naam hona chahiye. Developer usse bina call ke shuru kar sake. LinkedIn jaisi team async kaam karti hogi. Aap unka chat claim nahi karte. Aap line ko poora rakhte ho. Exit chapter wala count in lines se aata hai: kitne pass, kitne fail. Program do lines deta hai, ek pass ek fail. Aap unhe gin sakte ho. Ek pass, ek fail. Woh hi closure ki seed hai.

Build id line ke saath honi chahiye jab aap sachchi report likho. Sample mein build chhupa hai taaki output chhota rahe. Notebook mein lesson-42 jod do. LinkedIn ka real build number nahi. Bina build ke shot kal ke page se match nahi karega. UI badal chuki hogi. Aap galat screen se bug file karoge. Build id us galti ko rokta hai. Program ko badalne ki zaroorat nahi. Aap line ko apne note mein extend karte ho: pay fail shot pay-fail.png build lesson-42.

### 2.2 Kya nahi

:::steps
title: Kya nahi
subtitle: Jaise LinkedIn aur Kya nahi
nodes: Bar | Secret | Novel | Bytes
captions: color | token | story | png
pill: ok | focus
step: 1. Bar | Sirf green bar kaafi nahi. | focus: 0
step: 2. Secret | Token line mein nahi. | focus: 1
step: 3. Novel | Lambi kahani line nahi hai. | focus: 2
step: 4. Bytes | Png bytes disk pe nahi. | focus: 3
:::

Report mein novel mat likho. Char shabd kaafi hain: naam, result, shot, build. LinkedIn jaisa post lamba ho sakta hai. Aapka test report post nahi hai. Woh index hai. Index se aadmi file kholta hai. Index khud file nahi hota. Isliye program string deta hai, bytes nahi. Agar aap base64 image program mein daaloge to output check toot jayega aur secret bhi aa sakta hai. Mat daalo. Naam rakho. Baad mein tool naam se file banayega. Abhi naam seekho.

Token, cookie, ya session id report mein nahi. Fail ki line share hoti hai. LinkedIn jaisi company ki session id yahan paste karna khatarnak hai. Classroom mein aisi id hai hi nahi. Agar aap debug ke dauran dekh lo to line mein mat likho. Shot ke naam mein bhi nahi. Yahi framework chapter ka secret rule hai, report pe lagta hai. Program ke inputs cart aur pay hain. Woh safe hain. Unhe password se replace mat karna assignment mein bhi.

## 3. Count

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Count
subtitle: Jaise LinkedIn kitne pass kitne fail dikhaye
nodes: Pass | Fail | Skip | Say
captions: one | one | zero | exit
pill: ok | focus
step: 1. Pass | Sample mein ek pass hai. | focus: 0
step: 2. Fail | Sample mein ek fail hai. | focus: 1
step: 3. Skip | Skip alag shabd hai. | focus: 2
step: 4. Say | Exit mein teen counts ho sakte hain. | focus: 3
:::

### 3.1 Do numbers

:::steps
title: Do numbers
subtitle: Jaise LinkedIn aur Do numbers
nodes: Pass | Fail | Skip | Say
captions: one | one | zero | exit
pill: ok | focus
step: 1. Pass | Sample mein ek pass hai. | focus: 0
step: 2. Fail | Sample mein ek fail hai. | focus: 1
step: 3. Skip | Skip alag shabd hai. | focus: 2
step: 4. Say | Exit mein teen counts ho sakte hain. | focus: 3
:::

Sample ka count 1 pass aur 1 fail hai. Skip zero hai kyunki program skip nahi janta. Skip tab hota hai jab case chala hi nahi, blocked jaisa. Use fail mat banao. LinkedIn jaisi suite mein skip chhup jata hai agar aap sirf pass fail dikhao. Notebook mein teesra number rakho. Exit report: pass 1, fail 1, skip 0, build lesson-42. Yeh classroom count hai, kisi company ka dashboard nahi. Program ki do lines se aap yeh count haath se nikal sakte ho. Automation baad mein count karegi. Abhi aankh se ginna seekho.

Fail ko ignore karke pass percent 100 mat likho. Ek fail hai to 100 jhooth hai. LinkedIn jaisa green badge agar fail chhupa kar bane to woh report kharab hai. Aap percent tab likho jab pass, fail, aur skip teeno hon. Sample mein 1 aur 1 hai, percent 50 hoga agar skip 0 ho. Use headline mat banao. Headline count hai. Percent baad mein. Log percent se scope bhool jaate hain. Do cases ka 50 aur do hazar ka 50 alag baat hai. Count pehle.

### 3.2 Fail ka agla kadam

:::steps
title: Fail ka agla kadam
subtitle: Jaise LinkedIn aur Fail ka agla kadam
nodes: Line | Shot | Bug | Retest
captions: read | name | id | new
pill: ok | focus
step: 1. Line | Line se test ka naam lo. | focus: 0
step: 2. Shot | Shot ka naam note karo. | focus: 1
step: 3. Bug | Bug id jod do jab likho. | focus: 2
step: 4. Retest | Retest nayi build pe hoga. | focus: 3
:::

Fail line se bug ka title aata hai: pay failed, shot pay-fail.png. Steps alag se case mein hain. Report steps ki copy nahi hai. Woh pointer hai. LinkedIn jaisi app pe pay ek lesson action hai, real billing nahi. Aap amount nahi lagate. Aap pointer lagate ho. Bug lifecycle wapas yahan aata hai. Fixed ke baad retest. Report nayi line banegi, pass ya phir fail. Purani line delete mat karo. History dikhni chahiye. Program har run nayi lines deta hai. Aap purani lines notebook mein rakhte ho.

Agar shot ka naam hai aur file nahi hai to report adhoori hai jab aap real tool chalate ho. Is chapter mein file hai hi nahi, isliye naam kaafi hai aur aap use note mein likh dete ho: file not created, concept model. Jhooth mein mat likho ki png attached hai. LinkedIn ke reviewer ko sach chahiye. Classroom mein bhi. Jab baad mein tool file banaye, tab note hata dena. Tab tak naam aur note dono rakho. Yeh honesty reporting ka hissa hai.

## 4. Data rows ke saath

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Data rows ke saath
subtitle: Jaise LinkedIn har row ki line dikhaye
nodes: Row | Line | Fail | Count
captions: one | one | dish | three
pill: ok | focus
step: 1. Row | Har data row ki apni line. | focus: 0
step: 2. Line | Naam mein row ka id ho. | focus: 1
step: 3. Fail | Khali dish fail hai. | focus: 2
step: 4. Count | Teen lines ka count alag hai. | focus: 3
:::

### 4.1 Teen cases

:::steps
title: Teen cases
subtitle: Jaise LinkedIn aur Teen cases
nodes: Row | Line | Fail | Count
captions: one | one | dish | three
pill: ok | focus
step: 1. Row | Har data row ki apni line. | focus: 0
step: 2. Line | Naam mein row ka id ho. | focus: 1
step: 3. Fail | Khali dish fail hai. | focus: 2
step: 4. Count | Teen lines ka count alag hai. | focus: 3
:::

Agle chapter mein teen cities hain. Har city ki report line alag honi chahiye: case 1 pass, case 2 fail, case 3 pass. Ek hi line teen rows ko chhupa deti hai. LinkedIn jaisi list pe aap ek failure ko alag dekhna chahte ho. Classroom mein bhi. ShotName har row ka naam bana sakta hai agar aap test naam mein case number jod do. Use abhi mat badlo. Agle program CityRows teen pass print karega. RowFail beech mein fail karega. Report un lines ko count karegi. Yahi jod hai.

Agar aap teen rows ka ek hi shot rakho to aap galat city dekhoge. Naam mein city ya case number hona chahiye. lesson-cart.png sample ke liye theek hai kyunki ek fail hai. Teen fails pe woh toot jayega. LinkedIn feed ki tarah, galat item galat context. Aap nayi class mein pune-fail.png jaisa naam bana sakte ho. Purani class mat chhedna. Output locked hai. Yahi discipline poore UI track mein raha hai.

### 4.2 Track close

:::steps
title: Track close
subtitle: Jaise LinkedIn aur Track close
nodes: String | Wait | Page | Line
captions: locator | state | method | report
pill: ok | focus
step: 1. String | Locator ek string thi. | focus: 0
step: 2. Wait | Wait ek state thi. | focus: 1
step: 3. Page | Page ne action chhupaya. | focus: 2
step: 4. Line | Report ne result bola. | focus: 3
:::

UI track ka close: aapne locator choose kiya, wait ka faisla liya, page object mein chhupaya, Selenium aur Playwright ko model kiya, folders banaye, flaky ke teen causes bole, teen browsers ke naam rakhe, aur ab report ki line likhi. Kisi ne browser launch nahi kiya. LinkedIn ka dashboard nahi khula. Aapke paas strings hain jo baad mein driver ko milengi. Yeh kaafi hai fresher ke interview ke liye agar aap sach bolo: model, not the jar. Agle tracks API aur frameworks hain. Wahan bhi jars missing honge jahan library chahiye.

Aakhri practice: ek fail line likho jisme naam, result, shot, aur build ho. Shot ShotName ke formula se aaye. Secret na ho. Phir count likho. LinkedIn ka real post mat banao. Classroom cart aur pay kaafi hain. Jab yeh line doosra banda padh le, reporting ho gayi. Data-driven chapter teeno rows pe yahi line lagayega. Wahi aapka agla das minute hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The report line has a name and a result. | Report line mein naam aur result hota hai.
line: A fail includes a screenshot name. | Fail mein screenshot ka naam hota hai.
line: I do not write image bytes in the program. | Program mein image bytes nahi likhta.
line: Skip is not a fail. | Skip fail nahi hai.
line: I keep the old line when I retest. | Retest pe purani line rehti hai.
line: The file was not created. The name still matters. | File nahi bani. Naam phir bhi maayne rakhta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ek line.** ReportLine boolean leta hai. true pe naam aur pass. false pe naam, fail, aur lesson-cart.png. Dono tests ek hi png naam use karte hain is sample mein, taaki aap dekho ki fail ka attachment fixed string hai. Asli run mein naam test se banna chahiye, ShotName wahi karta hai. LinkedIn jaisi page pe har fail ka alag shot hona chahiye warna aap galat screen dekhoge. Classroom mein pehle fixed naam seekho, phir dynamic naam. Green bar yahan nahi hai. Text hai. Text copy ho sakta hai. Bar nahi.
- **2. Line ka matlab.** Report future ke liye hai. Aaj aap jaante ho pay kyun fail hua. Kal nahi. Line mein naam, result, aur shot ka naam hona chahiye. Developer usse bina call ke shuru kar sake. LinkedIn jaisi team async kaam karti hogi. Aap unka chat claim nahi karte. Aap line ko poora rakhte ho. Exit chapter wala count in lines se aata hai: kitne pass, kitne fail. Program do lines deta hai, ek pass ek fail. Aap unhe gin sakte ho. Ek pass, ek fail. Woh hi closure ki seed hai.
- **3. Count.** Sample ka count 1 pass aur 1 fail hai. Skip zero hai kyunki program skip nahi janta. Skip tab hota hai jab case chala hi nahi, blocked jaisa. Use fail mat banao. LinkedIn jaisi suite mein skip chhup jata hai agar aap sirf pass fail dikhao. Notebook mein teesra number rakho. Exit report: pass 1, fail 1, skip 0, build lesson-42. Yeh classroom count hai, kisi company ka dashboard nahi. Program ki do lines se aap yeh count haath se nikal sakte ho. Automation baad mein count karegi. Abhi aankh se ginna seekho.
- **4. Data rows ke saath.** Agle chapter mein teen cities hain. Har city ki report line alag honi chahiye: case 1 pass, case 2 fail, case 3 pass. Ek hi line teen rows ko chhupa deti hai. LinkedIn jaisi list pe aap ek failure ko alag dekhna chahte ho. Classroom mein bhi. ShotName har row ka naam bana sakta hai agar aap test naam mein case number jod do. Use abhi mat badlo. Agle program CityRows teen pass print karega. RowFail beech mein fail karega. Report un lines ko count karegi. Yahi jod hai.

## Practice Questions

1. ReportLine pass aur fail pe kya print karta hai?

:::answer
**Jawab:** cart pass. pay fail shot lesson-cart.png.

1. Pass pe shot default nahi hai.
2. Green bar yahan nahi hai.
3. File disk pe nahi banti.
4. LinkedIn dashboard claim nahi hai.

**Edges:** Fixed png naam sample ke liye hai.
:::

2. ShotName naam kaise banata hai?

:::answer
**Jawab:** test-status.png. cart-pass.png aur pay-fail.png. Space nahi.

1. Dash command ke liye safe hai.
2. Secret naam mein nahi.
3. Status pass ya fail.
4. Engine wali class alag hai.

**Edges:** Flaky teesra status abhi nahi.
:::

3. Count mein skip kyun alag hai?

:::answer
**Jawab:** Skip chala hi nahi. Use fail mat banao. Sample mein skip 0 hai.

1. 1 pass aur 1 fail sample hai.
2. 100 percent fail ko chhupa kar jhooth hai.
3. Percent headline nahi hai.
4. Build lesson-42 notebook mein jodo.

**Edges:** Do cases ka 50 do hazar ka 50 nahi hai.
:::

4. Fail line se bug kaise banta hai?

:::answer
**Jawab:** Title line se aata hai. Steps case mein rehte hain. Report pointer hai.

1. Purani line delete mat karo.
2. Retest nayi line banati hai.
3. Real billing nahi hai.
4. Amount mat lagao.

**Edges:** History dikhni chahiye.
:::

5. File na ho to note mein kya likhte ho?

:::answer
**Jawab:** file not created, concept model. Jhooth mein attached mat likho.

1. Naam phir bhi rakho.
2. Tool baad mein file banayega.
3. Reviewer ko sach chahiye.
4. Base64 image mat daalo.

**Edges:** Secret line mein nahi aata.
:::

6. Teen rows ke liye ek shot kyun nahi?

:::answer
**Jawab:** Galat city dikhegi. Naam mein case ya city hona chahiye.

1. lesson-cart.png ek fail ke liye theek hai.
2. Nayi class mein pune-fail.png.
3. Purana output locked hai.
4. CityRows agle chapter mein hai.

**Edges:** Ek line teen rows ko chhupati hai.
:::

## Assignment

Ek fail line likho: naam, result, ShotName wala file, build lesson-42. Secret mat daalo. Count pass fail skip likho. Phir nayi Java class likho jo pune-fail.png aur pune-pass.png print kare. Concept-model, no bytes on disk. ShotName.java mat badalna. LinkedIn post mat banao.

## Q&A

:::qa
Test report mein kam se kam kya hota hai?
---
Naam aur result. Fail pe shot ka naam. Build notebook mein. Green bar akela kaafi nahi.

Yeh LinkedIn dashboard nahi hai. Program do lines deta hai. File create nahi hoti. Concept-model hai.
:::

:::qa
Pass pe screenshot kyun default nahi hai?
---
Suite bhari ho jati hai aur log dekhte nahi. Fail pe naam zaroori hai kyunki wahi debug ka start hai.

Alag flag rakh sakte ho. Program default mein pass pe shot nahi lagata. Disk baad mein bachegi.
:::

:::qa
File naam mein space kyun nahi?
---
Space baad ki command todta hai. Dash saaf kaat-ta hai. cart-pass.png padh kar result pata chalta hai.

Secret, token, ya profile slug naam mein nahi. cart aur pay safe hain.
:::

:::qa
Pass percent 100 kab jhooth hai?
---
Jab ek fail ko ignore kiya gaya ho. Sample mein 1 pass aur 1 fail hai. Headline count hai, percent nahi.

Skip ko fail mat banao. Skip chala nahi. Teeno numbers ke bina percent mat likho.
:::

:::qa
Report steps ki copy kyun nahi hai?
---
Woh pointer hai. Steps case mein rehte hain. Line bug ka title ban sakti hai. History delete nahi hoti.

Retest nayi line banati hai. Purani line rehti hai. Amount yahan nahi lagta.
:::

:::qa
Concept model mein png attached kyun nahi likhte?
---
Kyunki file bani hi nahi. Note: file not created. Naam phir bhi useful hai. Jhooth reviewer ko galat screen dikhata hai.

Jab tool file banaye, note hata dena. Tab tak dono rakho.
:::


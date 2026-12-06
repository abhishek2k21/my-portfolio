---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "Open, find, wait, click. Yeh Selenium ka flow hai, driver ke bina. Locator hidden pe waiting, visible pe clicked."
tags: [selenium, flow, click]
---

## Introduction

Selenium flow char steps hai: page kholo, locator se element dhundo, visible ka wait karo, phir click. Real Selenium mein yeh WebDriver karta hai. Is machine pe woh jar nahi hai, isliye program concept-model hai. SeleniumFlow hidden pe waiting css #cart print karta hai aur visible pe clicked css #cart. SeleniumResult wahi char steps ko number karke result clicked print karta hai. Lesson cart ek classroom button hai. Yeh Flipkart ka private storefront nahi hai. Koi browser nahi khulta. Output har run pe same hai.

Page object is flow ko ek method mein band karta hai. Test addToCart kehta hai. Method ke andar yeh char steps hote hain. Bina page object ke aap har test mein open find wait click copy karte ho. Flipkart jaisi catalogue pe add to cart kai cards pe hota hai. Aap unke real button claim nahi karte. Aap css #cart rakte ho kyunki id stable hai. Agar locator /html se shuru ho to SeleniumFlow bad locator nahi, waiting ya clicked dega sirf css prefix pe. Prefix galat ho to bad locator. Yeh guard absolute xpath ko is flow se bahar rakhta hai.

## 1. Char steps

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Char steps
subtitle: Jaise Flipkart cart button ka flow dikhaye
nodes: Open | Find | Wait | Click
captions: page | css | state | done
pill: ok | focus
step: 1. Open | Pehle page khulta hai. | focus: 0
step: 2. Find | Phir css #cart dhundha jata hai. | focus: 1
step: 3. Wait | Hidden pe waiting print hota hai. | focus: 2
step: 4. Click | Visible pe clicked print hota hai. | focus: 3
:::

### 1.1 Order

:::steps
title: Order
subtitle: Jaise Flipkart aur Order
nodes: Open | Find | Wait | Click
captions: page | css | state | done
pill: ok | focus
step: 1. Open | Pehle page khulta hai. | focus: 0
step: 2. Find | Phir css #cart dhundha jata hai. | focus: 1
step: 3. Wait | Hidden pe waiting print hota hai. | focus: 2
step: 4. Click | Visible pe clicked print hota hai. | focus: 3
:::

SeleniumFlow do calls karta hai, dono css #cart pe. Pehli hidden hai, isliye waiting. Doosri visible hai, isliye clicked. Click hidden pe nahi hota. Yahi wait chapter ka niyam is flow mein ghus gaya hai. Locator chapter ka css prefix bhi yahin hai. Teen chapters ek line mein jud gaye. Flipkart jaisi listing pe button late paint ho sakta hai. Aap unka paint time nahi maapte. Aap state dete ho. Concept-model comment batata hai ki driver nahi chala. Print wahi hai jo driver baad mein karega, fixed order mein.

Agar locator css se shuru na ho to bad locator aata hai. Absolute xpath is guard pe ruk jayega. Aap use flow mein mat bhejo. Pehle LocatorReject se keep lo. Phir yahan aao. Yeh order debug ko sasta rakhta hai. Fail pe aap jaante ho string galat thi, state nahi. Flipkart jaisa DOM lamba hota hai. Classroom mein ek id kaafi hai. Program network nahi kholta. Woh sirf string aur state jodta hai. Isi liye output deterministic hai.

Selenium ka flow model hai: locator, phir state. Browser nahi khulta. Hidden pe waiting, visible pe clicked.

```java SeleniumFlow.java run
public class SeleniumFlow {
    static String run(String locator, String state) {
        if (!locator.startsWith("css ")) {
            return "bad locator";
        }
        if (state.equals("visible")) {
            return "clicked " + locator;
        }
        return "waiting " + locator;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(run("css #cart", "hidden"));
        System.out.println(run("css #cart", "visible"));
    }
}
```

**Expected output**

```output
waiting css #cart
clicked css #cart
```

### 1.2 Numbered result

:::steps
title: Numbered result
subtitle: Jaise Flipkart aur Numbered result
nodes: One | Two | Three | Done
captions: open | find | wait | click
pill: ok | focus
step: 1. One | Step 1 open hai. | focus: 0
step: 2. Two | Step 2 find css #cart hai. | focus: 1
step: 3. Three | Step 3 wait visible hai. | focus: 2
step: 4. Done | Step 4 click aur result clicked. | focus: 3
:::

SeleniumResult char steps ek array mein rakhta hai aur unhe 1 se 4 print karta hai, phir result clicked. Array ka order hi flow ka order hai. Aap isse whiteboard pe likh sakte ho. Koi loop race nahi karta. Index badlega to output badlega, isliye array ko mat hilana. Flipkart jaisi cart journey mein aur steps ho sakte hain, jaise quantity. Unhe is array mein mat ghusaao. Quantity alag case hai. Yeh flow sirf button tak hai. Ek behaviour, char steps. StepCount wala heuristic yahin pass hota hai, kyunki char focused hai.

Result clicked tabhi sach hai jab step 3 visible tha. Agar aap step 3 skip karke clicked likho to model jhootha ho jayega. Isliye dono programs hain. SeleniumFlow state dikhata hai. SeleniumResult order dikhata hai. Dono ko alag mat padho. Interview mein pehle order bolo, phir bolo hidden waiting deta hai aur visible clicked. Flipkart ka naam sirf itna hai ki cart button ek aam action hai. Private session ka log yahan nahi hai. Print hi log hai.

Char steps fixed order mein print hote hain aur aakhir mein result clicked. Koi driver nahi hai.

```java SeleniumResult.java run
public class SeleniumResult {
    public static void main(String[] args) {
        // concept-model
        String[] steps = {"open", "find css #cart", "wait visible", "click"};
        for (int i = 0; i < steps.length; i++) {
            System.out.println((i + 1) + " " + steps[i]);
        }
        System.out.println("result clicked");
    }
}
```

**Expected output**

```output
1 open
2 find css #cart
3 wait visible
4 click
result clicked
```

## 2. Test mein kya dikhe

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Test mein kya dikhe
subtitle: Jaise Flipkart addToCart ek line dikhaye
nodes: Test | Page | State | Word
captions: thin | method | if | clicked
pill: ok | focus
step: 1. Test | Test addToCart kehta hai. | focus: 0
step: 2. Page | Page method char steps rakhta hai. | focus: 1
step: 3. State | State if ke andar hai. | focus: 2
step: 4. Word | Wapas clicked ya waiting aata hai. | focus: 3
:::

### 2.1 Ek call

:::steps
title: Ek call
subtitle: Jaise Flipkart aur Ek call
nodes: Test | Page | State | Word
captions: thin | method | if | clicked
pill: ok | focus
step: 1. Test | Test addToCart kehta hai. | focus: 0
step: 2. Page | Page method char steps rakhta hai. | focus: 1
step: 3. State | State if ke andar hai. | focus: 2
step: 4. Word | Wapas clicked ya waiting aata hai. | focus: 3
:::

Test ko char steps dikhane ki zaroorat nahi. Ek call kaafi hai. Page object chapter ne yahi kaha tha. Selenium flow us call ka andar hai. Agar test mein find css #cart likha hai to aap page object bhool gaye. Use wapas method mein le jao. Flipkart jaisi site pe kai tests ek hi button use karte hain. Ek method un sab ko bachata hai. Concept-model mein method SeleniumFlow.run hai. Naam baad mein addToCart ho sakta hai. Abhi run theek hai kyunki aap flow dekh rahe ho, screen ka naam nahi.

Return word test ke expected se milna chahiye. clicked expected hai jab state visible ho. waiting expected hai jab aap jaan boojh kar hidden case chala rahe ho. Hidden case ko happy path mat kaho. Woh wait ka unit hai. Happy path result clicked hai. Dono rows alag hain. Flipkart jaisa button kabhi overlay ke neeche hota hoga. Aap overlay ka screenshot claim nahi karte. Aap state hidden likhte ho. Report mein locator, state, aur return teen lines hain. Timeout tab jab missing ho, jo is program ka teesra state nahi hai. Use wait chapter mein chhoda tha.

### 2.2 Kya import nahi karna

:::steps
title: Kya import nahi karna
subtitle: Jaise Flipkart aur Kya import nahi karna
nodes: Jar | Driver | Sleep | Model
captions: missing | no | no | if
pill: ok | focus
step: 1. Jar | Selenium jar is machine pe nahi hai. | focus: 0
step: 2. Driver | WebDriver import compile tod dega. | focus: 1
step: 3. Sleep | Thread.sleep deterministic nahi rakhta. | focus: 2
step: 4. Model | If aur print kaafi hain. | focus: 3
:::

Real Selenium seekhne ka time baad mein hai, jab aapke paas project ho. Is page pe import org.openqa.selenium mat likho. Javac class nahi dhundhega aur chapter ka sample toot jayega. Concept-model ka matlab yahi hai. Aap flow seekhte ho, binary nahi. Flipkart ke automation repo ka pom yahan nahi hai. Aap version number invent nahi karte. Jab aap apna project banao, tab official Selenium docs se version lo. Yahan version ki jagah order hai: open, find, wait, click.

Sleep is flow mein mat daalo. 2000 millisecond ka sleep kabhi pass kabhi fail karega aur output check bhi toot jayega kyunki time badalta hai. Is course ko exact output chahiye. State string exact hai. Flipkart jaisi slow image pe bhi aap condition likhte ho, sleep nahi. Agar aap assignment mein sleep lagaoge to main use reject karta hoon, kyunki rule yahi hai. Nayi class mein bhi sleep nahi. Comment concept-model hoga. Output teen ya char lines, fixed.

## 3. Failure ka naam

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Failure ka naam
subtitle: Jaise Flipkart waiting alag clicked alag dikhaye
nodes: Bad | Wait | Click | Write
captions: prefix | hidden | visible | report
pill: ok | focus
step: 1. Bad | Galat prefix bad locator hai. | focus: 0
step: 2. Wait | Hidden waiting hai. | focus: 1
step: 3. Click | Visible clicked hai. | focus: 2
step: 4. Write | Report mein teeno ka alag title hai. | focus: 3
:::

### 3.1 Teen results

:::steps
title: Teen results
subtitle: Jaise Flipkart aur Teen results
nodes: Bad | Wait | Click | Write
captions: prefix | hidden | visible | report
pill: ok | focus
step: 1. Bad | Galat prefix bad locator hai. | focus: 0
step: 2. Wait | Hidden waiting hai. | focus: 1
step: 3. Click | Visible clicked hai. | focus: 2
step: 4. Write | Report mein teeno ka alag title hai. | focus: 3
:::

Teen results teen bugs hain. bad locator ka title: cart hook is not a css id. waiting ka title: cart stayed hidden within the lesson. clicked galat waqt pe aaye to title: click happened while the lesson state was hidden. Aap inhe ek Selenium failed mein mat milao. Flipkart jaisi team ko pata hona chahiye kaun sa layer toota. Aapka classroom report wahi karta hai. Program ki line ko actual result banao. Expected line ko pehle se likho. Dono match na karen to fail sach hai. Match karen to pass sach hai.

Page object return ko in teen shabdon mein rakho taaki test switch kar sake. Naya shabd tab jodo jab naya state ho. Bekaar synonyms, jaise done aur clicked dono, suite ko todte hain. Ek shabd choose karo aur usi ko expected banao. SeleniumResult ka result clicked usi shabd parivar se hai. Flipkart ka UI alag text dikha sakta hai, jaise Added. Map likho: clicked means the lesson screen shows Added. Map ke bina aap program ke shabd ko product ka shabd samajh loge. Dono alag hain.

### 3.2 Cart alag hai quantity se

:::steps
title: Cart alag hai quantity se
subtitle: Jaise Flipkart aur Cart alag hai quantity se
nodes: Button | Qty | Price | Split
captions: click | number | sheet | cases
pill: ok | focus
step: 1. Button | Button ka flow char steps hai. | focus: 0
step: 2. Qty | Quantity ka case boundary hai. | focus: 1
step: 3. Price | Price ka case sheet se match hai. | focus: 2
step: 4. Split | Teen cases teen rules hain. | focus: 3
:::

Add to cart ke flow mein quantity mat ghusaao. Quantity 1 se 5 classroom boundary hai, pehle wale track ka kaam. Price 100 sheet se match kare, yeh functional case hai. Button ka click yeh Selenium flow hai. Teen cases. Ek script mein teen expects fail ko dhundla karte hain. Flipkart jaisi product page pe yeh teeno saath dikhte hain. Saath dikhna ek case hone ka proof nahi. Alag rules alag cases. Page object teen methods de sakta hai: setQty, readPrice, addToCart. Test unhe alag call kare.

Data-driven baad mein teen cities chalayega. Har city ka addToCart same flow hai, data alag. Aap flow ko data ke andar mat likho. Flow ek hai. Rows kai hain. Yahi agle data-driven chapter ka niyam hai. SeleniumResult ka array flow hai, data nahi. Use cities se mat bharo. Flipkart ke real SKUs yahan nahi aayenge. Lesson cart id cart hi rahega. Jab aap apni class likho, flow aur data ko do arrays mein rakho, ek mein nahi.

## 4. Interview line

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Interview line
subtitle: Jaise Flipkart char steps ek saans mein dikhaye
nodes: Steps | State | Page | Jar
captions: four | if | method | later
pill: ok | focus
step: 1. Steps | Open, find, wait, click. | focus: 0
step: 2. State | Hidden waiting, visible clicked. | focus: 1
step: 3. Page | Test sirf addToCart kehta hai. | focus: 2
step: 4. Jar | Driver is machine pe nahi hai. | focus: 3
:::

### 4.1 Bolna

:::steps
title: Bolna
subtitle: Jaise Flipkart aur Bolna
nodes: Steps | State | Page | Jar
captions: four | if | method | later
pill: ok | focus
step: 1. Steps | Open, find, wait, click. | focus: 0
step: 2. State | Hidden waiting, visible clicked. | focus: 1
step: 3. Page | Test sirf addToCart kehta hai. | focus: 2
step: 4. Jar | Driver is machine pe nahi hai. | focus: 3
:::

Ek minute ka jawab: Selenium flow open, find, wait, click hai. Main hidden pe wait karta hoon aur visible pe click. Locator css id hai, absolute xpath nahi. Yeh steps page method ke andar hain. Test addToCart kehta hai. Yahan driver nahi hai isliye concept-model print karta hai. Flipkart jaisa cart is example ka bahana hai, unka DOM nahi. Phir aap SeleniumResult ki numbered lines bolo. Itna kaafi hai. Lamba code whiteboard pe mat likho. Order likho. Order yaad rahe to code baad mein aa jayega.

Agar woh Playwright se compare karein to bolo agla chapter auto-wait dikhata hai. Idea same hai: ready hone se pehle click nahi. Syntax alag ho sakta hai. Aap tool ki ladai mein mat padna. Dono ko stable locator aur condition chahiye. Flipkart pe koi bhi tool chal sakta hai. Aapka job flow hai. Tool team choose karegi. Aap dono ko model kar sakte ho kyunki dono ka print aapke paas hai. Yeh flexibility fresher ko strong banati hai.

### 4.2 Assignment

:::steps
title: Assignment
subtitle: Jaise Flipkart aur Assignment
nodes: New | Prefix | Order | Match
captions: class | css | steps | out
pill: ok | focus
step: 1. New | Nayi class, purani file nahi. | focus: 0
step: 2. Prefix | css na ho to bad locator. | focus: 1
step: 3. Order | Steps ka order mat badlo. | focus: 2
step: 4. Match | Output run se match karo. | focus: 3
:::

Assignment: ek nayi class jo wishlist button pe same flow chalaye. css #wish hidden pe waiting, visible pe clicked. Galat prefix pe bad locator. Concept-model, no sleep, no selenium import. SeleniumFlow.java mat chhedna. Flipkart ka real wish icon mat dhundo. Classroom id wish kaafi hai. Output teen lines. Public class ka naam file jaisa. Jab yeh chal jaye, aap playwright chapter mein wahi button ko auto-wait se dekho ge. Tool badla, flow nahi.

Is chapter ke baad aapke paas ek sentence hona chahiye jo aap sote waqt bhi bol sako: open, find, wait, click, and the test only says the action. Agar sentence mein xpath aa jaye to aap wapas locator chapter padho. Agar sentence mein sleep aa jaye to wait chapter padho. Selenium un dono ka jod hai. Flipkart ka cart sirf story hai. Aapka skill order hai. Order ke bina koi bhi tool aapko tester nahi banata. Tool sirf order ko tez chalata hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The flow is open, find, wait, and click. | Flow open, find, wait, aur click hai.
line: Hidden means waiting. Visible means clicked. | Hidden waiting hai. Visible clicked hai.
line: The test only says add to cart. | Test sirf add to cart kehta hai.
line: I will not import Selenium on this page. | Is page pe Selenium import nahi karunga.
line: A wrong prefix is a bad locator. | Galat prefix bad locator hai.
line: Quantity stays in its own case. | Quantity apne case mein rehti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Char steps.** SeleniumFlow do calls karta hai, dono css #cart pe. Pehli hidden hai, isliye waiting. Doosri visible hai, isliye clicked. Click hidden pe nahi hota. Yahi wait chapter ka niyam is flow mein ghus gaya hai. Locator chapter ka css prefix bhi yahin hai. Teen chapters ek line mein jud gaye. Flipkart jaisi listing pe button late paint ho sakta hai. Aap unka paint time nahi maapte. Aap state dete ho. Concept-model comment batata hai ki driver nahi chala. Print wahi hai jo driver baad mein karega, fixed order mein.
- **2. Test mein kya dikhe.** Test ko char steps dikhane ki zaroorat nahi. Ek call kaafi hai. Page object chapter ne yahi kaha tha. Selenium flow us call ka andar hai. Agar test mein find css #cart likha hai to aap page object bhool gaye. Use wapas method mein le jao. Flipkart jaisi site pe kai tests ek hi button use karte hain. Ek method un sab ko bachata hai. Concept-model mein method SeleniumFlow.run hai. Naam baad mein addToCart ho sakta hai. Abhi run theek hai kyunki aap flow dekh rahe ho, screen ka naam nahi.
- **3. Failure ka naam.** Teen results teen bugs hain. bad locator ka title: cart hook is not a css id. waiting ka title: cart stayed hidden within the lesson. clicked galat waqt pe aaye to title: click happened while the lesson state was hidden. Aap inhe ek Selenium failed mein mat milao. Flipkart jaisi team ko pata hona chahiye kaun sa layer toota. Aapka classroom report wahi karta hai. Program ki line ko actual result banao. Expected line ko pehle se likho. Dono match na karen to fail sach hai. Match karen to pass sach hai.
- **4. Interview line.** Ek minute ka jawab: Selenium flow open, find, wait, click hai. Main hidden pe wait karta hoon aur visible pe click. Locator css id hai, absolute xpath nahi. Yeh steps page method ke andar hain. Test addToCart kehta hai. Yahan driver nahi hai isliye concept-model print karta hai. Flipkart jaisa cart is example ka bahana hai, unka DOM nahi. Phir aap SeleniumResult ki numbered lines bolo. Itna kaafi hai. Lamba code whiteboard pe mat likho. Order likho. Order yaad rahe to code baad mein aa jayega.

## Practice Questions

1. Selenium flow ke char steps kya hain?

:::answer
**Jawab:** Open, find, wait, click. Hidden pe waiting, visible pe clicked.

1. Page method in steps ko chhupata hai.
2. Test addToCart kehta hai.
3. css prefix na ho to bad locator.
4. Driver import nahi karte.

**Edges:** Yeh Flipkart ka private DOM nahi hai.
:::

2. SeleniumResult kya print karta hai?

:::answer
**Jawab:** 1 open, 2 find css #cart, 3 wait visible, 4 click, phir result clicked.

1. Array ka order flow hai.
2. Quantity is array mein nahi hai.
3. Char steps focused hain.
4. Koi race nahi hai.

**Edges:** Step 3 skip karke clicked mat likho.
:::

3. Sleep is flow mein kyun nahi hai?

:::answer
**Jawab:** Time badalta hai aur exact output toot jata hai. State string fixed hai.

1. Slow image pe bhi condition likho.
2. Assignment mein bhi sleep nahi.
3. Concept-model comment rakho.
4. Selenium import compile todta hai.

**Edges:** Version number invent mat karo.
:::

4. bad locator aur waiting alag kyun hain?

:::answer
**Jawab:** bad locator prefix ka fail hai. waiting state hidden hai. Dono ka bug title alag hai.

1. Ek Selenium failed mein mat milao.
2. Expected line pehle likho.
3. Map clicked ko screen text se jodo.
4. Added jaisa text product ka ho sakta hai.

**Edges:** Synonym done aur clicked dono mat rakho.
:::

5. Quantity ko cart click mein kyun nahi milate?

:::answer
**Jawab:** Quantity boundary hai. Price sheet match hai. Click flow hai. Teen rules teen cases.

1. Page teen methods de sakti hai.
2. Data-driven rows flow ko repeat karti hain.
3. Flow aur data do arrays hain.
4. Real SKU yahan nahi aata.

**Edges:** Saath dikhna ek case ka proof nahi.
:::

6. Playwright se farq abhi kya hai?

:::answer
**Jawab:** Agla chapter auto-wait dikhayega. Idea same hai: ready se pehle click nahi. Syntax alag ho sakta hai.

1. Tool ki ladai mein mat padna.
2. Dono ko stable locator chahiye.
3. Team tool choose karegi.
4. Aap flow model kar sakte ho.

**Edges:** Order ke bina tool tester nahi banata.
:::

## Assignment

Wishlist button ke liye nayi class likho. css #wish hidden pe waiting css #wish, visible pe clicked css #wish, aur bina css prefix ke bad locator. Steps ka order comment mein likho: open, find, wait, click. Concept-model, no sleep, no selenium import. SeleniumFlow.java mat badalna. Expected teen lines khud likho. Flipkart ka icon copy mat karna.

## Q&A

:::qa
Selenium ka flow ek line mein kya hai?
---
Open, find, wait, click. Hidden waiting deta hai, visible clicked. Test sirf action ka naam bolta hai, jaise addToCart.

Driver is machine pe nahi hai isliye concept-model hai. css prefix ke bina bad locator aata hai. Flipkart ka DOM claim nahi hai.
:::

:::qa
Page object is flow se kaise judta hai?
---
Char steps method ke andar hote hain. Test unhe copy nahi karta. Agar test mein css #cart dikhe to rule toota hai.

Return word clicked ya waiting hota hai. Naye synonyms mat jodo. Screen ka text alag ho to map likho.
:::

:::qa
Sleep exact output ko kaise todta hai?
---
Time har run pe same nahi hota. Course ko wahi lines chahiye. State string wahi rehti hai.

Assignment mein bhi sleep mana hai. Selenium import bhi mana hai kyunki class path pe nahi hai. Order likho, version invent mat karo.
:::

:::qa
Teen results ko ek bug kyun nahi banate?
---
bad locator, waiting, aur galat waqt ka click alag layers hain. Ek title developer ko galat jagah bhejta hai.

Program ki line actual hai. Expected pehle likha hota hai. Match pass hai. Mismatch fail hai.
:::

:::qa
Quantity alag case kyun hai?
---
Woh boundary rule hai. Click flow hai. Price sheet rule hai. Ek script mein teen expects fail ko chhupa dete hain.

Page teen methods de sakti hai. Data rows flow ko repeat karti hain, flow ko data mein nahi likhti.
:::

:::qa
Playwright aane se yeh flow waste ho jata hai?
---
Nahi. Dono ko ready se pehle click nahi karna. Auto-wait agla chapter hai. Syntax badalta hai, order nahi.

Team tool choose karegi. Aap dono ko model kar sakte ho. Order ke bina tool aapko tester nahi banata.
:::


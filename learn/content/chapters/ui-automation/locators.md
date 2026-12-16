---
title: "Locators"
slug: locators
section: ui-automation
description: "Locator woh string hai jo ek element dhoondhti hai. Pehle stable id, phir data-test, phir chhota CSS, phir text."
tags: ["locator", "css", "xpath"]
code: java
template: concept
---

## Why it matters

Bina locator ke script login button tak pahunchti hi nahi. Browser tool se copy kiya hua absolute path agle din toot jaata hai, kyunki beech mein ek div aa jaaye to har index khisak jaata hai. Interviewer order poochta hai: stable id, phir data-test, phir chhota CSS, phir text. Asli job mein login button ka id team khud rakhti hai, aur check wahi chhoti string use karti hai. Is chapter mein koi browser start nahi hota, aur program sirf woh string chunta hai aur print karta hai.

## Definition

Locator woh string hai jo page par ek element ko dhoondhti hai. English mein isi string ko locator kehte hain. Yeh click nahi hai aur yeh button ka visible text bhi nahi hai. Yeh sirf woh pata hai jisse find ek element tak jaati hai.

Chhota example login button hai. Jab id maujood ho to string `css #login-button` hoti hai. Jab woh id missing ho to agla string `css [data-test=login]` hota hai. Dono mein se ek string usi ek button ko chunti hai. Doosra element is string se match nahi hona chahiye.

## How it works

### Ek string sirf ek element ke liye

Find string ko page par lagati hai. Jo element milta hai, agla kaam usi par hota hai. Agar string do buttons se mil jaaye to click ko chunna padta hai, aur woh galat button daba sakta hai. Isliye string itni tight honi chahiye ki ek hi element bache. HTML ka rule hai ki ek page par ek id ek hi baar aaye. `login-button` doosre button par copy nahi hota. Is chapter mein koi browser start nahi hota. Yahan koi command output nahi hai, kyunki Chrome khulta hi nahi. Program fixed string print karta hai, aur wahi output har run par same rehta hai.

Locator ko user ke kaam se jodo, page ke accident se nahi. Login karna kaam hai. Upar wala teesra div accident hai. Accident kal badal jaata hai. Kaam wahi rehta hai. Jo string accident par tiki ho, woh agle layout par galat element pakad leti hai. Jo string kaam par tiki ho, woh layout ke wrapper se bach jaati hai.

### Pehle stable id kyun

Order ki pehli choice stable id hai. Stable ka matlab yeh hai ki team ne woh naam jaan boojh kar rakha hai. Build har load par naya random id nahi banati. `#login-button` parents ka naam nahi leta. Designer upar ek wrapper div daal de to bhi id wahi rehti hai. Button wahi element rehta hai. String nahi tootti. Random id, jaise `button-9f3a`, agle build mein badal jaati hai. Syntax id wala hone se woh stable nahi ban jaati. Id tabhi pehli choice hai jab kal bhi wahi naam rahe.

Id isliye pehli hai kyunki woh element ki apni pehchaan hai. Class style ke liye hoti hai aur kai elements par same class ho sakti hai. Id ka contract alag hai. Ek page, ek naam. Test us contract par tik sakti hai. Jab product woh contract tod de aur id ko generate kare, tab test ko id par zor nahi dena chahiye. Tab agla step aata hai.

### Data-test, chhota CSS, phir text

Jab id missing ho, ya id random ho, agla string `data-test` hai. Kai teams `data-testid` likhti hain. Dono attribute hain. Yeh style ki class nahi hai. Designer class ka naam badal sakta hai, aur test phir bhi attribute se button dhoondh leti hai. Lesson mein attribute ki value `login` hai, isliye string `css [data-test=login]` hai. CSS isliye kyunki id aur attribute dono ek hi chhoti likhaai mein aa jaate hain. `#login-button` id ke liye hai. `[data-test=login]` attribute ke liye hai. Dono seedhe padh lete hain.

Chhota CSS woh hai jo element ka apna naam le. Lamba CSS jo har div ko gin kar neeche utre, absolute path jitna hi kamzor hai. Index wala CSS, jaise `div:nth-child(3)`, tab badal jaata hai jab upar ek banner aa jaaye. Login button ka index nahi hona chahiye. List ka order alag sawal hai. Woh tab theek hai jab check order hi dekh rahi ho. Login ek fixed button hai, list ka teesra item nahi.

Text aakhri choice hai. Button par likha `Login` badal kar `Sign in` ho sakta hai. Do buttons par same word ho sakta hai, jaise do jagah `Submit`. Text tab lo jab product ka wada hi woh words hon. Matlab button ko `Login` kehna hi check ka hissa ho. Copy badalti hai, isliye text order mein aakhri hai. Pehle id aur data-test try karo. Text se shuru mat karo.

### Absolute XPath ek inserted div par toot-ti hai

Absolute XPath `/html/body/div[1]/div[2]/button` jaisa hota hai. Har step ek child ka index hai. Beech mein ek div insert ho to uske baad ka har index ek slot khisak jaata hai. Button product mein wahi kaam karta rehta hai. String purane slot par pahunchti hai. Woh slot ab banner ho sakta hai, ya khaali wrapper. Isliye path toot-ti hai. Button nahi toota. Browser ka tool aksar yahi lamba path de deta hai. Copy karna aasaan hai. Agle din ka fail bhi aasaan hai.

Relative form `//` se shuru ho sakti hai. Woh root se har parent nahi likhti. Phir bhi is lesson mein id aur data-test ke liye CSS chhota aur seedha hai. Absolute path ko check mein mat bhejo. Agar review mein `/html` dikhe to ruk jao aur id ya data-test maango. Index wala CSS bhi usi wajah se rukna chahiye. Dono parent ke slot par tikte hain, element ke naam par nahi.

| | Stable id | Absolute XPath |
| --- | --- | --- |
| Kya hai | Element ki apni pehchaan | Root se har child ka index |
| Syntax | `css #login-button` | `/html/body/div[1]/button` |
| Kab use karo | Id kal bhi wahi ho | Is lesson mein use mat karo |
| Speed ya memory | Ek attribute ka check | Root se har step, lambi string |
| Common pitfall | Random generated id | Beech mein div aate hi tootna |

Stable id chuno jab woh maujood ho aur random na ho. Ek inserted div us string ko nahi todta. Absolute XPath usi div par toot jaati hai.

## Example

Pehla program tab chalta hai jab id maujood ho. Print se pehle guess karo: kaun si string aayegi?

```java IdLocator.java run
public class IdLocator {
    public static void main(String[] args) {
        // an id exists, so the locator is the css id
        boolean hasId = true;
        String locator = "css [data-test=login]";
        if (hasId) {
            locator = "css #login-button";
        }
        System.out.println(locator);
    }
}
```

**Expected output**

```output
css #login-button
```

`hasId` true hai. If ke andar string badal kar `css #login-button` ho jaati hai. Data-test wali line tab rehti jab if na chale. Yahan if chali, isliye print id wali string hai. Koi browser start nahi hua. Yeh command output nahi hai. Yeh program ka fixed print hai.

Doosra program tab chalta hai jab id missing ho. Print se pehle guess karo.

```java MissingId.java run
public class MissingId {
    public static void main(String[] args) {
        // the id is missing, so the locator falls back to data-test
        boolean hasId = false;
        String locator = "css [data-test=login]";
        if (hasId) {
            locator = "css #login-button";
        }
        System.out.println(locator);
    }
}
```

**Expected output**

```output
css [data-test=login]
```

`hasId` false hai. If skip ho jaati hai. Jo string pehle se `locator` mein thi, wahi print hoti hai. Woh `css [data-test=login]` hai. Dono programs ka farak sirf boolean hai. Order wahi hai jo upar likha hai. Id ho to id. Id na ho to data-test. Text aur absolute path dono programs mein aate hi nahi.

Khud try karo. `hasId` true ho aur koi data-test attribute bhi ho. Program 1 kaun si string print karega?

:::answer
`css #login-button`. Id maujood hai, isliye pehli choice wahi rehti hai. Data-test tab aata hai jab id missing ho. Dono attributes ek saath hon to bhi id jeetti hai, kyunki order mein woh pehle hai.
:::

## Common mistakes

- Browser tool se `/html/body/...` copy kar lena aur use hi locator maan lena.
- Random id par test tikana, sirf isliye ki syntax `#` se shuru hoti hai.
- Do `Submit` buttons par text locator laga dena, bina yeh dekhe ki doosra button bhi wahi word dikhata hai.
- `div:nth-child` se login button chunna. Upar banner aate hi index badal jaata hai.
- Ek hi string se do elements match hone dena, phir click par bharosa kar dena.

## Summary

- **Ek string.** Locator woh string hai jo ek element ko dhoondhti hai, click ka poora kaam nahi.
- **Pehli choice.** Stable id pehle aati hai, kyunki wrapper div us naam ko nahi todta.
- **Doosri choice.** Id missing ho to `data-test` aata hai, aur CSS us attribute ko chhota likhta hai.
- **Aakhri choice.** Text tab aata hai jab words khud check hon. Copy badalte hi woh toot sakta hai.
- **Absolute path.** Root se likha hua index path ek inserted div par khisak jaata hai.

Agla chapter Selenium Setup hai. Wahan aap ek session ka shape dekhenge, bina Chrome khole.

## Practice

1. Login button par stable id `login-button` hai, aur page ke root se ek lamba path bhi copy ho sakta hai. Check kaun si string rakhe, aur kyun?

:::answer
`css #login-button`. Id stable hai, isliye woh pehli choice hai. Absolute path beech ke div par toot jaati hai. Data-test tab chahiye jab yeh id missing ho ya har build mein badal jaaye.
:::

2. Id missing hai. Button par `data-test=login` hai, aur screen par text `Login` bhi dikhta hai. Agli string kya hai?

:::answer
`css [data-test=login]`. Id gayi, isliye data-test aata hai. Text uske baad aata hai, kyunki copy badal sakti hai aur doosra button bhi `Login` keh sakta hai.
:::

## Interview Q&A

:::qa
Locator kya hai, aur yeh click se alag kaise hai?
---
Locator woh string hai jo ek element ko dhoondhti hai. Click uske baad ka kaam hai. Bina string ke find ko pata hi nahi hota ki kaun sa button chahiye. Interview mein pehle string bolo, phir action. Dono ko ek shabd mat banao.
:::

:::qa
Id, data-test, CSS, aur text ka order kyun hai?
---
Stable id element ki apni pehchaan hai aur wrapper se nahi tootti. Id missing ya random ho to data-test aata hai, kyunki team ne woh attribute test ke liye rakha hota hai. Chhota CSS in dono ko seedha likhta hai. Text aakhri hai, kyunki copy badalti hai aur do buttons par same word ho sakta hai.
:::

:::qa
Absolute XPath ek naye div par kyun toot jaati hai?
---
Absolute path root se har child ka index likhta hai. Beech mein ek div insert ho to uske baad ka har index ek slot khisak jaata hai. Button wahi rehta hai, lekin string purane slot par chali jaati hai. Isliye review mein `/html` dikhe to id ya data-test maango.
:::

:::qa
Random id par CSS id locator kyun kaafi nahi?
---
`#` wala syntax tabhi mazboot hai jab naam kal bhi wahi ho. Build jo har load par naya id banaye, woh stable id nahi hai. Test agle run mein purana naam dhoondhti rahegi aur element missing lagega. Us case mein data-test ya koi jaan boojh kar rakha hua attribute lo.
:::

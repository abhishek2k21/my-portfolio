---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "Data-driven UI ek flow ko kai rows par chalata hai. Khaali required field fail row hai, skip nahi."
tags: ["data-driven", "rows", "blank"]
code: java
template: concept
---

## Why it matters

Har naam ke liye naya test copy karoge to flow teen jagah hoga aur ek jagah purani reh jaayegi. Khaali required field ko skip bana doge to woh bug chhup jaayega. Interviewer poochta hai ki ek method kai rows kyun chalata hai aur blank fail kyun hai. Asli job mein Meera aur Asha ek hi sign-in flow se pass hoti hain, aur khaali naam apni row par fail hota hai. Is chapter mein koi browser start nahi hota.

## Definition

Data-driven UI ka matlab hai ek flow ko kai rows par chalana. English mein ise data-driven UI kehte hain. Flow wahi rehta hai. Row badalti hai. Har row ka apna pass ya fail hota hai.

Chhota example do bhare naam hain. Program `Meera pass` aur `Asha pass` print karta hai. Khaali naam `fail` print karta hai. Woh skip nahi hai. Required field khaali ho to row fail hoti hai. Koi browser start nahi hota.

## How it works

### Ek flow, kai rows

Flow sign-in ka wahi kaam hai: naam lo, khaali ho to fail, bhara ho to pass. Meera aur Asha dono bhare hain, isliye dono pass hain. Aap do methods copy nahi karte. Ek loop do strings par chalta hai. Locator is loop mein nahi hai. Woh page class mein rehta hai, pichhle chapters ki tarah. Test row dekhta hai aur result dekhta hai. Is chapter mein koi browser start nahi hota. Koi command output nahi hai. Print fixed hai.

Row ka order source ka order hai. Meera pehle hai, Asha baad mein. Sort mat karo warna expected line hil jaayegi. Order tab hi badlo jab aap use jaan boojh kar badlo aur expected bhi badlo. Chhup kar sort flake jaisa dikhega. Yahan array locked hai.

### Khaali field fail hai, skip nahi

Required naam khaali hai to product use allow nahi karta. Check ko bhi allow nahi karna chahiye. Skip ka matlab yeh hota ki row chali hi nahi aur result gayab raha. Fail ka matlab yeh hai ki row chali aur rule toota. Doosra program `""` rakhta hai. `isBlank` true hai, isliye print `fail` hai. `skip` shabd print nahi hota. Khaali string aur sirf spaces dono blank hain. Yahan string khaali hai.

Skip isliye kharab hai kyunki log green dekh kar sochte hain ki khaali naam theek hai. Woh theek nahi hai. Form use rokti hai. Test ko wahi rok dikhani chahiye. Fail row suite ko poora nahi rokti. Meera aur Asha apni rows par pass reh sakti hain. Doosra program sirf buri row dikhata hai taaki `fail` saaf dikhe. Pehla program achhi rows dikhata hai. Dono mil kar rule hain: bhara naam pass, khaali naam fail, skip kahin nahi.

### Data pages se alag hai

Naam data ki row hai. Locator jo name field dhoondhe woh pages mein hai. Url config mein hai. Test expected rakhta hai, yahan `pass` ya `fail`. Yeh framework shape wala split hai. Ek nayi insaan Asha data mein aati hai, pages mein nahi. Button ka id badle to pages badle, rows nahi. Agar aap naam ko locator ki string mein jod do to har user par locator badlega. Woh data-driven nahi hai. Woh copy hai.

Loop ek hi faisla har row par lagata hai. `isBlank` true ho to `fail`. Warna naam aur `pass`. Meera aur Asha isi if se jaate hain. Khaali naam bhi isi if se jaata hai. Teen alag methods teen jagah if rakhte. Ek bhool jaata. Loop ek if rakhta hai. Yahi wajah hai ki ek flow kai rows se sasta rehta hai, aur rule ek jagah rehta hai.

### Required ka matlab

Required ka matlab form naam maangti hai. Optional field khaali ho to alag rule hota. Yahan naam required hai, isliye khaali fail hai. Use optional mat bana dena sirf isliye ki test green rahe. Green chhupana data-driven ka kaam nahi hai. Kaam yeh hai ki har row apna sach bole. Meera sach bolti hai pass. Khaali naam sach bolta hai fail.

Koi browser start nahi hota. Naam source ki strings hain, screen se padhe hue nahin. Output har run par same rehta hai. Asli form par yahi rows baad mein chalengi. Yahan aap loop aur blank ka rule seekhte ho.

Row ka result usi row ka hota hai. Meera ka pass Asha ko pass nahi deta, aur khaali naam ka fail Meera ko fail nahi banata. Isliye pehla program do alag lines deta hai. Doosra program sirf khaali row ka fail deta hai. Suite mein teeno saath chal sakti hain. Khaali row beech mein aa jaaye to bhi agli row rukti nahi. Skip waisa nahi karta. Skip row ko list se hata deta hai, jaise woh case tha hi nahi. Fail use list mein laal rakhta hai. Product wale ko wahi laal line chahiye, green ke neeche chhupi hui khaali value nahi.

Data file mein naam rehte hain, expected result tests mein, aur locator pages mein. Teen jagah isliye hain taaki Asha ka naam badle to sirf data badle. Blank ka rule badle to sirf flow ka if badle. Id badle to sirf pages badle. Ek file mein teeno rakh doge to chhota sa naam ka change locator ko bhi chhed dega. Loop us split ko todta nahi. Woh sirf rows padhta hai.

| | Ek flow, kai rows | Har naam ki copy |
| --- | --- | --- |
| Kya hai | Ek if, array ki har string | Do ya teen same methods |
| Syntax | Loop, phir `pass` ya `fail` | Har method mein naya naam |
| Kab use karo | Jab rule ek ho aur rows kai hon | Is lesson mein mat copy karo |
| Speed ya memory | Ek method, kai chhoti strings | Har copy alag edit, ek bhool jaati hai |
| Common pitfall | Khaali row ko skip kar dena | Ek copy mein purana rule reh jaana |

Ek flow chuno. Bhara naam pass hai. Khaali required field fail row hai, skip nahi.

## Example

Pehla program Meera aur Asha par flow chalata hai. Dono lines se pehle guess karo.

```java TwoNames.java run
public class TwoNames {
    public static void main(String[] args) {
        // one flow on two filled names
        String[] names = {"Meera", "Asha"};
        for (String name : names) {
            if (name.isBlank()) {
                System.out.println("fail");
            } else {
                System.out.println(name + " pass");
            }
        }
    }
}
```

**Expected output**

```output
Meera pass
Asha pass
```

Dono naam blank nahi hain, isliye else chalta hai. Pehli line `Meera pass` hai. Doosri `Asha pass` hai. Order array ka order hai. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program khaali naam rakhta hai. Print se pehle guess karo.

```java BlankName.java run
public class BlankName {
    public static void main(String[] args) {
        // a blank required name is a fail row, not a skip
        String name = "";
        if (name.isBlank()) {
            System.out.println("fail");
        } else {
            System.out.println(name + " pass");
        }
    }
}
```

**Expected output**

```output
fail
```

`""` blank hai, isliye `fail` hai. `skip` print nahi hua. Required field khaali hai, isliye row fail hai. Koi browser start nahi hota. Meera aur Asha is file mein hain hi nahi. Unki pass pehle program mein hai.

Khud try karo. Naam `"   "` ho, sirf spaces. `isBlank` kya karega aur print kya hoga?

:::answer
`isBlank` true hai, kyunki sirf spaces bhi blank hain. Print `fail` hai, `pass` nahi. Spaces required naam nahi hain. Skip phir bhi nahi hai. Trim karke khaali bacha to bhi fail hi rehta hai.
:::

## Common mistakes

- Meera aur Asha ke liye do alag methods copy kar dena.
- Khaali required naam par `skip` print kar dena.
- Sirf spaces ko bhara naam maan lena. `isBlank` use fail karta hai.
- Naam ko locator ki string mein jod dena.
- Array ko chhup kar sort kar dena aur expected order tod dena.

## Summary

- **Ek flow.** Data-driven UI ek hi flow ko kai rows par chalata hai.
- **Do pass.** Meera aur Asha bhare naam hain, isliye `Meera pass` aur `Asha pass`.
- **Blank fail.** Khaali required field `fail` print karti hai. Woh skip nahi hai.
- **Ek if.** Loop har row par wahi blank check lagata hai. Copy alag jagah bhool jaati hai.
- **Koi browser nahi.** Naam source mein hain. Koi screen nahi khulti.

Agla course API Testing hai. Wahan screen ki jagah request aur response check honge.

## Practice

1. Rows Meera aur Asha hain, dono bhare. Do lines kya hain?

:::answer
`Meera pass` aur `Asha pass`. Dono `isBlank` par false hain, isliye naam ke saath pass aata hai. Order array ka order hai. Ek hi loop dono par chalta hai. Do copy methods nahi hain.
:::

2. Naam `""` hai aur field required hai. Print kya hai, aur skip kyun nahi?

:::answer
`fail`. Khaali string blank hai. Skip row ko chhupa deta, jaise rule chala hi na ho. Required naam khaali nahi reh sakta, isliye row fail hai. Meera aur Asha isse gayab nahi hote. Unki lines pehle program mein pass rehti hain.
:::

## Interview Q&A

:::qa
Data-driven UI kya hai?
---
Data-driven UI ek flow ko kai rows par chalata hai. Flow same rehta hai. Naam ya khaali value badalti hai. Har row apna pass ya fail bolti hai. Meera aur Asha ek hi loop se pass hoti hain. Aap har naam ke liye naya method copy nahi karte. Locator row mein nahi hota.
:::

:::qa
Khaali required field skip kyun nahi hai?
---
Skip ka matlab row chali hi nahi aur result gayab raha. Required naam khaali ho to product use rokta hai, isliye check ko fail bolna chahiye. Is lesson mein khaali string fail print karti hai, skip nahi. Sirf spaces bhi blank hain. Green chhupane se form theek nahi ho jaati.
:::

:::qa
Ek loop teen copy methods se sasta kyun hai?
---
Rule ek if mein rehta hai. Nayi row array mein aati hai, method copy mein nahi. Teen copies mein ek purana if chhoot sakta hai aur woh naam galat pass ho jaata hai. Loop har row par wahi blank check lagata hai. Data pages se alag rehta hai. Id badle to locator badalta hai, rows nahi.
:::

:::qa
Yeh chapter browser kyun nahi kholta?
---
Naam source ki strings hain, screen se padhe hue nahin. Output har run par same rehta hai. Koi browser start nahi hota aur koi command output nahi hai. Asli form par yahi rows baad mein chalengi. Yahan aap loop aur blank fail ka rule seekhte ho.
:::

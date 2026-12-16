---
title: "Bug Report"
slug: bug-report
section: testing-basics
description: "Bug report woh note hai jise doosra insaan dubara chala sake. Title, steps, expected, actual, aur severity chahiye. It is broken report nahi hai."
tags: ["bug-report", "steps", "actual"]
code: java
template: concept
---

## Why it matters

"It is broken" sun kar doosra insaan wahi cart nahi chala sakta. Use pata nahi ki size S honi chahiye thi aur screen pe M dikhi. Note tabhi reproduce hota hai jab title, steps, expected, actual, aur severity bhare hon. Interviewer khali actual pe fail maangta hai. Asli job mein classroom jaisa galat size tab tak atka rehta hai jab tak koi doosra wahi steps chala kar M na dekh le.

## Definition

Bug report woh note hai jise doosra insaan aapke bina reproduce kar sake. English mein ise bug report kehte hain. Usme title, steps, expected, actual, aur severity hote hain. Title behaviour ka naam hai. Steps wahi raasta hain. Expected rule hai. Actual woh hai jo hua. Severity yeh hai ki woh kitna bura hai.

Chhota example: classroom cart. Expected size `S` hai. Actual size `M` hai. Yeh kisi company ka bug nahi hai. "It is broken" is note mein actual gayab hai, isliye woh report nahi hai.

## How it works

### Doosra insaan chala sake

Report isliye likhi jaati hai kyunki aap kal wahan nahi honge. Doosra insaan title padh kar jaanta hai kaun sa behaviour toota. Steps usse wahi cart tak le jaate hain, aapke kandhe ke peeche se nahi. Expected usse batata hai rule kya tha, taaki woh apna andaza expected na bana le. Actual usse batata hai kya dikha. Char ke baad severity batati hai impact, jo pichhle chapter ka alag idea tha. Yahan woh note ka field hai, state ka naam nahi. Life cycle note ko move karta hai. Report woh note hai jispe pehli state tikti hai. Bina note ke new state khali hai.

"It is broken" inme se kuch nahi deta. Title nahi, steps nahi, expected nahi, actual nahi. Do log do alag bugs soch sakte hain. Ek size sochta hai, doosra price. Isliye woh report nahi hai. Model tab `pass` print karta hai jab title, steps, expected, aur actual bhare hon. Severity bhi bhara hona chahiye, kyunki impact ke bina reader order nahi jaanta. Khali actual pe model `fail` print karta hai. Baaki fields bhare hone se actual ki jagah nahi bharti.

### Classroom cart

Sample ek classroom cart hai, kisi dukaan ka sachcha order nahi. Title: classroom cart shows size M. Steps: open the classroom cart. Expected: `S`. Actual: `M`. Severity: medium, kyunki size galat hai aur checkout is lesson mein rukta nahi. Yeh paanch lines kaafi hain. Essay mat likho. Hypothesis, jaise "shayad size map ulta hai", steps mein mat milao. Hypothesis alag line hai. Steps woh hain jo doosra insaan bina aapke guess ke chala sake. Screenshot tab rakho jab text kam pade. Screenshot expected ki jagah nahi leta. Pehle `S` aur `M` likho.

Actual blank ho to reproduce ruk jaata hai. Reader title padh kar jaan sakta hai ki koi size tooti, par screen ka letter uske paas nahi hota. `M` likhe bina note adhoora rehta hai. Reader jaanta hai aapne size maangi thi, par jaanta nahi screen pe kya tha. `M` hi woh fact hai jo bug ko bug banata hai. Use "wrong" mat likho jab `M` pata ho. Wrong har reader ke liye alag hai. `M` ek hai. Expected bhi `S` hai, "right size" nahi. Right tab tak khali hai jab tak `S` na likha ho.

### Kaun sa field kis kaam ka hai

Title behaviour bole, method ka naam nahi. "Cart shows size M" fail hone ke baad bhi samajh aata hai. "Bug 1" nahi aata. Steps chhote hon. Teen se zyada lambi kahani ho to aap do bugs ek note mein ghol rahe ho. Expected rule se aaye, code ke output se nahi. Actual wahi ho jo aapne dekha, jo aap chahte the woh nahi. Severity alag line ho. Use priority ki jagah mat likho. Priority kab theek karna hai, woh pichhla idea hai. Report pe severity kaafi hai is chapter ke liye. Dono ek box mein hon to reader impact aur order ko ek number samajh lega.

Report ko green karne ke liye actual mat hatao. Actual `M` hai to `M` rehne do, chahe woh expected `S` se alag ho. Alag hona hi bug hai. Actual ko expected ke barabar likh doge to note jhootha ho jayega aur model pass bhi ho sakta hai, kyunki field khali nahi. Bhara hona sach hona bhi hai. `M` sach hai. Khali string sach nahi.

| | Full report | "It is broken" |
| --- | --- | --- |
| Kya hai | Note jise doosra insaan chala sake | Ek shikayat, bina fact ke |
| Syntax | title, steps, expected `S`, actual `M` | koi field nahi |
| Kab use karo | Jab size galat dikhe | Kabhi nahi, yeh report nahi |
| Speed ya memory | Paanch chhoti lines | Ek line, reproduce nahi hota |
| Common pitfall | Actual ko "wrong" likh dena | Ise ticket maan lena |

Doosra insaan chala sake, yeh chahiye ho to full report chuno, kyunki `S` aur `M` dono likhe hain. "It is broken" mat chuno, kyunki usme actual hai hi nahi.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh bhare hue note ko pass aur khali actual ko fail kehte hain. Koi cart yahan khud nahi khulta.

## Example

Pehla model classroom cart ka note bharta hai. Pass hai ya fail? Guess karo.

```java FullReport.java run
public class FullReport {
    public static void main(String[] args) {
        // lesson model: a classroom cart report with title, steps, expected, and actual filled
        String title = "Classroom cart shows size M";
        String steps = "Open the classroom cart";
        String expected = "S";
        String actual = "M";
        String severity = "medium";
        boolean filled = !title.isEmpty() && !steps.isEmpty()
                && !expected.isEmpty() && !actual.isEmpty() && !severity.isEmpty();
        System.out.println(filled ? "pass" : "fail");
    }
}
```

Actual `M` bhara hai. Pass aayega ya fail? Guess karke output padho.

```output
pass
```

`pass` isliye hai kyunki title, steps, expected `S`, actual `M`, aur severity medium sab bhare hain. Yeh company ka bug nahi hai. Yeh classroom cart hai. `S` aur `M` alag hain, aur note phir bhi pass hai, kyunki report ka pass yeh hai ki doosra insaan use chala sake. Product ka pass yeh nahi hai.

Doosra model wahi note rakhta hai aur actual khali chhod deta hai. Line guess karo.

```java BlankActual.java run
public class BlankActual {
    public static void main(String[] args) {
        // lesson model: the same cart report fails when actual is blank
        String title = "Classroom cart shows size M";
        String steps = "Open the classroom cart";
        String expected = "S";
        String actual = "";
        String severity = "medium";
        boolean filled = !title.isEmpty() && !steps.isEmpty()
                && !expected.isEmpty() && !actual.isEmpty() && !severity.isEmpty();
        System.out.println(filled ? "pass" : "fail");
    }
}
```

Actual khali hai. Pass aayega ya fail? Guess karke output padho.

```output
fail
```

`fail` isliye hai kyunki `actual` khali string hai. Title, steps, expected, aur severity bhare hain, phir bhi note fail hai. Bina `M` ke doosra insaan yeh nahi jaanta screen pe kya tha. "It is broken" isi tarah fail hai. Usme actual hota hi nahi.

Khud try karo. Actual `M` ki jagah "wrong" likha hai. Field khali nahi. Report phir bhi kamzor kyun hai?

:::answer
"wrong" bhara hua field hai, isliye khali-string wala check pass kar dega. Doosra insaan phir bhi size nahi jaanta. `M` likho. Expected `S` likho. Wrong aur right har reader ke liye alag hain.
:::

## Common mistakes

- "It is broken" ko report maan lena.
- Actual khali chhod dena jab `M` dikha tha.
- Actual ki jagah "wrong" likhna, aur expected ki jagah "right size".
- Hypothesis ko steps mein ghol dena.
- Severity aur priority ko ek box mein likh dena.

## Summary

- **Note.** Bug report woh hai jise doosra insaan reproduce kar sake.
- **Paanch fields.** Title, steps, expected, actual, aur severity.
- **Cart.** Classroom cart pe expected `S` hai aur actual `M` hai. Yeh company bug nahi.
- **Khali actual.** Actual blank ho to note fail hai, chahe baaki fields bhare hon.
- **Model.** Yeh programs pass aur fail dikhate hain. Yeh test tool nahi hain.

Agla chapter Test Plan hai. Wahan ek page batayega kya check hoga, kya nahi, aur kab rukna hai.

## Practice

1. Classroom cart pe size `M` dikhi aur rule `S` tha. Report ki kaun si do lines zaroori hain, aur "wrong" kyun nahi?

:::answer
Expected `S` aur actual `M`. "wrong" har reader ke liye alag hai. `M` ek fact hai. Title aur steps us fact tak le jaate hain. Severity alag line pe impact kehti hai.
:::

2. Title, steps, expected, aur severity bhare hain. Actual khali hai. Model kya print karega, aur kyun?

:::answer
Model `fail` print karega. Khali actual pe doosra insaan screen ka fact nahi jaanta. Baaki fields us jagah ko nahi bharti. "It is broken" bhi isi wajah se report nahi hai.
:::

## Interview Q&A

:::qa
Bug report mein kaun se fields hote hain?
---
Title, steps, expected, actual, aur severity. Title behaviour ka naam hai. Steps doosre insaan ko wahi cart tak le jaate hain. Expected rule hai, jaise size S. Actual woh hai jo dikha, jaise size M. Severity impact hai. "It is broken" inme se kuch nahi deta.
:::

:::qa
Actual blank ho to note fail kyun hai?
---
Doosra insaan yeh nahi jaanta screen pe kya tha. Expected S akela reproduce nahi karta. M woh fact hai jo bug ko dikhata hai. Title aur steps bharne se actual ki jagah nahi bharti. Model isliye fail print karta hai.
:::

:::qa
Yeh sample company ka bug kyun nahi hai?
---
Yeh classroom cart hai. Expected size S hai aur actual size M hai. Kisi dukaan ka order, koi private count, aur koi andar ka design is note mein nahi hai. Sample isliye chhota hai taaki fields dikhen. Sachchai fields mein hai, kisi brand mein nahi.
:::

:::qa
Hypothesis steps mein kyun nahi likhte?
---
Steps woh hain jo doosra insaan bina aapke guess ke chala sake. "Size map ulta hai" ek andaza hai. Use alag line mein rakho. Steps mein ghol doge to reader rule aur guess ko ek samajh lega. Pehle S aur M, phir andaza.
:::

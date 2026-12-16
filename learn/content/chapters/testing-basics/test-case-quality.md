---
title: "Test Case Quality"
slug: test-case-quality
section: testing-basics
description: "Useful case ka title behaviour bolta hai, steps chhote hote hain, aur expected result doosra insaan judge kar sakta hai. Ek case, ek behaviour."
tags: ["test-case", "expected", "atomic"]
code: java
template: concept
---

## Why it matters

Doosra insaan case tabhi chala sakta hai jab title behaviour bole aur expected result ek ho. "Works" pe do log do faisle karte hain. Size aur price ek case mein hon to red color yeh nahi kehta kaun sa rule toota. Interviewer ek behaviour aur judge hone layak expected maangta hai. Asli job mein cart line shows size S wala case pass ya fail ek hi matlab rakhta hai. Works wala case nahi rakhta.

## Definition

Useful test case woh hai jiska title behaviour ka naam ho, steps chhote hon, aur expected result aisa ho jise doosra insaan judge kar sake. English mein ise test case kehte hain, aur quality ka matlab yahi teen cheezein hain. Ek case ek behaviour pakadta hai. Doosra behaviour doosra case hai.

Chhota example: title `Cart line shows size S` hai. Steps dress kholo, S chuno, cart mein daalo. Expected wahi line hai. Expected `works` ho to case weak hai, kyunki doosra insaan yeh nahi jaanta S dikhi ya nahi.

## How it works

### Title behaviour bole

Title method ka naam nahi hai. "Click size chip" ek step hai. Title yeh bolta hai fail ke baad bhi kya toota: cart line shows size S. "Test size" ya "case 1" fail ke baad khali hai. Reader yeh nahi jaanta kaun si size aur kaun si screen. Title itna lamba bhi nahi ki woh steps ki copy ban jaye. Ek behaviour, ek chhota naam. Password ka case alag title lega. Size ka title password ko apne andar nahi chhupata.

Steps chhote isliye hain kyunki doosra insaan unhe bina aapke chala sake. Teen steps kaafi hain: dress kholo, S chuno, cart mein daalo. Das clicks mein aap kai behaviours ghol dete ho. "Etc" step nahi hai. Etc ka matlab writer ko bhi agla click nahi pata. Preconditions alag line hain, jaise demo user maujood hai. Password steps mein paste nahi hota. Demo user ka naam hota hai.

### Expected judge ho sake

Expected result woh hai jise doosra insaan haan ya naa mein dekh sake. `Cart line shows size S` haan ya naa hai. `works` haan ya naa nahi hai. Ek reader home screen ko works kehta hai. Doosra sirf button ko. Dono pass likh sakte hain jab size M ho. Isliye model `weak` print karta hai jab expected ka word `works` ho. Bhara hona kaafi nahi. Word aisa ho jo ek hi matlab rakhe.

Expected rule se aata hai, aapki ummeed se nahi. Rule size S kehta hai to expected S hai. Screen M dikhaye to case fail hai, aur woh fail useful hai kyunki dono log M ko S se alag jaante hain. Expected ko "correct size" mat likho jab tak correct ka matlab S na ho. S likho. Screenshot expected ki jagah nahi leta. Pehle line, phir tasveer agar text kam pade.

### Ek case, ek behaviour

Ek fail ka ek reason hona chahiye. Size aur price ek case mein hon to red yeh nahi batata size galat thi ya price. Do cases likho. Lambi list buri nahi. Dhundli list buri hai. Price ka expected sheet se aata hai. Size ka expected S se. Dono ko ek expected line mein jodoge to judge phir do sawal ho jayega.

Doosra insaan author ke bina judge karta hai, isliye expected uske dimaag mein nahi, page pe hota hai. Aap saath khade ho to "works" bhi chal jaata hai, kyunki aap haath se size dikha dete ho. Aap kal wahan nahi hoge. Tab sirf likhi hui line bolegi. Line `Cart line shows size S` ho to woh haan ya naa dekh lega. Line `works` ho to woh aapka matlab guess karega. Guess wala expected case ko weak banata hai, chahe title sundar ho.

Case doosre case ke side effect pe nahi chalta. Dono apna dress le kar aate hain. Pehla case cart mein S chhod de aur doosra usi cart ko maan le, to order badalne se result badlega. Akela chalao to doosra case atak jayega. Apni row lao. Yahi quality hai, speed ka nara nahi. Model tab `pass` print karta hai jab title, steps, aur expected teeno bhare hon aur expected `works` na ho. Doosra model sirf `works` dikhata hai aur `weak` kehta hai. Bhare hue `works` ko pass mat samajhna.

| | Useful case | Weak case |
| --- | --- | --- |
| Kya hai | Title behaviour bole, expected judge ho | Expected ka word `works` hai |
| Syntax | `Cart line shows size S` | `works` |
| Kab use karo | Doosra insaan haan ya naa de sake | Kabhi nahi, yeh judge nahi hota |
| Speed ya memory | Ek behaviour, chhote steps | Ek shabd, do matlab |
| Common pitfall | Size aur price ek case mein gholna | `works` ko bhara hua expected maan lena |

Doosra insaan judge kar sake to useful case chuno, kyunki expected `Cart line shows size S` ek matlab rakhta hai. `works` mat chuno, kyunki do log do faisle karte hain.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh bhare hue case ko pass aur `works` ko weak kehte hain. Koi dress yahan khud nahi khulti.

## Example

Pehla model title, steps, aur expected bharta hai. Pass hai ya weak? Guess karo.

```java FilledCase.java run
public class FilledCase {
    public static void main(String[] args) {
        // lesson model: a useful case has a behaviour title, short steps, and a judgeable expected result
        String title = "Cart line shows size S";
        String steps = "Open the dress. Choose S. Add it.";
        String expected = "Cart line shows size S";
        boolean filled = !title.isEmpty() && !steps.isEmpty() && !expected.isEmpty();
        boolean judgeable = !expected.equals("works");
        System.out.println(filled && judgeable ? "pass" : "weak");
    }
}
```

Expected size S bolta hai. Pass aayega ya weak? Guess karke output padho.

```output
pass
```

`pass` isliye hai kyunki title behaviour bolta hai, steps chhote hain, aur expected `Cart line shows size S` hai. Doosra insaan cart line dekh kar haan ya naa keh sakta hai. Yeh ek behaviour hai. Price is case mein nahi hai.

Doosra model expected ko `works` rakhta hai. Line guess karo.

```java WorksWord.java run
public class WorksWord {
    public static void main(String[] args) {
        // lesson model: the expected result "works" is too vague for a second person to judge
        String title = "Cart line shows size S";
        String steps = "Open the dress. Choose S. Add it.";
        String expected = "works";
        boolean filled = !title.isEmpty() && !steps.isEmpty() && !expected.isEmpty();
        boolean judgeable = !expected.equals("works");
        System.out.println(filled && judgeable ? "pass" : "weak");
    }
}
```

Fields bhare hain, par expected `works` hai. Pass aayega ya weak? Guess karke output padho.

```output
weak
```

`weak` isliye hai kyunki expected ka word `works` hai. Title aur steps bhare hain, phir bhi case weak hai. Do log `works` ka alag matlab nikalte hain. Size M bhi kisi ko works lag sakti hai. `Cart line shows size S` us jhagde ko khatam karta hai.

Khud try karo. Expected `Cart line shows size S and price 100` hai. Yeh ek case rehne do ya todo, aur kyun?

:::answer
Todo. Size aur price do behaviours hain. Red yeh nahi batayega kaun sa toota. Ek case size S bole. Doosra price bole. Dono ke steps chhote rahenge aur expected ek matlab rakhega.
:::

## Common mistakes

- Title ko "test size" ya "case 1" rakhna.
- Expected mein `works` likhna aur use bhara hua maan lena.
- Size aur price ko ek case mein ghol dena.
- Steps mein "etc" likhna.
- Doosra case pehle case ke chhode hue cart pe chalana.

## Summary

- **Title.** Useful title behaviour ka naam hai, method ka naam nahi.
- **Steps.** Steps chhote hote hain taaki doosra insaan unhe chala sake.
- **Expected.** `Cart line shows size S` judge hota hai. `works` nahi hota.
- **Ek behaviour.** Ek case ek rule pakadta hai. Size aur price alag hain.
- **Model.** Yeh programs pass aur weak dikhate hain. Yeh test tool nahi hain.

Agla course UI Automation hai. Wahan wahi case repeat hoga jo yahan judge hone layak ban chuka hai.

## Practice

1. Title, steps, aur expected teeno bhare hain. Expected `works` hai. Model kya print karega?

:::answer
Model `weak` print karega. Bhara hona kaafi nahi. `works` do logon ke liye do matlab rakhta hai. Expected `Cart line shows size S` ho to wahi fields pass ho jaate hain.
:::

2. Ek case size S aur price dono maangta hai. Use kaise todoge?

:::answer
Do cases banao. Pehla expected cart line shows size S. Doosra expected price sheet se match kare. Ek red tab ek reason bolega. Steps chhote rahenge. Dono apna dress le kar aayenge.
:::

## Interview Q&A

:::qa
Useful test case mein kya hota hai?
---
Title behaviour ka naam hota hai, jaise cart line shows size S. Steps chhote hote hain, taaki doosra insaan unhe bina aapke chala sake. Expected result aisa hota hai jise woh haan ya naa mein judge kar sake. Ek case ek behaviour pakadta hai. Works us expected ki jagah nahi le sakta.
:::

:::qa
Expected result works weak kyun hai?
---
Do log works ka alag matlab nikalte hain. Ek home screen ko works kehta hai. Doosra button ko. Size M bhi kisi ko works lag sakti hai. Cart line shows size S ek matlab rakhta hai. Model isliye works pe weak print karta hai, chahe title aur steps bhare hon.
:::

:::qa
Ek case mein ek behaviour kyun rakhte ho?
---
Ek fail ka ek reason hona chahiye. Size aur price ek saath hon to red yeh nahi batata kaun sa rule toota. Do chhote cases ka reason seedha rehta hai. Har case apna dress lata hai, taaki pehle case ka cart doosre ko na hilaye.
:::

:::qa
Title aur step mein farq kya hai?
---
Title yeh bolta hai kya toota, jaise cart line shows size S. Step yeh bolta hai kya karna hai, jaise Choose S. Click size chip title nahi hai. Test size aur case 1 fail ke baad khali hain. Title itna chhota rakho ki woh steps ki copy na ban jaye.
:::

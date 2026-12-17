---
title: "Builder"
slug: builder
section: java-core
description: "Builder har field ka naam call pe likhta hai. build size aur cheese ko ek string mein jodta hai."
tags: ["builder", "constructor", "chain"]
code: java
template: concept
---

## Why it matters

Constructor `size` aur `cheese` ek saath leta hai, aur do `String` arguments ke saath call pe sirf position dikhti hai. Ulti position compile ho jaati hai, kyunki dono ka type ek hai, aur print `cheese medium` ban jaata hai. Builder har field ka method rakhta hai, isliye call padhte hi pata chalta hai kaun sa word size hai. Asli job mein label ke fields ek ek karke bharte hain, aur adhoora result tab tak bahar nahi nikalta jab tak `build` na ho.

## Definition

Builder woh object hai jo fields ko naam wale methods mein store karta hai aur aakhir mein finished value deta hai. English mein is shape ko Builder kehte hain. Yeh library nahi hai. Har method `this` return karta hai, taaki agla call usi object pe lage. `build` tab tak result nahi deta jab tak aap use call na karo.

Chhota example: `size("medium")` word `medium` store karta hai. `cheese("cheese")` word `cheese` store karta hai. `build` unhe ek space se jodta hai aur `medium cheese` deta hai. Jab tak `build` na ho, haath mein builder hai, label nahi.

## How it works

### Lamba constructor position dikhata hai

`Label(String size, String cheese)` dono values ek saath leta hai. Do fields pe `new Label("medium", "cheese")` abhi padhna aasan hai. Teesra aur chautha field aate hi call site pe sirf position bachti hai. Aapko yaad rakhna padta hai kaun sa argument size hai. Dono arguments `String` hain, isliye unhe ulta likhoge to compiler nahi rukta. Program `cheese medium` bana deta hai, aur galti type se nahi pakdi jaati. Naam call pe isliye chahiye kyunki position bhool jaati hai aur naam nahi bhoolta.

Constructor khud galat nahi hai. Woh tab seedha hai jab arguments kam hon aur unke types alag hon, jaise ek `String` aur ek `int`. Do `String` fields pe naam ki keemat shuru hoti hai. Builder us naam ko method bana deta hai.

### Method field store karta hai aur this deta hai

`size` parameter ko field mein rakhta hai aur builder wapas deta hai. `cheese` wahi karta hai. Agla call usi object pe lagta hai, kyunki return `this` hai. `build` `size`, ek space, aur `cheese` jodta hai. Jab tak `build` na ho, expression ka type `LabelBuilder` hai, `String` nahi. Adhoora result call site se bahar nahi nikalta. Jo method `String` maange, use builder pass karoge to compile ruk jaata hai. Woh rukna kaam ka hai, kyunki aapne finished label maanga hi nahi tha.

`this.size = size` field ko parameter se bharta hai. `this` wala chapter pehle aa chuka hai. Yahan woh setter ko chain karne deta hai. Bina `this` ke parameter field ko chhupa deta, aur assignment apne aap ko likhta. Isliye naam same ho to `this` zaroori hai.

### Call ka order join ka order nahi hai

`cheese` pehle ho aur `size` baad mein, tab bhi `build` pehle size likhta hai. Fields store ho chuki hoti hain. Chain ka order woh order hai jisme aap values bharte ho. Join ka order `build` ke andar likha hota hai. Builder khud print nahi hota. `line` woh `String` hai jo `build` ne diya.

Agar `size` kabhi set na ho, to field `null` rehti hai aur `build` `null cheese` jod deta hai. Yeh kamzori hai. Builder aapko yaad nahi dilata ki kaun sa setter chhoot gaya, jab tak aap `build` ke andar check na likho. Is page ka `build` seedha jodta hai, taaki do programs ka output `medium cheese` rahe. Bhoola hua setter alag bug hai, alag string nahi jo yahan chhupi ho.

Ek field pe builder likhna sirf naam chipkaana hai. Do fields pe naam call pe dikhta hai, aur wahi wajah hai. Do fields ka constructor bhi chal sakta hai jab call chhoti ho. Builder tab lo jab har field ka naam call pe dikhna ho aur ulti `String` compile se bachni ho.

| | Builder | Lamba constructor |
| --- | --- | --- |
| Kya hai | Fields naam wale methods mein bharti hain, `build` result deta hai | Saare arguments ek call mein, position se |
| Syntax | `size`, `cheese`, phir `build` | `new Label("medium", "cheese")` |
| Kab use karo | Har field ka naam call pe dikhe | Arguments kam hon aur types alag hon |
| Speed ya memory | Ek chhota extra object, `build` ke baad chhoot sakta hai. Result `String` wahi hai | Sirf result. Extra builder nahi |
| Common pitfall | `build` bhoolna, ya setter chhootne pe `null` jodna | Do `String` ulti position pe bhi compile ho jaana |

Kaun sa chunoon? Naam call pe chahiye to Builder chuno, kyunki ulti `String` compile se nahi rukti. Arguments kam aur types alag hon to constructor chuno, kyunki extra object ka koi kaam nahi.

## Example

Size `medium` hai aur cheese `cheese` hai. Output se pehle guess karo: `build` kaun se do words jodega?

```java DeskLabel.java run
public class DeskLabel {
    public static void main(String[] args) {
        // builder stores size and cheese, then joins the two words
        String line = new LabelBuilder().size("medium").cheese("cheese").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

`size` word `medium` store karta hai aur builder wapas deta hai. `cheese` word `cheese` store karta hai. `build` unhe ek space se jodta hai. Print `medium cheese` hai. Builder khud print nahi hua. `line` woh `String` hai jo `build` ne diya.

Doosra program cheese pehle bharta hai. Output se pehle guess karo: print `cheese medium` hoga ya `medium cheese`?

```java CheeseFirst.java run
public class CheeseFirst {
    public static void main(String[] args) {
        // cheese is set first; build still joins size, a space, then cheese
        String line = new LabelBuilder().cheese("cheese").size("medium").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

`cheese` pehle call hota hai aur `size` baad mein. Dono fields store ho jaati hain. `build` hamesha pehle size likhta hai, phir space, phir cheese. Call ka order join ka order nahi hai. Print phir `medium cheese` hai.

Khud try karo. `build` bhool jao to haath mein kya rehta hai, aur `size` set na ho to `build` kya jodta hai?

:::answer
`build` ke bina haath mein `LabelBuilder` rehta hai, finished `String` nahi. Jo method `String` maange, woh compile nahi hota. `size` set na ho to field `null` rehti hai aur `build` `null cheese` jodta hai. Is page ke dono programs setter bhoolte nahi, isliye dono `medium cheese` dete hain.
:::

## Common mistakes

- `build` bhoolna aur builder ko hi finished label samajh lena.
- Call ke order ko join ka order samajhna. `cheese` pehle ho to bhi `build` pehle size likhta hai.
- Do `String` wale constructor mein position ulti likhna, kyunki compiler woh galti nahi pakadta.
- Ek hi field pe builder likhna, jahan seedha argument kaafi tha.
- Setter chhod dena aur `null` ko asli word samajh lena.

## Summary

- **Naam call pe.** Builder har field ka method rakhta hai, isliye `size("medium")` padhte hi field pata chalti hai.
- **build.** `build` size, space, aur cheese jodta hai, aur jab tak woh na ho haath mein builder rehta hai.
- **Order.** Chain ka order join ka order nahi hai. Cheese pehle ho to bhi print `medium cheese` hai.
- **Constructor.** Lamba constructor position dikhata hai, aur do `String` ulti jagah pe bhi compile ho jaate hain.
- **Extra object.** Builder ek chhota object hai jo `build` ke baad chhoot sakta hai. Wajah naam hai, tez join nahi.

Agla chapter Factory hai, jahan caller `new VegThali` nahi likhta aur factory veg ya egg deta hai.

## Practice

1. `size("medium")` ke baad `cheese("cheese")` hai. `build` kya print karta hai, aur builder khud print kyun nahi hota?

:::answer
Print `medium cheese` hai. `size` aur `cheese` fields store karte hain. `build` unhe ek space se jodta hai aur `String` deta hai. Builder ka type `LabelBuilder` hai, isliye woh finished label nahi hai. Print us `String` ka hai jo `build` ne diya.
:::

2. `new Label("cheese", "medium")` compile kyun ho jaata hai jab dono arguments `String` hon, aur Builder us galti ko kaise rokta hai?

:::answer
Dono parameters `String` hain, isliye ulti position type se jaayaz hai aur compiler nahi rukta. Print `cheese medium` ban sakta hai. Builder `size` aur `cheese` alag methods rakhta hai, isliye call pe naam likha hota hai. Aap method ka naam ulta nahi kar sakte bina yeh dekhe ki kaun sa word kahan ja raha hai.
:::

## Interview Q&A

:::qa
Builder constructor se alag kya karta hai?
---
Constructor saare arguments ek saath leta hai, aur call site pe sirf position dikhti hai. Builder har field ka method rakhta hai, this return karta hai, aur build finished value deta hai. Is page pe build size, space, aur cheese jodta hai. Do String arguments ulti position pe bhi compile ho jaate hain. Naam wala method woh swap call pe dikha deta hai.
:::

:::qa
cheese pehle aur size baad mein ho to build kya deta hai?
---
Print medium cheese hi rehta hai. cheese pehle store hota hai aur size baad mein, par build hamesha pehle size likhta hai, phir space, phir cheese. Call ka order join ka order nahi hai. Fields store ho chuki hoti hain. build bhoolne pe haath mein builder rehta hai, string nahi.
:::

:::qa
build bhoolne pe kya hota hai, aur null kahan se aata hai?
---
build ke bina expression ka type LabelBuilder rehta hai. Jo method String maange, woh compile nahi hota, kyunki adhoora result bahar nahi nikalna chahiye. Agar size kabhi set na ho to field null rehti hai aur build null cheese jod deta hai. Is page ka build woh check nahi karta. Setter bhoolna alag bug hai.
:::

:::qa
Do fields ke liye constructor kab kaafi hai?
---
Constructor tab kaafi hai jab arguments kam hon aur unke types alag hon, jaise ek String aur ek int. Compiler ulti position pakad leta hai. Do String pe woh pakad nahi hai, isliye Builder ka naam call pe kaam aata hai. Extra object chhota hai. Wajah tez string nahi hai. Wajah yeh hai ki field ka naam dikhe.
:::

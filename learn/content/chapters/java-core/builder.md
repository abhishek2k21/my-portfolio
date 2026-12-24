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

Constructor `size` aur `cheese` ko ek saath leta hai, isliye jab dono arguments `String` hon to call par sirf unki position dikhti hai. Agar dono values ulta-pulta ho jayein to bhi code compile ho jaata hai kyunki dono ka type same hai, aur output `cheese medium` ban jaata hai. Builder har field ke liye ek alag named method deta hai, taaki call padhte hi saaf pata chale ki kaun si value `size` hai aur kaun si `cheese`. Asli job mein label ya config object ke fields ek-ek karke bhare jaate hain, aur `build()` call hone tak adhoora object bahar nahi nikalta.

## Definition

Builder ek aisa object hai jo fields ko naam wale methods ke zariye store karta hai aur aakhir mein `build()` call par final value return karta hai. English mein ise Builder kehte hain, aur yeh koi library nahi balki ek design pattern hai. Har method `this` return karta hai taaki agla method call usi object par chain ho sake, aur `build()` tab tak final result nahi deta jab tak aap use call na karein.

Chhota example: `size("medium")` `"medium"` store karta hai, `cheese("cheese")` `"cheese"` store karta hai, aur `build()` dono ko ek space se jod kar `medium cheese` return karta hai. Jab tak `build()` nahi chalta, aapke paas builder hota hai, finished label nahi.

## How it works

### Lamba constructor position dikhata hai

`Label(String size, String cheese)` dono values ek hi call mein leta hai. Do fields ke liye `new Label("medium", "cheese")` padhna phir bhi aasan hai, lekin jaise hi teesra ya chautha field aata hai, call site par sirf positions bachti hain. Dono parameters `String` hone ki wajah se agar aap order ulta kar dein, to compiler nahi rokta aur program `cheese medium` bana deta hai. Call par field ke naam likhne se yeh galti ruk jaati hai kyunki naam position ke muqable bhoolna mushkil hota hai.

Constructor khud galat nahi hai—woh tab bilkul sahi hai jab arguments kam hon aur unke types alag hon, jaise ek `String` aur ek `int`. Lekin jab ek se zyada `String` fields hon, to Builder ke named methods kaafi kaam aate hain.

### Method field store karta hai aur this deta hai

`size("medium")` call karne par parameter `size` field mein store hota hai aur method `this` (wahi `LabelBuilder` object) return karta hai, aur `cheese("cheese")` bhi bilkul wahi karta hai. Kyunki return value `this` hai, agla call usi object par chain ho jaata hai. Jab tak `build()` call nahi hota, expression ka type `LabelBuilder` rehta hai, `String` nahi—isliye agar koi method `String` maang raha ho, to adhoora builder pass karne par code compile hi nahi hoga.

Har setter ke andar `this.size = size` likha hota hai taaki parameter ki value instance field mein jaye; bina `this.` ke parameter field ko hide kar deta aur khud ko hi assign kar deta.

### Call ka order join ka order nahi hai

Agar `cheese("cheese")` pehle call kiya jaye aur `size("medium")` baad mein, tab bhi `build()` pehle `size` aur phir `cheese` jod kar `medium cheese` hi banata hai. Aisa isliye kyunki values fields mein store hoti hain aur unhe jodne ka order `build()` ke andar fixed rehta hai. Builder khud print nahi hota—`line` woh `String` hai jo `build()` return karta hai.

Agar koi setter (jaise `size`) call karna bhool jayein, to woh field `null` rehti hai aur `build()` `"null cheese"` jod dega, jab tak aap `build()` ke andar validation check na lagayein. Hamare dono examples mein dono fields set ki gayi hain, isliye dono `medium cheese` print karte hain. Sirf ek field ke liye builder likhna bekaar ka code badhata hai, lekin kai `String` fields hone par builder code ko saaf aur safe banata hai.

| | Builder | Lamba constructor |
| --- | --- | --- |
| Kya hai | Fields naam wale methods mein bharti hain, `build` result deta hai | Saare arguments ek call mein, position se |
| Syntax | `size`, `cheese`, phir `build` | `new Label("medium", "cheese")` |
| Kab use karo | Har field ka naam call pe dikhe | Arguments kam hon aur types alag hon |
| Speed ya memory | Ek chhota extra object, `build` ke baad chhoot sakta hai. Result `String` wahi hai | Sirf result. Extra builder nahi |
| Common pitfall | `build` bhoolna, ya setter chhootne pe `null` jodna | Do `String` ulti position pe bhi compile ho jaana |

Kaun sa use karein? Jab call site par har field ka naam dikhna zaroori ho aur ulta-pulta `String` pass hone ka risk ho, tab Builder chuno. Jab arguments kam hon aur unke types alag hon, tab normal constructor chuno kyunki extra builder object ki zaroorat nahi hoti.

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

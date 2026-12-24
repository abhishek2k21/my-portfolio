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

Yahan `size` `medium` hai aur `cheese` `cheese` hai. Output dekhne se pehle guess karein ki `build()` kya jod kar print karega.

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

`size("medium")` `"medium"` store karke builder return karta hai, `cheese("cheese")` `"cheese"` store karta hai, aur `build()` dono ko ek space se jod kar `medium cheese` return karta hai. Dhyaan rahe ki `line` mein `build()` se aaya final `String` hai, builder object nahi.

Doosra program `size` se pehle `cheese` set karta hai. Guess karein ki `cheese medium` print hoga ya `medium cheese`.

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

Bhale hi `cheese` pehle call hua aur `size` baad mein, har setter apni field alag store karta hai aur `build()` hamesha pehle `size`, phir space, aur phir `cheese` jodta hai. Call ka order output ka order decide nahi karta, isliye ab bhi `medium cheese` hi print hota hai.

Khud try karo: agar aap `build()` call karna bhool jayein, to aapke paas kis type ka object hoga, aur agar `size` kabhi set hi na kiya ho to `build()` kya jodega?

:::answer
`build()` ke bina expression ka type `String` ke bajay `LabelBuilder` rehta hai, isliye jahan `String` chahiye wahan code compile nahi hoga. Agar `size` kabhi set na ho, to `size` field `null` rehti hai aur `build()` `"null cheese"` jod deta hai. Is page ke dono programs mein dono fields set ki gayi hain, isliye dono `medium cheese` print karte hain.
:::

## Common mistakes

- `build()` call karna bhoolna aur `LabelBuilder` ko hi final `String` ki tarah use karne ki koshish karna.
- Yeh maan lena ki setter calls ka order final output ka order तय karta hai; `build()` hamesha `size` ko `cheese` se pehle rakhta hai.
- Positional constructor mein do `String` arguments ka order ulta kar dena, jo bina compile error ke galat output bana deta hai.
- Ek hi field ke liye builder likhna, jahan seedha constructor argument zyada aasaan hota.
- `build()` mein validation ke bina kisi setter ko chhod dena, jisse output mein `null` jud jaaye.

## Summary

- **Call site par naam.** Builder har field ke liye ek named method deta hai, taaki `size("medium")` se saaf dikhe ki kaun si field set ho rahi hai.
- **`build()` se finalize.** `build()` `size`, ek space, aur `cheese` ko jodta hai; jab tak `build()` nahi chalta, aapke paas builder hota hai, final `String` nahi.
- **Order se aazaad.** `size("medium")` se pehle `cheese("cheese")` call karne par bhi `medium cheese` print hota hai kyunki formatting order `build()` decide karta hai.
- **Positional galti se bachav.** Do `String` parameters wale constructor ke muqable, named builder methods mein arguments ki adla-badli call site par hi pakad mein aa jaati hai.
- **Chhota helper object.** Builder ek chhota temporary object hai jo `build()` ke baad chhoot jaata hai—ise clarity ke liye chunte hain, tez string joining ke liye nahi.

Agla chapter Factory hai, jahan caller `new VegThali` nahi likhta aur factory veg ya egg deta hai.

## Practice

1. `size("medium")` aur `cheese("cheese")` call karne ke baad `build()` kya print karta hai, aur builder khud print kyun nahi hota?

:::answer
Yeh `medium cheese` print karta hai. `size` aur `cheese` `LabelBuilder` mein dono fields store karte hain, aur `build()` unhe ek space se jod kar final `String` return karta hai—jise `line` hold karke print karta hai.
:::

2. `new Label("cheese", "medium")` compile kyun ho jaata hai jab dono parameters `String` hon, aur Builder is galti ko kaise rokta hai?

:::answer
Kyunki dono constructor parameters ka type `String` hai, unki position badalne par bhi type match karta hai aur code `"cheese medium"` bana kar compile ho jaata hai. Builder positional arguments ki jagah named methods (`size` aur `cheese`) deta hai, jisse saaf dikhta hai ki kaun si value kis field mein ja rahi hai.
:::

## Interview Q&A

:::qa
Builder aisa kya solve karta hai jo constructor nahi karta?
---
Constructor saare arguments ek saath position ke hisaab se leta hai, isliye do `String` arguments galti se swap hone par bhi compile ho jaate hain. Builder har field ke liye ek named method deta hai jo `this` return karta hai, aur aakhir mein `build()` final value (`size + " " + cheese`) banata hai—jisse call site par har field ka naam saaf dikhta hai.
:::

:::qa
Agar cheese pehle aur size baad mein set ho, to build() kya return karega?
---
Yeh tab bhi `"medium cheese"` hi return karega. Har setter apni field alag store karta hai, aur `build()` hamesha `size`, ek space, aur `cheese` ke order mein hi jodta hai, chahe setters kisi bhi order mein chain kiye gaye hon.
:::

:::qa
build() bhoolne par kya hota hai, aur null kahan se aata hai?
---
`build()` ke bina chained expression ka type `String` ke bajay `LabelBuilder` rehta hai, isliye jahan `String` chahiye wahan yeh compile nahi hota. Agar `size` jaisa koi setter skip ho jaaye aur `build()` mein check na ho, to woh field `null` rehti hai aur `build()` `"null cheese"` jod deta hai.
:::

:::qa
Builder ke bajay normal constructor kab kaafi hota hai?
---
Jab arguments kam hon aur unke types alag hon—jaise ek `String` aur ek `int`—tab normal constructor kaafi hota hai, kyunki compiler galat order ko khud pakad leta hai aur extra builder object likhne ki zaroorat nahi padti.
:::

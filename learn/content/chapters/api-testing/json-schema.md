---
title: "JSON Schema"
slug: json-schema
section: api-testing
description: "JSON schema required fields aur unke types ka naam hai. Status 200 ho aur fee missing ho, to body phir bhi schema pe fail hai."
tags: ["schema", "json"]
code: java
template: concept
---

## Why it matters

Status 200 aur body mein naam Meera dikhe, phir bhi fee gayab ho sakti hai. Client fee padhega aur crash karega, kyunki required field nahi aayi. Schema pehle yeh list likhti hai: name text hai, fee number hai. Extra city allowed hai, aur name field mein number allowed nahi. Asli job mein 200 ke peeche toota hua shape chhup jaata hai, isliye checker fields aur types dekhta hai, sirf status nahi.

## Definition

JSON schema woh list hai jo required fields aur unke types ka naam leti hai. English mein ise JSON schema kehte hain. Response ka status 200 ho sakta hai aur schema phir bhi fail ho sakti hai. Is page pe name aur fee required hain. Name text hona chahiye. Fee maujood honi chahiye. City extra hai, isliye Pune result ko nahi todta. Chhota example: name Meera, fee 40, aur city Pune pe line ok hai. Fee missing ho to line `missing fee` hai. Name ka type number ho to line `reject name` hai. Yeh chhota checker hai, Everit ya networknt library nahi.

## How it works

### Required list pehle likhi jaati hai

Schema response dekh kar nahi banti. Woh pehle kehti hai kaun si key aani hi hai aur uska type kya hai. Is page pe name required hai aur type text hai. Fee required hai aur type number hai, is sample mein value 40. City required list mein nahi hai. Server city jod de to client nahi tootta, kyunki client us key pe nahi tika. Isliye program 1 city Pune ke saath bhi ok print karta hai. Extra field ko fail kehna galat schema hai. Required field ko chhod dena sahi schema ko todta hai.

200 is list ko replace nahi karta. Server request accept kar sakta hai aur body mein fee bhool sakta hai. Status check green rahega. Schema check `missing fee` kahega. Dono checks alag hain. Aap sirf status assert karoge to gayab fee nikal jaayegi. Client baad mein us fee ko number samajh kar padhega aur null pe rukega. Schema wahi rukawat test mein le aati hai, user ke screen se pehle.

### Type bhi list ka hissa hai

Name text hai. Agar body name mein number bheje, jaise JSON number 40, to woh text nahi hai. Checker use accept nahi karta. Program mein type ka naam `text` ya `number` hai, kyunki yahan asli JSON parser nahi hai. `nameKind` number ho to method `reject name` lautaata hai, chahe fee 40 maujood ho. Yeh teesra print doosre program mein hai taaki aap dekh sako ki missing fee akela rule nahi hai. Type galat ho to alag line hai. Dono ko ek shabd invalid mat do. Ticket alag hota hai: fee gayab, ya name ka type galat.

Fee ki value 40 tabhi padhi jaati hai jab fee null na ho. Null ka matlab key gayab hai. Khali string alag case ho sakti hai. Is page ka missing fee null hai, taaki key ka na hona saaf rahe. Method pehle fee dekhta hai, phir name ka type. Isliye fee null ho to `missing fee` aata hai, name ka type baad mein nahi dekha jaata usi call mein. Doosra call fee ke saath number name bhejta hai, taaki type ki line alag dikhe.

### Yeh Everit nahi hai

Everit aur networknt woh libraries hain jo schema file padhti hain aur poori body unke against check karti hain. Is page pe woh jars nahi hain. Checker ek method hai. Woh required fee aur name ka type dekhta hai, aur extra city ko chhod deta hai. Itna kaafi hai taaki idea dikhe: 200 shape ko prove nahi karta. Asli library zyada rules jaanti hai, jaise number ki range. Woh yahan nahi likhe. Aap chhote method se yahi seekhte ho ki required aur type alag sawal hain. Build kisi server ko call nahi karti. Body arguments hain, network ka JSON nahi.

City ko required bana doge to Pune ke bina ok toot jaayega, chahe name Meera ho aur fee 40 ho. Woh galat list hai. Client city pe nahi tika, isliye extra key allowed rehti hai. Required list chhoti rakho: sirf woh keys jinpe client agla step chalata hai. Name text hai kyunki screen pe word chahiye. Fee number hai kyunki amount add hota hai. Type alag isliye hai kyunki word ko number se jodna client ko galat hisaab dega. Checker yahi do sawal rokta hai, poori JSON file nahi.

| | Schema check | Sirf status |
| --- | --- | --- |
| Kya hai | Required fields aur unke types | Number 200 |
| Syntax | name text, fee maujood | `200` |
| Kab use karo | Jab client key pe tikta ho | Jab sirf accept poochna ho |
| Speed ya memory | Do fields ka method | Ek integer |
| Common pitfall | Extra city ko fail kehna | 200 ko schema pass maan lena |

Shape ke liye schema check chuno, kyunki 200 fee ko wapas nahi laata. Status tab chuno jab sawal sirf accept ka ho. Dono alag report lines hain.

## Example

Pehla program name Meera, fee 40, aur extra city Pune bhejta hai. Output se pehle guess karo: ok aayega ya missing.

```java SchemaOk.java run
public class SchemaOk {
    static String check(String name, String nameKind, String fee, String city) {
        if (fee == null) {
            return "missing fee";
        }
        if ("number".equals(nameKind)) {
            return "reject name";
        }
        if (name == null || name.isEmpty()) {
            return "missing name";
        }
        return "ok";
    }

    public static void main(String[] args) {
        // name and fee are required; extra city is allowed
        System.out.println(check("Meera", "text", "40", "Pune"));
    }
}
```

**Expected output**

```output
ok
```

Fee 40 maujood hai, name ka type text hai, aur name Meera hai. City Pune required nahi hai, isliye ok hai. Method city ko fail nahi banata. Yeh chhota checker hai, Everit ya networknt nahi. Build kisi server ko call nahi karti.

Doosra program pehle fee hataata hai, phir name ko number banata hai. Output se pehle guess karo: pehli line kya hogi, aur doosri kya hogi.

```java SchemaMiss.java run
public class SchemaMiss {
    static String check(String name, String nameKind, String fee, String city) {
        if (fee == null) {
            return "missing fee";
        }
        if ("number".equals(nameKind)) {
            return "reject name";
        }
        if (name == null || name.isEmpty()) {
            return "missing name";
        }
        return "ok";
    }

    public static void main(String[] args) {
        // a missing fee fails, and a number is not accepted in the name field
        System.out.println(check("Meera", "text", null, "Pune"));
        System.out.println(check("40", "number", "40", "Pune"));
    }
}
```

**Expected output**

```output
missing fee
reject name
```

Pehli call mein fee null hai, isliye `missing fee`. Status 200 bhi ho to yeh line fail hi hai. Doosri call mein fee hai, aur name ka type number hai, isliye `reject name`. Number name field mein accept nahi hota. City dono calls mein hai aur result nahi badalti.

Khud try karo. Fee null ho aur name Meera text ho. Pehli line kya hai? Name ka type number ho aur fee 40 ho. Doosri line kya hai?

:::answer
Pehli line `missing fee` hai, kyunki required fee gayab hai. Doosri line `reject name` hai, kyunki name ka type number hai aur schema text maangti hai. City Pune extra hai, isliye pehla program ok rehta hai. Yeh Everit ya networknt nahi hai.
:::

## Common mistakes

- Status 200 ko schema pass maan lena jab fee missing ho.
- Extra city ko fail kehna, jab woh required list mein hai hi nahi.
- Name field mein number ko text maan lena.
- Missing fee aur galat type ko ek hi shabd mein jod dena.
- Everit ya networknt ka import likhna. Yeh chhota method hai, woh libraries nahi.

## Summary

- **Schema.** Required fields aur unke types ka naam hai. Name text hai, fee number hai.
- **200 kaafi nahi.** Status 200 ho aur fee gayab ho, to result `missing fee` hai.
- **Extra.** City required nahi hai. Pune ke saath bhi pehla program ok print karta hai.
- **Type.** Name mein number accept nahi hota. Doosri line `reject name` hai.
- **Chhota checker.** Yeh Everit ya networknt nahi hai. Build kisi server ko call nahi karti.

Agla chapter Auth Headers hai. Wahan token wala header aur 401 aate hain.

## Practice

1. Name Meera, fee 40, aur city Pune pe result kya hai?

:::answer
Result ok hai. Name text hai aur fee maujood hai. City extra hai, isliye woh ok ko nahi todti. Schema required list dekhti hai, poori body ki har key ko required nahi maanti.
:::

2. Fee missing ho to kya print hota hai, aur name number ho to kya?

:::answer
Fee missing pe `missing fee` print hota hai. Name ka type number ho aur fee maujood ho to `reject name` print hota hai. Dono alag lines hain. Status 200 inme se kisi ko ok nahi banata.
:::

## Interview Q&A

:::qa
JSON schema kya naam leti hai?
---
JSON schema required fields aur unke types ka naam leti hai. Is page pe name text hai aur fee required number hai. City us list mein nahi hai, isliye extra city ok rehti hai. Schema response dekh kar nahi likhi jaati. Woh pehle likhi jaati hai, taaki gayab field test mein dikhe.
:::

:::qa
Status 200 schema ko pass kyun nahi karta?
---
Server request accept kar sakta hai aur fee bhool sakta hai. Status check green rehta hai. Schema `missing fee` kehti hai, kyunki client us field pe tikta hai. Dono checks alag hain. Sirf 200 assert karoge to gayab fee nikal jaayegi aur client baad mein null pe rukega.
:::

:::qa
Name field mein number kyun reject hota hai?
---
Schema name ka type text rakhti hai. JSON number us type se alag hai, chahe digits 40 hon. Method `nameKind` number pe `reject name` lautaata hai. Fee us call mein maujood ho tab bhi type fail hai. Missing fee alag line hai. Dono ko ek shabd mein mat jodo.
:::

:::qa
Yeh Everit ya networknt kyun nahi hai?
---
Everit aur networknt schema file padhte hain. Is page pe woh jars nahi hain. Checker ek method hai jo fee aur name ka type dekhta hai. Extra city ko woh chhod deta hai. Build kisi server ko call nahi karti. Idea yahi hai ki 200 shape ko prove nahi karta.
:::

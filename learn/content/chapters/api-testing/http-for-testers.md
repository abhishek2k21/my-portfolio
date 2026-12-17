---
title: "HTTP for Testers"
slug: http-for-testers
section: api-testing
description: "HTTP response mein status code aur body hote hain. 2xx accept hai, 4xx client reject hai, aur 5xx server fail hai."
tags: ["http", "status"]
code: java
template: concept
---

## Why it matters

Card desk id 1 pe card deta hai, aur id 9 pe sirf naam padhne se pata nahi chalta ki request accept hui ya reject. Jo tester status code chhod deta hai, woh bug report galat side pe likh deta hai. Status code response ka number hai, aur body uske saath ka text hai. 200 ka matlab card mila, 404 ka matlab id missing hai, 400 ka matlab naam blank hai, aur 500 ka matlab server fail hua. Asli job mein ticket usi number se shuru hota hai, kyunki missing id aur fail hua server alag kaam hain, chahe body khali ho.

## Definition

HTTP response woh jawab hai jo request ke baad aata hai. Uske do hisse hain: status code aur body. Status code ek number hai. Body uske saath ka text hai, jaise card ka naam. English mein inhe status code aur body kehte hain. Pehla digit family batata hai. 2xx ka matlab server ne request accept kar li. 4xx ka matlab client ne woh cheez bheji jise server reject karta hai. 5xx ka matlab server fail hua. Chhota example: id 1 list mein hai to status 200 hai. Id 9 missing hai to status 404 hai. Naam blank hai to status 400 hai. Yeh page yeh numbers method se print karti hai. Koi socket nahi khulta.

## How it works

### Response ke do hisse

Response request ke baad ka jawab hai. Status code number hai. Body us number ke saath ka text hai, jaise card ka naam. Tester aksar body pe ruk jaata hai, kyunki naam dikhta hai aur number chhota lagta hai. Wajah ulti hai. Number pehle isliye aata hai kyunki woh stable rehta hai. Body lambi ho sakti hai, aur fields ka order badal sakta hai. Id 1 list mein hai to status 200 hai. Id 9 list mein nahi hai to status 404 hai. Dono cases mein body khali ho sakti hai. Sirf body padhoge to dono jawab ek jaise dikhenge. Status batata hai ki server ne request accept ki, client ki cheez reject ki, ya khud fail hua. Report isliye number se shuru hoti hai.

Sirf 200 ko accept mat samjho. 200 se 299 tak 2xx hai. Pehla digit 2 ho to server ne request accept kar li. Is page ka found card 200 use karta hai, kyunki card pehle se list mein hai. Family group hai. Ticket ko exact number bhi chahiye, kyunki group ke andar galtiyan alag ho sakti hain. Accept ka matlab yeh bhi nahi ki body ka har field wahi hai jo aapne socha tha. Server ne form ko toota hua nahi maana, aur khud crash bhi nahi hua.

### Pehla digit family kyun hai

400 se 499 tak 4xx hai. Client ne woh cheez bheji jise server reject karta hai. Server ne request padh li aur mana kar diya. 404 ka matlab id list mein nahi hai. Path theek ho sakta hai, id missing hai. 400 ka matlab naam blank hai. Client ne field khaali chhod di. Dono 4xx hain, aur number alag hai taaki ticket sahi file khole. 404 wale developer ko id ki list dikhao. 400 wale developer ko naam ka field dikhao. Sirf shabd client likhoge to kaun sa file khulega yeh saaf nahi hota. 500 se 599 tak 5xx hai. Server fail hua. Client ne asli id bheji ho, phir bhi desk jawab na de sake. Use 400 kehna developer ko form pe bhej dega. 500 wale ko desk ka fail dikhao, naam ka field nahi.

Family pehla filter hai, exact code doosra. 200 found hai. 404 missing hai. 400 blank hai. 500 server hai. Char numbers ek report ka skeleton hain. Body uske baad aati hai, number ki jagah nahi leti. Agar body mein naam hai aur status 404 hai, naam purana cache ho sakta hai. Status hi kehta hai ki is request ne card nahi paya.

### Program faisla karta hai, call nahi

Programs socket nahi kholte. `FoundCard` chhoti list rakhta hai jisme id 1 hai. Id mil jaaye to method 200 lautaata hai. Id 9 loop ke baad bhi na mile to method 404 lautaata hai. `BlankName` string dekhta hai. `isBlank` khaali string pe true hai, aur sirf spaces pe bhi true hai, kyunki space bhi character hai aur naam nahi. Program khaali string bhejta hai, isliye 400 aata hai. Yeh 404 nahi hai, kyunki field maujood hai aur letters nahi hain. Numbers method ke andar hain. Build kisi server ko call nahi karti. Asli call host down ho to alag code de sakti hai, aur lesson badal jaata. Model woh faisla hai jo har machine pe same lines deta hai. Jo tool request bhejta hai, woh baad ke chapter mein aayega. Yahan family number ko group karti hai, body se pehle. 5xx ka program yahan nahi chalta, kyunki desk ko todne ka code nahi likha. Rule yeh hai ki 400 ko 500 mat kaho.

Request ki ek copy curl hai. GET path `/cards/1` padhta hai.

```sh
curl -i https://example.com/cards/1
```

```output
HTTP/1.1 200
{"name":"Meera"}
```

| | 2xx | 4xx | 5xx |
| --- | --- | --- | --- |
| Kya hai | Server ne request accept kar li | Client ne woh bheja jise server reject karta hai | Server khud fail hua |
| Syntax | `200` found card | `404` missing id, `400` blank name | `500` desk fail |
| Kab use karo | Jab id list mein ho | Jab id gayab ho ya naam blank ho | Jab request theek ho aur desk toot jaaye |
| Speed ya memory | Ek number, dobara call nahi | Galat body dubara mat bhejo | Retry ek aur call kharch karti hai |
| Common pitfall | Sirf `200` ko accept maan lena | `404` ko server crash kehna | Client ke naam ko blame karna |

Exact code us family se chuno jo fact se milta ho. Accept pe 2xx, client ki galti pe 4xx, aur server fail pe 5xx, kyunki pehla digit hi group hai.

## Example

Pehla program list mein id dhoondhta hai. Output se pehle guess karo: id 1 pe kaun sa number aayega, aur id 9 pe kaun sa.

```java FoundCard.java run
public class FoundCard {
    static int statusFor(int id) {
        int[] cards = {1};
        for (int card : cards) {
            if (card == id) {
                return 200;
            }
        }
        return 404;
    }

    public static void main(String[] args) {
        // a found card is 200 and a missing id is 404
        System.out.println(statusFor(1));
        System.out.println(statusFor(9));
    }
}
```

**Expected output**

```output
200
404
```

Pehli line 200 hai, kyunki id 1 list mein hai. Doosri line 404 hai, kyunki id 9 loop ke baad bhi nahi mili. Dono numbers status hain. Body is program mein print nahi hoti, taaki aap number ko alag dekh sako. Build kisi server ko call nahi karti. List data hai, network ka jawab nahi.

Doosra program blank naam dekhta hai. Output se pehle guess karo: khaali string pe 200 aayega ya 400.

```java BlankName.java run
public class BlankName {
    static int statusFor(String name) {
        if (name.isBlank()) {
            return 400;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a blank name is a client mistake, so the status is 400
        System.out.println(statusFor(""));
    }
}
```

**Expected output**

```output
400
```

Khaali string blank hai, isliye method 400 lautaata hai. Yeh 404 nahi hai. Id missing alag galti hai. Naam blank client ki galti hai, isliye 4xx hai aur exact code 400 hai. Letter wala naam 200 hota. Woh line yahan nahi chalti.

Khud try karo. `statusFor(1)` ke baad `statusFor(9)` hai, aur blank naam alag method mein hai. Id 9 ka number kya hai, aur khaali naam ka number kya hai?

:::answer
Id 9 list mein nahi hai, isliye 404 print hota hai. Khaali naam blank hai, isliye 400 print hota hai. 404 missing id hai. 400 client ki khaali field hai. Dono 4xx hain, aur ticket mein exact code alag likha jata hai. Build kisi server ko call nahi karti.
:::

## Common mistakes

- Sirf body padhna aur status code chhod dena, phir 200 aur 404 ek jaise dikhte hain.
- Sirf 200 ko accept maan lena, jab pehla digit 2 ho to poora 2xx accept hai.
- Missing id ko 500 kehna. 404 client ki galti hai, server fail nahi.
- Blank naam ko 404 kehna. Field khaali hai, id gayab nahi, isliye 400 hai.
- Page pe socket kholna. Build kisi server ko call nahi karti, numbers method ke andar hain.

## Summary

- **Do hisse.** Response mein status code aur body hote hain, aur report number se shuru hoti hai.
- **2xx.** Pehla digit 2 hai to server ne request accept kar li, chahe body ka har field baad mein alag sawal ho.
- **4xx.** Client ne woh bheja jise server reject karta hai. Missing id 404 hai, blank naam 400 hai.
- **5xx.** Server khud fail hua. Sahi request ko 400 mat kaho, warna developer form pe chala jaata hai.
- **Model.** Programs chhoti list aur string dekhte hain. Build kisi server ko call nahi karti.

Agla chapter Postman Collections hai. Wahan requests ki named list aur folder ka order aata hai.

## Practice

1. Id 1 aur id 9 pe kaun se status aate hain, aur dono ek family kyun nahi hain?

:::answer
Id 1 pe 200 aata hai, kyunki card list mein hai. Id 9 pe 404 aata hai, kyunki loop khatam hone ke baad bhi id nahi mili. 200 2xx hai, matlab accept. 404 4xx hai, matlab client ki missing id. Family alag hai, isliye ticket bhi alag hai.
:::

2. Khaali naam pe 400 kyun hai, 404 ya 500 kyun nahi?

:::answer
Khaali naam blank hai. Client ne field bheji jisme letters nahi hain, isliye server use reject karta hai aur code 400 hai. 404 tab hota hai jab id list mein hi na ho. 500 tab hota hai jab desk khud fail ho. Blank field client ki galti hai.
:::

## Interview Q&A

:::qa
HTTP response ke do hisse kya hain?
---
HTTP response ka status code ek number hai, aur body uske saath ka text hai, jaise card ka naam. Number pehle isliye aata hai kyunki woh stable rehta hai aur body ka order badal sakta hai. Report status se shuru hoti hai. Sirf body padhoge to found card aur missing id ek jaise dikhenge.
:::

:::qa
2xx, 4xx, aur 5xx ka matlab kya hai?
---
2xx ka matlab server ne request accept kar li. 4xx ka matlab client ne woh cheez bheji jise server reject karta hai. 5xx ka matlab server khud fail hua. Pehla digit family hai. Exact code uske baad likho, kyunki 400 aur 404 dono 4xx hain aur galtiyan alag hain.
:::

:::qa
Missing id 404 kyun hai, 500 kyun nahi?
---
404 ka matlab id card list mein nahi hai. Server ne request padh li aur mana kar diya, isliye yeh client family hai. 500 tab hota hai jab desk khud jawab na de sake, chahe id sahi ho. Missing id ko 500 kehne se developer galat jagah dekhta hai.
:::

:::qa
Blank naam pe kaun sa code aata hai, aur 404 se yeh alag kyun hai?
---
Blank naam pe 400 aata hai, kyunki client ne khaali field bheji. 404 tab aata hai jab id list mein ho hi nahi. Dono 4xx hain, phir bhi ticket alag hai. 400 form ke field ko dikhata hai. 404 id ki list ko dikhata hai.
:::

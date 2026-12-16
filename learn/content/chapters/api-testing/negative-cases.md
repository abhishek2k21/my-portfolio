---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "Negative case jaan kar kharab request bhejta hai aur 4xx expect karta hai, 200 nahi. Missing amount aur empty amount alag rows hain."
tags: ["negative", "validation"]
code: java
template: concept
---

## Why it matters

Happy path amount 40 pe 200 dikhata hai. Kharab amount pe bhi 200 aa jaaye to aap use pass keh dete ho, kyunki number green hai. Negative case ulta expect karta hai: missing amount 400 hai, empty amount bhi 400 hai aur row alag hai, aur negative amount pe 200 aaye to result fail hai. Asli job mein galat input ka 200 paisa bana deta hai, isliye expected 4xx hota hai, success nahi.

## Definition

Negative case woh request hai jo jaan kar kharab bheji jaati hai. English mein ise negative case kehte hain. Expected result 4xx hai, 200 nahi. Server ko reject karna chahiye. Missing field aur empty field alag rows hain. Dono pe status 400 ho sakta hai, wajah alag hoti hai. Chhota example: amount key gayab ho to line 400 hai. Amount `""` ho to line phir 400 hai. Amount negative ho aur server 200 de to line fail hai. Build kisi server ko call nahi karti.

## How it works

### Jaan kar kharab, expected bhi kharab

Happy case sahi input bhejta hai aur 200 maangta hai. Negative case galat input bhejta hai aur 4xx maangta hai. Galat input pe 200 aana success nahi hai. Woh bug hai. Server ne woh cheez accept kar li jise use reject karna chahiye tha. Isliye doosra program 200 aur negative amount pe fail kehta hai. Pass tab hota jab status 400 se 499 ke beech ho. Program woh pass line print nahi karta. Woh fail wali line print karta hai, kyunki sawal yeh hai ki 200 negative amount ko bacha nahi sakta.

4xx family pehle chapter se aati hai. Yahan exact code 400 hai, kyunki validation client ki body pe hai. 404 missing id hai. 401 header hai. 400 field hai. Negative case ko 500 mat banao. Server toota nahi. Client ne kharab amount bheja, aur server ko saaf reject dena chahiye. Crash expected nahi hai. Saaf 400 expected hai.

### Missing aur empty alag rows hain

Missing ka matlab key amount body mein hai hi nahi. Empty ka matlab key hai aur value `""` hai. Dono pe method 400 lautaata hai. Number same hai, code alag hai. `missing` method key ke na hone ka model hai. `empty` method string ki length dekhta hai. Dono ko ek if mein jod doge to ticket yeh nahi kehta ki client ne field chhoda ya khaali string bheji. Fix alag hai. Chhoda hua field form pe add hota hai. Khaali string form pe reject hoti hai, key ke maujood hone ke baad.

Program do lines print karta hai, dono 400. Reader ko lagega farak nahi. Farak methods mein hai, output ke number mein nahi. Isliye prose row ka naam rakhti hai: pehli line missing, doosri empty. Report mein bhi naam likho, sirf 400 nahi. Sirf 400 assert karoge to empty bug missing jaisa dikhega. Developer galat jagah dekhega.

### Negative amount 200 nahi maangta

Amount `-1` zero se chhota hai. Fee ya amount negative nahi hona chahiye. Server 400 de to negative case pass hai. Server 200 de to case fail hai, kyunki expected 4xx tha aur actual 2xx aa gaya. `check` pehle yahi dekhta hai: amount negative hai aur status 200 hai, to fail. Doosri branch 4xx pe pass hai. `main` sirf pehli branch chalata hai. Aap dekhte ho ki green status negative row ko pass nahi banata.

Build kisi server ko call nahi karti. Amount method ke argument hain. Koi host in rows ko accept ya reject nahi karta. Model faisla likhta hai jo aap padh sakte ho. Asli server alag message de sakta hai. Lesson ka status fixed hai, taaki output badle nahi.

Har negative row apna amount laati hai. Missing row key ke bina hai. Empty row khaali string ke saath hai. Negative row `-1` ke saath hai. Teenon ko ek shared amount mat do, warna doosri row pehli ki value padh legi aur aap samajhoge server ne reject kiya, jab asal mein data hi badal gaya tha. Row ka naam report mein likho: missing, empty, ya negative. Sirf 400 teenon ko ek bug bana deta hai. Developer pehle form ka field dekhe ya value ka range, yeh naam ke bina saaf nahi hota.

Happy path ko negative folder mein mat milaao. Happy path 200 maangta hai. Negative path 4xx maangta hai. Ek hi assert dono ko nahi de sakta. Agar aap negative row ko happy method se chalaoge, 400 aate hi woh fail keh dega, kyunki usne 200 maanga tha. Ulta sawal hai. Yahan 400 expected hai. 200 unexpected hai. Program 2 wahi ulta sawal print karta hai: 200 aur `-1` mil kar fail hain. 400 aur `-1` pass hote, aur woh line is page pe chhupi hai taaki aap galat green ko pehle dekho.

| | Missing amount | Empty amount |
| --- | --- | --- |
| Kya hai | Key amount hai hi nahi | Key hai aur value khaali hai |
| Syntax | `missing()` se `400` | `empty("")` se `400` |
| Kab use karo | Jab client field chhod de | Jab client khaali string bheje |
| Speed ya memory | Ek return, koi call nahi | Ek `isEmpty` |
| Common pitfall | Dono ko ek row kehna | 200 ko negative pass maan lena |

Dono rows alag rakho, kyunki number 400 same hai aur fix alag hai. Negative amount pe 200 aaye to fail chuno, kyunki expected 4xx tha.

## Example

Pehla program missing amount aur empty amount chalata hai. Output se pehle guess karo: dono lines kaun sa number hongi.

```java AmountRows.java run
public class AmountRows {
    static int missing() {
        return 400;
    }

    static int empty(String amount) {
        if (amount.isEmpty()) {
            return 400;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a missing amount and an empty amount are different rows, both 400
        System.out.println(missing());
        System.out.println(empty(""));
    }
}
```

**Expected output**

```output
400
400
```

Pehli line missing key hai, isliye 400. Doosri line khaali string hai, isliye 400. Methods alag hain. Number same hai. Build kisi server ko call nahi karti.

Doosra program negative amount pe 200 dekhta hai. Output se pehle guess karo: pass aayega ya fail.

```java NegativeAmount.java run
public class NegativeAmount {
    static String check(int status, int amount) {
        if (amount < 0 && status == 200) {
            return "fail";
        }
        if (amount < 0 && status >= 400 && status <= 499) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // a negative amount must not come back as 200
        System.out.println(check(200, -1));
    }
}
```

**Expected output**

```output
fail
```

Amount `-1` hai aur status 200 hai. Expected 4xx tha, isliye fail. 200 ne kharab input ko pass nahi banaya. 400 aata to wahi method pass kehta. Woh call yahan nahi hai.

Khud try karo. Amount missing ho to kaun sa number aata hai? Amount khaali ho to kaun sa? Server negative amount pe 200 de to result kya hai?

:::answer
Missing pe 400 hai aur empty pe 400 hai. Rows alag hain, number same hai. Negative amount pe 200 ka result fail hai, kyunki expected 4xx tha. Green status is row ko nahi bachata.
:::

## Common mistakes

- Negative case se 200 expect karna, kyunki baaki tests 200 maangte hain.
- Missing amount aur empty amount ko ek row mein jod dena.
- Sirf 400 assert karna aur row ka naam chhod dena.
- Negative amount ke 200 ko pass kehna.
- 400 ko 500 kehna. Validation server crash nahi hai.

## Summary

- **Negative.** Jaan kar kharab request 4xx expect karti hai, 200 nahi.
- **Missing.** Amount key gayab ho to status 400 hai.
- **Empty.** Amount khaali string ho to status 400 hai, aur row alag hai.
- **Fail.** Negative amount pe server 200 de to result fail hai.
- **Model.** Dono programs method se faisla karte hain. Build kisi server ko call nahi karti.

Agla chapter Test Data hai. Wahan har case apni row lata hai, shared naam nahi.

## Practice

1. Missing amount aur empty amount pe kaun se status aate hain, aur rows alag kyun hain?

:::answer
Dono pe 400 aata hai. Missing ka matlab key hai hi nahi. Empty ka matlab key hai aur value khaali string hai. Fix alag hai, isliye row alag hai. Sirf number same hai.
:::

2. Negative amount pe status 200 aaye to result kya hai?

:::answer
Result fail hai. Negative case 4xx maangta hai. 200 ka matlab server ne kharab amount accept kar liya. Woh pass nahi hai. Method pehli branch mein fail lautaati hai.
:::

## Interview Q&A

:::qa
Negative case expected kya rakhta hai?
---
Negative case jaan kar kharab request bhejta hai aur 4xx expect karta hai, 200 nahi. Galat input pe 200 bug hai, kyunki server ne woh cheez accept kar li jise use reject karna chahiye tha. Happy path 200 maangta hai. Negative path reject maangta hai. Dono ko ek expected mat do.
:::

:::qa
Missing amount aur empty amount alag kyun hain jab dono 400 hain?
---
Missing ka matlab key amount body mein hai hi nahi. Empty ka matlab key hai aur value khaali string hai. Number same hai, fix alag hai. Chhoda hua field add hota hai. Khaali string key ke baad reject hoti hai. Sirf 400 likhoge to developer galat jagah dekhega.
:::

:::qa
Negative amount pe 200 fail kyun hai?
---
Amount zero se chhota hai, isliye server ko 4xx dena chahiye. 200 aaye to actual expected se alag hai aur result fail hai. Green status is row ko pass nahi banata. Method yeh tab pass kehti hai jab status 400 se 499 ke beech ho. Woh call is program mein print nahi hoti.
:::

:::qa
Yeh page request kyun nahi bhejti?
---
Build kisi server ko call nahi karti. Amount method ke argument hain. Model woh faisla likhta hai jo har machine pe same rehta hai. Asli host alag message de sakta hai aur output badal jaata. Lesson ka 400 aur fail fixed hain, taaki row ka naam saaf rahe.
:::

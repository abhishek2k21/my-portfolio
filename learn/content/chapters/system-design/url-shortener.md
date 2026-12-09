---
title: URL shortener
slug: url-shortener
section: system-design
description: 100 million codes ke liye base 62 ki lambai 5 hai. Cache hit ek hop hai. Miss do hop hai.
tags: [url, redirect, base62]
template: concept
code: java
---

## Why it matters

Chhota link ek interview ka pehla case hai, kyunki API chhoti hai aur numbers saaf hain. Interviewer short code, redirect, aur storage ka hisaab maangta hai. Asli job mein ek poster pe chhota code hota hai aur click store tak jaata hai. Yeh chapter company ka traffic nahi maanta. Lesson assumption 100 million codes hai. `Base62Length` 5 print karta hai. `RedirectHops` 1 phir 2 print karta hai. Pehla number code ki lambai hai. Doosra hop ki ginti hai.

## Definition

URL shortener ek lamba URL ek chhote code se badalta hai, aur click pe wapas lambe URL pe bhejta hai. Code ka set itna bada hona chahiye ki codes khatam na hon.

Library ka slip number socho. Chhota number card pe chapta hai. Poori kitaab ka naam shelf pe rehta hai. Number se naam milta hai. Number khud kitaab nahi hai.

Chhota example: 100 million codes, alphabet 62, lambai 5. Usse chhoti lambai set mein fit nahi hoti.

## How it works

### Lambai

Alphabet digits, chhote letters, aur bade letters hai. Size 62 hai. Lambai 1 pe 62 codes hain. Lambai 2 pe 62 times 62. Program tab tak 62 se multiply karta hai jab tak space need se chhoti hai, aur har multiply pe lambai ek badhti hai. Need `100_000_000` hai. Chaar se space 14,776,336 hai, jo need se chhota hai. Paanch pe space 916,132,832 hai, jo need se bada hai. Isliye print 5 hai. Yeh collision ka proof nahi hai. Yeh sirf yeh hai ki set ka size need se bada hai. Agar do writers ek hi code chun len, store ko ek ko mana karna padega. Is chapter ka program woh race nahi chalata.

Code random ho ya increment, lambai ka hisaab wahi rehta hai. Random pe collision jaldi dikhti hai jab set bharne lage. Increment pe lambai predictable hai aur koi agla code guess kar sakta hai. Trade-off: random chhupata hai aur reject maangta hai. Increment seedha hai aur guess hota hai.

### Redirect

`RedirectHops` hit pe 1 print karta hai aur miss pe 2. Hit ka matlab code ka lamba URL cache mein hai, isliye sirf cache tak ek hop. Miss pe cache ke baad store tak doosra hop. Program store ka naam nahi jaanta. Woh ginti karta hai. 302 redirect client ko lambe URL pe bhejta hai. Woh teesra network hop ho sakta hai, client se destination tak, aur yeh program use nahi ginata. Yahan hop service ke andar hai: cache, aur cache plus store.

API do calls hai. `POST /links` body mein lamba URL leta hai aur code return karta hai. `GET /{code}` 302 aur `Location` deta hai. Code 5 characters ka lesson size hai, path ka hissa. Data model ek row hai: code, long URL. User id is chapter mein nahi hai. Analytics baad ka column hai. Use pehli row mein mat jodo, warna har click ek write ban jaata hai aur read path bhaari ho jaata hai.

:::diagram
title: A short code finds the long URL
caption: The client asks with the code. A hit answers from the cache. A miss also reads the store, then the client is sent to the long URL.
lane: client | redirect | cache
lane: redirect | store
:::

| | random code | increment |
| --- | --- | --- |
| Kya hai | Koi bhi khaali code | Agla number, base 62 mein |
| Syntax | Reject jab code pehle se ho | Store ka counter |
| Kab use karo | Jab agla code chhupana ho | Jab guess theek ho |
| Speed ya memory | Retry, collision pe | Ek counter, garam ho sakta hai |
| Common pitfall | Set bharne pe retry badhna | Public counter se agla code guess |

Kaun sa chunoon? Is lesson mein lambai 5 dono pe kaafi hai, 100 million ke assumption pe. Public poster pe random behtar hai, kyunki increment agla code bata deta hai. Andar ke admin link pe increment chalega.

## Example

Pehle lambai. Phir hops. Guess: 5, phir 1 aur 2.

```java Base62Length.java run
public class Base62Length {
    public static void main(String[] args) {
        // lesson assumption: 100 million codes, alphabet size 62
        long need = 100_000_000L;
        long space = 1;
        int len = 0;
        while (space < need) {
            space *= 62;
            len++;
        }
        System.out.println(len);
    }
}
```

**Expected output**

```output
5
```

```java RedirectHops.java run
public class RedirectHops {
    public static void main(String[] args) {
        // a cache hit is one hop; a miss also asks the store
        int hit = 1;
        int miss = hit + 1;
        System.out.println(hit);
        System.out.println(miss);
    }
}
```

**Expected output**

```output
1
2
```

62 ki chaar powers 14,776,336 deti hain, jo 100 million se chhota hai, isliye loop ek aur baar chalta hai. Paanchvi power need se badi hai, lambai 5 hai. Hit 1 hai. Miss usme store ka hop jodta hai, 2. Client se destination tak ka redirect is ginti mein nahi hai.

Khud try karo. Need 10 million ho to lambai kya hogi?

:::answer
62 ki chaar powers lagbhag 14.8 million hain, jo 10 million se badi hain. Loop chaar pe rukega. Lambai 4 hogi. 100 million wala 5 is naye need pe kaam nahi karta.
:::

## Common mistakes

- 62 ki chaar lambai ko 100 million ke liye kaafi kehna. Space chhoti padti hai.
- 5 ko kisi product ki lambai kehna. Yeh lesson assumption ka result hai.
- Hit aur miss ko ek hi hop maanna. Miss store tak jaata hai.
- Har click ko long URL ki row pe write karna. Read path bhaari ho jaata hai.
- Increment code ko private maanna. Agli value guess hoti hai.
- Diagram mein client, redirect, cache, aur store ko ek box bana dena.

## Summary

- **Lambai 5.** 100 million codes, alphabet 62, chaar lambai chhoti padti hai.
- **Space.** Paanch pe 916,132,832 codes hain, need se zyada.
- **Hop.** Cache hit 1 hai. Miss 2 hai, kyunki store bhi pucha jaata hai.
- **API.** POST code banata hai. GET 302 se lambe URL pe bhejta hai.
- **Assumption.** Need badlo to lambai badlegi. 5 ko yaad mat rakho.

Agla maujood chapter cache ke hit aur miss ko aur andar se dekhega.

## Practice

1. `Base62Length` 4 kyun nahi hai?

:::answer
62 to the power 4 is 14776336, jo 100 million se chhota hai. Loop tab tak chalta hai jab tak space need se chhoti hai, isliye lambai 5 tak jaati hai.
:::

2. `RedirectHops` ki doosri line 2 kyun hai?

:::answer
Miss cache ke baad store se bhi padhta hai. Hit sirf cache hai, 1. Miss usme ek hop jodta hai. Client ka aakhri redirect is ginti mein nahi hai.
:::

## Interview Q&A

:::qa
Short code ki lambai kaise nikaalte ho?
---
Alphabet size 62 hai. Need lesson assumption hai, yahan 100 million. Base62Length space ko 62 se tab tak gunata hai jab tak woh need se chhoti hai. Chaar pe space lagbhag 14.8 million hai, chhoti. Paanch pe 916 million se zyada hai. Print 5 hai. Yeh collision impossible nahi banata. Yeh sirf set ko need se bada banata hai.
:::

:::qa
Random code aur increment mein kya haarta hai?
---
Random agla code chhupata hai aur collision pe reject maangta hai. Jab set bharne lage, retry badhti hai. Increment ek counter hai, seedha, aur public value se agla code guess hota hai. Lambai 5 dono pe is need ke liye kaafi hai. Public poster pe random. Andar ke link pe increment chal sakta hai.
:::

:::qa
Redirect pe cache kyun hai?
---
Har click store tak jaaye to read path garam ho jaata hai. RedirectHops hit ko 1 hop aur miss ko 2 ginata hai. Cache purana URL dikha sakta hai agar long URL badla ho. TTL wahi trade-off hai jo pichhle chapter ne stale window se dikhaya. Analytics ko isi read pe mat likho.
:::

:::qa
Data model mein pehli row kya rakhti hai?
---
Code aur long URL. User id aur click count baad ke columns hain. Click count har GET pe write ban jaata hai aur redirect ko dheema karta hai. Use alag stream mein bhejo, is row mein nahi. GET 302 aur Location header deta hai. POST naya code deta hai.
:::

:::qa
100 million kahan se aaya?
---
Woh lesson assumption hai, program ke comment mein. Kisi company ka naapa hua count nahi. Need 10 million karo to 62 ki chaar powers kaafi hain, lambai 4. Jo 5 ko bina need ke yaad kare, agla assumption pe galat hoga.
:::

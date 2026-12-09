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

Chhota link ek interview ka pehla case hai. API chhoti hai aur numbers saaf hain. Interviewer short code, redirect, aur storage ka hisaab maangta hai. Asli job mein ek poster pe chhota code hota hai. Click store tak jaata hai. Yeh chapter company ka traffic nahi maanta. Lesson assumption 100 million codes hai. `Base62Length` 5 print karta hai. `RedirectHops` 1 phir 2 print karta hai. Pehla number code ki lambai hai. Doosra hop ki ginti hai.

## Definition

URL shortener ek lamba URL ek chhote code se badalta hai. Click pe wapas lambe URL pe bhejta hai. Code ka set itna bada hona chahiye ki codes khatam na hon.

Alphabet digits, chhote letters, aur bade letters hai. Size 62 hai. Lambai tab tak badhti hai jab tak set need se chhota hai. Is lesson ki need 100 million hai. Program 5 print karta hai. Usse chhoti lambai set mein fit nahi hoti.

Chhota hisaab do hisse ka hai. Lambai 5 code ke characters hain. Redirect pe cache hit 1 hop hai. Miss 2 hop hai, kyunki store bhi pucha jaata hai. Yeh company ka traffic nahi hai.

## How it works

### Lambai

Lambai 1 pe 62 codes hain. Lambai 2 pe 62 guna 62. Program tab tak 62 se multiply karta hai jab tak space need se chhoti hai. Har multiply pe lambai ek badhti hai. Need `100_000_000` hai. Chaar pe space 14,776,336 hai. Yeh 100 million se chhota hai. Paanch pe space 916,132,832 hai. Yeh need se bada hai. Isliye print 5 hai. 14,776,336 ko 14776336 bhi likh sakte ho. Wahi number hai.

Yeh collision ka proof nahi hai. Yeh sirf yeh hai ki set ka size need se bada hai. Agar do writers ek hi code chun len, store ko ek ko mana karna padega. Is chapter ka program woh race nahi chalata.

Code random ho ya increment, lambai ka hisaab wahi rehta hai. Random pe collision jaldi dikhti hai jab set bharne lage. Increment pe lambai predictable hai. Koi agla code guess kar sakta hai. Trade-off yeh hai. Random chhupata hai aur reject maangta hai. Increment seedha hai aur guess hota hai. Lambai 5 dono pe is need ke liye kaafi hai.

### Redirect

`RedirectHops` hit pe 1 print karta hai. Miss pe 2. Hit ka matlab code ka lamba URL cache mein hai. Sirf cache tak ek hop. Miss pe cache ke baad store tak doosra hop. Program store ka naam nahi jaanta. Woh ginti karta hai. 302 redirect client ko lambe URL pe bhejta hai. Woh teesra network hop ho sakta hai, client se destination tak. Yeh program use nahi ginata. Yahan hop service ke andar hai. Cache, aur cache plus store.

API do calls hai. `POST /links` body mein lamba URL leta hai aur code return karta hai. `GET /{code}` 302 aur `Location` deta hai. Code 5 characters ka lesson size hai. Path ka hissa. Data model ek row hai. Code, long URL. User id is chapter mein nahi hai. Analytics baad ka column hai. Use pehli row mein mat jodo. Warna har click ek write ban jaata hai aur read path bhaari ho jaata hai.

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

Kaun sa chunoon? Is lesson mein lambai 5 dono pe kaafi hai, 100 million ke assumption pe. Public poster pe random sahi hai, kyunki increment agla code bata deta hai. Andar ke admin link pe increment chalega. Need 10 million karo to chaar lambai kaafi ho jaati hai. 62 ki chaar powers lagbhag 14.8 million hain. Woh 10 million se badi hain. 100 million wala 5 us naye need pe kaam nahi karta.

## Example

Pehle lambai. Phir hops. Guess 5 hai, phir 1 aur 2.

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

62 ki chaar powers 14,776,336 deti hain. Yeh 14776336 hai. 100 million se chhota hai, isliye loop ek aur baar chalta hai. Paanchvi power 916,132,832 hai. Need se badi hai. Lambai 5 hai. Hit 1 hai. Miss usme store ka hop jodta hai. 2. Client se destination tak ka 302 is ginti mein nahi hai. Diagram mein client, redirect, cache, aur store alag boxes hain. Unhe ek box mat banao.

Khud try karo. Need 10 million ho to lambai kya hogi?

:::answer
62 ki chaar powers lagbhag 14.8 million hain, jo 10 million se badi hain. Loop chaar pe rukega. Lambai 4 hogi. 100 million wala 5 is naye need pe kaam nahi karta.
:::

## Common mistakes

- 62 ki chaar lambai ko 100 million ke liye kaafi kehna. Space 14,776,336 chhoti padti hai.
- 5 ko kisi product ki lambai kehna. Yeh lesson assumption ka result hai. Need 10 million pe lambai 4 hai.
- Hit aur miss ko ek hi hop maanna. Miss store tak jaata hai. Print 1 phir 2 hai.
- Har click ko long URL ki row pe write karna. Read path bhaari ho jaata hai. Analytics alag stream mein jaaye.
- Increment code ko private maanna. Agli value guess hoti hai. Public counter se agla code dikhta hai.
- Diagram mein client, redirect, cache, aur store ko ek box bana dena. Hit aur miss alag raste hain.

## Summary

- Lambai 5, 100 million codes aur alphabet 62 pe. Chaar lambai ki space 14,776,336 chhoti padti hai.
- Paanch pe 916,132,832 codes hain, need se zyada. Yeh collision impossible nahi banata. Set ko need se bada banata hai.
- Cache hit 1 hop hai. Miss 2 hop hai, kyunki store bhi pucha jaata hai. Client ka 302 is ginti mein nahi hai.
- POST `/links` code banata hai. GET `/{code}` 302 aur Location se lambe URL pe bhejta hai.
- Need badlo to lambai badlegi. 10 million pe lambai 4 hai. 5 ko yaad mat rakho.

Agla maujood chapter copy ke hit aur miss ko TTL aur delete se dekhega. Yahan hop ki ginti thi. Wahan tick ki ginti hogi.

## Practice

1. `Base62Length` 4 kyun nahi hai?

:::answer
62 to the power 4 is 14776336, jo 100 million se chhota hai. Wahi space 14,776,336 hai. Loop tab tak chalta hai jab tak space need se chhoti hai, isliye lambai 5 tak jaati hai. Paanch pe 916,132,832 need se bada hai.
:::

2. `RedirectHops` ki doosri line 2 kyun hai?

:::answer
Miss cache ke baad store se bhi padhta hai. Hit sirf cache hai, 1. Miss usme ek hop jodta hai. Client ka aakhri 302 is ginti mein nahi hai. Woh destination tak ka alag hop hai.
:::

## Interview Q&A

:::qa
Short code ki lambai kaise nikaalte ho?
---
Alphabet size 62 hai. Need lesson assumption hai, yahan 100 million, ya `100_000_000`. Base62Length space ko 62 se tab tak gunata hai jab tak woh need se chhoti hai. Chaar pe space 14,776,336 hai, jo 14776336 hai, chhoti. Paanch pe 916,132,832 hai, 916 million se zyada. Print 5 hai. Yeh collision impossible nahi banata. Yeh sirf set ko need se bada banata hai.
:::

:::qa
Random code aur increment mein kya haarta hai?
---
Random agla code chhupata hai aur collision pe reject maangta hai. Jab set bharne lage, retry badhti hai. Increment ek counter hai, seedha, aur public value se agla code guess hota hai. Lambai 5 dono pe is need ke liye kaafi hai. Public poster pe random. Andar ke link pe increment chal sakta hai. Counter garam ho sakta hai.
:::

:::qa
Redirect pe cache kyun hai?
---
Har click store tak jaaye to read path garam ho jaata hai. RedirectHops hit ko 1 hop aur miss ko 2 ginata hai. Cache purana URL dikha sakta hai agar long URL badla ho. TTL wahi trade-off hai jo pichhle chapter ne stale window se dikhaya. Analytics ko isi read pe mat likho. 302 client ko destination bhejta hai, aur woh hop is ginti mein nahi hai.
:::

:::qa
Data model mein pehli row kya rakhti hai?
---
Code aur long URL. User id aur click count baad ke columns hain. Click count har GET pe write ban jaata hai aur redirect ko dheema karta hai. Use alag stream mein bhejo, is row mein nahi. GET 302 aur Location header deta hai. POST `/links` naya code deta hai. Code 5 characters ka lesson size hai.
:::

:::qa
100 million kahan se aaya?
---
Woh lesson assumption hai, program ke comment mein. Kisi company ka naapa hua count nahi. Need `100_000_000` hai. Need 10 million karo to 62 ki chaar powers kaafi hain, lagbhag 14.8 million, lambai 4. Jo 5 ko bina need ke yaad kare, agla assumption pe galat hoga. Paanch sirf tab hai jab need 100 million ho.
:::

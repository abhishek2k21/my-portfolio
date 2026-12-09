---
title: Rate limiter kahan rakho
slug: rate-limiter-design
section: system-design
description: Chaar machines apna limit rakhein to caller 40 paata hai. Ek shared counter pe limit 10 rehta hai. Algorithm wahi token bucket hai.
tags: [rate-limit, token-bucket, placement]
template: concept
code: java
---

## Why it matters

Rate limit likh kar log har machine pe alag counter rakh dete hain. Load balancer caller ko idhar udhar bhejta hai, aur limit guna ho jaata hai. Is lesson mein 4 machines aur 10 per machine se caller 40 paata hai. Ek shared counter 10 rakhta hai. Algorithm token bucket hi hai, jo pehle chapter mein tha. Asli job mein yahi bug hota hai: limit tests mein pass, production mein chaar guna.

## Definition

Local limiter har machine ka apna counter hai. Shared limiter ek counter hai jise sab machines poochti hain. Dono token bucket hi hain. Farq jagah ka hai.

Mess socho. Har counter apni plates ginne lage to ek student chaar baar kha lega. Ek shared slate pe das plates ke baad band.

Chhota example: 4 guna 10 = 40. Shared = 10.

## How it works

Point 1. LocalLimit 40 print karta hai. 4 machines hain aur har ek 10 allow karti hai, isliye hopping caller 40 paata hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 2. SharedLimit 10 print karta hai. Ek shared counter hai, machine koi bhi ho. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 3. Algorithm naya nahi hai. Token bucket pehle chapter mein hai. Yahan sawal hai counter kahan rehta hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 4. 40 aur 10 allowed calls ki ginti hai, milliseconds nahi. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 5. Local counter tab theek hai jab ek caller ek hi machine pe chipka rahe. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 6. Load balancer caller ko machines pe baant de to local counter limit ko 4 se guna kar deta hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 7. Shared counter ek extra hop hai. Is lesson mein woh hop ki ginti nahi, allowed calls ki ginti hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 8. 4 aur 10 lesson inputs hain. Inhe company ki quota mat kaho. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

| | local counter | shared counter |
| --- | --- | --- |
| Kya hai | Har machine apna 10 | Ek counter sabke liye |
| Syntax | LocalLimit | SharedLimit |
| Kab use karo | Jab caller ek machine pe rahe | Jab caller machines pe bikharta hai |
| Speed ya memory | 4 guna 10 = 40 | 10, machine se free |
| Common pitfall | 40 ko asli limit kehna | Naya algorithm bana dena |

:::diagram
title: A shared counter keeps one limit
caption: Four local counters would allow forty calls. One shared counter allows ten, no matter which machine the caller hits.
lane: caller | four machines | shared counter
:::

Kaun sa chunoon? Caller ek machine pe rahe to local 10 kaafi hai. Caller bikharta hai to shared counter, warna limit 40 ho jaata hai. Token bucket wahi hai. Machines 2 ho jayein to local print 20 ho jaata hai, shared 10 rehta hai. 40 ko us naye input pe mat chipkao.

## Example

Local counter hopping caller ko 40 deta hai. Shared counter 10 deta hai.

```java LocalLimit.java run
public class LocalLimit {
    public static void main(String[] args) {
        // four machines each allow 10, so a hopping caller gets 40
        int machines = 4;
        int each = 10;
        System.out.println(machines * each);
    }
}
```

**Expected output**

```output
40
```

```java SharedLimit.java run
public class SharedLimit {
    public static void main(String[] args) {
        // one shared counter allows 10 no matter which machine is asked
        int shared = 10;
        System.out.println(shared);
    }
}
```

**Expected output**

```output
10
```


40 allowed calls hain jab counter local ho. 10 jab counter shared ho. Yeh milliseconds nahi hain.

Khud try karo. Machines 2 hon aur each 10 ho to local print kya hoga?

:::answer
20. 2 guna 10. 4 machines wala 40 is input pe galat hai. Shared tab bhi 10 hai, kyunki counter ek hai. Token bucket naya nahi hai.
:::

## Common mistakes

- 40 ko asli limit kehna jab counter local ho.
- Naya algorithm bana dena. Token bucket pehle se hai.
- 40 ya 10 ko milliseconds kehna.
- Shared counter ko company ki quota kehna.
- Caller ke sticky hone ki jaanch kiye bina local rakh dena.
- Limit ko har service pe alag se dohra dena bina placement ke.

## Summary

- **Local.** 4 machines guna 10 = 40 allowed calls.
- **Shared.** Ek counter, print 10, machine koi bhi ho.
- **Algorithm.** Token bucket wahi hai. Naya mat banao.
- **Unit.** 40 aur 10 calls hain, time nahi.
- **Placement.** Caller bikharta hai to counter share karo.

## Practice

1. 2 machines aur each 10 pe local print kya hai?

:::answer
20. 2 guna 10. 4 machines wala 40 is input pe galat hai. Shared counter 10 hi rehta hai.
:::

2. Algorithm badla kyun nahi?

:::answer
Token bucket pehle chapter mein hai. Yahan sawal hai counter local hai ya shared. Local 40 deta hai, shared 10. Dono calls ki ginti hain.
:::

## Interview Q&A

:::qa
Local limit 40 kyun ho jaata hai?
---
4 machines hain aur har ek 10 allow karti hai. Hopping caller har machine se 10 le leta hai, isliye 40. Yeh milliseconds nahi hai. Load balancer caller ko ek machine pe chipkaye bina local counter galat limit dikhata hai.
:::

:::qa
Shared counter kya badalta hai?
---
Ek counter sab machines ke liye hai, isliye print 10 hai. Machine kaun si hai, farq nahi padta. Algorithm token bucket hi rehta hai. Naya formula mat banao. 10 calls hain, time nahi.
:::

:::qa
Sticky caller pe local theek kab hai?
---
Jab wahi caller wahi machine pe rahe. Tab uska counter 10 se aage nahi badhta. Jaise hi load balancer use doosri machine pe bheje, local counters jud kar 40 ho jaate hain. Placement pehle check karo.
:::

:::qa
40 ko quota kyun nahi kehte?
---
Woh 4 guna 10 hai, lesson assumption. Company ki quota is print se prove nahi hoti. Machines 2 karo to local 20 ho jaata hai. Shared 10 tab bhi rehta hai. Inputs bolo, phir number.
:::

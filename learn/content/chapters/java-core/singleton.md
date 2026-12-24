---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "Eager Singleton ek static field hai jo class load pe ek shared object banati hai. Tests usi state ko dekhte hain."
tags: ["singleton", "static", "test"]
code: java
template: concept
---

## Why it matters

Agar do tests ko alag-alag objects chahiye, to pehle test ka badla hua data doosre test ko nahi dikhna chahiye. Eager Singleton ek hi shared object banata hai aur har call par wahi reference return karta hai, isliye agar Test A label `desk` set karta hai, to Test B ko bhi wahi `desk` dikhta hai. Asli job mein shared singleton tabhi kaam aata hai jab problem sach mein sirf ek instance maangti ho aur tests us state ko cleanly reset karna jaante hon.

## Definition

Eager Singleton ek aisa shared object hai jo class initialize hote hi turant ban jaata hai. English mein ise eager singleton kehte hain. Isme ek `static` field class load hote waqt `new` chalati hai, aur `get()` method baad mein hamesha wahi ek object return karta hai bina dobara `new` kiye. Constructor `private` rakha jaata hai taaki bahar se koi doosra object na bana sake. Chhota example: `id()` ko do baar call karne par dono lines `desk` aati hain kyunki object ek hi hai.

## How it works

### Class load par field new karti hai

JVM kisi class ko tab initialize karta hai jab program use pehli baar use karta hai, aur usi waqt `get()` return karne se pehle `static` field ka initializer chal jaata hai. Eager ka matlab yahi hai: object pehli call ka intezaar karke method ke andar nahi banta, balki class load hone ke dauran hi ban chuka hota hai. Is page par field `private static final Desk ONE = new Desk()` hai, aur `get()` sirf `ONE` return karta hai.

Agar program `Desk` ko kabhi use hi na kare, to class initialize nahi hoti. Lekin jaise hi koi test `Desk` ko touch karta hai, woh ek object poore JVM process ke liye ban jaata hai aur aage ke sabhi tests usi ko dekhte hain. (Lazy singleton, jo pehli `get()` call ke andar `new` karta hai, is page par nahi dikhaya gaya hai.)

### Private constructor doosra new rokta hai

Constructor `private` hone ki wajah se koi doosri class `new Desk()` nahi likh sakti. Agar yeh lock na ho, to koi bhi `new` karke doosra object bana dega aur single instance ki guarantee toot jayegi. Kyunki `get()` hi akela rasta hai, dono programs usi se object lete hain: pehla program label set karke padhta hai, aur doosra `id()` ko do baar padhta hai.

`id()` hamesha fixed word `"desk"` return karta hai, koi identity hash nahi, kyunki hash har run par badalta hai jabki `"desk"` output ko predictable rakhta hai. Sharing ka asli saboot pehle program mein hai: pehli call `setLabel("desk")` karti hai aur doosri call `label()` padh kar `desk` print karti hai—jabki alag object hota to usme khaali string milti.

### Tests state share karte hain

Hidden global ka matlab hai ki koi bhi method bina parameter ke is object ko badal sakta hai. Agar Test A field badalta hai, to Test B bhi wahi badli hui value padhta hai bhale hi usne kuch set na kiya ho, jisse tests independent nahi rehte. Parameter ke zariye object pass karna zyada saaf hota hai kyunki har test apna khud ka `Desk` laata hai. Eager Singleton sirf tab use karein jab sach mein ek hi instance chahiye ho aur tests reset karna jaante hon—sirf bada naam dekh kar ise use na karein.

Ek object kai copies ke muqable kam memory leta hai, lekin yeh singleton chunne ki wajah nahi hai, aur na hi `get()` isse zyada tez ho jaata hai. Asli mudda shared state ka hai, isliye naye code mein jab har test ko alag state chahiye ho to object ko parameter ki tarah pass karein.

| | Eager Singleton | Har caller ka naya object |
| --- | --- | --- |
| Kya hai | Ek shared object, class initialize pe `static` field mein | Har call `new` kare aur apni field rakhe |
| Syntax | `private static final` field aur `get` | Parameter se aaya hua object |
| Kab use karo | Sach mein ek instance ho, aur tests reset jaante hon | Har test ko alag label chahiye |
| Speed ya memory | Ek object kam memory leta hai. Yeh wajah nahi. `get` tez nahi ho jaata | Ek object per test. State alag rehti hai |
| Common pitfall | Test A ki field Test B ko dikh jaaye | Bhool kar static field chhod dena |

Kaun sa use karein? Jab tests ko alag state chahiye ho, to har caller ko naya object pass karein kyunki shared field doosre test mein leak hoti hai. Eager Singleton sirf tab chuno jab sach mein ek hi instance chahiye ho aur state reset karne ka tarika likha ho.

## Example

Pehli call label likhti hai. Output se pehle guess karo: doosri call `desk` padhegi ya khali string?

```java SharedDesk.java run
public class SharedDesk {
    public static void main(String[] args) {
        // one static object: the write is visible on the next call
        Desk.get().setLabel("desk");
        System.out.println(Desk.get().label());
    }
}

class Desk {
    private static final Desk ONE = new Desk();
    private String label = "";

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    void setLabel(String label) {
        this.label = label;
    }

    String label() {
        return label;
    }
}
```

**Expected output**

```output
desk
```

`setLabel("desk")` usi object pe likhta hai jo `static` field ne class initialize pe banaya. Doosri `get` wahi reference deti hai, isliye `label` `desk` hai. Khali string tab milti jab doosra object hota. Yahan doosra object hai hi nahi. Constructor `private` hai aur `get` `new` nahi karta.

Doosra program id do baar maangta hai. Output se pehle guess karo: dono lines kaun sa word hongi?

```java DeskId.java run
public class DeskId {
    public static void main(String[] args) {
        // two calls return the same object, so both lines are the word desk
        System.out.println(Desk.get().id());
        System.out.println(Desk.get().id());
    }
}

class Desk {
    private static final Desk ONE = new Desk();

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    String id() {
        return "desk";
    }
}
```

**Expected output**

```output
desk
desk
```

Pehli line `desk` hai. Doosri line bhi `desk` hai. `id` fixed word deti hai, aur dono calls ek hi object pe jaati hain kyunki `get` `ONE` return karta hai. Yeh hash nahi hai. Hash har run badalta, isliye word `desk` print hota hai.

Khud try karo. Do alag `new Desk()` hote, aur pehla label `desk` likhta, to doosra `label` kya padhta? Is page pe woh `new` kyun compile nahi hota?

:::answer
Alag object ki field khali rehti, isliye doosra `label` khali string hota. Is page pe `new Desk()` doosri class se compile nahi hota, kyunki constructor `private` hai. `get` wahi `ONE` deta hai jo field initializer ne banaya. Isliye pehla program `desk` padhta hai.
:::

## Common mistakes

- Eager Singleton isliye lagana kyunki naam bada hai, phir tests ek state share karte hain.
- Ise tez kehna. Ek object kam memory le sakta hai, aur woh wajah nahi hai.
- Constructor ko public chhod dena, taaki koi doosra `new` kar le.
- `get` ke andar dobara `new` likh dena, phir har call alag object de.
- Identity hash print karna. Woh har run badalta hai. Is page ka word `desk` fixed hai.

## Summary

- **Class load.** `static` field class initialize pe `new` karti hai, aur `get` wahi object return karta hai.
- **Ek object.** Do `id` calls dono `desk` deti hain, kyunki reference ek hai.
- **Shared state.** Pehli call label `desk` likhti hai aur doosri call wahi padhti hai. Tests alag nahi rehte.
- **Private.** Constructor `private` hai, isliye doosra `new Desk()` compile nahi hota.
- **Speed nahi.** Kam memory wajah nahi hai. Sawal yeh hai ki tests state share karte hain.

Agla chapter Observer hai, jahan ek drop do subscribers ko `mail` aur `sms` batata hai.

## Practice

1. `SharedDesk` kya print karta hai, aur doosri call khali string kyun nahi padhti?

:::answer
Print `desk` hai. Pehli `get` label likhti hai. Doosri `get` wahi object deti hai, kyunki `static` field ne ek hi `Desk` banaya tha. Khali string tab milti jab naya object apni field lekar aata. Yahan `get` `new` nahi karta.
:::

2. `DeskId` ki dono lines kya hain, aur yeh tez hone ka saboot kyun nahi hai?

:::answer
Dono lines `desk` hain. `id` fixed word deti hai aur dono calls `ONE` pe jaati hain. Ek object kam memory le sakta hai, par yeh program speed nahi napta. Sawal yeh hai ki wahi reference wapas aata hai. Tests isi wajah se state share karte hain.
:::

## Interview Q&A

:::qa
Eager Singleton kab banta hai, aur get kya karta hai?
---
JVM class ko pehli use pe initialize karta hai. static field ka new usi waqt chalta hai, get return karne se pehle. get sirf wahi object return karta hai. Woh andar new nahi karta. Is page pe field private static final hai aur constructor private hai, isliye doosra object bahar se nahi banta.
:::

:::qa
Do tests is object se kya nuksaan lete hain?
---
Test A setLabel se desk likhta hai. Test B label padhta hai aur wahi desk dekhta hai, chahe usne likha na ho. Dono ek hidden global share karte hain, kyunki koi bhi method object ko bina parameter ke chhoo sakta hai. Alag state chahiye to har test ko apna object do. Reset tab likho jab ek instance sach mein maanga ho.
:::

:::qa
Do id calls desk kyun deti hain, aur hash kyun nahi?
---
id hamesha word desk return karti hai, aur get dono baar ONE return karta hai. Isliye DeskId ki dono lines desk hain. Identity hash har run badalta hai, isliye use print nahi karte. Fixed word output fence ko stable rakhta hai. Shared hone ka doosra saboot SharedDesk hai, jahan likhi hui label agli call ko dikhti hai.
:::

:::qa
Kam memory ise chunne ki wajah kyun nahi hai?
---
Ek object kai copies se kam memory leta hai. Woh fact hai, wajah nahi. get isliye tez nahi ho jaata ki object pehle se pada hai. Tests state share karte hain, aur wahi nuksaan hai. Naye code mein object parameter se pass karo jab har test ko alag label chahiye. Eager Singleton tab lo jab ek instance sach mein ho aur tests reset jaante hon.
:::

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

Do tests agar alag object maangen, to pehla test jo field badalta hai woh doosre test ko nahi dikhna chahiye. Eager Singleton ek hi object banata hai aur har call wahi reference deti hai. Test A label `desk` likhta hai. Test B wahi object padhta hai. Asli job mein shared desk tab kaam aati hai jab problem sach mein ek instance maange, aur tests us state ko reset karna jaante hon.

## Definition

Eager Singleton ek shared object hai jo class initialize hote hi ban jaata hai. English mein is shape ko eager singleton kehte hain. Yeh ek `static` field hai jisme `new` class ke load pe likha hota hai. `get` baad mein wahi object return karta hai. Woh dobara `new` nahi karta. Constructor private rehta hai, taaki doosra object bahar se na bane. Chhota example: do calls `id` padhti hain aur dono lines `desk` hain, kyunki object ek hai.

## How it works

### Class load pe field new karti hai

JVM class ko pehli baar use karte waqt initialize karta hai. Us waqt `static` field ka initializer chalta hai, `get` return karne se pehle. Eager ka matlab yahi hai. Object pehli call ka intezaar karke method ke andar nahi banta. Woh class ki taiyari mein ban chuka hota hai. Is page pe field `private static final Desk ONE = new Desk()` hai. `get` sirf `ONE` return karta hai.

Agar program `Desk` ka naam kabhi na le, to class initialize nahi hoti. Jis pal koi test `Desk` ko chhuta hai, us pal se woh ek object us JVM process mein rehta hai. Baad ke tests usi ko dekhte hain. Lazy form, jo pehli `get` ke andar `new` kare, is page pe nahi hai. Yahan initializer hi object banata hai.

### Private constructor doosra new rokta hai

Constructor `private` hai, isliye doosri class `new Desk()` nahi likh sakti. Bina us lock ke koi bhi `new` doosra object bana deta, aur `static` field ka wada toot jaata hai. `get` hi ek darwaza hai. Dono programs usi darwaze se aate hain. Pehla program label likhta hai aur agli call use padhti hai. Doosra program `id` do baar padhta hai.

`id` method hamesha word `desk` return karti hai. Do lines `desk` hain. Yeh word identity hash nahi hai. Hash har run badalta hai, isliye yahan print nahi hota. Word fixed hai, taaki output fence same rahe. Shared hone ka saboot pehle program mein hai: pehli call `setLabel("desk")` karti hai, doosri call `label` padhti hai, aur print `desk` hai. Alag object hota to doosri call khali string padhti, kyunki naya object apni field khali lekar aata.

### Tests state share karte hain

Hidden global ka matlab hai koi bhi method is object ko bina parameter ke chhoo sakta hai. Test A field badalta hai. Test B wahi field padhta hai, chahe usne label maanga na ho. Dono tests independent nahi rehte. Parameter wala object isliye seedha hai kyunki har test apna `Desk` lekar aata hai aur doosre ki field nahi dekhta. Eager Singleton tab lo jab problem sach mein ek instance maange aur tests reset jaante hon. Naam bada hai, yeh wajah nahi.

Ek object kai copies se kam memory leta hai. Yeh saving wajah nahi hai. `get` tez nahi ho jaata isliye ki object pehle se pada hai. Speed yahan sawal nahi. Sawal shared state hai. Naye code mein object pass karo jab har test ko alag label chahiye.

| | Eager Singleton | Har caller ka naya object |
| --- | --- | --- |
| Kya hai | Ek shared object, class initialize pe `static` field mein | Har call `new` kare aur apni field rakhe |
| Syntax | `private static final` field aur `get` | Parameter se aaya hua object |
| Kab use karo | Sach mein ek instance ho, aur tests reset jaante hon | Har test ko alag label chahiye |
| Speed ya memory | Ek object kam memory leta hai. Yeh wajah nahi. `get` tez nahi ho jaata | Ek object per test. State alag rehti hai |
| Common pitfall | Test A ki field Test B ko dikh jaaye | Bhool kar static field chhod dena |

Kaun sa chunoon? Alag test state chahiye to har caller ko naya object do, kyunki shared field doosre test mein leak karti hai. Eager Singleton tab chuno jab ek instance sach mein maanga ho aur reset likha ho.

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

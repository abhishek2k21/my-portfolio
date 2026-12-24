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

Pehla program `Desk.get()` ke zariye label likhta hai aur agli call par use padhta hai. Output dekhne se pehle guess karein ki doosri call `desk` padhegi ya khaali string.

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

`setLabel("desk")` usi ek `Desk` instance ko update karta hai jo class load hone par `static` field ne banaya tha. Kyunki `Desk.get()` hamesha wahi `ONE` reference return karta hai—dobara `new` nahi karta, aur constructor `private` hai—isliye doosri call par khaali string ke bajay `desk` milta hai.

Doosra program `Desk.get().id()` ko do baar call karta hai. Guess karein ki dono lines kya print hongi.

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

Dono lines `desk` print karti hain kyunki `id()` fixed string `"desk"` return karta hai aur dono calls ek hi `ONE` instance par jaati hain. Identity hash ke bajay fixed word use karne se output har run mein ek jaisa rehta hai.

Khud try karo: agar do alag `new Desk()` objects hote aur pehla label `desk` set karta, to doosre object ka `label()` kya return karta, aur yahan `Desk` ke bahar `new Desk()` compile kyun nahi hoga?

:::answer
Alag `Desk` instance ka apna khaali `label` field hota, isliye woh `""` return karta. Yahan kisi doosri class se `new Desk()` likhne par code compile nahi hota kyunki constructor `private` hai, jisse sabhi callers ko `Desk.get()` use karna padta hai jo hamesha `ONE` deta hai. Isi wajah se `SharedDesk` `desk` print karta hai.
:::

## Common mistakes

- Sirf pattern ka naam dekh kar Eager Singleton laga dena, jisse tests ek doosre mein shared state leak karne lagte hain.
- Yeh maanna ki singleton tez hota hai kyunki object pehle se bana hai; ek copy se thodi memory bachna mutable global state share karne ki wajah nahi hai.
- Constructor ko `public` chhod dena, jisse bahar ka code `new` karke doosra object bana sake.
- `static` field return karne ke bajay `get()` ke andar dubara `new` likh dena, jisse har call par naya object ban jaaye.
- Examples ya tests mein identity hash print karna, jo har run mein badal jaata hai—jabki yahan fixed `"desk"` word use hua hai.

## Summary

- **Eager creation.** Class load hote hi `static` field `new` chalati hai, aur `get()` hamesha wahi ek `ONE` instance return karta hai.
- **Ek hi instance.** `id()` ko do baar call karne par dono baar usi shared object se `desk` print hota hai.
- **Shared test state.** Ek call par `label` ko `desk` set karne par agli calls ko bhi wahi dikhta hai, isliye reset ke bina tests isolated nahi rehte.
- **Private constructor.** `Desk()` ko `private` rakhne se bahar se `new Desk()` compile nahi hota.
- **Speed nahi, trade-off.** Ek instance se thodi memory bachti hai, par asli mudda tests ke beech shared mutable state ka hai.

Agla chapter Observer hai, jahan ek drop do subscribers ko `mail` aur `sms` batata hai.

## Practice

1. `SharedDesk` kya print karta hai, aur doosri `Desk.get().label()` call khaali string kyun return nahi karti?

:::answer
Yeh `desk` print karta hai. Pehli `Desk.get()` call `ONE` par `label` set karti hai, aur doosri `Desk.get()` call naya object banane ke bajay bilkul wahi `ONE` instance return karti hai.
:::

2. `DeskId` ki dono lines kya hain, aur ek instance share karna `get()` ko tez kyun nahi banata?

:::answer
Dono lines `desk` hain, kyunki `id()` har baar usi `ONE` instance par `"desk"` return karta hai. Ek instance rakhne se kai copies ke muqable kam memory lagti hai, par `static` reference return karne se execution tez nahi hota—iska asli asar yeh hota hai ki tests mutable state share karte hain.
:::

## Interview Q&A

:::qa
Eager Singleton kab banta hai, aur get() kya karta hai?
---
JVM class ke pehle use par `static` field (`ONE = new Desk()`) ko initialize karta hai, `get()` ke return karne se pehle. `get()` bina `new` call kiye sirf `ONE` return karta hai, aur `private` constructor bahar ki classes ko naye instances banane se rokta hai.
:::

:::qa
Eager Singleton unit tests ko kaise nuksaan pahuncha sakta hai?
---
Agar Test A `setLabel("desk")` call kare, to Test B ko bhi `"desk"` milega chahe Test B ne kuch set na kiya ho, kyunki dono ek hi hidden global instance share karte hain. Jab tests ko independent state chahiye ho, to singleton ke bajay naya object parameter se pass karein ya tests ke beech state ko explicitly reset karein.
:::

:::qa
DeskId identity hash ke bajay do baar desk kyun print karta hai?
---
`id()` ek hi `ONE` instance par fixed string `"desk"` return karta hai, jisse output har run mein deterministic rehta hai (jabki identity hash har run mein badalta hai). Sharing ka asli proof `SharedDesk` mein milta hai, jahan ek call par likha `"desk"` agli call par dikhta hai.
:::

:::qa
Memory bachana singleton chunne ki acchi wajah kyun nahi hai?
---
Ek object kai copies se kam memory leta hai, par yeh saving chhoti hoti hai aur object pehle se hone se `get()` tez nahi ho jaata. Asli trade-off callers aur tests ke beech global mutable state leak hone ka hai, isliye jab tak domain ko sach mein ek hi instance na chahiye ho, objects ko parameter se pass karna behtar hai.
:::

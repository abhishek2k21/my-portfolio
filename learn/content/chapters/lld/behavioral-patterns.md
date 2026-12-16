---
title: "Strategy aur observer"
slug: behavioral-patterns
section: lld
description: "Ek trip pe bike 30 deta hai, phir auto 52. Ek drop inbox aur banner dono ko Show-12 batata hai."
tags: ["strategy", "observer", "behavioral"]
code: java
template: concept
---

## Why it matters

Trip ke andar vehicle pe `if` har nayi ride pe purani file kholta hai. Fare ka number trip ka field nahi hai, aur woh alag plan hai jise aap swap kar sakte ho. Doosri shape observer hai: ek drop, kai listeners, aur drop inbox ya banner ka class naam nahi jaanta. Interviewer poochta hai teesra listener `drop` ko edit kyun nahi karta. Asli job mein naya fare plan ek class hai, aur naya listener list mein ek `add` hai.

## Definition

Behavioral pattern badalne wala kaam alag object mein rakhta hai. English term behavioral pattern hai. Owner ke andar switch nahi hota. Strategy ek slot hai jise aap replace karte ho, aur owner ek jawab leta hai. Observer listeners ki list hai. Ek event sabko batata hai, koi ek return nahi maangta.

Chhota example: wahi 4 km pe pehle `bike 30`, phir `auto 52`. Ek `drop("Show-12")` `inbox Show-12` aur `banner Show-12` print karta hai.

## How it works

### Plan trip ke andar nahi hai

`FarePlan` `cost(int km)` maangta hai. `BikePlan` `10 + 5 * km` return karta hai. `AutoPlan` `20 + 8 * km` return karta hai. `TripQuote` ek `FarePlan` rakhta hai. `quote` sirf `plan.cost(km)` hai. `setPlan` us field ko replace karta hai. `main` ek trip banata hai, bike plan ke saath. `quote(4)` `10 + 20` hai, matlab `30`. Phir `setPlan(new AutoPlan())`. Wahi trip, wahi `4`. `20 + 32` hai `52`. Print `bike 30` phir `auto 52` hai.

Numbers trip pe isliye nahi hain kyunki vehicle badalta hai aur trip nahi. Agar `10` aur `5` trip ke fields bhi hon aur plan ke body mein bhi, do jagah edit chahiye aur woh disagree kar sakti hain. Plan hi formula ka maalik hai. Trip sirf kilometre deta hai aur number leta hai.

`TripQuote` ka subclass har vehicle ke liye galat tool hai. Subclass trip ka baaki data, jaise distance ya rider, har fare rule ke saath copy karta. Strategy ek trip rehne deta hai aur rule badalta hai. `setPlan` wahi object hai. Naya vehicle nayi class hai jo `FarePlan` implement kare. `quote` ka source nahi khulta.

### Ek drop, list ke order mein

`FanNote` `onDrop(String show)` maangta hai. `InboxNote` `inbox ` aur show print karta hai. `BannerNote` `banner ` aur show print karta hai. `ShowCatalog` `List<FanNote>` rakhta hai. `subscribe` `add` karta hai. `drop` list pe loop karta hai aur har fan ka `onDrop` call karta hai. `main` pehle inbox subscribe karta hai, phir banner, phir `drop("Show-12")`. Pehli line `inbox Show-12` hai. Doosri `banner Show-12` hai.

Order subscribe ka order hai, koi hidden order nahi. `ArrayList` insertion order rakhti hai. `HashSet` yeh promise nahi karta, isliye yahan list hai. Output fence fixed lines maangta hai. Collection ko wahi order dena padta hai jis order mein `subscribe` hua. Teesra listener `fans.add` hai. `drop` ki body mein class ka naam nahi aata. Catalog `InboxNote` ya `BannerNote` ko `new` nahi karta. Woh sirf interface jaanta hai. Listener doosre listener ko call nahi karta. Dono ne wahi id suni, alag-alag.

`drop` return collect nahi karta. `onDrop` `void` hai. Catalog ko pata nahi listener ne kya kiya, sirf itna ki call ho gayi. Agar aap ek number wapas chahte, yeh list woh nahi deti. Strategy number deti hai. Observer khabar deti hai.

### Ek slot ya poori list

Strategy mein collaborator ek hai. Aap use replace karte ho. Observer mein collaborator kai hain. Aap sabko ek id bhejte ho. Trip ko ek fare chahiye, do ka average nahi. Isliye wahan slot hai. Show ko har subscriber tak pahunchna hai. Isliye wahan list hai. Galat tool ulta sawal poochta hai: fare ke liye list rakhoge to `quote` ko yeh chunna padega kaun sa plan chale, aur drop ke liye ek hi listener rakhoge to banner kabhi nahi sunega.

Fare numbers trip mein aur plan mein dono jagah mat rakho. Show ko `inbox.onDrop` aur `banner.onDrop` concrete call mat banao. Woh calls `drop` ko un classes ka naam sikha denge. Naya listener phir `drop` ka edit hai, `subscribe` nahi.

| | Strategy | Observer |
| --- | --- | --- |
| Kya hai | Ek replace hone wala plan | Listeners ki list, ek event |
| Syntax | `setPlan` aur `plan.cost(km)` | `subscribe` aur `drop` ka loop |
| Kab use karo | Trip ko ek number chahiye | Har subscriber ko wahi id chahiye |
| Speed ya memory | Ek call | List ke size jitni calls |
| Common pitfall | Fare number trip mein bhi rakhna | `drop` mein concrete class ka naam |

Ek jawab chahiye to strategy chuno. Sabko khabar deni ho to observer chuno. Dono owner ko switch se bachate hain, lekin slot aur list alag hain.

## Example

Wahi trip, 4 km. Bike plan ke baad auto plan. Dono lines kya hongi? Output se pehle guess karo.

```java FareStrategy.java run
interface FarePlan {
    int cost(int km);
}

class BikePlan implements FarePlan {
    public int cost(int km) {
        return 10 + 5 * km;
    }
}

class AutoPlan implements FarePlan {
    public int cost(int km) {
        return 20 + 8 * km;
    }
}

class TripQuote {
    private FarePlan plan;

    TripQuote(FarePlan plan) {
        this.plan = plan;
    }

    void setPlan(FarePlan plan) {
        this.plan = plan;
    }

    int quote(int km) {
        return plan.cost(km);
    }
}

public class FareStrategy {
    public static void main(String[] args) {
        // Strategy swaps the fare plan for the same 4 km trip.
        TripQuote trip = new TripQuote(new BikePlan());
        System.out.println("bike " + trip.quote(4));
        trip.setPlan(new AutoPlan());
        System.out.println("auto " + trip.quote(4));
    }
}
```

**Expected output**

```output
bike 30
auto 52
```

Pehli line bike plan hai. `10 + 5 * 4` `30` hai. `setPlan` trip ko auto plan de deta hai. Doosri line `20 + 8 * 4` `52` hai. Trip object wahi hai. Kilometre wahi `4` hain. Jo badla, woh `plan` field hai.

Ab ek show id. Inbox pehle subscribe hota hai, banner baad mein. Dono lines kya hongi? Output se pehle guess karo.

```java ShowAlert.java run
interface FanNote {
    void onDrop(String show);
}

class InboxNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("inbox " + show);
    }
}

class BannerNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("banner " + show);
    }
}

class ShowCatalog {
    private final java.util.List<FanNote> fans = new java.util.ArrayList<>();

    void subscribe(FanNote fan) {
        fans.add(fan);
    }

    void drop(String show) {
        for (FanNote fan : fans) {
            fan.onDrop(show);
        }
    }
}

public class ShowAlert {
    public static void main(String[] args) {
        // Observer: one drop notifies every subscriber, in subscribe order.
        ShowCatalog catalog = new ShowCatalog();
        catalog.subscribe(new InboxNote());
        catalog.subscribe(new BannerNote());
        catalog.drop("Show-12");
    }
}
```

**Expected output**

```output
inbox Show-12
banner Show-12
```

`drop` list ke pehle fan ko `Show-12` deta hai. Woh inbox hai, isliye `inbox Show-12`. Doosra fan banner hai, isliye `banner Show-12`. Dono ne wahi string suni. Kisi ne doosre ko call nahi kiya. Order `subscribe` ka order hai.

Khud try karo. Trip bike plan pe hi rahe aur `quote(2)` ho. Number kya hai?

:::answer
`20`. `10 + 5 * 2` `20` hai. `setPlan` nahi hua, isliye auto ka `20 + 8 * km` nahi chalta. Trip khud formula nahi rakhta. Number us plan se aata hai jo field mein pada hai.
:::

## Common mistakes

- `quote` ke andar bike aur auto ka `if` likhna.
- Fare ke `10` aur `5` trip ke field mein bhi rakhna aur plan mein bhi.
- `drop` ko `InboxNote` aur `BannerNote` ka concrete call sikhana.
- Yeh maan lena ki listeners kisi aur order mein chalenge, jis order mein `subscribe` nahi hua.
- Observer se ek fare number maangna. `onDrop` `void` hai. Number strategy deti hai.

## Summary

- **Strategy.** Ek trip, ek plan slot. `setPlan` rule badalta hai, `quote` nahi.
- **Do fares.** 4 km pe bike `30` hai. Auto `52` hai. Formula plan mein hai.
- **Observer.** `drop` list ke har fan ko wahi id deta hai.
- **Do lines.** `inbox Show-12` pehle hai, `banner Show-12` baad mein, kyunki subscribe usi order mein hua.
- **Naya listener.** Woh `subscribe` se judta hai. `drop` ka loop class ka naam nahi jaanta.

Agla chapter Requirement se classes hai, jahan sentence ke nouns class bante hain aur verbs method.

## Practice

1. `TripQuote` auto plan pe hai aur aap `setPlan` ke bina `quote(4)` phir se call karte ho. Doosri line ab bhi `52` kyun hai?

:::answer
`plan` field `AutoPlan` pe hi hai. `quote` `plan.cost(4)` call karta hai, jo `20 + 8 * 4` hai. Bike wala `30` tab aata jab object `BikePlan` ho. Trip ke paas apna `10` ya `20` nahi hai. Jo plan last `setPlan` ya constructor ne diya, wahi chalta hai.
:::

2. Banner ko inbox se pehle subscribe karoge to print ka order kya hoga, aur `drop` kyun nahi badlega?

:::answer
Pehli line `banner Show-12` hogi, doosri `inbox Show-12`. `ArrayList` `add` ka order rakhti hai, aur `drop` usi order mein loop karta hai. `drop` ke andar class ka naam nahi hai, isliye subscribe ka order badalne se method ki body nahi badalti. Sirf list ka sequence badalta hai.
:::

## Interview Q&A

:::qa
Strategy trip ke subclass se kaise alag hai?
---
Subclass har vehicle ke liye nayi trip class banata hai aur trip ka baaki data copy karta hai. Strategy ek `TripQuote` rehne deti hai. `setPlan` sirf `FarePlan` badalta hai. `quote(4)` pehle `30` deta hai, bike plan se. Phir auto plan pe `52`. `quote` ka source dono baar `plan.cost(km)` hai. Naya vehicle nayi plan class hai, trip ka edit nahi.
:::

:::qa
Fare number trip mein kyun nahi rakhte?
---
Formula plan ki body hai. Bike `10 + 5 * km` hai. Auto `20 + 8 * km` hai. Trip sirf kilometre pass karti hai. Agar wahi numbers trip ke fields bhi hon, ek edit do jagah chahiye aur dono disagree kar sakte hain. `quote` ko number plan se milta hai. Trip us number ko field mein rakh kar dobara nahi nikalti.
:::

:::qa
drop listeners ke baare mein kya jaanta hai?
---
`drop` `List<FanNote>` pe loop karta hai aur `onDrop(show)` call karta hai. Woh `InboxNote` ya `BannerNote` ka naam nahi jaanta. `main` subscribe karta hai. Is run mein pehle inbox hai, phir banner, isliye lines `inbox Show-12` aur `banner Show-12` hain. Teesra listener `add` hai. `drop` ki body waisi hi rehti hai.
:::

:::qa
Strategy aur observer mein slot aur list ka farak kya hai?
---
Strategy ek collaborator rakhti hai aur use replace karti hai. Trip ko ek fare number chahiye, isliye `quote` ek `cost` call hai. Observer kai collaborators rakhta hai aur sabko wahi id deta hai. `onDrop` `void` hai, koi return collect nahi hota. Fare ke liye list rakhoge to chunna padega kaun sa plan chale. Ek hi listener rakhoge to doosra subscriber kabhi nahi sunega.
:::

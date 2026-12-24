---
title: "LSP"
slug: lsp
section: lld
description: "Parent type pakadne wala caller child se surprise nahi paata. Bike aur cab ka kiraya alag ho sakta hai. Throw us fare ko todta hai."
tags: ["lsp", "subclass", "fare"]
code: java
template: concept
---

## Why it matters

Caller ke paas parent type ka reference hota hai aur woh `fare` se ek number expect karta hai. Agar bike `20` de aur cab `60` de, to caller dono ko number ki tarah jod ya compare kar sakta hai; lekin agar koi subclass usi call par exception throw kar de, to caller ka agla hisaab chal hi nahi paata. Interviewer substitution ka yehi farq poochta hai. Asli job mein alag price return karna bilkul theek hai, lekin parent ke promise ko exception se todna galat hai.

## Definition

Ek subclass ko aise behave nahi karna chahiye ki parent type rakhne wala caller surprise ho jaaye—English mein is rule ko Liskov substitution kehte hain. Parent `fare` se ek number return karta hai, isliye bike aur cab alag numbers de sakte hain kyunki dono phir bhi fare hi return kar rahe hain. Lekin jahan parent number deta ho wahan child exception throw kare, to woh contract ka break hai kyunki caller ne number expect kiya tha, exception nahi.

Chhota example: 4 km par bike `20` aur cab `60` deti hai, jabki broken child `break` print karta hai.

## How it works

### Alag fare allowed hai

`Ride.fare` `10 * km` return karta hai, isliye 4 km par plain `Ride` `40` deta hai. `Bike` isse `5 * km` (`20`) aur `Cab` `15 * km` (`60`) se override karti hai. Bhale hi caller ke variable ka type `Ride` ho, runtime par asli object `Bike` ya `Cab` hota hai, isliye call child ki body par jaati hai; parent ka `10 * km` sirf tab chalta hai jab object sach mein `Ride` ho.

Ismein caller ke liye koi surprise nahi hai. Caller ne sirf yeh promise dekha tha ki `fare` ek `int` number dega, aur bike aur cab dono number hi dete hain. Price ka formula child ka apna hai—formula badalne se contract nahi toot-ta, jab tak return type aur uska matlab fare hi rahe. Caller `20` aur `60` ko jod sakta hai, print kar sakta hai, ya compare kar sakta hai, bina yeh jaane ki andar `5` hai ya `15`.

`@Override` compiler ko batata hai ki method ka naam aur arguments parent se match karte hain. Agar galti se spelling galat ho jaaye, to ek naya method ban jaata hai aur parent wala `10 * km` chhup kar chalta rehta hai. Is sample mein `@Override` sahi laga hai, isliye bike aur cab dono apna formula chalakar number return karte hain.

### Throw break hai

`BrokenCab.fare` usi signature par `IllegalStateException` throw karta hai jahan parent `Ride` ek `int` return karta hai. Jo caller `Ride` reference pakde hue hai, woh `ride.fare(4)` ko ek number ki tarah use karta hai—throw hote hi woh line ruk jaati hai aur aage ka hisaab nahi chal paata. Yehi substitution ka break hai: alag price break nahi tha, balki exception throw karna break hai.

Sample pehle plain `Ride` par `fare(4)` chalakar `40` print karta hai, aur phir `Ride` variable mein `BrokenCab` rakhkar `fare(4)` call karta hai, jahan exception aane par `catch` block `break` print karta hai. Yeh `catch` sirf demo dikhane ke liye lagaya gaya hai; asli code mein jo caller sirf `Ride` ko jaanta hai, woh har child ke liye `catch` nahi likhta. Woh number ki ummeed karta hai, aur child exception throw karke us ummeed ko tod deta hai.

Iska fix yeh hai ki child bhi bike aur cab ki tarah ek number return kare. Zyada ya kam fare allowed hai, lekin parent ke number ki jagah `null`, khaali string, ya exception throw karna allowed nahi. Yahan return type `int` hone se string return nahi ho sakti, isliye unchecked `IllegalStateException` hi woh rasta hai jo compile hone ke baad bhi caller ko tod deta hai. Kyunki `IllegalStateException` unchecked hai, compiler ise nahi rokta—rule compiler se aage ka hai, aur contract ke mutabik caller ko number milna chahiye.

| | Alag fare | Throw |
| --- | --- | --- |
| Kya hai | Child number deta hai, price alag | Child wahan exception deta hai jahan parent ne number diya |
| Syntax | `return 5 * km` | `throw new IllegalStateException` |
| Kab use karo | Bike aur cab ka kiraya alag ho | Kabhi nahi, jab caller parent pakde |
| Speed ya memory | Ek multiply | Caller ka agla hisaab ruk jaata hai |
| Common pitfall | Formula ko contract todna maan lena | Unchecked throw ko safe maan lena |

Parent type par number chahiye ho to child se number lo, kyunki alag price allowed hai aur throw caller ko todta hai.

## Example

Chaar kilometre par bike aur cab kya denge? Dono numbers output se pehle guess karo.

```java FareOk.java run
class Ride {
    int fare(int km) {
        return 10 * km;
    }
}

class Bike extends Ride {
    @Override
    int fare(int km) {
        return 5 * km;
    }
}

class Cab extends Ride {
    @Override
    int fare(int km) {
        return 15 * km;
    }
}

public class FareOk {
    public static void main(String[] args) {
        // A bike fare and a cab fare can differ. Both still return a fare.
        Ride bike = new Bike();
        Ride cab = new Cab();
        System.out.println(bike.fare(4));
        System.out.println(cab.fare(4));
    }
}
```

**Expected output**

```output
20
60
```

`bike` ka type `Ride` hai aur object `Bike` hai. `5 * 4` `20` hai. `cab` ka object `Cab` hai. `15 * 4` `60` hai. Parent `10 * 4` yahan nahi chala, kyunki object child hai. Dono lines numbers hain. Caller unhe jod sakta hai. Yeh alag price hai, break nahi.

Ab parent number deta hai, aur child throw karti hai. Doosri line number hogi ya `break`, yeh output se pehle guess karo.

```java FareBreak.java run
class Ride {
    int fare(int km) {
        return 10 * km;
    }
}

class BrokenCab extends Ride {
    @Override
    int fare(int km) {
        throw new IllegalStateException("no fare");
    }
}

public class FareBreak {
    public static void main(String[] args) {
        // The parent returns a fare. This subclass throws, which breaks the caller.
        Ride plain = new Ride();
        Ride broken = new BrokenCab();
        System.out.println(plain.fare(4));
        try {
            System.out.println(broken.fare(4));
        } catch (IllegalStateException ex) {
            System.out.println("break");
        }
    }
}
```

**Expected output**

```output
40
break
```

`plain.fare(4)` `10 * 4` hai, isliye `40`. `broken` ka type `Ride` hai aur object `BrokenCab` hai. `fare` throw karti hai. `catch` `break` print karta hai. Number wali line us object par chali hi nahi. Caller jo sirf parent jaanta hai, use yeh exception surprise hai.

Khud try karo. `Ride cab = new Cab()` par `fare(2)` kya dega, aur yeh throw kyun nahi hai?

:::answer
`30`. `Cab` `15 * km` return karti hai, isliye do kilometre par `30`. Return `int` hai, parent ki tarah. Price alag hai, contract wahi hai. `BrokenCab` is call par throw karti, isliye woh break hai. `Cab` number deti hai, isliye caller use parent type par rakh sakta hai.
:::

## Common mistakes

- Alag bike aur cab fare ko break keh dena. Dono number return karte hain.
- Parent ke number ki jagah child se throw karwana. Caller ka agla hisaab ruk jaata hai.
- `catch` ko har parent call par chipka dena, taaki child chhup kar throw kar sake. Contract number hai.
- `@Override` hata kar nayi spelling likhna. Parent wali body chhup kar chalti rehti hai.
- Variable ke type ki body chalana. Call us object par jaati hai jo `new` ne banaya.

## Summary

- **Parent.** `Ride.fare` number deta hai. Chaar kilometre par seedha object `40` deta hai.
- **Bike.** `Ride` type par `Bike` `5 * 4` se `20` deta hai. Yeh number hai.
- **Cab.** `Cab` `15 * 4` se `60` deta hai. Alag price contract todti nahi.
- **Break.** `BrokenCab` throw karti hai, isliye caller `break` sunta hai, number nahi.
- **Caller.** Jo parent type pakde, use child se wahi `int` milna chahiye jo parent ne promise kiya.

Agla chapter ISP and DIP hai, jahan chhota `PayPort` sirf `pay` rakhta hai aur checkout use bahar se leta hai.

## Practice

1. `Ride bike = new Bike()` par `fare(4)` kya hai, aur parent ka `10 * km` kyun nahi chalta?

:::answer
`20`. Object `Bike` hai, isliye `5 * 4` chalta hai. Variable ka type `Ride` call ki body nahi chunta. `@Override` parent ke signature par child ki body lagata hai. Number milta hai, isliye caller surprise nahi hota. Cab isi tarah `60` deta hai.
:::

2. `BrokenCab` parent type par `fare` kyun break hai, jabki cab `60` break nahi hai?

:::answer
Parent ne number promise kiya. Cab `60` number hai, isliye caller aage badh sakta hai. `BrokenCab` `IllegalStateException` throw karti hai, isliye number wali line chalti hi nahi. Sample `catch` `break` print karta hai. Asli caller, jo sirf `Ride` jaanta hai, har child ke liye yeh catch nahi likhta.
:::

## Interview Q&A

:::qa
Liskov substitution is fare sample mein kya kehta hai?
---
Jo caller parent type `Ride` pakde, use child se wahi result milna chahiye jo parent ne promise kiya. Parent `fare` se `int` deta hai. Bike `20` deta hai aur cab `60` deta hai. Dono numbers hain, isliye alag price allowed hai. `BrokenCab` throw karti hai. Woh caller ko todti hai, isliye woh break hai.
:::

:::qa
Bike 20 aur cab 60 surprise kyun nahi hain?
---
Caller ne formula nahi padha tha. Usne padha tha ki `fare(4)` number dega. `5 * 4` aur `15 * 4` dono `int` hain. Caller unhe jod sakta hai. Parent ki `10 * km` tab chalti hai jab object `Ride` ho. Child object par child ki body chalti hai. Price badalna substitution hai. Throw substitution nahi hai.
:::

:::qa
Throw compile ke baad bhi kyun nikal jaata hai?
---
`IllegalStateException` unchecked hai. Parent ke signature par throws clause nahi hai, aur compiler child ko is throw par rokta nahi. Rule compiler se aage ka hai. Caller `ride.fare(4)` ko number maanta hai. Exception uske agle hisaab ko chhod deti hai. Sample us break ko `break` print karke dikhata hai.
:::

:::qa
Override galat ho to kaun si body chalti hai?
---
`@Override` compiler se naam aur arguments parent se milwata hai. Spelling alag ho to nayi method ban jaati hai aur parent wali `10 * km` chalti rehti hai. Caller child ka formula soch kar parent ka `40` paa leta hai. Is sample mein bike aur cab par `@Override` hai, isliye `20` aur `60` child ki body se aate hain.
:::

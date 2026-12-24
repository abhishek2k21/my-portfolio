---
title: "SRP aur OCP"
slug: srp-ocp
section: lld
description: "Amount check ek class hai aur receipt line doosri. Nayi lane nayi class hai, switch ki nayi baah nahi."
tags: ["srp", "ocp", "class"]
code: java
template: concept
---

## Why it matters

Jo class amount bhi check kare aur receipt ki line bhi banaye, woh har hafte do alag wajahon se badalti hai. Aur agar har nayi payment lane usi method ke `switch` mein judti rahe, to purani file ko har baar kholkar edit karna padega. Interviewer single responsibility aur open-closed ko alag-alag poochta hai. Asli job mein amount ka rule ek class mein rehta hai, receipt ki formatting doosri class mein, aur UPI jaisi nayi lane apni alag class bankar aati hai.

## Definition

Ek class sirf ek hi wajah se badalni chahiye, aur naya behaviour purani class ko chhede bina ek nayi class ke roop mein aana chahiye. English mein pehle rule ko single responsibility aur doosre ko open-closed kehte hain. Amount `0` reject hoga ya nahi, yeh ek zimmedari hai, aur receipt par naam aur number kaise judenge, yeh doosri zimmedari hai. Card lane aur UPI lane do alag classes hain, isliye `run` ko koi naya `switch` case nahi jodna padta.

Chhota example: `check(0)` `reject` deta hai, `check(100)` receipt ke saath milkar `ok order-12 100` banata hai, aur UPI lane `upi 100` return karti hai.

## How it works

### Amount ek class hai, receipt doosri

`AmountGate.check` sirf `amount <= 0` dekhta hai—`0` ya usse kam par `reject` aur baaki sab par `ok` deta hai—aur use order ke naam ya receipt ke format se koi matlab nahi hai. Wahin `ReceiptLine.line` sirf `name + " " + amount` return karta hai, aur use yeh nahi pata ki zero reject hota hai. Kyunki dono ke badalne ki wajah alag hai, isliye dono alag classes mein rehte hain.

`main` pehle `gate.check(0)` print karta hai, jo `0 <= 0` true hone ke kaaran `reject` aata hai. Phir woh `gate.check(100)` aur `receipt.line("order-12", 100)` ko ek space lagakar jodta hai—yeh beech ka space `main` lagata hai, receipt nahi—jisse poori line `ok order-12 100` banti hai. Agar zero wala rule badle to sirf `AmountGate` badlegi, aur agar format badle to sirf `ReceiptLine` badlegi; dono kaam ek hi class mein hone par har edit dono logic ko affect karta hai.

`check(-5)` bhi `reject` deta hai kyunki `-5 <= 0` true hai, aur us call par receipt wala code chalta hi nahi. `check(1)` par `ok` milta hai kyunki `1` zero se bada hai. Yeh `<=` boundary gate ke andar likhi hai taaki zero block ho aur ek rupaya pass ho jaaye, aur receipt ko yeh check dobara nahi likhna padta. `ReceiptLine` sirf naam aur number ke beech ka space jaanta hai, jabki `main` `ok` aur `order-12 100` ke beech ka space jodta hai.

### Nayi lane nayi class hai

Open-closed ka matlab hai ki purana code badlaav ke liye band rahe aur naya behaviour nayi class ke through aaye. `FareLane` ek method `quote(int amount)` maangta hai: `CardLane` `"card "` ke saath amount deta hai, `UpiLane` `"upi "` ke saath amount deta hai, aur `run` bina `card` ya `upi` ka naam jaane bas `lane.quote(amount)` call karta hai. UPI add karne ke liye aapko bas `UpiLane` class banani padti hai—na `CardLane` ki file khulti hai aur na hi `run` ki body, kyunki `main` naya object pass kar deta hai.

`switch` iska bilkul ulta karta hai: method ke andar `case "card"` aur `case "upi"` likhne se har nayi lane ke liye purani file kholni padti hai. Alag class banane se purana code safe aur band rehta hai, isliye UPI `UpiLane` hai na ki `run` ka naya `case`. Dono lanes mein `quote(100)` par amount wahi `100` hai—farq bas lane ki class ka hai, jisse `card 100` aur `upi 100` milta hai.

Dhyan rahe ki jo caller parent type pakde use child class se koi surprise nahi milna chahiye—yeh agle chapter (LSP) mein aayega. Yahan dono lanes `quote` se bas string return karti hain, aur bahar se dependency pass karne wala pattern uske baad ke chapter mein aata hai. Is page ke do main rules hain: ek class mein ek zimmedari, aur nayi lane matlab nayi class.

| | Alag class | Switch ki nayi baah |
| --- | --- | --- |
| Kya hai | Ek wajah, ek file | Naya case purane method mein |
| Syntax | `AmountGate` aur `ReceiptLine` | `case "upi"` usi method mein |
| Kab use karo | Rule ya lane alag badle | Jab behaviour kabhi na badle |
| Speed ya memory | Ek chhoti class | Ek method jo lambi hoti jaaye |
| Common pitfall | Dono kaam ek class mein | Har lane par purani file khulna |

Naya rule ya nayi lane aaye to nayi class chuno, kyunki purani file band rehti hai aur ek wajah ek jagah rehti hai.

## Example

Amount `0` gate se kya sunega, aur amount `100` receipt ke saath kaun si poori line banega? Output se pehle dono lines guess karo.

```java ReceiptSplit.java run
class AmountGate {
    String check(int amount) {
        if (amount <= 0) {
            return "reject";
        }
        return "ok";
    }
}

class ReceiptLine {
    String line(String name, int amount) {
        return name + " " + amount;
    }
}

public class ReceiptSplit {
    public static void main(String[] args) {
        // One class checks the amount. Another class builds the receipt line.
        AmountGate gate = new AmountGate();
        ReceiptLine receipt = new ReceiptLine();
        System.out.println(gate.check(0));
        System.out.println(gate.check(100) + " " + receipt.line("order-12", 100));
    }
}
```

**Expected output**

```output
reject
ok order-12 100
```

`check(0)` `reject` hai, kyunki `0 <= 0` true hai. `check(100)` `ok` hai. `line` `order-12 100` deti hai. `main` beech mein space jodta hai, isliye doosri line `ok order-12 100` hai. Gate ne naam nahi dekha. Receipt ne zero ka rule nahi dekha.

Ab do lanes. Card pehle se hai. Upi nayi class hai. `run` switch badlega ya nahi, yeh output se pehle guess karo.

```java OpenLane.java run
interface FareLane {
    String quote(int amount);
}

class CardLane implements FareLane {
    public String quote(int amount) {
        return "card " + amount;
    }
}

class UpiLane implements FareLane {
    public String quote(int amount) {
        return "upi " + amount;
    }
}

public class OpenLane {
    static String run(FareLane lane, int amount) {
        return lane.quote(amount);
    }

    public static void main(String[] args) {
        // A new lane is a new class. run does not grow a switch arm.
        System.out.println(run(new CardLane(), 100));
        System.out.println(run(new UpiLane(), 100));
    }
}
```

**Expected output**

```output
card 100
upi 100
```

`run` dono baar `lane.quote(100)` hai. Card `card 100` deta hai. Upi `upi 100` deta hai. `UpiLane` nayi class hai. `CardLane` aur `run` uske liye edit nahi hue. Switch hota to `upi` purane method ki nayi baah hota.

Khud try karo. `new UpiLane()` ke saath `run` ko amount `40` do. Return kya hoga, aur `run` ki body kyun nahi badlegi?

:::answer
Return `upi 40` hoga. `quote` amount ko string mein jodti hai. `run` sirf `lane.quote` call karta hai, isliye `40` ke liye uski body nahi khulti. Nayi amount nayi class nahi maangti. `UpiLane` pehle se woh class hai.
:::

## Common mistakes

- Receipt ka text `AmountGate.check` ke andar rakhna, taaki format aur zero ka rule ek saath badlein.
- `0` ko `ok` maan lena. `amount <= 0` `reject` hai, aur `100` `ok` hai.
- Nayi lane ko `run` ke switch mein `case` se jodna. Upi `UpiLane` hai.
- `CardLane` ki file khol kar upi ka shabd usi mein likhna. Nayi class purani file ko band rakhti hai.
- Gate ko order ka naam sikha dena. Naam `ReceiptLine` ka kaam hai.

## Summary

- **Ek wajah.** `AmountGate` amount check karti hai, aur `ReceiptLine` sirf naam aur number ki line banati hai.
- **Reject.** Amount `0` `reject` hai. Amount `100` receipt ke saath `ok order-12 100` print karta hai.
- **Nayi class.** `UpiLane` nayi lane hai. `CardLane` uske liye edit nahi hoti.
- **run.** `run` `lane.quote` call karta hai. Switch ki nayi baah us method mein nahi judti.
- **Do lines.** Card `card 100` deta hai. Upi `upi 100` deta hai. Amount dono mein `100` hai.

Agla chapter LSP hai, jahan parent type pakadne wale caller ko child surprise nahi dena chahiye.

## Practice

1. `AmountGate.check(-5)` kya return karta hai, aur `ReceiptLine` is sawal mein kyun nahi chalti?

:::answer
Return `reject` hai. `-5 <= 0` true hai, isliye `ok` branch chalti hi nahi. Receipt alag class hai aur is call mein use kiya hi nahi gaya. Format ka code validation ke rejection mein shamil nahi hai. Zero ka rule gate mein rehta hai.
:::

2. `run` ke andar `if (lane card hai)` likh doge to nayi upi lane par kya edit hoga?

:::answer
`run` ki body khulegi, kyunki naya shabd us `if` mein judna padega. `FareLane` wale design mein upi pehle se `UpiLane` hai jo `quote` implement karti hai. `main` use `run` ko deta hai. `run` waisa hi rehta hai, sirf `lane.quote(amount)`. Purani `CardLane` file band rehti hai.
:::

## Interview Q&A

:::qa
Single responsibility is sample mein kahan dikhti hai?
---
`AmountGate` sirf yeh decide karti hai ki amount `0` se bada hai ya nahi. `ReceiptLine` sirf naam aur number ko ek line mein jodti hai. Dono ke badalne ki wajah alag hai. Zero ka rule badle to gate badalti hai. Line ka format badle to receipt badalti hai. Ek class mein dono hone se har edit dono kaamon ko chhoo leti hai.
:::

:::qa
Open-closed upi lane par kaise lagta hai?
---
Upi ek nayi class `UpiLane` hai jo `FareLane` implement karti hai. `run` edit nahi hota. Woh `lane.quote` call karta rehta hai. `main` naya object pass karta hai. Switch jo `card` aur `upi` jaanta ho, har nayi lane par purani file kholta hai. Class file band rehti hai, nayi class khulti hai.
:::

:::qa
check(0) aur check(100) alag kyun hain?
---
`amount <= 0` `reject` return karta hai, isliye `0` `reject` hai. `100` us check se bada hai, isliye `ok` hai. Receipt `order-12 100` deti hai. `main` beech mein space jodta hai, isliye poori line `ok order-12 100` hai. Gate ne order ka naam nahi dekha. Receipt ne zero ka rule nahi dekha.
:::

:::qa
Switch ki baah nayi class se bura design kyun hai?
---
Har nayi lane purane method ko kholti hai. `case` usi file mein judta hai, isliye card wala test bhi us edit ke saath phir chalta hai. Nayi class sirf apna `quote` likhti hai. `run` aur `CardLane` waisi ki waisi rehti hain. `upi 100` nayi class se aata hai, switch ki nayi baah se nahi.
:::

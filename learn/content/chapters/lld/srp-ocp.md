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

Jo ek class amount check kare aur receipt ki line bhi likhe, woh har hafte do wajah se badalti hai. Nayi payment lane usi method ke switch mein jud jaaye to purani file har baar khulti hai. Interviewer single responsibility aur open-closed alag poochta hai. Asli job mein amount ka rule ek class mein rehta hai, receipt ki line doosri class mein rehti hai, aur upi ek nayi class hoti hai.

## Definition

Ek class ek wajah se badalti hai, aur naya behaviour nayi class se aata hai. English mein pehle rule ko single responsibility kehte hain aur doosre ko open-closed. Amount `0` reject hai ya nahi, yeh ek wajah hai. Receipt par naam aur number kaise judenge, yeh doosri wajah hai. Card lane aur upi lane do classes hain. `run` un par switch ki nayi baah nahi jodta.

Chhota example: `check(0)` `reject` deta hai. `check(100)` receipt ke saath `ok order-12 100` banata hai. Upi lane `upi 100` deti hai.

## How it works

### Amount ek class hai, receipt doosri

`AmountGate.check` sirf `amount <= 0` dekhta hai. `0` ya usse chhota amount `reject` hai. Baaki amount `ok` hai. Gate naam nahi jaanta. Woh receipt ka format nahi jaanta. `ReceiptLine.line` sirf `name + " " + amount` return karti hai. Woh yeh nahi jaanti ki zero reject hai. Dono ke badalne ki wajah alag hai, isliye dono class alag hain.

`main` pehle `gate.check(0)` print karta hai. Woh `reject` hai, kyunki `0 <= 0` sach hai. Phir woh `gate.check(100)` ko ek space se `receipt.line("order-12", 100)` se jodta hai. Check `ok` deta hai. Line `order-12 100` deti hai. Beech ka space `main` lagata hai, receipt nahi. Poori print `ok order-12 100` hai. Agar zero ka rule badle, sirf `AmountGate` badalti hai. Agar format badle, sirf `ReceiptLine` badalti hai. Ek hi class mein dono hone se har edit dono kaamon ko chhoo leti hai.

`check(-5)` bhi `reject` hai, kyunki `-5 <= 0` sach hai. Receipt us call mein chalti hi nahi. Format ka code rejection mein shamil nahi hai. `check(1)` `ok` hai, kyunki `1` zero se bada hai. Boundary `<=` par hai. Barabar zero mana hai. Ek rupaya allowed hai. Yeh boundary gate ke andar likhi hai. Receipt use dobara nahi likhti. Space bhi receipt ka hissa nahi hai. `main` `ok` aur `order-12 100` ke beech ek space jodta hai, isliye poori line teen tukdon se banti hai. Receipt sirf naam aur number ke beech ka space jaanti hai.

### Nayi lane nayi class hai

Open-closed ka matlab hai purana source band rahe aur naya behaviour nayi class se aaye. `FareLane` ek method maangta hai, `quote(int amount)`. `CardLane` `card ` aur amount return karti hai. `UpiLane` `upi ` aur amount return karti hai. `run` sirf `lane.quote(amount)` call karta hai. `run` ke andar `card` ya `upi` shabd nahi hai. Nayi lane, jaise upi, nayi class hai. `CardLane` ki file uske liye nahi khulti. `run` ki body bhi nahi khulti. `main` naya object pass karta hai.

Switch ulta karta hai. Method ke andar `case "card"` aur `case "upi"` purani file ko har nayi lane par kholte hain. Woh nayi baah purane method mein judti hai. Class file ko band rakhti hai. Isliye upi `UpiLane` hai, `run` ka naya case nahi. `quote(100)` card par `card 100` hai aur upi par `upi 100` hai. Amount dono mein wahi number hai. Farq lane ki class mein hai.

Jo caller parent type pakde use child surprise na de, yeh agle chapter mein aayega. Yahan dono lanes `quote` se string deti hain. Chhota port aur bahar se di hui lane uske baad ke chapter ka hissa hai. Is page par do rules hain: ek wajah ek class, aur nayi lane nayi class.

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

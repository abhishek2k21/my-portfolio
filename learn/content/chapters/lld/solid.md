---
title: "SOLID"
slug: solid
section: lld
description: "Amount check alag class hai, receipt alag. Checkout PayPort pe depend karta hai, lane bahar se aati hai."
tags: ["solid", "interface", "single-responsibility"]
code: java
template: concept
---

## Why it matters

Jo checkout class amount check kare, receipt ki line likhe, aur har payment vendor ka class naam jaane, woh har hafte alag wajah se badalti hai. Interviewer paanch letters alag sawaal ki tarah poochta hai. Sample mein ek class split aur ek chhota interface kaafi hain. Asli job mein checkout desk vendor ka class naam andar nahi likhti. Woh ek port leti hai, aur card ya wallet `main` bahar se deta hai.

## Definition

SOLID paanch rules ka naam hai jo ek class ko ek wajah se badalne dete hain. English term SOLID hai. Caller concrete class ko `new` se andar nahi banata. Woh chhota interface leta hai, aur asli object bahar se aata hai.

Chhota example: `AmountGate` amount `0` pe `reject` kehta hai aur `100` pe `ok`. `ReceiptLine` alag class hai. Woh `order-12 100` likhti hai. Check aur print ek class mein nahi baithe.

## How it works

### Ek wajah, ek class

S single responsibility ka short hai. Badalne ki ek wajah. Amount ka rule yeh hai ki `0` ya usse chhota amount `reject` hai, baaki `ok`. Receipt ka rule yeh hai ki naam aur number ek line mein kaise judenge. Yeh do wajah hain. `AmountGate.check` sirf `amount <= 0` dekhta hai. Woh naam nahi jaanta. `ReceiptLine.line` sirf `name + " " + amount` return karti hai. Woh yeh nahi jaanti ki zero reject hai.

`main` pehle `gate.check(0)` print karta hai. Woh `reject` hai. Phir woh `gate.check(100)` ko ek space se `receipt.line("order-12", 100)` se jodta hai. Check `ok` deta hai. Line `order-12 100` deti hai. Beech ka space `main` lagata hai, receipt nahi. Poori print `ok order-12 100` hai. Agar format badle, sirf `ReceiptLine` badalti hai. Agar zero ka rule badle, sirf `AmountGate` badalti hai. Ek hi class mein dono hone se har edit dono readers ko risk deta hai.

### Nayi lane nayi class hai

O open-closed ka short hai. Nayi behaviour nayi class se aati hai. Purani desk ka source band rehta hai. `PayPort` ke paas ek method hai, `pay(int amount)`. `CardLane` `card ` aur amount return karta hai. `WalletLane` `wallet ` aur amount return karta hai. `CheckoutDesk` ke paas `PayPort` field hai. `charge` sirf `port.pay(amount)` call karta hai. Desk ke andar `card` ya `wallet` shabd nahi hai.

Nayi lane, jaise upi, ek nayi class hai jo `PayPort` implement kare. Desk ki file waisi ki waisi rehti hai. `main` naya object pass karta hai. Yahi wajah hai ki switch desk ke andar nahi likha jaata. Switch har nayi lane pe purani file kholta hai. Class file ko band rakhti hai.

L Liskov ka short hai. Jo caller parent type pakde, use child se surprise nahi milna chahiye. `PayPort` promise karta hai ki `pay` ek string dega. Dono lanes wahi karti hain. Agar `WalletLane.pay` positive amount pe throw kare, desk jo `port.pay` call karti hai toot jaati hai. Caller ne interface padha tha, throw nahi. Isliye child parent ke contract ko chhota nahi karta. Woh extra rule, jaise sirf even amount, child pe chhupakar nahi lagata.

### Chhota interface, aur depend abstraction pe

I interface segregation ka short hai. Interface utna hi ho jitna caller use kare. `PayPort` mein sirf `pay` hai. Refund, invoice, aur email us par nahi hain. Agar woh methods interface pe hon, har lane ko khaali body likhni padegi. Card lane refund na karti ho tab bhi compile usse method maangega. Chhota interface isliye hai taaki lane sirf woh kaam implement kare jo desk call karti hai. Doosra kaam doosra interface ho sakta hai. Usse yahan nahi jodna.

D dependency inversion ka short hai. Upari class neeche ki concrete class pe depend nahi karti. Dono interface pe depend karti hain. `CheckoutDesk` `CardLane` ko `new` nahi karti. Constructor `PayPort` leta hai. `main` `new CheckoutDesk(new CardLane()).charge(100)` karta hai. Print `card 100` hai. Wahi desk `new WalletLane()` ke saath `wallet 100` deti hai. Desk ka source dono baar same hai. Composition `main` mein hai. Agar desk khud `new CardLane()` likhe, wallet wala test desk ko edit maangega. Test aur naya vendor dono phir ek hi file pe atak jaate hain.

`charge` amount ko dobara check nahi karta. Is chapter mein validation `AmountGate` ka kaam hai. Payment `PayPort` ka kaam hai. Dono programs alag files hain, isliye ek object dono rules ek saath nahi chalata. Interview mein aap unhe jod sakte ho: pehle gate, phir port. Yahan print alag hai taaki har rule apni line pe dikhe.

| | PayPort | Desk ke andar CardLane |
| --- | --- | --- |
| Kya hai | Desk interface pe call karti hai | Desk khud concrete class banati hai |
| Syntax | `CheckoutDesk(PayPort port)` | `new CardLane()` desk ke method mein |
| Kab use karo | Jab lane badal sake | Jab lane hamesha ek hi ho aur kabhi na badle |
| Speed ya memory | Ek virtual call | Seedha call, koi swap nahi |
| Common pitfall | Interface ko unused methods se bhar dena | Wallet test ke liye desk edit ho |

Lane badal sakti ho to `PayPort` chuno, kyunki desk ka source same rehta hai. Concrete `new` tab chuno jab class sach mein kabhi na badle.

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
        // One class checks the amount. Another class prints the receipt line.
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

Ab do desks. Ek ke paas card lane hai, ek ke paas wallet lane. `charge(100)` kya bolega? Output se pehle dono lines guess karo.

```java CheckoutPort.java run
interface PayPort {
    String pay(int amount);
}

class CardLane implements PayPort {
    public String pay(int amount) {
        return "card " + amount;
    }
}

class WalletLane implements PayPort {
    public String pay(int amount) {
        return "wallet " + amount;
    }
}

class CheckoutDesk {
    private final PayPort port;

    CheckoutDesk(PayPort port) {
        this.port = port;
    }

    String charge(int amount) {
        return port.pay(amount);
    }
}

public class CheckoutPort {
    public static void main(String[] args) {
        // The desk depends on PayPort. The concrete lane is passed in.
        System.out.println(new CheckoutDesk(new CardLane()).charge(100));
        System.out.println(new CheckoutDesk(new WalletLane()).charge(100));
    }
}
```

**Expected output**

```output
card 100
wallet 100
```

Pehli desk `CardLane` rakhti hai. `pay` `card 100` deta hai. Doosri desk `WalletLane` rakhti hai. `pay` `wallet 100` deta hai. `CheckoutDesk.charge` dono baar sirf `port.pay` hai. Jo badla, woh `main` ka argument hai, desk ki body nahi.

Khud try karo. `new CheckoutDesk(new CardLane()).charge(40)` kya return karega?

:::answer
`card 40`. Lane amount ko string mein jodti hai. Desk amount ko dubara format nahi karti. `40` gate se nahi guzra, kyunki yeh doosri file hai aur `charge` validation nahi karta.
:::

## Common mistakes

- Receipt ka text `AmountGate.check` ke andar rakhna, taaki format aur rule ek saath badlein.
- Desk ko `card` aur `wallet` shabd sikhana. Woh shabd lanes pe hain.
- Interface mein woh methods rakhna jinhe sirf ek lane use kare.
- Child class ko us method pe throw karwana jiska jawab parent ne string se promise kiya.
- `new CardLane()` desk ke andar likhna, phir wallet ke liye desk edit karna.

## Summary

- **Ek wajah.** `AmountGate` amount check karti hai, aur `ReceiptLine` sirf naam aur number ki line banati hai.
- **Reject.** Amount `0` `reject` hai. Amount `100` receipt ke saath `ok order-12 100` print karta hai.
- **Port.** `CheckoutDesk` `PayPort` leti hai. `charge` sirf `port.pay` call karta hai.
- **Lane.** Card `card 100` deta hai. Wallet `wallet 100` deta hai. Desk ka source same rehta hai.
- **Contract.** Child `pay` pe string deta hai. Woh parent ke promise ko throw se nahi todta.

Agla chapter UML hai, jahan class box naam, field, aur method dikhata hai.

## Practice

1. `AmountGate.check(-5)` kya return karta hai, aur `ReceiptLine` is sawal mein kyun nahi chalti?

:::answer
Return `reject` hai. `-5 <= 0` true hai, isliye `ok` branch chalti hi nahi. Receipt alag class hai aur is call mein use kiya hi nahi gaya. Format ka code validation ke rejection mein shamil nahi hai.
:::

2. `CheckoutDesk` ke andar `if (port card hai)` likh doge to nayi upi lane pe kya edit hoga?

:::answer
Desk ki file khulegi, kyunki naya shabd us `if` mein judna padega. `PayPort` wale design mein upi ek nayi class hai jo `pay` implement karti hai. `main` use constructor mein deta hai. `charge` waisa hi rehta hai, sirf `port.pay(amount)`.
:::

## Interview Q&A

:::qa
Single responsibility is sample mein kahan dikhti hai?
---
`AmountGate` sirf yeh decide karti hai ki amount `0` se bada hai ya nahi. `ReceiptLine` sirf naam aur number ko ek line mein jodti hai. Dono ke badalne ki wajah alag hai. Zero ka rule badle to gate badalti hai. Line ka format badle to receipt badalti hai. Ek class mein dono hone se har edit dono kaamon ko chhoo leti hai.
:::

:::qa
Open-closed desk pe kaise lagta hai?
---
Nayi payment lane ek nayi class hai jo `PayPort` implement karti hai. `CheckoutDesk.charge` edit nahi hota. Woh `port.pay` call karta rehta hai. `main` naya object pass karta hai. Switch jo desk ke andar `card` aur `wallet` jaanta ho, har nayi lane pe purani file kholta hai. Class file band rehti hai, nayi class khulti hai.
:::

:::qa
Dependency inversion yahan concrete class se kaise alag hai?
---
`CheckoutDesk` `CardLane` ko `new` nahi karti. Constructor `PayPort` leta hai. Card wala `charge(100)` `card 100` deta hai. Wahi desk wallet ke saath `wallet 100` deti hai. Desk ka source same hai. Agar desk khud `new CardLane()` likhe, wallet wala run desk ko edit maangega. Upari class interface pe depend karti hai, neeche ki class pe nahi.
:::

:::qa
Liskov aur chhota interface alag kyun hain?
---
Liskov kehta hai ki child parent ke caller ko surprise na de. `pay` string promise karta hai, isliye lane positive amount pe throw nahi karti. Chhota interface alag baat hai. `PayPort` mein sirf `pay` hai, taaki har lane ko refund ya email ki khaali body na likhni pade. Ek rule substitution ka hai. Doosra rule interface ki lambai ka hai.
:::

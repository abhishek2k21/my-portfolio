---
title: "ISP aur DIP"
slug: isp-dip
section: lld
description: "PayPort par sirf pay hai. Checkout us port par depend karta hai. main CardLane ya WalletLane pass karta hai."
tags: ["isp", "dip", "payport"]
code: java
template: concept
---

## Why it matters

Agar interface par refund, invoice, aur email bhi hon, to har lane ko woh methods likhne padte hain jinhe checkout call hi nahi karta. Agar desk khud `new CardLane()` likhe, to wallet wala test desk ki file kholta hai. Interviewer chhota interface aur bahar se aaya hua object alag poochta hai. Asli job mein checkout `PayPort` leti hai, aur `main` card ya wallet pass karta hai. Desk lane ka class naam andar likhe to har nayi lane purani file kholti hai.

## Definition

Chhota interface sirf woh method rakhta hai jo caller use karta hai, aur upar wali class concrete class ko `new` nahi karti. English mein pehle rule ko interface segregation kehte hain aur doosre ko dependency inversion. `PayPort` par sirf `pay` hai. `CheckoutDesk` us port par depend karti hai. `main` `CardLane` ya `WalletLane` pass karta hai. Desk ke andar lane ka naam nahi hai.

Chhota example: card `card 100` deta hai. Wallet `wallet 100` deta hai. Wahi desk wallet par `wallet 40` bhi de sakti hai.

## How it works

### PayPort par sirf pay hai

`PayPort` ek method maangta hai, `pay(int amount)`. Refund, invoice, aur email us par nahi hain. Checkout `charge` ke andar sirf `port.pay(amount)` call karti hai. Use doosra method chahiye hi nahi. Agar woh methods interface par hon, `CardLane` aur `WalletLane` dono ko khaali body likhni padegi. Wallet refund na karti ho, tab bhi compiler method maangega. Chhota interface isliye hai taaki lane sirf woh kaam likhe jo desk call karti hai.

`CardLane.pay` `card ` aur amount return karti hai. `WalletLane.pay` `wallet ` aur amount return karti hai. Dono `String` deti hain. Amount ke aage lane ka shabd hai. Desk woh shabd nahi jaanti. Woh `port.pay` ka return seedha lautati hai. `charge(100)` card par `card 100` hai aur wallet par `wallet 100` hai. `charge(40)` isi tarah `wallet 40` ya `card 40` hai. Desk amount ko dobara format nahi karti.

Doosra kaam, jaise refund, doosra interface ho sakta hai. Use `PayPort` par mat jodo. Jo lane refund karti hai, woh doosra interface implement karegi. Jo nahi karti, woh compile par khaali method nahi likhegi. Caller jo sirf pay maange, use refund dikhe hi nahi.

### Desk concrete class ko new nahi karti

`CheckoutDesk` ke paas `PayPort` field hai. Constructor wahi leta hai. `charge` field par `pay` call karti hai. Class ke andar `new CardLane()` nahi hai. `new WalletLane()` bhi nahi hai. `main` `new CheckoutDesk(new CardLane())` likhta hai, ya `new CheckoutDesk(new WalletLane())`. Composition `main` mein hai. Desk ka source dono runs mein same hai.

Agar desk khud `new CardLane()` likhe, to wallet wala run desk ko edit maangega. Test aur nayi lane dono ek hi file par atak jaate hain. Bahar se pass karna isliye hai taaki desk lane ka naam na seekhe. Upar wali class neeche ki concrete class par depend nahi karti. Dono `PayPort` par depend karti hain. Lane interface implement karti hai. Desk interface leti hai. `main` dono ko jodta hai.

`charge` amount ko gate se nahi guzaarta. Amount ka check is chapter ka kaam nahi hai. Yahan sawal yeh hai ki kaun call karta hai aur kaun object deta hai. `40` bhi `pay` tak pahunchta hai, kyunki desk validation nahi karti. Print lane ka shabd aur number hai.

Field `private final` hai. `main` constructor mein jo port de, `charge` use badal nahi sakti. Ek desk ek lane pakde rehti hai. Doosri desk doosra port leti hai. Card wali desk aur wallet wali desk do objects hain. Ek par `charge` doosri ke port ko nahi chhuta. `pay` public hai, kyunki lane doosri class hai aur interface ka contract caller ko dikhta hai. Package-private method desk ke bahar se interface ka wada nahi banata. Isliye `CardLane` aur `WalletLane` `public String pay` likhti hain. Desk unhe field ke through call karti hai, class ke naam se nahi. Do desks ek saath `card 100` aur `wallet 100` deti hain, kyunki har desk ka port alag object hai.

| | PayPort | Desk ke andar new CardLane |
| --- | --- | --- |
| Kya hai | Desk interface par call karti hai | Desk khud concrete class banati hai |
| Syntax | `CheckoutDesk(PayPort port)` | `new CardLane()` desk ke method mein |
| Kab use karo | Jab lane badal sake | Jab lane hamesha ek hi ho |
| Speed ya memory | Ek call interface se | Seedha call, koi swap nahi |
| Common pitfall | Interface par refund jod dena | Wallet ke liye desk edit ho |

Lane badal sakti ho to `PayPort` chuno, kyunki desk ka source same rehta hai aur interface par sirf `pay` rehta hai.

## Example

Card lane aur wallet lane `charge(100)` kya bolenge? Dono lines output se pehle guess karo.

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
        // Checkout depends on PayPort. main passes CardLane or WalletLane.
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

Pehli desk `CardLane` rakhti hai. `pay` `card 100` deta hai. Doosri desk `WalletLane` rakhti hai. `pay` `wallet 100` deta hai. `CheckoutDesk.charge` dono baar sirf `port.pay` hai. Jo badla, woh `main` ka argument hai, desk ki body nahi. Interface par refund nahi hai, isliye lane use likhti nahi.

Ab `main` pehle wallet `40` pass karta hai, phir card `40`. Desk ka source same rahega ya nahi, yeh output se pehle guess karo.

```java LanePass.java run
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

public class LanePass {
    public static void main(String[] args) {
        // The desk calls pay only. main passes the lane.
        System.out.println(new CheckoutDesk(new WalletLane()).charge(40));
        System.out.println(new CheckoutDesk(new CardLane()).charge(40));
    }
}
```

**Expected output**

```output
wallet 40
card 40
```

Pehli line wallet hai, kyunki `main` ne `WalletLane` di. Doosri line card hai, kyunki `main` ne `CardLane` di. Amount `40` hai. `charge` use `pay` ko de deti hai. Desk ne `new WalletLane()` andar nahi likha. Interface chhota hai, sirf `pay`.

Khud try karo. `new CheckoutDesk(new CardLane()).charge(40)` kya return karega?

:::answer
`card 40`. Lane amount ko string mein jodti hai. Desk amount ko dobara format nahi karti. `PayPort` par sirf `pay` hai, isliye refund is call mein hai hi nahi. `main` ne `CardLane` pass kiya, desk ne use `new` nahi kiya.
:::

## Common mistakes

- `PayPort` par refund rakhna, jab checkout sirf `pay` call karti hai.
- Desk ke andar `new CardLane()` likhna, phir wallet ke liye desk edit karna.
- `charge` ke andar `card` ya `wallet` shabd likhna. Woh shabd lanes par hain.
- Amount ko desk mein dobara format karna. Lane string banati hai.
- Do lanes ko ek hi `if` se pehchanna. `main` alag object pass karta hai.

## Summary

- **PayPort.** Interface par sirf `pay` hai. Refund is contract mein nahi hai.
- **Desk.** `CheckoutDesk` `PayPort` leti hai. `charge` sirf `port.pay` call karti hai.
- **main.** `CardLane` `card 100` deti hai. `WalletLane` `wallet 100` deti hai.
- **40.** Wahi desk `wallet 40` aur `card 40` deti hai, jab `main` lane badalta hai.
- **new bahar.** Desk concrete class ko `new` nahi karti. `main` object pass karta hai.

Agla chapter UML hai, jahan class ka box naam, field, aur method dikhata hai.

## Practice

1. `CheckoutDesk` ke andar `if (port card hai)` likhoge to nayi lane par kya edit hoga?

:::answer
Desk ki file khulegi, kyunki naya shabd us `if` mein judna padega. `PayPort` wale design mein nayi lane ek nayi class hai jo `pay` implement karti hai. `main` use constructor mein deta hai. `charge` waisa hi rehta hai, sirf `port.pay(amount)`. Desk lane ka naam nahi seekhti.
:::

2. Wallet refund na kare aur `PayPort` par `refund` ho, to compile kya maangega?

:::answer
`WalletLane` ko `refund` ki body likhni padegi, chahe woh khaali ho. Checkout us method ko call karti hi nahi. Chhota `PayPort` sirf `pay` rakhta hai, isliye wallet use extra method nahi deti. Refund alag interface par ho sakta hai, is port par nahi.
:::

## Interview Q&A

:::qa
Interface segregation is PayPort par kahan dikhti hai?
---
`PayPort` mein sirf `pay` hai. `CheckoutDesk.charge` wahi call karti hai. Refund, invoice, aur email interface par nahi hain, kyunki desk unhe use nahi karti. Moti interface har lane se khaali body maangti. Chhota interface lane ko sirf woh kaam likhwata hai jo caller sach mein call karta hai.
:::

:::qa
Dependency inversion concrete new se kaise alag hai?
---
`CheckoutDesk` `CardLane` ko `new` nahi karti. Constructor `PayPort` leta hai. `main` card de to `charge(100)` `card 100` deta hai. Wahi desk wallet ke saath `wallet 100` deti hai. Desk ka source same hai. Andar `new CardLane()` hota to wallet wala run desk ko edit maangta. Upar wali class interface par depend karti hai.
:::

:::qa
charge(40) alag print kyun karta hai?
---
`main` pehle `WalletLane` pass karta hai, isliye line `wallet 40` hai. Phir `CardLane` pass karta hai, isliye line `card 40` hai. `charge` dono baar `port.pay(40)` hai. Desk ne amount ko naya format nahi diya. Lane ne shabd aur number jode. Desk ki body dono lines ke liye same hai.
:::

:::qa
Refund alag interface par kyun jaata hai?
---
Checkout refund call nahi karti. Use `PayPort` par rakhoge to `CardLane` aur `WalletLane` dono ko method likhna padega. Wallet refund na karti ho tab bhi compile use maangega. Doosra interface un lanes ke liye hai jo refund karti hain. Jo sirf pay karti hai, woh chhote `PayPort` par rehti hai.
:::

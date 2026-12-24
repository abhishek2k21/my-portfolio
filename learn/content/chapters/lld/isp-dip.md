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

Agar interface mein refund, invoice, aur email bhi daal diye jaayein, to har payment lane ko aise methods likhne padte hain jinhe checkout kabhi call hi nahi karta. Aur agar desk khud `new CardLane()` likh le, to wallet lane test karne ke liye bhi desk ki file kholni padegi. Interviewer chhota interface aur bahar se object pass karne ko alag-alag poochta hai. Asli job mein checkout `PayPort` interface leta hai, aur `main` card ya wallet pass karta hai; agar desk ke andar concrete class ka naam likha ho, to har nayi lane par purani file kholni padti hai.

## Definition

Chhota interface sirf wahi methods rakhta hai jo caller use karta hai, aur upar wali class neeche ki concrete class ko `new` se nahi banati. English mein pehle rule ko interface segregation aur doosre ko dependency inversion kehte hain. Yahan `PayPort` par sirf `pay` hai, `CheckoutDesk` usi port par depend karta hai, aur `main` `CardLane` ya `WalletLane` pass karta hai bina desk ko unka naam bataye.

Chhota example: card `card 100` deta hai, wallet `wallet 100` deta hai, aur wahi desk wallet lane par `wallet 40` bhi deta hai.

## How it works

### PayPort par sirf pay hai

`PayPort` sirf ek method `pay(int amount)` maangta hai—refund, invoice, aur email is par nahi hain. `charge` ke andar checkout sirf `port.pay(amount)` call karta hai aur use kisi doosre method ki zaroorat nahi hai. Agar woh extra methods interface par hote, to `CardLane` aur `WalletLane` dono ko khaali body likhni padti—bhale hi wallet refund support na kare, compiler phir bhi method maangta. Interface chhota rakhne se har lane sirf wahi kaam likhti hai jo checkout sach mein call karta hai.

`CardLane.pay` `"card "` ke saath amount deta hai aur `WalletLane.pay` `"wallet "` ke saath amount deta hai. Amount ke aage apna label lane khud lagati hai; desk ko woh label nahi pata hota aur woh `port.pay` ka return seedha wapas kar deta hai. Isliye `charge(100)` card par `card 100` aur wallet par `wallet 100` deta hai, aur `charge(40)` bina desk ke reformat kiye `wallet 40` ya `card 40` deta hai.

Refund jaisa doosra kaam ek alag interface par hona chahiye, `PayPort` par nahi. Jo lane refund support karti hai woh us doosre interface ko implement karegi, aur jo nahi karti use compiler ko khush karne ke liye khaali method nahi likhna padega; saath hi jo caller sirf payment karta hai use refund dikhega bhi nahi.

### Desk concrete class ko new nahi karti

`CheckoutDesk` mein ek `PayPort` field hai jo constructor ke through aata hai, aur `charge` usi field par `pay` call karta hai. Desk ke andar kahin bhi `new CardLane()` ya `new WalletLane()` nahi likha hai; balki `main` `new CheckoutDesk(new CardLane())` ya `new CheckoutDesk(new WalletLane())` banakar deta hai. Wiring `main` mein hoti hai, isliye dono runs mein desk ka source code bilkul same rehta hai.

Agar desk khud `new CardLane()` likh le, to wallet wale run ke liye desk ko edit karna padega, jisse tests aur nayi lanes ek hi file par atak jaate hain. Lane ko bahar se pass karne se desk ko lane ka naam jaanne ki zaroorat nahi padti: upar wali class neeche ki concrete class par depend nahi karti, balki dono `PayPort` par depend karte hain aur `main` unhe jodta hai.

Dhyan dein ki `charge` amount ko kisi validation gate se nahi guzaarta, kyunki amount check karna is chapter ka kaam nahi hai. Yahan sawaal yeh hai ki kaun call karta hai aur kaun object supply karta hai, isliye `40` seedha `pay` tak pahunchkar lane ka naam aur number print kar deta hai.

Field `private final` hai, isliye `main` ne constructor mein jo port diya, `charge` use badal nahi sakta. Ek desk ek lane pakde rehta hai aur doosri desk doosra port le sakti hai, isliye card desk aur wallet desk ek doosre ko affect nahi karte. `pay` ko `public` rakha gaya hai kyunki interface ka contract har caller ko dikhna chahiye; isliye `CardLane` aur `WalletLane` `public String pay` likhti hain, aur dono desks apne-apne port objects ke through `card 100` aur `wallet 100` return karte hain.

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

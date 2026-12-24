---
title: "Vending machine"
slug: vending-machine
section: lld
description: "Price 20 hai, 50 daalo, refund 30. Cancel poora box lautata hai, aur doosra cancel 0 lautata hai."
tags: ["vending", "refund", "state"]
code: java
template: concept
---

## Why it matters

Vending machine ka core state ek hi field hai: box mein kitne coins hain. `vend` aur `cancel` dono is field ko zero par le aate hain, lekin dono ka kaam bilkul alag hai—`vend` item ki price rakhkar bacha hua change lautata hai, jabki `cancel` bina item diye poora box wapas kar deta hai. Interviewer aksar poochta hai ki doosra `cancel` `0` kyun return karta hai. Asli job mein agar box clear karna bhool jaayein, to agla customer pichhle customer ke bache hue coins se item kharid lega.

## Definition

Coin box ek integer balance hai, aur sirf `vend` ya `cancel` hi use zero par laate hain—English mein is number ko machine state kehte hain. `vend` tabhi item deta hai jab coins price se kam na hon aur `coins - price` change lautata hai, jabki `cancel` box mein rakha poora paisa wapas kar deta hai.

Chhota example: price `20` aur `insert(50)` par `inserted 50` aur phir `item refund 30` print hota hai; `cancel` wale example mein `15` daalne par pehla refund `15` aur doosra `0` aata hai.

## How it works

### Vend change deta hai aur box zero karta hai

`CoinMachine` constructor se `price` leta hai aur `coins` `0` se shuru hota hai. `insert(amount)` `coins += amount` karke `"inserted " + coins` return karta hai, isliye ek se zyada inserts aapas mein jud jaate hain; sample ek baar `50` daalta hai, jisse `inserted 50` print hota hai.

`vend` sabse pehle `coins < price` check karta hai: agar paise kam hain, to yeh `"need " + (price - coins)` return karta hai aur `coins` ko waisa hi chhod deta hai taaki agla insert usi total mein jud sake. Kyunki `50`, `20` se chhota nahi hai, sample mein yeh branch nahi chalti.

Jab coins kaafi hote hain, tab `refund = coins - price` (`50 - 20 = 30`) nikalta hai, `coins = 0` set hota hai, aur `"item refund " + refund` (`item refund 30`) return hota hai. Price `20` sale mein reh jaata hai aur sirf change bahar jaata hai, aur `coins` ko zero karne se agle customer ko `30` pehle se pade hue nahi milte. Agar aap `coins = 0` bhool jaayein, to doosra `vend` `need 20` dene ke bajaye unhi bache hue coins se ek aur item de dega. Kyunki state seedha `coins` mein hai, kisi alag flag ki zaroorat nahi padti.

### Cancel poora box deta hai, price nahi jaanta

`CancelTill` mein `price` field hi nahi hai: `insert(15)` par `coin 15` print hota hai, aur `cancel()` pehle `back = coins` save karta hai, phir `coins = 0` karta hai, aur `"refund " + back` return karta hai. Clear karne se pehle `back` save karna zaroori hai—agar pehle `coins = 0` kar doge, to box mein `15` hone ke bawajood refund `0` milega.

Pehla `cancel()` `refund 15` print karta hai, aur doosra `cancel()` `0` padhta hai kyunki pehli call box khaali kar chuki hai, isliye `refund 0` print hota hai. Yeh `0` koi error ya `"already cancelled"` message nahi hai—yeh bas `coins` field ki current value `0` dikhata hai.

`vend` ke ulta, `cancel` koi change nahi nikalta kyunki sale hui hi nahi, isliye poore `15` wapas jaate hain. Dono operations `coins` ko `0` par chhodte hain, bhale hi beech ka hisaab alag ho.

### Kam coins vend nahi karte

`coins < price` hone par koi item nahi milta: price `20` par `insert(10)` karne se `vend` `need 10` return karta hai aur `10` box mein hi rehta hai. Agla `insert(10)` total ko `20` kar dega, jiske baad `vend` item aur `item refund 0` dega.

Kabhi bhi `price` ko refund mat banao: `50` daalne par `20` lautana galat hai kyunki customer ko `30` wapas chahiye aur machine ko `20` rakhne hain. Code `coins - price` return karke box ko `0` kar deta hai, isliye sale is baat se hi pata chal jaati hai ki refund sirf bacha hua change hai, poora insert kiya gaya paisa nahi.

| | Vend | Cancel |
| --- | --- | --- |
| Kya hai | Sale, change `coins - price` | Sale nahi, poora box wapas |
| Syntax | `coins = 0` aur `item refund` | `back = coins` phir `coins = 0` |
| Kab use karo | Coins price se kam na hon | Item nahi liya, user ruk gaya |
| Speed ya memory | Ek subtract, ek clear | Ek clear, subtract nahi |
| Common pitfall | Price ko hi refund kar dena | Number dekar field mein coins chhod dena |

Coins price cover karein to vend chuno. Sale na ho to cancel chuno. Dono `coins` ko `0` karte hain.

## Example

Cola `20` ka hai. `50` daalne pe refund kitna hai? Dono lines output se pehle guess karo.

```java VendRefund.java run
class CoinMachine {
    private final int price;
    private int coins;

    CoinMachine(int price) {
        this.price = price;
    }

    String insert(int amount) {
        coins += amount;
        return "inserted " + coins;
    }

    String vend() {
        if (coins < price) {
            return "need " + (price - coins);
        }
        int refund = coins - price;
        coins = 0;
        return "item refund " + refund;
    }
}

public class VendRefund {
    public static void main(String[] args) {
        // Cola costs 20. Insert 50. The machine gives the item and refunds 30.
        CoinMachine machine = new CoinMachine(20);
        System.out.println(machine.insert(50));
        System.out.println(machine.vend());
    }
}
```

**Expected output**

```output
inserted 50
item refund 30
```

`insert` coins ko `50` karta hai. `50 < 20` false hai. Refund `30` hai. Phir coins `0` hain. Line item aur change dono bolti hai. Price `20` print nahi hota. Woh box se kat kar sale mein reh jaata hai.

Ab cancel. `15` daalo, cancel karo, phir dubara cancel. Teen lines output se pehle guess karo.

```java CancelRefund.java run
class CancelTill {
    private int coins;

    String insert(int amount) {
        coins += amount;
        return "coin " + coins;
    }

    String cancel() {
        int back = coins;
        coins = 0;
        return "refund " + back;
    }
}

public class CancelRefund {
    public static void main(String[] args) {
        // The item is out, so cancel returns the full 15. A second cancel returns 0.
        CancelTill till = new CancelTill();
        System.out.println(till.insert(15));
        System.out.println(till.cancel());
        System.out.println(till.cancel());
    }
}
```

**Expected output**

```output
coin 15
refund 15
refund 0
```

`insert` total `15` bolta hai. Pehla `cancel` `15` save karta hai, field `0` karta hai, `refund 15` deta hai. Doosra `cancel` `0` padhta hai. `refund 0` isliye hai kyunki pehli call coins nikal chuki thi. Price is file mein hai hi nahi.

Khud try karo. Price `20` pe sirf `insert(10)` ke baad `vend` kya return karega, aur coins kitne rehengen?

:::answer
`need 10`. `10 < 20` true hai, isliye refund branch nahi chalti. Coins `10` pe rehte hain. Box zero nahi hota. Agla `insert(10)` total `20` karega. Tab vend `item refund 0` dega, kyunki change `20 - 20` hai.
:::

## Common mistakes

- Vend pe `coins = 0` bhoolna, taaki agla customer bache hue paise se kharid le.
- Refund mein `coins - price` ki jagah price lautana. `50` pe change `30` hai, `20` nahi.
- Cancel pe number return karke coins field mein chhod dena. Doosra cancel phir `15` dega.
- Kam insert ko item maan lena. `coins < price` pe line `need` hai.
- Doosre cancel ko error banana. `refund 0` ka matlab box pehle se khaali hai.

## Summary

- **State.** Coin field hi state hai. Vend aur cancel use zero pe laate hain.
- **Change.** Price `20` aur insert `50` pe pehli line `inserted 50` hai, phir `item refund 30`.
- **Clear.** Refund `50 - 20` hai, aur box `0` ho jaata hai taaki agla customer na kharid le.
- **Cancel.** `15` ka pehla cancel `refund 15` hai. Doosra `refund 0` hai.
- **Need.** Kam coins item nahi dete. Field tab tak rehti hai jab tak cancel ya kaafi coin na aaye.

Agla course Java Concurrency hai, jahan ek se zyada kaam ek saath chalega.

## Practice

1. `insert(50)` aur `vend` ke baad dubara `vend` kya return karega? Coins kitne hain?

:::answer
`need 20`. Pehle vend ne refund `30` diya aur `coins = 0` kiya. `0 < 20` true hai. Item dobara nahi milta. `need` ke baad bhi coins `0` rehte hain, kyunki kam wali branch field nahi likhti. Box clear isliye zaroori tha taaki yeh doosra vend bache hue `30` se item na de.
:::

2. `CancelTill` pe `insert(15)` ke baad `cancel` se pehle field clear kar doge to pehli refund line kya hogi?

:::answer
`refund 0`. `cancel` pehle `back = coins` karta hai. Field pehle se `0` ho to `back` `0` hai. Sample pehle save karta hai, phir clear karta hai, isliye `refund 15` hai. Clear ko return se pehle karna, save ke bina, customer ko uske `15` nahi deta.
:::

## Interview Q&A

:::qa
50 insert aur price 20 pe refund 30 kyun hai?
---
`vend` dekhta hai `50 < 20` false hai. `refund = coins - price` hai, matlab `30`. Phir `coins = 0`. Line `item refund 30` hai. Price wapas nahi jaata. Woh sale hai. Change bahar jaata hai. Agar price hi return karo, customer ko `20` milenge aur `30` ka hisaab galat ho jaayega. Box zero hai, isliye agla customer in coins se nahi kharidta.
:::

:::qa
Doosra cancel 0 kyun deta hai?
---
Pehla `cancel` `back = 15` karta hai, `coins = 0` karta hai, aur `refund 15` return karta hai. Doosri call `back` ko `0` paati hai, kyunki field pehle hi clear ho chuka. Line `refund 0` hai. Yeh alag error string nahi hai. Yeh wahi field hai. CancelTill price nahi jaanta, isliye woh change nahi nikalta. Woh poora box lautata hai, ya `0` jab box khaali ho.
:::

:::qa
Kam coins pe item kyun nahi milta?
---
`coins < price` pe `vend` `"need "` aur bacha hua farak return karta hai. `insert(10)` price `20` pe `need 10` hai. Coins `10` pe rehte hain. Branch field ko zero nahi karti. Agla insert jud sakta hai. `20` poora hone pe refund `0` hoga aur item milega. Kam paise ko item kehna sale ko bina price ke de deta.
:::

:::qa
Vend aur cancel dono zero kyun karte hain?
---
Dono ke baad box khali hona chahiye, warna agla customer pichhle coins se kharid lega. Vend zero isliye karta hai kyunki change nikal chuka aur price sale mein reh gaya. Cancel zero isliye karta hai kyunki poora box wapas ja chuka, sale hui hi nahi. Kaam alag hai. Aakhri field dono mein `0` hai. Doosra cancel us `0` ko `refund 0` karke dikhata hai.
:::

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

Vending machine ka state ek field hai: box mein kitne coins hain. Vend aur cancel dono us field ko zero pe laate hain, lekin kaam alag hai. Vend price rakh kar change deta hai, aur cancel poora box lautata hai bina item diye. Interviewer yeh bhi poochta hai ki doosra cancel 0 kyun hai. Asli job mein box clear kiye bina agla customer pichhle customer ke paise se kharid lega.

## Definition

Coin box ek number hai, aur vend ya cancel hi use zero pe laate hain. English mein is number ko machine state kehte hain. Vend tabhi item deta hai jab coins price se kam na hon. Refund `coins - price` hai. Cancel jo box mein hai wahi lautata hai.

Chhota example: price `20`, insert `50`, line `inserted 50` phir `item refund 30`. Cancel pe `15` daalo to pehla refund `15` hai aur doosra `0`.

## How it works

### Vend change deta hai aur box zero karta hai

`CoinMachine` price constructor se leta hai aur `coins` `0` se shuru hota hai. `insert` `coins += amount` karta hai aur `"inserted "` + coins return karta hai. Do insert judenge. Sample ek baar `50` daalta hai, isliye line `inserted 50` hai.

`vend` pehle `coins < price` dekhta hai. True ho to `"need "` + `(price - coins)` return hota hai. Coins field mein rehte hain. Kam paise item nahi dete, aur box khali bhi nahi hota. Agla insert usi total mein jud sakta hai. Sample yeh branch nahi chalaata. `50` `20` se chhota nahi hai.

Kaafi coins pe `refund = coins - price` hai. `50 - 20` `30` hai. Phir `coins = 0`. Return `"item refund "` + refund hai. Line `item refund 30` hai. Price wapas nahi jaata. Woh sale ka hissa hai. Change hi bahar jaata hai. Box zero isliye hota hai taaki agla customer `30` pe khada na mile. Agar clear bhool jao, agla `vend` unhi coins se phir item de dega.

`vend` ke baad dubara `vend` `need 20` dega, kyunki coins `0` hain aur price `20` hai. Sample woh teesri call nahi karta. Rule field se aata hai, alag flag se nahi. Item diya ya nahi, yeh coins aur price ke compare se pata chalta hai.

### Cancel poora box deta hai, price nahi jaanta

`CancelTill` ke paas price hai hi nahi. `insert` `"coin "` + coins return karta hai. `15` pe line `coin 15` hai. `cancel` pehle `back = coins` karta hai, phir `coins = 0`, phir `"refund "` + back. Order yeh hai taaki number save ho, field clear ho, phir wahi saved number jaaye. Pehle clear karoge to refund `0` ho jaayega jab box mein `15` the.

Pehla cancel `refund 15` hai. Doosra cancel `back` `0` paata hai, kyunki pehli call field zero kar chuki. Line `refund 0` hai. Yeh error nahi hai. Yeh proof hai ki coins nikal chuke. Method "already cancelled" nahi kehta. Woh field padhta hai. Field `0` hai to print `0` hai.

Cancel change nahi nikalta, kyunki sale hui hi nahi. `15` poora wapas jaata hai. Vend `50` mein se `20` rakhta aur `30` deta. Dono zero pe khatam hote hain. Beech ka hisaab alag hai. CancelTill price ke bina isliye hai taaki cancel ka rule sale ke price se mix na ho.

### Kam coins vend nahi karte

`coins < price` pe item line nahi banti. `insert(10)` price `20` pe `vend` `need 10` kehta hai. `10` box mein rehta hai. Doosra `insert(10)` total `20` karega, phir vend refund `0` dega aur item dega. Yeh file woh do insert nahi chalaati. Formula wahi hai: refund `coins - price`, aur kam pe refund hai hi nahi.

Price ko refund mat banao. `50` pe price `20` lautana galat hai. Customer ko `30` chahiye, aur machine ko `20` chahiye. Code `coins - price` return karta hai, price nahi. Phir box `0` hai. Machine ke "rakhe hue" paise alag field nahi hain. Sale is baat se dikhti hai ki refund change hai, poora insert nahi.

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

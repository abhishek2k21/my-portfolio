---
title: "Vending machine"
slug: vending-machine
section: lld
description: "Price 20, 50 daalo, refund 30. Cancel coins lautata hai, aur doosra cancel 0 lautata hai."
tags: ["vending","refund","state"]
code: java
---

## Why it matters

Vending machine ek chhoti state machine hai jise aap ek field mein pakad sako: box mein kitne coins hain. Vend aur cancel akle tarike hain jin se woh field zero pe lautti hai, aur unke kaam alag hain. Agar dono paths coins clear karna bhool jaayein, agla customer pichhle customer ke paise se kharidega.

## Definition

CoinMachine price aur coin total store karta hai. insert jodta hai aur total batata hai. vend mana karta hai jab total price se kam ho aur coins box mein chhod deta hai. Jab total kaafi ho, vend refund nikalta hai coins minus price, coins ko 0 karta hai, aur refund return karta hai. CancelTill ke paas price nahi. cancel jo box mein hai woh return karta hai aur use 0 karta hai. Doosra cancel 0 return karta hai kyunki field pehle se khaali hai. Do classes same idea ki do states hain: coins wapas do, ya to sale ke baad ya sale ki jagah.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Cola 20 ka hai. 50 daalo. Machine item deti hai aur 30 lautati hai.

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

15 daalo aur cancel karo. Refund 15 hai. Phir cancel karo aur refund 0 hai.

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

20 ke price wali machine mein 50 daalo. Line inserted 50 hai. vend dekhta hai 50, 20 se kam nahi, 30 refund karta hai, aur box 0 hai. Agar aap phir vend karo to need 20 sunoge, kyunki kuch bacha nahi. Cancel file 15 daalti hai, 15 refund karti hai, aur agla cancel 0 refund karta hai. Coins pehle cancel pe nikal chuke the.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

50 daale. 50 minus 20 hai 30. Box clear. Cancel: 15 andar, 15 bahar, agle cancel pe 0. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Coin field clear kiye bina vend karna.
- Coins minus price ki jagah price refund karna.
- Cancel pe coins return karke unhe box mein chhod dena.
- Chhote insert ko vend maan na. File need print karti, item nahi.

## Summary

- Coin field state hai. Vend aur cancel exits hain.
- Price 20 aur insert 50, inserted 50 print karte hain, phir item refund 30.
- Refund 50 minus 20 hai, aur box 0 pe lautta hai.
- 15 ka cancel refund 15 print karta hai. Agla cancel refund 0 print karta hai.
- Chhota insert vend nahi karta. Coins tab tak rehte hain jab tak cancel ya agla coin na aaye.

## Practice

1. Refund kya hai jab price 20 ho aur insert 50 ho?

:::answer
30. Line item refund 30 hai.
:::

2. Doosra cancel kya print karta hai?

:::answer
refund 0. Pehla cancel box khali kar chuka hai.
:::

3. Agar price se kam coins pe vend karo to kya hota hai?

:::answer
Method need aur farak return karta hai. Woh box clear nahi karta. Yeh file kaafi-coins wala path dikhati hai.
:::

## Interview Q&A

:::qa
Private balance kya bachata hai?
---
Pay ka rule. Wallet 100 se 60 jaata hai aur phir rukta hai. Public field pay ko chhod sakta hai.
:::

:::qa
Bike aur cab kya share karte hain?
---
fare method. Bike 30 deta hai. Cab 88 deta hai. Caller Ride pakadta hai. Printed line ek input pe rule hai.
:::

:::qa
Amount kaun si class check karti hai, aur line kaun print karti hai?
---
AmountGate check karta hai. ReceiptLine print karti hai. Zero reject hai. Sau ok order-12 100 banta hai.
:::

:::qa
Checkout desk kis pe depend karta hai?
---
PayPort pe. Main card lane ya wallet lane deta hai. Desk charge ke andar vendor ka naam liye bina card 100 ya wallet 100 print karta hai.
:::

:::qa
Cart box ke teen hisson kya hain?
---
Naam Cart, field itemCount, aur method addItem. Asha ki link phir do ids rakhti hai, 12 aur 13.
:::

:::qa
Meal desk soup ka kya karta hai?
---
Mana karta hai. veg veg thali hai. egg egg thali hai. soup refused soup hai. Printed line ek input pe rule hai.
:::

:::qa
250 paise kya hain, aur 99 kya hain?
---
2 rupees, aur 0 rupees. 100 se integer division remainder gira deta hai. Wrap phir shirt 800 ko shirt+wrap 840 bana deta hai.
:::

:::qa
Do fare plans kya print karte hain?
---
bike 30 aur auto 52. Show-12 ka ek publish inbox aur banner tak jaata hai. Printed line ek input pe rule hai.
:::

:::qa
Sentence ki kaat mein kaun se words rehte hain?
---
customer, order, aur dish classes hain. place method hai. quickly chhoot jaata hai. Ticket order 12, idli, 40 hai.
:::

:::qa
Parking ka invariant kya hai?
---
Ek plate ya kuch nahi. A1 KA01AB1234 park karta hai aur agla car mana karta hai. Galat leave missing hai. Sahi leave bay khali karti hai.
:::

:::qa
Missing seat taken seat se kaise alag hai?
---
B9 no seat hai. Neha ke liye booked A1 doosri koshish pe taken hai. A2 free rehta hai. Printed line ek input pe rule hai.
:::

:::qa
press 9 kya karta hai?
---
reject 9 print karta hai aur floor nahi hilata. Press 3, 0 se 3 jaata hai. Direction up, down, ya stay hai.
:::

:::qa
100 ko 3 se baantne pe kya bachta hai?
---
share 33 remainder 1. 300 ko 3 se baantna share 100 hai, remainder 0. A ne pay kiya, isliye B aur C A ko denge.
:::

:::qa
put 3, 2 ko kyun nikalta hai?
---
get 1 ne key 1 ko recent banaya. Capacity 2 hai, isliye purani key 2 hai. get 9 jaisa miss insert nahi karta.
:::

:::qa
Square 14 token ko kahan bhejta hai?
---
7 pe. Square 3 use 11 pe bhejta hai. 18 se 5 ka roll 18 pe rehta hai kyunki 23, 20 se aage hai.
:::

:::qa
Vend aur cancel coin field ka kya karna hi hai?
---
Paise lautane ke baad use 0 karna. Price 20 aur insert 50, refund 30. 15 ka cancel 15 lautata hai, aur agla cancel 0 lautata hai.
:::

## Problems

Ab yeh padho. Yeh Java tutorial aur API pages hain classes, interfaces, aur maps ke liye.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)

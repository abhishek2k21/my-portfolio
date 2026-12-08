---
title: "SOLID"
slug: solid
section: lld
description: "Amount check receipt nahi hai. Checkout PayPort pe depend karta hai, aur lane bahar se aati hai."
tags: ["solid","interface","single-responsibility"]
code: java
---

## Why it matters

Jo checkout class validate kare, print kare, aur har payment vendor ko jaane, woh har hafte alag wajah se badlegi. SOLID paanch tarike hain ise rokne ke. Poster nahi chahiye. Ek split aur ek interface chahiye jis program mein print ho.

## Definition

S ka matlab hai badalne ki ek wajah. AmountGate reject ya ok decide karta hai. ReceiptLine ek line format karti hai. Woh ek class share nahi karte. O ka matlab hai nayi lane nayi class se aati hai, desk ke andar switch edit karke nahi. L ka matlab hai subclass parent method ke caller ko surprise na de. I ka matlab chhota interface hai. PayPort ke paas pay hai, unused methods ki rasoi nahi. D ka matlab desk PayPort pe depend karta hai, aur main CardLane ya WalletLane deta hai. Desk new CardLane nahi kehta.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Amount 0 reject hai. Amount 100 ok hai, aur receipt line alag class hai.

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

Desk PayPort call karta hai. Card lane aur wallet lane dono charge(100) ka jawab dete hain.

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

check(0) reject print karta hai. check(100) ok print karta hai, phir receipt class naam aur amount print karti hai, isliye poori line ok order-12 100 hai. Doosri file do desks banati hai. Ek ko card lane milta hai aur card 100 print hota hai. Ek ko wallet lane milta hai aur wallet 100 print hota hai. CheckoutDesk.charge sirf port.pay call karta hai. Main mein object badlo aur desk ka source wahi rehta hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Zero reject hai. Sau gate paar karta hai aur receipt label jodti hai, isliye aap ok order-12 100 dekhte ho. Phir card 100. Phir wallet 100. Desk class dono baar same shape hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Receipt ka text amount check ke andar rakhna.
- Desk ko card aur wallet shabd sikhana. Woh shabd lanes pe hain.
- Bada interface jiske methods sirf ek lane use kare.
- Subclass jo us method pe throw kare jiska jawab parent ne promise kiya.

## Summary

- AmountGate check karta hai. ReceiptLine format karti hai. Do wajah, do classes.
- Zero reject print karta hai. Sau ok order-12 100 print karta hai.
- CheckoutDesk PayPort pe depend karta hai. Main lane deta hai.
- Card card 100 print karta hai. Wallet wallet 100 print karta hai. Desk nahi badla.
- Nayi lane nayi class hai, desk ke andar nayi branch nahi.

## Practice

1. check(0) kya print karta hai?

:::answer
reject. Receipt class se poocha nahi jaata.
:::

2. Do desks kya print karte hain?

:::answer
card 100 aur wallet 100.
:::

3. Lane kaun banata hai?

:::answer
main. Desk sirf woh PayPort store karta hai jo use diya gaya.
:::

## Interview Q&A

:::qa
Pehli file mein single responsibility kya hai?
---
Gate decide karta hai. Receipt format karti hai. Receipt ke shabdon ka badlaav gate ko edit nahi karta.
:::

:::qa
Yahan dependency inversion kya hai?
---
Desk interface ka naam leta hai. Concrete card ya wallet inject hota hai. High-level checkout vendor class pe depend nahi karta.
:::

:::qa
Liskov kya todega?
---
Ek lane jiska pay normal amount pe throw kare, jab PayPort ne string promise kiya. Desk ke callers ko lane pata honi padegi.
:::

:::qa
PayPort ek method kyun hai?
---
Desk ko sirf pay chahiye. Extra methods har lane ko woh kaam karne ka natak karwate hain jo woh nahi karti.
:::

:::qa
Voucher lane kaise jodte ho?
---
Nayi class jo pay implement kare. Main use deta hai. CheckoutDesk jaisa hai waisa rehta hai.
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

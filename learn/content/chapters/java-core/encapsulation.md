---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields private rehte hain. Bahar unhe sirf un methods se badalta hai jo niyam rakhein.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

Public balance wala mess card kisi bhi line ko `-10` likhne deta hai. Counter phir negative wallet dikhata hai, aur kisi method ko mana karne ka mauka nahi mila. `private` field band karta hai. Method `add` hi darwaza hai, aur woh negative top-up ko chhod deti hai. Interviewer setter mein woh niyam chahta hai, akela keyword nahi. Asli job mein marks 0 aur 100 ke beech rehne chahiye, chahe form 140 bheje.

## Definition

Encapsulation ka matlab object ka data andar rehta hai, aur bahar methods use karti hai. Field `private` hai. Method likhne se pehle niyam check karti hai.

Phir se mess ki khidki socho. Aap cash box mein haath nahi daalte. Aap rupees clerk ko dete ho, aur clerk negative number mana kar deta hai. Balance clerk ka hai, aapka nahi.

Chhota example: wallet `100` se khulta hai, `add(40)` chalti hai, `add(-10)` kuch nahi karti, aur `getBalance()` `140` deta hai.

## How it works

### private taala hai, idea nahi

`private int balance` sirf `Wallet` ke andar ka code padh aur likh sakta hai. `main` doosri class hai, chahe file wahi ho, isliye `card.balance = -10` compile nahi hota. Classes wale chapter ne fields khule chhode the taaki pehle objects dikh sakein. Woh arzi darwaza tha. Yeh chapter use band karta hai.

Private field jiska setter jo bhi mile assign kar de, wahi likhai ka lamba raasta hai. Encapsulation method ke andar ka niyam hai. `add` turant return karti hai jab `rupees < 0`, isliye field nahi badalta. Constructor negative opening ko waisa hi treat karta hai: woh `0` store karta hai. Marks boolean use karte hain. `setMarks` `false` return karti hai aur purani value chhod deti hai jab number `0` se `100` ke bahar ho. Caller mana dekh sakta hai. Wallet pe chup `return` kaafi hai jab caller ko flag nahi chahiye. Woh shakal chuno jo sawal se mile.

`getBalance` `int` return karti hai. Caller ko number ki copy milti hai, methods wale chapter wala pass-by-value. Call ke baad local `int` badalne se field nahi badalta. Number ke liye yeh safe hai. Getter jo mutable builder de, andar ka hissa bahar de deta hai. Yeh chapter `int` aur `String` return karta hai. `String` edit nahi hota, isliye `name` return karne se caller field ke characters nahi likh sakta.

### Public kya rehta hai

Class dikhai de sakti hai. Constructor call ho sake, warna `new Wallet(100)` nahi likh sakte. Jo methods bahar use kare, woh bina `private` rehti hain: `add`, `getBalance`, `setMarks`, `line`. `private` method woh helper hoti jo sirf class call kare. Is chapter ko uski zaroorat nahi. Field pe `private` woh hissa hai jo maayne rakhta hai.

File ki doosri classes bahar hain. `MessAccount` `balance` ka naam nahi le sakti. Woh `getBalance` call karti hai. Agla chapter, inheritance, `extends` jodega. Child bhi parent ka `private` field nahi dekhta. `protected` packages ke saath seekhoge, baad mein. Yeh chapter `private` use karta hai aur `extends` nahi likhta.

| | public field | private field aur method |
| --- | --- | --- |
| Kya hai | Koi bhi class slot likh sakti hai | Sirf class slot likhti hai, method se |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` false deta hai |
| Kab use karo | Lagbhag kabhi nahi, jab niyam maujood ho | Balance, score, naam jise object bachaye |
| Speed ya memory | Ek likhai | Ek call, aur check |
| Common pitfall | `140` store ho jata hai aur asli score dikhta hai | Setter jo kuch bhi assign kare, isliye private ne kuch nahi badla |

Kaun sa chunoon? Agar galat value chipakni nahi chahiye, field `private` hai aur method use mana karti hai. Public field mana nahi kar sakta. Field `private` karke setter mein andha assign karna wahi chhed hai, zyada typing ke saath.

Static wale chapter ki ginti class ka slot reh sakti hai. User ka balance nahi reh sakta. Encapsulation `static` ki jagah nahi leta. Woh bahar walon ko ek object ka niyam todne se rokta hai. `GateCount` ne `inside` jaan boojh kar khula chhoda taaki ginti dikhe. Balance us tarah ka number nahi.

## Example

Sau, plus chaalees, aur ek negative jo nahi lagna chahiye. Balance guess karo.

```java MessAccount.java run
public class MessAccount {
    public static void main(String[] args) {
        // a negative add is ignored; the field is private
        Wallet card = new Wallet(100);
        card.add(40);
        card.add(-10);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
140
```

Constructor `100` rakhta hai. `add(40)` check paar karti hai aur field `140` ho jata hai. `add(-10)` likhai se pehle return karti hai, isliye field `140` rehta hai. `main` `balance` ka naam nahi leti. `card.balance = -10` compile nahi hota. Public field ka fix yeh method hai, woh comment nahi jo kahe "negative mat likhna".

Marks `0` aur `100` ke beech rehne chahiye. Boolean results aur line guess karo.

```java MarksCap.java run
public class MarksCap {
    public static void main(String[] args) {
        // 140 is rejected and the stored marks stay 86
        Subject paper = new Subject("Meera");
        System.out.println(paper.setMarks(86));
        System.out.println(paper.setMarks(140));
        System.out.println(paper.line());
    }
}

class Subject {
    private String name;
    private int marks;

    Subject(String name) {
        this.name = name;
    }

    boolean setMarks(int incoming) {
        if (incoming < 0 || incoming > 100) {
            return false;
        }
        marks = incoming;
        return true;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
true
false
Meera 86
```

`86` range ke andar hai, isliye method use store karti hai aur `true` return karti hai. `140` bahar hai, isliye method `false` return karti hai aur assign nahi karti. `line` ab bhi `86` dikhati hai. Parameter `incoming` hai taaki woh same naam ke field ko na chhupaye. Setter jo bina test `marks = incoming` kare, `140` store kar dega aur `private` keyword aapko nahi bachayega.

Negative opening zero ban jati hai, phir asli top-up chalta hai.

```java ClosedWallet.java run
public class ClosedWallet {
    public static void main(String[] args) {
        // a negative opening is stored as 0
        Wallet card = new Wallet(-50);
        System.out.println(card.getBalance());
        card.add(20);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
0
20
```

Constructor negative opening ko `0` kar deta hai field set hone se pehle. Object `-50` kabhi nahi rakhta. `add(20)` phir `20` store karti hai. Niyam un dono darwazon mein hai jo field likhte hain: constructor aur `add`. Teesra darwaza, public field, dono ko side se nikal jata. Teesra darwaza nahi hai.

Khud try karo. `setMarks(86)` pehle hi true de chuka hai. Aap `setMarks(-1)` call karte ho aur phir `line()`. `line` kya print karti hai, aur call kya return karti hai?

:::answer
Call false return karti hai. line ab bhi Meera 86 print karti hai. Number 0 se neeche ya 100 se upar ho to method assignment se pehle return karti hai, isliye stored marks 86 rehte hain. private woh hai jo main ko field mein seedha -1 likhne se rokta hai. if woh hai jo method ko likhne se rokta hai.
:::

## Common mistakes

- Field public chhod kar callers se sambhalne ko kehna.
- Field `private` karke aisa setter likhna jo har value assign kare, `140` samet.
- Range check `main` mein rakhna aur class mein nahi, taaki agla caller check bhool jaaye.
- Getter se mutable object return karke use safe kehna. `int` ya `String` safe hai. Builder nahi.
- `main` se `card.balance` likhna aur hairan hona ki compile kyun nahi hota. Woh error taala kaam kar raha hai.
- Har student ke liye ek `static` balance. Ek card ki encapsulation poori class ka ek slot nahi hai.

## Summary

- **Field private hai.** Doosri classes, `main` samet, use padh ya likh nahi sakti.
- **Method darwaza hai.** `add` aur `setMarks` wahi jagah hain jahan likhai allowed hai.
- **Niyam.** Negative top-up chhoot jata hai. `0` se `100` ke bahar marks mana ho jate hain aur purani value rehti hai.
- **private kaafi nahi.** Setter jo kuch bhi assign kare, chhed khula rehta hai.
- **Return.** `getBalance` `int` ki copy deti hai. Caller us copy se field edit nahi kar sakta.

Aage child class parent ke methods `extends` se use karegi. `private` field us child ko bhi nahi dikhega.

## Practice

1. Wallet `100` se banta hai, phir `add(40)` aur `add(-10)`. `getBalance` kya print karta hai, aur balance `130` kyun nahi?

:::answer
Yeh 140 print karta hai. 100 plus 40 140 hai, aur add(-10) likhai se pehle return karti hai, isliye negative lagta hi nahi. 130 hota 100 plus 40 minus 10, jo woh bug hai jo public field allow karta. Method fix hai. card.balance = -10 compile nahi hota.
:::

2. `setMarks(86)` ne true diya aur agla `setMarks(140)` hai. Uske baad `line()` kya print karti hai, aur bina range test wala setter kya print karta?

:::answer
line Meera 86 print karti hai. 140 test fail karta hai, method false return karti hai, aur marks wahin rehte hain. Setter jo bina test incoming assign kare Meera 140 print karega. Field phir bhi private ho sakta tha. Jo if gayab tha, usi ne galat score andar aane diya.
:::

## Interview Q&A

:::qa
Kya private field hi poori encapsulation hai?
---
Nahi. private doosri classes ko field likhne se rokta hai, woh taala hai. Encapsulation woh niyam hai jisse un classes ko guzarna padta hai. Setter jo har int pe marks = incoming kare, 140 samet, taala rakhta hai aur niyam chhod deta hai. setMarks false return karti hai aur 86 chhod deti hai. Caller mana dekhta hai. Comment jo kahe 140 mat bhejna, niyam nahi hai.
:::

:::qa
add(-10) balance 140 pe kyun chhodti hai?
---
add turant return karti hai jab rupees negative ho, balance = balance + rupees se pehle. Pehle wala add(40) opening 100 pe 140 store kar chuka tha. Exception nahi aati. Constructor negative opening ke liye wahi idea use karta hai aur 0 store karta hai. Dono likhai us code se guzarti hain jo niyam jaanta hai. Public field main ko us code ko chhodne deta.
:::

:::qa
Kya main card.balance padh sakti hai agar Wallet usi file mein ho?
---
Nahi. private class hai, file nahi. MessAccount aur Wallet do classes hain, isliye MessAccount balance ka naam nahi le sakti. Woh getBalance call karti hai. Compile error hi keyword ka point hai. Same file ka matlab same class nahi. protected aur package access aage ka chapter hai. Is chapter ko sirf private chahiye.
:::

:::qa
getBalance se int return karna safe kyun hai?
---
Java int ki copy bhejti hai. Caller apna local badal sakta hai aur field jaisa tha waisa rehta hai. String doosri wajah se safe hai: caller uske characters edit nahi kar sakta. Getter jo StringBuilder de, mutable andar bahar de deta hai, aur append object badal dega. Yeh chapter int aur String return karta hai aur builder nahi deta.
:::

:::qa
Range check kahan rehna chahiye?
---
Us method mein jo field likhe, aur constructor mein agar constructor bhi likhe. Sirf main mein check ek caller ko bachata hai. setMarks ka agla caller 140 bhej sakta hai aur, bina if, object use store kar leta hai. MarksCap if ko Subject pe rakhta hai. ClosedWallet negative check ko Wallet pe rakhta hai. Object apne niyam ka zimmedar hai.
:::

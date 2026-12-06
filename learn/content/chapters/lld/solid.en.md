---
title: "The five SOLID letters"
slug: solid
section: lld
description: "S is single responsibility, O is open closed, L is Liskov substitution, I is interface segregation, and D is dependency inversion."
tags: [solid, single-responsibility, dependency-inversion]
---

## Introduction

SOLID is the name of five rules, and each letter has its own meaning. S is single responsibility: one class, one reason to change. O is open closed: new behaviour arrives by extension, and the old class is not edited every day. L is Liskov substitution: a child can sit where the parent sat, without a surprise. I is interface segregation: do not build one fat interface, keep small contracts apart. D is dependency inversion: a high-level class should not stay stuck on a concrete new, it should ask for an abstraction. This is not a private charge flow from Razorpay. The numbers are lesson numbers, such as amount 100 and order-12.

The dry run in this chapter lives in two programs. ReceiptSplit rejects zero and sends 100 onto the receipt for order-12. CheckoutPort prints card 100 and wallet 100, and CheckoutDesk does not contain new CardLane. The edge is different for each letter. Two jobs in one class let a mail bug break the total. Adding an if for every new type breaks O. A child that returns a negative fare breaks L. A fat interface forces a print-only class to fake pay. A concrete new stops a test from passing a fake.

## 1. S: one reason

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: S: one reason
subtitle: Like Razorpay showing a check kept apart from a receipt
nodes: Amount | Gate | Line
captions: 0 or 100 | reject or ok | order-12
pill: ok | focus
step: 1. Amount | The amount is 0 first, then 100. | focus: 0
step: 2. Gate | 0 is rejected and 100 is ok. | focus: 1
step: 3. Line | ok is followed by order-12 100. | focus: 2
:::

S means single responsibility, which is one class changing for one reason. AmountGate only asks whether the amount is greater than zero. ReceiptLine only builds a line from a name and an amount. order-12 and 100 are lesson numbers. This is not the format of a live receipt at Razorpay. If both jobs live in one class, a change to the receipt layout can also disturb the amount rule. That is why they stay apart, even when the files look small.

### 1.1 Check and receipt

:::steps
title: Check and receipt
subtitle: Like Razorpay and Check and receipt
nodes: Amount | Gate | Line
captions: 0 or 100 | reject or ok | order-12
pill: ok | focus
step: 1. Amount | The amount is 0 first, then 100. | focus: 0
step: 2. Gate | 0 is rejected and 100 is ok. | focus: 1
step: 3. Line | ok is followed by order-12 100. | focus: 2
:::

The ReceiptSplit dry run is two lines. check(0) returns reject, because the amount is not greater than zero. check(100) returns ok, and ReceiptLine builds order-12 100. The program prints reject first, then ok order-12 100. The gate does not know the receipt's words. The receipt does not know that zero is illegal. The edge is someone joining both into one method: validate and print. Then a layout edit can drop the comparison, and zero will be printed on a receipt too.

Say the reason to change on its own. The amount rule changes when the business allows zero. The receipt changes when the order id format changes. Those are two reasons, so there are two classes. The dry-run numbers 0 and 100 keep the reasons small. A second shape of the edge is mail. If the same class also sends email, a third reason appears: the subject line. In an interview, do not explain S as a list of three jobs. Show two jobs that break together in one bug, then separate them.

This program rejects zero and sends 100 onto the receipt line for order-12.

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

### 1.2 One bug, one class

:::steps
title: One bug, one class
subtitle: Like Razorpay and One bug, one class
nodes: Bug | Owner | Other
captions: zero printed | gate | receipt safe
pill: ok | focus
step: 1. Bug | Zero was printed on a receipt. | focus: 0
step: 2. Owner | The bug belongs to AmountGate, not to the layout. | focus: 1
step: 3. Other | Do not touch ReceiptLine. | focus: 2
:::

Suppose the bug is that a receipt for amount 0 was issued. The right owner is AmountGate, because that class rejects. ReceiptLine should not be edited for this bug, or a layout that used to be fine can break. In the correct dry run, reject stops the story, and order-12 100 is built only after ok. The edge is people merging both classes to keep the file small. A small file is not the same thing as a sound design. A small responsibility is.

Tests get straighter from the same split. An AmountGate test holds only reject and ok. A ReceiptLine test holds only a line such as order-12 100. You can treat the dry run as the expected result of those tests. The edge arrives when one test expects both: zero is rejected and the line's font is also correct. On failure you cannot tell which reason broke. S keeps a test to one question as well. A payment app like Razorpay could use this idea daily, and the amount 100 here is still a lesson amount.

## 2. O: extend, do not edit

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: O: extend, do not edit
subtitle: Like Razorpay showing a new lane without editing the desk
nodes: Desk | Port | Lane
captions: charge | interface | card or wallet
pill: ok | focus
step: 1. Desk | The desk only calls port.pay(100). | focus: 0
step: 2. Port | PayPort is the contract, not a concrete class. | focus: 1
step: 3. Lane | Card and wallet are different classes. | focus: 2
:::

O means open closed. Open for extension: a new payment lane is a new class. Closed for modification: the charge method of CheckoutDesk is not edited for every lane. Card 100 and wallet 100 both arrive through PayPort. This is not live routing from Razorpay. If the desk contains if type card and if type wallet, the third type forces that if to change. That is O breaking. Extension means a new class and an old method that calls the interface.

### 2.1 A new class

:::steps
title: A new class
subtitle: Like Razorpay and A new class
nodes: Desk | Port | Lane
captions: charge | interface | card or wallet
pill: ok | focus
step: 1. Desk | The desk only calls port.pay(100). | focus: 0
step: 2. Port | PayPort is the contract, not a concrete class. | focus: 1
step: 3. Lane | Card and wallet are different classes. | focus: 2
:::

The dry run shows O in a small way. Give CheckoutDesk a CardLane and charge(100) returns card 100. The same desk with a WalletLane returns wallet 100. The desk's source is the same in both calls. A new lane, such as UpiLane, satisfies O when it implements PayPort and the desk does not need an edit. The edge is the old switch. An if on type.equals card grows for every new product, and one day the wallet line slips into the card block. 100 is the same on both so the difference shows up in the text, not in the amount.

Open closed does not mean the old class is never edited. A bug fix is an edit. O stops an edit that exists only to add a new type. In the dry run, card 100 and wallet 100 are extensions, not bug fixes. The edge is people using the name O to create copy-paste classes that are 90 percent the same. If the only difference is the word card or wallet, a strategy or a small subclass is enough. Twenty classes with the same body are duplication, not extension. In an interview, name one new type that does not touch the old file.

### 2.2 The risk in a switch

:::steps
title: The risk in a switch
subtitle: Like Razorpay and The risk in a switch
nodes: Type | If | Miss
captions: string | grows | wrong arm
pill: ok | focus
step: 1. Type | A string card or wallet arrives. | focus: 0
step: 2. If | Each type has its own if. | focus: 1
step: 3. Miss | A new type can fall into an old if. | focus: 2
:::

A switch dry run is here to show the weaker design. The input string is wallet. The first if checks card and fails. The second if checks wallet and returns wallet 100. It works, and a third type upi still needs a third if, and that if sits inside CheckoutDesk. O broke because the old class changed. The edge is the default arm. If default returns card 100, upi becomes card as well, and the customer sees the wrong lane.

Another edge of a string type is spelling. wallet and Wallet differ when equals is case sensitive. In the dry run we use concrete classes, not strings, so a spelling bug can be caught at compile time on the interface. A bad string falls into default at runtime. In an interview, say the proof of O is this: when a new lane is added, the git diff does not open the charge method of CheckoutDesk. If that method changes every release, O is not in place yet.

## 3. L: no surprise

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: L: no surprise
subtitle: Like Razorpay showing a child that does not break the parent result
nodes: Parent | Child | Total
captions: 30 | minus 5 | broken sum
pill: ok | focus
step: 1. Parent | The parent fare is 30, greater than zero. | focus: 0
step: 2. Child | FreeRide returns -5. | focus: 1
step: 3. Total | The sum of 30 and -5 becomes 25 and breaks the rule. | focus: 2
:::

L means Liskov substitution. Where a parent can run, a child can run, and the caller's rule does not break. A parent fare is never negative. A bike returns 30 and a cab returns 88, and both are greater than zero. A FreeRide that returns -5 would shrink the caller's total. That is a surprise, so L breaks. This is not a refund rule from Razorpay. The lesson assumption is that a fare must be zero or positive so it can be added.

### 3.1 A negative fare

:::steps
title: A negative fare
subtitle: Like Razorpay and A negative fare
nodes: Parent | Child | Total
captions: 30 | minus 5 | broken sum
pill: ok | focus
step: 1. Parent | The parent fare is 30, greater than zero. | focus: 0
step: 2. Child | FreeRide returns -5. | focus: 1
step: 3. Total | The sum of 30 and -5 becomes 25 and breaks the rule. | focus: 2
:::

Think about the dry run from the caller's side. The caller adds two fares and expects the sum to be at least the first fare. Parent 30 and another parent 88 give sum 118, which is fine. Now the second spot returns FreeRide -5. 30 plus -5 is 25, which is smaller than 30. The caller's rule broke without a change to the caller's code. That edge is the substitution. A child can sit in the parent's place only when it does not break this inequality. If the trip is free, return 0, not a negative.

An exception is a surprise too. The parent fare() never throws. A child that throws from fare() will crash a caller that has no try. The happy numbers in the dry run, 30 and 88, do not throw. The edge is that an unsupported-operation exception breaks L when the parent promised that method. Removing the method from the interface is better than throwing. In an interview, do not use L as a synonym for inheritance. Say one parent promise, then show one child that breaks it, such as -5.

### 3.2 Write the promise

:::steps
title: Write the promise
subtitle: Like Razorpay and Write the promise
nodes: Promise | Hold | Break
captions: fare >= 0 | 30 and 88 | -5
pill: ok | focus
step: 1. Promise | A fare will not be below zero. | focus: 0
step: 2. Hold | 30 and 88 keep the promise. | focus: 1
step: 3. Break | -5 breaks the promise. | focus: 2
:::

L becomes clear when the promise is one written line. The promise here is fare() >= 0. 30 keeps it. 88 keeps it. -5 breaks it. Say the dry run with that line, or L stays a slogan. The edge around zero matters. 0 can be a free trip and does not shrink a sum, so 0 is allowed when the promise is >= 0. If the promise were > 0, then 0 would break it too. The words at least and greater than are different. Write them before the code.

Do not tighten a precondition in the child. The parent fare works for every non-negative kilometre, and at 0 km it can still return a base fee. A child that throws at 0 km demands more than the parent. Dry run: at 0 km the bike is 10 + 5*0 = 10, which is >= 0. The edge is that throw. Liskov says a child may relax a precondition and may not tighten it. In an interview, do not recite the whole theorem. One example is enough: 0 km works on the parent and fails on the child.

## 4. I and D

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: I and D
subtitle: Like Razorpay showing a small interface and a port passed in
nodes: Fat | Print | Empty
captions: pay and print | only print | fake pay
pill: ok | focus
step: 1. Fat | One interface keeps both pay and print. | focus: 0
step: 2. Print | The receipt class only wants to print. | focus: 1
step: 3. Empty | An empty pay lies and says pay happened. | focus: 2
:::

I is interface segregation: do not put pay and print on one interface. A print-only class would have to write an empty pay, which is a lie. D is dependency inversion: CheckoutDesk should ask for a PayPort and should not write new CardLane inside. The program shows card 100 and wallet 100. This is not an SDK from Razorpay. The I edge is the fat interface. The D edge is a new inside the method instead of the constructor. Both letters sit on one checkout story so you do not memorise separate posters.

### 4.1 A fat interface

:::steps
title: A fat interface
subtitle: Like Razorpay and A fat interface
nodes: Fat | Print | Empty
captions: pay and print | only print | fake pay
pill: ok | focus
step: 1. Fat | One interface keeps both pay and print. | focus: 0
step: 2. Print | The receipt class only wants to print. | focus: 1
step: 3. Empty | An empty pay lies and says pay happened. | focus: 2
:::

Picture the dry run: ReceiptLine only needs to print order-12 100. Paying is not its job. If an interface CheckoutAll has both pay(int) and print(), ReceiptLine must write pay too. That empty method might return ok, and the caller will believe a payment happened. That lie is the edge. I says make two interfaces: PayPort and PrintLine. The receipt implements only PrintLine. The charge of 100 stays on PayPort, not on the receipt.

A small interface does not have to mean an interface with one method. Two methods can stay together when every implementer does both. CardLane pays and might also return a reference id. That can be fine. The dry run of card 100 shows only pay. The edge arrives when you put future methods on the interface early, such as refund, and every lane must ship an empty refund. A method nobody calls today does not belong on the contract. I is built from today's callers.

### 4.2 A port from outside

:::steps
title: A port from outside
subtitle: Like Razorpay and A port from outside
nodes: Ask | Pass | Charge
captions: PayPort | card or wallet | 100
pill: ok | focus
step: 1. Ask | The constructor asks for a PayPort. | focus: 0
step: 2. Pass | The caller passes a CardLane or a WalletLane. | focus: 1
step: 3. Charge | charge(100) calls that port. | focus: 2
:::

The CheckoutPort program is the dry run for D. The CheckoutDesk constructor takes a PayPort. new CheckoutDesk(new CardLane()).charge(100) prints card 100. new CheckoutDesk(new WalletLane()).charge(100) prints wallet 100. There is no new inside the desk's method. The inverted design is the edge: charge() always does new CardLane(). Then a wallet requires an edit to the method, which breaks O as well and stops a test from passing a fake port. D and O break together from that one mistake.

Think of a test dry run as another class. FakePort.pay(100) returns fake 100. CheckoutDesk charges through that fake and you assert that the result is fake 100. No network opens. The edge is a fake that also lies about PayPort, always returning ok and ignoring the amount. The test should see the amount 100 in the string, or you will go green with a wrong port too. D gives you the injection. An honest fake ties the assert to the amount. This is not a Razorpay test suite. It is a small lesson port.

This program gives the desk a PayPort. Card and wallet both charge 100.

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

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: S means one class and one reason to change. | One class, one reason.
line: Zero is rejected, and 100 becomes the line order-12 100. | Reject zero. Print 100 only after ok.
line: O means a new lane is a new class, not a new if. | Extend with a class.
line: A child fare of -5 breaks the promise that fare stays at least zero. | Negative fare is the L edge.
line: A fat interface forces an empty pay on a class that only prints. | Split pay from print.
line: The desk asks for a PayPort and does not construct the lane itself. | Pass the port in.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. S: one reason.** The ReceiptSplit dry run is two lines. check(0) returns reject, because the amount is not greater than zero. check(100) returns ok, and ReceiptLine builds order-12 100. The program prints reject first, then ok order-12 100. The gate does not know the receipt's words. The receipt does not know that zero is illegal. The edge is someone joining both into one method: validate and print. Then a layout edit can drop the comparison, and zero will be printed on a receipt too.
- **2. O: extend, do not edit.** The dry run shows O in a small way. Give CheckoutDesk a CardLane and charge(100) returns card 100. The same desk with a WalletLane returns wallet 100. The desk's source is the same in both calls. A new lane, such as UpiLane, satisfies O when it implements PayPort and the desk does not need an edit. The edge is the old switch. An if on type.equals card grows for every new product, and one day the wallet line slips into the card block. 100 is the same on both so the difference shows up in the text, not in the amount.
- **3. L: no surprise.** Think about the dry run from the caller's side. The caller adds two fares and expects the sum to be at least the first fare. Parent 30 and another parent 88 give sum 118, which is fine. Now the second spot returns FreeRide -5. 30 plus -5 is 25, which is smaller than 30. The caller's rule broke without a change to the caller's code. That edge is the substitution. A child can sit in the parent's place only when it does not break this inequality. If the trip is free, return 0, not a negative.
- **4. I and D.** Picture the dry run: ReceiptLine only needs to print order-12 100. Paying is not its job. If an interface CheckoutAll has both pay(int) and print(), ReceiptLine must write pay too. That empty method might return ok, and the caller will believe a payment happened. That lie is the edge. I says make two interfaces: PayPort and PrintLine. The receipt implements only PrintLine. The charge of 100 stays on PayPort, not on the receipt.

## Practice Questions

1. What does the gate do for amounts 0 and 100?

:::answer
**Answer:** 0 is rejected. 100 is ok and the receipt can become order-12 100.

1. Pass 0 to the gate.
2. Write reject.
3. Pass 100 to the gate.
4. Write ok order-12 100.

**Edges:** If validate and print share one method, zero can be printed too.
:::

2. What is a reason to change under S?

:::answer
**Answer:** One class changes for one reason. The amount rule and the receipt layout are two reasons.

1. Write the reason for the amount rule.
2. Write the layout reason separately.
3. Do not add mail as a third reason in the same class.
4. Keep one class as the owner of the bug.

**Edges:** Merging two reasons to shrink a file lets one bug break both.
:::

3. Why does the desk stay unchanged when a wallet lane is added?

:::answer
**Answer:** Because the desk calls PayPort. WalletLane is a new class.

1. Keep desk charge(100).
2. Take card 100 from CardLane.
3. Take wallet 100 from WalletLane.
4. Show that the desk source stayed the same.

**Edges:** The default arm of a string switch can turn upi into card.
:::

4. Why does FreeRide -5 break L?

:::answer
**Answer:** A parent fare is not negative. 30 plus -5 makes the sum 25.

1. Write the promise: fare >= 0.
2. Keep 30 and 88 as passing.
3. Keep -5 as failing.
4. Use 0 for a free trip.

**Edges:** A child that throws at 0 km has tightened the precondition.
:::

5. What does a fat interface force the receipt to do?

:::answer
**Answer:** It forces an empty pay. The caller can treat that as a payment.

1. Separate pay and print.
2. Let the receipt only print.
3. Keep printing order-12 100.
4. Remove the empty pay.

**Edges:** A future refund method will sit empty on every lane.
:::

6. What is the proof of D in this program?

:::answer
**Answer:** The constructor takes the port. charge does not contain new CardLane.

1. Run card 100 with the card.
2. Run wallet 100 with the wallet.
3. Keep the desk method the same.
4. Think of a test that expects fake 100.

**Edges:** A new inside the method means a fake port cannot be passed.
:::

## Assignment

Write two classes: AmountGate and ReceiptLine. The gate returns reject for 0 and ok for 100. The receipt builds one line from order-12 and 100. Then write CheckoutDesk that takes a PayPort and runs charge(100). Card and wallet are separate classes. Do not write new inside the desk. Do not read from the keyboard. Keep the public class name the same as the file name. This is not live code from Razorpay.

## Q&A

:::qa
What is the S in SOLID?
---
S is single responsibility. One class should have one reason to change. AmountGate rejects zero. ReceiptLine prints order-12 100. A layout change should not break the comparison.

If both live in one class, one bug disturbs both. A smaller file is not the cure. This is not a private design from Razorpay.
:::

:::qa
What does open closed mean?
---
O is open for extension and closed for modification. A new lane is a new class. The charge method of CheckoutDesk stays the same for card and wallet, and the charge is 100.

An edit for a bug fix is allowed. Growing an if for a new type breaks O. Say the edge: a default arm can turn upi into card.
:::

:::qa
How would you explain Liskov with one example?
---
A parent fare is not negative. 30 and 88 keep that promise. FreeRide -5 changes the caller's sum from a story that started at 30 down to 25, without editing the caller. That surprise breaks L.

A free trip should be 0. A child that throws at 0 km is tightening the precondition. These numbers are more useful than reciting the theorem.
:::

:::qa
Why do you want interface segregation?
---
I means do not build a fat interface. If pay and print stay together, the receipt class must write an empty pay. That empty pay can lie to the caller and suggest that 100 was charged.

Keep two contracts. A method nobody calls today, such as a future refund, does not belong on the interface yet.
:::

:::qa
Where does dependency inversion show up in checkout?
---
D means a high-level class asks for an abstraction. The CheckoutDesk constructor takes a PayPort. CardLane returns card 100 and WalletLane returns wallet 100. There is no new inside the desk.

If charge() itself does new CardLane, a test cannot pass a fake. Injection plus an honest fake, such as fake 100, is the proof of D.
:::

:::qa
Why is reciting five definitions not enough?
---
Because an interviewer asks for a code change. You can show reject for amount 0, the line order-12 100, card 100 and wallet 100, and the surprise of -5. The letters hang on those examples.

A memorised poster with no example sounds unfinished. Say S, O, L, I, and D as separate lines on one checkout story.
:::


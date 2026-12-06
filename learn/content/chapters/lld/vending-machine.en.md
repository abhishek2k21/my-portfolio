---
title: "Vending machine refund"
slug: vending-machine
section: lld
description: "Insert 50 for an item priced at 20 and the refund is 30. If the item is unavailable, 15 comes back in full, and the next cancel returns 0."
tags: [vending, refund, lld]
---

## Introduction

Version one of a vending machine is one item and one coin box. The item price is 20. The customer inserts 50. vend gives the item and a refund of 30, because 50 minus 20 = 30. The coin box becomes zero, so a second vend cannot run on an empty box by mistake. The cancel dry run is separate: insert 15, the item is unavailable, refund 15, then cancel again returns refund 0. This is not a live price from a station machine at IRCTC. 20 and 50 belong to the lesson. Card payment and a stock count are version two.

There are two classes because there are two questions. CoinMachine knows the price and vends. CancelTill does not know the price. It only returns coins. Do not join them in one method, or the reason for refund 30 and refund 15 will mix. One edge is too little money: insert 10 and the result is need 10, no item. A second edge is a double cancel, which returns 0, not a negative. The machine never pays the customer from its own pocket. The box does not go below zero.

## 1. Price and the box

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Price and the box
subtitle: Like IRCTC showing an item at 20 and coins of 50
nodes: Price | Coins | Change
captions: 20 | 50 | 30
pill: ok | focus
step: 1. Price | The item is 20. | focus: 0
step: 2. Coins | The box fills to 50. | focus: 1
step: 3. Change | 50 minus 20 = 30. | focus: 2
:::

The requirement: insert coins, then either take the item and the change, or take all the coins back. Price 20 is a field. The coin box is a field. This is not a tariff from IRCTC. 20 is the lesson price. Two prices in one machine are version two. Right now there is one price, so the refund arithmetic is one subtraction.

### 1.1 One price

:::steps
title: One price
subtitle: Like IRCTC and One price
nodes: Price | Coins | Change
captions: 20 | 50 | 30
pill: ok | focus
step: 1. Price | The item is 20. | focus: 0
step: 2. Coins | The box fills to 50. | focus: 1
step: 3. Change | 50 minus 20 = 30. | focus: 2
:::

Dry run the subtraction: inserted 50, price 20, refund 30. The box is 0 after that. The edge is leaving the box at 50. Then a second vend with no new coin would give the item again and refund 30 again, and the machine loses money. The program sets the box to zero. In an interview, say the sale clears the box. A machine like one at IRCTC treats the next customer as separate. The lesson keeps the box empty after one sale.

A price change is version two. The dry run keeps 20 fixed. The edge is changing the price to 15 in the middle, while the box holds 50. The refund would become 35 and the expected 30 would break. Say the price is fixed for the sale. A real price at IRCTC is not a guess here. 20 is locked for the lesson. Change it and the lines change.

### 1.2 Too little money

:::steps
title: Too little money
subtitle: Like IRCTC and Too little money
nodes: Have | Need | Keep
captions: 10 | need 10 | box stays
pill: ok | focus
step: 1. Have | The box holds 10. | focus: 0
step: 2. Need | 20 still needs 10 more. | focus: 1
step: 3. Keep | No item, and the coins stay. | focus: 2
:::

Paper dry run: insert 10, vend, need 10. The box stays at 10. It does not become zero. The program does not print this call. It prints the happy path of 50. The edge is clearing the box even on need. The customer's 10 vanishes, and there is still no item. That is wrong. Say failure keeps the coins. A machine like one at IRCTC shows a message. The lesson string is need 10. The item comes only when coins >= price.

The need number is price minus coins. The dry run is 20 - 10 = 10. The edge is a message that only says need, with no number. The caller will not know how much more to insert. That is why the number is there. A need of zero happens when coins equal the price. Insert 20, refund 0, and the item should still come. That is exact change, not a failure. The program runs 50. 20 lives on paper.

## 2. Vend

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Vend
subtitle: Like IRCTC showing the item and a refund of 30
nodes: Insert | Check | Clear
captions: 50 | >= 20 | refund 30
pill: ok | focus
step: 1. Insert | The box becomes 50. | focus: 0
step: 2. Check | 50 is greater than 20. | focus: 1
step: 3. Clear | Refund 30, and the box is 0. | focus: 2
:::

VendRefund prints two lines: inserted 50, then item refund 30. The price in the constructor is 20. This is not a bill from IRCTC, because 20 is the lesson price. The two lines are the whole sale trace: coins arrived, the item left, the change left, and the box is empty. A shorter line would hide the change.

### 2.1 50 down to 30

:::steps
title: 50 down to 30
subtitle: Like IRCTC and 50 down to 30
nodes: Insert | Check | Clear
captions: 50 | >= 20 | refund 30
pill: ok | focus
step: 1. Insert | The box becomes 50. | focus: 0
step: 2. Check | 50 is greater than 20. | focus: 1
step: 3. Clear | Refund 30, and the box is 0. | focus: 2
:::

Dry run: insert(50) sets coins to 50 and prints inserted 50. vend sees 50 >= 20, computes refund 30, sets coins to 0, and prints item refund 30. The edge is forgetting to clear the box after the check. The next call would give the item again. The program clears it. In an interview, say three steps: compare, compute the change, zero the box. A machine like one at IRCTC keeps that order. The lesson shows that order on one item.

The item has no name cola. The word is item. The dry run does not decrease a stock count. The edge is returning item refund 30 even when stock is 0. That is the cancel case, not the vend case. In this program stock is infinite, which is version one. Say stock is version two. When there is stock, vend returns change. When there is no stock, cancel returns the full coin. Do not mix them. Real stock at IRCTC is not here.

This machine takes 50, gives an item priced at 20, and refunds 30.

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

### 2.2 Exact 20

:::steps
title: Exact 20
subtitle: Like IRCTC and Exact 20
nodes: Equal | Zero | Item
captions: coins 20 | refund 0 | still sold
pill: ok | focus
step: 1. Equal | Coins equal the price. | focus: 0
step: 2. Zero | The refund is 0. | focus: 1
step: 3. Item | The item is still given. | focus: 2
:::

Paper exact change: insert 20, vend, item refund 0. The box is 0. This is not a failure. The program dry run uses 50 so the change is visible. The edge is treating refund 0 as need and holding the item back. That is wrong, because >= price is a pass. Say a zero refund is a successful sale. A machine like one at IRCTC accepts an exact note too. The lesson treats 0 as success when the item was given.

Two inserts: 10 then 40. The box is 50, then the same vend. The program dry run does one insert. The edge is the second insert forgetting the first. Vend on 40 would return need something and the first 10 would be gone. The program does coins += amount. It does not replace. In an interview, say insert adds. Replace erases the customer's money. An IRCTC machine accumulates. The lesson does too.

## 3. Cancel

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Cancel
subtitle: Like IRCTC showing 15 back, then 0
nodes: Coin | Back | Zero
captions: 15 in | 15 out | box 0
pill: ok | focus
step: 1. Coin | Insert 15 sets the box to 15. | focus: 0
step: 2. Back | Cancel returns that same 15. | focus: 1
step: 3. Zero | The box becomes 0. | focus: 2
:::

CancelRefund prints three lines: coin 15, refund 15, and refund 0. The item is out of stock, so this is cancel, not vend. This is not a complaint form from IRCTC. The three lines show that the first cancel returns the whole box and the second cancel cannot pull extra money out of the machine.

### 3.1 The full 15

:::steps
title: The full 15
subtitle: Like IRCTC and The full 15
nodes: Coin | Back | Zero
captions: 15 in | 15 out | box 0
pill: ok | focus
step: 1. Coin | Insert 15 sets the box to 15. | focus: 0
step: 2. Back | Cancel returns that same 15. | focus: 1
step: 3. Zero | The box becomes 0. | focus: 2
:::

Dry run: insert(15) prints coin 15. cancel saves the box into a variable, sets the box to 0, and prints refund 15. The order matters: save first, then zero. The edge is zero first, then save. The refund becomes 0 and the customer's 15 sticks in the box, because the save after zero reads 0. The program saves first. In an interview, say copy, then clear. A machine like one at IRCTC would keep that order. The lesson proves it in three lines.

The next line is refund 0. In the dry run the box is already 0. The edge is a negative on the second cancel, such as refund -15, the machine paying from its own pocket. The program returns 0. Say a second cancel is safe. The customer does not receive extra. An IRCTC machine also does not spit a second note when the button is pressed again. The lesson calls 0 an honest empty.

This program refunds the full 15, and the next cancel returns 0.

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

### 3.2 Vend or cancel

:::steps
title: Vend or cancel
subtitle: Like IRCTC and Vend or cancel
nodes: Stock | Path | Word
captions: yes or no | one path | clear word
pill: ok | focus
step: 1. Stock | If the item exists, vend. | focus: 0
step: 2. Path | If the item does not exist, cancel. | focus: 1
step: 3. Word | item refund and refund are different words. | focus: 2
:::

The two words are different on purpose. item refund 30 means the item was given and the change was given. refund 15 means only the coins came back, no item. The dry run shows that split across the two programs. The edge is calling both refund. The caller cannot tell whether the item came out. In an interview, say the word item means the sale happened. refund alone means the sale did not. An IRCTC display keeps different messages too. The lesson does that with strings.

A stock count in version two will be checked before vend. The dry run for now lets the caller choose which program runs. The edge is calling vend even when stock is 0. Then item refund 30 is a lie. Say the caller must pick cancel when stock is 0. The machine choosing this itself is version two. Right now the two classes are the two choices. Hide them in one if and the trace gets harder.

## 4. A card later

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: A card later
subtitle: Like IRCTC showing coins now, a card in version two
nodes: Now | Card | Keep
captions: 50 and 15 | later | no network
pill: ok | focus
step: 1. Now | Right now there are only coins. | focus: 0
step: 2. Card | Card is a version-two name. | focus: 1
step: 3. Keep | Do not write a network call. | focus: 2
:::

Card payment is version two. The dry run is coins only, 50 and 15. An IRCTC machine might take a card too. The lesson does not open a card network. First the coin refund is correct. When a card arrives, it is a separate class. Do not overwrite the coin box with a card.

### 4.1 Coins are enough

:::steps
title: Coins are enough
subtitle: Like IRCTC and Coins are enough
nodes: Now | Card | Keep
captions: 50 and 15 | later | no network
pill: ok | focus
step: 1. Now | Right now there are only coins. | focus: 0
step: 2. Card | Card is a version-two name. | focus: 1
step: 3. Keep | Do not write a network call. | focus: 2
:::

There is no card dry run in this chapter. The edge is authorizing 50 with an HTTP call. Even if the program compiles, the trace would depend on the network. Say no network in version one. A real gateway at IRCTC is not here. The coin box is in memory. 50 and 15 come from there. Do not open a socket.

A note jam is version two. The dry run assumes the coin reached the box. The edge is printing inserted 50 even when the coin fell on the floor. That is a lie. Say a jam is a later state. For now the insert method changes the box directly. An IRCTC machine might detect a jam. The lesson does not. Keep the refund math right first.

### 4.2 Close

:::steps
title: Close
subtitle: Like IRCTC and Close
nodes: Sale | Back | Empty
captions: refund 30 | refund 15 | refund 0
pill: ok | focus
step: 1. Sale | From 50, the item and 30. | focus: 0
step: 2. Back | 15 comes back in full. | focus: 1
step: 3. Empty | The second cancel is 0. | focus: 2
:::

Close with this script. inserted 50. item refund 30. coin 15. refund 15. refund 0. Those five lines are the dry run. The edges are not clearing the box, deleting coins on need, and a negative on the second cancel. Do not guess a price from IRCTC. One price of 20, one box, and two questions in separate classes.

The course closes here. The machine refund is different from a board jump, different from a cache evict, and different from a bill share. Do not mix the dry-run lines. A station at IRCTC is a classroom machine in this lesson. You showed both traces: the item plus change, or the full coin back.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Insert 50 for a price of 20 and the refund is 30. | Then the box is empty.
line: If the coins are 10, the machine says need 10 and keeps the coins. | Failure does not clear the box.
line: Exact 20 is item refund 0, and that is still a sale. | Zero change is not a failure.
line: Cancel returns 15, and the next cancel returns 0. | Copy the box, then clear it.
line: item refund means the sale happened. refund alone means it did not. | Keep the words apart.
line: I will not add a card network to this coin trace. | 50 and 15 stay in memory.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Price and the box.** Dry run the subtraction: inserted 50, price 20, refund 30. The box is 0 after that. The edge is leaving the box at 50. Then a second vend with no new coin would give the item again and refund 30 again, and the machine loses money. The program sets the box to zero. In an interview, say the sale clears the box. A machine like one at IRCTC treats the next customer as separate. The lesson keeps the box empty after one sale.
- **2. Vend.** Dry run: insert(50) sets coins to 50 and prints inserted 50. vend sees 50 >= 20, computes refund 30, sets coins to 0, and prints item refund 30. The edge is forgetting to clear the box after the check. The next call would give the item again. The program clears it. In an interview, say three steps: compare, compute the change, zero the box. A machine like one at IRCTC keeps that order. The lesson shows that order on one item.
- **3. Cancel.** Dry run: insert(15) prints coin 15. cancel saves the box into a variable, sets the box to 0, and prints refund 15. The order matters: save first, then zero. The edge is zero first, then save. The refund becomes 0 and the customer's 15 sticks in the box, because the save after zero reads 0. The program saves first. In an interview, say copy, then clear. A machine like one at IRCTC would keep that order. The lesson proves it in three lines.
- **4. A card later.** There is no card dry run in this chapter. The edge is authorizing 50 with an HTTP call. Even if the program compiles, the trace would depend on the network. Say no network in version one. A real gateway at IRCTC is not here. The coin box is in memory. 50 and 15 come from there. Do not open a socket.

## Practice Questions

1. What do you get after inserting 50 for a price of 20?

:::answer
**Answer:** item refund 30. The box is 0 after that.

1. Write inserted 50.
2. Check 50 >= 20.
3. Write a refund of 30.
4. Set the box to 0.

**Edges:** If you leave the box at 50, a second vend runs for free.
:::

2. What does vend say after inserting 10?

:::answer
**Answer:** need 10. The box stays at 10. There is no item.

1. 20 minus 10 = 10.
2. Write need 10.
3. Do not touch the box.
4. Do not give the item.

**Edges:** Zeroing the box on need makes the customer's coin vanish.
:::

3. What is the refund on an exact 20?

:::answer
**Answer:** item refund 0. That is a success, not need.

1. Keep coins at 20.
2. >= price is a pass.
3. Write refund 0.
4. Give the item.

**Edges:** Calling 0 a failure blocks exact change.
:::

4. What does cancel return the second time after 15?

:::answer
**Answer:** The first is refund 15. The second is refund 0.

1. Save the box of 15.
2. Then set the box to 0.
3. Write refund 15.
4. Write 0 on the next cancel.

**Edges:** If you zero first, the refund is 0 and 15 sticks.
:::

5. What is the difference between item refund and refund?

:::answer
**Answer:** item refund means the sale happened. refund means only the coins came back.

1. Keep item on the line with 30.
2. Do not put item on the line with 15.
3. Do not run vend when stock is 0.
4. Keep the two classes apart.

**Edges:** One word means the caller cannot tell whether the item came out.
:::

6. Why is there no card in this version?

:::answer
**Answer:** A network would break the trace. Coins 50 and 15 live in memory.

1. Keep the coin box.
2. Do not write HTTP.
3. Call card version two.
4. Match the refund math first.

**Edges:** A gateway without the coin box will not produce the lesson output.
:::

## Assignment

Write a machine whose price is 20. Insert 50 and print inserted 50 and item refund 30, and set the box to 0. In a separate class, insert 15 and return refund 15, then return refund 0 on the next cancel. The second cancel must not be negative. Do not add a card or a network. Do not read from the keyboard. Keep the public class name the same as the file name. This is not an IRCTC price.

## Q&A

:::qa
What is the vend trace?
---
inserted 50, then item refund 30. The price is 20. 50 minus 20 = 30. The box is 0 after that, so a second vend is not free.

need is when the coins are short, such as need 10 on 10, and the box stays. This is not a bill from IRCTC.
:::

:::qa
What is the cancel trace?
---
coin 15, refund 15, refund 0. Save the box first, then zero it. The second cancel does not pull extra money from the machine.

If you zero first, the refund is 0 and 15 sticks. Copy, then clear.
:::

:::qa
Why is exact change not a failure?
---
Coins are 20 and the price is 20. >= is a pass. item refund 0 is a success. The item should come out.

Calling 0 need blocks an exact note. The program shows 50 so the change is visible. 20 lives on paper.
:::

:::qa
Why are there two refund words?
---
item refund 30 means the sale happened. refund 15 means only the coins came back, because there was no stock.

One word leaves the caller in the dark about the item. Two classes are two questions. Do not hide them in one if.
:::

:::qa
Why is the box zero after a sale?
---
Otherwise the next vend gives item refund 30 again with no new coin. The machine loses money.

Do not zero on need. Failure keeps the coins. Only success clears them. The next customer at IRCTC is a separate person.
:::

:::qa
Why is a card absent from this chapter?
---
An HTTP call would take the trace onto the network. 50 and 15 are coins in memory. A gateway is a guess about IRCTC.

Get the subtraction and the cancel right first. A card will be a separate class. Do not overwrite the coin box.
:::


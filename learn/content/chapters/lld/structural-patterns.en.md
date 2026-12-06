---
title: "Adapter and decorator"
slug: structural-patterns
section: lld
description: "An adapter turns paise into rupees, and a decorator adds a wrap fee of 40 on a shirt without editing the shirt class."
tags: [adapter, decorator, structural]
---

## Introduction

Structural patterns join objects without rewriting the work inside them. An adapter means an old till speaks rupees and a new checkout speaks paise, and a class in the middle translates. A decorator means the shirt stays the same and a wrap fee of 40 is added from the outside. The dry run is 250 paise to rupees 2, 99 paise to rupees 0, shirt 800, and shirt+wrap 840. This is not a live checkout from Myntra. The paise and rupees are lesson units. A facade will be named later: one method that hides both the till and the wrap.

First understand the mismatch, then run RupeeAdapter, then run GiftWrap, then look at the explosion of subclasses. The edge is integer division: 99 paise become 0 rupees, not one rupee. A second edge is a double wrap: 800 + 40 + 40 = 880 if someone wraps twice. Do not write if wrap inside the shirt class. A new gift type should be a new decorator. The old shirt tests should stay on 800.

## 1. Two languages

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Two languages
subtitle: Like Myntra showing the gap between paise and rupees
nodes: Paise | Divide | Rupees
captions: 250 or 99 | / 100 | 2 or 0
pill: ok | focus
step: 1. Paise | Checkout sends 250 or 99 paise. | focus: 0
step: 2. Divide | The adapter divides by 100. | focus: 1
step: 3. Rupees | The till receives 2 or 0. | focus: 2
:::

The old LegacyTill has collectRupees(int). The new checkout asks for PaisePay.pay(int paise). Forcing both onto one signature would damage the old till. The adapter TillAdapter implements PaisePay and calls till.collectRupees(paise / 100) inside. This is not code from a payment gateway at Myntra. Write the division before the dry run: 250 / 100 = 2, and 99 / 100 = 0. The remainder 99 disappears in this lesson, because integer division does not keep a fraction.

### 1.1 Translate

:::steps
title: Translate
subtitle: Like Myntra and Translate
nodes: Paise | Divide | Rupees
captions: 250 or 99 | / 100 | 2 or 0
pill: ok | focus
step: 1. Paise | Checkout sends 250 or 99 paise. | focus: 0
step: 2. Divide | The adapter divides by 100. | focus: 1
step: 3. Rupees | The till receives 2 or 0. | focus: 2
:::

Paper dry run: pay(250) does 250 / 100 inside, the result is 2, and the line is rupees 2. pay(99) does 99 / 100 inside, the result is 0, and the line is rupees 0. The caller never sees LegacyTill. It holds a PaisePay. The edge is rounding. 150 paise would also become 1 rupee, and 50 paise would vanish. If the business wanted the nearest rupee, (paise + 50) / 100 would be a different rule. In this lesson the rule is floor, not nearest. Do not say both rules at once.

Do not think of the adapter as a subclass. TillAdapter does not extend LegacyTill. It keeps the till in a field. The object graph of the dry run is checkout, then adapter, then till. The edge is building the adapter by inheritance. If you extend LegacyTill and add pay(), old callers of collectRupees also see pay, which was not their contract. Has-a is the right link here. In an interview, say: translate at the boundary, do not edit the old class, and do not extend it only to add a new word.

### 1.2 The boundary

:::steps
title: The boundary
subtitle: Like Myntra and The boundary
nodes: Old | Edge | New
captions: till | adapter | checkout
pill: ok | focus
step: 1. Old | The till does not change. | focus: 0
step: 2. Edge | Only the adapter receives paise. | focus: 1
step: 3. New | Checkout does not know the word rupees. | focus: 2
:::

A boundary means the conversion lives in one class. If checkout itself writes / 100 and a second screen also writes / 100, someone will one day divide by 1000. The dry-run numbers 2 and 0 should come only from the adapter. The edge is a duplicate division. Divide in two places and 250 paise become 0 rupees: first 2, then 2/100 = 0. One interview line is enough: conversion lives in one class. A retail app like Myntra can have several old systems. Here there is one till.

A test can imagine the adapter without a till, and in this lesson the till is a real small class. collectRupees returns the same int it received. The dry run opens no network. The edge is a negative till input. pay(-100) in this code returns rupees -1, because -100/100 is -1. Version one does not reject a negative on its own. In an interview, say a negative amount of paise is a version-two guard. First keep the floor of 250 and 99 clear.

## 2. The adapter program

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: The adapter program
subtitle: Like Myntra showing rupees 2 and rupees 0
nodes: In | Math | Out
captions: paise | divide | line
pill: ok | focus
step: 1. In | 250 and 99 are the inputs. | focus: 0
step: 2. Math | Both are divided by 100. | focus: 1
step: 3. Out | The lines are rupees 2 and rupees 0. | focus: 2
:::

The RupeeAdapter main makes two calls. The first, pay(250), prints rupees 2. The second, pay(99), prints rupees 0. TillAdapter holds a LegacyTill field. The division happens there. This is not a settlement file from Myntra. Both output lines prove the floor rule. If 99 printed rupees 1, a nearest-rupee rule would have appeared, and that rule is not in this file.

### 2.1 250 and 99

:::steps
title: 250 and 99
subtitle: Like Myntra and 250 and 99
nodes: In | Math | Out
captions: paise | divide | line
pill: ok | focus
step: 1. In | 250 and 99 are the inputs. | focus: 0
step: 2. Math | Both are divided by 100. | focus: 1
step: 3. Out | The lines are rupees 2 and rupees 0. | focus: 2
:::

The program dry run is the output itself. A PaisePay reference holds the TillAdapter. pay(250) reaches collectRupees(2) and builds the string rupees 2. pay(99) reaches collectRupees(0) and builds rupees 0. The edge of 0 means the customer put something in and the till counted nothing. The UI should show that line, not hide it. Otherwise 99 paise disappear without a word. The lesson picks 99 on purpose, not 100. 100 / 100 would be 1, which does not show the loss.

The PaisePay interface keeps checkout away from the till. In the dry run the checkout side is only pay. The edge is someone putting a LegacyTill field on checkout with no adapter. Then every caller must do the rupees conversion alone. The adapter is the place for that field. In an interview, say the object graph: one Pay reference, one adapter, one old till. Two output lines. Then stop. Do not guess a real FX rate from an app like Myntra. 100 paise = 1 rupee is a fixed lesson rule.

This adapter turns 250 paise into rupees 2 and 99 paise into rupees 0.

```java RupeeAdapter.java run
class LegacyTill {
    int collectRupees(int rupees) {
        return rupees;
    }
}

interface PaisePay {
    String pay(int paise);
}

class TillAdapter implements PaisePay {
    private final LegacyTill till;

    TillAdapter(LegacyTill till) {
        this.till = till;
    }

    public String pay(int paise) {
        int rupees = paise / 100;
        return "rupees " + till.collectRupees(rupees);
    }
}

public class RupeeAdapter {
    public static void main(String[] args) {
        // Adapter turns paise into rupees. 99 paise becomes 0 rupees.
        PaisePay pay = new TillAdapter(new LegacyTill());
        System.out.println(pay.pay(250));
        System.out.println(pay.pay(99));
    }
}
```

**Expected output**

```output
rupees 2
rupees 0
```

### 2.2 The remainder

:::steps
title: The remainder
subtitle: Like Myntra and The remainder
nodes: Floor | Left | Show
captions: 0 rupees | 99 paise | visible
pill: ok | focus
step: 1. Floor | Integer division cuts downward. | focus: 0
step: 2. Left | 99 paise vanish the way a remainder would. | focus: 1
step: 3. Show | The line rupees 0 shows that. | focus: 2
:::

Say the remainder on its own. 250 = 2 * 100 + 50, so 50 paise also vanish in this adapter, and the output is still rupees 2. 99 = 0 * 100 + 99, and the output is rupees 0. The dry run does not cover both losses. It shows the zero from 99. The edge of 50 is hidden inside 250. In an interview, do not call 250 only a success. Say the floor also dropped 50 paise. If the product must keep those paise, the adapter should return two numbers: rupees and leftover paise. Version one returns one number.

A unit test should expect the lines rupees 2 and rupees 0. That is the dry run. The edge is a test that checks only 250 and skips 99. That test misses a floor bug if someone removes / 100 and forwards the amount: 250 would look wrong only if you also kept 99 in the test. Keep both inputs. Real paise rounding in an app like Myntra can differ. The lesson expected result stays locked to these two lines.

## 3. Decorator

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Decorator
subtitle: Like Myntra showing a wrap that adds 40
nodes: Shirt | Wrap | Sum
captions: 800 | +40 | 840
pill: ok | focus
step: 1. Shirt | The plain price is 800. | focus: 0
step: 2. Wrap | The decorator adds 40. | focus: 1
step: 3. Sum | The label is shirt+wrap and the price is 840. | focus: 2
:::

A decorator wraps an object and keeps the same interface. PlainShirt returns price 800 and label shirt. WrapFee holds the shirt inside, adds 40 to the price, and adds +wrap to the label. The output is shirt 800 and shirt+wrap 840. This is not a live price for a gift option at Myntra. 40 is a lesson fee. There is no if wrap inside the shirt class, so the shirt tests do not change.

### 3.1 800 and 840

:::steps
title: 800 and 840
subtitle: Like Myntra and 800 and 840
nodes: Shirt | Wrap | Sum
captions: 800 | +40 | 840
pill: ok | focus
step: 1. Shirt | The plain price is 800. | focus: 0
step: 2. Wrap | The decorator adds 40. | focus: 1
step: 3. Sum | The label is shirt+wrap and the price is 840. | focus: 2
:::

The GiftWrap dry run has two objects. plain is a Shirt. gift is WrapFee(plain). plain.label() is shirt and plain.price() is 800. gift.label() is shirt+wrap and gift.price() is 840. Both lines print so you can see the shirt did not change. The edge is a double wrap. WrapFee(WrapFee(plain)) would be 800 + 40 + 40 = 880 and the label would be shirt+wrap+wrap. The program does not add that second wrap. Write 880 on paper. If the product does not want a double fee, the decorator needs an already-wrapped check. Version one allows it.

The PricedItem interface lets both sit in the same variable type. In the dry run we keep separate variables so both 800 and 840 stay visible. The edge is replacing one variable with the wrap and losing the old 800. Debugging gets harder. In an interview, say a decorator adds behaviour by wrapping, and the inner object stays. The shirt source does not know the word wrap. That is the structural shape of open closed. A catalogue app like Myntra might use separate wrappers for gift, express, and tax. Here there is only wrap.

This decorator turns shirt 800 into shirt+wrap 840 without editing the shirt class.

```java GiftWrap.java run
interface PricedItem {
    int price();

    String label();
}

class PlainShirt implements PricedItem {
    public int price() {
        return 800;
    }

    public String label() {
        return "shirt";
    }
}

class WrapFee implements PricedItem {
    private final PricedItem inner;

    WrapFee(PricedItem inner) {
        this.inner = inner;
    }

    public int price() {
        return inner.price() + 40;
    }

    public String label() {
        return inner.label() + "+wrap";
    }
}

public class GiftWrap {
    public static void main(String[] args) {
        // Decorator adds 40 and keeps the shirt label. The shirt class stays as it was.
        PricedItem plain = new PlainShirt();
        PricedItem gift = new WrapFee(plain);
        System.out.println(plain.label() + " " + plain.price());
        System.out.println(gift.label() + " " + gift.price());
    }
}
```

**Expected output**

```output
shirt 800
shirt+wrap 840
```

### 3.2 Subclass explosion

:::steps
title: Subclass explosion
subtitle: Like Myntra and Subclass explosion
nodes: Mix | Grid | Wrap
captions: gift | express | too many
pill: ok | focus
step: 1. Mix | Gift and express are both optional. | focus: 0
step: 2. Grid | Subclasses become a 2 by 2 grid. | focus: 1
step: 3. Wrap | Decorators stack, they do not form a grid. | focus: 2
:::

Picture the wrong dry run with subclasses. Shirt, GiftShirt, ExpressShirt, GiftExpressShirt. Four classes, and tax makes eight. Price rules get copied. 800 stays 800 in one class and becomes 790 in another. That drift is the edge. A decorator stack is shirt, then express, then wrap. Each layer adds its own extra. 800 + 20 express + 40 wrap = 860 on paper. The program shows only +40. In an interview, say the size of the grid, then say the stack. The point of this structural pattern is not letting combinations explode into classes.

Wrap order can matter too. The dry run has one layer, so order is hidden. The edge is a percent fee. 10 percent of the base 800 is 80. If the percent applies after a gift of 40, the base is 840 and the fee is 84. The program is a flat 40, not a percent, so that order bug cannot appear. Say: a flat fee is free of order, a percent fee demands an order. A discount stack like one at Myntra is not being simulated here. The lesson is one flat 40.

## 4. Facade in one line

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Facade in one line
subtitle: Like Myntra showing one method that hides two objects
nodes: Adapt | Decorate | Hide
captions: translate | add 40 | one call
pill: ok | focus
step: 1. Adapt | Paise become rupees. | focus: 0
step: 2. Decorate | 40 is added to the price. | focus: 1
step: 3. Hide | A facade keeps both inside one method. | focus: 2
:::

A facade is a simple method that calls several objects inside. Picture checkout(250) taking rupees 2 from the adapter and then printing a receipt. The caller sees one call. This is not a facade class from Myntra. It is only the idea. The programs in this chapter are not facades. An adapter translates. A decorator adds. A facade hides. Do not give all three the same name.

### 4.1 Three names

:::steps
title: Three names
subtitle: Like Myntra and Three names
nodes: Adapt | Decorate | Hide
captions: translate | add 40 | one call
pill: ok | focus
step: 1. Adapt | Paise become rupees. | focus: 0
step: 2. Decorate | 40 is added to the price. | focus: 1
step: 3. Hide | A facade keeps both inside one method. | focus: 2
:::

A dry run of the names sticks because the outputs differ. Adapter: rupees 2 and rupees 0. Decorator: shirt 800 and shirt+wrap 840. There is no third facade output in this chapter, because we are not mixing them. The edge is the wrong name. If you call wrap an adapter, an interviewer will ask what the old interface was. Wrap keeps the same interface, PricedItem. The adapter's outer interface is new, PaisePay, and the inner one is old. Same interface means decorator. A different interface means adapter.

A facade gets heavy when an error inside disappears. Picture a dry run of checkout(99) that calls rupees 0 a success. That is the edge. The adapter returned 0 and the facade turned it into ok. The caller should still see rupees 0. Hide means fewer methods, not lost information. In an interview, say a facade may group calls and should not swallow a zero. Real orchestration from an app like Myntra is not here. The two adapter lines and the two decorator lines from the lesson are enough.

### 4.2 What not to merge

:::steps
title: What not to merge
subtitle: Like Myntra and What not to merge
nodes: One | Job | Stop
captions: one pattern | one output | then stop
pill: ok | focus
step: 1. One | One class takes one pattern name. | focus: 0
step: 2. Job | Translate or add, not both at once. | focus: 1
step: 3. Stop | Prove it with the two output lines. | focus: 2
:::

Do not add a wrap fee inside TillAdapter. Do not turn the dry run of rupees 2 into 2 + 40. That would be two questions in one method: conversion and gift. That edge is S breaking inside structural code. An adapter only changes the unit. A decorator only adds the fee. If you need both, adapt first, then decorate, as separate objects. Assert the outputs separately. Join rupees 2 and shirt+wrap 840 into one string and the reason for a failure disappears.

Close the interview with four lines. 250 paise becomes rupees 2. 99 paise becomes rupees 0. A plain shirt is 800. A wrapped shirt is 840. Then one edge: a double wrap is 880 on paper, not in the program. This is not a price card from Myntra. You showed two patterns running, and the third name, facade, appeared only so the mix would not happen. Then stop. The next chapter changes behaviour, not structure.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: 250 paise become rupees 2, and 99 paise become rupees 0. | Floor division by 100.
line: The old till stays unchanged. The adapter translates. | Do not edit the old class.
line: A plain shirt is 800. A wrapped shirt is 840. | The fee is 40.
line: A second wrap would be 880 on paper. | The program shows one wrap.
line: Same interface means decorator. A new outer interface means adapter. | Use the interface test.
line: A facade may group calls and should not swallow a zero. | Hide methods, not the result.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two languages.** Paper dry run: pay(250) does 250 / 100 inside, the result is 2, and the line is rupees 2. pay(99) does 99 / 100 inside, the result is 0, and the line is rupees 0. The caller never sees LegacyTill. It holds a PaisePay. The edge is rounding. 150 paise would also become 1 rupee, and 50 paise would vanish. If the business wanted the nearest rupee, (paise + 50) / 100 would be a different rule. In this lesson the rule is floor, not nearest. Do not say both rules at once.
- **2. The adapter program.** The program dry run is the output itself. A PaisePay reference holds the TillAdapter. pay(250) reaches collectRupees(2) and builds the string rupees 2. pay(99) reaches collectRupees(0) and builds rupees 0. The edge of 0 means the customer put something in and the till counted nothing. The UI should show that line, not hide it. Otherwise 99 paise disappear without a word. The lesson picks 99 on purpose, not 100. 100 / 100 would be 1, which does not show the loss.
- **3. Decorator.** The GiftWrap dry run has two objects. plain is a Shirt. gift is WrapFee(plain). plain.label() is shirt and plain.price() is 800. gift.label() is shirt+wrap and gift.price() is 840. Both lines print so you can see the shirt did not change. The edge is a double wrap. WrapFee(WrapFee(plain)) would be 800 + 40 + 40 = 880 and the label would be shirt+wrap+wrap. The program does not add that second wrap. Write 880 on paper. If the product does not want a double fee, the decorator needs an already-wrapped check. Version one allows it.
- **4. Facade in one line.** A dry run of the names sticks because the outputs differ. Adapter: rupees 2 and rupees 0. Decorator: shirt 800 and shirt+wrap 840. There is no third facade output in this chapter, because we are not mixing them. The edge is the wrong name. If you call wrap an adapter, an interviewer will ask what the old interface was. Wrap keeps the same interface, PricedItem. The adapter's outer interface is new, PaisePay, and the inner one is old. Same interface means decorator. A different interface means adapter.

## Practice Questions

1. What do 250 and 99 paise become through the adapter?

:::answer
**Answer:** rupees 2 and rupees 0. Division by 100 uses floor.

1. Write 250 / 100 = 2.
2. Write 99 / 100 = 0.
3. Keep the lines rupees 2 and rupees 0.
4. Do not turn 99 into 1.

**Edges:** Dividing in two places can turn 250 into 0 as well.
:::

2. What are the prices of the shirt and the wrap?

:::answer
**Answer:** shirt 800 and shirt+wrap 840. The fee is 40.

1. Write the plain shirt as 800.
2. Add 40.
3. Write 840 and the label shirt+wrap.
4. Do not put an if inside the shirt class.

**Edges:** Two wraps make 880, and the program does not run that.
:::

3. Why is the adapter not built by inheritance?

:::answer
**Answer:** The till is a field. Extending it would show the new pay to old callers.

1. Implement PaisePay.
2. Keep the till as a field.
3. Call collectRupees inside.
4. Do not edit LegacyTill.

**Edges:** Has-a is the boundary. Is-a changes the old contract.
:::

4. What is the interface test that separates decorator and adapter?

:::answer
**Answer:** The same interface means decorator. A different outer interface means adapter.

1. PricedItem is on both the shirt and the wrap.
2. PaisePay is outside and the till is inside.
3. Say the name from that split.
4. Keep facade as the third name.

**Edges:** On the wrong name, an interviewer will ask for the old interface.
:::

5. What happens to the 50 paise inside 250?

:::answer
**Answer:** The floor drops them. The output is still rupees 2.

1. Write 250 = 2*100+50.
2. Keep the output rupees 2.
3. Write 99 = remainder 99.
4. Keep rupees 0 as its own line.

**Edges:** Leftover paise are a second number for version two.
:::

6. Why must a facade not call zero a success?

:::answer
**Answer:** 99 paise are rupees 0. Hide does not mean deleting information.

1. Take 0 from the adapter.
2. Do not turn it into ok.
3. Show rupees 0 to the caller.
4. Do not add the wrap fee in that method.

**Edges:** Joining both patterns in one string hides the reason for a failure.
:::

## Assignment

Write a TillAdapter that turns 250 paise into rupees 2 and 99 paise into rupees 0. Keep the division in one place. Separately, write a WrapFee that turns shirt 800 into shirt+wrap 840. Do not put an if wrap inside the shirt class. Write the double wrap 880 on paper. It does not have to be in the program. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a Myntra price.

## Q&A

:::qa
What does the adapter translate?
---
Paise into rupees. 250 / 100 = 2, so the line is rupees 2. 99 / 100 = 0, so the line is rupees 0. The old till does not change. The new checkout sees PaisePay.

Do not turn 99 into 1. The rule is floor, not nearest. This is not a gateway from Myntra.
:::

:::qa
Why does the decorator not touch the shirt class?
---
Because the wrap is an outside object. The plain shirt stays 800. WrapFee adds 40 to make 840 and the label shirt+wrap. The shirt tests stay the same.

If the shirt contains if wrap, every new gift type edits that class. A double wrap is 880 on paper.
:::

:::qa
How do you recognise the pattern from a same or different interface?
---
The wrap and the shirt are both PricedItem. The interface is the same, so it is a decorator. The adapter is PaisePay on the outside and collectRupees on the inside. The interfaces differ.

A facade is not a translation or a fee. It hides several calls in one method. Keep the three names apart.
:::

:::qa
What hidden loss does integer division have?
---
250 = 2*100+50. The output is rupees 2, and 50 paise vanish. 99 is a whole remainder and the output is rupees 0. The two losses differ.

If the leftover must be kept, the adapter returns two numbers. Version one returns one number. Keep both 250 and 99 in the test.
:::

:::qa
Why is a subclass grid longer than decorators?
---
When gift and express are optional, you get four subclasses, and tax makes eight. Copied prices turn 800 into 790 somewhere.

On a stack, shirt + express 20 + wrap 40 = 860 on paper. The program shows only a flat 40. A percent fee demands an order. A flat fee does not.
:::

:::qa
What should a facade show for zero?
---
rupees 0. That is the floor of 99 paise. Calling it ok deletes information. A facade may show fewer calls. It may not hide the result.

Do not add the wrap fee inside the adapter. The two questions want separate asserts. This orchestration is not from Myntra.
:::


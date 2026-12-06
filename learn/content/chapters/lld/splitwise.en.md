---
title: "300 among three people"
slug: splitwise
section: lld
description: "A paid 300, the share is 100, B and C each owe A 100, and 100 among three leaves a remainder of 1."
tags: [split, balance, lld]
---

## Introduction

Version one of a split is three people and one bill. The total is 300. The people are A, B, and C. A paid the whole 300. The share is 300 / 3 = 100. B owes A 100. C owes A 100. A's balance is plus 200 because A paid 300 and A's own share is 100. The second program shows the remainder: 0 on 300, and 1 on 100. This is not a live split product from PhonePe. 300 is a lesson bill. Unequal shares and tax are version two.

Class GroupBill settle returns a share or uneven from the total and the people count. 300 and 3 return share 100. 100 and 3 return uneven 100 because the remainder is 1. One edge is zero people, which is called no people, not a divide by zero. A second edge is a remainder in rupees that an equal split would hide. If you print 100 / 3 as 33 and forget the 1, one rupee is missing. Version one shows the remainder. It does not quietly drop that rupee on someone.

## 1. Who paid

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Who paid
subtitle: Like PhonePe showing A paid 300
nodes: Total | People | Share
captions: 300 | 3 | 100
pill: ok | focus
step: 1. Total | The bill is 300. | focus: 0
step: 2. People | There are three people, and A paid. | focus: 1
step: 3. Share | 300 / 3 = 100. | focus: 2
:::

The requirement: three friends share one bill equally, and one of them paid the shop. The data is total 300, payer A, and 3 people. The class is bill and the method is share. This is not a group API from PhonePe. The payer's name matters because the share alone does not say who handed over the money. Without a payer, 100 is only a number, not a debt.

### 1.1 A share of 100

:::steps
title: A share of 100
subtitle: Like PhonePe and A share of 100
nodes: Total | People | Share
captions: 300 | 3 | 100
pill: ok | focus
step: 1. Total | The bill is 300. | focus: 0
step: 2. People | There are three people, and A paid. | focus: 1
step: 3. Share | 300 / 3 = 100. | focus: 2
:::

Dry run the arithmetic: 300 divided by 3 is 100, remainder 0. Each person's share is 100, no matter how much they handed the shop. A paid 300, so A's net is plus 200: 300 minus 100. B paid 0, so B's net is minus 100. C is the same. The edge is calling the share itself a debt. B owes A 100. A does not owe A 100. Your own share is not a debt. An app like PhonePe shows the net. The lesson writes the net in lines.

Plus and minus are balances. The dry run is A plus 200, B minus 100, C minus 100. The sum is 200 - 100 - 100 = 0. The edge is a sum that is not zero. A rupee is missing or extra. In an interview, say the balances sum to zero. If they do not, the share is wrong. 300 belongs to the lesson, not to a private group bill.

### 1.2 The debt line

:::steps
title: The debt line
subtitle: Like PhonePe and The debt line
nodes: Payer | Owe | Stop
captions: A paid | B and C | no loop
pill: ok | focus
step: 1. Payer | A paid 300 prints. | focus: 0
step: 2. Owe | B owes A 100 and C owes A 100. | focus: 1
step: 3. Stop | We do not write A owes A. | focus: 2
:::

The dry run of the lines is direct. First share 100, then A paid 300, then two owes. In a list of three people the payer does not get an owes line. The edge is writing A owes A 100. That breaks the net, because A would be both minus and plus. The program does not print that line. In an interview, say only two debts. An app like PhonePe does not show a self transfer. The lesson does not either.

Simplify comes later. The dry run is already simple: two equal debts to A. The edge is building a cycle such as B owes C and C owes B when there is one payer. There is no need. Version one does not search for minimum transfers. It pays the payer directly. When several people paid different amounts, simplify is version two. Right now there is one payer. Do not make it complex.

## 2. The 300 program

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The 300 program
subtitle: Like PhonePe showing share 100 and two owes
nodes: Share | Paid | Owe
captions: 100 | A paid 300 | B and C
pill: ok | focus
step: 1. Share | settle returns share 100. | focus: 0
step: 2. Paid | A paid 300 is its own line. | focus: 1
step: 3. Owe | B and C each write 100. | focus: 2
:::

SplitBill prints four lines: share 100, A paid 300, B owes A 100, and C owes A 100. settle(300, 3) returns share because 300 % 3 == 0. This is not a receipt from PhonePe. The four lines are the whole equal split. The remainder is not in this file. It is in the next program.

### 2.1 Four lines

:::steps
title: Four lines
subtitle: Like PhonePe and Four lines
nodes: Share | Paid | Owe
captions: 100 | A paid 300 | B and C
pill: ok | focus
step: 1. Share | settle returns share 100. | focus: 0
step: 2. Paid | A paid 300 is its own line. | focus: 1
step: 3. Owe | B and C each write 100. | focus: 2
:::

Read the dry-run output in order. share 100 says the divide worked. A paid 300 names the payer. B owes A 100 and C owes A 100 are the debts. The sum of the debts is 200, which matches A's extra 200. The edge is gluing everything into one line: A paid 300 B 100 C 100. The reason for a failure disappears. Keep separate lines. An app like PhonePe shows rows. The lesson rows are println calls.

settle returns no people when people <= 0, and it does not divide. The dry run uses 3 people, so that line does not print. The edge is 0 people. 300 / 0 would crash without the guard. The program keeps the guard. In an interview, say check the count before you divide. Negative people are also no people in this code, because of <= 0. Version one's happy path is 3. Do not bring the crash into the trace.

This program splits 300 among three people: the share is 100, and B and C each owe A 100.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

### 2.2 A net of 200

:::steps
title: A net of 200
subtitle: Like PhonePe and A net of 200
nodes: Paid | Share | Net
captions: 300 | 100 | plus 200
pill: ok | focus
step: 1. Paid | A paid 300. | focus: 0
step: 2. Share | A's own share is also 100. | focus: 1
step: 3. Net | 300 minus 100 = 200. | focus: 2
:::

The net dry run is on paper. The program does not print plus 200. It shows up through the two owes. The edge is saying A's net is 300 without subtracting the share. Then the sum is 300 - 100 - 100 = 100, not zero. That is wrong. Always subtract your own share. An app like PhonePe shows a net balance. The lesson gets the net from the owes lines. Both ways should match.

Two payers are version two. The dry run has one payer, A. The edge is B also paying 50 while you still write B owes A 100. That is wrong. B's net would be minus 50: paid 50 minus share 100. The program does not run that case. In an interview, say version one has one payer. Multiple payers need a paid map. There is no map yet. The lines stay fixed.

## 3. The remainder

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The remainder
subtitle: Like PhonePe showing 100 among three leaves 1
nodes: Clean | Dirty | Show
captions: 300 | 100 | remainder
pill: ok | focus
step: 1. Clean | 300 % 3 = 0. | focus: 0
step: 2. Dirty | 100 % 3 = 1. | focus: 1
step: 3. Show | Both lines include the remainder. | focus: 2
:::

ShareMath prints two lines: share 100 remainder 0, and share 33 remainder 1. 300 is clean because it divides by three with nothing left. 100 does not divide, and one rupee is left. This is not a rounding rule from PhonePe. Showing the remainder is better than hiding it. Use the name equal split only when the remainder is 0.

### 3.1 0 and 1

:::steps
title: 0 and 1
subtitle: Like PhonePe and 0 and 1
nodes: Clean | Dirty | Show
captions: 300 | 100 | remainder
pill: ok | focus
step: 1. Clean | 300 % 3 = 0. | focus: 0
step: 2. Dirty | 100 % 3 = 1. | focus: 1
step: 3. Show | Both lines include the remainder. | focus: 2
:::

Dry run: 300 / 3 = 100 and 300 % 3 = 0, line share 100 remainder 0. 100 / 3 = 33 and 100 % 3 = 1, line share 33 remainder 1. 33 * 3 = 99, so one rupee is left. The edge is calling 33 the share and dropping the 1. If three people pay 33, the pot is 99 and the bill was 100. One rupee is short. The program prints the remainder so the short is visible. An app like PhonePe might assign that rupee with a rule. The lesson rule for now is show, not assign.

SplitBill returns uneven 100, not share, when there is a remainder. The ShareMath dry run shows the numbers on their own. The edge is turning uneven into share 33. Then the owes lines become 33 and the sum will not match. Version one writes owes for an equal split only when the remainder is 0. On the bill of 100, show the remainder first, then stop. Assigning it is version two: the extra 1 to the payer, or to the first friend.

This program prints remainder 0 for 300 and remainder 1 for 100.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

### 3.2 Who takes the 1

:::steps
title: Who takes the 1
subtitle: Like PhonePe and Who takes the 1
nodes: Left | Rule | Wait
captions: 1 rupee | not yet | version two
pill: ok | focus
step: 1. Left | 1 rupee is left. | focus: 0
step: 2. Rule | There is no assign rule yet. | focus: 1
step: 3. Wait | Version two will name it. | focus: 2
:::

Three possible rules live on paper. The extra 1 goes to payer A, so A effectively paid 34 against the share. Or the first friend B pays the extra 1. Or the last friend C does. The dry run picks no rule. The edge is quietly giving the 1 to A without saying so. The numbers will match and the interviewer will not see the rule. Say the remainder is visible and unassigned. An app like PhonePe will have a default. The lesson does not guess that default.

Paise and rupees. The dry run is integers. The edge is a double such as 100.5. A floating share of 33.333 will hide in the print. Version one is int so the remainder is exact. In an interview, say money in this lesson is whole rupees. If paise arrive, show the remainder again. Do not drop it. PhonePe uses real paise. Here the 1 is one whole rupee.

## 4. A group later

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: A group later
subtitle: Like PhonePe showing a map in version two
nodes: Now | Next | Keep
captions: 300 | later | lines
pill: ok | focus
step: 1. Now | There is only 300. | focus: 0
step: 2. Next | A second bill is version two. | focus: 1
step: 3. Keep | Do not erase the old lines. | focus: 2
:::

Many bills and many payers ask for a map: name to paid. Version one is four fixed lines. The dry run is complete with those. Do not write the map yet. An app like PhonePe keeps history. The lesson keeps one bill. A map belongs when a second bill of 200 arrives and you must not erase the old 300.

### 4.1 One bill

:::steps
title: One bill
subtitle: Like PhonePe and One bill
nodes: Now | Next | Keep
captions: 300 | later | lines
pill: ok | focus
step: 1. Now | There is only 300. | focus: 0
step: 2. Next | A second bill is version two. | focus: 1
step: 3. Keep | Do not erase the old lines. | focus: 2
:::

A second bill can be 200 on paper, still three people, and the share would differ. The dry run does not add it. The edge is turning 300 + 200 = 500 into one share without saying there were two events. The history disappears. Version one is one event. In an interview, say one bill, one trace. An app like PhonePe shows a feed. The lesson is not a feed. Keep one event perfect.

Tax is version two. The dry run of 300 has no tax. The edge is quietly adding 18 percent and making 354. There is no source. Say tax is a later line, not a silent multiply. 300 is the bill until the requirement says tax. GST from PhonePe is not a guess here.

### 4.2 Close

:::steps
title: Close
subtitle: Like PhonePe and Close
nodes: Equal | Debt | Left
captions: 100 | two owes | remainder 1
pill: ok | focus
step: 1. Equal | Say 300 / 3 = 100. | focus: 0
step: 2. Debt | B and C each give A 100. | focus: 1
step: 3. Left | Show remainder 1 on 100. | focus: 2
:::

Close with this script. share 100. A paid 300. B owes A 100. C owes A 100. share 100 remainder 0. share 33 remainder 1. That is the dry run. The edges are a self debt, zero people, and a dropped rupee. Tax and a second bill are version two. Do not describe a private group from PhonePe. The balances sum to zero.

The next chapter is a cache, not money. Do not turn 100 into a key, because here 100 is a share. The 100 in this dry run is a share, not a cache capacity. Each problem keeps its own number. The expected lines are not roughly the same. Do not call remainder 1 a cache miss. Write a new trace.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A paid 300. The share is 100. B and C each owe A 100. | Two debts, not three.
line: A's net is plus 200, and the balances sum to zero. | Subtract your own share.
line: 100 among three is share 33 with remainder 1. | 33 times 3 is 99.
line: I will not call it equal unless the remainder is zero. | Show the leftover.
line: Zero people returns no people. I do not divide by zero. | Check the count first.
line: The extra one rupee stays visible and unassigned. | Version two can name a rule.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Who paid.** Dry run the arithmetic: 300 divided by 3 is 100, remainder 0. Each person's share is 100, no matter how much they handed the shop. A paid 300, so A's net is plus 200: 300 minus 100. B paid 0, so B's net is minus 100. C is the same. The edge is calling the share itself a debt. B owes A 100. A does not owe A 100. Your own share is not a debt. An app like PhonePe shows the net. The lesson writes the net in lines.
- **2. The 300 program.** Read the dry-run output in order. share 100 says the divide worked. A paid 300 names the payer. B owes A 100 and C owes A 100 are the debts. The sum of the debts is 200, which matches A's extra 200. The edge is gluing everything into one line: A paid 300 B 100 C 100. The reason for a failure disappears. Keep separate lines. An app like PhonePe shows rows. The lesson rows are println calls.
- **3. The remainder.** Dry run: 300 / 3 = 100 and 300 % 3 = 0, line share 100 remainder 0. 100 / 3 = 33 and 100 % 3 = 1, line share 33 remainder 1. 33 * 3 = 99, so one rupee is left. The edge is calling 33 the share and dropping the 1. If three people pay 33, the pot is 99 and the bill was 100. One rupee is short. The program prints the remainder so the short is visible. An app like PhonePe might assign that rupee with a rule. The lesson rule for now is show, not assign.
- **4. A group later.** A second bill can be 200 on paper, still three people, and the share would differ. The dry run does not add it. The edge is turning 300 + 200 = 500 into one share without saying there were two events. The history disappears. Version one is one event. In an interview, say one bill, one trace. An app like PhonePe shows a feed. The lesson is not a feed. Keep one event perfect.

## Practice Questions

1. How does 300 split among three people?

:::answer
**Answer:** The share is 100. A paid. B and C each give A 100.

1. Write 300 / 3 = 100.
2. Write A paid 300.
3. Write B owes A 100.
4. Write C owes A 100.

**Edges:** Do not write A owes A.
:::

2. What is A's net?

:::answer
**Answer:** Plus 200. A paid 300 and the share of 100 comes off.

1. Keep paid 300.
2. Subtract share 100.
3. Write plus 200.
4. Check that the sum is zero.

**Edges:** Calling the net 300 means the sum is not zero.
:::

3. What is left when 100 is split among three?

:::answer
**Answer:** share 33 remainder 1. 33 times 3 is 99.

1. Write 100 / 3 = 33.
2. Write 100 % 3 = 1.
3. Do not drop the 1.
4. Write owes only when the remainder is 0.

**Edges:** 33 times 3 is one rupee short of the bill.
:::

4. What happens with zero people?

:::answer
**Answer:** no people. There is no divide.

1. Check the count.
2. Stop on 0 or negative.
3. Write no people.
4. Do not compute 300 / 0.

**Edges:** Without the guard there is a crash.
:::

5. Who receives the remainder of 1?

:::answer
**Answer:** Nobody yet. It is shown and not assigned.

1. Print the remainder.
2. Do not quietly give 1 to A.
3. Keep the rule's name in version two.
4. Say equal only when the remainder is 0.

**Edges:** A hidden rule will not be visible to an interviewer.
:::

6. Why not turn two bills into one share?

:::answer
**Answer:** The history disappears. Version one is one bill of 300.

1. Keep 300 separate.
2. Call 200 version two.
3. Do not build a sum of 500.
4. Do not add tax either.

**Edges:** Making 354 with 18 percent is a silent multiply.
:::

## Assignment

Divide 300 by 3 and print share 100. Write A paid 300, B owes A 100, and C owes A 100 on separate lines. Then divide 100 by 3 and show share 33 remainder 1. Do not quietly drop the 1 on someone. Do not divide when there are zero people. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a PhonePe bill.

## Q&A

:::qa
What is the equal split of 300?
---
300 / 3 = 100, remainder 0. A paid 300. B owes A 100. C owes A 100. A's net is plus 200.

Do not write A owes A. The balances should sum to 0. This is not a receipt from PhonePe.
:::

:::qa
Why is 100 among three not equal?
---
100 / 3 = 33 and the remainder is 1. 33 times 3 is 99, one rupee short. That is why the line is share 33 remainder 1.

Show the remainder. Do not assign it. Use the name equal only when the remainder is 0. Do not quietly drop the 1.
:::

:::qa
Why not divide when there are zero people?
---
300 / 0 is a crash. settle returns no people when people <= 0. A negative count uses the same guard.

The happy path is 3. Do not bring the crash into the trace. Count first, then divide.
:::

:::qa
Where does the net of 200 come from?
---
A paid 300 and A's own share of 100 comes off. 200 remains, which matches 100 plus 100 from B and C.

If you call the net 300, the sum is not zero. Always subtract your own share.
:::

:::qa
What is the rule for assigning the remainder?
---
Version one has no rule. The 1 is visible and goes to nobody. Giving it to the payer or the first friend is version two, and you must say so.

A hidden assign will not be visible to an interviewer. Show, then stop.
:::

:::qa
Why are a second bill and tax absent from this trace?
---
There is one event, 300. Adding 200 to make 500 erases history. Making 354 with 18 percent is a multiply with no source.

GST from PhonePe is not a guess. Keep one bill perfect. A map belongs when a second event arrives and the old one must remain.
:::


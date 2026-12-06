---
title: "Strategy and observer"
slug: behavioral-patterns
section: lld
description: "Strategy returns bike 30 or auto 52 for 4 kilometres, and an observer tells both an inbox and a banner about one drop."
tags: [strategy, observer, behavioral]
---

## Introduction

Behavioral patterns decide how work flows between objects. Strategy means the algorithm lives outside and the trip stays the same. For 4 kilometres the bike plan returns 10 + 5*4 = 30 and the auto plan returns 20 + 8*4 = 52. Observer means one event tells many listeners. When Show-12 drops, both inbox and banner print. This is not a live recommendation engine from Netflix. Show-12 is a lesson name. The state pattern is different: the object changes its own behaviour. Here the caller swaps the plan. The object does not swap itself.

First understand the null-plan edge, then run FareStrategy, then run ShowAlert, then choose which pattern you are looking at. Strategy keeps one plan. Observer keeps many fans. Zero fans produce no line, which is a quiet success, not a crash. Giving strategy a null plan is a crash. The two edges differ. If you pick a fare with an observer, both plans can charge. That is the wrong pattern.

## 1. The plan lives outside

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The plan lives outside
subtitle: Like Netflix showing the same trip and a different fare
nodes: Km | Bike | Auto
captions: 4 | 30 | 52
pill: ok | focus
step: 1. Km | The trip is 4 kilometres. | focus: 0
step: 2. Bike | 10 + 5*4 = 30. | focus: 1
step: 3. Auto | 20 + 8*4 = 52. | focus: 2
:::

TripQuote keeps the kilometres and calls a FarePlan. BikePlan and AutoPlan are separate classes. Do not write if bike inside the trip. A new plan is a new class, and the trip is not edited. This is not price-test code from Netflix. It is a small fare lesson. Write the formula before the dry run so 30 and 52 are calculated, not memorised. 4 stays fixed in this chapter.

### 1.1 The formula

:::steps
title: The formula
subtitle: Like Netflix and The formula
nodes: Km | Bike | Auto
captions: 4 | 30 | 52
pill: ok | focus
step: 1. Km | The trip is 4 kilometres. | focus: 0
step: 2. Bike | 10 + 5*4 = 30. | focus: 1
step: 3. Auto | 20 + 8*4 = 52. | focus: 2
:::

Paper dry run: the kilometres are 4. The bike base is 10 and the per-km part is 5, total 30. The auto base is 20 and the per-km part is 8, total 52. The trip can stay the same object, and setPlan swaps the plan. The edge is a copied formula. If the auto also uses 10 + 5*km, both lines are 30. The pattern is no longer visible. An app like Netflix can have many plans. Here there are two so the gap shows in one subtraction: 52 - 30 = 22.

A null plan crashes. quote() calls plan.cost(km) directly. In the dry run the constructor always starts with a BikePlan, not with null. The edge is setPlan(null). In an interview, say a strategy object should always hold a plan. The default plan can be the bike. Do not build an empty trip. The difference from the state pattern is that here the caller calls setPlan. In state, the object chooses the next plan inside itself, such as from playing to paused. That is not in this program.

### 1.2 Remove the if

:::steps
title: Remove the if
subtitle: Like Netflix and Remove the if
nodes: If | Class | Call
captions: grows | one plan | quote
pill: ok | focus
step: 1. If | Each plan becomes an if inside the trip. | focus: 0
step: 2. Class | Make the plan a class. | focus: 1
step: 3. Call | The trip only quotes. | focus: 2
:::

The wrong dry run is an if bike 30, an if auto 52, and an if van 70 inside quote. The third plan edits the trip. The right dry run is a van as its own class, with quote on the trip unchanged. The edge is a string plan. plan.equals(bike) breaks on spelling, and Bike and bike differ. A class lets the compiler catch it. That is why strategy is not a string switch. An A/B test in an app like Netflix can also be a plan swap. Here the swap is setPlan, not a network.

One plan, one question. BikePlan knows only the bike formula. AutoPlan knows the auto formula. The trip knows only the current plan. The dry run of 30 then 52 is the result of that split. The edge is a god class that keeps all three formulas and still uses the strategy name. The name does not create the pattern. In an interview, open the method. If you see if types, it is not strategy yet. If cost() delegates, it is.

## 2. The strategy program

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The strategy program
subtitle: Like Netflix showing bike 30 then auto 52
nodes: Start | Swap | Quote
captions: bike | setPlan | auto
pill: ok | focus
step: 1. Start | The constructor holds the bike plan. | focus: 0
step: 2. Swap | setPlan installs the auto. | focus: 1
step: 3. Quote | Both calls use 4 km, and the numbers are 30 and 52. | focus: 2
:::

The FareStrategy main builds one TripQuote, starts with a BikePlan, and quote(4) prints bike 30. Then setPlan to AutoPlan, and quote(4) prints auto 52. The kilometres are 4 in both calls. This is not a billing file from Netflix. The output is two lines, each with the plan name, so the number does not stand alone.

### 2.1 30 then 52

:::steps
title: 30 then 52
subtitle: Like Netflix and 30 then 52
nodes: Start | Swap | Quote
captions: bike | setPlan | auto
pill: ok | focus
step: 1. Start | The constructor holds the bike plan. | focus: 0
step: 2. Swap | setPlan installs the auto. | focus: 1
step: 3. Quote | Both calls use 4 km, and the numbers are 30 and 52. | focus: 2
:::

Read the program dry run from the output. The first line is bike 30. The second is auto 52. setPlan ran in between. A new trip was not created. The edge is thinking the second quote forgot the first plan and that a new object was required. It was not. Same trip, new plan. If you construct a TripQuote again, the numbers can match too, and the point is still the swap. In an interview, say the object identity: one trip, two plans, two lines.

The formula is in the code, not hard-coded in the print. BikePlan returns 10 + 5*km. AutoPlan returns 20 + 8*km. The dry run at 4 produces 30 and 52 from that math. The edge is km 0. The bike is 10 + 0 = 10 and the auto is 20. The program does not run 0. Write it on paper. A negative km can produce a negative fare in this code, for example a bike at -3 km is 10 - 15 = -5. A guard is version two. Version one stays locked at 4.

This strategy prints bike 30 and then auto 52 for a 4 kilometre trip.

```java FareStrategy.java run
interface FarePlan {
    int cost(int km);
}

class BikePlan implements FarePlan {
    public int cost(int km) {
        return 10 + 5 * km;
    }
}

class AutoPlan implements FarePlan {
    public int cost(int km) {
        return 20 + 8 * km;
    }
}

class TripQuote {
    private FarePlan plan;

    TripQuote(FarePlan plan) {
        this.plan = plan;
    }

    void setPlan(FarePlan plan) {
        this.plan = plan;
    }

    int quote(int km) {
        return plan.cost(km);
    }
}

public class FareStrategy {
    public static void main(String[] args) {
        // Strategy swaps the fare plan for the same 4 km trip.
        TripQuote trip = new TripQuote(new BikePlan());
        System.out.println("bike " + trip.quote(4));
        trip.setPlan(new AutoPlan());
        System.out.println("auto " + trip.quote(4));
    }
}
```

**Expected output**

```output
bike 30
auto 52
```

### 2.2 One plan

:::steps
title: One plan
subtitle: Like Netflix and One plan
nodes: Slot | Only | Charge
captions: one field | not a list | one fare
pill: ok | focus
step: 1. Slot | The trip has one FarePlan field. | focus: 0
step: 2. Only | The second plan replaces the first. | focus: 1
step: 3. Charge | One quote returns one number. | focus: 2
:::

Strategy does not keep a list. In the dry run the auto arrives after the bike, and they do not charge together. 30 + 52 = 82 would be the wrong total for this trip. The edge is someone making a list of plans and adding every plan inside quote. That starts to look like an observer, and the customer pays twice. In an interview, say: strategy selects one behaviour. Observer notifies many. If the output shows bike 30 and auto 52 on separate lines, those are two quotes, not one combined bill.

A test should keep two asserts, not one sum. The dry-run lines are separate. The edge is one assert that glues bike 30 and auto 52 into a single string. If the order flips, the whole assert fails and you may think the formula is wrong. Separate lines tell you which plan broke. An app like Netflix would treat those as separate metrics. Here they are two println calls. Do not join them.

## 3. Observer

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Observer
subtitle: Like Netflix showing one drop and two fans
nodes: Sub | Drop | Lines
captions: two fans | one event | two prints
pill: ok | focus
step: 1. Sub | Inbox subscribes first, then the banner. | focus: 0
step: 2. Drop | drop Show-12 runs once. | focus: 1
step: 3. Lines | inbox Show-12 then banner Show-12. | focus: 2
:::

In the observer pattern the subject keeps a list and calls every listener on an event. ShowCatalog drop(Show-12) tells the inbox and the banner. The order is the subscribe order. This is not a push system from Netflix. The fans are in memory, and there is no socket. With zero subscribers the loop does nothing. That is an empty success.

### 3.1 Show-12

:::steps
title: Show-12
subtitle: Like Netflix and Show-12
nodes: Sub | Drop | Lines
captions: two fans | one event | two prints
pill: ok | focus
step: 1. Sub | Inbox subscribes first, then the banner. | focus: 0
step: 2. Drop | drop Show-12 runs once. | focus: 1
step: 3. Lines | inbox Show-12 then banner Show-12. | focus: 2
:::

The ShowAlert dry run is two lines. The catalog starts empty. subscribe inbox, then subscribe banner. drop(Show-12) runs the loop. InboxNote onDrop prints inbox Show-12 first. BannerNote prints banner Show-12 next. The edge is the reversed order. If the banner subscribes first, the lines flip. The program's order is fixed. In an interview, say notification order follows subscribe order unless you sort. There is no sort here. An app like Netflix might add priority. The lesson does not.

Every fan receives the whole event, not half of it. In the dry run both receive Show-12, not Show for one and 12 for the other. The edge is a filter. If the inbox only wants drama and Show-12 is comedy, you may skip the inbox. The program does not filter. If you add a filter, the output can be one line, and that is a rule, not a bug. Write the rule. If you quietly remove a fan, a reader will think notify broke. Zero fans is a separate edge: no line, and no exception.

This observer prints both inbox and banner for a Show-12 drop.

```java ShowAlert.java run
interface FanNote {
    void onDrop(String show);
}

class InboxNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("inbox " + show);
    }
}

class BannerNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("banner " + show);
    }
}

class ShowCatalog {
    private final java.util.List<FanNote> fans = new java.util.ArrayList<>();

    void subscribe(FanNote fan) {
        fans.add(fan);
    }

    void drop(String show) {
        for (FanNote fan : fans) {
            fan.onDrop(show);
        }
    }
}

public class ShowAlert {
    public static void main(String[] args) {
        // Observer: one drop notifies every subscriber, in subscribe order.
        ShowCatalog catalog = new ShowCatalog();
        catalog.subscribe(new InboxNote());
        catalog.subscribe(new BannerNote());
        catalog.drop("Show-12");
    }
}
```

**Expected output**

```output
inbox Show-12
banner Show-12
```

### 3.2 Unsubscribe

:::steps
title: Unsubscribe
subtitle: Like Netflix and Unsubscribe
nodes: Add | Remove | Quiet
captions: list grows | list shrinks | no line
pill: ok | focus
step: 1. Add | subscribe adds to the list. | focus: 0
step: 2. Remove | Without remove, the fan stays. | focus: 1
step: 3. Quiet | A drop on an empty list stays quiet. | focus: 2
:::

This program has no unsubscribe method. The dry run adds two fans and performs one drop. The edge is being unable to remove the banner, so a second drop prints banner Show-12 again after the user turned alerts off. Version two would add remove(fan) and take it off the list. Version one only grows the list. Say this gap in an interview. Do not hide it. An app like Netflix needs unsubscribe. The lesson catalog is small and has one drop, so remove is not shown.

Do not change the list inside the loop. In the dry run nobody subscribes during drop, so a failure like a concurrent modification does not appear. The edge is catalog.subscribe inside onDrop. A Java ArrayList can fail if you add during the loop. In version one the fans are added before the drop. In an interview, say mutate the list before the event, not inside the callback. This is not the threading chapter. The edge exists on a single thread too.

## 4. Which pattern

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Which pattern
subtitle: Like Netflix showing one plan or many listeners
nodes: Ask | One | Many
captions: question | strategy | observer
pill: ok | focus
step: 1. Ask | How many results do you need? | focus: 0
step: 2. One | One fare means strategy. | focus: 1
step: 3. Many | Many alerts mean observer. | focus: 2
:::

The question is: do you need one number, or do you need to tell many people? One number is strategy, such as 30 or 52. Many people are an observer, such as the inbox and the banner. State is when the object's mode changes by itself. This is not a pattern catalog from Netflix. The wrong choice gives a double charge or a missed alert. Choose the name from the dry-run output. Do not build the output from the name.

### 4.1 One or many

:::steps
title: One or many
subtitle: Like Netflix and One or many
nodes: Ask | One | Many
captions: question | strategy | observer
pill: ok | focus
step: 1. Ask | How many results do you need? | focus: 0
step: 2. One | One fare means strategy. | focus: 1
step: 3. Many | Many alerts mean observer. | focus: 2
:::

Decision dry run. The customer wants one price for one trip. 4 km, one plan, one number: 30 or 52. That is strategy. A catalog drops one show and wants two screens to update. That is observer, with lines inbox Show-12 and banner Show-12. The edge is the mix. If you turn both plans into fans and drop an event, the bike charges and the auto charges. 30 + 52. That is wrong. Fans fit when the side effects differ and the bill stays one. For the bill, keep one plan.

Separate state from strategy with this line. Strategy: the caller writes setPlan(auto). State: trip.arrive() changes the plan inside from walking to waiting, and the caller does not know the next class name. The dry run in this chapter shows setPlan, not arrive(). The edge is saying the name state when setPlan is visible in the code. An interviewer will ask for the method. Show it. Player state in an app like Netflix is a different problem. Here we have a fare and an alert.

### 4.2 The name from the output

:::steps
title: The name from the output
subtitle: Like Netflix and The name from the output
nodes: Read | Name | Edge
captions: lines | pattern | failure
pill: ok | focus
step: 1. Read | Read the lines first. | focus: 0
step: 2. Name | Then say the pattern name. | focus: 1
step: 3. Edge | Say the null plan or zero fans separately. | focus: 2
:::

Output first. bike 30 and auto 52 means strategy. inbox Show-12 and banner Show-12 means observer. That is the dry run. Do not push the null and zero edges into those outputs. They are separate cases. A null plan is an exception. Zero fans are an empty output, not an exception. In an interview, say the happy lines, then one edge. Do not merge them into one breath. Real fan-out from Netflix is not here. Two listeners belong to the lesson.

The next chapter builds classes from requirements. Use a pattern when two algorithms or many listeners show up. The numbers there will stay small too. The edge is stamping the strategy name on every class. A class with one method does not need a pattern. Nouns first, and a pattern only when it is needed. Close this chapter with these lines: one trip and two quotes, one drop and two prints, null crashes, and zero fans stay quiet.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: For 4 kilometres the bike plan returns 30 and the auto plan returns 52. | Same trip, swapped plan.
line: One trip charges one plan. Do not add 30 and 52. | 82 would be a double charge.
line: A null plan crashes. A strategy object should always hold a plan. | Start with the bike plan.
line: One drop of Show-12 prints inbox first and banner second. | Order follows subscribe.
line: Zero fans are a quiet success, not an exception. | Empty list, empty output.
line: Strategy selects one behaviour. Observer notifies many listeners. | Do not mix the two.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The plan lives outside.** Paper dry run: the kilometres are 4. The bike base is 10 and the per-km part is 5, total 30. The auto base is 20 and the per-km part is 8, total 52. The trip can stay the same object, and setPlan swaps the plan. The edge is a copied formula. If the auto also uses 10 + 5*km, both lines are 30. The pattern is no longer visible. An app like Netflix can have many plans. Here there are two so the gap shows in one subtraction: 52 - 30 = 22.
- **2. The strategy program.** Read the program dry run from the output. The first line is bike 30. The second is auto 52. setPlan ran in between. A new trip was not created. The edge is thinking the second quote forgot the first plan and that a new object was required. It was not. Same trip, new plan. If you construct a TripQuote again, the numbers can match too, and the point is still the swap. In an interview, say the object identity: one trip, two plans, two lines.
- **3. Observer.** The ShowAlert dry run is two lines. The catalog starts empty. subscribe inbox, then subscribe banner. drop(Show-12) runs the loop. InboxNote onDrop prints inbox Show-12 first. BannerNote prints banner Show-12 next. The edge is the reversed order. If the banner subscribes first, the lines flip. The program's order is fixed. In an interview, say notification order follows subscribe order unless you sort. There is no sort here. An app like Netflix might add priority. The lesson does not.
- **4. Which pattern.** Decision dry run. The customer wants one price for one trip. 4 km, one plan, one number: 30 or 52. That is strategy. A catalog drops one show and wants two screens to update. That is observer, with lines inbox Show-12 and banner Show-12. The edge is the mix. If you turn both plans into fans and drop an event, the bike charges and the auto charges. 30 + 52. That is wrong. Fans fit when the side effects differ and the bill stays one. For the bill, keep one plan.

## Practice Questions

1. What do the bike and the auto return for 4 kilometres?

:::answer
**Answer:** bike 30 and auto 52. The formulas are 10+5*km and 20+8*km.

1. Put 4 in the bike formula.
2. Write 30.
3. Put 4 in the auto formula.
4. Write 52.

**Edges:** Do not add them into 82.
:::

2. Why is a new trip not created after setPlan?

:::answer
**Answer:** The same TripQuote stays. Only the plan field changes.

1. Start with the bike.
2. Take 30 from quote(4).
3. Call setPlan with the auto.
4. Take 52 from quote(4).

**Edges:** setPlan(null) crashes.
:::

3. Which lines appear on a Show-12 drop?

:::answer
**Answer:** inbox Show-12 then banner Show-12, in subscribe order.

1. Subscribe the inbox first.
2. Subscribe the banner second.
3. Run drop once.
4. Write the two lines in that order.

**Edges:** If the banner is first, the lines flip.
:::

4. What happens with zero fans?

:::answer
**Answer:** No line and no exception. It is an empty success.

1. Keep the list empty.
2. Run drop.
3. Expect empty output.
4. Do not call it a crash.

**Edges:** Without unsubscribe, a turned-off alert still prints.
:::

5. What is the one-line difference between strategy and observer?

:::answer
**Answer:** Strategy chooses one behaviour. Observer tells many listeners.

1. Keep one plan for the fare.
2. Keep a list for the alert.
3. Do not turn plans into fans.
4. Call 30+52 the wrong total.

**Edges:** Both plans will charge if you turn them into fans.
:::

6. Where is the state pattern absent in this code?

:::answer
**Answer:** The caller writes setPlan. The object does not change the plan inside arrive().

1. Find setPlan.
2. Do not look for arrive(). It is not there.
3. Do not use the name state.
4. Keep player state as a separate problem.

**Edges:** Saying the name while the method is visible is the wrong pattern.
:::

## Assignment

Write a TripQuote that returns 30 for 4 km with a BikePlan and 52 after setPlan to an AutoPlan. Do not leave the plan null. Separately, write a ShowCatalog that prints inbox and banner for a Show-12 drop in that order. Do not turn fans into fares. Do not read from the keyboard. Keep the public class name the same as the file name. This is not Netflix billing.

## Q&A

:::qa
What is the strategy dry run?
---
One TripQuote, bike first. quote(4) returns bike 30, because 10 + 5*4 = 30. After setPlan to auto, quote(4) returns auto 52, because 20 + 8*4 = 52.

Do not add them into 82. One trip charges one plan. A null plan crashes. This is not a price test from Netflix.
:::

:::qa
What is the observer dry run?
---
The inbox subscribes first and the banner second. drop(Show-12) prints inbox Show-12 and then banner Show-12. The order is the subscribe order.

Zero fans produce no line and no exception. Unsubscribe is not in this program. A second drop will alert the banner again.
:::

:::qa
What is the difference between strategy and state?
---
In strategy the caller writes setPlan and knows the next class name. In state the object changes mode from the inside, such as from playing to paused, and the caller does not see the class name.

This chapter has setPlan and does not have arrive(). So the name is strategy. Player state at Netflix is a separate question.
:::

:::qa
Why is it wrong to turn plans into listeners?
---
Because both will charge. Bike 30 and auto 52 become 82 on one trip. Strategy chooses one behaviour. Observer is for many side effects.

Keep one plan for the bill. Keep a list for the screens. The mix is a double charge.
:::

:::qa
Why not subscribe inside the loop?
---
An ArrayList can fail if you add during the loop. The dry run adds fans before the drop, so this edge does not show up in the program.

The rule: change the list before the event, not inside the callback. That is true on a single thread as well.
:::

:::qa
How do you choose the pattern name from the output?
---
If you see bike 30 and auto 52, say strategy. If you see inbox Show-12 and banner Show-12, say observer. Lines first, then the name.

A null plan is an exception. Zero fans are an empty output. Do not merge them into the happy lines. Do not stamp a pattern on every class.
:::


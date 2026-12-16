---
title: "Strategy and observer"
slug: behavioral-patterns
section: lld
description: "One trip returns bike 30, then auto 52. One drop tells both the inbox and the banner about Show-12."
tags: ["strategy", "observer", "behavioral"]
code: java
template: concept
---

## Why it matters

An `if` on the vehicle inside the trip opens the old file for every new ride. The fare number is not a field of the trip, and it is a separate plan you can swap. The other shape is the observer: one drop, many listeners, and the drop does not know the class name of the inbox or the banner. An interviewer asks why a third listener does not edit `drop`. Where you'll see this in a real job: a new fare plan is one class, and a new listener is one `add` on the list.

## Definition

A behavioral pattern keeps a changing action in its own object. The English term is behavioral pattern. A strategy is one slot you replace, and the owner takes one answer. An observer is a list of listeners. One event tells all of them, and nobody asks for a single return.

Tiny example: the same 4 km prints `bike 30`, then `auto 52`. One `drop("Show-12")` prints `inbox Show-12` and `banner Show-12`.

## How it works

### The plan is not inside the trip

`FarePlan` asks for `cost(int km)`. `BikePlan` returns `10 + 5 * km`. `AutoPlan` returns `20 + 8 * km`. `TripQuote` holds one `FarePlan`. `quote` is only `plan.cost(km)`. `setPlan` replaces that field. `main` builds one trip with the bike plan. `quote(4)` is `10 + 20`, which is `30`. Then `setPlan(new AutoPlan())`. The same trip, the same `4`. `20 + 32` is `52`. The print is `bike 30` then `auto 52`.

The numbers are not on the trip because the vehicle changes and the trip does not. If `10` and `5` were also fields of the trip and also the body of the plan, one edit would be needed in two places and the two could disagree. The plan owns the formula. The trip only passes kilometres and takes a number.

A subclass of `TripQuote` for every vehicle is the wrong tool. A subclass copies the rest of the trip, such as distance or rider, along with every fare rule. Strategy leaves one trip in place and changes the rule. `setPlan` is that same object. A new vehicle is a new class that implements `FarePlan`. The source of `quote` does not open.

### One drop, in list order

`FanNote` asks for `onDrop(String show)`. `InboxNote` prints `inbox ` plus the show. `BannerNote` prints `banner ` plus the show. `ShowCatalog` holds a `List<FanNote>`. `subscribe` does `add`. `drop` loops the list and calls `onDrop` on each fan. `main` subscribes the inbox first, then the banner, then `drop("Show-12")`. The first line is `inbox Show-12`. The second is `banner Show-12`.

The order is the subscribe order, not a hidden order. `ArrayList` keeps insertion order. `HashSet` does not promise that, so this code uses a list. The output fence wants fixed lines. The collection has to give the order in which `subscribe` happened. A third listener is `fans.add`. The body of `drop` does not contain a class name. The catalog does not `new` an `InboxNote` or a `BannerNote`. It knows only the interface. One listener does not call the other. Both heard the same id, separately.

`drop` does not collect a return. `onDrop` is `void`. The catalog does not know what the listener did, only that the call happened. If you want a number back, this list does not give one. Strategy returns a number. Observer delivers a notice.

### One slot, or the whole list

In a strategy the collaborator is one. You replace it. In an observer the collaborators are many. You send one id to all of them. The trip needs one fare, not the average of two. That is why the slot is there. The show must reach every subscriber. That is why the list is there. The wrong tool asks the opposite question: a list for the fare forces `quote` to choose which plan runs, and a single listener for the drop means the banner never hears it.

Do not keep the fare numbers both in the trip and in the plan. Do not turn the show into concrete calls `inbox.onDrop` and `banner.onDrop`. Those calls would teach `drop` the names of those classes. A new listener would then be an edit of `drop`, not a `subscribe`.

| | Strategy | Observer |
| --- | --- | --- |
| What it is | One plan that can be replaced | A list of listeners, one event |
| Syntax | `setPlan` and `plan.cost(km)` | `subscribe` and the loop in `drop` |
| When to use | The trip needs one number | Every subscriber needs the same id |
| Speed or memory | One call | As many calls as the list size |
| Common pitfall | Also storing the fare number on the trip | A concrete class name inside `drop` |

Pick a strategy when you need one answer. Pick an observer when you must notify everyone. Both keep a switch out of the owner, and the slot and the list are different.

## Example

The same trip, 4 km. The bike plan, then the auto plan. What are the two lines? Guess them before the output.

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

The first line is the bike plan. `10 + 5 * 4` is `30`. `setPlan` gives the trip the auto plan. The second line is `20 + 8 * 4`, which is `52`. The trip object is the same. The kilometres are the same `4`. What changed is the `plan` field.

Now one show id. The inbox subscribes first, the banner after. What are the two lines? Guess them before the output.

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

`drop` gives `Show-12` to the first fan on the list. That is the inbox, so the line is `inbox Show-12`. The second fan is the banner, so the line is `banner Show-12`. Both heard the same string. Neither called the other. The order is the `subscribe` order.

Try it yourself. The trip stays on the bike plan and you call `quote(2)`. What is the number?

:::answer
`20`. `10 + 5 * 2` is `20`. There was no `setPlan`, so the auto formula `20 + 8 * km` does not run. The trip does not hold the formula. The number comes from the plan that sits in the field.
:::

## Common mistakes

- Writing an `if` for bike and auto inside `quote`.
- Keeping the fare `10` and `5` both as trip fields and inside the plan.
- Teaching `drop` to call `InboxNote` and `BannerNote` as concrete classes.
- Assuming listeners run in some order other than the order of `subscribe`.
- Asking an observer for one fare number. `onDrop` is `void`. The number comes from the strategy.

## Summary

- **Strategy.** One trip, one plan slot. `setPlan` changes the rule, not `quote`.
- **Two fares.** For 4 km the bike is `30`. The auto is `52`. The formula lives in the plan.
- **Observer.** `drop` gives the same id to every fan on the list.
- **Two lines.** `inbox Show-12` is first and `banner Show-12` is second, because subscribe happened in that order.
- **New listener.** It joins through `subscribe`. The loop in `drop` does not know the class name.

The next chapter is From a requirement to classes, where nouns in a sentence become classes and verbs become methods.

## Practice

1. `TripQuote` is on the auto plan and you call `quote(4)` again without `setPlan`. Why is the second line still `52`?

:::answer
The `plan` field is still an `AutoPlan`. `quote` calls `plan.cost(4)`, which is `20 + 8 * 4`. The bike `30` arrives only when the object is a `BikePlan`. The trip has no `10` or `20` of its own. Whichever plan the constructor or the last `setPlan` stored is the one that runs.
:::

2. If you subscribe the banner before the inbox, what is the print order, and why does `drop` not change?

:::answer
The first line is `banner Show-12`, and the second is `inbox Show-12`. `ArrayList` keeps the order of `add`, and `drop` loops in that order. There is no class name inside `drop`, so changing the subscribe order does not change the method body. Only the sequence in the list changes.
:::

## Interview Q&A

:::qa
How is a strategy different from a subclass of the trip?
---
A subclass builds a new trip class for every vehicle and copies the rest of the trip data. Strategy leaves one `TripQuote` in place. `setPlan` changes only the `FarePlan`. `quote(4)` first returns `30`, from the bike plan. Then on the auto plan it returns `52`. The source of `quote` is `plan.cost(km)` both times. A new vehicle is a new plan class, not an edit of the trip.
:::

:::qa
Why do you not store the fare number on the trip?
---
The formula is the body of the plan. The bike is `10 + 5 * km`. The auto is `20 + 8 * km`. The trip only passes the kilometres. If those same numbers were also fields of the trip, one edit would be needed in two places and the two could disagree. `quote` receives the number from the plan. The trip does not save that number and compute it again.
:::

:::qa
What does drop know about the listeners?
---
`drop` loops a `List<FanNote>` and calls `onDrop(show)`. It does not know the name `InboxNote` or `BannerNote`. `main` does the subscribe. In this run the inbox is first and the banner is second, so the lines are `inbox Show-12` and `banner Show-12`. A third listener is an `add`. The body of `drop` stays as it is.
:::

:::qa
What is the difference between the slot and the list?
---
A strategy holds one collaborator and replaces it. The trip needs one fare number, so `quote` is one `cost` call. An observer holds many collaborators and gives all of them the same id. `onDrop` is `void`, and no return is collected. A list for the fare would force a choice of which plan runs. A single listener would mean the second subscriber never hears the drop.
:::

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

Putting an `if` on the vehicle type inside `TripQuote` forces you to open and edit the trip class for every new ride. The fare calculation is not a fixed property of the trip—it is an interchangeable plan you can swap. Observer solves the opposite problem: a single event notifies many listeners without the emitter knowing the concrete class names of the inbox or banner. Interviewers often ask why adding a third listener does not require editing `drop`. In real production code, a new fare plan is one new class, and a new listener is just one `subscribe` call on a list.

## Definition

Behavioral patterns encapsulate a changing action or communication rule in its own object. A strategy provides a single swappable slot where the owner delegates work and receives one result, whereas an observer maintains a list of listeners so one event notifies all of them without expecting a return value.

As a quick example, the same 4 km trip prints `bike 30` and then `auto 52`, while a single `drop("Show-12")` prints `inbox Show-12` and `banner Show-12`.

## How it works

### The plan is not inside the trip

`FarePlan` defines `cost(int km)`: `BikePlan` returns `10 + 5 * km` and `AutoPlan` returns `20 + 8 * km`. `TripQuote` holds a single `FarePlan` field, `quote(int km)` delegates to `plan.cost(km)`, and `setPlan` swaps the active plan. In `main`, the trip starts with `BikePlan` so `quote(4)` returns `30` (`10 + 20`), and after calling `setPlan(new AutoPlan())` on the exact same trip, `quote(4)` returns `52` (`20 + 32`).

The rate numbers live in the plan rather than on `TripQuote` because the vehicle changes while the trip does not. Storing `10` and `5` both as trip fields and inside the plan would force every rate change to happen in two places that could drift out of sync. Instead, the plan owns the formula while the trip simply passes kilometres and receives the result.

Creating a subclass of `TripQuote` for every vehicle is the wrong approach because each subclass duplicates the rest of the trip's state (such as distance or rider) alongside every fare rule. Strategy keeps a single `TripQuote` object and swaps only the rule via `setPlan`, so adding a new vehicle means writing a new `FarePlan` implementation without touching `quote`.

### One drop, in list order

`FanNote` defines `onDrop(String show)`: `InboxNote` prints `"inbox " + show`, and `BannerNote` prints `"banner " + show`. `ShowCatalog` keeps a `List<FanNote>`, adds listeners via `subscribe`, and iterates through them in `drop` to call `onDrop`. In `main`, subscribing the inbox first and the banner second before calling `drop("Show-12")` prints `inbox Show-12` followed by `banner Show-12`.

The output order matches the exact order in which listeners subscribed—`ArrayList` preserves insertion order, whereas a `HashSet` would not guarantee deterministic output lines. Adding a third listener only requires calling `subscribe`, because `drop` contains no concrete class names and never instantiates `InboxNote` or `BannerNote`. Each listener receives the same show id independently without calling the others.

Notice that `drop` collects no return values because `onDrop` returns `void`. `ShowCatalog` only knows that each listener was notified, not what it did with the event. If you need a computed value back, use Strategy; if you need to broadcast a notification, use Observer.

### One slot, or the whole list

Strategy holds one collaborator that you swap out because a trip needs a single fare, not an average of several plans. Observer holds many collaborators because every subscriber must receive the same show drop. Picking the wrong pattern causes immediate friction: using a list for fares would force `quote` to decide which plan wins, while keeping a single listener for drops would leave the banner silent.

Never duplicate fare constants in both the trip and the plan, and never replace the observer loop with hardcoded calls like `inbox.onDrop` and `banner.onDrop`. Hardcoding those calls couples `drop` to concrete classes, turning every new listener into an edit of `drop` instead of a simple `subscribe`.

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

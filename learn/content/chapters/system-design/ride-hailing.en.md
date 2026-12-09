---
title: Ride dispatch
slug: ride-hailing
section: system-design
description: The lesson radius holds 12 drivers, and a lock on one car gives the second rider 0.
tags: [dispatch, radius, lock]
template: concept
code: java
---

## Why it matters

A rider asks for a car, and you do not count every driver in the city. An interviewer asks which supply you use, and how one car is not given to two riders. On a real desk a location can be old, so the radius is an assumption, not a company's matching formula. The lesson assumption is 12 drivers inside the radius. There is one car and two riders. The first gets 1, the second gets 0, because of the lock. No company's ranking algorithm is claimed here.

## Definition

Ride dispatch picks a car from nearby supply and locks it for one rider. The radius says which drivers you count. The lock stops a second rider from taking the same car.

Picture a stand. You see 12 cars in a straight look, not the whole city. The first passenger takes one car. While that car is locked, the second passenger leaves with nothing. A ranking, such as which car is better, is not the formula of this lesson.

A tiny example: the radius prints 12. On one car the first rider gets 1 and the second gets 0.

## How it works

### The radius

`NearbyCount` prints 12. That is the count of drivers inside the radius of this lesson. You treat these 12 as the supply. The count of the whole city is not here. Change the radius and 12 can change. 12 is not a measured city. If a location is a little old, a driver who already left can still appear inside these 12. That is a weakness of the radius. Do not turn it into a matching score.

How you rank inside the 12 is not a claim of this chapter. A real dispatch service can keep its own formula, and you do not have that formula. The lesson only does two things: count the supply, then take a lock. Even with no score, the two questions stay separate. Who is nearby, and who got the car.

### The lock

`OneCar` shows one car and two riders. `seats` starts at 1. The first rider sees `seats > 0`, so `first` is 1, and seats becomes 0. The second rider sees 0, so `second` is 0. The print is 1, then 0. That subtraction is the lock. Without it, a second read of the old seats can also write 1, and one car would have two riders.

The lock does not replace the radius. The radius can return 12 and still leave only one car free. You choose one car from the 12, then you lock it. The second rider gets 0 on that same car. They can join the line for another free car. In this lesson the only free car was that one, so the second rider gets nothing.

:::diagram
title: One car inside the radius
caption: The lesson radius holds 12 drivers. The lock gives the only free car to the first rider and leaves the second rider with no car.
lane: riders | car lock | nearby drivers
:::

| | radius count | assignment lock |
| --- | --- | --- |
| What it is | Who is nearby | Who gets the car |
| Lesson number | 12 drivers inside the radius | 1 car, then 0 for the next rider |
| What it limits | A scan of the whole city in this lesson | Two riders taking one car |
| Failure | An old location counts a driver who left | With no lock the lines are 1 and 1 |
| Common pitfall | Calling 12 the city total | Dropping the lock because the radius returned a car |

Which one comes first? Supply from the radius, then a lock on one car. 12 is not a ranking score. 1 and 0 are the assignment. Both numbers are lesson assumptions.

Say it again. The radius holds 12 drivers. One car, two riders. The first gets 1, the second gets 0, because seats are 0 after the lock. Without the lock both could have taken 1.


## Example

Supply first. Then the lock. Guess: 12, then 1 and 0.

```java NearbyCount.java run
public class NearbyCount {
    public static void main(String[] args) {
        // lesson radius holds 12 drivers
        int drivers = 12;
        System.out.println(drivers);
    }
}
```

**Expected output**

```output
12
```

```java OneCar.java run
public class OneCar {
    public static void main(String[] args) {
        // one car, two riders: the second gets nothing after the lock
        int seats = 1;
        int first = seats > 0 ? 1 : 0;
        seats = seats - first;
        int second = seats > 0 ? 1 : 0;
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
1
0
```


`NearbyCount` prints 12. That is the supply inside the radius, not the city total. `OneCar` prints 1 then 0. Seats start at 1. The first rider takes the car, seats become 0, and the second rider gets nothing. The subtraction is the lock. If both had read the old seats, both could print 1. One car with two riders is the failure. 12 does not prove this assignment. It is a separate count.

Try it yourself. If the radius held 4 drivers, what would `NearbyCount` print, and would `OneCar` change?

:::answer
4, because the radius changed. `OneCar` would still print 1 then 0, because the lock is about one car and two riders, not about how many drivers were counted. 12 is the radius in this lesson.
:::


## Common mistakes

- Calling 12 the total for the whole city.
- Calling 12 a company's matching score.
- Dropping the lock because you already looked at the radius.
- Forgetting the second rider's 0 and giving both riders 1.
- Calling an old location fresh supply.
- Calling the lesson's 12 measured city traffic.

## Summary

- **Radius.** The radius in this lesson holds 12 drivers, and that is the supply you count.
- **Lock.** On one car the first rider gets 1, seats become 0, and the second rider gets 0.
- **Separate counts.** 12 does not say who got the car. 1 and 0 do say that.
- **No lock.** Both riders can read the old seats and take 1, so one car is given to two people.
- **No formula.** The ranking is not a company's matching algorithm. The lesson shows supply and a lock.

## Practice

1. Two riders and one car. What does the second rider get, and why?

:::answer
0. `OneCar` moves seats from 1 to 0 when the first rider takes the car. The second rider fails the `seats > 0` check. That is the lock. Without the subtraction both could take 1. The radius count of 12 does not change this line.
:::


2. Why is 12 not a matching score?

:::answer
12 is the count of drivers inside the radius of this lesson. It is not the city total, and it is not a company's rank formula. Who takes the car comes from the lock, as 1 and then 0. Change the radius and 12 changes. The assignment rule does not change while there is one car and two riders.
:::


## Interview Q&A

:::qa
Why does the radius print 12?
---
`NearbyCount` prints the supply in this lesson. 12 drivers are inside the radius you look at. The whole city is not in that count. Make the radius larger and the number can change, so 12 is not a law. An old location can keep a driver who already left inside these 12. Do not call that weakness a matching score.
:::


:::qa
How does one car stay with one rider?
---
`OneCar` starts seats at 1. The first rider takes 1 and seats become 0. The second rider gets 0. The print is 1, then 0. The subtraction is the lock. If the second rider also reads the old value 1, both riders get the car. The radius of 12 does not stop that bug. The lock is a separate step.
:::


:::qa
Is this a company's matching algorithm?
---
No. A real dispatch service can rank drivers with a formula, and that formula is not in this lesson. You are learning two things here: count the supply inside a radius, and lock one car to one rider. 12 is the supply. 1 and 0 are the assignment. Do not call them the internal design of a product.
:::


:::qa
What breaks when a location is old?
---
The radius can count a driver who has already left. The supply can show 12 when fewer people are actually nearby. That is a failure of the radius. The lock still protects one car from two riders, because seats go from 1 to 0. An old location does not make a ranking true. This lesson does not contain a ranking formula.
:::

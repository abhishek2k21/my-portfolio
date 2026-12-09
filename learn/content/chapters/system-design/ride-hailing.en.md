---
title: Ride dispatch
slug: ride-hailing
section: system-design
description: The radius in this lesson holds 12 drivers, and the lock on one car gives the next rider 0.
tags: [dispatch, radius, lock]
template: concept
code: java
---

## Why it matters

One rider asks for a car, and you do not count every driver in the city. Without a radius and without a lock you cannot stop one car from going to two riders. Where you'll see this in a real job, a location can be old, so the radius is an assumption. An interviewer asks which count is the supply, and how one car does not go to two riders. In this lesson there are 12 drivers inside the radius. There is one car and two riders. The first gets 1. The second gets 0.

## Definition

Ride dispatch picks one car from the nearby supply and locks it for one rider. The radius says which drivers to count. The lock stops the next rider from taking that same car. There is no ranking formula in this lesson.

Here is the tiny example. `NearbyCount` prints 12. `OneCar` prints 1, then 0. Seats start at 1. The first rider takes the car. The second gets nothing. 12 is not the city total.

## How it works

### The radius

`NearbyCount` prints 12. That is the count of drivers inside the radius of this lesson. You treat those 12 as the supply. The count of the whole city is not here. Change the radius and 12 can change. 12 is not a measured city. If the location is a little old, a driver who has already left can still show inside these 12. That is a weakness of the radius. Do not turn it into a matching score.

Do not read 12 as an assignment. That many drivers are nearby, and that does not mean all of them are free. A free car is a separate count. In this lesson the free car was 1, so the second rider came back with 0. The radius only shows supply. If the radius were 4, the print would be 4. The lock rule would not change.

How you rank among these 12 is not a claim of this chapter. A real dispatch service can keep its own formula, and you do not have that formula. The lesson only does this: a count of supply, then one lock. Even with no score, the two questions stay apart. Who is nearby, and who got the car.

### The lock

`OneCar` shows one car and two riders. `seats` starts at 1. The first rider sees `seats > 0`, so `first` is 1, and seats becomes 0. The second rider sees 0, so `second` is 0. The print is 1, then 0. That subtraction is the lock. Without it, a second read of the old seats can also write 1, and one car gets two riders.

The lock does not replace the radius. The radius can return 12 and still only one car is free. You pick one car from the 12, then you lock it. The next rider gets 0 on that same car. They can join the line for another free car. In this lesson there was only one free car, so the second rider gets nothing. Even if the radius were 4, `OneCar` would still print 1 then 0.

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

Which one comes first? Supply from the radius first. Then a lock on one car. 12 is not a ranking score. 1 and 0 are the assignment. Both numbers are a lesson assumption. 4 only shows that a changed radius changes the supply.

Again. The radius holds 12 drivers. One car, two riders. The first gets 1, the second gets 0, because seats are 0 after the lock. Without the lock both could take 1.

## Example

First the supply. Then the lock. The guess is 12, then 1 and 0.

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

`NearbyCount` prints 12. That is the supply inside the radius, not the city total. `OneCar` prints 1 then 0. Seats start at 1. The first rider takes the car, seats become 0, and the second gets nothing. The subtraction is the lock. If both had read the old seats, both could print 1. One car for two riders is that failure. 12 does not prove this assignment. It is a separate count.

Try it yourself. If the radius holds 4 drivers, what does `NearbyCount` print, and does `OneCar` change?

:::answer
4, because the radius changed. `OneCar` still prints 1 then 0, because the lock is one car and two riders, not the driver count. 12 is the radius in this lesson. Without the lock both lines could have been 1.
:::

## Common mistakes

- Calling 12 the total for the whole city.
- Calling 12 a matching score from a company.
- Dropping the lock because you saw the radius.
- Forgetting the second rider's 0 and giving both a 1.
- Calling an old location fresh supply.
- Calling the lesson 12 measured city traffic. 4 is another input of the same rule.

## Summary

- **Radius.** The radius in this lesson holds 12 drivers, and that is the supply you count. 4 is a smaller input.
- **Lock.** On one car the first rider gets 1, seats become 0, and the second rider gets 0.
- **Apart.** 12 does not say who got the car. 1 and 0 do.
- **No lock.** Both riders can read the old seats and take 1, and one car goes to two people.
- **No formula.** Ranking is not a matching algorithm from a company. The lesson shows supply and a lock.

## Practice

1. Two riders and one car. What does the second rider get, and why?

:::answer
0. `OneCar` takes seats from 1 to 0 when the first rider takes the car. The second fails the check `seats > 0`. That is the lock. Without that subtraction both could take 1. The radius of 12, or of 4, does not change this line.
:::

2. Why is 12 not a matching score?

:::answer
12 is the count of drivers inside the radius of this lesson. It is not the city total, and it is not a rank formula from a company. Who takes the car comes from the lock, as 1 and 0. Set the radius to 4 and the print is 4. The assignment rule does not change while there is one car and two riders.
:::

## Interview Q&A

:::qa
Why does the radius print 12?
---
`NearbyCount` prints the supply in this lesson. 12 drivers are inside the radius you look at. The whole city is not in this count. Make the radius larger and the number can change, so 12 is not a law. If the radius were 4, the print would be 4. An old location can keep a driver who has left inside these 12. Do not call that weakness a matching score.
:::

:::qa
How does one car not go to two riders?
---
`OneCar` starts seats at 1. The first rider takes 1 and seats become 0. The second rider gets 0. The print is 1, then 0. The subtraction is the lock. If the second rider also reads the old value 1, both get the car. A radius of 12 does not stop that bug. The lock is a separate step. Even with 4 drivers, the same 1 and 0 remain.
:::

:::qa
Is this a matching algorithm from a company?
---
No. A real dispatch service can rank drivers with some formula, and that formula is not in this lesson. You are learning two things here: count the supply inside a radius, and lock one car to one rider. 12 is supply. 1 and 0 are the assignment. 4 is only a sample of a changed radius. Do not call them the inside design of a product.
:::

:::qa
What breaks when the location is old?
---
The radius can count a driver who has already left. The supply can show 12 when fewer people are actually nearby. That is a failure of the radius. The lock still protects one car from two riders, because seats go from 1 to 0. An old location does not make a ranking true. There is no ranking formula in the lesson. An input of 4 drivers is another number for this same radius, not for the lock.
:::

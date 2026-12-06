---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Car KA01AB1234 parks in spot A1, a second car gets full, and after leave the next plate can park."
tags: [parking-lot, spot, lld]
---

## Introduction

Version one of a parking lot is one spot and one car. The spot code is A1. The first car KA01AB1234 parks and the line is parked KA01AB1234 at A1. The second car KA02CD5678 gets full A1. In the leave dry run a wrong plate is missing, the right plate is left, and the next plate parks. This is not a live parking yard from Ola. The plates belong to the lesson. A bike, an hourly fee, and many floors are names for version two. Right now there is one floor, one spot, and a plate stored as a string.

Keep the classes small. A spot keeps a code and a car plate. park writes the plate when the spot is empty and says full when it is busy. leave clears the spot when the plate matches, otherwise it says missing. A ticket class is not a separate file in this version, because the spot itself remembers the plate. The edges are a double park and a wrong plate. If you set the spot to null on leave with no check, anyone can remove someone else's car. The match is required.

## 1. Version one

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Version one
subtitle: Like Ola showing one spot and one car
nodes: Spot | Plate | Free
captions: A1 | string | null
pill: ok | focus
step: 1. Spot | The code is A1. | focus: 0
step: 2. Plate | The car is a string. | focus: 1
step: 3. Free | The plate starts as null. | focus: 2
:::

The requirement in one line: a car parks in a free spot, and the same car can leave. That produces a class Spot and the methods park and leave. The car plate is a string. A separate Car class waits until colour or size appears. This is not a design of a fleet object from Ola. Version one has no colour. A plate is enough. Do not add a second requirement until the first trace runs.

### 1.1 Spot and plate

:::steps
title: Spot and plate
subtitle: Like Ola and Spot and plate
nodes: Spot | Plate | Free
captions: A1 | string | null
pill: ok | focus
step: 1. Spot | The code is A1. | focus: 0
step: 2. Plate | The car is a string. | focus: 1
step: 3. Free | The plate starts as null. | focus: 2
:::

Write the state before the dry run starts. Spot A1, car null, which means free. After park KA01AB1234 the car is that string. The edge is keeping a separate boolean free and also a plate, then letting them disagree: free false and plate null. One field is enough. null means free and a string means busy. Two fields become two truths. An app like Ola keeps many spots. The lesson shows the rule with one spot.

The code A1 is a field because the leave message needs the spot's name. The dry run of full A1 says that code. The edge is not printing the code. The caller will not know which spot is full when there are many. Version one has one spot, and you still print the code so the format does not break in version two. String compare is exact. KA01AB1234 and ka01ab1234 differ. Normalising case is version two.

### 1.2 What is not here

:::steps
title: What is not here
subtitle: Like Ola and What is not here
nodes: Fee | Floor | Bike
captions: later | later | later
pill: ok | focus
step: 1. Fee | An hourly fee is version two. | focus: 0
step: 2. Floor | Many floors are version two. | focus: 1
step: 3. Bike | A bike with a different size is version two. | focus: 2
:::

In an interview, say this list and do not make the classes. Fee, floor, bike, payment. The dry run shows parked and full without them. The edge is starting a Fee class and leaving the park trace unfinished. An app like Ola charges a fee. Say version two, and do not guess an amount. The lesson has no rupee amount in parking. The plate and the spot code are the data.

A ticket becomes a class when you must remember something besides the spot, such as an entry time. The dry run has no entry time, so the ticket is the plate inside the spot. The edge is a separate Ticket object with no time, which only copies the plate. There are two copies, one on the spot and one on the ticket, and leave updates one and not the other. Version one keeps one copy. When time arrives, make a ticket and let the spot hold that ticket.

## 2. Park

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Park
subtitle: Like Ola showing KA01AB1234 at A1
nodes: Empty | Write | Busy
captions: null | plate | full
pill: ok | focus
step: 1. Empty | The spot is empty. | focus: 0
step: 2. Write | KA01AB1234 is written. | focus: 1
step: 3. Busy | The second car gets full A1. | focus: 2
:::

The ParkCar program prints parked KA01AB1234 at A1 on the first call and full A1 on the second. There is one spot. The second car KA02CD5678 is not stored. This is not a slot API from Ola. A trace means the state change is visible: null to a plate, then the plate stays.

### 2.1 The first car

:::steps
title: The first car
subtitle: Like Ola and The first car
nodes: Empty | Write | Busy
captions: null | plate | full
pill: ok | focus
step: 1. Empty | The spot is empty. | focus: 0
step: 2. Write | KA01AB1234 is written. | focus: 1
step: 3. Busy | The second car gets full A1. | focus: 2
:::

The first line of the dry run is parked KA01AB1234 at A1. The method saw null, assigned the plate, and returned the string. The second line is full A1. The method saw a non-null plate and did not assign. The edge is overwriting the plate even on full. Then KA02CD5678 would sit on A1 and the first car would vanish without leave. The program does not overwrite. The output full A1 is the proof of that rule. In an interview, say both lines together.

The return string is a snapshot of state. After the dry run you do not read the field directly. You read the line. The edge is a silent boolean: true or false, with no plate. The caller will not know who parked. That is why the line has both the plate and the code. An app like Ola shows a spot number on a screen. The lesson keeps that information in the string. The boolean is only the inner if, not the outer message.

This program parks KA01AB1234 at A1 and tells the second car the spot is full.

```java ParkCar.java run
class ParkSpot {
    final String code;
    String car;

    ParkSpot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full " + code;
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // Park one car in spot A1. A second car on the same spot is refused.
        ParkSpot spot = new ParkSpot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full A1
```

### 2.2 The same plate again

:::steps
title: The same plate again
subtitle: Like Ola and The same plate again
nodes: Busy | Again | Stay
captions: filled | same plate | still full
pill: ok | focus
step: 1. Busy | A1 holds KA01AB1234. | focus: 0
step: 2. Again | The same plate asks to park again. | focus: 1
step: 3. Stay | full A1 returns, not a second entry. | focus: 2
:::

The program's second car is a different plate. On paper, send the same plate again: park(KA01AB1234) when it is already on A1. The result should still be full A1, because the spot is not empty. The dry run does not print that third line. The edge is treating the same plate as an idempotent success and printing parked again. The caller will think two spots were used. Version one says full. An idempotent success can be a different word in version two, such as already.

A null plate is an edge too. park(null) in this code would assign null when the spot is empty, and the spot would look free again. The dry run does not send a null plate. In an interview, say reject a null plate before assign. Version one does not show that guard, so you should say it. An app like Ola will not treat an empty string as a plate. The lesson plates are non-empty. Writing the guard is version two, not something to hide.

## 3. Leave

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Leave
subtitle: Like Ola showing wrong plate missing, right plate left
nodes: Ask | Match | Clear
captions: plate | equals | null
pill: ok | focus
step: 1. Ask | Leave names a plate. | focus: 0
step: 2. Match | A wrong plate is missing. | focus: 1
step: 3. Clear | The right plate sets the spot to null. | focus: 2
:::

LeaveSpot prints four lines. parked MH12XY1001, then missing because MH99ZZ0000 does not match, then left MH12XY1001, then parked MH12XY1002. The spot is B2. This is not an exit gate from Ola. It is a lesson spot. Without the match, leave would clear the spot if we removed the else. The program keeps the else so a wrong plate cannot take the car.

### 3.1 The match

:::steps
title: The match
subtitle: Like Ola and The match
nodes: Ask | Match | Clear
captions: plate | equals | null
pill: ok | focus
step: 1. Ask | Leave names a plate. | focus: 0
step: 2. Match | A wrong plate is missing. | focus: 1
step: 3. Clear | The right plate sets the spot to null. | focus: 2
:::

Read the dry run in order. park MH12XY1001 succeeds. leave MH99ZZ0000 is missing and the spot still holds the first plate. leave MH12XY1001 prints left and the spot becomes null. park MH12XY1002 succeeds only because the spot became free. The edge is parking the next car even after missing. That would be wrong, because the first car is still there. The program does not clear on missing. The four lines prove that order.

Leave on an empty spot should also be missing. The code calls a null plate missing, because car == null. The dry run does not print that call. After the four lines the spot is empty. On paper, one more leave(MH12XY1002) should return missing. The edge is printing left again for a double leave. That is a lie. The car did not exit twice. In an interview, say leave is safe to repeat: the second one is missing, and the spot stays empty.

This program returns missing for a wrong plate, lets the right plate leave, and parks the next car.

```java LeaveSpot.java run
class LeaveBay {
    final String code;
    String car;

    LeaveBay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "busy";
        }
        car = plate;
        return "parked " + plate;
    }

    String leave(String plate) {
        if (car == null || !car.equals(plate)) {
            return "missing";
        }
        car = null;
        return "left " + plate;
    }
}

public class LeaveSpot {
    public static void main(String[] args) {
        // Leave frees the bay so the next car can park. A wrong plate does not.
        LeaveBay bay = new LeaveBay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001
missing
left MH12XY1001
parked MH12XY1002
```

### 3.2 Who can leave

:::steps
title: Who can leave
subtitle: Like Ola and Who can leave
nodes: Owner | Other | Keep
captions: right plate | wrong plate | still parked
pill: ok | focus
step: 1. Owner | The plate that parked is the one that leaves. | focus: 0
step: 2. Other | Another plate is missing. | focus: 1
step: 3. Keep | The spot stays busy. | focus: 2
:::

Authorization in this lesson is a plate match, not a login. The dry run returns missing for MH99ZZ0000. The edge is a leave() with no argument that clears the spot for anyone. Then ownership is gone. An app like Ola would keep a user id. The lesson does not keep a user id. The plate is the identity. When a user id arrives, the match will use both the plate and the user. One string is enough for now. Adding a second string and not checking it is the same bug again.

Case is part of identity too. The dry-run plates are upper case. leave of ka01ab1234 would not match KA01AB1234 if we stored that plate. The program uses upper case on B2. The edge is treating lower case as missing, which can be harsh for a user, and version one is still exact. Say: version one is case sensitive. Version two can trim and upper-case before compare. Do not quietly switch to equalsIgnoreCase without changing the expected lines.

## 4. Many spots

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Many spots
subtitle: Like Ola showing a list later, the rule now
nodes: Scan | Take | None
captions: A1 busy | A2 free | full
pill: ok | focus
step: 1. Scan | If A1 is busy, move on. | focus: 0
step: 2. Take | If A2 is free, take it. | focus: 1
step: 3. None | If none are free, return full. | focus: 2
:::

Many spots are version two, and the rule stays the same: the first free spot, full when none are free, and a match on leave. The dry run already happened on one spot. Picture a list with A1 and A2. If A1 is busy, park on A2. This is not a lot map from Ola. Keep the one-spot trace perfect first, then write the loop.

### 4.1 The first free

:::steps
title: The first free
subtitle: Like Ola and The first free
nodes: Scan | Take | None
captions: A1 busy | A2 free | full
pill: ok | focus
step: 1. Scan | If A1 is busy, move on. | focus: 0
step: 2. Take | If A2 is free, take it. | focus: 1
step: 3. None | If none are free, return full. | focus: 2
:::

A paper dry run of two spots. A1 holds KA01AB1234. A new car KA02CD5678 arrives. The scan sees A1 busy and A2 null, and parks on A2. The line should be parked KA02CD5678 at A2. The program does not run this list. The edge is returning the first busy spot, such as full A1, while A2 is free. The loop must finish. In an interview, say first free, not first spot. An app like Ola might offer the nearest spot. The lesson is first free, not nearest.

Full means the scan finished and no null was found. The dry run of full A1 on one spot is the same idea. The edge is throwing an exception instead of full. The caller wants a line, not a crash. Version one returns a string. Keep a string for many spots too, such as full lot. An exception belongs to a programming bug, such as a null list. A full lot is not that bug.

### 4.2 Interview close

:::steps
title: Interview close
subtitle: Like Ola and Interview close
nodes: Trace | Edge | Later
captions: four lines | wrong plate | version two
pill: ok | focus
step: 1. Trace | Say the park and full lines. | focus: 0
step: 2. Edge | Say the wrong plate is missing. | focus: 1
step: 3. Later | Call fee and floors version two. | focus: 2
:::

Close with this script. parked KA01AB1234 at A1. full A1. missing for the wrong plate. left, then the next car parks. That is the dry run. Name the overwrite edge and the null plate. Do not invent a fee. Do not describe a private yard from Ola. You showed a state machine for one spot: free, busy, free. Three states are enough for version one.

If an interviewer asks for two spots, show first free on paper with A1 busy and A2 free. Write the code when the one-spot output already matches. Do not change the dry-run plates in the middle of the interview. The expected lines are the contract. If you bring a new plate, write new lines. Do not call the old lines roughly the same.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: KA01AB1234 parks at A1, and the next car gets full A1. | No overwrite.
line: A wrong plate gets missing, and the spot stays busy. | Match before clear.
line: After the right plate leaves, the next plate can park. | Null means free.
line: One field is enough. Null means free and a string means busy. | Do not keep two truths.
line: A fee and extra floors are version two. I will not guess an amount. | Name them, do not build them.
line: Many spots use the first free spot, not the first busy one. | Finish the scan.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Version one.** Write the state before the dry run starts. Spot A1, car null, which means free. After park KA01AB1234 the car is that string. The edge is keeping a separate boolean free and also a plate, then letting them disagree: free false and plate null. One field is enough. null means free and a string means busy. Two fields become two truths. An app like Ola keeps many spots. The lesson shows the rule with one spot.
- **2. Park.** The first line of the dry run is parked KA01AB1234 at A1. The method saw null, assigned the plate, and returned the string. The second line is full A1. The method saw a non-null plate and did not assign. The edge is overwriting the plate even on full. Then KA02CD5678 would sit on A1 and the first car would vanish without leave. The program does not overwrite. The output full A1 is the proof of that rule. In an interview, say both lines together.
- **3. Leave.** Read the dry run in order. park MH12XY1001 succeeds. leave MH99ZZ0000 is missing and the spot still holds the first plate. leave MH12XY1001 prints left and the spot becomes null. park MH12XY1002 succeeds only because the spot became free. The edge is parking the next car even after missing. That would be wrong, because the first car is still there. The program does not clear on missing. The four lines prove that order.
- **4. Many spots.** A paper dry run of two spots. A1 holds KA01AB1234. A new car KA02CD5678 arrives. The scan sees A1 busy and A2 null, and parks on A2. The line should be parked KA02CD5678 at A2. The program does not run this list. The edge is returning the first busy spot, such as full A1, while A2 is free. The loop must finish. In an interview, say first free, not first spot. An app like Ola might offer the nearest spot. The lesson is first free, not nearest.

## Practice Questions

1. What do KA01AB1234 and the second car get on A1?

:::answer
**Answer:** The first is parked KA01AB1234 at A1. The second is full A1.

1. Start with an empty spot.
2. Write the first plate.
3. Do not assign the second plate.
4. Write full A1.

**Edges:** An overwrite makes the first car vanish.
:::

2. What happens on leave with the wrong plate?

:::answer
**Answer:** missing returns and the old plate stays on the spot.

1. Park MH12XY1001.
2. Leave with MH99ZZ0000.
3. Write missing.
4. Write left with the right plate.

**Edges:** Parking the next car after missing is wrong until leave succeeds.
:::

3. Why can the next plate park after leave?

:::answer
**Answer:** A correct leave sets the spot to null. Null means free.

1. Look at the state after left MH12XY1001.
2. Call null free.
3. Park MH12XY1002.
4. Do not keep a separate free boolean.

**Edges:** Two fields, free and plate, can disagree.
:::

4. What should a second park of the same plate do?

:::answer
**Answer:** full A1, because the spot is not empty. Do not print parked again.

1. Keep the first park as a success.
2. Send the same plate again.
3. Write full.
4. Keep already as a version-two word.

**Edges:** An idempotent success can make the caller think two spots were used.
:::

5. What is first free on two spots?

:::answer
**Answer:** If A1 is busy, park on A2. Do not return the first busy spot.

1. Keep A1 busy.
2. Keep A2 null.
3. Run the whole scan.
4. Write parked at A2.

**Edges:** Returning full A1 while A2 is free is a bad scan.
:::

6. Why is there no fee in this version?

:::answer
**Answer:** The sentence had no fee. Do not guess an amount.

1. Keep the plate and the code as the data.
2. Write fee as a version-two name.
3. Do not add a rupee amount.
4. Match the trace first.

**Edges:** Starting a Fee class leaves the park trace unfinished.
:::

## Assignment

Write spot A1. Park KA01AB1234 and print the parked line. On the second car print full A1 and do not overwrite. Then on B2 park MH12XY1001, return missing for the wrong plate, left for the right plate, and park the next plate. Do not create a Fee class. Do not read from the keyboard. Keep the public class name the same as the file name. This is not an Ola yard.

## Q&A

:::qa
What is the park trace?
---
Spot A1 starts empty. KA01AB1234 parks: parked KA01AB1234 at A1. KA02CD5678 arrives: full A1. The plate is not overwritten.

The same plate again should also be full. This is not a live slot from Ola. The plates belong to the lesson.
:::

:::qa
What does leave do with the wrong plate?
---
It returns missing and the old plate stays on the spot. MH99ZZ0000 does not remove MH12XY1001. After the right plate, left, the spot is null and the next plate can park.

Setting null without a match removes someone else's car. The match is the authorization in this lesson.
:::

:::qa
Why not keep free as a separate boolean?
---
Because a null plate already means free. Two fields can disagree: free false and plate null. One field keeps one truth.

The message needs both the plate and the code. A bare true or false does not tell the caller who parked.
:::

:::qa
Why is there no ticket class yet?
---
Because there is no entry time. The spot itself remembers the plate. A separate ticket is only a copy, and leave can update one copy and leave the other behind.

When time arrives, make a ticket and let the spot hold that ticket. Then there is one source.
:::

:::qa
What is the rule for many spots?
---
Take the first free spot. If A1 is busy and A2 is free, park on A2. If none are free, return full lot, not an exception.

An app like Ola might offer the nearest spot. The lesson is first free. Match the one-spot trace first.
:::

:::qa
What do you leave for version two?
---
Fee, floors, bike size, user id, and case normalisation. Do not guess an amount. The proof of version one is the four leave lines and the two park lines.

A null-plate guard is version two as well, and you should still say it in the interview. Do not hide it.
:::


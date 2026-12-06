---
title: "One lift, one shaft"
slug: elevator
section: lld
description: "The lift moves from floor 0 to 3, floor 9 is rejected, and up, down, and stay are separate lines."
tags: [elevator, floor, lld]
---

## Introduction

Version one of a lift is one shaft whose floors run from 0 to 5. The start floor is 0. press(3) returns the line from 0 to 3 and the floor becomes 3. press(9) returns reject 9 and the floor does not change. The second program shows direction: up 0 4, down 4 1, stay 1 1. This is not a live controller from a lift in a Google office. The numbers belong to the lesson. Two lifts, a weight sensor, and a door timer are version two. Right now there is one car and one integer floor.

Class ShaftLift keeps a floor and press checks the target. Inside 0 to 5 it prints from and to. Outside that range it rejects, and the field stays the same. CallLift uses the same range and adds up, down, or stay. One edge is pressing the current floor again, which is stay, not a move. A second edge is a number outside the range that must not touch the floor. If the floor became 9 even on reject, the shaft broke.

## 1. The range

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: The range
subtitle: Like Google showing floors 0 through 5
nodes: Low | High | Out
captions: 0 | 5 | 9
pill: ok | focus
step: 1. Low | 0 is allowed. | focus: 0
step: 2. High | 5 is allowed. | focus: 1
step: 3. Out | 9 is not allowed. | focus: 2
:::

The requirement: a person presses a floor and the lift moves if that floor exists. The class is lift and the method is press. The floors are 0, 1, 2, 3, 4, and 5. This is not a floor count from a Google building. 0 is the ground in this lesson. A negative floor is a reject, and 6 is a reject too. Write the range in the requirement. Do not leave a magic number in the code without saying it.

### 1.1 0 through 5

:::steps
title: 0 through 5
subtitle: Like Google and 0 through 5
nodes: Low | High | Out
captions: 0 | 5 | 9
pill: ok | focus
step: 1. Low | 0 is allowed. | focus: 0
step: 2. High | 5 is allowed. | focus: 1
step: 3. Out | 9 is not allowed. | focus: 2
:::

Dry run the boundaries. press(0) when the floor is already 0 is a move that looks like stay, from 0 to 0. press(5) would be from 0 to 5 if you start at 0. press(9) is reject. The program's first call is 3. 0 and 5 live on paper. The edge is an off-by-one. If the check says target >= 5 instead of target > 5, floor 5 is rejected, and 5 is the top of the shaft. The top should be allowed. Do not guess the real top of a campus building like one at Google. The lesson top is 5.

The negative dry run should be press(-1) returning reject -1, with the floor staying at 0. The program does not make that call. The edge is treating a negative as a basement. Version one has no basement. In an interview, say the range is closed at both ends, 0 and 5 included, and anything else is reject. An open range would be different. This one is closed.

### 1.2 One car

:::steps
title: One car
subtitle: Like Google and One car
nodes: Car | Floor | Button
captions: one | integer | press
pill: ok | focus
step: 1. Car | There is one lift. | focus: 0
step: 2. Floor | The state is one integer. | focus: 1
step: 3. Button | press changes that integer. | focus: 2
:::

Two lifts are version two. The dry run is one floor field. The edge is building a List of cars now and forgetting the first car. An office like one at Google can have many lifts. The lesson keeps direction clear with one car. When there are two cars, each car will have its own floor. One shared floor would stand both cars in the same place, which is a lie.

Door and weight are not in this trace. The dry run moves whenever the floor is allowed, with no talk of a door. The edge is adding a door-closed flag and not updating it. Then there are two truths. Version one does not know a door. Say door is version two. Get from and to right first.

## 2. Press

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Press
subtitle: Like Google showing 0 to 3, and 9 rejected
nodes: Start | Move | Reject
captions: floor 0 | to 3 | 9 stays out
pill: ok | focus
step: 1. Start | The floor is 0. | focus: 0
step: 2. Move | 3 is allowed and the floor becomes 3. | focus: 1
step: 3. Reject | 9 is outside and the floor stays 3. | focus: 2
:::

PressFloor prints two lines: from 0 to 3, then reject 9. The first call sets the floor to 3. The second call does not set the floor to 9. This is not an elevator log from Google. The point of the trace is that reject does not touch state. If the floor were 9 after the second line, the check was too late.

### 2.1 3 then 9

:::steps
title: 3 then 9
subtitle: Like Google and 3 then 9
nodes: Start | Move | Reject
captions: floor 0 | to 3 | 9 stays out
pill: ok | focus
step: 1. Start | The floor is 0. | focus: 0
step: 2. Move | 3 is allowed and the floor becomes 3. | focus: 1
step: 3. Reject | 9 is outside and the floor stays 3. | focus: 2
:::

Read the dry run. from 0 to 3 means the old floor 0 was saved, then the field became 3, then the string was built. reject 9 means the check failed and the field was not assigned. The edge is assign first and check second. Then the floor becomes 9 despite the reject, and the next press starts from 9, which is outside the shaft. The program checks first. In an interview, say the order: validate, then assign. A button in a building like one at Google also ignores an invalid floor. Here that idea is one if.

Both from and to are required. If the dry run were only to 3, you could forget the start. The edge is printing only the target in the message. The caller would not know where the lift was. That is why both numbers are there. 0 is the lesson start, not a survey of a ground floor. The next call runs from this updated floor. The program's second call is a reject, so the floor stays at 3. On paper, press(5) after that would be from 3 to 5.

This program moves to floor 3 and rejects floor 9.

```java PressFloor.java run
class ShaftLift {
    int floor;

    String press(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        int from = floor;
        floor = target;
        return "from " + from + " to " + floor;
    }
}

public class PressFloor {
    public static void main(String[] args) {
        // Press floor 3 from the ground. Floor 9 is outside this shaft.
        ShaftLift lift = new ShaftLift();
        System.out.println(lift.press(3));
        System.out.println(lift.press(9));
    }
}
```

**Expected output**

```output
from 0 to 3
reject 9
```

### 2.2 The order of the check

:::steps
title: The order of the check
subtitle: Like Google and The order of the check
nodes: Read | Test | Write
captions: old floor | range | new floor
pill: ok | focus
step: 1. Read | Save the old floor. | focus: 0
step: 2. Test | Test whether the target is in range. | focus: 1
step: 3. Write | Write the field only on a pass. | focus: 2
:::

Order dry run: read 0, test 3, write 3, print. Then read 3, test 9, print reject, no write. The edge is hiding a write inside the test, a method that always changes the field and sometimes returns the string reject. The output says reject and the state is wrong. Assert the test apart from the state. The way to print the floor field is the next press. After reject, press(1) should be from 3 to 1, not from 9 to 1.

The return string is the proof of state in this program. The dry run is two println calls. The edge is returning a boolean and reading the floor from the side. The caller needs from and to. The boolean is only inside the if. An app like Google would show a floor number on a screen. The lesson keeps that number in the string. A separate getter can be version two. The message is enough for now.

## 3. Direction

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Direction
subtitle: Like Google showing up, down, and stay
nodes: Up | Down | Stay
captions: 0 to 4 | 4 to 1 | 1 to 1
pill: ok | focus
step: 1. Up | 4 is greater than 0, so up. | focus: 0
step: 2. Down | 1 is less than 4, so down. | focus: 1
step: 3. Stay | 1 equals 1, so stay. | focus: 2
:::

LiftCall prints three lines: up 0 4, down 4 1, stay 1 1. Direction comes from comparing target and current, not from a separate enum file. This is not a dispatch algorithm from Google. Stay is when the target equals the current floor. Reject is outside the range. Stay is the same floor inside the range. Do not give both the same word.

### 3.1 Three words

:::steps
title: Three words
subtitle: Like Google and Three words
nodes: Up | Down | Stay
captions: 0 to 4 | 4 to 1 | 1 to 1
pill: ok | focus
step: 1. Up | 4 is greater than 0, so up. | focus: 0
step: 2. Down | 1 is less than 4, so down. | focus: 1
step: 3. Stay | 1 equals 1, so stay. | focus: 2
:::

Dry run step by step. Start at 0. call(4): 4 > 0, direction up, floor 4, line up 0 4. call(1): 1 < 4, direction down, floor 1, line down 4 1. call(1): 1 == 1, direction stay, floor 1, line stay 1 1. The edge is calling stay a move. The floor did not change, and running an animation anyway is a lie. The program prints stay so the same button is visible. In a building like one at Google the same-floor button might light up. The lesson has no light. The word is stay.

Reject is not the third line of this program. call(9) should be reject 9 and not up or down, because no move happened. The dry run skips 9 so the three directions stay clear. The edge is calling reject down because 9 is larger. 9 is not in range, so return before the compare. In an interview, say the order: range first, then compare. The reverse order would show an invalid floor as up.

This program prints the three directions up, down, and stay.

```java LiftCall.java run
class CallLift {
    int floor;

    String call(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        String dir = target > floor ? "up" : target < floor ? "down" : "stay";
        int from = floor;
        floor = target;
        return dir + " " + from + " " + floor;
    }
}

public class LiftCall {
    public static void main(String[] args) {
        // Up to 4, then down to 1. The same floor is a stay.
        CallLift lift = new CallLift();
        System.out.println(lift.call(4));
        System.out.println(lift.call(1));
        System.out.println(lift.call(1));
    }
}
```

**Expected output**

```output
up 0 4
down 4 1
stay 1 1
```

### 3.2 The compare

:::steps
title: The compare
subtitle: Like Google and The compare
nodes: Greater | Less | Equal
captions: up | down | stay
pill: ok | focus
step: 1. Greater | If the target is greater, up. | focus: 0
step: 2. Less | If the target is smaller, down. | focus: 1
step: 3. Equal | If they are equal, stay. | focus: 2
:::

Three branches are exhaustive for integers. The dry run touches all three: greater, less, and equal. The edge is a missing branch. If you fold equal into up, using target >= floor instead of target > floor, the stay line becomes up 1 1. Calling the same floor a move is wrong. Keep all three lines in the test. If one line is missing, that branch's bug hides. An app like Google might keep analytics apart. The lesson keeps three println calls.

Direction is a string, not an enum, so the output is direct. The dry run is up, down, stay. The edge is a typo such as ups. The caller's switch will break. Keep constants in one place if an enum arrives in version two. For now the three literals match the test. If you rename them, the expected result changes. Do not quietly write UP.

## 4. Two lifts later

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Two lifts later
subtitle: Like Google showing nearest as version two
nodes: One | Pick | Later
captions: this car | no choice | version two
pill: ok | focus
step: 1. One | There is one car, so there is no choice. | focus: 0
step: 2. Pick | The button lands on this car. | focus: 1
step: 3. Later | Name nearest, do not code it. | focus: 2
:::

When there are two lifts, the question is which car takes the button. Version one does not ask, because there is one car. The dry run changes that car's floor. The nearest car is version two. A building like one at Google may do that. The lesson does not guess a distance. First, from, to, and reject are correct for one car.

### 4.1 Not nearest

:::steps
title: Not nearest
subtitle: Like Google and Not nearest
nodes: One | Pick | Later
captions: this car | no choice | version two
pill: ok | focus
step: 1. One | There is one car, so there is no choice. | focus: 0
step: 2. Pick | The button lands on this car. | focus: 1
step: 3. Later | Name nearest, do not code it. | focus: 2
:::

On paper, picture two cars at floors 0 and 4, and a button for 3. The nearest is 4 because the absolute difference 4-3 is 1 and 0-3 is 3. The dry run does not make that choice. The edge is writing nearest now and deleting the single-car from 0 to 3. An interviewer will ask for the single trace first. Say you can name nearest later. The distance formula is version two. Absolute value is not in the test yet.

A same-direction rule is version two as well. The dry run shows up and then down, with no queue. The edge is building a request list before one press is proved. One integer floor is enough. A queue belongs when several buttons wait on one car. A queue from a building like one at Google is not here. Say the queue is a list of integers inside the range, and reject still happens before enqueue.

### 4.2 Close

:::steps
title: Close
subtitle: Like Google and Close
nodes: Move | Reject | Stay
captions: 0 to 3 | 9 | same floor
pill: ok | focus
step: 1. Move | Say from 0 to 3. | focus: 0
step: 2. Reject | Say reject 9, and the floor did not change. | focus: 1
step: 3. Stay | stay 1 1 is a different word. | focus: 2
:::

Close with this script. from 0 to 3. reject 9. up 0 4. down 4 1. stay 1 1. Those five lines are the dry run, in two programs. The edges are check after assign, and folding equal into up. Call door and nearest version two. Do not describe a controller from Google. You showed the state of one integer.

The next chapter is a bill split, not a lift. Do not turn floor 3 into a rupee. The dry-run numbers are a range, not paise. Each problem keeps its own unit. Do not call the expected lines roughly the same. 9 is reject and 5 is allowed. Keep that difference.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Press 3 moves the lift from 0 to 3. Press 9 is rejected. | Validate, then assign.
line: After reject the floor stays 3. It does not become 9. | The check is not too late.
line: Up, down, and stay are three compares: greater, less, and equal. | Do not fold equal into up.
line: Stay is inside the shaft. Reject is outside it. | Same floor is not an error.
line: Floors 0 and 5 are both allowed. 6 is not. | The range is closed.
line: Nearest and a second lift are version two. One car comes first. | Do not skip the single trace.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The range.** Dry run the boundaries. press(0) when the floor is already 0 is a move that looks like stay, from 0 to 0. press(5) would be from 0 to 5 if you start at 0. press(9) is reject. The program's first call is 3. 0 and 5 live on paper. The edge is an off-by-one. If the check says target >= 5 instead of target > 5, floor 5 is rejected, and 5 is the top of the shaft. The top should be allowed. Do not guess the real top of a campus building like one at Google. The lesson top is 5.
- **2. Press.** Read the dry run. from 0 to 3 means the old floor 0 was saved, then the field became 3, then the string was built. reject 9 means the check failed and the field was not assigned. The edge is assign first and check second. Then the floor becomes 9 despite the reject, and the next press starts from 9, which is outside the shaft. The program checks first. In an interview, say the order: validate, then assign. A button in a building like one at Google also ignores an invalid floor. Here that idea is one if.
- **3. Direction.** Dry run step by step. Start at 0. call(4): 4 > 0, direction up, floor 4, line up 0 4. call(1): 1 < 4, direction down, floor 1, line down 4 1. call(1): 1 == 1, direction stay, floor 1, line stay 1 1. The edge is calling stay a move. The floor did not change, and running an animation anyway is a lie. The program prints stay so the same button is visible. In a building like one at Google the same-floor button might light up. The lesson has no light. The word is stay.
- **4. Two lifts later.** On paper, picture two cars at floors 0 and 4, and a button for 3. The nearest is 4 because the absolute difference 4-3 is 1 and 0-3 is 3. The dry run does not make that choice. The edge is writing nearest now and deleting the single-car from 0 to 3. An interviewer will ask for the single trace first. Say you can name nearest later. The distance formula is version two. Absolute value is not in the test yet.

## Practice Questions

1. What do press(3) and press(9) return?

:::answer
**Answer:** from 0 to 3, then reject 9. The floor does not become 9.

1. Start at 0.
2. 3 is allowed, so assign it.
3. Do not assign on 9.
4. Write reject 9.

**Edges:** If assign comes first, the floor becomes 9.
:::

2. Which compare builds up, down, and stay?

:::answer
**Answer:** A greater target is up, a smaller target is down, and equal is stay.

1. 0 to 4 is up.
2. 4 to 1 is down.
3. 1 to 1 is stay.
4. Do not fold equal into up.

**Edges:** Using >= for up will break the stay line.
:::

3. Is floor 5 allowed?

:::answer
**Answer:** Yes. The range is closed, and both 0 and 5 are inside.

1. Write 0 as allowed.
2. Write 5 as allowed.
3. Write 6 as reject.
4. Remove a check that uses >= 5 as the reject.

**Edges:** An off-by-one throws the top floor out.
:::

4. What is the difference between stay and reject?

:::answer
**Answer:** Stay is the same floor inside the range. Reject is outside the range.

1. Press 1 again, stay.
2. Press 9, reject.
3. Do not attach a direction to reject.
4. Keep the range check first.

**Edges:** Calling 9 down is a compare that should not run.
:::

5. Why are there not two lifts yet?

:::answer
**Answer:** The one-car trace comes first. Nearest is version two.

1. Keep one floor field.
2. Match from 0 to 3.
3. Only name nearest.
4. Do not keep one shared floor for two cars.

**Edges:** Writing nearest and deleting the single trace is weak in an interview.
:::

6. What should the floor be after reject?

:::answer
**Answer:** 3, because 9 was not assigned. The next move starts from 3.

1. After press 3 the floor is 3.
2. press 9 is reject.
3. Do not write the field.
4. On paper, think from 3 to 1.

**Edges:** A late check turns the floor into 9.
:::

## Assignment

Write one lift that starts at 0. Print from 0 to 3 for press(3) and reject 9 for press(9). Do not set the floor to 9. In a second class print up 0 4, down 4 1, and stay 1 1. Do not write door or nearest code. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a Google controller.

## Q&A

:::qa
What is the press trace?
---
The floor starts at 0. press(3) returns from 0 to 3 and the floor becomes 3. press(9) returns reject 9 and the floor stays 3.

The check comes before the assign. A late check turns the floor into 9. This is not a log from Google.
:::

:::qa
What are the three direction lines?
---
up 0 4, down 4 1, and stay 1 1. Greater is up, less is down, and equal is stay.

Do not fold equal into up. Stay is not a move. Do not give reject a direction. The range check comes first.
:::

:::qa
Why is the range closed?
---
Both 0 and 5 are floors. Rejecting them is an off-by-one. 6 and -1 are rejects. There is no basement in version one.

The top 5 belongs to the lesson, not to a survey of a building. Do not guess a floor count from Google.
:::

:::qa
Why are stay and reject different?
---
Stay means the target equals the current floor and is inside the range. The floor does not change, and the call is still valid. Reject means the target is outside the shaft and there is no assign.

Calling 9 down runs the compare before the range. Range first, then compare.
:::

:::qa
Why not code two lifts yet?
---
Because from and to for one car are the proof right now. Nearest distance is version two. A shared floor would stand two cars in one place.

A queue comes later, when several buttons wait. Reject stays before enqueue.
:::

:::qa
Why does the message have both from and to?
---
A target alone lets the caller forget where the lift was. from 0 to 3 shows both the start and the end.

A boolean return does not say that. The string is the proof in this program. A getter can be version two.
:::


---
title: "The Test Pyramid"
slug: test-pyramid
section: testing-cicd
description: "The pyramid says most checks are small and fast, fewer go through the API, and the fewest drive the UI. 70, 20, 10 is a lesson shape, not a law."
tags: ["pyramid", "unit", "ui"]
code: java
template: concept
---

## Why it matters

If most checks drive the UI, a small change makes the whole screen run again, and the suite gets slow. A small check asks one method directly, and a UI check asks the whole screen. An interviewer asks which of unit, API, and UI should be the largest share, and why 70 is not a law. Where you'll see this in a real job: a review looks at the mix of the suite, many small checks, fewer API checks, and a few UI checks. The 70, 20, 10 on this page is a lesson shape, not a measured mix from a company.

## Definition

The test pyramid says most checks are small and fast, fewer checks go through the API, and the fewest checks drive the UI. The English name is test pyramid. The picture 70, 20, 10 is a lesson shape, not a law.

Tiny example: the program prints `unit 70`, `api 20`, `ui 10`, and the word `lesson`. When UI is 70 and unit is 10, the word is `warn`. 70, 20, and 10 are lesson numbers, not a measurement.

## How it works

### Why unit checks are small and fast

A unit check calls one method directly. No screen opens, and no server wakes up. That is why it is fast and can run many times a day. The pyramid keeps this share the largest because these checks catch a bug next to the method where it was made. In this lesson unit is 70. 70 is not a percent from a study. It is a number in a picture, and the word lesson sits with it. You do not say 70 is our team's rule. You say lesson shape. When a team gives its own mix, the number can change. The idea of the shape stays: small checks are the most.

### The API sits in the middle

An API check sends a request and reads the response. That is a longer path than a unit check, because two parts meet. It is a shorter path than the UI, because the screen's buttons do not run. That is why the pyramid gives the middle share to the API. In this lesson that share is 20. 20 is a lesson number too. In this picture, API checks are fewer than unit checks and more than UI checks. You cannot replace every API check with a unit check, because a bug in the meeting of two parts does not show in one method. You also do not turn every API check into a UI check, because the screen is slow. The middle share is that balance.

### Why the UI is the smallest

A UI check drives the screen. That is the most expensive time, because a window, a click, and a wait all show up. No browser opens on this page. You only read the idea of the count. In the lesson the UI is 10. If the UI is 70 and the unit share is 10, the picture is upside down. The program says `warn`. Warn is not a fine for breaking a law. Warn says the shape is the reverse of the lesson: the slow checks are many, and the fast checks are few. You still do not call 70, 20, 10 a company target. It is a lesson picture. A team can choose 60, 30, 10. The idea stays that the UI is the smallest share.

### 70 is not a quota

If someone treats 70 as a quota and deletes API checks so the unit share grows, the shape looks won and the suite gets weaker. A bug where two parts meet does not show in a unit check. That is why the API share sits in the middle. The picture is not a quota you complete by chasing a number. 60, 30, 10 is still a fair picture when the UI is the smallest share and unit is the largest. Warn is for the case when the UI is 70 and unit is 10. That means the slow share got large. You do not match 70 to a company's dashboard. You say the shape, not a measured percent. No suite on this page runs enough checks to measure 70. The program prints the numbers and adds the word lesson.

| | Unit | API | UI |
| --- | --- | --- | --- |
| What it is | A direct method check | Request and response | A check that drives the screen |
| Syntax | `unit 70` | `api 20` | `ui 10` |
| When to use | Daily, many times | Two parts meet | You need the whole path |
| Speed or memory | Small and fast | The middle path | The slowest |
| Common pitfall | Calling 70 a law | Turning every meeting into UI | Missing warn when UI is 70 |

Pick unit as the largest share, because it is fast and it catches a bug next to the method. 70 is a lesson shape, not a law.

70, 20, and 10 are lesson numbers. They are not a measured mix from a company.

## Example

The first program prints the lesson shape. What will the last line be?

```java PyramidLesson.java run
public class PyramidLesson {
    public static void main(String[] args) {
        // lesson shape: many unit checks, fewer API, fewest UI
        System.out.println("unit 70");
        System.out.println("api 20");
        System.out.println("ui 10");
        System.out.println("lesson");
    }
}
```

**Expected output**

```output
unit 70
api 20
ui 10
lesson
```

Unit 70 is the largest. API 20 is in the middle. UI 10 is the smallest. The word `lesson` says this is a picture, not a law. 70, 20, and 10 are lesson numbers, not a company's mix.

The second program looks at UI 70 and unit 10. What will the word be?

```java PyramidWarn.java run
public class PyramidWarn {
    public static void main(String[] args) {
        // a UI-heavy count warns in this lesson
        int ui = 70;
        int unit = 10;
        if (ui == 70 && unit == 10) {
            System.out.println("warn");
        } else {
            System.out.println("lesson");
        }
    }
}
```

**Expected output**

```output
warn
```

UI is 70 and unit is 10, so the line is `warn`. The picture is upside down: the slow share is large, and the fast share is small. This is not a fine for breaking a law. It is the lesson's signal. No browser opened.

Try it yourself. Why does the second program not say `warn` for unit 70, API 20, and UI 10?

:::answer
The second program says warn when ui is 70 and unit is 10. In the lesson shape ui is 10 and unit is 70, so that condition is not true. The first program prints the word lesson. 70, 20, and 10 are lesson numbers, not a law.
:::

## Common mistakes

- Calling 70, 20, 10 a law or a company's target.
- Making UI checks the largest share. The program says `warn` on that pair.
- Turning every API check into a UI check. The screen is slow.
- Leaving unit at zero and trusting only the screen.
- Dropping the word lesson. The number alone looks like a measurement.

## Summary

- **Pyramid.** Most checks are small and fast, fewer go through the API, and the fewest drive the UI.
- **Lesson shape.** Unit 70, API 20, UI 10, and the word lesson. This is not a law.
- **Unit.** A direct method, no screen. That is why it is the largest share in this picture.
- **API.** The middle path. Two parts meet, and the screen does not run.
- **Warn.** When UI is 70 and unit is 10, the program says `warn`. The picture is upside down.

The next chapter is Quality Gates. There the merge stops when a chosen check did not pass, and not-run will not be called a pass.

## Practice

1. Why are 70, 20, and 10 not a law?

:::answer
This is a lesson shape. The idea is that unit is the largest, API is in the middle, and UI is the smallest. The number 70 was not measured from a company on this page. A team can choose another mix. The word lesson is the reminder. UI 70 and unit 10 is a warn, because the picture is upside down.
:::

2. Why is a UI check treated as slower than a unit check?

:::answer
A UI check drives the screen, so the time of a window and a click shows up. A unit check asks a method directly and does not open a screen. No browser opens on this page. You only read the idea of the count. In the lesson the UI is 10 and unit is 70.
:::

## Interview Q&A

:::qa
What does the test pyramid say?
---
Most checks are small and fast, fewer checks go through the API, and the fewest checks drive the UI. In this lesson the picture is unit 70, api 20, ui 10, with the word lesson. This is not a law and it is not a measured mix from a company. When UI is 70 and unit is 10, the program says warn.
:::

:::qa
Why is the unit share the largest?
---
A unit check calls one method directly. No screen opens and no server wakes up, so it is fast and can run many times a day. A bug is caught next to that method. API and UI are longer paths. The picture gives them a smaller share. 70 is a lesson number, not a team's measured percent.
:::

:::qa
Why does the API sit in the middle?
---
An API check looks at a request and a response. It is longer than a unit check, because two parts meet. It is shorter than the UI, because the screen's buttons do not run. That is why the lesson has api 20, between unit 70 and ui 10. Do not turn every meeting into UI. Do not hide every meeting inside only a unit check either.
:::

:::qa
Does warn mean a law was broken?
---
No. Warn means the picture is upside down: ui 70 and unit 10. The slow share got large, and the fast share got small. That is the lesson's signal, not a fine from a company. 70, 20, 10 is not itself a law. The word lesson is the reminder. No browser opens on this page.
:::

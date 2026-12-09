---
title: Observability
slug: observability
section: system-design
description: One tenth of one percent of one million requests is a budget of 1000 failures, so 999000 calls must succeed.
tags: [logs, metrics, slo]
template: concept
code: java
---

## Why it matters

Without a signal you restart boxes in the dark, and you cannot tell which call died. An interviewer wants you to separate a log, a metric, a trace, and an SLO, and to say which page wakes a human. Where you will see this in a real job: one error line does not ring the phone. A burning budget does. The lesson assumption is 0.1 percent of one million requests, which is a budget of 1000 failures. 999000 calls must succeed. This is not an error rate a company measured.

## Definition

Observability means you can say what the system is doing from the signals it emits. A log is an event. A metric is a number. A trace is the hops of one request. An SLO is a budget you promise. An SLI is the number you actually measure. An alert is the page that wakes a human.

Think of a ship. The log is a line in the book. The metric is the speedometer. The trace is the map of the route. The SLO is the fuel you are allowed to burn.

A tiny example: divide 1000000 by 1000 and the budget is 1000. The good calls are 999000.

## How it works

### The log

A log is an event: this request did this, at this time, with this id. The detail of one failure lives here. You join the lines for that call with the request id. A million lines are not a page. No human stands up to read them all. If the phone rings on every error, the log becomes noise and the real budget gets missed. Keep the log. Do not make the log the alert.

This chapter is not a list of vendor products. The name of a tool does not change the signal. An event stays an event. The question you ask is which call this line belongs to.

### The metric and the budget

A metric is a number that moves with time. `ErrorBudget` sets requests to 1000000 and divides by 1000. 1000000 / 1000 = 1000. The comment says this is 0.1 percent of one million. The program prints 1000. That 1000 is the budget of failures in this lesson. Each failure spends one unit of the budget. Past 1000 you have broken the promise.

`GoodCalls` subtracts 1000 from 1000000 and prints 999000. That means 999000 calls must succeed if the whole budget is 1000 failures. This is a floor on success, not a line from a poster. Add 1000 failures and 999000 successes and you are back at 1000000. The arithmetic is straight because the lesson wrote the percent as a division by 1000. 0.1 percent is 1/1000.

The SLO is the promise: in this lesson, 99.9 percent success, and the other side of that is a 0.1 percent failure budget. The SLI is the ratio you actually count. The budget is the share you may still spend. When the budget is burning, or when it is gone, that is when the page fires. Not on one error line. Not on a wall of fifty charts, unless one of those charts is the budget.

### The trace

A trace is the hops of one request. A gateway, then search, then a store. Each hop is a span. The metric says "slow." The trace says which hop. A trace is not a log, because it is not a diary of one event. A trace is not a budget either, because a list of hops is not a promise. You open a trace after the number has already said something is wrong. Keeping a trace of every request can be expensive.

### Which page

The page that wakes a human is the one tied to budget burn. For example: failures this hour ate a large share of the budget. Then you stand up, open the log, and then the trace. Reverse that and you read lines all night, and in the morning you learn the budget was already gone yesterday. Pages should be few. Not a page on every metric. Only the signal that breaks the promise, or is about to.

Do not stick 1000 and 999000 on a graph and call them a company SLO. They are the inputs in this file. If requests were 100000, the budget would be 100, because the division is still by 1000. The percent stays, and the count changes.


| | log | metric | trace | SLO |
| --- | --- | --- | --- | --- |
| What it is | One event | One number | The hops of a request | A budget of failures |
| When | The detail of one call | A rate, and the burn | Which hop is slow | What you promised |
| In this lesson | An event, not a count | 1000 failures | Hops, not a product list | 0.1 percent, 999000 pass |
| Page | A human does not stand up for every line | A human stands up on budget burn | A trace is a clue, not the page | When the budget is gone, page |
| Mistake | Making the log the alert | Calling a number a trace | Keeping a trace of every request | Calling the SLO the name of a tool |

Which signal should you pick? You want all four, and the jobs differ. The log is detail. The metric is a count. The trace is hops. The SLO is the budget. The page sits only on the budget. A vendor catalogue is not the answer to this question.


## Example

First the budget. Then the calls that must succeed. The guess is 1000, then 999000.

```java ErrorBudget.java run
public class ErrorBudget {
    public static void main(String[] args) {
        // 0.1 percent of one million requests
        int requests = 1000000;
        int budget = requests / 1000;
        System.out.println(budget);
    }
}
```

**Expected output**

```output
1000
```

```java GoodCalls.java run
public class GoodCalls {
    public static void main(String[] args) {
        // the calls that must succeed if the budget is 1000
        int good = 1000000 - 1000;
        System.out.println(good);
    }
}
```

**Expected output**

```output
999000
```

`ErrorBudget` divides 1000000 by 1000. Integer division gives 1000. That is 0.1 percent, because 1/1000 is that percent. The program prints 1000. `GoodCalls` subtracts that same 1000 from 1000000 and leaves 999000. Together they are the whole count: 999000 + 1000 = 1000000. If you remember only 1000, you lose the floor on success. If you remember only 999000, you forget that the budget is a count of failures.

This print is not the page. It is the size of the budget. The page exists when real failures come near this 1000. The lesson did not measure failures. It printed the count you are allowed.


## Common mistakes

- Sending a page on every log line, so a human loses the budget in the noise.
- Calling 1000 and 999000 a measured error rate from a company.
- Folding log, metric, trace, and SLO into one word, "monitoring."
- Treating a list of vendor products as observability itself.
- Calling a trace a budget, or calling the budget a list of hops.
- Giving the SLI and the SLO one name. One is a measure, and the other is a promise.

## Summary

- **Log.** It is one event. The detail is here. A human does not stand up for every line.
- **Metric.** It is one number. In this lesson the budget is 1000 failures.
- **Trace.** It is the hops of one request. After a slow number, it says which hop.
- **SLO.** It is the promise and the budget. 999000 calls must succeed on this assumption.
- **Page.** A human stands up when the budget burns. Not because of a tool catalogue.

## Practice

1. What does `ErrorBudget` print, and what is that number?

:::answer
1000. One million requests divided by 1000, which is 0.1 percent. That is the budget of failures. It is not a rate a company measured. Change the requests and the budget changes. The division by 1000 can stay.
:::

2. If the budget is 1000, how many calls must succeed?

:::answer
999000. `GoodCalls` subtracts 1000 from 1000000. The two parts add back to one million. That is the floor on success. The page is when failures eat this 1000, not on every single error line.
:::

## Interview Q&A

:::qa
Why are a log, a metric, a trace, and an SLO different?
---
A log is an event, the detail of one call. A metric is a number, such as a count of failures. A trace is the hops of that request, so you can see which hop made the number slow. An SLO is a budget: in this lesson, 0.1 percent of one million, which is 1000 failures, and 999000 calls pass. Calling all four "monitoring" is not an answer. Each one asks a different question, and the name of a tool does not change those questions.
:::

:::qa
Which page wakes a human?
---
The page tied to error-budget burn. When failures come near the 1000 in this lesson, you stand up. The phone does not ring on every log line, because many errors can show up in a million lines and the budget can still have room. After you stand up, open the log, and then the trace. The reverse order reads all night and tells you in the morning that the promise already broke yesterday.
:::

:::qa
Where do 1000 and 999000 come from?
---
`ErrorBudget` divides 1000000 by 1000 and prints 1000. That is 0.1 percent, because 1/1000 is that share. `GoodCalls` subtracts 1000 from 1000000 and prints 999000. The sum is still 1000000. These are lesson inputs. If the million were one hundred thousand, the budget would be 100. The percent stays, and the count changes. Do not call them a screenshot from a dashboard.
:::

:::qa
Why is a vendor list not the answer?
---
Observability is the name of the signals, not a product catalogue. A log stays an event no matter which collector you send it to. A metric stays a number. A trace stays hops. An SLO stays a budget. Listing products in an interview does not say when the page fires. The page fires on the budget. Separate the four signals first, and then say which signal makes a human stand up.
:::

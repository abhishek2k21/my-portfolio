---
title: Observability
slug: observability
section: system-design
description: A budget of 0.1 percent of one million calls is 1000 failures, and 999000 calls must pass.
tags: [logs, metrics, slo]
template: concept
code: java
---

## Why it matters

Without a signal you restart in the dark, and you cannot tell which call died. You cannot say what the system did without a log, a metric, and a trace. Where you'll see this in a real job, one error line does not ring the phone. A burning budget does. An interviewer wants the four signals named apart. In this lesson 0.1 percent of one million calls is 1000 failures, and 999000 calls must pass.

## Definition

Logs, metrics, and traces are the signals that tell you what the system did. That is observability. A log is one event. A metric is one number. A trace is the hops of one request.

An SLO is the budget you promise. An SLI is the number you measure. An alert is the page that wakes a person. Those three names do not change the signals.

Here is the tiny example. `ErrorBudget` divides 1000000 by 1000 and prints 1000. `GoodCalls` prints 999000. The budget is 1000 failures. 999000 calls must pass. This is not a measured error rate from a company.

## How it works

### The log

A log is an event. This request did this, at this time, with this id. The detail of one failure sits here. You join the lines of that call with the request id. One million lines are not a page. A person does not stand up from reading them.

If the phone rings on every error, the log becomes noise. The real budget slips past. Keep the log. Do not make the log the alert. A list of ten vendor products is not this chapter. The name of a tool does not change the signal. An event stays an event, whether it sits in a file or in a collector. You ask which call this line belongs to.

### The metric and the budget

A metric is a number that moves with time. `ErrorBudget` sets requests to 1000000 and divides by 1000. 1000000 / 1000 = 1000. The comment says this is 0.1 percent of one million. The program prints 1000. That is a budget of 1000 failures in this lesson. Each failure is one unit of the budget. Past 1000 you have broken the promise.

`GoodCalls` subtracts 1000 from 1000000 and prints 999000. That means 999000 calls must pass if the whole budget is 1000 failures. This is the floor for success. Add 1000 failures and 999000 successes and you are back at 1000000. The arithmetic is straight because the lesson wrote the percent as a divide by 1000. 0.1 percent = 1/1000.

The SLO is the promise. In this lesson that promise is 99.9 percent success. The other side is a 0.1 percent failure budget. The SLI is the ratio you actually count. The budget is the share you can still spend. The page rings when the budget is burning, or when it is gone. It does not ring on one error line. It also does not ring for a wall of fifty charts, until one of those charts is the budget.

### The trace

A trace is the hops of one request. Gateway, then search, then a store. Each hop is a span. The metric says "slow." The trace says "which hop." A trace is not a log, because it is not the diary of one event. A trace is not the budget either, because a list of hops is not a promise.

You open the trace after the number has already said something is wrong. Keeping a trace of every request can be expensive. This lesson does not print a sample rate. It only keeps the names apart.

### Which page

The page that wakes a person is the one tied to budget burn. For example, failures in this hour ate a large share of the budget. Then you stand up. Open the log first. Then the trace. Do the reverse and you read lines all night. In the morning you learn the budget was already gone yesterday.

The page should be rare. Do not page on every metric. Page only on the signal that breaks the promise, or sits close to breaking it. Do not paste 1000 and 999000 onto a graph and call it a company SLO. These are inputs in this file. If requests were 100000, the budget would be 100, because the divide is still by 1000. The percent stays the same. The count changes. That formula is worth keeping. It is not a fixed outage.

| | log | metric | trace | SLO |
| --- | --- | --- | --- | --- |
| What it is | One event | One number | The hops of a request | A budget of failures |
| When | The detail of one call | A rate, and the burn | Which hop is slow | What you promised |
| In this lesson | An event, not a count | 1000 failures | Hops, not a product list | 0.1 percent, 999000 pass |
| Page | A human does not stand up for every line | A human stands up on budget burn | A trace is a clue, not the page | When the budget is gone, page |
| Mistake | Making the log the alert | Calling a number a trace | Keeping a trace of every request | Calling the SLO the name of a tool |

Which signal should you pick? You want all four. The jobs differ. The log is detail. The metric is a count. The trace is hops. The SLO is the budget. The page sits only on the budget. A vendor catalogue is not the answer to this question.

## Example

First the budget. Then the calls that must pass. The guess is 1000, then 999000.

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

`ErrorBudget` divides 1000000 by 1000. Integer division gives 1000. That is 0.1 percent, because 1/1000 is that same share. The program prints 1000. `GoodCalls` subtracts that same 1000 from 1000000. It leaves 999000. The two parts are the full count. 999000 + 1000 = 1000000.

If you remember only 1000, you miss the success floor. If you remember only 999000, you forget that the budget is a count of failures. This print is not a page. It is the size of the budget. A page appears when real failures get close to this 1000. The lesson did not measure failures. It printed the count you are allowed. If requests were 100000, the budget would be 100. The 99.9 percent promise would stay.

## Common mistakes

- Paging on every log line, so a person drops the budget inside the noise.
- Calling 1000 and 999000 a measured error rate from a company.
- Calling log, metric, trace, and SLO one word, monitoring.
- Treating a list of vendor products as observability itself.
- Calling a trace the budget, or calling the budget a list of hops.
- Giving SLI and SLO one name. One is a measure. The other is a promise.

## Summary

- **Log.** It is one event. The detail is here. A person does not stand up for every line.
- **Metric.** It is one number. In this lesson the budget is 1000 failures, 0.1 percent of one million.
- **Trace.** It is the hops of one request. After a slow number, it says which hop.
- **SLO.** It is the promise and the budget. 999000 calls must pass on this assumption, which is 99.9 percent.
- **Page.** A person stands up when the budget burns. Not because of a tool catalogue.

## Practice

1. What does `ErrorBudget` print, and what is that number?

:::answer
1000. One million requests divided by 1000, which is 0.1 percent, the same share as 1/1000. That is the budget of failures. It is not a measured rate from a company. If requests were 100000, the budget would be 100. The divide by 1000 can stay the same.
:::

2. If the budget is 1000, how many calls must pass?

:::answer
999000. `GoodCalls` does 1000000 minus 1000. The two parts add back to one million. That is the success floor, with the 99.9 percent promise. The page is for when failures eat this 1000, not for every error line.
:::

## Interview Q&A

:::qa
Why are a log, a metric, a trace, and an SLO different?
---
A log is an event, the detail of one call. A metric is a number, such as a count of failures. A trace is the hops of that request, so you can see which hop made the number slow. An SLO is the budget. In this lesson 0.1 percent of one million is 1000 failures, and 999000 calls pass. That is 99.9 percent success. Calling all four monitoring is not an answer. Each one answers a different question. The name of a tool does not change those questions.
:::

:::qa
Which page wakes a person?
---
The page tied to the burn of the error budget. You stand up when failures get close to the 1000 in this lesson. The phone does not ring on every log line, because many errors can appear among one million lines and the budget can still remain. After you stand up, open the log, then the trace. The reverse order reads all night and tells you in the morning that the promise broke yesterday.
:::

:::qa
Where do 1000 and 999000 come from?
---
`ErrorBudget` divides 1000000 by 1000 and prints 1000. That is 0.1 percent, because 1/1000 is that same share. `GoodCalls` subtracts 1000 from 1000000 and prints 999000. The sum is still 1000000. These are lesson inputs. If one million became 100000, the budget would be 100. The percent stays. The count changes. The 99.9 percent promise stays. Do not call these a screenshot from a dashboard.
:::

:::qa
Why is a vendor list not the answer?
---
Observability is the name of the signals, not a product catalogue. A log stays an event no matter which collector you send it to. A metric stays a number. A trace stays hops. An SLO stays a budget. Naming products in an interview does not show when the page should ring. The page rings on the budget. Separate the four signals first. Then say which signal wakes a person.
:::

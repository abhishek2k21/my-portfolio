---
title: "Microservices"
slug: microservices
section: spring
description: "A microservice is one app that owns one job and its data. A monolith is one app that owns every job."
tags: ["microservices", "monolith", "gateway"]
code: java
template: concept
---

## Why it matters

If place and pay share one process, a stopped pay can stop place as well. A separate app keeps one job, keeps its own data, and talks to the other app over the network. When pay is down, the caller stops once. An interviewer wants the difference between a monolith, an owned database, a timeout, and a gateway. Where you'll see this in a real job: place returns `placed`, pay returns `paid` when it is up, and pay returns `stop` when it is down.

## Definition

A microservice is one app that owns one job and the data for that job, and talks to another app over the network. A monolith is one app that owns every job. The English names are microservice and monolith.

The network call is the only shared boundary between them. Neither writes the other's table.

Tiny example: place returns `placed`. When pay is up, the result is `paid`. When pay is down, the result is `stop`.

## How it works

### One job, its own data

In a monolith, place and pay are methods in one app, and there is one database. If pay stops, or a bug lands in it, that same process can stop place too. In a microservice, the order app keeps only orders. The pay app keeps only payments. The order database holds the order tables. The pay database holds the pay tables. Neither runs SQL on the other's tables.

A shared database is wrong because a column change in pay can break a query in order. You would have two processes and one owner of the data. The network call should stay the only shared boundary. Order writes its own row. Pay writes its own row. Between them goes one small text, the charge question after placed.

### A timeout, and stop

`RestClient` is the Spring type that sends a call to the other app. `SimpleClientHttpRequestFactory` holds a connect timeout and a read timeout. Connect is for a host that never accepts the socket. Read is for a host that accepts the socket and never sends bytes. When the limit is reached, the call ends. The caller prints `stop`. It does not call pay again.

Calling again, in a loop, hides the outage and leaves threads waiting. Program 2 has no loop. `charge(false)` stands in for pay down. No socket opens. `stop` is printed once and the method returns.

### A gateway is one front door

The client does not remember the order host and the pay host as separate addresses. It calls one host. Spring Cloud Gateway is that front door. One route sends `/orders` to the order app. Another route sends `/payments` to the pay app. The client does not need a list of every host. Apps behind the gateway can change, and the client's URL stays the same.

These programs do not start the gateway. Program 1 prints `placed` first, then `paid`, because pay is up. Place first, then the charge. Charge first and you can take money for a card that was never recorded. Program 2 shows only the down pay, so the line is `stop`. The place line is not part of that question.

| | monolith | microservices |
| --- | --- | --- |
| What it is | One app, every job, one database | One app, one job, its own database, a network call |
| Syntax | Two methods, one process | A `RestClient` call, a separate process |
| When to use | Place and pay change together | Pay keeps its own data and its own release |
| Performance or memory | One process, no network | Two processes, one call with a timeout |
| Common pitfall | A pay bug stops place as well | Two apps share one database |

Which one should you pick? Keep one app while place and pay change together, and split when pay needs its own data and its own release, with a timeout on the call so a down pay returns `stop`.

## Example

Place, then pay up. Guess both lines.

```java PlaceAndPay.java run
public class PlaceAndPay {
    public static void main(String[] args) {
        // order places the card; pay is up, so the charge is paid
        System.out.println(place());
        System.out.println(charge(true));
    }

    static String place() {
        return "placed";
    }

    static String charge(boolean up) {
        if (!up) {
            return "stop";
        }
        return "paid";
    }
}
```

**Expected output**

```output
placed
paid
```

The first line is the order app's answer. The card is recorded. The second line is the pay app's answer, because `charge(true)` is up. Order is first, and the charge is after it. No socket opens. The two words are two jobs, not two side effects of one process.

Now pay is down. Guess the one line. There should be no second call.

```java PayDown.java run
public class PayDown {
    public static void main(String[] args) {
        // pay is down, so the caller stops once and does not call again
        System.out.println(charge(false));
    }

    static String charge(boolean up) {
        if (!up) {
            return "stop";
        }
        return "paid";
    }
}
```

**Expected output**

```output
stop
```

`charge(false)` returns `stop` at once. There is no loop, so `stop` is printed once. A timeout means the same thing: the wait limit ended, no answer came, and the caller stopped. `paid` does not appear on this path.

Try it yourself. Pay is down and you call `charge` twice. What does this chapter's program do?

:::answer
It prints `stop` once and returns. There is no second call. A loop hides the outage and leaves threads waiting. After the timeout the answer is `stop`. `paid` is for when pay is up.
:::

## Common mistakes

- Putting two apps on one database. A column change breaks the other app's query.
- Leaving a call with no timeout. A down pay can hold the caller with no end.
- Running a loop when pay is down. One `stop` is enough. There is no second call in this program.
- Charging before place. Money can be taken for a card that was never recorded.
- Giving the client every app's host. The gateway is one front door. These programs do not start it.

## Summary

- **One job.** A microservice is one app that owns one job and its data. A monolith keeps every job in one app.
- **Own database.** Order writes its tables. Pay writes its tables. SQL is not shared.
- **Timeout.** A `RestClient` call has a limit. After the limit the caller prints `stop`.
- **Once.** When pay is down there is no loop. `stop` is one line.
- **Gateway.** Spring Cloud Gateway is one front door. The client does not remember every host.

The next chapter is the Low Level Design course.

## Practice

1. What does `PlaceAndPay` print, and why does place come before the charge?

:::answer
First `placed`, then `paid`. Order records the card, then the charge returns `paid` because pay is up. Charge first and money can be taken for a card that was never recorded. The two lines are answers from two apps. No server starts.
:::

2. When pay is down, what does `PayDown` print, and why is there no second call?

:::answer
The print is `stop`. `charge(false)` returns that word once. There is no loop, so there is no second line. After the timeout the caller stops. `paid` is what you get when pay is up. This print is not a packet on a socket.
:::

## Interview Q&A

:::qa
What is the difference between a microservice and a monolith?
---
A monolith is one app that owns both place and pay, often with one database. A microservice is one app that owns one job and its data, and talks to another app over the network. A pay bug in a monolith can stop place as well. In the split, order writes its own table and pay writes its own. A shared database ends that split.
:::

:::qa
Why does each app own its database?
---
Order writes only its own tables. Pay writes only its own tables. Neither runs SQL on the other. On a shared database, a column change in pay can break a query in order. Then you have two processes and one owner of the data. The network call is the only shared boundary. RestClient sends that call.
:::

:::qa
Why stop after a timeout, and why is there no loop?
---
SimpleClientHttpRequestFactory holds a connect timeout and a read timeout. When the limit ends and pay has sent no bytes, the call is over. The caller prints stop and does not call again. A loop hides the outage and leaves threads waiting. PayDown has no loop. stop appears once.
:::

:::qa
What does an API gateway do?
---
Spring Cloud Gateway is one front door. The client calls one host. One route sends /orders to the order app, and another sends /payments to the pay app. The client does not keep a list of every host. These programs do not start the gateway. They print placed, paid, and stop, which are the answers of the apps.
:::

---
title: Monolith and services
slug: monolith-and-services
section: system-design
description: One program is 1 hop from the gate. A split of fee and card makes the path 2 hops.
tags: [monolith, services]
template: concept
code: none
---

## Why it matters

Shipping `fee` and `card` inside one program keeps everything in a single process, whereas splitting them into two separate programs introduces a network call between them. In an interview, you need to explain the hop count before and after the split alongside the organizational reason for splitting at all. In practice, a single team shipping one build gains nothing by running a second service on day one. In this lesson, we compare 1 hop before the split against 2 hops afterward; assuming 4 ms per hop, that is 4 ms versus 8 ms — baseline assumptions rather than a measured company benchmark.

## Definition

A **monolith** is a single deployable program, whereas a **service** is an independent program with its own deployment lifecycle. When `fee` and `card` live as methods inside a monolith, the only network hop is from the gateway to that program; the call between `fee` and `card` stays in memory (`0` network hops). You split them only when the two modules must deploy on independent schedules — at which point the gateway calls the `fee` service, and the `fee` service makes a network call to the `card` service.

In short: 1 hop before the split, 2 hops after it — adding 1 extra hop, or 4 ms vs 8 ms at 4 ms per hop.

## How it works

### One process

As long as one team ships one build, keep everything in a single monolith. The gateway reaches the program in 1 network hop, and inside that process the `fee` method calls the `card` method directly in memory (`0` extra network hops). A caller asking "am I clear to borrow?" gets both answers from one process, and a single deployment ships both modules together.

The trade-off is shared fate: a bug or crash in the `card` module can bring down the `fee` screen too because they share the same process. In exchange, you get a single network hop and a single deployment pipeline — never split just to sound more sophisticated when one team owns the whole build.

In this model, each network hop is assumed to take 4 ms while in-memory method calls add `0` network latency. Change the hop time to 3 ms and the monolith path drops to 3 ms; always state the hop count and unit before multiplying.

### The split

You split into separate services when deployments must move independently — for example, when the `fee` team needs to ship on Tuesday while `card` stays on Monday's build. A monolith cannot do that because one deploy moves both, whereas two services have independent release cycles. After the split, the path runs from gateway → `fee` service (hop 1) → `card` service (hop 2), totaling 2 hops and 8 ms at 4 ms per hop (adding 1 hop and 4 ms).

Splitting also means losing in-memory calls and single-process transactions: updating `fee` and `card` is no longer one atomic database commit inside one process (we cover cross-service writes in a later chapter; here we focus on hop count). While people call this architecture "microservices," our numbers simply track the hop trade-off: 1 hop before vs 2 hops after.

Failure isolation shifts too: a bug in `card` no longer crashes the `fee` process itself, but a network failure or outage in the `card` service can still fail the borrow check even while `fee` is healthy. Always weigh both sides of that trade-off together.

:::diagram
title: Two offices add one walk
caption: One office answers fee and card in a single visit. After the split, the fee office calls the card office, and that walk is the extra hop.
lane: college gate | fee office | card office
:::

| | one process | split services |
| --- | --- | --- |
| What it is | Fee and card in one deploy | Two deploys that call each other |
| Syntax | a method call inside the process | a network call from fee to card |
| When to use | One team ships one build | The fee window must deploy alone |
| Performance or memory | 1 hop from the gate, 4 ms here | 2 hops on the path, 8 ms here |
| Common pitfall | Splitting on day one with one team | Forgetting the added hop after the split |

Choose a monolith while one team ships one build, and split only when Tuesday's `fee` release must not move Monday's `card` build — explaining the cost clearly as 1 hop before, 2 hops after, and 4 ms added under our baseline assumption.

## Example

On Monday, fee and card answer inside one program.

Before the split the caller reaches one monolith. That is 1 hop. The fee method calls the card method in the same process, so you add 0 network hops. At 4 ms a hop the path is 4 ms. One deploy on Tuesday moves both the fee code and the card code. That is fine while one team owns both. The time of the inside call is 0 in this model, however much work the method does. The network count is separate. The CPU count is separate. Do not fold them into one number.

After the split the fee team ships on Tuesday and the card team does not. The gate calls the fee service, 1 hop, and the fee service calls the card service, 1 hop. The path is 2 hops and 8 ms in this lesson. The added hop is the call that was in memory on Monday. Do not call 8 ms a measured latency. It is 2 times 4 ms. Change the hop time to 3 ms and the path is 6 ms. Say 2 hops first, then the milliseconds.

Try it yourself. If the next path is gate, fee, card, then a notice service, how many hops is that path?

:::answer
3. Each arrow is a hop: gate to fee, fee to card, card to notice. The one-program path is still 1 hop. This lesson's 4 ms would make the chain 12 ms. The chapter's own split stops at 2 hops, fee calling card.
:::

## Common mistakes

- Splitting on the first day because two names sound smaller than one program.
- Calling 8 ms a measured latency. It is 2 hops times a lesson time of 4 ms.
- Forgetting the inside of the monolith. The fee to card call there is not a network hop.
- Claiming a company runs this split. This lesson only counts 1 hop and 2 hops.
- Opening a saga here. The spanning write belongs to a later chapter. Count the hop.

## Summary

- **One program.** A monolith is one deployable program, 1 hop from the gate, while one team ships one build.
- **Inside.** The fee method calls the card method in memory, so that call adds 0 network hops.
- **Service.** A service is a separate program with its own deploy, so Tuesday's fee build does not move the card.
- **Two hops.** After the split the path is gate to fee to card, which is 2 hops and 8 ms here.
- **Assumption.** The 4 ms hop time is replaceable. Say 1 hop and 2 hops first.

## Practice

1. What is the hop count before the split, and what is the network hop inside the program?

:::answer
The gate to the one monolith is 1 hop. Inside, the fee method calls the card method in memory, so the network hop inside is 0. At 4 ms a hop the path is 4 ms. One deploy still moves both, because they are one program.
:::

2. Why does a different deploy calendar justify the second hop?

:::answer
The fee window must ship on Tuesday while the card window stays on Monday's build. One monolith has one deploy, so it moves both. Two services can ship apart, because each has its own deploy. The path becomes 2 hops, and this lesson adds 4 ms for that new hop.
:::

## Interview Q&A

:::qa
When do you keep the monolith?
---
While one team ships one build. A monolith is one deployable program, and fee and card stay methods in that program. The gate reaches it in 1 hop, and the fee method calls the card method with 0 network hops. At 4 ms a hop the path is 4 ms. A card bug can stop the fee screen, because they share the process. That shared fate is acceptable while the deploys are not different. You do not split to sound smaller.
:::

:::qa
When do you split, and what does the path become?
---
You split when the deploys must differ. A service is a separate program with its own deploy, so Tuesday's fee build does not move Monday's card build. The gate then calls the fee service, and the fee service calls the card service. That path is 2 hops. At 4 ms a hop it is 8 ms. The added hop is 1 and the added time is 4 ms. Both the 4 ms and the hop counts are lesson assumptions, not a measured walk and not a company's layout.
:::

:::qa
What did the in-memory call cost you after the split?
---
The fee update and the card update are no longer one commit inside one process. This chapter does not design the replacement. A later chapter can own a write that spans both services. Here you only count the hop you added, from 1 to 2. If you cannot say 2 hops, the split is still a drawing without a cost. The inside call was 0 network hops. It is now 1 hop.
:::

:::qa
Why is "microservices" not a reason by itself?
---
It is a name for the split, not a measurement. This lesson does not claim that any company uses that shape. The reason to split is a deploy that must differ. The cost is the hop, 1 extra in this path, 4 ms at the lesson's hop time. One team with one calendar stays in one monolith, at 1 hop. Say the calendar before you say the name, then say 1 hop and 2 hops.
:::

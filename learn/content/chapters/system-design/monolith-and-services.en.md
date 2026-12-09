---
title: Monolith and services
slug: monolith-and-services
section: system-design
description: One process is 1 hop from the gate, and a split into fee and card makes the path 2 hops.
tags: [monolith, services]
template: concept
code: none
---

## Why it matters

A split feels smaller until you count the walk between the pieces. An interviewer wants the hop before the split and the hop after it, and the reason you split at all. Where you will see this in a real job: one college office handles fees and library cards while one team ships one build. This lesson counts 1 hop from the gate to that process. After the split the gate calls the fee service and the fee service calls the card service, so the path is 2 hops. At a lesson time of 4 ms a hop, that is 4 ms against 8 ms. These numbers are assumptions. They are not a measured campus walk, and this lesson does not claim that any company runs a split like this.

## Definition

A monolith is one process and one deploy. Fee and card are method calls inside it, so the network hop is only the gate to that process. A split puts fee and card in two processes when those two must deploy on different days. The new cost is the network hop between them.

Think of one college office. The same desk answers a fee question and a card question in one visit. You open a second office only when the two desks must change their hours on different days. The walk between the offices is the hop.

A tiny example: before the split the path is 1 hop. After it the path is 2 hops. The added hop is 1.

## How it works

### One process

While one team ships one build, keep one process. The gate reaches that process in 1 hop. Inside it, the fee method calls the card method in memory. That call is not a network hop, so the inside count is 0. A student who asks "am I clear to borrow" gets both answers from the same process. One deploy ships both. A bug in the card code can stop the fee screen too, because they share the process. That shared fate is the cost of staying together. The win is the single hop and the single deploy.

This lesson sets a network hop at 4 ms so the count has a unit. One hop is 4 ms. The inside method call adds no network time in this model. The 4 ms is not a timer from the office. Change it to 3 ms and the one-process path is 3 ms. Say the hop count before the milliseconds.

### The split

You split when the deploys must differ. The fee window must ship on Tuesday, and the card window must stay on Monday's build. Two deploys can do that. One process cannot, because one deploy moves both. After the split the path is the gate to the fee service, which is 1 hop, and the fee service to the card service, which is another hop. The path is 2 hops. At 4 ms each, the lesson time is 8 ms. The added hop is 1, and the added time is 4 ms.

You also lose the in-memory call. A fee update and a card update are no longer one database commit inside one process. A later chapter can own a write that spans both services. This chapter only counts the hop. The name "microservices" is a name for this split. This lesson does not claim that a company uses that shape. The numbers are 1 hop before and 2 hops after, at 4 ms each.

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

Which shape should you pick? One process while the team is one and the deploys are one. The split when Tuesday's fee build must not move Monday's card build. Say the hops with that reason: 1 before, 2 after, and 4 ms added at this lesson's hop time. A card bug that stops the fee screen is the reason you might still want the split later, and it is not a reason to split while one team ships one build.

## Example

Monday's office answers fees and cards.

Before the split the student reaches one process. That is 1 hop. The fee method calls the card method in the same process, so you add 0 network hops. At 4 ms a hop the path is 4 ms. One deploy on Tuesday moves both the fee code and the card code. That is fine while one team owns both.

After the split the fee team ships on Tuesday and the card team does not. The gate calls the fee service, 1 hop, and the fee service calls the card service, 1 hop. The path is 2 hops and 8 ms in this lesson. The added hop is the walk you did not have on Monday. A failed card service can now fail the borrow answer even though the fee process is up. That is the other side of leaving the shared process.

Try it yourself. If the path after a further split is gate, fee, card, then a notice service, how many hops is that path?

:::answer
3. Each arrow is a hop: gate to fee, fee to card, card to notice. The one-process path is still 1 hop. This lesson's 4 ms would make the chain 12 ms. The chapter's own split stops at 2 hops, fee calling card.
:::

## Common mistakes

- Splitting on the first day because two names sound smaller than one process.
- Calling 8 ms a measured office latency. It is 2 hops times a lesson time of 4 ms.
- Forgetting the inside of the monolith: the fee to card call there is not a network hop.
- Claiming a company runs this split. This lesson only counts 1 hop and 2 hops.
- Opening a saga here. The spanning write belongs to a later chapter. Count the hop.

## Summary

- **One process.** One team and one deploy keep fee and card in one process, 1 hop from the gate.
- **Inside.** The fee method calls the card method in memory, so that call adds 0 network hops.
- **Split.** You split when the fee deploy must move and the card deploy must stay.
- **Two hops.** After the split the path is gate to fee to card, which is 2 hops and 8 ms here.
- **Assumption.** The 4 ms hop time is replaceable. 1 hop and 2 hops are the counts to say first.

## Practice

1. What is the hop count before the split, and what is the network hop inside the process?

:::answer
The gate to the one process is 1 hop. Inside, the fee method calls the card method in memory, so the network hop inside is 0. At 4 ms a hop the path is 4 ms. One deploy still moves both.
:::

2. Why does a different deploy calendar justify the second hop?

:::answer
The fee window must ship on Tuesday while the card window stays on Monday's build. One process has one deploy, so it moves both. Two processes can ship apart. The path becomes 2 hops, and this lesson adds 4 ms for that new hop.
:::

## Interview Q&A

:::qa
When do you keep the monolith?
---
While one team ships one build. Fee and card stay methods in one process. The gate reaches that process in 1 hop, and the fee method calls the card method with 0 network hops. At 4 ms a hop the path is 4 ms. A card bug can stop the fee screen, because they share the process. That shared fate is acceptable while the deploys are not different. You do not split to sound smaller.
:::

:::qa
When do you split, and what does the path become?
---
You split when the deploys must differ. Tuesday's fee build must not move Monday's card build. The gate then calls the fee service, and the fee service calls the card service. That path is 2 hops. At 4 ms a hop it is 8 ms. The added hop is 1 and the added time is 4 ms. Both the 4 ms and the hop counts are lesson assumptions, not a measured office and not a company's layout.
:::

:::qa
What did the in-memory call cost you after the split?
---
The fee update and the card update are no longer one commit inside one process. This chapter does not design the replacement. A later chapter can own a write that spans both services. Here you only count the hop you added, from 1 to 2. If you cannot say 2 hops, the split is still a drawing without a cost.
:::

:::qa
Why is "microservices" not a reason by itself?
---
It is a name for the split, not a measurement. This lesson does not claim that any company uses that shape. The reason to split is a deploy that must differ. The cost is the hop, 1 extra in this path, 4 ms at the lesson's hop time. One team with one calendar stays in one process, at 1 hop. Say the calendar before you say the name.
:::

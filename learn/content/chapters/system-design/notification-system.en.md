---
title: "Notification system"
slug: notification-system
section: system-design
description: "Push and email are on and SMS is off, so the jobs are 2, and event ids 7, 8, 7, and 9 make 3 unique sends."
tags: ["notification", "dedupe", "preference"]
template: concept
code: java
---

## Why it matters

Imagine an app like a fee reminder, not a company's internal system. One event, a fee is due, can become several sends, and a retry can send a second copy. An interviewer asks how you stop that second copy and how you respect the user's channels. Where you'll see this in a real job: the choice of push, SMS, and email lives in a shared row, and a password reset must jump ahead of a weekly digest. In this lesson push is on, SMS is off, and email is on, so the jobs are 2. The ids 7, 8, 7, and 9 contain 7 twice, so the unique sends are 3. This is not traffic from a product.

## Definition

One event can become several channel jobs. A preference row says which channels the user allowed. Each allowed channel is one job. The job goes to a priority queue, where urgent work sits at the front. A retry and a repeated call from the provider are deduped by event id, so a second copy does not go out.

Picture a fee slip. The same "fee due" can leave by three roads: a banner on the phone, an SMS, and an email. If the user turned SMS off, that road is closed. If the same slip arrives again, you do not send it a second time.

A tiny example: on prefs `{1, 0, 1}`, `ChannelJobs` prints 2. On ids `{7, 8, 7, 9}`, `DedupeSend` prints 3.

## How it works

### Preference and jobs

The event is "fee due". It is not three sends by itself. Read the preference row first. In this lesson push is 1, SMS is 0, and email is 1. `ChannelJobs` holds `{1, 0, 1}`. `jobs` starts at 0. The loop adds each value. 1, then 0, then 1. The sum is 2. The print is 2. The middle 0 is SMS, so an SMS job is never created.

Do not keep this choice only in the memory of the app process. On machine A the user turned SMS off, and the choice lives inside that process. Machine B does not see the choice, and B sends the SMS. The preference row is in a shared store, so both machines read the same 1 and 0. The second machine is the reason. Without the row, the sum of jobs can differ on every machine.

### Priority, a limit, and dedupe

Each job goes to a priority queue. A priority queue is a line whose front belongs to urgent work. A password reset is needed now. A weekly digest can wait. The reset sits at the front, and the digest sits behind it. Without that order, both sit in one line, and the reset can get stuck behind the digest. The urgent job leaves first.

A rate limit per user stops one bug from sending 100 SMS. 100 is this lesson's warning, not a measured volume from an app. A loop can forget the preference and stick on SMS. The limit cuts that loop. In this lesson SMS costs money per message, push goes through the app, and email sits between them. That cost is a picture for the lesson, not a number from a bill.

Providers fail. A retry uses backoff: the next try is not immediate, it waits, or a failing provider takes still more load. A retry can send the same event again. The provider's webhook can also repeat. A webhook is the call back in which the provider says the send finished, and that call can arrive twice. Both repeats have one fix: the event id. The same id does not increase the unique send a second time.

`DedupeSend` reads the ids `{7, 8, 7, 9}`. `seen` has length 10, because every id here is below 10. This is not a production set. `unique` starts at 0. At 7, `seen[7]` is 0, it becomes 1, and unique is 1. At 8, unique is 2. 7 arrives again, `seen[7]` is already 1, and the body is skipped. At 9, unique is 3. The print is 3. Four arrivals, three sends. Whether the second 7 is a retry or a webhook, the count stays one.

:::diagram
title: One event reaches the allowed channels
caption: Fee due is one event. The preference row cuts the channels, the priority queue keeps the urgent job in front, and the provider sends only a new event id.
lane: event | preference | priority queue | provider
:::

| | push | SMS | email |
| --- | --- | --- | --- |
| What it is | A banner in the app | A text on the phone | A letter in the inbox |
| Speed | Fast when the app is installed | Fast on the phone | It can wait before it is opened |
| Cost | Cheap in this lesson, through the app | Money per message | Cheaper than SMS, and still not free |
| When to use | The user has the app | Push is off and the phone must see it | A record the user can open later |
| Common pitfall | It does not arrive without the app | A loop can send 100 messages | A fee due can show up late |

Which one should I pick? Whichever of the three the preference row marks as 1. In this file that is push and email, not SMS, so the jobs are 2. If it is urgent, it sits at the front of the queue. If it arrives again, the event id keeps a single send. 2 and 3 are the prints of this lesson. Change the prefs or the ids and the prints change.

Say it again. `{1, 0, 1}` sums to 2, the repeated 7 leaves 3 unique sends, and a reset sits ahead of a digest.

## Example

The jobs first. Then the dedupe. Guess: 2, then 3.

```java ChannelJobs.java run
public class ChannelJobs {
    public static void main(String[] args) {
        // push, sms, email: 1 means the user allowed it
        int[] prefs = {1, 0, 1};
        int jobs = 0;
        for (int pref : prefs) jobs += pref;
        System.out.println(jobs);
    }
}
```

**Expected output**

```output
2
```

```java DedupeSend.java run
public class DedupeSend {
    public static void main(String[] args) {
        // event 7 arrives twice and must send once
        int[] ids = {7, 8, 7, 9};
        int[] seen = new int[10];
        int unique = 0;
        for (int id : ids) {
            if (seen[id] == 0) {
                seen[id] = 1;
                unique += 1;
            }
        }
        System.out.println(unique);
    }
}
```

**Expected output**

```output
3
```

The comment in `ChannelJobs` says the channels are push, sms, and email, and 1 means allowed. `prefs` is `{1, 0, 1}`. `jobs` starts at 0. The loop adds the first 1, and jobs is 1. It adds 0, and jobs stays 1. It adds 1, and jobs is 2. `println` writes 2. The middle 0 is SMS. An SMS job is not in this sum.

The comment in `DedupeSend` says event 7 arrives twice and must send once. `ids` is `{7, 8, 7, 9}`. `seen` is ten zeros. `unique` is 0. At 7 the slot is empty, and unique is 1. At 8, unique is 2. The second 7 finds the slot already filled, so unique does not grow. At 9, unique is 3. `println` writes 3. Four ids, three sends. The length of `seen` is 10 for the small ids in this lesson.

Try it yourself. If SMS were also on, how many jobs would there be? What does the file print?

:::answer
3. The sum of prefs {1, 1, 1} would be 3. The file holds {1, 0, 1}, so it prints 2. Turn the middle 0 into 1 and the SMS job joins the sum. `DedupeSend` still prints 3.
:::

## Common mistakes

- Keeping the user's choice only in the app process. A second machine would not see it.
- Calling the second arrival of event 7 a second send. The unique count is 3, not four arrivals.
- Building an SMS job while SMS is off. The middle pref is 0, and the jobs are 2.
- Leaving a password reset behind a weekly digest.
- Calling 100 SMS a measured volume from an app. It is a warning about a loop.

## Summary

- **Jobs.** Push is on, SMS is off, and email is on, so the sum of `{1, 0, 1}` is 2.
- **Row.** The preference lives in a shared row, not in the memory of one process.
- **Queue.** A password reset sits ahead of a weekly digest, and the urgent job leaves first.
- **Dedupe.** In the ids 7, 8, 7, and 9, the id 7 appears twice, so the unique sends stay at 3.
- **Limit.** A per-user limit is there so one bug does not send 100 SMS.

Next is file storage. A notification is a small message. The next chapter is a large file split into chunks, with metadata in a database and bytes in blob storage.

## Practice

1. What does `ChannelJobs` print, and how does 2 arise?

:::answer
2. The prefs are push 1, SMS 0, and email 1. The loop adds 1, then 0, then 1. The SMS 0 does not create a job. This is the sum of a shared row, not of a process's private memory. If SMS were also 1, the sum would be 3. The file prints the `{1, 0, 1}` it holds.
:::

2. Why does the unique count stay at 3 when event 7 arrives twice?

:::answer
The ids are 7, 8, 7, and 9. The first 7 writes 1 into `seen` and sets unique to 1. 8 sets unique to 2. The second 7 finds the slot already filled, so unique does not grow. 9 sets unique to 3. A retry or a webhook with the same id does not send a second copy. The length of `seen` is 10 for the small ids in this lesson.
:::

## Interview Q&A

:::qa
Why are there 2 jobs when the event is one?
---
The event is "fee due", not a send. The preference row says which channels are allowed. `ChannelJobs` adds `{1, 0, 1}`: push on, SMS off, email on. The sum is 2, and the program prints 2. The middle 0 stops an SMS job from being created. That row has to live in a shared store. If it lives only in one process's memory, a second machine can still send the SMS. If SMS becomes 1, the sum becomes 3.
:::

:::qa
Why are the unique sends 3?
---
`DedupeSend` reads the ids `{7, 8, 7, 9}`. The first 7 sets unique to 1, 8 sets it to 2, the second 7 is already in `seen` so the count does not grow, and 9 sets unique to 3. The print is 3. One of the four arrivals is a repeat. A retry can bring the same id again, and the provider's webhook can repeat too. Both are fixed by the same id. The length of `seen` is 10 for the small ids in this lesson, not a production set.
:::

:::qa
Why does a password reset sit ahead of a digest?
---
A password reset is needed now. A weekly digest can wait. The front of a priority queue belongs to the urgent job, so the reset sits ahead and the digest stays behind. Without that order, both sit in one line, and the reset can get stuck behind a long digest line. The rate limit is separate: it stops one bug from sending 100 SMS, and 100 is not a measured volume from an app.
:::

:::qa
Why not keep the preference only in the process?
---
If the user turns SMS off on machine A and the choice lives in that process's memory, machine B does not see it. B then sends the SMS, even if the row would say 0. The preference is a shared row, so every machine reads the same `{1, 0, 1}` and `ChannelJobs` prints 2. A second machine is the test. Dedupe by event id also has to be shared, or the second machine treats the second 7 as a new send. This is the lesson's rule, not a company's internal system.
:::

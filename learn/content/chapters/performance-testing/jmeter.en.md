---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
code: none
description: "The shape of a thread group, a sampler, and a listener. 20 users and a 10 second ramp are lesson assumptions. JMeter does not start. This is not Amazon traffic."
tags: [jmeter, thread-group, sampler]
---

## Introduction

JMeter is a tool that can send many HTTP requests. On this page it does not start, and there is no jar and no window here. You learn three names. A thread group says how many virtual users will run and how they will start. A sampler is the shape of one request, method and path, and it is not sent. A listener is the place where a result would show, and it does not open. In this lesson there are 20 users and a ramp of 10 seconds. This is not Amazon traffic. It is a lesson assumption. The file says started false.

A ramp means the users do not all arrive in the first second. They arrive across 10 seconds. If you write a ramp of 0, they all fall in during one second, and that becomes a spike without your meaning to. A team at a shop like Amazon would choose a ramp. You do not know their number. You call 10 seconds a classroom choice. A fresher memorizes buttons and forgets the shape. In an interview, say the shape: users, ramp, request shape, and a label. Do not describe a screenshot.

## 1. Three parts

### 1.1 Thread group

The thread group name in this file is checkout. 20 users are a lesson assumption. Treat the loop count as 1 on this page. There is no separate field in the file, so do not invent a loop and write it in a report. Amazon's real shoppers are not 20 in this sentence. A virtual user is a script. It is not a person filling a cart. You say that difference so nobody reads 20 as sales. A ramp of 10 seconds spreads those 20. Without a ramp this small plan becomes a spike.

If you raise the users without knowing the errors, you are running stress and calling it load. The previous chapter already says that. The JMeter screen does not stop you. You write the label yourself. An Amazon account does not open in this lesson. You read json. started false means the process did not run. The example output should say that line. Do not build a measured graph.

### 1.2 Sampler and listener

In a sampler you write a method and a path, such as GET and /lesson/checkout. In this course the request does not go onto the network. Do not write a real Amazon URL. /lesson/checkout is a classroom path. An assertion in JMeter would mark a sample pass or fail. The assertion does not run here. You only know that time without a check is half the truth. A listener might be a table, a graph, or a tree. You do not hunt for those buttons. You say the result would show there when the tool exists. The tool is not here now.

Cookies, headers, and a body belonged to the API track. JMeter can attach them to a sampler. On this page you do not put them in the json, so nobody thinks a login happened. There is no Amazon token here. Do not write a demo token either until the chapter is about auth, and this chapter is not about auth. An empty sampler shape is enough. The listener stays closed. Both facts should be in the example output: request not sent, listener not opened.

## 2. What you write

### 2.1 The plan card

One card is enough. Name, users, ramp, label, and started. Do not draw a diagram of five Amazon servers. You do not know them. The card stays in git. Any fresher can read it and say what the test would be if the tool existed. On the English card write not started. Do not turn 20 into 200 while copying. A peak scenario is a different chapter. This plan stays small so the shape stays clear.

If a team later says 200 users, you will change the file and remove the label only when their target is written down. Even then, the name Amazon is not proof of traffic. The target is their line, not your guess. Until a target arrives, lesson assumption should stay. This habit keeps an SDET away from a lie. In a report, write the source next to the number: lesson file, not a measured run.

### 2.2 A bad plan

Four mistakes are common. Calling a ramp of 0 normal. Putting a token in the plan. Writing a real Amazon host. Showing a graph while the listener is closed. None of these pass in this lesson. You check the json: users 20, ramp_seconds 10, started false, label lesson assumption. There is no host key. That is a good thing. If someone adds a host, you remove it until there is a team test environment, and there is not one here.

Assignment: a new json whose thread_group is search, with users 5, ramp_seconds 5, started false, and label lesson assumption. Do not write an Amazon product id. Do not send a request. In the example output write search, 5 users, 5 seconds, not started, and not Amazon traffic. Do not edit the old checkout file. The two plans are different questions.

## 3. Beside k6

### 3.1 Two tools

People usually explain JMeter through a window. People usually explain k6 through code. The question is the same: how many virtual users, how long, and what check. A shop like Amazon might use one of them. You do not assume which. You know both shapes. This chapter has only the JMeter card. The next chapter will have k6 lines, and the binary still will not start. Do not fight about which is better. Say you can read both shapes and you do not start either one here.

The same shape does not mean the same number. The JMeter card has 20 users and 10 seconds. The k6 card will have 10 users and 30 seconds. Both are lesson assumptions. Do not call them one run. They do not become one Amazon load. Different file, different question. When you write a report, write the file name. Without the name, 20 and 10 get mixed.

### 3.2 Not started

JMeter will not start in this course build, including CI. Do not lie that a pipeline ran 20 users. A pipeline may have copied a file. It did not run the process. You have not seen an Amazon Jenkins. If you ever do, read the number with your eyes, not from memory. Here your eyes read json. started false is clear. Do not write SUCCESS from it. Success belongs to a run. There is no run here.

Tell a fresher to read three things from the file without a window. Users 20. Ramp 10. Started false. Then one line: not Amazon traffic. That is enough for this chapter. The next chapter brings the shape of a script. The process stays off there too. You will remember the two pages apart because the numbers differ.

## 4. What you say

### 4.1 One minute

One minute: a JMeter thread group holds users and a ramp. A sampler is the shape of a request, and it is not sent. The listener is closed. This lesson has 20 users and 10 seconds, not Amazon traffic. The file says started false. You do not open a window. That is enough. You do not show a host or a token.

If they ask how many orders happened, say these are users, not orders. There are 20 scripts, not 20 purchases. Amazon sales do not come out of this number. That is the wrong question for this file. The right question is how many virtual users, what ramp, and what label. You answer that.

### 4.2 Remember

Four lines. Thread group, sampler, listener. The request did not go onto the network. 20 and 10 seconds are lesson assumptions. k6 is the next chapter, with different numbers. Amazon is the story. The window stays closed. That is all. You can show the json and stop. Do not add an extra server.

The next page is a script, not a window. There you will say VU and duration. 10 and 30 seconds. Do not merge those with this 20 and 10. Both are assumptions and they live in different files. Swiggy will be the story on that page. Amazon is the story on this page. Changing the company does not make the traffic true.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This is a JMeter plan card. The process does not start. 20 users is a lesson assumption.

```json jmeter-lesson.json
{
  "tool": "jmeter",
  "started": false,
  "thread_group": "checkout",
  "users": 20,
  "ramp_seconds": 10,
  "label": "lesson assumption"
}
```

Example output, not run in CI:

```output
tool jmeter
started false
thread group checkout
users 20
ramp 10 seconds
label lesson assumption
not Amazon traffic
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A thread group holds users and a ramp. | Users and a ramp.
line: Twenty users and ten seconds are a lesson assumption. | 20 users and 10 seconds are an assumption.
line: The request is not sent. The listener stays closed. | No request and no listener.
line: A ramp of zero is a hidden spike. | Ramp zero is a hidden spike.
line: I do not open the JMeter window. | The window stays closed.
line: These are scripts, not orders. | Scripts, not orders.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three parts.** The thread group name in this file is checkout. 20 users are a lesson assumption. Treat the loop count as 1 on this page. There is no separate field in the file, so do not invent a loop and write it in a report. Amazon's real shoppers are not 20 in this sentence. A virtual user is a script. It is not a person filling a cart. You say that difference so nobody reads 20 as sales. A ramp of 10 seconds spreads those 20. Without a ramp this small plan becomes a spike.
- **2. What you write.** One card is enough. Name, users, ramp, label, and started. Do not draw a diagram of five Amazon servers. You do not know them. The card stays in git. Any fresher can read it and say what the test would be if the tool existed. On the English card write not started. Do not turn 20 into 200 while copying. A peak scenario is a different chapter. This plan stays small so the shape stays clear.
- **3. Beside k6.** People usually explain JMeter through a window. People usually explain k6 through code. The question is the same: how many virtual users, how long, and what check. A shop like Amazon might use one of them. You do not assume which. You know both shapes. This chapter has only the JMeter card. The next chapter will have k6 lines, and the binary still will not start. Do not fight about which is better. Say you can read both shapes and you do not start either one here.
- **4. What you say.** One minute: a JMeter thread group holds users and a ramp. A sampler is the shape of a request, and it is not sent. The listener is closed. This lesson has 20 users and 10 seconds, not Amazon traffic. The file says started false. You do not open a window. That is enough. You do not show a host or a token.
- **5. Edge.** The assertion does not run here.

## Practice Questions

1. What does a thread group hold?

:::answer
**Answer:** How many virtual users will run and across what ramp they start. Here, 20 and 10 seconds.

1. This is not Amazon traffic.
2. A ramp of 0 is a hidden spike.
3. 20 is not orders.
4. started is false.

**Edges:** Do not invent a loop count.
:::

2. What do the sampler and the listener do on this page?

:::answer
**Answer:** The sampler is a request shape that is not sent. The listener is closed.

1. No real Amazon URL.
2. You do not write a token.
3. You do not show a graph.
4. The path /lesson/checkout is a classroom path.

**Edges:** The assertion does not run here.
:::

3. What does started false mean?

:::answer
**Answer:** The process did not run. A file may be copied. Do not write SUCCESS.

1. CI does not start JMeter here either.
2. Example output is not a graph.
3. Write the source as the lesson file.
4. The window stays closed.

**Edges:** There is no claim about an Amazon Jenkins.
:::

4. Why are the k6 numbers not the same?

:::answer
**Answer:** Different file, different question. 20 and 10 seconds here. 10 users and 30 seconds there.

1. Both are assumptions.
2. They do not become one Amazon load.
3. Write the file name in the report.
4. The shape matches. The number does not.

**Edges:** Changing the company does not make the traffic true.
:::

5. Why do you write a ramp?

:::answer
**Answer:** So that 20 users do not all arrive in one second. 10 seconds spreads them.

1. A ramp of 0 is a spike.
2. 10 seconds is a classroom choice.
3. You do not guess the team's ramp.
4. Write the label with it.

**Edges:** Peak is a different chapter.
:::

6. Why not edit the old file in the assignment?

:::answer
**Answer:** The checkout plan stays locked. Search is a new question, users 5, ramp 5.

1. Do not write a product id.
2. Do not send a request.
3. Keep started false.
4. Write not Amazon traffic.

**Edges:** The two plans differ.
:::

## Assignment

New json: thread_group search, users 5, ramp_seconds 5, started false, label lesson assumption. Do not write an Amazon product id. Do not send a request. Example output: search, 5 users, 5 seconds, not started, not Amazon traffic. Do not edit the checkout file.

## Q&A

:::qa
What is a JMeter thread group?
---
The part that holds virtual users and a ramp. In this lesson that is 20 users and 10 seconds.

This is not Amazon traffic. started is false. The window does not open.
:::

:::qa
Why not write a ramp of 0?
---
Then all the users arrive in one second. That is a spike, not load.

10 seconds is a classroom choice. You do not guess the team's real ramp.
:::

:::qa
Why does the sampler not send a request here?
---
This course does not open the network that way. The path is a classroom path, not an Amazon host.

The listener is closed too. Showing a graph would be a lie.
:::

:::qa
Why are 20 users not orders?
---
They are scripts. Not a purchase count. Pulling sales out of it is the wrong question.

The right question is users, ramp, and label. Write the source as the lesson file.
:::

:::qa
Why keep k6 apart from this card?
---
The numbers differ. 20 and 10 seconds here. 10 users and 30 seconds there. Both are assumptions.

Do not build one Amazon load. Write the file name in the report.
:::

:::qa
Why not write SUCCESS?
---
Success belongs to a run. The process did not start here. started is false.

Even if CI copied a file, there was no run. You claim no Amazon Jenkins.
:::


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

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Three parts
subtitle: Like Amazon showing group, sampler, listener
nodes: Users | Ramp | Loop | Label
captions: 20 | 10s | once | assumption
pill: ok | focus
step: 1. Users | There are 20 virtual users. | focus: 0
step: 2. Ramp | They arrive across 10 seconds. | focus: 1
step: 3. Loop | Once in this lesson. | focus: 2
step: 4. Label | This is not Amazon traffic. | focus: 3
:::

### 1.1 Thread group

:::steps
title: Thread group
subtitle: Like Amazon and Thread group
nodes: Users | Ramp | Loop | Label
captions: 20 | 10s | once | assumption
pill: ok | focus
step: 1. Users | There are 20 virtual users. | focus: 0
step: 2. Ramp | They arrive across 10 seconds. | focus: 1
step: 3. Loop | Once in this lesson. | focus: 2
step: 4. Label | This is not Amazon traffic. | focus: 3
:::

The thread group name in this file is checkout. 20 users are a lesson assumption. Treat the loop count as 1 on this page. There is no separate field in the file, so do not invent a loop and write it in a report. Amazon's real shoppers are not 20 in this sentence. A virtual user is a script. It is not a person filling a cart. You say that difference so nobody reads 20 as sales. A ramp of 10 seconds spreads those 20. Without a ramp this small plan becomes a spike.

If you raise the users without knowing the errors, you are running stress and calling it load. The previous chapter already says that. The JMeter screen does not stop you. You write the label yourself. An Amazon account does not open in this lesson. You read json. started false means the process did not run. The example output should say that line. Do not build a measured graph.

### 1.2 Sampler and listener

:::steps
title: Sampler and listener
subtitle: Like Amazon and Sampler and listener
nodes: Method | Path | Listen | Closed
captions: GET | shape | results | off
pill: ok | focus
step: 1. Method | The method is part of the shape. | focus: 0
step: 2. Path | The path is not sent. | focus: 1
step: 3. Listen | A listener would show a result. | focus: 2
step: 4. Closed | It does not open. | focus: 3
:::

In a sampler you write a method and a path, such as GET and /lesson/checkout. In this course the request does not go onto the network. Do not write a real Amazon URL. /lesson/checkout is a classroom path. An assertion in JMeter would mark a sample pass or fail. The assertion does not run here. You only know that time without a check is half the truth. A listener might be a table, a graph, or a tree. You do not hunt for those buttons. You say the result would show there when the tool exists. The tool is not here now.

Cookies, headers, and a body belonged to the API track. JMeter can attach them to a sampler. On this page you do not put them in the json, so nobody thinks a login happened. There is no Amazon token here. Do not write a demo token either until the chapter is about auth, and this chapter is not about auth. An empty sampler shape is enough. The listener stays closed. Both facts should be in the example output: request not sent, listener not opened.

## 2. What you write

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: What you write
subtitle: Like Amazon showing three numbers
nodes: Name | Users | Ramp | Off
captions: checkout | 20 | 10s | false
pill: ok | focus
step: 1. Name | The group name is checkout. | focus: 0
step: 2. Users | 20 is an assumption. | focus: 1
step: 3. Ramp | 10 seconds is a choice. | focus: 2
step: 4. Off | started is false. | focus: 3
:::

### 2.1 The plan card

:::steps
title: The plan card
subtitle: Like Amazon and The plan card
nodes: Name | Users | Ramp | Off
captions: checkout | 20 | 10s | false
pill: ok | focus
step: 1. Name | The group name is checkout. | focus: 0
step: 2. Users | 20 is an assumption. | focus: 1
step: 3. Ramp | 10 seconds is a choice. | focus: 2
step: 4. Off | started is false. | focus: 3
:::

One card is enough. Name, users, ramp, label, and started. Do not draw a diagram of five Amazon servers. You do not know them. The card stays in git. Any fresher can read it and say what the test would be if the tool existed. On the English card write not started. Do not turn 20 into 200 while copying. A peak scenario is a different chapter. This plan stays small so the shape stays clear.

If a team later says 200 users, you will change the file and remove the label only when their target is written down. Even then, the name Amazon is not proof of traffic. The target is their line, not your guess. Until a target arrives, lesson assumption should stay. This habit keeps an SDET away from a lie. In a report, write the source next to the number: lesson file, not a measured run.

### 2.2 A bad plan

:::steps
title: A bad plan
subtitle: Like Amazon and A bad plan
nodes: Zero | Secret | Host | Graph
captions: ramp | token | real | fake
pill: ok | focus
step: 1. Zero | A ramp of 0 is a hidden spike. | focus: 0
step: 2. Secret | No token in the file. | focus: 1
step: 3. Host | You do not write a real host. | focus: 2
step: 4. Graph | A closed listener is not a graph. | focus: 3
:::

Four mistakes are common. Calling a ramp of 0 normal. Putting a token in the plan. Writing a real Amazon host. Showing a graph while the listener is closed. None of these pass in this lesson. You check the json: users 20, ramp_seconds 10, started false, label lesson assumption. There is no host key. That is a good thing. If someone adds a host, you remove it until there is a team test environment, and there is not one here.

Assignment: a new json whose thread_group is search, with users 5, ramp_seconds 5, started false, and label lesson assumption. Do not write an Amazon product id. Do not send a request. In the example output write search, 5 users, 5 seconds, not started, and not Amazon traffic. Do not edit the old checkout file. The two plans are different questions.

## 3. Beside k6

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Beside k6
subtitle: Like Amazon showing a window and a script
nodes: Window | Code | Same | Ask
captions: jmeter | k6 | shape | team
pill: ok | focus
step: 1. Window | JMeter shows a plan. | focus: 0
step: 2. Code | k6 shows a script. | focus: 1
step: 3. Same | Both have users and time. | focus: 2
step: 4. Ask | The team picks one. | focus: 3
:::

### 3.1 Two tools

:::steps
title: Two tools
subtitle: Like Amazon and Two tools
nodes: Window | Code | Same | Ask
captions: jmeter | k6 | shape | team
pill: ok | focus
step: 1. Window | JMeter shows a plan. | focus: 0
step: 2. Code | k6 shows a script. | focus: 1
step: 3. Same | Both have users and time. | focus: 2
step: 4. Ask | The team picks one. | focus: 3
:::

People usually explain JMeter through a window. People usually explain k6 through code. The question is the same: how many virtual users, how long, and what check. A shop like Amazon might use one of them. You do not assume which. You know both shapes. This chapter has only the JMeter card. The next chapter will have k6 lines, and the binary still will not start. Do not fight about which is better. Say you can read both shapes and you do not start either one here.

The same shape does not mean the same number. The JMeter card has 20 users and 10 seconds. The k6 card will have 10 users and 30 seconds. Both are lesson assumptions. Do not call them one run. They do not become one Amazon load. Different file, different question. When you write a report, write the file name. Without the name, 20 and 10 get mixed.

### 3.2 Not started

:::steps
title: Not started
subtitle: Like Amazon and Not started
nodes: NoGUI | NoJar | Read | Say
captions: closed | missing | json | honest
pill: ok | focus
step: 1. NoGUI | The window does not open. | focus: 0
step: 2. NoJar | The jar is not here. | focus: 1
step: 3. Read | You read the json. | focus: 2
step: 4. Say | Say not started. | focus: 3
:::

JMeter will not start in this course build, including CI. Do not lie that a pipeline ran 20 users. A pipeline may have copied a file. It did not run the process. You have not seen an Amazon Jenkins. If you ever do, read the number with your eyes, not from memory. Here your eyes read json. started false is clear. Do not write SUCCESS from it. Success belongs to a run. There is no run here.

Tell a fresher to read three things from the file without a window. Users 20. Ramp 10. Started false. Then one line: not Amazon traffic. That is enough for this chapter. The next chapter brings the shape of a script. The process stays off there too. You will remember the two pages apart because the numbers differ.

## 4. What you say

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: What you say
subtitle: Like Amazon showing shape only
nodes: Group | Ramp | Off | Label
captions: 20 | 10s | false | lesson
pill: ok | focus
step: 1. Group | A thread group says the users. | focus: 0
step: 2. Ramp | The ramp spreads them. | focus: 1
step: 3. Off | The tool does not start. | focus: 2
step: 4. Label | 20 is an assumption. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Amazon and One minute
nodes: Group | Ramp | Off | Label
captions: 20 | 10s | false | lesson
pill: ok | focus
step: 1. Group | A thread group says the users. | focus: 0
step: 2. Ramp | The ramp spreads them. | focus: 1
step: 3. Off | The tool does not start. | focus: 2
step: 4. Label | 20 is an assumption. | focus: 3
:::

One minute: a JMeter thread group holds users and a ramp. A sampler is the shape of a request, and it is not sent. The listener is closed. This lesson has 20 users and 10 seconds, not Amazon traffic. The file says started false. You do not open a window. That is enough. You do not show a host or a token.

If they ask how many orders happened, say these are users, not orders. There are 20 scripts, not 20 purchases. Amazon sales do not come out of this number. That is the wrong question for this file. The right question is how many virtual users, what ramp, and what label. You answer that.

### 4.2 Remember

:::steps
title: Remember
subtitle: Like Amazon and Remember
nodes: Three | No | Label | Next
captions: parts | network | assumption | k6
pill: ok | focus
step: 1. Three | Group, sampler, listener. | focus: 0
step: 2. No | The request was not sent. | focus: 1
step: 3. Label | Write lesson assumption. | focus: 2
step: 4. Next | k6 is the next shape. | focus: 3
:::

Four lines. Thread group, sampler, listener. The request did not go onto the network. 20 and 10 seconds are lesson assumptions. k6 is the next chapter, with different numbers. Amazon is the story. The window stays closed. That is all. You can show the json and stop. Do not add an extra server.

The next page is a script, not a window. There you will say VU and duration. 10 and 30 seconds. Do not merge those with this 20 and 10. Both are assumptions and they live in different files. Swiggy will be the story on that page. Amazon is the story on this page. Changing the company does not make the traffic true.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Amazon running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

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


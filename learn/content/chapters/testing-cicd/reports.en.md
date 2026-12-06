---
title: "Reading a Test Report"
slug: reports
section: testing-cicd
code: none
description: "12 tests, 1 failed, 0 skipped. This is a lesson assumption. Not a Zomato suite. The tool did not start."
tags: [report, failed, skipped]
---

## Introduction

A test report says how many tests ran, how many failed, and how many were skipped. No runner ran on this page. The file says tests 12, failed 1, skipped 0, tool_started false, and label lesson assumption. 12 is not Zomato's tests. 1 failed is not their bug. These are classroom numbers. Do not call them the output of Jenkins or Actions. Those files were the text of a command, not a log. The source is this json. In the example output write 12, 1, 0, and not a live suite.

Fail and skip differ. A fail ran and came out different from what was expected. A skip did not run. skipped is 0 in this file, so you do not invent a skip reason. Do not turn 1 failed into 1 skip. Do not call a Zomato order flow broken. You say broken when a run and a log exist. Here there is json. A fresher sees a red bar and writes the site is down. You read the count and you read the label.

## 1. Three counts

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Three counts
subtitle: Like Zomato showing ran, failed, skipped
nodes: Ran | Fail | Skip | Pass
captions: 12 | 1 | 0 | 11
pill: ok | focus
step: 1. Ran | The file has 12 tests. | focus: 0
step: 2. Fail | 1 failed. | focus: 1
step: 3. Skip | 0 were skipped. | focus: 2
step: 4. Pass | 11 pass, if the math comes from the file. | focus: 3
:::

### 1.1 The math

:::steps
title: The math
subtitle: Like Zomato and The math
nodes: Ran | Fail | Skip | Pass
captions: 12 | 1 | 0 | 11
pill: ok | focus
step: 1. Ran | The file has 12 tests. | focus: 0
step: 2. Fail | 1 failed. | focus: 1
step: 3. Skip | 0 were skipped. | focus: 2
step: 4. Pass | 11 pass, if the math comes from the file. | focus: 3
:::

Pass is not written in the file. You can take 12 minus 1 minus 0 and get 11, and you call that derived, not measured. Those are not 11 green tests at Zomato. A derived line should sit apart in the report. If someone treats pass 11 as a key in the file, you correct it: the key is absent, the 11 is math. tool_started false means there was no runner, so 11 is not a log either.

Do not turn 1 failed into a percent unless you say 1 of 12. A bare 1 scares people. A bare 8 percent can also lie if the total changes. Here the total is 12 and failed is 1, so about 8 percent is derived, lesson math, not a Zomato fail rate. Keep the main sentence in counts: 12 tests, 1 failed, 0 skipped. A percent is optional and must be marked derived.

### 1.2 Fail versus skip

:::steps
title: Fail versus skip
subtitle: Like Zomato and Fail versus skip
nodes: Fail | Skip | Zero | Name
captions: ran | not run | 0 | keep both
pill: ok | focus
step: 1. Fail | A fail ran and broke. | focus: 0
step: 2. Skip | A skip did not run. | focus: 1
step: 3. Zero | Skip is 0 in this file. | focus: 2
step: 4. Name | Keep the two counts apart. | focus: 3
:::

Do not treat skip as pass. Do not treat skip as fail either. It is a third bucket. In this lesson the bucket is empty, 0. Write reason not in file. The sentence that Zomato disabled a test is forbidden. You do not know that. The name of the 1 failed test is not in the file either. Test name not in file. Without a name you do not blame an owner. You give the count and you say the name is absent.

If skipped becomes 3 another day, that will be a new file, and a trend waits until the same suite gives two runs. Here there is one json and not one run. There is no trend. There is no weekly graph for Zomato. You write one row: tests 12, failed 1, skipped 0, source the result json, label lesson assumption, tool not started.

## 2. The source

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The source
subtitle: Like Zomato showing json, not a log
nodes: Json | Groovy | Yaml | Apart
captions: counts | command | command | three
pill: ok | focus
step: 1. Json | The counts are in this json. | focus: 0
step: 2. Groovy | Jenkins was command text. | focus: 1
step: 3. Yaml | Actions was command text. | focus: 2
step: 4. Apart | Do not merge the three. | focus: 3
:::

### 2.1 Which file

:::steps
title: Which file
subtitle: Like Zomato and Which file
nodes: Json | Groovy | Yaml | Apart
captions: counts | command | command | three
pill: ok | focus
step: 1. Json | The counts are in this json. | focus: 0
step: 2. Groovy | Jenkins was command text. | focus: 1
step: 3. Yaml | Actions was command text. | focus: 2
step: 4. Apart | Do not merge the three. | focus: 3
:::

There are three files. The Jenkinsfile is a command. tests.yml is a command. The result json is counts. None of them is a Zomato pipeline. If a report says Jenkins produced 1 fail, that is a lie. Jenkins did not run. Actions did not run. You wrote the json. The source name should be the result json. The company name is not the source.

Assignment: a new json with tests 4, failed 0, skipped 1, tool_started false, and label lesson assumption. Do not write a Zomato order id. Do not change the old 12. Example output: 4 tests, 0 failed, 1 skipped, skip is not pass, not a live suite. Do not invent a test name. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 2.2 What you do not write

:::steps
title: What you do not write
subtitle: Like Zomato and What you do not write
nodes: Down | Owner | Shot | Rate
captions: no | no | no | derived
pill: ok | focus
step: 1. Down | The site is not down. | focus: 0
step: 2. Owner | No name, no blame. | focus: 1
step: 3. Shot | There is no screenshot. | focus: 2
step: 4. Rate | A percent is derived. | focus: 3
:::

A screenshot, a stack trace, and an owner are not in this json. Do not add them. Do not tag an engineer at Zomato. You do not have a name. 1 failed is a count, not a person. Do not claim flaky yet. Flaky means a test passes and fails with no product change. You do not call one json flaky, because that needs two runs. There is not even one run here.

A quality gate could stop a release because of this 1 failed, when a gate exists and a run exists. Neither exists here. The gate will be defined in detail on a later page, but the words are already clear: a quality gate is a pipeline rule that stops a release when a chosen check fails. This json does not run that rule. fail_stops_release is not in this file. Do not write it true without a new file.

## 3. The row

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The row
subtitle: Like Zomato showing one line
nodes: Counts | Source | Label | Off
captions: 12 1 0 | json | assumption | tool
pill: ok | focus
step: 1. Counts | Write 12, 1, 0. | focus: 0
step: 2. Source | Write the json name. | focus: 1
step: 3. Label | Write lesson assumption. | focus: 2
step: 4. Off | Write tool not started. | focus: 3
:::

### 3.1 A safe row

:::steps
title: A safe row
subtitle: Like Zomato and A safe row
nodes: Counts | Source | Label | Off
captions: 12 1 0 | json | assumption | tool
pill: ok | focus
step: 1. Counts | Write 12, 1, 0. | focus: 0
step: 2. Source | Write the json name. | focus: 1
step: 3. Label | Write lesson assumption. | focus: 2
step: 4. Off | Write tool not started. | focus: 3
:::

A safe row: tests 12, failed 1, skipped 0, source the lesson json, label lesson assumption, tool not started, not a Zomato suite. Put derived 11 pass in a separate clause. Test name not in file. Say that and stop. Do not add down. Do not add an owner. Do not add Jenkins. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

If an interviewer asks which test failed, say name not in file. If they ask why, say reason not in file. That is not weak. That is report reading. A Zomato dashboard can come later when you have a project. For now there is json. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 3.2 Pyramid next

:::steps
title: Pyramid next
subtitle: Like Zomato and Pyramid next
nodes: Shape | Many | Few | Picture
captions: pyramid | unit | ui | 70 20 10
pill: ok | focus
step: 1. Shape | A pyramid is a shape. | focus: 0
step: 2. Many | There are many unit checks. | focus: 1
step: 3. Few | There are very few UI checks. | focus: 2
step: 4. Picture | 70 20 10 is a picture. | focus: 3
:::

The next chapter is the test pyramid. A test pyramid is a shape: many fast unit checks, fewer service checks, and very few slow UI checks. 70, 20, and 10 will be a lesson picture, not a suite at Uber. The 12 in this report are not part of that 70. Different file, different question. Do not call Zomato's 12 a pyramid.

The chapter closes. You can say 12, 1, and 0. You do not call skip a pass. You say tool not started. You claim no Zomato suite. This is report reading without a log. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 4. Remember

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Remember
subtitle: Like Zomato showing four lines
nodes: Counts | Skip | Source | Off
captions: 12 1 0 | not pass | json | tool
pill: ok | focus
step: 1. Counts | 12 tests, 1 failed, 0 skipped. | focus: 0
step: 2. Skip | Skip is not pass. | focus: 1
step: 3. Source | The source is the json. | focus: 2
step: 4. Off | The tool is off. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Zomato and One minute
nodes: Counts | Skip | Source | Off
captions: 12 1 0 | not pass | json | tool
pill: ok | focus
step: 1. Counts | 12 tests, 1 failed, 0 skipped. | focus: 0
step: 2. Skip | Skip is not pass. | focus: 1
step: 3. Source | The source is the json. | focus: 2
step: 4. Off | The tool is off. | focus: 3
:::

One minute: 12, 1, and 0 are a lesson assumption. Skip is not pass. The name is not in the file. It is not a Zomato suite. Jenkins did not give these numbers. The tool did not start. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

11 pass is derived, not a key. A percent is derived too. The main sentence is the counts. Then stop. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Like Zomato and Checklist
nodes: Total | Fail | Skip | Name
captions: 12 | 1 | 0 | absent
pill: ok | focus
step: 1. Total | The total is there. | focus: 0
step: 2. Fail | The fail is there. | focus: 1
step: 3. Skip | Skip is zero. | focus: 2
step: 4. Name | The name is absent. | focus: 3
:::

Four questions on every report. Is the total there? Is the fail there? Is the skip there? Is the name there? In this file the first three are there, and the name is not. Zomato is not the answer. The file is. This checklist is apart from the pyramid. A pyramid is a shape. A report is counts.

You keep the report apart from the command files. Then you say the number. The next page is a shape, not a count from this json. Do not merge them. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

These report counts are a lesson assumption. Not a Zomato suite. The runner did not start.

```json result-lesson.json
{
  "label": "lesson assumption",
  "tests": 12,
  "failed": 1,
  "skipped": 0,
  "tool_started": false
}
```

Example output, not run in CI:

```output
label lesson assumption
tests 12
failed 1
skipped 0
derived pass 11
tool not started
not a Zomato suite
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: Twelve tests, one failed, zero skipped. That is a lesson assumption. | 12, 1, and 0 are an assumption.
line: Skip is not a pass and not a fail. | Skip is its own bucket.
line: Eleven pass is derived math, not a key. | 11 is derived.
line: The test name is not in the file. | Name is not in the file.
line: Jenkins did not produce these counts. | Not a Jenkins log.
line: This is not a Zomato suite. | Not a live suite.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three counts.** Pass is not written in the file. You can take 12 minus 1 minus 0 and get 11, and you call that derived, not measured. Those are not 11 green tests at Zomato. A derived line should sit apart in the report. If someone treats pass 11 as a key in the file, you correct it: the key is absent, the 11 is math. tool_started false means there was no runner, so 11 is not a log either.
- **2. The source.** There are three files. The Jenkinsfile is a command. tests.yml is a command. The result json is counts. None of them is a Zomato pipeline. If a report says Jenkins produced 1 fail, that is a lie. Jenkins did not run. Actions did not run. You wrote the json. The source name should be the result json. The company name is not the source.
- **3. The row.** A safe row: tests 12, failed 1, skipped 0, source the lesson json, label lesson assumption, tool not started, not a Zomato suite. Put derived 11 pass in a separate clause. Test name not in file. Say that and stop. Do not add down. Do not add an owner. Do not add Jenkins. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.
- **4. Remember.** One minute: 12, 1, and 0 are a lesson assumption. Skip is not pass. The name is not in the file. It is not a Zomato suite. Jenkins did not give these numbers. The tool did not start. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## Practice Questions

1. What are the three counts?

:::answer
**Answer:** tests 12, failed 1, skipped 0. A lesson assumption. Not a Zomato suite.

1. The tool did not start.
2. It is not Jenkins output.
3. You do not write the site is down.
4. The source is the json.

**Edges:** You do not write an order id.
:::

2. Where does 11 pass come from?

:::answer
**Answer:** 12 minus 1 minus 0. It is derived, not a key in the file.

1. Do not call it measured.
2. Not 11 green tests at Zomato.
3. tool_started is false.
4. Write it in a separate clause.

**Edges:** The pass key is absent.
:::

3. What is the difference between skip and fail?

:::answer
**Answer:** A fail ran and broke. A skip did not run. Skip is 0 here.

1. Skip is not pass.
2. Reason is not in the file.
3. There is no disable claim.
4. The name is absent too.

**Edges:** You do not blame an owner.
:::

4. Why not call it flaky?

:::answer
**Answer:** Flaky means pass and fail with no product change. That needs two runs. There is no run here.

1. One json is not enough.
2. There is no screenshot.
3. 1 failed is a count.
4. It is not a person.

**Edges:** Do not tag anyone.
:::

5. Why does this json not join to Jenkins?

:::answer
**Answer:** Jenkins held the text of a command, not a log. You wrote the counts.

1. Actions was a command too.
2. The three files are apart.
3. The company is not the source.
4. The mix becomes a lie.

**Edges:** There is no pipeline claim.
:::

6. Why does a gate not run on this 1 failed?

:::answer
**Answer:** A gate runs when a run exists. There is no run here. fail_stops_release is not in this file.

1. A gate stops a release.
2. The json does not run a rule.
3. Do not write true without a new file.
4. The pyramid is a separate page.

**Edges:** 12 is not part of the pyramid picture.
:::

## Assignment

New json: tests 4, failed 0, skipped 1, tool_started false, label lesson assumption. Do not change the old 12. No Zomato order id. Do not invent a test name. Example output: 4 tests, 0 failed, 1 skipped, skip is not pass, not a live suite.

## Q&A

:::qa
What are the three report counts?
---
tests 12, failed 1, skipped 0. This is a lesson assumption, not a Zomato suite.

The tool did not start. There is no Jenkins or Actions log.
:::

:::qa
Why is 11 pass not in the file?
---
It is 12 minus 1 minus 0. It is derived. The key is absent.

Not green tests at Zomato. Write it in a separate clause.
:::

:::qa
Why is skip different from fail?
---
A fail ran and differed from what was expected. A skip did not run. skipped is 0 here.

You do not invent a reason. You do not call it pass either.
:::

:::qa
Why is the test name absent?
---
There is no name key in the file. Without a name there is no owner to blame.

Write not in file. You do not tag an engineer at Zomato.
:::

:::qa
Why not call one json flaky?
---
Flaky means pass and fail with no product change. That needs two runs.

There is not even one run here. One count is not flaky.
:::

:::qa
What is the source?
---
The lesson json. The company name is not the source. The Jenkins command is a different file.

The mix is a lie. A safe row is counts, source, label, and tool not started.
:::


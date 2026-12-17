---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
description: "A JMeter plan is an XML file. The thread group holds 10 threads and a 5 second ramp, the sampler sends GET /cards/1, and the result file is result.jtl."
tags: ["jmeter", "sampler", "thread-group"]
code: none
template: concept
---

## Why it matters

A graph by itself does not say how many threads ran, which URL was requested, or which file kept the rows. Without the plan file you can attach 180 ms to any request. An interviewer asks for the thread group, the sampler, and the listener as separate parts, and also asks for the non-GUI command. Where you'll see this in a real job: `desk.jmx` lives in the repo, and the job runs that file from the CLI. This page does not start JMeter.

## Definition

A JMeter test plan is an XML file that holds the shape of a load test. The English name is test plan. The thread group holds the thread count and the ramp. The HTTP sampler writes one request. The result collector saves samples to a file. Tiny example: `num_threads` is 10, `ramp_time` is 5, the request is GET `https://example.com/cards/1`, and the file is `result.jtl`. 10, 5, and the later p95 are lesson numbers.

## How it works

### The CLI runs the plan without the window

The JMeter window is for writing the plan. A job cannot open that window, because a window waits for a person to click. That is why the command uses non-GUI mode. `-n` means the window stays closed. `-t desk.jmx` is the path of the plan file. `-l result.jtl` writes each sample row into that file. `-e -o report` builds an HTML report folder from that file. The four flags sit together because the run, the log, and the report are different jobs. If you pass only `-n -t`, the test can finish and leave nothing to read. The report folder is built from a jtl that already exists, so `-l` comes before `-e`.

```sh
jmeter -n -t desk.jmx -l result.jtl -e -o report
```

`desk.jmx` is the name in this lesson. You can name your own file, but the shape of the command stays the same. If the report folder already has files, JMeter refuses to overwrite that path. A job removes the old `report` folder before a new run. That detail comes from the flags, not from the colour of a graph.

### The thread group keeps count and ramp apart

`ThreadGroup.num_threads` is how many threads will do the work together. In this lesson that number is 10. 10 does not mean ten people. It means ten threads that run the same sampler. `ThreadGroup.ramp_time` is how many seconds those ten take to start. In this lesson that number is 5. The ramp exists because ten threads that start in the same millisecond turn the question into a spike, when you asked for a small steady load. Five seconds means a new thread arrives about every half second. The scheduler is false here, because duration is a different property and this fragment asks about count and ramp. 10 and 5 are lesson numbers, not a company's traffic.

The loop here runs once. One loop is enough because the question in this chapter is the shape of the request, not an hour-long hold. If loops is a huge number instead of 1, the samples climb far past 10 and the summary means something else. You change the loop when you mean to change the question.

### The sampler writes the URL in four parts

The HTTP sampler is one request. JMeter does not keep the URL as one long string. Protocol, domain, path, and method are separate properties, because the report should be able to say which part changed. In this fragment the protocol is `https`, the domain is `example.com`, the path is `/cards/1`, and the method is `GET`. GET is the method because the test reads a card and does not create one. Leave the path empty and a row still gets saved, but later you cannot tell whether the call asked for the home page or the card. The domain is separate so you can keep the path and change the host. `example.com` is the lesson host. You write your own host later. The sampler does not decide the response time. Time arrives with the sample, after the shape of the request.

### The result collector does not leave the row as a memory

The result collector does not send the request. It writes each sample row into `result.jtl`. Keep the `-l` name and the collector filename the same, or one command writes one file and the collector writes another. The HTML report reads that jtl. Without a collector or without `-l`, the run can finish and leave you with a feeling that it was fast. A feeling changes for every reader. The file stays. The older name listener is this same job: save the result. In this fragment the class is `ResultCollector` and the test name is `Summary`. A graph is useful after the rows are already in a file.

| | Thread group | HTTP sampler | Result collector |
| --- | --- | --- | --- |
| What it is | Thread count and ramp | One HTTP request | The sample file |
| Syntax | `num_threads` 10, `ramp_time` 5 | GET `https://example.com/cards/1` | `filename` `result.jtl` |
| When to use | You are writing the size of the question | You are writing which URL it is | You need the rows later |
| Speed or memory | It does not send the request | One path, one method | It keeps rows, it does not send |
| Common pitfall | Calling 10 a company's traffic | Leaving the path empty | Calling the run a pass from memory |

Keep all three, because the count, the request, and the saved rows are different jobs. If one is missing, the report's question stays incomplete.

The lesson summary is 10 samples, 0 errors, p95 180 ms. It is not a measurement from a company. 180 ms is a number so you can learn the column name. p95 means 95 percent of these lesson samples took 180 ms or less. The line does not say every thread waited 180. Errors 0 means no sample failed in this lesson row. Time and errors are separate columns. Do not fold both into the one word fast.

## Example

The plan fragment is below. The thread group comes first, the sampler sits in its hash tree, and the collector in that same tree names the result file. You can paste these elements under the test plan in `desk.jmx`.

```xml
<ThreadGroup guiclass="ThreadGroupGui" testclass="ThreadGroup" testname="Readers">
  <stringProp name="ThreadGroup.num_threads">10</stringProp>
  <stringProp name="ThreadGroup.ramp_time">5</stringProp>
  <boolProp name="ThreadGroup.scheduler">false</boolProp>
</ThreadGroup>
<hashTree>
  <HTTPSamplerProxy guiclass="HttpTestSampleGui" testclass="HTTPSamplerProxy" testname="Get card">
    <stringProp name="HTTPSampler.domain">example.com</stringProp>
    <stringProp name="HTTPSampler.protocol">https</stringProp>
    <stringProp name="HTTPSampler.path">/cards/1</stringProp>
    <stringProp name="HTTPSampler.method">GET</stringProp>
  </HTTPSamplerProxy>
  <hashTree/>
  <ResultCollector guiclass="SummaryReport" testclass="ResultCollector" testname="Summary">
    <stringProp name="filename">result.jtl</stringProp>
  </ResultCollector>
  <hashTree/>
</hashTree>
```

`num_threads` 10 is the lesson count. `ramp_time` 5 is the lesson seconds. The path `/cards/1` asks for card number 1. The collector writes `result.jtl`, the same name the `-l` flag uses.

The summary below is a lesson sample. Guess how many errors it shows.

```output
summary = 10 samples, 0 errors, p95 180 ms
```

There are 10 samples, because the lesson has 10 threads and one loop. Errors are 0. p95 is 180 ms. All three numbers belong to the lesson summary. Do not call them a week of results from a company dashboard. The flags `-e -o report` build a folder from this jtl.

Try it yourself. Set the ramp time to 0 and leave the threads at 10. Which question does that become?

:::answer
Ten threads start in the same instant. The question starts to look like a spike, even though the path is still `/cards/1`. Ramp 5 is a separate property so the start stays gradual. 0 and 5 are both lesson numbers.
:::

## Common mistakes

- Keeping only a screenshot of the window and leaving `desk.jmx` out of the repo.
- Calling `num_threads` 10 a company's live traffic.
- Leaving the sampler path empty, so the row cannot say that a card was requested.
- Giving `-l` one name and the collector `filename` another name.
- Calling p95 180 ms the wait of every user. It is the percentile in the lesson summary.

## Summary

- **Command.** `jmeter -n -t desk.jmx -l result.jtl -e -o report` runs the plan and builds the report folder.
- **Thread group.** `num_threads` is 10 and `ramp_time` is 5. Both are lesson numbers.
- **Sampler.** GET `https://example.com/cards/1` is written as protocol, domain, path, and method.
- **Collector.** `ResultCollector` writes rows to `result.jtl`, so the report has a file.
- **Lesson summary.** 10 samples, 0 errors, and p95 180 ms are a lesson sample, not a company measurement.

The next chapter is k6. There a script keeps `vus` and `duration` in options and runs with `k6 run script.js`.

## Practice

1. In `jmeter -n -t desk.jmx -l result.jtl -e -o report`, what do `-n`, `-l`, and `-e -o` each do?

:::answer
`-n` runs without the window. `-t` is the plan file `desk.jmx`. `-l` writes samples to `result.jtl`. `-e -o report` builds an HTML report folder from that file. Without `-l` the report has no rows. The summary of 10 samples is a lesson sample.
:::

2. Why is `ramp_time` 5 in the thread group when `num_threads` is already 10?

:::answer
10 is the count of threads. 5 is how many seconds those threads take to start. Without a ramp, ten threads begin in one instant and the question can become a spike. Both are lesson numbers. The sampler is still GET `/cards/1`.
:::

## Interview Q&A

:::qa
What are the three parts of a JMeter plan, and what is the command?
---
The thread group holds the thread count and the ramp. The HTTP sampler is one request, GET https://example.com/cards/1 in this lesson. The result collector writes rows to result.jtl. The command is jmeter -n -t desk.jmx -l result.jtl -e -o report. The flag -n keeps the window closed so a job can run the same file.
:::

:::qa
What do num_threads 10 and ramp_time 5 mean?
---
10 is ten threads, not ten people. 5 is the number of seconds those threads take to start, so they do not all wake in one millisecond. Both numbers belong to this lesson. Do not call them a measurement of a company's traffic. The sampler is separate, and it writes the URL.
:::

:::qa
Why do you not leave the sampler path empty?
---
The path says which card was requested. On an empty path the home page and /cards/1 look the same, and the saved row is later read as the wrong question. In this fragment the path is /cards/1, the method is GET, and the domain is example.com. Protocol https is its own property because JMeter builds the URL from parts.
:::

:::qa
Why does the result collector not send the request?
---
The collector's job is to keep the sample row in a file. The HTTP sampler sends the request. If the collector also sent requests, you could not say where the time came from. result.jtl is the file that both the -l flag and the HTML report read. Without that file, 180 ms stays only a memory.
:::

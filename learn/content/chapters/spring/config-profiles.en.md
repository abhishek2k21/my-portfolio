---
title: "Config and profiles"
slug: config-profiles
section: spring
description: "Learn config and profiles by tracing order 12 and amount 100 across dev and prod settings."
tags: [config, profiles, environment]
---

## Introduction

Config and profiles is a rule you should be able to say out loud in a backend interview. Config is the set of values that live outside the code, and a profile is the name of the value set that is active for one environment. A picture that helps: the lock is the same shape, but the house key and the office key stay in different pockets. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Binding properties, Profiles, Environment override, and Secrets. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: committing a prod password into git is the biggest config bug. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Binding properties

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Binding properties
subtitle: Like Paytm showing tax for order 12 coming from a file
nodes: File | Key | Field
captions: text | tax | int 5
pill: ok | focus
step: 1. File | Put order 12 and amount 100 on the node File. A properties file is text. The key name must match the field in code, or the value goes nowhere. | focus: 0
step: 2. Key | Move to Key and run the sample. For order 12, tax=5 applies 5 percent to amount 100. | focus: 1
step: 3. Field | On the last node Field, check the boundary. A mistyped key can be ignored and tax stays 0, so check required keys at startup. | focus: 2
:::

Learn the rule by executing it once. A property is a key and a value. Binding converts that string into the field type and fills the object. The execution is small on purpose: order 12, amount 100. For order 12 the tax key binds as 5, and tax on amount 100 becomes 5. After that execution, Binding properties is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A wrong type, such as text where a tax number is required, should fail at startup. If you describe only the green case, a reviewer will ask what Binding properties does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Key and value

:::steps
title: Key and value
subtitle: Like Paytm and Key and value
nodes: File | Key | Field
captions: text | tax | int 5
pill: ok | focus
step: 1. File | Put order 12 and amount 100 on the node File. A properties file is text. The key name must match the field in code, or the value goes nowhere. | focus: 0
step: 2. Key | Move to Key and run the sample. For order 12, tax=5 applies 5 percent to amount 100. | focus: 1
step: 3. Field | On the last node Field, check the boundary. A mistyped key can be ignored and tax stays 0, so check required keys at startup. | focus: 2
:::

Key and value means this in plain words. A properties file is text. The key name must match the field in code, or the value goes nowhere. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For order 12, tax=5 applies 5 percent to amount 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Key and value is the case people skip. A mistyped key can be ignored and tax stays 0, so check required keys at startup. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Type conversion

:::steps
title: Type conversion
subtitle: Like Paytm and Type conversion
nodes: Text | Number | Use
captions: 5 as chars | int 5 | tax math
pill: ok | focus
step: 1. Text | Put order 12 and amount 100 on the node Text. Conversion means turning the string 5 into the int 5 so you can multiply with it. | focus: 0
step: 2. Number | Move to Number and run the sample. Order 12 multiplies amount 100 by the int tax 5 and gets 5, not a string join that would look like 1005. | focus: 1
step: 3. Use | On the last node Use, check the boundary. Converting an empty string to a number fails. Do not quietly turn that into a default of 0. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 multiplies amount 100 by the int tax 5 and gets 5, not a string join that would look like 1005. Call this part Type conversion. Conversion means turning the string 5 into the int 5 so you can multiply with it. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Converting an empty string to a number fails. Do not quietly turn that into a default of 0. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Type conversion unfinished if you skip that line.

This program shows Type conversion with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java TaxBind.java run
public class TaxBind {
    public static void main(String[] args) {
        // concept-model binds tax 5 and applies it to amount 100
        int taxPercent = 5;
        int amount = 100;
        int tax = amount * taxPercent / 100;
        System.out.println("order 12 tax " + tax);
    }
}
```

**Expected output**

```output
order 12 tax 5
```

## 2. Profiles

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Profiles
subtitle: Like Paytm showing order 12 choosing the dev file
nodes: Name | File | Url
captions: dev | application-dev | db-dev
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. application-dev and application-prod are different files. The active profile lays one of them on top. | focus: 0
step: 2. File | Move to File and run the sample. Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url. | focus: 1
step: 3. Url | On the last node Url, check the boundary. When both files contain the same key, the profile value wins, not the base file. | focus: 2
:::

Hold the helper story to one order. A profile is a name, such as dev or prod, that activates a different property file. Do the arithmetic or the status check out loud. When the profile is dev, order 12 uses db-dev and amount 100 stays on the local database. That concrete line is the whole point of studying Profiles with amount 100.

Before you close the page, say the break without looking. If no active profile is set, the wrong file, often the default, runs with the wrong host. Then say the success sample again: order 12, amount 100, under the name Profiles. If either sentence is missing, the revision is not done.

### 2.1 Dev and prod files

:::steps
title: Dev and prod files
subtitle: Like Paytm and Dev and prod files
nodes: Name | File | Url
captions: dev | application-dev | db-dev
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. application-dev and application-prod are different files. The active profile lays one of them on top. | focus: 0
step: 2. File | Move to File and run the sample. Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url. | focus: 1
step: 3. Url | On the last node Url, check the boundary. When both files contain the same key, the profile value wins, not the base file. | focus: 2
:::

Read this as a bug you want to prevent. application-dev and application-prod are different files. The active profile lays one of them on top. The safe walk uses order 12 and amount 100. Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url. That is Dev and prod files with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. When both files contain the same key, the profile value wins, not the base file. Keep amount 100 as the good input for Dev and prod files, then show the input that must not follow the same branch. That pair is the answer.

This program shows Dev and prod files with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java ProfilePick.java run
public class ProfilePick {
    public static void main(String[] args) {
        // concept-model picks db-dev unless the profile name is prod
        String profile = "dev";
        String url = profile.equals("prod") ? "db-prod" : "db-dev";
        System.out.println(profile + " " + url + " order 12 amount 100");
    }
}
```

**Expected output**

```output
dev db-dev order 12 amount 100
```

### 2.2 Active profile flag

:::steps
title: Active profile flag
subtitle: Like Paytm and Active profile flag
nodes: Flag | Boot | Pick
captions: name given | reads it | one file
pill: ok | focus
step: 1. Flag | Put order 12 and amount 100 on the node Flag. The active profile is a flag given when the process starts, not an if statement buried in business code. | focus: 0
step: 2. Boot | Move to Boot and run the sample. Order 12 uses db-dev when the flag is dev, and amount 100 follows that same choice. | focus: 1
step: 3. Pick | On the last node Pick, check the boundary. Hard-coding the profile name in code sticks both the test run and prod on one file. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Order 12 uses db-dev when the flag is dev, and amount 100 follows that same choice. On the right write the name Active profile flag. The active profile is a flag given when the process starts, not an if statement buried in business code. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Hard-coding the profile name in code sticks both the test run and prod on one file. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Active profile flag.

## 3. Environment override

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Environment override
subtitle: Like Paytm showing the port for order 12 coming from the environment
nodes: File | Env | Winner
captions: tax 0 | tax 5 | 5 wins
pill: ok | focus
step: 1. File | Put order 12 and amount 100 on the node File. An override means the environment value for the same key replaces the file value. | focus: 0
step: 2. Env | Move to Env and run the sample. If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100. | focus: 1
step: 3. Winner | On the last node Winner, check the boundary. A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If the TAX environment value for order 12 is 5, tax on amount 100 is 5 even when the file says something else. Call this part Environment override. An environment variable overrides a property. What is set outside the process sits above the file. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A missing required environment value should stop the app at startup, not on the first request. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Environment override unfinished if you skip that line.

### 3.1 Env above the file

:::steps
title: Env above the file
subtitle: Like Paytm and Env above the file
nodes: File | Env | Winner
captions: tax 0 | tax 5 | 5 wins
pill: ok | focus
step: 1. File | Put order 12 and amount 100 on the node File. An override means the environment value for the same key replaces the file value. | focus: 0
step: 2. Env | Move to Env and run the sample. If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100. | focus: 1
step: 3. Winner | On the last node Winner, check the boundary. A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays. | focus: 2
:::

A reviewer asks what Env above the file changes for a single request. An override means the environment value for the same key replaces the file value. You answer with the sample, not with a diagram full of arrows. If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Env above the file. Then apply this break: A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays. Both checks belong in the spoken answer.

### 3.2 Missing environment value

:::steps
title: Missing environment value
subtitle: Like Paytm and Missing environment value
nodes: Required | Empty | Stop
captions: must exist | blank | no traffic
pill: ok | focus
step: 1. Required | Put order 12 and amount 100 on the node Required. When required config is missing, startup should fail, or the app takes traffic with a wrong default. | focus: 0
step: 2. Empty | Move to Empty and run the sample. Order 12 should apply tax to amount 100 only when TAX is present, and it should refuse to start when TAX is blank. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. An empty string and a missing key are different. Do not treat an empty string as a valid zero. | focus: 2
:::

Learn the rule by executing it once. When required config is missing, startup should fail, or the app takes traffic with a wrong default. The execution is small on purpose: order 12, amount 100. Order 12 should apply tax to amount 100 only when TAX is present, and it should refuse to start when TAX is blank. After that execution, Missing environment value is a thing you did, not a heading you memorised.

The failure mode is part of the feature. An empty string and a missing key are different. Do not treat an empty string as a valid zero. If you describe only the green case, a reviewer will ask what Missing environment value does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Secrets

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Secrets
subtitle: Like Paytm showing the password for order 12 kept out of git
nodes: Repo | Example | Real
captions: public history | fake value | outside
pill: ok | focus
step: 1. Repo | Put order 12 and amount 100 on the node Repo. What enters git once stays in history. Stop writing passwords there. | focus: 0
step: 2. Example | Move to Example and run the sample. Keep the example password for order 12 as changeme, and keep the prod secret that protects amount 100 in the environment. | focus: 1
step: 3. Real | On the last node Real, check the boundary. Deleting the password from the file later is not enough, because an old commit still shows it. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. A local run of order 12 can use a default password, but the prod run that handles amount 100 takes the password from the environment. On the right write the name Secrets. A secret is a value that causes harm if it leaks, such as a password or a token. It must not live in git. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you write a real password into the example file, it gets committed. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Secrets. Keep the name Secrets tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 No password in git

:::steps
title: No password in git
subtitle: Like Paytm and No password in git
nodes: Repo | Example | Real
captions: public history | fake value | outside
pill: ok | focus
step: 1. Repo | Put order 12 and amount 100 on the node Repo. What enters git once stays in history. Stop writing passwords there. | focus: 0
step: 2. Example | Move to Example and run the sample. Keep the example password for order 12 as changeme, and keep the prod secret that protects amount 100 in the environment. | focus: 1
step: 3. Real | On the last node Real, check the boundary. Deleting the password from the file later is not enough, because an old commit still shows it. | focus: 2
:::

Separate the word from the effect. The word is No password in git. The effect on the sample is next. What enters git once stays in history. Stop writing passwords there. Keep the example password for order 12 as changeme, and keep the prod secret that protects amount 100 in the environment. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Deleting the password from the file later is not enough, because an old commit still shows it. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that No password in git must handle.

### 4.2 Local default versus prod

:::steps
title: Local default versus prod
subtitle: Like Paytm and Local default versus prod
nodes: Local | Prod | Source
captions: harmless default | real secret | env or vault
pill: ok | focus
step: 1. Local | Put order 12 and amount 100 on the node Local. A local default is only for a developer machine. Do not give production that same default. | focus: 0
step: 2. Prod | Move to Prod and run the sample. Locally, order 12 can send amount 100 to a fake gateway, while prod uses a different secret for the real gateway. | focus: 1
step: 3. Source | On the last node Source, check the boundary. If the prod profile also uses the default password, anyone can guess it. | focus: 2
:::

Hold the helper story to one order. A local default is only for a developer machine. Do not give production that same default. Do the arithmetic or the status check out loud. Locally, order 12 can send amount 100 to a fake gateway, while prod uses a different secret for the real gateway. That concrete line is the whole point of studying Local default versus prod with amount 100.

Before you close the page, say the break without looking. If the prod profile also uses the default password, anyone can guess it. Then say the success sample again: order 12, amount 100, under the name Local default versus prod. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A properties file is text The key name must match the field. | A properties file is text. The key name must match the field in code, or the value goes nowhere.
line: Conversion means turning the string 5 into the int 5 so you. | Conversion means turning the string 5 into the int 5 so you can multiply with it.
line: application-dev and application-prod are different files The active profile lays one of. | application-dev and application-prod are different files. The active profile lays one of them on top.
line: The active profile is a flag given when the process starts, not. | The active profile is a flag given when the process starts, not an if statement buried in business code.
line: An override means the environment value for the same key replaces the. | An override means the environment value for the same key replaces the file value.
line: When required config is missing, startup should fail, or the app takes. | When required config is missing, startup should fail, or the app takes traffic with a wrong default.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Binding properties.** Key and value means this in plain words. A properties file is text. The key name must match the field in code, or the value goes nowhere. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For order 12, tax=5 applies 5 percent to amount 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Profiles.** Read this as a bug you want to prevent. application-dev and application-prod are different files. The active profile lays one of them on top. The safe walk uses order 12 and amount 100. Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url. That is Dev and prod files with the numbers still visible, not a definition floating alone.
- **3. Environment override.** A reviewer asks what Env above the file changes for a single request. An override means the environment value for the same key replaces the file value. You answer with the sample, not with a diagram full of arrows. If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Secrets.** Separate the word from the effect. The word is No password in git. The effect on the sample is next. What enters git once stays in history. Stop writing passwords there. Keep the example password for order 12 as changeme, and keep the prod secret that protects amount 100 in the environment. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Key and value using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A properties file is text. The key name must match the field in code, or the value goes nowhere. Sample: For order 12, tax=5 applies 5 percent to amount 100.

1. Write the inputs: order id 12 and amount 100. The node File holds that sample.
2. Apply the rule: A properties file is text. The key name must match the field in code, or the value goes nowhere.
3. Compute the sample result: For order 12, tax=5 applies 5 percent to amount 100.
4. After that, write the boundary: A mistyped key can be ignored and tax stays 0, so check required keys at startup.

**Edges:** Boundary: A mistyped key can be ignored and tax stays 0, so check required keys at startup. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Type conversion. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Conversion means turning the string 5 into the int 5 so you can multiply with it. Sample: Order 12 multiplies amount 100 by the int tax 5 and gets 5, not a string join that would look like 1005.

1. Write the inputs: order id 12 and amount 100. The node Text holds that sample.
2. Apply the rule: Conversion means turning the string 5 into the int 5 so you can multiply with it.
3. Compute the sample result: Order 12 multiplies amount 100 by the int tax 5 and gets 5, not a string join that would look like 1005.
4. After that, write the boundary: Converting an empty string to a number fails. Do not quietly turn that into a default of 0.

**Edges:** Boundary: Converting an empty string to a number fails. Do not quietly turn that into a default of 0. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Dev and prod files change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: application-dev and application-prod are different files. The active profile lays one of them on top. Sample: Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: application-dev and application-prod are different files. The active profile lays one of them on top.
3. Compute the sample result: Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url.
4. After that, write the boundary: When both files contain the same key, the profile value wins, not the base file.

**Edges:** Boundary: When both files contain the same key, the profile value wins, not the base file. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Active profile flag by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The active profile is a flag given when the process starts, not an if statement buried in business code. Sample: Order 12 uses db-dev when the flag is dev, and amount 100 follows that same choice.

1. Write the inputs: order id 12 and amount 100. The node Flag holds that sample.
2. Apply the rule: The active profile is a flag given when the process starts, not an if statement buried in business code.
3. Compute the sample result: Order 12 uses db-dev when the flag is dev, and amount 100 follows that same choice.
4. After that, write the boundary: Hard-coding the profile name in code sticks both the test run and prod on one file.

**Edges:** Boundary: Hard-coding the profile name in code sticks both the test run and prod on one file. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Env above the file, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: An override means the environment value for the same key replaces the file value. Sample: If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100.

1. Write the inputs: order id 12 and amount 100. The node File holds that sample.
2. Apply the rule: An override means the environment value for the same key replaces the file value.
3. Compute the sample result: If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100.
4. After that, write the boundary: A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays.

**Edges:** Boundary: A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Missing environment value to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: When required config is missing, startup should fail, or the app takes traffic with a wrong default. Sample: Order 12 should apply tax to amount 100 only when TAX is present, and it should refuse to start when TAX is blank.

1. Write the inputs: order id 12 and amount 100. The node Required holds that sample.
2. Apply the rule: When required config is missing, startup should fail, or the app takes traffic with a wrong default.
3. Compute the sample result: Order 12 should apply tax to amount 100 only when TAX is present, and it should refuse to start when TAX is blank.
4. After that, write the boundary: An empty string and a missing key are different. Do not treat an empty string as a valid zero.

**Edges:** Boundary: An empty string and a missing key are different. Do not treat an empty string as a valid zero. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Config and profiles. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Paytm.

## Q&A

:::qa
What is Dev and prod files, in one definition a fresher can repeat?
---
application-dev and application-prod are different files. The active profile lays one of them on top. The sample for this answer is order 12 with amount 100. Order 12 with the dev profile chooses db-dev, and amount 100 goes to that url. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. When both files contain the same key, the profile value wins, not the base file. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Active profile flag on order 12 with amount 100?
---
The active profile is a flag given when the process starts, not an if statement buried in business code. The sample for this answer is order 12 with amount 100. Order 12 uses db-dev when the flag is dev, and amount 100 follows that same choice. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Hard-coding the profile name in code sticks both the test run and prod on one file. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Env above the file?
---
An override means the environment value for the same key replaces the file value. The sample for this answer is order 12 with amount 100. If the file says tax 0 and the environment says 5, order 12 applies tax 5 to amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A wrong environment name, TAXES instead of TAX, does not override, and the old file value stays. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Missing environment value?
---
When required config is missing, startup should fail, or the app takes traffic with a wrong default. The sample for this answer is order 12 with amount 100. Order 12 should apply tax to amount 100 only when TAX is present, and it should refuse to start when TAX is blank. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An empty string and a missing key are different. Do not treat an empty string as a valid zero. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Key and value?
---
A properties file is text. The key name must match the field in code, or the value goes nowhere. The sample for this answer is order 12 with amount 100. For order 12, tax=5 applies 5 percent to amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A mistyped key can be ignored and tax stays 0, so check required keys at startup. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Type conversion, and why those numbers?
---
Conversion means turning the string 5 into the int 5 so you can multiply with it. The sample for this answer is order 12 with amount 100. Order 12 multiplies amount 100 by the int tax 5 and gets 5, not a string join that would look like 1005. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Converting an empty string to a number fails. Do not quietly turn that into a default of 0. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::


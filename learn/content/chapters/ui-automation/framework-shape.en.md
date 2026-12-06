---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "Tests, pages, data, and config are separate folders. A url lives in config, a user in data, and a locator in pages."
tags: [framework, folders, config]
---

## Introduction

The shape of a framework is four folders: tests, pages, data, and config. Tests keep only the call and the expected result. Pages keep the locator and the wait. Data keeps rows, such as size S and price 100. Config keeps a url and a timeout, not a password. FolderMap prints those four as ok. ConfigSplit says a url lives in config, a user in data, and a locator in pages. This is not a private repo from Myntra. It is a classroom layout. No file is created on disk. The program only prints names. The concept-model comment is there because no real test runner is executing.

A fresher writes everything in one file. Tomorrow that file is hard for someone else to read. The split exists so a button change edits pages, a user change edits data, and a host change edits config. The test stays still until the expected result changes. On a catalogue like Myntra, size and url are different things. Do not merge them into one constant. The program prints that decision. Match the output to your folder tree. The tree is imaginary for now. The names are real.

## 1. Four names

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Four names
subtitle: Like Myntra showing the job of each folder
nodes: Tests | Pages | Data | Config
captions: call | locator | row | url
pill: ok | focus
step: 1. Tests | Tests keep the action and the expected result. | focus: 0
step: 2. Pages | Pages keep the locator and the wait. | focus: 1
step: 3. Data | Data keeps size and price. | focus: 2
step: 4. Config | Config keeps the url. | focus: 3
:::

### 1.1 Who keeps what

:::steps
title: Who keeps what
subtitle: Like Myntra and Who keeps what
nodes: Tests | Pages | Data | Config
captions: call | locator | row | url
pill: ok | focus
step: 1. Tests | Tests keep the action and the expected result. | focus: 0
step: 2. Pages | Pages keep the locator and the wait. | focus: 1
step: 3. Data | Data keeps size and price. | focus: 2
step: 4. Config | Config keeps the url. | focus: 3
:::

FolderMap prints four lines: tests ok, pages ok, data ok, and config ok. Each line is a promise about a folder. tests ok means no css string lives there. pages ok means no user password lives there. data ok means no host name lives there. config ok means no locator lives there. A repo like Myntra can have more folders, such as reports. You can add them later. Start with four. Do not start with five empty folders. Each folder should answer one question: what kind of change will edit this file?

The answer to the question is the type of change. A button id change edits pages. A new size edits data. A staging host edits config. An expected text change edits tests. If one change touches two folders, the split is wrong. On a catalogue like Myntra the size chip is a locator in pages and the value S is data. Those are two edits. The program prints the folders apart so you do not stuff one into another. Nothing runs mkdir. Draw the tree in a notebook. Use the names the program printed.

Four framework folders print: tests, pages, data, and config. Nothing is created on disk.

```java FolderMap.java run
public class FolderMap {
    public static void main(String[] args) {
        // concept-model
        String[] folders = {"tests", "pages", "data", "config"};
        for (String folder : folders) {
            System.out.println(folder + " ok");
        }
    }
}
```

**Expected output**

```output
tests ok
pages ok
data ok
config ok
```

### 1.2 Where a thing goes

:::steps
title: Where a thing goes
subtitle: Like Myntra and Where a thing goes
nodes: Url | User | Locator | Test
captions: config | data | pages | tests
pill: ok | focus
step: 1. Url | A url goes to config. | focus: 0
step: 2. User | A user goes to data. | focus: 1
step: 3. Locator | A locator goes to pages. | focus: 2
step: 4. Test | Anything else stays in tests. | focus: 3
:::

ConfigSplit prints three kinds: url config, user data, and locator pages. An unknown kind falls through to tests, because the test is the default home when you are unsure. Do not make that default the home of a secret. A password is not plain text in any folder. It stays in the team note. A login on a site like Myntra is not outside this rule. The classroom user is demo-buyer, with no password. A url can be a lesson host name, not production. Do not invent a real domain and drop it into config.

If the timeout lives in config and is also hard-coded in the test, there are two truths. Keep one. The config value wins because a test should not change when the environment changes. The lesson limit of 1000 ms can be one key in config. Do not write that number inside the test. There is no claim about a real Myntra timeout. 1000 is the classroom value from the wait chapter. The program does not know a timeout kind yet. In the assignment you can make that kind return config, in a new class. Do not edit the old file.

A url belongs in config, a user in data, and a locator in pages. The program says where the file should live.

```java ConfigSplit.java run
public class ConfigSplit {
    static String where(String kind) {
        if (kind.equals("url")) {
            return "config";
        }
        if (kind.equals("user")) {
            return "data";
        }
        if (kind.equals("locator")) {
            return "pages";
        }
        return "tests";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("url " + where("url"));
        System.out.println("user " + where("user"));
        System.out.println("locator " + where("locator"));
    }
}
```

**Expected output**

```output
url config
user data
locator pages
```

## 2. The rule of one file

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: The rule of one file
subtitle: Like Myntra showing one change touches one folder
nodes: Css | Pass | Host | Fix
captions: test | page | data | move
pill: ok | focus
step: 1. Css | CSS in a test is the wrong home. | focus: 0
step: 2. Pass | A password in a page is the wrong home. | focus: 1
step: 3. Host | A production host in data is wrong. | focus: 2
step: 4. Fix | Move it to the right folder. | focus: 3
:::

### 2.1 A misplaced thing

:::steps
title: A misplaced thing
subtitle: Like Myntra and A misplaced thing
nodes: Css | Pass | Host | Fix
captions: test | page | data | move
pill: ok | focus
step: 1. Css | CSS in a test is the wrong home. | focus: 0
step: 2. Pass | A password in a page is the wrong home. | focus: 1
step: 3. Host | A production host in data is wrong. | focus: 2
step: 4. Fix | Move it to the right folder. | focus: 3
:::

A misplace shows up when a small change touches many files. You left the locator in the test, so every test changed. Move it to pages. You left a password in the page class, so review showed a secret. Remove it. You left a production url in a data row, so a lesson row could hit a live site. Keep production out of config as a default. On a catalogue like Myntra that mistake is expensive. The same rule holds in the classroom. The program tells you the right home. Think of the file in that home.

The review question is: how many folders changed in this pull request, and why? If only data changed because you added size S, that is sound. If data and pages both changed without a new control, ask why. A team like Myntra would ask that. In the classroom you ask yourself. The four lines of FolderMap are your checklist. Do not leave a line empty if you cannot put anything in it. An empty folder confuses people. Remove it or put one example file in it whose name is true.

### 2.2 Names

:::steps
title: Names
subtitle: Like Myntra and Names
nodes: File | Class | Row | Key
captions: LoginPage | match | size | baseUrl
pill: ok | focus
step: 1. File | The file name is the screen or the task. | focus: 0
step: 2. Class | The public class matches the file. | focus: 1
step: 3. Row | A data row is named by the value. | focus: 2
step: 4. Key | A config key has a clear name. | focus: 3
:::

LoginPage.java lives in pages. The class name is LoginPage. A data file can be sizes for the lesson, not a real catalogue export. Config keys can be baseUrl and timeoutMs. The baseUrl value is a lesson host, not a production domain. Do not write a real Myntra domain here. Take a name like example.com only when you know it is not yours. Better: call the baseUrl a lesson host and let the program print only the folder. ConfigSplit does that. It does not print the url value. It prints the home.

Name the test file after the behaviour. cart-shows-size-s is sound. test1 is weak. The case-quality rule now applies to the file. On a listing like Myntra, size S is a real behaviour for the lesson. The file name should say it. The expected result inside should say it too. If the name and the expected result disagree, the reader gets stuck. Framework shape works when the names are true. The right folder with a false name still loses you. You need both.

## 3. Secrets and hosts

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Secrets and hosts
subtitle: Like Myntra showing a password does not live in a folder
nodes: Pass | Card | Prod | Note
captions: no | no | no | team
pill: ok | focus
step: 1. Pass | A password is in none of the folders. | focus: 0
step: 2. Card | A real card is not in data. | focus: 1
step: 3. Prod | A production url is not the default. | focus: 2
step: 4. Note | The team note is the home of a secret. | focus: 3
:::

### 3.1 What stays outside

:::steps
title: What stays outside
subtitle: Like Myntra and What stays outside
nodes: Pass | Card | Prod | Note
captions: no | no | no | team
pill: ok | focus
step: 1. Pass | A password is in none of the folders. | focus: 0
step: 2. Card | A real card is not in data. | focus: 1
step: 3. Prod | A production url is not the default. | focus: 2
step: 4. Note | The team note is the home of a secret. | focus: 3
:::

Putting a secret inside the framework is the most expensive mistake. Git history does not forget it. In the classroom demo-buyer is enough. Do not write a password. Do not write a real card. On a checkout like Myntra this rule is daily. You claim no vault of theirs. You keep your file clean. ConfigSplit sends a user to data, and user means a name, not a secret. If you pass the kind password, it falls through to tests, which is worse. So do not make password a kind at all. Keep it outside the program.

Keep the host as a lesson. If you truly need a remote machine, that is a later course, not this one. The program in this chapter makes no network call. It prints folder names. A Myntra server is not the target here. You can write the words localhost or lesson-host in a config note. Do not open a URL in code. HttpURLConnection is out. A concept model does not open a network either. Remember that line. Framework shape is about files, not sockets.

### 3.2 An example tree

:::steps
title: An example tree
subtitle: Like Myntra and An example tree
nodes: Root | Four | One | Stop
captions: lesson | dirs | file | enough
pill: ok | focus
step: 1. Root | The root name is lesson-ui. | focus: 0
step: 2. Four | Four folders sit under it. | focus: 1
step: 3. One | Each folder holds one example. | focus: 2
step: 4. Stop | Nothing more for now. | focus: 3
:::

Keep the tree small. lesson-ui/tests, lesson-ui/pages, lesson-ui/data, lesson-ui/config. One file in each. Tests gets cart-shows-size-s. Pages gets DressPage. Data gets size S and price 100. Config gets baseUrl lesson-host and timeoutMs 1000. A real Myntra tree will be larger. Your first tree is this size. A larger tree waits until a second test arrives. Do not create reports, utils, helpers, common, and base in advance. Empty names do not make a design. FolderMap prints four oks for that reason. A fifth ok waits for a fifth question.

When a second test arrives, see what is shared. If only DressPage is shared, pages is enough. If you need a new helper, think about a folder then. A team like Myntra will have helpers. You do not copy them. You create them from need. This home comes before the flaky chapter. Flaky tests often come from the wrong folder: shared data hidden in tests, or a timeout hard-coded in the test. The right home reduces flaky runs. The next chapter is the causes. Fix the home first.

## 4. What you say

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: What you say
subtitle: Like Myntra showing four folders in one breath
nodes: Four | Change | Secret | Model
captions: names | one | out | print
pill: ok | focus
step: 1. Four | tests, pages, data, config. | focus: 0
step: 2. Change | One change, one folder. | focus: 1
step: 3. Secret | The password stays outside. | focus: 2
step: 4. Model | The program only prints names. | focus: 3
:::

### 4.1 The interview

:::steps
title: The interview
subtitle: Like Myntra and The interview
nodes: Four | Change | Secret | Model
captions: names | one | out | print
pill: ok | focus
step: 1. Four | tests, pages, data, config. | focus: 0
step: 2. Change | One change, one folder. | focus: 1
step: 3. Secret | The password stays outside. | focus: 2
step: 4. Model | The program only prints names. | focus: 3
:::

The interview line: you split tests, pages, data, and config so one kind of change touches one folder. Locators live in pages, rows in data, the host in config, and the expected result in tests. Passwords stay out. This is a classroom layout, not a Myntra repo. Then say the three lines from ConfigSplit. That is enough. The whiteboard diagram is four boxes. Do not draw twenty. A small tree shows control. A large tree shows copying.

If they ask which runner you use, say no runner executed in this chapter. You print the folder names. In a real project the team's runner will arrive, JUnit or TestNG, modeled in the next track. You claim no Myntra pipeline. You lock the shape first. A runner without a shape is a button that executes the wrong files. With a shape, the runner is useful. That is the order.

### 4.2 Today's tree

:::steps
title: Today's tree
subtitle: Like Myntra and Today's tree
nodes: Draw | Place | Check | Stop
captions: four | files | one | done
pill: ok | focus
step: 1. Draw | Write the four folders. | focus: 0
step: 2. Place | Put one file name in each. | focus: 1
step: 3. Check | Think of one change and one folder. | focus: 2
step: 4. Stop | Do not write a password. | focus: 3
:::

Draw the tree from above in your notebook today. Then write one change: size M was added. Only the data file changes. A second change: the cart button id changed. Only pages changes. A third: the lesson host changed. Only config. If you feel two files must change, look at the split again. There is no real Myntra pull request here. Your thinking is the work. Run the program and match four oks and three homes. Then stop. Do not add more folders.

The next chapter is flaky tests. Timing, animation, and shared data live there. Shared data often happens because the test hid a row instead of using the data folder. Today's shape reduces that bug. On a site like Myntra a shared coupon can become flaky. You will see that in the next program. First know that the home is right. Framework shape feels boring, and many bugs stop here. Boring is fine.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I keep tests, pages, data, and config apart. | Four folders stay apart.
line: A locator lives in pages. A row lives in data. | Locator in pages. Row in data.
line: The password stays out of the repo. | The password stays out of the repo.
line: One change should touch one folder. | One change, one folder.
line: I will not open a network connection from config. | No network from config.
line: An empty folder is not a design. | An empty folder is not a design.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four names.** FolderMap prints four lines: tests ok, pages ok, data ok, and config ok. Each line is a promise about a folder. tests ok means no css string lives there. pages ok means no user password lives there. data ok means no host name lives there. config ok means no locator lives there. A repo like Myntra can have more folders, such as reports. You can add them later. Start with four. Do not start with five empty folders. Each folder should answer one question: what kind of change will edit this file?
- **2. The rule of one file.** A misplace shows up when a small change touches many files. You left the locator in the test, so every test changed. Move it to pages. You left a password in the page class, so review showed a secret. Remove it. You left a production url in a data row, so a lesson row could hit a live site. Keep production out of config as a default. On a catalogue like Myntra that mistake is expensive. The same rule holds in the classroom. The program tells you the right home. Think of the file in that home.
- **3. Secrets and hosts.** Putting a secret inside the framework is the most expensive mistake. Git history does not forget it. In the classroom demo-buyer is enough. Do not write a password. Do not write a real card. On a checkout like Myntra this rule is daily. You claim no vault of theirs. You keep your file clean. ConfigSplit sends a user to data, and user means a name, not a secret. If you pass the kind password, it falls through to tests, which is worse. So do not make password a kind at all. Keep it outside the program.
- **4. What you say.** The interview line: you split tests, pages, data, and config so one kind of change touches one folder. Locators live in pages, rows in data, the host in config, and the expected result in tests. Passwords stay out. This is a classroom layout, not a Myntra repo. Then say the three lines from ConfigSplit. That is enough. The whiteboard diagram is four boxes. Do not draw twenty. A small tree shows control. A large tree shows copying.

## Practice Questions

1. Which four folders are there, and what lives in them?

:::answer
**Answer:** tests keep the expected result, pages keep the locator, data keeps rows, and config keeps the url. A password is in none of them.

1. FolderMap prints four oks.
2. One change touches one folder.
3. Do not start with empty extra folders.
4. Nothing runs mkdir.

**Edges:** Add a reports folder when there is a question for it.
:::

2. Where does ConfigSplit send the three kinds?

:::answer
**Answer:** url goes to config, user goes to data, and locator goes to pages. Unknown falls through to tests.

1. User means a name, not a secret.
2. Do not make password a kind.
3. A production url is not the default.
4. Timeout can later be a config key.

**Edges:** Do not keep two truths. The config value wins.
:::

3. What should a test file name look like?

:::answer
**Answer:** The behaviour, such as cart-shows-size-s. test1 is weak.

1. The expected result should say the same thing.
2. LoginPage lives in pages.
3. The class name matches the file.
4. Do not write a real domain.

**Edges:** A false name still loses you when the folder is right.
:::

4. Why do you keep a secret out of the framework?

:::answer
**Answer:** Git history does not forget. demo-buyer is enough. The password stays in the team note.

1. A real card is not in data.
2. A password kind would fall through to tests.
3. There is no claim about a Myntra vault.
4. There is no network call.

**Edges:** HttpURLConnection is out.
:::

5. When a second test arrives, when do you create a new folder?

:::answer
**Answer:** When the share is more than pages and a new helper is truly needed. Do not create helpers in advance.

1. If DressPage is the share, pages is enough.
2. An empty name is not a design.
3. Do not copy a Myntra helper list.
4. Create from need.

**Edges:** A fifth folder waits for a fifth question.
:::

6. Which file changes when size M is added?

:::answer
**Answer:** Only data. Pages changes when a new control arrives. Config changes when the host changes.

1. If two files are touched for no reason, look at the split.
2. Match the homes from the program.
3. There is no claim of a real pull request.
4. Four oks and three lines are enough.

**Edges:** Do not write a password in the tree.
:::

## Assignment

Draw a lesson-ui tree in your notebook: tests, pages, data, and config, with one file name in each. Write three changes and only one folder for each. Then write a new Java class that prints config for a timeout kind, along with url, user, and locator. Concept model, no network. Do not edit ConfigSplit.java. Do not write a Myntra domain.

## Q&A

:::qa
Why are there four folders in the framework?
---
So one kind of change touches one place. The locator is in pages, the row in data, the host in config, and the expected result in tests.

A password is in none of them. This is a classroom layout, not a Myntra repo. The program prints four oks. No folder is created on disk.
:::

:::qa
If the user lives in data, does the password live there too?
---
No. User is a name. The password stays in the team note. If you make password a kind, it falls through to tests, which is worse.

A real card is not in data either. A production url is not the default. Git history does not forget a secret.
:::

:::qa
What do you do when the timeout is both in the test and in config?
---
Keep one truth. Config wins because the test should not change when the environment changes. 1000 is a classroom millisecond value.

In the assignment a timeout kind can return config, in a new class. Do not edit the old file.
:::

:::qa
Why do you avoid an empty helpers folder?
---
An empty name is not a design. Think about it when a second test arrives and something is truly shared. pages is enough first if DressPage is the share.

You do not copy a list of Myntra helpers. You create from need.
:::

:::qa
Why is the test file name test1 weak?
---
It does not state the behaviour. cart-shows-size-s does. The expected result should say the same thing or the reader gets stuck.

The right folder with a false name still loses you. You need both.
:::

:::qa
Why did no runner execute in this chapter?
---
Because the question is the shape, not the button. A runner executes the wrong files quickly. After the shape, the runner is useful.

JUnit and TestNG will be modeled in the next track. There is no claim of a Myntra pipeline. Here only names print.
:::


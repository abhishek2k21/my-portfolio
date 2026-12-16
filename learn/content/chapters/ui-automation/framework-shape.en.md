---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "A small framework is four folders: pages, tests, data, and config. A locator does not live in the test. A password does not live in git."
tags: ["framework", "folders", "config"]
code: java
template: concept
---

## Why it matters

If the locator sits in the test, one page change also breaks every test. Once a password or a token lands in git, history never fully forgets it. An interviewer asks about four folders, pages, tests, data, and config, and about the separate job of each one. Where you'll see this in a real job, the secret stays in config, not in the repo, and the test only calls the action. No browser starts in this chapter, and no file is written to disk.

## Definition

A small framework is folders with one job each: pages, tests, data, and config. That split is what English calls the framework shape. Pages keep locators and actions. Tests keep the call and the expected result. Data keeps the rows. Config keeps the url and the secret that does not go into git.

A small example is four lines: `pages`, `tests`, `data`, `config`. The second program prints `reject` when a token string is placed in the test class. No browser starts.

## How it works

### One question for each folder

The folders are separate because the kind of change is separate. A changed button id changes pages. A changed expected word changes tests. A new row changes data. A changed host changes config. If one change touches two folders, the split is wrong. The first question is this: why will this file change. The answer should be one folder. Start with four. Do not add an empty fifth folder until it has a question of its own.

The program prints those four names in this order: pages, tests, data, config. The order is not an array here. Four `println` calls make the line order visible. There is no `mkdir` on disk. The names are the shape. No browser starts in this chapter. There is no command output. The print is fixed.

### The locator does not live in the test

Pages are where the page object lives. The locator string is in that class. The test calls `signIn` or `total`. `css #login` should not be inside the test. When the id changes, one file under pages changes. Tests do not change until the expected result changes. That is the earlier rule, now written as folder names. If a locator shows up in the test class, the review stops. That line is in the wrong folder.

Data is separate from pages. Size `S` is a row. The locator that finds the size field lives in pages. Do not merge both into one constant. The row keeps changing. The locator changes when the screen changes. A separate folder is a separate edit. The test calls both. It does not store both.

### A password does not live in git

Write a token or a password in the test class and it is committed with that file. Git history keeps the old line, even if you delete it in the next commit. That is why the secret does not live in the repo. Config keeps the value on the machine, outside the commit. The test asks config. The test does not keep a literal. The second program shows this rule. The place is `test` and the token string is not empty, so the print is `reject`. `lesson-token` is not a real password. It is a lesson word. Do not write a real secret in this file.

The program does not look at git. It only looks at the place and the length of the string. The reject is there because the token sits in the test class. A secret that sat in config would be the other path, `keep`. That path does not run here. The lesson wants to show reject. No file is created on disk. No browser starts.

### One job, one edit

A suite is readable when a new person knows where the url is and where the locator is. Put everything in one file and nobody can find it tomorrow. The split keeps that search cheap. The url is in config because the host is different on staging and on a local machine. The timeout is in config too, because that number can change on the machine without touching the expected result in the test. The expected text is in tests. The locator is in pages. The row is in data.

If a password shows up in tests, two rules break at once. The test class holds neither the locator nor the secret. Program 2 prints the secret rule. Program 1 prints the folder names. Together they are the shape. You will build a real tree later. Learn the names here first. A string in the wrong place is a reject, not a folder name.

| | Config, outside git | Token in the test class |
| --- | --- | --- |
| What it is | A secret that is not committed | A string written in the test file |
| Syntax | Ask config for it | `lesson-token` inside the class |
| When to use | Url, timeout, and a password | Reject in this lesson |
| Speed or memory | One copy on one machine | Every clone carries the token in history |
| Common pitfall | Committing config into the repo | Thinking the next commit clears history |

Pick config that does not go into git. The test asks it for the value. A token string in the test class is a reject.

## Example

The first program prints four folder names. Guess the order before you read it.

```java FolderJobs.java run
public class FolderJobs {
    public static void main(String[] args) {
        // four folders, one job each, in lesson order
        System.out.println("pages");
        System.out.println("tests");
        System.out.println("data");
        System.out.println("config");
    }
}
```

**Expected output**

```output
pages
tests
data
config
```

The first line is pages, because the locator lives there. Then tests, data, and config. No folder was created on disk. No browser started. This is not command output.

The second program places a token in the test class. Guess the print before you read it.

```java TokenReject.java run
public class TokenReject {
    public static void main(String[] args) {
        // a token string placed in the test class is rejected
        String place = "test";
        String token = "lesson-token";
        if (place.equals("test") && token.length() > 0) {
            System.out.println("reject");
        } else {
            System.out.println("keep");
        }
    }
}
```

**Expected output**

```output
reject
```

`place` is test and the token is not empty, so the line is `reject`. `lesson-token` is a lesson word, not a real password. The program writes no file and does not open git. No browser starts. The secret stays in config, not in this class.

Try it yourself. Set `place` to `config` and keep the same token. What prints?

:::answer
`keep`. The place is no longer test, so the reject condition is false. The token is still a word, but it is not in the test class's place. A real secret still does not go into git. This program only prints the decision about the place.
:::

## Common mistakes

- Hiding a `css` locator in the test class.
- Writing a password or a token in the test file and committing it.
- Thinking the next commit removes the secret from git history.
- Merging the url, the row, and the locator into one constant.
- Creating four empty folders without knowing which file changes for which reason.

## Summary

- **Four folders.** Pages, tests, data, and config each have one job.
- **Locator.** It lives in pages. The test calls the action and does not hold the string.
- **Data.** The row is in data. The size locator is in pages. They are not one place.
- **Secret.** A password does not live in git. Config keeps it outside the commit.
- **Reject.** When a token string is in the test class, the print is `reject`. No file is written.

The next chapter is Cucumber. There three lines call a method, without showing a locator.

## Practice

1. The button id changed. Which folder changes, and why not the test?

:::answer
Pages changes, because the locator lives there. The test does not change until the expected word changes. If the id string was in the test, the split was wrong. One change should touch one folder.
:::

2. Why is `lesson-token` in the test class a reject?

:::answer
A token is committed with the test file, and history keeps the old line. The secret stays in config, not in git. The program sees the place `test` and prints `reject`. This is not a real password. No file is created on disk.
:::

## Interview Q&A

:::qa
What are the four folders in a small framework?
---
Pages, tests, data, and config. Pages keep locators and actions. Tests keep the call and the expected result. Data keeps the rows. Config keeps the url, the timeout, and the secret that does not go into git. One change should touch one folder. This chapter prints those four names. No folder is created on disk.
:::

:::qa
Why does the locator not live in the test?
---
When the id changes, one file under pages should change, not every test. The test calls the action and keeps the expected result. A locator string in the test class means a page change also breaks the tests. If a review shows css in a test file, stop. That is the wrong folder.
:::

:::qa
Why does a password not live in git?
---
A token written in the test class is committed with that file. The next commit does not erase the old line from history. The secret stays in config, outside the repo. This lesson's program sees the token in the test class and prints reject. lesson-token is not a real password.
:::

:::qa
Why does this chapter create neither a file nor a browser?
---
The shape is learned from the names. Four println calls show the folder jobs. Reject shows the wrong place for a secret. There is no mkdir on disk and no browser starts. This is not command output. You will build a real tree on your machine. This build does not.
:::

---
title: "Selenium Setup"
slug: selenium-setup
section: ui-automation
description: "WebDriver setup creates a session for one browser, opens a URL, and closes the session. This page does not open Chrome."
tags: ["selenium", "webdriver", "chrome"]
code: java
template: concept
---

## Why it matters

Without a session, the check has no page, so the first job is to create that session. Leave the window open and the next check sees the old page and spoils its own result. An interviewer asks what ChromeDriver and ChromeOptions are, and why quit still runs after a failure. Where you'll see this in a real job, one session is one browser, it opens one URL, and then it closes. No browser starts in this chapter, and this page does not download a driver.

## Definition

WebDriver setup means creating a session for one browser, opening a URL in that session, and closing the session. That is the English term: WebDriver setup. The real types are `ChromeDriver` and `ChromeOptions`. The options hold the choices. The driver builds the session from those choices.

A small example is two fixed lines. The first line is `browser chrome`. The second line is `headless true`. Those are options on paper. This page does not download a driver and does not open Chrome. No window opens here.

## How it works

### Session, URL, and close

A session is the conversation between the check and one browser. Open brings one URL into that conversation. Quit ends it. Without quit, the process can stay up. The next check lands on the old page, and the new result gets mixed with the old screen. Close is part of setup, not an extra line. The lesson prints these names. It does not open Chrome. No browser starts in this chapter. There is no command output here, because the driver never ran.

Think of setup as three jobs, even though the print has four names. The first job is the session. The second job is opening the URL. The third job is closing. Find, in the middle, is the next use of that session. Find cannot happen before a session, because the place to search does not exist yet. Without a URL, find would search an empty session. The order is session, then open, then find. Quit is last so the session does not remain, whether the check passes or fails.

### ChromeDriver and ChromeOptions

`ChromeOptions` is the bag of choices. In this lesson the bag is fixed. The browser name is chrome. Headless is true. Headless means the browser would draw no window. That matters on a machine that has no screen. Here the flag is only printed. No window is being skipped, because no window is starting. `ChromeDriver` is the type that would take those options and create the session. The real lines are in the text fence below. You run them on your machine. This build does not run that call. The jar is not on the classpath, so no `.java` file imports `org.openqa.selenium`. The fence is the shape. It is not a compiled program. It is not command output either. If you run it on your machine, what the terminal shows is not this chapter's output.

```text
WebDriver driver = new ChromeDriver(options);
driver.get(url);
driver.quit();
```

The first line creates the session. `options` is the bag that holds the browser and headless. The second line opens the URL. The third line closes the session. Work on the page happens after `get`. Calling `get` again on that driver after `quit` is a new mistake, because the session is already gone. This page did not compile these three lines. When you build your own project, you bring these types onto your machine. Here you keep the names and the order.

### Four names, then closed

The second program prints four step names, then `closed`. `session` starts the conversation. `open` brings the URL. `find` is the next use of that session, the moment a locator would be applied. The locator is the string from the previous chapter. Waits are the next chapter. Here find is only a name. No element is searched, because no page is open. `quit` closes the session. `closed` is the state after that, so you can see that the session did not stay open. The fifth line is separate for that reason. It is not a step name. It is the result that quit has already happened.

The order is fixed because the reversed work cannot run. Find before open has no page to search. Open before a session has nowhere to send the URL. Put quit in the middle and the later steps run on a closed session. The print is always session, open, find, quit, then closed. A fixed order keeps the output the same on every run.

### Why the options are fixed

The program does not read the environment, and it does not ask which browser you installed. Fixed options keep the print the same on every run. Headless true is this lesson's choice so the flag is visible. A headed session would print `headless false`. This chapter keeps one pair. Changing the flag on your machine is your run, not this build. A driver version is not downloaded here either. The version fight shows up when you actually open Chrome. Do not look for that fight on this page. The bag has two fields, and both fields are written in the source.

| | WebDriver session | Window opened by hand |
| --- | --- | --- |
| What it is | The check's one browser | The window you opened |
| Syntax | `new ChromeDriver(options)` then `quit` | The address bar, no quit from the check |
| When to use | The start and the end of each check | When you are looking at the page yourself |
| Speed or memory | One process that ends on quit | The process stays and keeps the memory |
| Common pitfall | Forgetting quit | Thinking that window is the session |

Pick the session. Quit closes it. A window you opened by hand is not the session the next line can find.

## Example

The first program prints fixed options. Guess the two lines before the print.

```java FixedOptions.java run
public class FixedOptions {
    public static void main(String[] args) {
        // fixed chrome options; no browser starts
        String browser = "chrome";
        boolean headless = true;
        System.out.println("browser " + browser);
        System.out.println("headless " + headless);
    }
}
```

**Expected output**

```output
browser chrome
headless true
```

`browser` is chrome, so the first line is `browser chrome`. `headless` is true, so the second line is `headless true`. A boolean prints as `true`, not `True`. No Chrome process was created. This is not command output. It is the program's fixed print.

The second program prints the four step names and then closed. Guess the last line before you read it.

```java SessionSteps.java run
public class SessionSteps {
    public static void main(String[] args) {
        // four step names, then the session is closed
        String[] steps = {"session", "open", "find", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        System.out.println("closed");
    }
}
```

**Expected output**

```output
session
open
find
quit
closed
```

The array order is the print order. The loop writes four names. After the loop, `closed` appears, because quit has happened. Find is only a word here. No locator runs. No browser starts. Together the programs show the options and the steps. The real three lines are in the text fence above, and this build does not run them.

Try it yourself. Set `headless` to false. What is the second line, and does Chrome open?

:::answer
The second line is `headless false`. The first line is still `browser chrome`. Chrome still does not open. This page does not download a driver and does not start a session. False only changes the printed flag.
:::

## Common mistakes

- Forgetting quit, so the next check reads a result off the old window.
- Treating a Chrome window you opened by hand as the session.
- Downloading a driver inside this chapter and thinking the page opened Chrome.
- Opening a URL again on the same driver after `quit`.
- Importing `org.openqa.selenium` in a `.java` file in this build. The jar is not here.

## Summary

- **Session.** Setup starts a conversation with one browser, opens one URL, and then closes it.
- **Two types.** The real types are `ChromeDriver` and `ChromeOptions`. The options hold the browser and headless.
- **Fixed bag.** In this lesson the browser is chrome and headless is true. Both are written in the source.
- **Four names.** The print is session, open, find, quit, then closed, so the session does not look open.
- **Your machine.** You run the real three lines on your machine. This build does not compile them.

The next chapter is Waits. There you will see why waiting for an element is different from a fixed sleep.

## Practice

1. What are the three jobs of setup, and what does find do between them?

:::answer
The three jobs are creating a session, opening a URL, and closing the session. Find is the use in the middle, the moment a locator is applied. Without a session and a URL, find has no page. Quit still comes after a failure, so the process does not stay up.
:::

2. Why does this page not run `new ChromeDriver(options)`?

:::answer
The Selenium jar is not on the classpath, so an import would not compile here. This page does not download a driver and does not open Chrome. Those three lines are a shape in a text fence. You run them on your machine, not in this build.
:::

## Interview Q&A

:::qa
What is WebDriver setup?
---
WebDriver setup creates a session for one browser, opens a URL in that session, and closes the session with quit. Without a session, the check has no page. Without quit, the process can stay up and the next check can see the old page. Setup is not only writing the browser's name.
:::

:::qa
How are ChromeDriver and ChromeOptions different?
---
ChromeOptions is the bag of choices, such as the browser name and headless. ChromeDriver builds the session from that bag. The options do not open the page by themselves. The driver takes them, creates the session, and then get brings the URL. In this chapter both are only names, because no browser starts.
:::

:::qa
Why does quit still run after a failure?
---
A failure does not mean the session is finished with its resources. The process can still hold memory, and the next check can read the old screen. Quit comes after both pass and fail. In this lesson the print shows closed after quit, so the closed state is visible.
:::

:::qa
Why does this chapter not open Chrome?
---
The driver jar is not on this build's classpath, and the page does not download one. The real lines sit in a text fence. You run them on your machine. Here the program only prints fixed options and step names. There is no command output, because no browser starts.
:::

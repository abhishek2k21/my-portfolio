---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "One Selenium check is session, open, find, act, assert, and quit. Login passes. Register fails."
tags: ["selenium", "flow", "assert"]
code: java
template: concept
---

## Why it matters

A click by itself does not say whether the button was Login or Register. Without an assert, the wrong screen can still look like a pass. An interviewer asks for the six steps, and why quit still runs on a failure. Where you'll see this in a real job, the login button's text has to be Login, and Register fails that check. No browser starts in this chapter, and the text is written in the source.

## Definition

One Selenium check is a chain of six steps: session, open, find, act, assert, and quit. That order is what English calls a Selenium flow. The session starts the conversation. Open brings the URL. Find looks for the element. Act clicks or types. Assert reads the result. Quit closes the session.

A small example is the login button. When the text is `Login`, the print after the steps is `pass`. When the text is `Register`, the print is `fail`. Both programs write the same six names first. No browser starts.

## How it works

### Six steps in one order

The session comes first because find needs a place. Open comes next because without a URL there is no page. Find applies the locator. That locator is the string from the earlier chapter. Act does the work on that element, such as a click. Assert reads whether what showed was what you expected. Quit is the last step so the process does not stay up. No browser starts in this chapter. The step names are printed. Chrome does not open. There is no command output. The text is a fixed string, not a word read off a screen.

Reverse the order and the work cannot run. Assert before act has no new result to read. Find before open has nowhere to get an element. Put quit in the middle and the later steps run on a closed session. Both programs always write the same six lines first. The seventh line is the result. It is not a step name. It is pass or fail.

### Assert is separate from the click

Act only says the click happened. The click can land on the Register button too. The check's question is whether the button text is `Login`. Assert is that question. In the first program the text is `Login`, so `equals` is true and the print is `pass`. In the second program the text is `Register`. `equals` is false and the print is `fail`. Assume the click happened in both. The difference is the assert. Without an assert both programs would look like a pass, because both did the act. That is a false green.

The text compare uses `equals`. The letters have to match. Lower case `login` and `Login` are different. In this lesson the expected word is `Login`, with a capital L. Register does not match it, so the fail is direct. No browser reads the text here. You put the string in the source so the output stays the same on every run.

### Quit even on a failure

A failure means the check is done with the session, not that the process has stopped. Quit should come after both results. In this print, quit is inside the six steps, and pass or fail is the line after them. While you read, you see the whole flow first, then the result. In a real run, quit comes after the assert, and it still comes on a failure. The lesson shows that same point. Do not keep quit only on the pass line. The Register program also prints quit, then fail.

The session is the same session as the setup chapter. There is no new driver line here. The flow joins those steps into one check. The page object was the previous chapter. There, `signIn` can hide these steps inside. The test still reads the assert result. In this file the steps are open so the order is visible.

### Pass and fail are different bugs

`pass` means the text was `Login`. `fail` means the text was `Register`. Do not put both on one ticket. The Register failure might be the wrong button in the product, or the wrong expected word. Read the actual text first. Here the actual text is written in the source, so the reason is clear. On a real screen the actual text is what is written on the element. In this lesson that string is `Register`. A bad locator fails at find. Here the find step is printed, and there is no separate error, because the text was found. Assert did not match it to Login.

If you skip quit on a failure, the next check can see the Register screen and steal a pass from it. The last step of the flow is always quit, closing before you trust the next check. In the print the result is the last line so you see it at once. The closing name is the line above it.

| | Full flow | Click only |
| --- | --- | --- |
| What it is | Session through quit, with assert in the middle | Act, with no result |
| Syntax | Six names, then pass or fail | One click line |
| When to use | When the button text is the check | Not enough in this lesson |
| Speed or memory | Quit releases the process | The session can stay open |
| Common pitfall | Keeping quit only on pass | Register still looks green |

Pick the full flow. Assert asks for the text `Login`, and quit still runs on a failure. A click alone turns the wrong button into a pass.

## Example

The first program keeps the button text as Login. Guess the last line before you read it.

```java LoginPass.java run
public class LoginPass {
    public static void main(String[] args) {
        // button text is Login, so the check passes after the six steps
        String[] steps = {"session", "open", "find", "act", "assert", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        String text = "Login";
        if (text.equals("Login")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
session
open
find
act
assert
quit
pass
```

The loop writes the six names in that order. The text `Login` matches the expected word, so the last line is `pass`. No browser started. The text is a source string. This is not command output.

The second program runs the same steps, but the text is Register. Guess the last line before you read it.

```java RegisterFail.java run
public class RegisterFail {
    public static void main(String[] args) {
        // button text is Register, so the login check fails
        String[] steps = {"session", "open", "find", "act", "assert", "quit"};
        for (String step : steps) {
            System.out.println(step);
        }
        String text = "Register";
        if (text.equals("Login")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
session
open
find
act
assert
quit
fail
```

The steps match the first program, including quit. `Register` does not match `Login`, so the line is `fail`. The act already happened. The assert stopped it from counting as success. No browser starts. The only difference between the files is the text string.

Try it yourself. The text is `login`, with a small L. What is the last line?

:::answer
`fail`. `equals` checks the letters and the case. `login` and `Login` are different. The steps are still six, including quit. A case difference is an assert failure, not a passing click.
:::

## Common mistakes

- Treating the click as the pass, without matching the text to `Login`.
- Keeping quit only on the pass line, and skipping it on the Register run.
- Changing the step order, such as act before find.
- Treating `login` and `Login` as the same word.
- Thinking this chapter opened Chrome. The text is in the source, not on a screen.

## Summary

- **Six steps.** One check is session, open, find, act, assert, and quit.
- **Assert.** It reads the text. A click alone can pass Register too.
- **Login.** When the text is `Login`, `pass` comes after the six lines.
- **Register.** When the text is `Register`, the same steps run and the last line is `fail`.
- **Quit.** Closing still happens on a failure, so the next check does not see the old screen.

The next chapter is A Playwright Flow. There the wait is applied before the action on its own.

## Practice

1. The button text is `Login`. What are the last two printed lines, and which step comes just before them?

:::answer
The last two lines are `quit` and `pass`. Assert comes just before quit. Pass is there because the text matches `Login`. Quit is the step before the result, so the session looks closed.
:::

2. The text is `Register` and there is no assert. Why does the flow still demand a fail?

:::answer
Act can happen on Register too, so a click alone would look green. Assert asks for `Login`, and `Register` does not match, so the line is `fail`. Quit is still printed. Do not call the wrong button a pass.
:::

## Interview Q&A

:::qa
What are the steps in one Selenium check?
---
The steps are session, open, find, act, assert, and quit. The session starts the conversation, open brings the URL, find looks for the element, act does the work, assert reads the result, and quit closes the session. Reverse the order and a later step has no page or no element. This chapter prints those names. No browser starts.
:::

:::qa
Why is assert separate from the click?
---
A click only says the action happened. It can land on the Register button too. Assert asks whether the text is Login. Login prints pass and Register prints fail. Without an assert both clicks look like a pass. That is a false green.
:::

:::qa
Why does quit still run on a failure?
---
A failure does not close the session by itself. The process can stay up, and the next check can read the Register screen. Quit is part of both results. In this print quit is one of the six names, and pass or fail comes after it. In a real run the close happens after the assert, including on a failure.
:::

:::qa
Why does this flow not open a browser?
---
The button text is written in the source so the output stays the same on every run. The Selenium jar is not on the classpath, so no driver is imported. The program prints the steps and pass or fail. This is not command output. You will run a real session on your machine. This build does not.
:::

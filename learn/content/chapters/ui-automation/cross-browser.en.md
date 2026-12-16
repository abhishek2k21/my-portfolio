---
title: "Cross-Browser Checks"
slug: cross-browser
section: ui-automation
description: "A cross-browser check runs the same case on more than one browser and records the name. A layout gap is a difference you can see."
tags: ["browser", "webkit", "layout"]
code: java
template: concept
---

## Why it matters

A pass on one browser leaves the other engines as a guess, and a guess is not a layout. An interviewer asks why the name is recorded and how you recognise a webkit fail by eye. Where you'll see this in a real job, the same login case wants a separate line for chrome, firefox, and webkit. No browser starts in this chapter. These are lesson rows, not a lab run, and there is no command output.

## Definition

A cross-browser check runs the same case on more than one browser and records each browser's name. That is the English term: cross-browser check. A layout gap is a difference you can see. It is not a guess.

A small example is three lesson rows: `chrome pass`, `firefox pass`, `webkit pass`. In the second matrix webkit is `webkit fail`, because the button text is clipped. The name stays on the row so the result is not a bare pass. No browser starts.

## How it works

### The name is recorded

The same case runs against three names so a fail stays tied to an engine. Write only `pass` and later you will not know whether it was firefox or webkit. The first program gives three lines in a fixed order. `chrome pass`, then `firefox pass`, then `webkit pass`. The order is the array order in the source. A random order would make the report look flaky, while the case stayed the same. No browser starts in this chapter. These are lesson rows, not a lab run. No engine launched. There is no command output. The print is the program's fixed result.

The name matters because a bug without a name becomes a guess. If the button is whole on chrome and the last letters are cut off on webkit, you write webkit. Without the name you can only say it was cut off sometimes. That does not reproduce. The row has both the name and the result.

### A layout gap is visible

A layout gap is a difference you can see. In this lesson the button text is clipped on webkit. The last letters are cut off. That is why the second program prints `webkit fail`. Chrome and firefox stay `pass`, because the text is whole on those rows. This is not a guess that webkit is always different. It is one lesson row that states the clipped text. If you did not see the text, do not write the fail. Do not call a guess a gap.

Clipped means the box is too small and the words are cut off at the edge. The product click can still happen. The check here is about the text being visible, not about the click. If the user cannot read the whole word `Login`, the layout fails, even when the id is right. The locator can be fine and the gap can still be there. They are different bugs. In this matrix the locator did not change. Only the webkit row changed.

### This is not a lab run

Do not read the three names as chrome, firefox, and webkit opening on this machine. No process started. The rows are written in the source so the output stays the same on every run. In a real lab each name would be its own session. The setup chapter is about a session. No session is created here. You learn to write the name with the result, and a gap is a fail only when you can see it.

Make the case stable on one browser first. Then write the same case against the next name. Run three engines together only when the flow no longer wobbles on one. Otherwise a flake picks up a browser name. The previous chapter was the flake. Here the name is for layout, not for timing. The matrix is fixed so the print does not move.

### A guess and a difference you saw

A guess says webkit is different, so it will probably fail. A difference you saw says the last letters of the button are cut off, so this row fails. The first program does not guess. It writes three passes because the first lesson matrix has no clipped text. The second program fails only the row where the clip is stated. The other two stay pass. One gap does not fail the whole matrix.

In the report write the name, the result, and a short word for the gap. `webkit fail` is the name and the result. The clip is in the prose. The program does not measure a pixel, because no browser starts. The lesson row only says the text is clipped. Pixels come later, when you look at a real screen.

| | Row with a name | One browser and a guess |
| --- | --- | --- |
| What it is | Each engine's name and pass or fail | One result, and a guess for the rest |
| Syntax | A line such as `chrome pass` | Only `pass` |
| When to use | When the same case is on several browsers | When only one engine is stable so far |
| Speed or memory | Three lesson rows, no process | One row is cheap and proves nothing about the others |
| Common pitfall | Tying a fail to an engine without the name | Calling webkit a fail without looking |

Pick the row with a name. A layout gap is a fail when the text is visibly clipped. A guess is not a row.

## Example

The first program passes three lesson rows. Guess the order before you read it.

```java MatrixPass.java run
public class MatrixPass {
    public static void main(String[] args) {
        // lesson rows: the same case passes on three browsers
        String[] names = {"chrome", "firefox", "webkit"};
        for (String name : names) {
            System.out.println(name + " pass");
        }
    }
}
```

**Expected output**

```output
chrome pass
firefox pass
webkit pass
```

The array order is the print order. All three are `pass` because this matrix has no clip. No browser started. This is not a lab run. This is not command output.

The second program keeps clipped text on webkit. Guess the webkit line before you read it.

```java WebkitClip.java run
public class WebkitClip {
    public static void main(String[] args) {
        // webkit clips the button text, so that lesson row fails
        String[] names = {"chrome", "firefox", "webkit"};
        for (String name : names) {
            if (name.equals("webkit")) {
                System.out.println("webkit fail");
            } else {
                System.out.println(name + " pass");
            }
        }
    }
}
```

**Expected output**

```output
chrome pass
firefox pass
webkit fail
```

Chrome and firefox stay pass. Webkit is `webkit fail` because the button text is clipped. That is a lesson gap you can see, not a guess. No browser starts. This is not a lab run.

Try it yourself. The clip is on firefox and the text is whole on webkit. What are the second and third lines?

:::answer
The second line is `firefox fail` and the third is `webkit pass`. The fail sits on the name where the text is visibly cut off. Webkit does not fail because its name is webkit. A gap is a difference you can see.
:::

## Common mistakes

- Writing only `pass` and leaving out the browser name.
- Calling webkit a fail without looking, because you heard it is different.
- Treating these lesson rows as a lab run. No browser starts.
- Folding a layout gap and a flake into one bug. A clip is visible. A flake is timing.
- Failing the chrome and firefox rows too because webkit failed.

## Summary

- **Name.** A cross-browser check runs the same case on more than one browser and records the name.
- **Three passes.** The first matrix is `chrome pass`, `firefox pass`, `webkit pass`.
- **Clip.** When the button text is clipped on webkit, the line is `webkit fail`.
- **Not a guess.** A layout gap is a difference you can see. Something you only heard is not a gap.
- **Lesson rows.** This is not a lab run. No browser starts and no engine launches.

The next chapter is Test Reporting. There the line names the check, pass or fail, and where to look.

## Practice

1. The case passes on three browsers. What are the three lines, and why is this not a lab?

:::answer
`chrome pass`, `firefox pass`, and `webkit pass`. The order is fixed. No browser starts. The rows are written in the source, so this is a lesson matrix, not a lab run. The name is there so the result stays tied to the engine.
:::

2. The button text is clipped on webkit. It is whole on chrome and firefox. Which line fails?

:::answer
`webkit fail`. The other two stay `pass`. The clip is visible, so this is a layout gap. The name webkit alone is not the reason for the fail. One gap does not fail the whole matrix.
:::

## Interview Q&A

:::qa
What is a cross-browser check?
---
A cross-browser check runs the same case on more than one browser and writes the browser name with each result. In this lesson the names are chrome, firefox, and webkit. If you write only pass, you will not know the engine later. This chapter prints lesson rows. No browser starts.
:::

:::qa
What is a layout gap?
---
A layout gap is a difference you can see, not a guess. In this lesson the button text is clipped on webkit, the last letters are cut off, so the line is webkit fail. Chrome and firefox stay pass. The locator can be fine and the text can still be cut. Those are different bugs.
:::

:::qa
Why are these rows not a lab run?
---
No chrome, firefox, or webkit process starts. The name and the result are written in the source so the print stays the same on every run. In a real lab each name would be its own session. Here you learn to write the name with the result. This is not command output.
:::

:::qa
Why not call webkit a fail without looking?
---
The name alone is not a gap. The fail is there when the button text is visibly clipped, or some other difference shows to the eye. In the first matrix webkit passes because there is no clip. A guess sends the report to the wrong engine. Look, then write it with the name.
:::

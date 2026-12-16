---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "A report names the check, pass or fail, and where to look. A screenshot name is a clue. It is proof when a person opens it."
tags: ["report", "screenshot", "fail"]
code: java
template: concept
---

## Why it matters

A green bar alone does not say which check it was or what the screen showed on a fail. An interviewer asks why the line has a name and why a screenshot is not proof. Where you'll see this in a real job, a login fail line carries a shot name, and a person opens it and looks. No browser starts in this chapter, no file is written to disk, and there is no command output.

## Definition

A report is the line that names the check, pass or fail, and where to look. That line is what English calls a report. A screenshot name is a clue. It becomes proof when a person opens it.

A small example on a pass is `login pass`. On a fail it is `login fail`, and the next line is `shot login-fail.png`. The program prints that name. It does not create the png file. No browser starts.

## How it works

### Name, result, and place

The first word of the line is the check's name. Here the name is `login`. The second word is `pass` or `fail`. Without the name, green does not say which case went red or green. Someone else will read the log tomorrow. They will not call you. The line has to speak on its own. No browser starts in this chapter. No file is written. The print is fixed. This is not command output.

On a pass this is enough: `login pass`. On a fail you also need a place to look. In this lesson the place is the shot name, `login-fail.png`. The name is predictable. The check's name, then fail, then png. There is no random suffix, so the output stays the same on every run. A real run can include a time. There is no time here.

### A screenshot is a clue, not proof

`shot login-fail.png` says the place to look is that name. It does not say you have seen the picture. The picture is proof when a person opens it and the same fail is on the screen. A closed file proves nothing. The shot can be old, from the wrong check, or empty. That is why the name in the report is a clue. A person opening it is the proof.

The program does not write a file. `println` only returns a string. `login-fail.png` is not created on disk. Do not look for it in a directory. When you run a real check on your machine, a shot can be created, and you still have to open it. This build does not create that file. No browser starts, so there are no pixels to open.

### A shot is not the default on a pass

A png on every pass makes the suite heavy, and people do not open it. On a fail the name is required, because that is the moment the screen was wrong. The first program prints only `login pass`. There is no shot line. The second program is a fail, so there are two lines. This choice saves disk later. Right now there is nothing on disk. Learn the choice first.

If you also want a shot on a pass, that is a separate flag. Not the default. In this lesson the default on a pass is the name and the result. On a fail it is the result and the shot name. Do not merge both into one format, or the pass line will demand a png too. The person reading the report should see the fail quickly.

### Where to look

Where to look is the third part of a fail. The name says which check. The result says what happened. The shot name says which file to open. Without all three you stop in front of a green bar. If login failed and the shot name is `cart-fail.png`, you will open the wrong screen. That is why the name is built from the check: `login-fail.png`. A cart shot would be different. This program has only login.

No report library runs here. There is no Allure file and no html file. You learn the shape of the line. A library can make that shape prettier later. A pretty panel with no name is still incomplete. Get the text right first. No browser starts.

| | Report line | Green bar only |
| --- | --- | --- |
| What it is | Name, pass or fail, and where to look | A colour, with no case |
| Syntax | `login pass` or `login fail` plus a shot | One green |
| When to use | When people read the log later | Not enough in this lesson |
| Speed or memory | One short line, and no png is created here | The bar is light and says nothing |
| Common pitfall | Treating the shot as proof without opening it | Which login failed is missing |

Pick the report line. The shot name is a clue. It is proof when a person opens the file. This program does not write a file.

## Example

The first program writes a pass. Guess the line before you read it.

```java PassLine.java run
public class PassLine {
    public static void main(String[] args) {
        // the check passed, so the report names it
        System.out.println("login pass");
    }
}
```

**Expected output**

```output
login pass
```

The name is `login` and the result is `pass`. There is no shot line, because a shot is not the default on a pass. No file was created. No browser started. This is not command output.

The second program writes the fail and the shot name. Guess both lines before you read them.

```java FailShot.java run
public class FailShot {
    public static void main(String[] args) {
        // the check failed; the shot name is a clue, and no file is written
        System.out.println("login fail");
        System.out.println("shot login-fail.png");
    }
}
```

**Expected output**

```output
login fail
shot login-fail.png
```

The first line is the check and the result. The second line is where to look. `login-fail.png` was not created on disk. The name is a clue. Nobody can open it here, because the file does not exist. No browser starts.

Try it yourself. The fail is the cart. What should the shot line be, and will a file be created?

:::answer
The line should be `shot cart-fail.png`, built from the check's name. `login-fail.png` would show the wrong screen. This chapter's program does not write a file. The name is printed. Proof comes when someone opens a real png.
:::

## Common mistakes

- Showing only a green bar and leaving out the check's name.
- Treating `login-fail.png` as a file this program created. No file is written here.
- Treating the shot as proof without opening it.
- Adding a png name on every pass.
- Writing `cart-fail.png` for a login fail.

## Summary

- **Line.** A report names the check, pass or fail, and where to look.
- **Pass.** `login pass` is enough. A shot line is not the default.
- **Fail.** `login fail` comes with `shot login-fail.png`.
- **Clue.** A screenshot name says where to look. It is proof when a person opens it.
- **No file.** The program only prints. No png is created on disk and no browser starts.

The next chapter is Data-Driven UI. There one flow runs on many rows, and a blank name is a fail.

## Practice

1. The login check passed. What is the report line, and why is there no shot?

:::answer
`login pass`. A shot is not the default on a pass, because people do not open a png for every pass and the suite gets heavy. The name and the result are on the line. No file is created on disk.
:::

2. Login failed. What are the two lines, and why is `login-fail.png` not proof?

:::answer
`login fail` and `shot login-fail.png`. The name is a clue. The program does not write a file, so there is nothing to open. Proof comes when a person opens a real picture and sees that same fail. A closed name is not a screen.
:::

## Interview Q&A

:::qa
What goes on a report line?
---
The line keeps the check's name, pass or fail, and on a fail a place to look. In this lesson a pass is login pass. A fail is login fail and shot login-fail.png. Without the name, green does not say which case it was. No browser starts.
:::

:::qa
Why is a screenshot not proof?
---
The name is only a clue about which file to open. It is proof when a person opens the picture and the same fail is on the screen. A closed file can be old, from the wrong check, or empty. This program did not even write the file. Do not treat the print as pixels.
:::

:::qa
Why is a shot not the default on a pass?
---
A png on every pass makes the suite heavy, and people do not open it. A fail is the moment the screen was wrong, so the name is required there. The first program in this lesson prints only login pass. The second adds the shot name on a fail. Do not make the pass the default place for a shot.
:::

:::qa
Why does this chapter not write a file?
---
You learn the shape of the line first. Creating login-fail.png on disk is not this page's job. The print gives the name and the result. A real run on your machine can create a shot, and you still have to open it. No browser starts. This is not command output.
:::

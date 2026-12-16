---
title: "The Desk Suite"
slug: desk-suite
section: sdet-project
description: "The Desk suite is a small suite you can show: one UI check and one API check in one main, then a gate that reads both words. No browser and no server start."
tags: ["sdet", "suite", "gate"]
code: java
template: concept
---

## Why it matters

On separate pages you read a stage, a workflow, a report, and a gate, and to show the work you need one small place where those ideas meet in one main. Without this suite you talk about each idea as its own file, and an interviewer asks how the check and the gate join. Where you'll see this in a real job: you show a small suite, one UI check, one API check, and a gate that reads both words. You do not invent a company pipeline. In this build no browser and no server start.

## Definition

This project is a tiny suite you can show. One UI check and one API check run in one main, then a gate reads both. No browser opens and no server starts. The same main is what a CI stage would call. The English name for this suite is the Desk suite.

Tiny example: the LoginPage action returns the signed-in name `Meera`, so the line is `ui pass`. ApiCheck sees status 200 and the name `Meera`, so the line is `api pass`. When both words are `pass`, the gate says `gate pass`. When the API word is `fail`, it says `gate block`.

## How it works

### The pages folder

The folder `pages` holds the screen action. The method `open` on `LoginPage` returns the signed-in name. In this build that name is `Meera`, a fixed string. No window opens. The job of the action is to give the UI check a name, so the test does not know the page's buttons. If you add a real driver later, this same method can open a window. That driver is not on this page. A driver is the library that opens a browser. For now the method only returns the string `Meera`. The name is Meera so the UI check and the API check talk about one person. Two different names would leave you unsure that both checks are about one login.

### The tests folder

The folder `tests` holds the main that runs both checks. `UiAndApi` first takes the name from `LoginPage`. When the name is `Meera`, it prints `ui pass`. Then `ApiCheck` looks at the status and the name. The status is 200 and the name is `Meera`, both fixed. When both match, the line is `api pass`. There is no HTTP call. No server starts. The status is an int you wrote, not a number from a network. This stand-in exists because the build only needs the JDK. A real API check could send a request later. Here you show the shape: a UI word and an API word, from one main.

### The ci folder, and the files from the previous course

The folder `ci` holds the text that calls the suite. In the previous course the Jenkins example text was `stage('test')` with `sh 'java DeskSuite'` inside it. The Actions YAML was named `tests`, and the step was the same suite. Both were example text. Jenkins was not running, and no runner started. The Desk suite keeps that idea. A stage or a job would call the same main you can run yourself on your machine. On this page that call is split into two programs so the checks and the gate show apart. `UiAndApi` is the checks. `DeskGate` is the gate. This is not a company's pipeline. You call those files an example in your repo, not a log from a team's live server.

### The gate reads both words

`DeskGate` reads fixed strings. When the UI word is `pass` and the API word is `pass`, the line is `gate pass`. When the API word is `fail`, the line is `gate block`, even if the UI word is pass. The reason is the same one as the quality gate: one part pass and the other fail means the suite is not pass. Not-run is not printed here, because both programs use words that are written down. No network opens. The gate does not ask a server for a status. It reads the same words the checks produced.

If you later add a real driver, you would see a browser window, then closed. This build has no such window. Across the two programs this build prints only four lines: `ui pass`, `api pass`, `gate pass`, and `gate block`.

| | UI check | API check |
| --- | --- | --- |
| What it is | The LoginPage action | Status and name |
| Syntax | `ui pass` | `api pass` |
| When to use | The signed-in name is Meera | Status is 200 and the name is Meera |
| Speed or memory | No window in this build | No network in this build |
| Common pitfall | Claiming a window with no driver | Calling 200 a live server status |

Keep both checks in one main, because the gate needs both words together. Without one of them the suite stays incomplete.

This is not a company's pipeline. Jenkins and Actions do not start here. The numbers and the names are lesson values.

## Example

The first program runs both the UI check and the API check. What will the two lines be?

```java UiAndApi.java run
public class UiAndApi {
    public static void main(String[] args) {
        // UI action and API check use fixed values, no browser and no server
        String signedIn = new LoginPage().open();
        if (signedIn.equals("Meera")) {
            System.out.println("ui pass");
        } else {
            System.out.println("ui fail");
        }
        if (new ApiCheck().ok()) {
            System.out.println("api pass");
        } else {
            System.out.println("api fail");
        }
    }
}

class LoginPage {
    String open() {
        return "Meera";
    }
}

class ApiCheck {
    boolean ok() {
        int status = 200;
        String name = "Meera";
        return status == 200 && name.equals("Meera");
    }
}
```

**Expected output**

```output
ui pass
api pass
```

`open` returns `Meera`, so the first line is `ui pass`. The status is 200 and the name is `Meera`, so the second line is `api pass`. No browser opened. No server started. Both values are fixed.

The second program is the gate. What will the first line be, and the second, when the API word is fail?

```java DeskGate.java run
public class DeskGate {
    public static void main(String[] args) {
        // both pass opens the gate; a failed api word blocks it
        String uiPass = "pass";
        String apiPass = "pass";
        String apiFail = "fail";
        if (uiPass.equals("pass") && apiPass.equals("pass")) {
            System.out.println("gate pass");
        } else {
            System.out.println("gate block");
        }
        if (uiPass.equals("pass") && apiFail.equals("pass")) {
            System.out.println("gate pass");
        } else {
            System.out.println("gate block");
        }
    }
}
```

**Expected output**

```output
gate pass
gate block
```

The first line is `gate pass` because both words are `pass`. The second is `gate block` because the API word is `fail`. A UI pass cannot hide that fail. No network opened. These two lines, with the two lines from the previous program, are the four lines in this build.

Try it yourself. If `LoginPage.open` returned `Rahul`, what would the first line be?

:::answer
`Rahul` is not `Meera`, so the line would be `ui fail`. The API check still looks at the name Meera and status 200, so `api pass` can remain. The gate reads both words. When the UI word is fail, both are not pass, so the gate would block. A browser would still not open.
:::

## Common mistakes

- Calling `ui pass` an open browser window. This build has no window.
- Calling status 200 a live server's answer. It is a fixed int.
- Writing gate pass when only the UI word is pass. An API fail is `gate block`.
- Calling the Jenkins stage a company's live pipeline. It was example text in the previous course.
- Claiming any output besides the four lines. That is what this build prints.

## Summary

- **Suite.** One UI check and one API check run in one main. No browser and no server start.
- **Pages.** `LoginPage` returns the signed-in name Meera. A real driver later would open a window, then close it.
- **Tests.** Status 200 and the name Meera make the line `api pass`. There is no network.
- **CI text.** The previous Jenkins stage and the Actions job would call this same main. Both were examples, not a company pipeline.
- **Gate.** When both words are pass, the line is `gate pass`. When the API word is fail, the line is `gate block`.

This is the end of the SDET track.

## Practice

1. What are the two lines from `UiAndApi`, and why does no browser open?

:::answer
The lines are `ui pass` and `api pass`. LoginPage returns Meera, and ApiCheck sees status 200 and the name Meera. Both are fixed values. A browser would open only if you later add a real driver, and then the window would close. That driver is not in this build.
:::

2. What does the gate print when the API word is `fail` and the UI word is `pass`?

:::answer
The line is `gate block`. The gate says `gate pass` only when both words are pass. One fail stops the whole suite, the same rule as the quality gate. The strings are fixed. No network opens, and this is not a company's pipeline.
:::

## Interview Q&A

:::qa
What does the Desk suite show?
---
A small suite: LoginPage returns signed-in Meera, ApiCheck sees status 200 and the name Meera, and the gate reads both words. The output is ui pass and api pass, then gate pass, and gate block when the API word is fail. No browser and no server start. The same main is what a CI stage would call. This is not a company's pipeline.
:::

:::qa
What do the folders pages, tests, and ci do?
---
pages holds the screen action, with no window in this build. tests is the main that runs the UI check and the API check together. ci holds the stage text and the workflow text that were examples in the previous course. Jenkins was not running and no runner started. The three folders are for showing one suite, not for a live server.
:::

:::qa
What would you see if you added a real driver later?
---
A driver is the library that opens a browser. It is not in this build, so the program only prints lines. If you add a driver later, you would see a browser window, then closed. Right now there are four lines: ui pass, api pass, gate pass, and gate block. This build prints nothing beyond those lines.
:::

:::qa
Why does the gate block when the API word is fail and the UI word is pass?
---
A quality gate reads the chosen checks. One check pass and the other fail means the suite is not pass. DeskGate shows that with fixed strings: gate pass when both are pass, gate block when the API word is fail. No network opens. This is not a log from a company pipeline. The track ends here.
:::

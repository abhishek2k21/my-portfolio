---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
description: "Manual testing is a person running the check. Scripted means the steps are written. Exploratory follows a charter and writes notes."
tags: ["manual", "scripted", "exploratory"]
code: java
template: concept
---

## Why it matters

The expected result is seen with a person's eyes the first time, before any tool. When the login steps are written, the next person walks the same path. When there is a charter, you look in one place and write a note. Without the note the session did not happen. An interviewer asks you to define scripted and exploratory apart. Where you'll see this in a real job: the check you repeat later is the one that was worth seeing once for real.

## Definition

Manual testing is a check a person runs. The English term is manual testing. Scripted means the steps are already written. You read them and walk them. Exploratory means you follow a charter and write notes. A charter is the short line that says where to look.

Tiny example: a written login case is scripted. On the classroom cart, "size S landed as M" is an exploratory note. Repeat a check later when it will run on every build. A one-time look stays with the person.

## How it works

### A person looks first

Manual comes first because the expected result is not solid until someone has seen it. You can repeat a wrong expected result every day if no eye judged it the first time. A scripted case is the written login: open the page, type the demo user, submit, and see home. You do not add a new step in the middle and call the same case a pass. If the new step is required, update the case and run it again. The actual result is the text on the screen, not only a green dot. "Login works" cannot be judged. Home showed up, and that can be judged.

Scripted is straight because the next person can walk the same steps. It is weak when the steps say "etc" or the expected result is empty. Etc means the writer does not know either. An empty expected result means pass is different for each reader. Keep the login case small. The password rule and the home screen are two cases. Mix both and a fail will not say which one broke.

### Charter and note

Exploratory is not random clicking. Write the charter first: in this session look at the classroom cart size, and do not open payments. Keep a time box so you do not wander the whole product. When the time ends, stop. Leftover curiosity is the next charter, not extra time on this session. During the session do not write "clicked around". Write what you tried and what showed. The lesson note is one line: `size S landed as M`. That note can become the seed of a bug report. Without a note you moved the mouse, and the session did not happen.

A charter and a scripted case are not enemies. Scripted is where the steps are already solid, such as login. Exploratory is where you are still learning where the size breaks. A new question comes out of exploratory. That question can become the next scripted case when you want to run it again. Both are manual. In both, a person writes the actual result.

### Repeat it when it is worth repeating

Do not hand every manual check to a repeat run immediately. A one-time look can still have a soft expected result. The check that will run on every build, such as the written login, is worth repeating. The charter that brought one size note stays with the person until that same note is asked for again. Before a repeat, the steps should be short and the expected result should be something a second person can judge. Repeat an expected result of "works" and the wrong check runs every day. The next chapter is the quality of a case. The point here is that a person looks first, and then the check that is worth running again is the one you repeat.

Scripted and exploratory take different time. Scripted time is as long as the steps. Exploratory time is the time box you wrote first. Do not call both a one-hour block of "testing". The name tells you whether you are walking a written login or writing a note. The first model prints `scripted:login` when the steps are written. The second prints `exploratory` and that one note. No browser opens here.

| | Scripted | Exploratory |
| --- | --- | --- |
| What it is | A person walks steps that are already written | Notes behind a charter |
| Syntax | `scripted:login` | `exploratory` and `size S landed as M` |
| When to use | The steps are already solid | You are still learning what breaks |
| Performance or memory | As long as the steps, straight | A time box, and you must write the note |
| Common pitfall | Adding a step in the middle and calling it a pass | Calling clicking a session when there is no note |

Pick scripted when the steps are solid, because the next person walks the same path. Pick exploratory when you are learning, and write a one-line note. Repeat the check that will run again on every build.

The programs below are lesson models. They are not a test tool. They print a scripted or exploratory label. No browser runs here.

## Example

The first model looks at written login steps. Guess the label.

```java ScriptedCase.java run
public class ScriptedCase {
    public static void main(String[] args) {
        // lesson model: scripted means the login steps are already written
        String steps = "open login, type the demo user, submit";
        if (!steps.isEmpty()) {
            System.out.println("scripted:login");
        }
    }
}
```

The steps are written. Which kind prints?

```output
scripted:login
```

The line is `scripted:login` because the steps were already written. Empty steps would not print this line. A person walks that same login case. The model does not open a browser. It only prints the name so scripted and exploratory stay apart.

The second model prints the note from a charter. Guess both lines.

```java ExploreNote.java run
public class ExploreNote {
    public static void main(String[] args) {
        // lesson model: exploratory follows a charter and keeps a one-line note
        System.out.println("exploratory");
        System.out.println("size S landed as M");
    }
}
```

What is the first line, and what does the note say? Guess, then read the output.

```output
exploratory
size S landed as M
```

The first line is `exploratory`, because you are following a charter. The second line is the note: size S showed up as size M. This is the classroom cart. Without the note there is no record of the session. The same line can later become the actual result of a bug report. For now it is only the note.

Try it yourself. The login steps are written, but you add a new click in the middle and call it a pass. Does this stay scripted, or does it break?

:::answer
It breaks the scripted case. The pass belongs to the steps that were written. If the new click is required, update the case and run it again. The actual result is the text of the home screen, not a green dot.
:::

## Common mistakes

- Treating exploratory as random clicking and writing no note.
- Adding a new step in the middle of a scripted case and calling it a pass.
- Treating "clicked around" as the result of a session.
- Repeating every first look immediately.
- Calling both scripted and exploratory one hour of "testing".

## Summary

- **A person.** Manual testing is a check a person runs.
- **Scripted.** The steps are written, such as a login case.
- **Exploratory.** You follow a charter and write a note: size S landed as M.
- **Repeat.** Repeat the check that will run again on every build.
- **Model.** These programs show labels and one note. They are not a test tool.

The next chapter is Test Case Quality. There the title, the short steps, and the expected result have to be something a second person can judge.

## Practice

1. The login steps are already written. Is that scripted or exploratory, and when does the pass break?

:::answer
It is scripted. The pass belongs to the steps that were written. Add a new step in the middle and call it a pass, and the case breaks. Update the case first, then run it again. The actual result should be the text on the screen.
:::

2. The cart showed M where the size was S. What is the exploratory note, and what is left without it?

:::answer
The note is `size S landed as M`. Without the note there is no record of the session, even if you moved the mouse. That line can later become the actual result of a report. The charter does not wander into payments.
:::

## Interview Q&A

:::qa
What is manual testing?
---
Manual testing is a check a person runs. Scripted means the steps are already written. Exploratory means you follow a charter and write notes. In both, a person writes the actual result from what they saw. A tool comes after that, not before.
:::

:::qa
What is the difference between scripted and exploratory?
---
Scripted is written steps, such as login. You walk them and you do not add a step in the middle and call it a pass. Exploratory is a charter and a note. Random clicking is not exploratory. Without a note the session did not happen.
:::

:::qa
When do you repeat a check?
---
When the check is worth running again on every build, such as a written login. A one-time look stays with the person until that same note is asked for again. Before a repeat, the expected result has to be something a second person can judge. Do not repeat "works" every day.
:::

:::qa
What does an exploratory note look like?
---
One line that says what you tried and what showed. In this lesson it is `size S landed as M`. "Clicked around" is not a note. That line can later seed a bug report. The charter also says where not to go, such as payments.
:::

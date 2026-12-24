---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
description: "Manual testing is a person running the check. Scripted means the steps are written. Exploratory follows a charter and writes notes."
tags: ["manual", "scripted", "exploratory"]
code: none
template: concept
---

## Why it matters

Before any automation tool can verify a feature, a human needs to see the expected result with their own eyes at least once. When login steps are written down clearly, anyone on the team can walk that exact path; when you explore under a charter, you focus on one area and capture concrete notes—without a written note, the session might as well not have happened. Interviewers often ask you to contrast scripted and exploratory testing, because on a real team, the checks you eventually automate are the ones worth seeing clearly by hand first.

## Definition

Manual testing is testing performed directly by a person rather than a script runner. In **scripted** testing, the steps and expected results are written ahead of time so you follow them step by step; in **exploratory** testing, you follow a short **charter**—a focused goal stating where to look—and write down notes as you investigate.

For example, a documented login test case is scripted, whereas writing "size `S` landed as `M`" while inspecting the classroom cart is an exploratory note. Checks that need to run on every build get repeated later, while one-off investigations stay as human notes.

## How it works

### A person looks first

Manual testing comes first because an expected result isn't truly solid until a person has seen it behave correctly—otherwise, you can end up repeating a flawed expectation every day. A scripted case like login spells out every action: open the page, enter the demo user, submit, and confirm the home screen appears. You never improvise an extra step mid-run and still mark the original case as passed; if a new step is needed, update the test case first and rerun it. Record what actually appeared on screen rather than a vague "login works," because "home screen text appeared" is verifiable while "works" is not.

Scripted testing is reliable because anyone can follow the exact same path, though it quickly breaks down if steps say "etc." or leave the expected result blank. "Etc." tells the reader you weren't sure either, and an empty expected result lets every tester invent their own definition of pass. Keep each scripted case small and focused—don't mix password validation rules and home-screen rendering into one case, or a failure won't tell you which part broke.

### Charter and note

Exploratory testing is structured investigation, not random clicking. Start by writing a focused charter—such as "inspect the classroom cart size and avoid payments"—and set a time box so you don't wander across the whole product. When the timer ends, stop; any leftover curiosity becomes the next charter rather than extending the current session. During the session, never log "clicked around"—record what you tried and what happened, such as the single-line note `size S landed as M`, which can immediately seed a bug report.

Scripted and exploratory testing complement each other rather than competing. Scripted testing shines where behaviour is already well understood (like login), while exploratory testing shines where you are still discovering how a feature might break (like cart sizing). New questions uncovered during exploration naturally turn into tomorrow's scripted cases whenever they are worth re-running, and in both modes a human records the actual observed result.

### Repeat it when it is worth repeating

Don't rush to automate or repeat every manual check on day one, because a first look often has a still-settling expected result. Checks that must hold on every build—like the scripted login flow—are worth repeating regularly, whereas a one-off charter note stays with the tester until that area needs another look. Before repeating any check, make sure its steps are short and its expected result is objective enough for a second person to judge; repeating a vague check like "works" only runs a bad test every day.

Scripted and exploratory work also measure time differently: scripted time depends on the length of the steps, while exploratory time is governed by your upfront time box. Never lump both under a generic one-hour block of "testing"—naming the mode makes it clear whether you are executing a known checklist (`scripted:login`) or investigating under a charter (`exploratory` with a written note).

| | Scripted | Exploratory |
| --- | --- | --- |
| What it is | A person walks steps that are already written | Notes behind a charter |
| Syntax | `scripted:login` | `exploratory` and `size S landed as M` |
| When to use | The steps are already solid | You are still learning what breaks |
| Performance or memory | As long as the steps, straight | A time box, and you must write the note |
| Common pitfall | Adding a step in the middle and calling it a pass | Calling clicking a session when there is no note |

Pick scripted when the steps are solid, because the next person walks the same path. Pick exploratory when you are learning, and write a one-line note. Repeat the check that will run again on every build.

## Example

The first table shows a scripted login test case where the steps and expected result are written ahead of time.

| Case ID | Type | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| MT-01 | Scripted | 1. Open login page<br>2. Type the demo user<br>3. Click submit | Home screen text appears | Pass |

`MT-01` is scripted because the steps and expected result were already written. The tester walks those exact written steps and compares the screen text against the expected result.

The second table shows an exploratory session charter and its observation note.

| Session ID | Type | Charter | Observation / Note | Next Action |
| :--- | :--- | :--- | :--- | :--- |
| EX-01 | Exploratory | Check classroom cart size and quantity flow | Size `S` landed as `M` on screen | Log actual `M` in a bug report |

The session is `Exploratory`, because you are following a charter. The note records the fact: size `S` showed up as size `M`. This is the classroom cart. Without the note there is no record of the session. That same line can later become the actual result of a bug report. For now it is only the note.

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
- **Record.** Without a written note, an exploratory session leaves no evidence behind.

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

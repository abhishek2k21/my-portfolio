---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "A Postman test is JavaScript that runs on the request response. It checks status 200 and the name Meera, not the collection title."
tags: ["postman", "test-script"]
code: none
template: concept
---

## Why it matters

The collection name can be desk-cards while the body name is Asha. If you look at the title, you can write a pass, because the list looks like Meera. The script runs on the request response, not on the folder title. Status 200 and the field Meera are both required. Where you'll see this in a real job, a 200 with the wrong field hides behind a green collection, so the script writes its own expected name. An interviewer asks why `pm.test` is separate from the collection name.

## Definition

A Postman test is the JavaScript that runs on the response of a request. The English term is test script. It checks the status code and one JSON field. The collection name is not that check.

A small example asks for status 200 with `pm.test`, and matches the name to Meera with `pm.expect`. Both lines are written on that request in the Tests tab. If the name is Asha and the expected name is Meera, the expect fails, even when the status is 200. The script runs in the Postman sandbox. It is not a Java method.

## How it works

### The script sits on the request, not on the collection

The collection name calls the list. It does not read the response. You can name the folder desk-cards and still receive Asha in the body. Those are two facts. The test script is attached to the request whose response arrived. `pm` is the Postman sandbox object. `pm.test` keeps the name of the check and runs the function after the response. Inside the function, `pm.response.to.have.status(200)` asks for the exact number. If the number differs, this test fails and the name `status is 200` shows in the report.

`pm.expect(pm.response.json().name).to.eql("Meera")` reads the body as JSON and matches the path `name` to Meera. `eql` is Chai's deep equal, which ships with the Postman sandbox. Meera and meera differ, because the letters must be exact. `json()` fails when the body is not JSON. Read the status first, then parse. Do not call a parse error a name error.

Status 200 alone is not a pass, because a wrong name can arrive with a 200. The name Meera alone is not a pass either, because a status 500 means the server failed and the name can be an old copy. That is why both lines are in the script. The first test is the number. The second line is the field. The collection title does not enter either compare.

### eql asks for the whole value

`to.eql("Meera")` asks for the value you wrote. The letters of Asha do not match Meera, so expect throws an assertion error. The status `pm.test` can still pass on that body. A reader stops at the first green line, so the second line belongs in the Tests tab too. A green collection does not mean every field is right. It means the scripts that were written did not fail. If the field script is missing, Asha stays hidden.

The expected name is written inside the script, not copied from the title. The title can change when you clean up the folder name. The body name should still be Meera. If you turn the title into the expected value, a rename breaks the test even when the response is right. The next person learns the expected value by reading the script, not the folder name.

The sandbox is not a browser page. `pm.response` is the answer of the request that just ran. Another request's JSON does not arrive here. Do not join `pm.response.json().name` to the previous request. Each request keeps its own script. If you store the name in a shared global, the next request will read the first Meera, the same bug as a shared id. Use a global when you deliberately pass one value forward, and write that name in the report.

### The fail message names the field

Pass means both facts matched, when both lines are written. Fail means at least one fact differs. If the status is 200 and the name is Asha, the first line stays a pass and `eql` fails. The message writes expected Meera and actual Asha. The single word fail does not give the developer a path. The first argument of `pm.test` is the name the report shows, so keep it like `status is 200`, not like desk-cards.

You can also write `pm.expect` inside `pm.test`, so the fail shows under that name. The second line on this page sits outside, the way the sample shows it, and it still runs because the sandbox reads the whole script. An outside line has a weaker name in the report. Keep the habit that every expect lives inside a `pm.test`. The sample shows both shapes so you can tell the status line from the name line.

| | Test script | Collection name |
| --- | --- | --- |
| What it is | A check of status and a field on the response | The title of a list of requests |
| Syntax | `pm.test` and `pm.expect(...).to.eql` | desk-cards |
| When to use | When you ask whether the answer is right | When you need to find the list |
| Speed or memory | Two compares, on that same response | One string, and not a check |
| Common pitfall | Calling status 200 the whole pass | Treating the title as the expected name |

Pick the script for the check, because it reads both the status and the field. The collection name only calls the list.

## Example

This script is the main example of the chapter. The first line asks for status 200. The second line asks for the name Meera.

```js
pm.test("status is 200", function () {
  pm.response.to.have.status(200);
});
pm.expect(pm.response.json().name).to.eql("Meera");
```

The result below is a sample, and this page does not call a server. The body name is Asha and the status is 200.

```json
{
  "name": "Asha",
  "fee": 40
}
```

```output
status is 200 passed
AssertionError: expected 'Asha' to deeply equal 'Meera'
```

`pm.response.to.have.status(200)` passes, because the number is 200. `to.eql("Meera")` fails, because Asha is not Meera. The collection title is not in this script. The fee 40 does not stop this fail, because expect reads only `name`. If the name is Meera and the status is 200, both lines pass.

Try it yourself. The status is 500 and the name is Meera. Which line fails, and why does the title not enter it?

:::answer
`pm.test("status is 200")` fails, because the number is 500. The name Meera can pass the second line. The title desk-cards is not the expected value. The script reads the facts of the response, not the folder name.
:::

## Common mistakes

- Treating the collection name as a pass when the body name differs.
- Checking only status 200 and dropping `pm.expect`.
- Copying the expected name from the title instead of writing it in the script.
- Calling `pm.response.json()` when the body is not JSON, and calling that a name error.
- Treating Meera and meera as the same value. `eql` asks for the exact value.

## Summary

- **Script.** A Postman test runs on the request response, in the Tests tab.
- **Status.** `pm.test` asks for the number 200 and shows its name in the report.
- **Name.** `pm.expect(...name).to.eql("Meera")` matches the field to Meera.
- **Asha.** The name Asha with status 200 fails the expect.
- **Not the title.** The collection name is not the expected value. It calls the list.

The next chapter is REST Assured. The same status and name are written there as a Java chain of `given`, `when`, and `then`.

## Practice

1. How does the sample script check the status and the name?

:::answer
Inside `pm.test("status is 200")`, `pm.response.to.have.status(200)` asks for the number. `pm.expect(pm.response.json().name).to.eql("Meera")` matches the JSON name to Meera. Both are the script of the request. The collection title does not enter these calls.
:::

2. The status is 200 and the name is Asha. Which line passes, and which line fails?

:::answer
The status `pm.test` passes. `to.eql("Meera")` fails, because Asha is not Meera. The message shows expected Meera and actual Asha. A status-only test would leave this bug green.
:::

## Interview Q&A

:::qa
What does a Postman test check?
---
A Postman test is the JavaScript that checks the status and one field on the request response. `pm.test` asks for status 200. `pm.expect(pm.response.json().name).to.eql("Meera")` matches the name to Meera. The collection name does not enter that check. The title calls the list. The expected value is written inside the script.
:::

:::qa
Why do status 200 and the name Asha fail?
---
The expected name is Meera and the actual name is Asha. `eql` asks for the whole value, so an assertion error arrives. The status `pm.test` can pass, because the number is 200. A status-only check hides the wrong name. When both lines are in the Tests tab, the first green does not hide the second bug.
:::

:::qa
Why does the name of `pm.test` show in the report?
---
The first argument is the label of the check. On a fail the report shows `status is 200`, not desk-cards. Name it from the behaviour, not from the folder title. If you write `pm.expect` inside that function, the field fail shows under the same label. An outside line still runs, but its name is weaker in the report.
:::

:::qa
Why can the collection name not become the expected name?
---
The collection name can change when you clean up the folder. The body name should still be Meera. If you turn the title into the expected value, a rename breaks the test even when the response is right. Write the expected value inside `eql`. The list name does a different job. It does not read the response at all.
:::

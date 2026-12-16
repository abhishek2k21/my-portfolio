---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "A Postman test is a script on the request that checks the status and a field. The collection name is not the check."
tags: ["postman", "test"]
code: java
template: concept
---

## Why it matters

The collection can be named desk-cards while the body name is Asha. You can still write pass, because the list title sounds like the case you wanted. The script runs on the request, not on the title. Status 200 and the field Meera are both required. Where you'll see this in a real job: a 200 with the wrong field hides behind a green collection, so the test writes its own expected name.

## Definition

A Postman test is a script that runs on the response of a request. The English term is test script. It checks the status code and one field. The collection name is not that check. On this page, status 200 and name Meera produce pass. Name Asha with expected name Meera produces fail, even when the status is 200. Tiny example: `test(200, "Meera")` says pass. `test(200, "Asha", "Meera")` says fail. The Postman line below is an example. It is not executed here.

## How it works

### The script is on the request, not on the collection

The collection name calls the list. It does not read the response. You can name the folder desk-cards and still receive Asha in the body. Those are different facts. The test script sits on the request whose response arrived. The script asks two questions. What is the status. What is the name field. If both are right, the result is pass. If either differs, the result is fail. Status 200 alone is not a pass, because a wrong name can arrive with a 200. The name Meera alone is not a pass either, because a status of 500 means the server failed and the name can be an old copy. The method keeps both facts in one if. When the first fails, the second is not called a pass.

Do not turn the collection title into the expected value. The title can change when you tidy the folder name. The body name should still be Meera. The expected name is written inside the script. It is not copied from the title. That is why the second program takes the expected name as its own argument. Asha is actual. Meera is expected. They are not equal, so the result is fail.

### The line is an example, and it does not run

The real Postman line compares the status with 200. It sits in a text fence, not in a Java file, because Postman does not run here. `pm` is the Postman object. `pm.response.code` is the status number. `eql(200)` asks for equality. This page does not execute that line. The Java method makes the same decision: status 200 and name Meera. The build does not call a server. The numbers and the name are arguments to the method. A down host cannot change the output, because there is no host.

```text
pm.expect(pm.response.code).to.eql(200);
```

That line looks only at the status. The method on this page also looks at the name, because 200 alone lets a wrong name through. In a real script a second line would sit on the name field. That detail is here, not in another library. You compare `name` with `"Meera"`. The collection name never enters that compare.

### The word fail is doing the work

Pass means both facts match. Fail means at least one fact differs. On this page fail is one word, because the second program shows a name difference while the status stays 200. You can see that 200 did not save the case. If the method looked only at status, the Asha call would pass too. That is the bug. The name compare sits inside the if, after the status. `equals` looks at the letters. Meera and Asha are different letters. Case matters too. `"meera"` and `"Meera"` are not treated as the same here, because the expected value is exact. The program does not send a lower-case Meera. The rule is that expected is what the contract names, not the folder title.

| | Test script | Collection name |
| --- | --- | --- |
| What it is | A check of status and a field on the response | The title of a list of requests |
| Syntax | status `200` and name `Meera` | desk-cards |
| When to use | When you ask whether the answer is right | When you need to find the list |
| Speed or memory | Two compares, no call | One string, no check |
| Common pitfall | Calling status 200 alone a pass | Treating the title as the expected name |

Pick the script for the check, because it looks at the status and the field. The collection name only calls the list.

## Example

The first program looks at status 200 and the name Meera. Before the output, guess whether the line is pass or fail.

```java MeeraPass.java run
public class MeeraPass {
    static String test(int status, String name) {
        if (status == 200 && "Meera".equals(name)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the script checks status and the name, not the collection title
        System.out.println(test(200, "Meera"));
    }
}
```

**Expected output**

```output
pass
```

The status is 200 and the name is Meera, so both conditions are true and the line is pass. The collection title is not in this call. The build does not call a server. The `pm.expect` line in the text fence did not run here.

The second program keeps the actual name Asha and the expected name Meera. Before the output, guess whether a 200 still passes or fails.

```java AshaFail.java run
public class AshaFail {
    static String test(int status, String name, String expected) {
        if (status == 200 && expected.equals(name)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the name is Asha and the expected name is Meera
        System.out.println(test(200, "Asha", "Meera"));
    }
}
```

**Expected output**

```output
fail
```

The status is 200, and the name Asha still does not match the expected name Meera. The method returns fail. A status-only look would have turned this into a pass. The script does not drop the field. Postman was not executed here.

Try it yourself. The status is 200, the actual name is Asha, and the expected name is Meera. What is the result, and why does the collection title not enter it?

:::answer
The result is fail. Asha and Meera are different letters, even when the status is 200. The collection title is the name of the list. It is not the expected field. The script runs on the response of the request, not on the folder title.
:::

## Common mistakes

- Treating the collection name as a pass when the body name is different.
- Checking only status 200 and skipping the name field.
- Copying the expected name from the title instead of writing it in the script.
- Treating the `pm.expect` line as a run on this page. It is an example. It is not executed.
- Treating Meera and meera as the same when the expected value asks for exact letters.

## Summary

- **Script.** A Postman test runs on the request and looks at the status plus one field.
- **Not the name.** The collection title is not the check. The expected name lives in the script.
- **Pass.** Status 200 and the name Meera together produce pass.
- **Fail.** If the name is Asha and the expected name is Meera, 200 is still a fail.
- **Example line.** `pm.expect` sits in text. The build does not call a server.

The next chapter is REST Assured. Given, when, and then are modeled there with plain methods.

## Practice

1. What is the result for status 200 and the name Meera, and where is the title in that result?

:::answer
The result is pass, because the status is 200 and the name is Meera. The collection title does not appear in the call. The script looks at two facts on the response. The list name is not one of those facts.
:::

2. What is the result for status 200, name Asha, and expected Meera?

:::answer
The result is fail. Asha does not match the expected name Meera. Status 200 does not save the case. A status-only check would be wrong here, because the wrong name would become a pass. The script requires both conditions.
:::

## Interview Q&A

:::qa
What does a Postman test check?
---
A Postman test is a script that checks the status and one field on the response of a request. On this page, status 200 and the name Meera are a pass. The collection name does not enter that check. The title calls the list. The expected value is written inside the script.
:::

:::qa
Why do status 200 and the name Asha fail?
---
The expected name is Meera and the actual name is Asha. The letters do not match, so the method returns fail. Status 200 alone is not a pass, because a wrong field can arrive with it. Both conditions sit in one if, so the first green does not hide the second bug.
:::

:::qa
Why does the `pm.expect` line not run on this page?
---
It is an example of real Postman syntax. `pm.response.code` is the status, and `eql(200)` asks for equality. Postman is not executed here, so the line sits in a text fence, not in a Java import. The Java method makes the same decision from plain arguments. The build does not call a server.
:::

:::qa
Why can the collection name not become the expected name?
---
The collection name can change when you tidy the folder. The body name should still be Meera. If you use the title as expected, a rename breaks the test even when the response is right. Write the expected value in the script. The list name does a different job.
:::

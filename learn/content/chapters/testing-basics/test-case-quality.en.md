---
title: "Test Case Quality"
slug: test-case-quality
section: testing-basics
description: "A useful case has a title that names the behaviour, short steps, and an expected result a second person can judge. One case, one behaviour."
tags: ["test-case", "expected", "atomic"]
code: java
template: concept
---

## Why it matters

A second person can run a case only when the title names the behaviour and the expected result means one thing. On "works" two people make two decisions. When size and price share one case, a red result does not say which rule broke. An interviewer asks for one behaviour and an expected result that can be judged. Where you'll see this in a real job: a case that says the cart line shows size S means the same pass or fail to everyone. A case that says works does not.

## Definition

A useful test case has a title that names the behaviour, short steps, and an expected result a second person can judge. The English term is test case, and this quality is those three things. One case holds one behaviour. A second behaviour is a second case.

Tiny example: the title is `Cart line shows size S`. The steps open the dress, choose S, and add it to the cart. The expected result is that same line. If the expected result is `works`, the case is weak, because the second person does not know whether S showed up.

## How it works

### The title names the behaviour

The title is not a method name. "Click the size chip" is a step. The title still says what broke after the fail: the cart line shows size S. "Test size" or "case 1" is empty after the fail. The reader does not know which size or which screen. The title is also not so long that it becomes a copy of the steps. One behaviour, one short name. A password case takes a different title. The size title does not hide the password inside it.

The steps are short so a second person can walk them without you. Three steps are enough: open the dress, choose S, add it to the cart. Ten clicks usually mix several behaviours. "Etc" is not a step. Etc means the writer does not know the next click either. Preconditions are a separate line, such as the demo user exists. A password is not pasted into the steps. The demo user's name is.

### The expected result can be judged

The expected result is something a second person can answer yes or no. `Cart line shows size S` is a yes or a no. `works` is not. One reader calls the home screen works. Another calls only the button works. Both can write pass when the size is M. That is why the model prints `weak` when the expected word is `works`. Filled is not enough. The word has to mean one thing.

The expected result comes from the rule, not from your hope. If the rule says size S, the expected result is S. If the screen shows M, the case fails, and that fail is useful because both people know M is not S. Do not write "the correct size" until correct means S. Write S. A screenshot does not replace the expected result. Write the line first, then a picture if the text is not enough.

### One case, one behaviour

One fail should have one reason. If size and price share a case, red does not say whether the size was wrong or the price was wrong. Write two cases. A long list is not the problem. A vague list is. The price expected result comes from the sheet. The size expected result comes from S. Join both in one expected line and the judge is two questions again.

A second person judges without the author in the room, so the expected result lives on the page, not in your head. If you stand beside them, "works" can seem fine, because you point at the size with your hand. You will not be there tomorrow. Then only the written line speaks. If the line is `Cart line shows size S`, they can see yes or no. If the line is `works`, they guess what you meant. An expected result that needs a guess makes the case weak, even when the title looks tidy.

A case does not ride on another case's side effect. Each one brings its own dress. If the first case leaves S in the cart and the second assumes that cart, a new order changes the result. Run the second alone and it sticks. Bring your own row. That is the quality, not a slogan about speed. The model prints `pass` when the title, the steps, and the expected result are all filled and the expected result is not `works`. The second model shows only `works` and says `weak`. Do not treat a filled `works` as a pass.

| | Useful case | Weak case |
| --- | --- | --- |
| What it is | The title names the behaviour, and the expected result can be judged | The expected word is `works` |
| Syntax | `Cart line shows size S` | `works` |
| When to use | A second person can say yes or no | Never, it cannot be judged |
| Performance or memory | One behaviour, short steps | One word, two meanings |
| Common pitfall | Mixing size and price in one case | Treating `works` as a filled expected result |

Pick a useful case when a second person must judge it, because the expected result `Cart line shows size S` means one thing. Do not pick `works`, because two people make two decisions.

The programs below are lesson models. They are not a test tool. They call a filled case pass and `works` weak. No dress opens by itself here.

## Example

The first model fills the title, the steps, and the expected result. Is it pass or weak? Guess.

```java FilledCase.java run
public class FilledCase {
    public static void main(String[] args) {
        // lesson model: a useful case has a behaviour title, short steps, and a judgeable expected result
        String title = "Cart line shows size S";
        String steps = "Open the dress. Choose S. Add it.";
        String expected = "Cart line shows size S";
        boolean filled = !title.isEmpty() && !steps.isEmpty() && !expected.isEmpty();
        boolean judgeable = !expected.equals("works");
        System.out.println(filled && judgeable ? "pass" : "weak");
    }
}
```

The expected result names size S. Will it pass or be weak? Guess, then read the output.

```output
pass
```

It prints `pass` because the title names the behaviour, the steps are short, and the expected result is `Cart line shows size S`. A second person can look at the cart line and say yes or no. This is one behaviour. The price is not in this case.

The second model sets the expected result to `works`. Guess the line.

```java WorksWord.java run
public class WorksWord {
    public static void main(String[] args) {
        // lesson model: the expected result "works" is too vague for a second person to judge
        String title = "Cart line shows size S";
        String steps = "Open the dress. Choose S. Add it.";
        String expected = "works";
        boolean filled = !title.isEmpty() && !steps.isEmpty() && !expected.isEmpty();
        boolean judgeable = !expected.equals("works");
        System.out.println(filled && judgeable ? "pass" : "weak");
    }
}
```

The fields are filled, but the expected result is `works`. Will it pass or be weak? Guess, then read the output.

```output
weak
```

It prints `weak` because the expected word is `works`. The title and the steps are filled, and the case is still weak. Two people take two meanings from `works`. Size M can look like works to someone. `Cart line shows size S` ends that argument.

Try it yourself. The expected result is `Cart line shows size S and price 100`. Do you keep one case or split it, and why?

:::answer
Split it. Size and price are two behaviours. Red would not say which one broke. One case says size S. The other says the price. Both keep short steps, and each expected result means one thing.
:::

## Common mistakes

- Using a title such as "test size" or "case 1".
- Writing `works` as the expected result and treating it as filled.
- Mixing size and price in one case.
- Writing "etc" in the steps.
- Running the second case on the cart the first case left behind.

## Summary

- **Title.** A useful title names the behaviour, not a method.
- **Steps.** The steps are short so a second person can walk them.
- **Expected.** `Cart line shows size S` can be judged. `works` cannot.
- **One behaviour.** One case holds one rule. Size and price are separate.
- **Model.** These programs show pass and weak. They are not a test tool.

The next course is UI Automation. There you repeat the case that became something a second person can judge here.

## Practice

1. The title, the steps, and the expected result are all filled. The expected result is `works`. What does the model print?

:::answer
The model prints `weak`. Filled is not enough. `works` means two things to two people. When the expected result is `Cart line shows size S`, those same fields pass.
:::

2. One case asks for both size S and the price. How do you split it?

:::answer
Make two cases. The first expected result is that the cart line shows size S. The second expected result is that the price matches the sheet. One red then has one reason. The steps stay short. Each case brings its own dress.
:::

## Interview Q&A

:::qa
What does a useful test case contain?
---
The title names the behaviour, such as the cart line shows size S. The steps are short, so a second person can walk them without you. The expected result is something they can judge as yes or no. One case holds one behaviour. Works cannot take the place of that expected result.
:::

:::qa
Why is an expected result of works weak?
---
Two people take two meanings from works. One calls the home screen works. Another calls the button works. Size M can look like works to someone. Cart line shows size S means one thing. That is why the model prints weak on works, even when the title and the steps are filled.
:::

:::qa
Why keep one behaviour in one case?
---
One fail should have one reason. If size and price sit together, red does not say which rule broke. Two short cases keep the reason straight. Each case brings its own dress, so the cart left by the first case does not move the second.
:::

:::qa
What is the difference between a title and a step?
---
The title says what broke, such as the cart line shows size S. A step says what to do, such as Choose S. Click the size chip is not a title. Test size and case 1 are empty after a fail. Keep the title short enough that it does not become a copy of the steps.
:::

---
title: "Test Case Quality"
slug: test-case-quality
section: testing-basics
description: "A strong case has a title, steps, and an expected result. Too many steps make it weak. A program prints pass or fail."
tags: [test-case, quality, atomic]
---

## Introduction

The quality of a test case is that another person can run it without you and reach one meaning of pass or fail. The title states behaviour. Preconditions name the data and the account. Steps stay short. The expected result is concrete. The lesson story is a size select: the user picks a small size and the cart shows that same size. This is not a private catalogue from Myntra. It is a classroom dress with size S and price 100. The program CaseScore checks three fields and prints pass or fail. StepCount prints focused or weak from the number of steps. Both are plain Java, with no JUnit jar.

A weak case has the title test size, ten clicks in the steps, and the expected result works. When it fails, nobody knows whether the size was wrong or the price was wrong. An atomic case holds one behaviour. An independent case does not depend on another case's side effect. If the cart case depends on a shared user left behind by the login case, and login fails, the cart case is blocked rather than failed, and the suite gets slow. Each case should bring its own demo user or its own row. That was the shared-row point in the integration chapter. Here it is a rule of case design.

## 1. Parts of a case

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Parts of a case
subtitle: Like Myntra showing title steps expected
nodes: Title | Pre | Steps | Expect
captions: name | ready | how | pass
pill: ok | focus
step: 1. Title | The title says size S shows in the cart. | focus: 0
step: 2. Pre | The demo user and the dress id are in preconditions. | focus: 1
step: 3. Steps | Select and add are two steps. | focus: 2
step: 4. Expect | The cart line shows size S. | focus: 3
:::

### 1.1 Four parts

:::steps
title: Four parts
subtitle: Like Myntra and Four parts
nodes: Title | Pre | Steps | Expect
captions: name | ready | how | pass
pill: ok | focus
step: 1. Title | The title says size S shows in the cart. | focus: 0
step: 2. Pre | The demo user and the dress id are in preconditions. | focus: 1
step: 3. Steps | Select and add are two steps. | focus: 2
step: 4. Expect | The cart line shows size S. | focus: 3
:::

Keep the four parts apart. Title: the small size appears on the cart line. Preconditions: demo-buyer exists, dress lesson-1 has sizes S and M, price 100. Steps: open lesson-1, choose S, add to cart. Expected: the cart line shows lesson-1, size S, and price 100. Do not add an essay around the four. If price is a different rule, it is a different case: the price on the cart matches the sheet. Do not stuff it into the size case. A catalogue like Myntra can hold many checks on one dress. In the classroom you keep two cases, one for size and one for price, so a fail stops on one rule.

The title does not contain a method name. Click the size chip is a step, not a title. The title should still make sense after a fail. The password does not belong in preconditions. The demo user name does. The steps do not contain etc. Etc means the writer does not know either. The expected result does not say correct size unless correct means S. Write S. All of this is quality, not decoration. The program will later catch three empty fields: title, steps, and expected. You keep preconditions in their own column. An empty expected result prints fail.

### 1.2 One behaviour

:::steps
title: One behaviour
subtitle: Like Myntra and One behaviour
nodes: Size | Price | Wish | Split
captions: one | two | three | rows
pill: ok | focus
step: 1. Size | The size case looks only at size. | focus: 0
step: 2. Price | The price case looks only at price. | focus: 1
step: 3. Wish | Wishlist is a separate case. | focus: 2
step: 4. Split | Three expectations are three cases. | focus: 3
:::

Atomic means one fail has one reason. If you put size, price, and wishlist in one case, a red mark will not say which one broke. Write three cases. That is not a long list. It is a clear list. A product page on an app like Myntra shows many things. You do not put all of them in one script. You choose from the risks in the plan. A wrong size can be high risk because the user would wear the wrong dress. Wishlist can be low risk this sprint. The low-risk case stays short. It does not disappear.

Independent means case B does not wait for case A to pass. Each brings its own dress id, lesson-1 and lesson-2. If you leave lesson-1 in the cart in the first case and the second case assumes that cart, a new order changes the result. Parallel runs come later. You still want independence now because you will run one case alone while debugging. A shared cart behaves like a flaky test. Flaky means pass and fail with no product change. Bring your own row and remove your own row. That is the quality rule.

## 2. The score program

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: The score program
subtitle: Like Myntra showing an empty field fails
nodes: Full | No expect | No title | Pass
captions: ok | fail | fail | word
pill: ok | focus
step: 1. Full | All three fields print pass. | focus: 0
step: 2. No expect | An empty expected result prints fail. | focus: 1
step: 3. No title | An empty title prints fail. | focus: 2
step: 4. Pass | Pass means the three fields are present. | focus: 3
:::

### 2.1 CaseScore

:::steps
title: CaseScore
subtitle: Like Myntra and CaseScore
nodes: Full | No expect | No title | Pass
captions: ok | fail | fail | word
pill: ok | focus
step: 1. Full | All three fields print pass. | focus: 0
step: 2. No expect | An empty expected result prints fail. | focus: 1
step: 3. No title | An empty title prints fail. | focus: 2
step: 4. Pass | Pass means the three fields are present. | focus: 3
:::

CaseScore keeps a method named score. An empty title returns fail missing title. Empty steps return fail missing steps. An empty expected result returns fail missing expected. If all three are present, it returns pass. Main makes three calls. The first is happy: title, steps, and expected are filled, so pass. The second has an empty expected result, so fail missing expected. The third has an empty title, so fail missing title. The order is fixed. There is no JUnit annotation. These if statements show the same job an assertion will do: the field is present or it is not. This is not a concept model, because no missing library is being acted out. You can apply the same check by hand in a case review.

The program only catches an empty string. It does not catch a weak title such as test1. That is the second part of quality, and you see it with your eyes. The machine checks presence. You check meaning. You want both. If you trust only the program, the expected result works will pass because the string is not empty. So the review asks one more question: does the expected result contain a concrete word such as size S or a status? On a listing site like Myntra, looks good is not a pass. In the lesson, S and 100 are concrete. Write them.

Plain if statements print pass or fail. A case needs a title, steps, and an expected result. No JUnit jar is used here.

```java CaseScore.java run
public class CaseScore {
    static String score(String title, String steps, String expected) {
        if (title.isEmpty()) {
            return "fail missing title";
        }
        if (steps.isEmpty()) {
            return "fail missing steps";
        }
        if (expected.isEmpty()) {
            return "fail missing expected";
        }
        return "pass";
    }

    public static void main(String[] args) {
        // Three lesson cases. Empty text is the defect in the case itself.
        System.out.println(score("Login happy path", "Open login. Enter demo user.", "Home is shown"));
        System.out.println(score("Missing expected", "Open login.", ""));
        System.out.println(score("", "Open login.", "Home is shown"));
    }
}
```

**Expected output**

```output
pass
fail missing expected
fail missing title
```

### 2.2 Review order

:::steps
title: Review order
subtitle: Like Myntra and Review order
nodes: Empty | Meaning | Atomic | Alone
captions: program | eyes | one | row
pill: ok | focus
step: 1. Empty | First remove empty fields. | focus: 0
step: 2. Meaning | Then look at the words in the expected result. | focus: 1
step: 3. Atomic | Then look for more than one rule. | focus: 2
step: 4. Alone | Then look for a shared row. | focus: 3
:::

The review order goes from cheap to costly. First a presence check like CaseScore, because an empty field is the cheapest mistake. Then read the expected result with your eyes. Then ask whether the case holds two rules. Then ask whether it sits on another case's row. Four questions. Two minutes a case. Twenty minutes for ten cases. This is not a claim about a review meeting at Myntra. It is your classroom review. Give a classmate the case without saying what to do. If they get stuck, the case is weak. If they can run it, the case is doing its job.

Do not aim a failed review at the author of the case. You fix the case, not the person. A comment sounds like: the expected result says works, please name the size. A blame comment goes unread. This is the same habit as the bug report. Write the behaviour. The author's name is not the charge. When the case is fixed, the score should pass again and the meaning should pass too. Those are separate ticks. Do not merge presence and meaning into one tick, or the word works will slip back in.

## 3. How many steps

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: How many steps
subtitle: Like Myntra showing split a long case
nodes: Zero | Four | Twelve | Cut
captions: empty | focus | weak | split
pill: ok | focus
step: 1. Zero | Zero steps is fail empty. | focus: 0
step: 2. Four | Four steps is pass focused. | focus: 1
step: 3. Twelve | Twelve steps is weak split. | focus: 2
step: 4. Cut | Cut a long list into two cases. | focus: 3
:::

### 3.1 StepCount

:::steps
title: StepCount
subtitle: Like Myntra and StepCount
nodes: Zero | Four | Twelve | Cut
captions: empty | focus | weak | split
pill: ok | focus
step: 1. Zero | Zero steps is fail empty. | focus: 0
step: 2. Four | Four steps is pass focused. | focus: 1
step: 3. Twelve | Twelve steps is weak split. | focus: 2
step: 4. Cut | Cut a long list into two cases. | focus: 3
:::

The judge method in StepCount looks at the count. Zero or below is fail empty. One through eight is pass focused. Above eight is weak split this case. Main prints 0, 4, and 12. Four is a sound count because the size-select steps fit: open, choose, add, read the cart. Twelve happens when you put login, search, filter, sort, size, coupon, address, and payment in one case. That is not one behaviour. It is a whole journey, which can be a system smoke, not one functional case. The number eight is a lesson heuristic, not a company law. Understand it. Do not chant it.

When you split, give a new title. Do not write part 1 on the old title. Part 1 does not say the behaviour. Size S appears on the cart line and coupon lesson-10 reduces the price by 10 are two titles. The 10 is a classroom number, not a Myntra offer. Each new case has its own expected result. Delete the old long case or turn it into a smoke charter whose expected result is only that the door opens. Do not leave it pretending to be a functional case. StepCount reminds you that length hurts quality. A short case debugs faster.

A case with too many steps is weak. Zero steps fail the check. Four steps earn a focused pass.

```java StepCount.java run
public class StepCount {
    static String judge(int steps) {
        if (steps < 1) {
            return "fail empty";
        }
        if (steps > 8) {
            return "weak split this case";
        }
        return "pass focused";
    }

    public static void main(String[] args) {
        // A long case hides the failing step. Split it before you automate it.
        int[] counts = {0, 4, 12};
        for (int count : counts) {
            System.out.println(count + " " + judge(count));
        }
    }
}
```

**Expected output**

```output
0 fail empty
4 pass focused
12 weak split this case
```

### 3.2 The heuristic

:::steps
title: The heuristic
subtitle: Like Myntra and The heuristic
nodes: Count | Ask | Cut | Keep
captions: number | why | two | smoke
pill: ok | focus
step: 1. Count | Above eight, stop and ask. | focus: 0
step: 2. Ask | Are there two rules here? | focus: 1
step: 3. Cut | If yes, make two cases. | focus: 2
step: 4. Keep | Keep the journey in smoke. | focus: 3
:::

Do not turn the heuristic into a law. Sometimes nine steps are one wizard where you cannot assert in the middle. Then you write why you are above eight, and you note the middle expected result you cannot see. Keeping 12 steps quietly is weak. Keeping them with a written reason is honest. The program will print weak on 12. You may set that output aside only when the reason is in the case comment. Ignoring it without a reason makes the program useless. A flow like Myntra can be long. On the classroom dress you keep the steps short so you rarely need the reason.

A case with zero steps sometimes sneaks in under the name exploratory. Exploratory work has a charter, not an empty case. An empty case is fail empty. Fill it from the session note or remove it. A four-step case is pass focused, and you still read the meaning with your eyes. The program counts. It does not read the words. Run both programs together: presence first, then length, then your eyes. The three checks make quality. One of them alone is not enough. This is the last habit of the fundamentals track.

## 4. A last checklist

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: A last checklist
subtitle: Like Myntra showing before you run
nodes: Title | Expect | One | Own | Build
captions: behaviour | concrete | rule | row | id
pill: ok | focus
step: 1. Title | Does the title state behaviour? | focus: 0
step: 2. Expect | Is the expected result concrete? | focus: 1
step: 3. One | Is there only one rule? | focus: 2
step: 4. Own | Does this case have its own row? | focus: 3
step: 5. Build | Is the build id written? | focus: 4
:::

### 4.1 Five questions

:::steps
title: Five questions
subtitle: Like Myntra and Five questions
nodes: Title | Expect | One | Own | Build
captions: behaviour | concrete | rule | row | id
pill: ok | focus
step: 1. Title | Does the title state behaviour? | focus: 0
step: 2. Expect | Is the expected result concrete? | focus: 1
step: 3. One | Is there only one rule? | focus: 2
step: 4. Own | Does this case have its own row? | focus: 3
step: 5. Build | Is the build id written? | focus: 4
:::

The five questions are on the diagram, and the build id belongs on every run. Does the title state behaviour? Does the expected result contain S or 100? Is there one rule? Is there a dress id of its own? Is build lesson-42 written? Do not put the case in the suite without five yes answers. This is like entry, for a case. A team like Myntra will have its own checklist. You use yours here. You can write it on a card. When you write UI automation, these five questions come before the locator. A locator does not save an empty expected result.

If one question fails, keep the case as a draft, not in the suite. A draft is fine. An unfinished case in the suite gives false confidence. If CaseScore prints fail, it is still a draft. If StepCount prints weak, the draft needs a split. If your eyes see works, the draft needs new wording. Those are three different drafts. Do not merge them into one bad test. Each fix is different. With that precision you can review a case in an interview without a tool. The tool will later keep these same questions in code.

### 4.2 Close of the track

:::steps
title: Close of the track
subtitle: Like Myntra and Close of the track
nodes: Cycle | Level | Data | Case
captions: stlc | size | class | row
pill: ok | focus
step: 1. Cycle | STLC runs from analysis to closure. | focus: 0
step: 2. Level | The cheap level comes first. | focus: 1
step: 3. Data | The class and the edge stay apart. | focus: 2
step: 4. Case | One case is one rule. | focus: 3
:::

Remember this fundamentals track in one breath. STLC is the testing cycle. Level is size. Type is purpose. A boundary is an edge. An equivalence class is a set with the same treatment. A decision table is combinations. A bug's state changes with retest. A plan is scope. Manual work is a session or a script. A case has quality when another person can run it. The Java programs in these chapters ran with no network. The chapters marked none lived on paper. In the next track you will write a locator, and a browser still will not start. The concept-model comment will sit there.

The last practice is to take one weak case and split it into three drafts: an empty field, a long step list, and the word works. Write a separate fix for each draft. Then write one strong case with size S, its own dress id, and build lesson-42. Run the programs and match presence and length. Do not use a real Myntra SKU. Lesson-1 is enough. When another person can run this case, the fundamentals track is in your hands. The first question of the next track will be: which locator will find this expected text on the screen.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A strong case has one behaviour and a concrete expected result. | One behaviour and a concrete expected result.
line: I keep size and price in separate cases. | Size and price stay in separate cases.
line: An empty expected result is a fail. | An empty expected result fails.
line: Twelve steps are a signal to split the case. | Twelve steps mean split the case.
line: Each case brings its own row. | Each case brings its own row.
line: Another person should be able to run this case without me. | Another person can run this case without me.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Parts of a case.** Keep the four parts apart. Title: the small size appears on the cart line. Preconditions: demo-buyer exists, dress lesson-1 has sizes S and M, price 100. Steps: open lesson-1, choose S, add to cart. Expected: the cart line shows lesson-1, size S, and price 100. Do not add an essay around the four. If price is a different rule, it is a different case: the price on the cart matches the sheet. Do not stuff it into the size case. A catalogue like Myntra can hold many checks on one dress. In the classroom you keep two cases, one for size and one for price, so a fail stops on one rule.
- **2. The score program.** CaseScore keeps a method named score. An empty title returns fail missing title. Empty steps return fail missing steps. An empty expected result returns fail missing expected. If all three are present, it returns pass. Main makes three calls. The first is happy: title, steps, and expected are filled, so pass. The second has an empty expected result, so fail missing expected. The third has an empty title, so fail missing title. The order is fixed. There is no JUnit annotation. These if statements show the same job an assertion will do: the field is present or it is not. This is not a concept model, because no missing library is being acted out. You can apply the same check by hand in a case review.
- **3. How many steps.** The judge method in StepCount looks at the count. Zero or below is fail empty. One through eight is pass focused. Above eight is weak split this case. Main prints 0, 4, and 12. Four is a sound count because the size-select steps fit: open, choose, add, read the cart. Twelve happens when you put login, search, filter, sort, size, coupon, address, and payment in one case. That is not one behaviour. It is a whole journey, which can be a system smoke, not one functional case. The number eight is a lesson heuristic, not a company law. Understand it. Do not chant it.
- **4. A last checklist.** The five questions are on the diagram, and the build id belongs on every run. Does the title state behaviour? Does the expected result contain S or 100? Is there one rule? Is there a dress id of its own? Is build lesson-42 written? Do not put the case in the suite without five yes answers. This is like entry, for a case. A team like Myntra will have its own checklist. You use yours here. You can write it on a card. When you write UI automation, these five questions come before the locator. A locator does not save an empty expected result.

## Practice Questions

1. What does an atomic test case mean?

:::answer
**Answer:** One fail has one reason. Size, price, and wishlist are three cases, not one.

1. The title states one behaviour.
2. The expected result belongs to that behaviour.
3. A second rule is a separate case.
4. Low risk stays short. It does not disappear.

**Edges:** A whole journey can be a smoke, not one functional case.
:::

2. When does CaseScore print fail?

:::answer
**Answer:** When the title, the steps, or the expected result is empty. When all three are present, it prints pass.

1. This is not JUnit.
2. An empty expected result is its own line.
3. An empty title is its own line.
4. The string works will pass because it is not empty.

**Edges:** Read the meaning with your eyes. The program only checks presence.
:::

3. What do you do with a case that has twelve steps?

:::answer
**Answer:** You split it. StepCount prints weak split this case. Above eight is a lesson heuristic.

1. Do not keep a title that says part 1.
2. Each new case has its own expected result.
3. You can turn the journey into smoke.
4. Nine steps are fine when the reason is written.

**Edges:** The heuristic is not a law. Write the reason.
:::

4. How is an independent case different from a shared cart?

:::answer
**Answer:** An independent case brings its own dress id. A shared cart changes the result when the order changes.

1. Lesson-1 and lesson-2 are different ids.
2. A case should run alone while you debug.
3. A shared row behaves like a flaky test.
4. Remove your own row.

**Edges:** Do not seat the cart case on a side effect of login.
:::

5. Why is the expected result works weak?

:::answer
**Answer:** Every reader hears a different meaning. Size S or price 100 is concrete.

1. CaseScore will pass this string.
2. The eye review is separate.
3. Do not write etc in the steps.
4. Do not put a password in the preconditions.

**Edges:** A concrete word stops the fail on one rule.
:::

6. When do you put a case into the suite?

:::answer
**Answer:** When the title, the expected result, one rule, its own row, and the build id are five yes answers.

1. If one is missing, keep it as a draft.
2. Presence, length, and meaning are three ticks.
3. These questions come before a locator.
4. Use lesson-1 instead of a real SKU.

**Edges:** An unfinished case gives false confidence.
:::

## Assignment

Write one weak case whose title is test size, whose steps number 12, and whose expected result is works. Split it into three drafts and write a fix for each. Then write one strong case: dress lesson-1, size S, price 100, build lesson-42, and its own row. Using CaseScore and StepCount, say why the strong case passes presence and why 12 steps are weak. Do not use a real catalogue id. Write new Java only if you want to print your own count, and do not rename the classes on this page.

## Q&A

:::qa
What are the four parts of a strong test case?
---
A title that states behaviour, preconditions that name the data without a password, short steps, and a concrete expected result. An essay around them is not required.

Size and price are separate cases. One fail should have one reason. A page like Myntra can hold many checks. You choose from the risks in the plan.
:::

:::qa
Why is CaseScore not JUnit?
---
Because if statements print fail on an empty field. There is no annotation and no jar. It is the same presence check an assertion will do.

The program does not read meaning. Works is not empty, so it will pass. Look for a concrete word with your eyes. The two checks stay apart.
:::

:::qa
Where does the limit of eight steps come from?
---
It is a lesson heuristic, not a law. Above it, you ask whether two rules are present. If it is a wizard, write the reason. Twelve quiet steps are weak.

The program prints fail empty on 0, pass focused on 4, and weak split on 12. Turn the journey into smoke. Do not leave it as a functional case.
:::

:::qa
Why do you want an independent case?
---
So you can run it alone. A shared cart changes the result when the order changes and it looks flaky. Flaky means pass and fail with no product change.

Bring your own dress id and remove it. Do not seat the next case on a side effect of login. Debugging stays straight.
:::

:::qa
Why do you avoid blaming the author in a review?
---
Because the fix is in the case. The comment is about the words in the expected result: change works to size S. Blame goes unread.

Presence, length, and meaning are three different drafts. Do not merge them into one bad test. Each fix is different.
:::

:::qa
Which five questions come before a case enters the suite?
---
Does the title state behaviour? Is the expected result concrete? Is there one rule? Is there a row of its own? Is there a build id? If one answer is no, keep the draft.

That is entry for a case. The locator comes later and will not save an empty expected result. Lesson-1 is enough in place of a real SKU.
:::


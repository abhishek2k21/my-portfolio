---
title: "Conditions and loops"
slug: conditions-and-loops
section: javascript
code: js
description: "if, switch, for, while, break, and continue."
tags: [javascript, if, switch, loops]
---

## Introduction

A program does not stay in a straight line when it decides or repeats. if chooses one branch. A loop repeats one job while a condition stays true. In this chapter you will write if, else if, switch, for, and while. break stops the loop at once. continue skips only this iteration and moves to the next. The sample files show both on a fare and on a list of fares.

A condition wants a boolean, but JavaScript treats any value as truthy or falsy. 0, an empty string, null, undefined, NaN, and false are falsy. Other values are truthy, including an empty array. So if (fare) is wrong when a fare of 0 is valid. Write if (fare > 0). switch uses strict equality. A for index should be let, not var, so each iteration has its own block binding.

## 1. if and else

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: if and else
subtitle: Like Ola showing a fare band
nodes: if | else if | else
captions: first test | next test | fallback
pill: ok | focus
step: 1. First test | The first true condition wins. | focus: 0
step: 2. Next test | else if runs only when the one above is false. | focus: 1
step: 3. Fallback | else runs when no test is true. | focus: 2
:::

### 1.1 One branch

:::steps
title: One branch
subtitle: Like Ola and One branch
nodes: if | else if | else
captions: first test | next test | fallback
pill: ok | focus
step: 1. First test | The first true condition wins. | focus: 0
step: 2. Next test | else if runs only when the one above is false. | focus: 1
step: 3. Fallback | else runs when no test is true. | focus: 2
:::

After if, the test sits in parentheses and the body sits in curly braces. For a fare of 120, the first test fare < 100 is false. else if fare < 200 is true, so city prints and else is skipped. Only one branch runs. Write tests from top to bottom, smaller to larger, so the first win is the right one. If you write the large test first, the small one never arrives. The sample IfElse.js shows these three bands: short, city, and long.

Always use braces, even when the body is one line. Without braces the next statement can sit outside the if while you think it is inside. Write a nested if when there are two separate questions, such as fare > 0 and city === "Pune". Joining them with && in one test is often clearer. Both ways run. For a reader, keep one question in one test. In the assignment, try three fares: 80, 120, and 250, and match the three labels.

The fare is 120. It is not below 100, and it is below 200, so the file prints city.

```js IfElse.js run
// if chooses one branch from a fare
const fare = 120;
if (fare < 100) {
  console.log("short");
} else if (fare < 200) {
  console.log("city");
} else {
  console.log("long");
}
```

**Expected output**

```output
city
```

### 1.2 The truthy trap

:::steps
title: The truthy trap
subtitle: Like Ola and The truthy trap
nodes: 0 | Empty array | Compare
captions: falsy | truthy | write the test
pill: ok | focus
step: 1. Zero is falsy | if (0) does not enter. | focus: 0
step: 2. Empty array is truthy | if ([]) does enter. | focus: 1
step: 3. Write the real test | For a number, write > 0 or === 0. | focus: 2
:::

if (value) is fine only when you really mean presence and 0 or an empty string is not valid. A fare of 0 can be a free ride. if (fare) will skip it. if (fare !== undefined) asks about presence and still lets 0 in. An empty array is truthy, so if (items) treats an empty cart as yes. Check the length: items.length > 0. An empty object is truthy too. Remember these defaults so the condition means the boolean you have in mind.

NaN is falsy and it is also false in comparisons. if (NaN < 0) does not enter, and if (NaN > 0) does not either. Check Number.isFinite first. The string "0" is truthy, because it is not empty. A "0" from a form will enter if ("0") and will not become the number 0 until you call Number. Fix the type before the condition. The conversion from the operators chapter is useful here. A right test on the wrong type still decides wrong.

## 2. switch

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: switch
subtitle: Like Ola showing a city code
nodes: case | break | default
captions: match | stop | fallback
pill: ok | focus
step: 1. Match | case matches with ===. | focus: 0
step: 2. Stop | break stops the fall into the next case. | focus: 1
step: 3. Fallback | default runs when no case matches. | focus: 2
:::

### 2.1 case and break

:::steps
title: case and break
subtitle: Like Ola and case and break
nodes: case | break | default
captions: match | stop | fallback
pill: ok | focus
step: 1. Match | case matches with ===. | focus: 0
step: 2. Stop | break stops the fall into the next case. | focus: 1
step: 3. Fallback | default runs when no case matches. | focus: 2
:::

switch compares one value to several cases, with strict equality. switch (city) { case "Pune": ... break; } runs only when city is exactly "Pune". "pune" will not match. If you skip break, execution falls into the next case. Sometimes that is on purpose, when two cases share one body. Most of the time it is a bug. Write break at the end of each case unless you mark the fall-through with a comment. default comes last and is for an unknown city.

switch is weak for ranges. You cannot write fare < 100 as a case, because a case is a value, not a test. Keep ranges in if else if. switch is clear when one string or number has a fixed list: "card", "upi", "cash". Each case can be its own block, with curly braces, so a let stays inside that case. Without a block, let can collide with the next case. Use switch for a fixed list and if for a range. Do not force one onto the other.

### 2.2 When if is better

:::steps
title: When if is better
subtitle: Like Ola and When if is better
nodes: Range | List | Read
captions: if | switch | pick
pill: ok | focus
step: 1. Range | Smaller and larger belong to if. | focus: 0
step: 2. List | Fixed names belong to switch. | focus: 1
step: 3. Pick for the reader | Pick whichever is shorter to read. | focus: 2
:::

Fare bands are if, because they are comparisons. A payment method can be a switch, because it is three strings. If the list gets long, an object lookup also works, such as methods["upi"], which the objects chapter will cover. For now if and switch are enough. Avoid five nested ifs in one function. Each if is one question. If you are writing if inside else three times, think of an else if chain or a switch. A reader follows three levels comfortably, and after that they miss a branch.

The ternary fare < 100 ? "short" : "city" is an expression, not a statement. It is fine for a small two-way choice. Do not nest ternaries for three branches. if stays clearer to read. Keep a ternary in an assignment: const label = fare < 100 ? "short" : "city". Do not run it for a side effect in place of a statement. The sample uses if because there are three branches. You can try a ternary yourself on two branches and keep the same output.

## 3. Loops

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: Loops
subtitle: Like Ola showing a fare list
nodes: Init | Test | Update
captions: let i | i < length | i += 1
pill: ok | focus
step: 1. Init | let i = 0 runs once before the loop. | focus: 0
step: 2. Test | i < length is checked before each iteration. | focus: 1
step: 3. Update | i += 1 runs after the body. | focus: 2
:::

### 3.1 for and while

:::steps
title: for and while
subtitle: Like Ola and for and while
nodes: Init | Test | Update
captions: let i | i < length | i += 1
pill: ok | focus
step: 1. Init | let i = 0 runs once before the loop. | focus: 0
step: 2. Test | i < length is checked before each iteration. | focus: 1
step: 3. Update | i += 1 runs after the body. | focus: 2
:::

A for loop has three parts: init, test, and update. for (let i = 0; i < fares.length; i += 1) runs the index from 0 up to one less than length. The last index is length - 1, because arrays start at 0. The loop stops when the test is false. The update happens after the body. while keeps only the test. while (left > 0) runs until you decrease left inside. If you forget to decrease it, the loop never stops. The update slot is visible in for, so for is safer for an index loop.

In the sample, fares are [40, 0, 15]. continue skips 0. The total is 40 + 15, which is 55. Then while prints left from 3 down to 1, because the test happens first and it stops at 0. The output is 55, 3, 2, 1. for...of gives values, not the index: for (const fare of fares). Keep the classic for when you need the index. for...in gives keys and you should not use it on arrays, because it can bring string indexes and extra keys. Use for...of for values and for for the index.

The for loop adds only non-zero fares. continue skips zero. The while loop prints 3, 2, and 1.

```js Loops.js run
// for adds fares and continue skips a zero
const fares = [40, 0, 15];
let total = 0;
for (let i = 0; i < fares.length; i += 1) {
  if (fares[i] === 0) {
    continue;
  }
  total += fares[i];
}
console.log(total);
let left = 3;
while (left > 0) {
  console.log(left);
  left -= 1;
}
```

**Expected output**

```output
55
3
2
1
```

### 3.2 When a loop stops

:::steps
title: When a loop stops
subtitle: Like Ola and When a loop stops
nodes: Test | break | Infinite
captions: false | early | bug
pill: ok | focus
step: 1. Test fails | The loop ends when the test is false. | focus: 0
step: 2. break | break leaves immediately from inside. | focus: 1
step: 3. Infinite | Forgetting the update is an infinite loop. | focus: 2
:::

A loop stops when the test is false or when it hits break. break leaves the whole loop, not only this iteration. continue skips only this iteration. The sample uses continue so 0 is not added to the total and the loop still moves on. Write break when you found the first match and looking further is useless. Keep both inside an if. A break without an if ends the loop on the first iteration. Labeled break is for nested loops. At the start, one loop and one break.

An infinite loop stalls the Node process. In this course the while counter decreases, so it stops. If you write one yourself and the file does not return, kill the process and look for the update line. The for update should be i += 1, not i + 1. i + 1 calculates a value and throws it away. i does not change. That is a common bug. Write i += 1. Off-by-one is common too: i <= length walks one past the last index and reads undefined. Keep i < length.

## 4. break and continue

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: break and continue
subtitle: Like Ola showing a zero fare
nodes: See 0 | Skip | Add
captions: fare | continue | total
pill: ok | focus
step: 1. See zero | The loop sees 0. | focus: 0
step: 2. Skip the body | continue does not run the rest of the body this time. | focus: 1
step: 3. Add the rest | 40 and 15 go into the total. | focus: 2
:::

### 4.1 continue skips

:::steps
title: continue skips
subtitle: Like Ola and continue skips
nodes: See 0 | Skip | Add
captions: fare | continue | total
pill: ok | focus
step: 1. See zero | The loop sees 0. | focus: 0
step: 2. Skip the body | continue does not run the rest of the body this time. | focus: 1
step: 3. Add the rest | 40 and 15 go into the total. | focus: 2
:::

continue does not kill the loop. It jumps to the update, in a for, and the next iteration starts. In a while it goes back to the test, so forgetting the update before continue inside a while can make an infinite loop. In a for the update slot runs by itself, so continue is safe. That is why the sample keeps continue inside for. 0 is skipped, 40 and 15 are added, and the total is 55. If you write break instead of continue, the total is only 40 and 15 never appears. The difference between the two keywords is clear from the output.

A filter will arrive later in the arrays chapter as array.filter, which builds a new array. A loop is for now, when you are building one number such as a total. Learn both. A loop gives more control: break, continue, and the index. filter gives selection in fewer lines. A loop is direct for a total. filter will be cleaner for selection later. For now, write the loop until you can count index, test, and update on your fingers. Then cover the sample output and predict it yourself.

### 4.2 One loop is enough

:::steps
title: One loop is enough
subtitle: Like Ola and One loop is enough
nodes: Read | Decide | Update
captions: value | if | total
pill: ok | focus
step: 1. Read | Each iteration reads one value. | focus: 0
step: 2. Decide | if keeps or skips that value. | focus: 1
step: 3. Update | The total or the counter changes. | focus: 2
:::

One if inside one loop is enough at the start. A nested loop waits until you have two dimensions, such as rows and columns. A fare list is one dimension. Do not add a second loop until the first is clear. Declare total with let outside the loop, not const inside, because it changes. The index let i lives in the loop header. Inside the body, keep new names clear: fare, not x. Names say what the number is. x and temp hide bugs. The sample names fares, total, and left show that discipline.

When the loop ends, print the total once, not on every iteration, unless you are debugging. The sample prints the total first, then a separate while countdown. Two loops can live in one file when their jobs differ. Do not mix their variables. left and i are different. The functions chapter is next, where you will put this loop inside a function so the same total function still works when the fare list changes. For now it is fine to run the loop at the top level of the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Only the first true branch runs. | The first true branch runs.
line: Zero is falsy, so test the number directly. | 0 is falsy. Test the number directly.
line: switch matches with triple equals. | switch matches with triple equals.
line: Write break at the end of a case. | Write break at the end of a case.
line: A for loop updates the index after the body. | for updates the index after the body.
line: continue skips this pass. break leaves the loop. | continue skips this pass. break leaves the loop.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. if and else.** After if, the test sits in parentheses and the body sits in curly braces. For a fare of 120, the first test fare < 100 is false. else if fare < 200 is true, so city prints and else is skipped. Only one branch runs. Write tests from top to bottom, smaller to larger, so the first win is the right one. If you write the large test first, the small one never arrives. The sample IfElse.js shows these three bands: short, city, and long.
- **2. switch.** switch compares one value to several cases, with strict equality. switch (city) { case "Pune": ... break; } runs only when city is exactly "Pune". "pune" will not match. If you skip break, execution falls into the next case. Sometimes that is on purpose, when two cases share one body. Most of the time it is a bug. Write break at the end of each case unless you mark the fall-through with a comment. default comes last and is for an unknown city.
- **3. Loops.** A for loop has three parts: init, test, and update. for (let i = 0; i < fares.length; i += 1) runs the index from 0 up to one less than length. The last index is length - 1, because arrays start at 0. The loop stops when the test is false. The update happens after the body. while keeps only the test. while (left > 0) runs until you decrease left inside. If you forget to decrease it, the loop never stops. The update slot is visible in for, so for is safer for an index loop.
- **4. break and continue.** continue does not kill the loop. It jumps to the update, in a for, and the next iteration starts. In a while it goes back to the test, so forgetting the update before continue inside a while can make an infinite loop. In a for the update slot runs by itself, so continue is safe. That is why the sample keeps continue inside for. 0 is skipped, 40 and 15 are added, and the total is 55. If you write break instead of continue, the total is only 40 and 15 never appears. The difference between the two keywords is clear from the output.

## Practice Questions

1. Which branch runs for a fare of 120?

:::answer
**Answer:** city. 120 < 100 is false and 120 < 200 is true.

1. Only one branch runs.
2. else is skipped.
3. 80 would be short. 250 would be long.

**Edges:** Without braces the next line can sit outside the if.
:::

2. Why does if (fare) skip a zero fare?

:::answer
**Answer:** 0 is falsy. For presence write !== undefined, or > 0 when zero is invalid.

1. An empty array is truthy.
2. An empty string is falsy.
3. The string "0" is truthy.

**Edges:** NaN is false in comparisons.
:::

3. Why is break after a switch case?

:::answer
**Answer:** Without break the next case runs too.

1. The match uses ===.
2. default is for an unknown value.
3. Keep a range in if.

**Edges:** Fall-through only when a comment marks it.
:::

4. What is the last index of a for loop?

:::answer
**Answer:** length - 1. The test should be i < length.

1. The index starts at 0.
2. The update is i += 1, not i + 1.
3. i <= length reads undefined.

**Edges:** for...in can bring extra keys on arrays.
:::

5. What is the difference between continue and break?

:::answer
**Answer:** continue skips this iteration. break leaves the whole loop.

1. With continue the sample total is 55.
2. With break, 15 would not be added.
3. In a while, update before continue.

**Edges:** A break without if stops on the first pass.
:::

6. What is the most common reason for an infinite loop?

:::answer
**Answer:** The update never happens. i + 1 does not change i. In a while the counter never decreases.

1. Write i += 1.
2. Write left -= 1 inside the while.
3. Kill a stuck process.

**Edges:** A for update slot still runs after continue.
:::

## Assignment

Run IfElse.js separately at 80, 120, and 250 and match short, city, and long. Remove the braces and see whether the next console.log falls into the wrong branch, then put the braces back. Run Loops.js and write why the total is 55. Then replace continue with break and write the new output. Finally make the i + 1 mistake in a copy, kill the process, and write in a note why += is required. Do not use for...in.

## Q&A

:::qa
Why does only one branch run in if else if?
---
The first true test wins and the rest are skipped. For a fare of 120, < 100 is false and < 200 is true, so city runs and long does not.

Write tests from smaller to larger. Always use braces. Without braces the next statement can sit outside the if.
:::

:::qa
What is the difference between truthy and a boolean?
---
if treats any value as truthy or falsy. The falsy list is short: false, 0, an empty string, null, undefined, and NaN. An empty array is truthy.

If 0 is valid, do not write if (fare). Write if (fare > 0) or !== undefined. The string "0" is truthy. It is not the number.
:::

:::qa
Why is switch strict?
---
A case matches with ===. "Pune" and "pune" differ. Without break the next case runs too. default is for the unknown.

A range cannot be a case. Keep fare < 100 in if. A fixed list of strings is clear in switch. Keep let inside a case block.
:::

:::qa
What are the three parts of for?
---
Init runs once, the test runs before each iteration, and the update runs after the body. i goes from 0 to length - 1 when the test is i < length.

i + 1 is not an update. i += 1 is. i <= length reads undefined. for...of gives values. Do not put for...in on arrays.
:::

:::qa
How does continue change a total?
---
It skips the rest of this iteration's body. In the sample, 0 is not added, 40 and 15 are, and the total is 55. break would have left 15 out.

In a for, the update still runs after continue. In a while, the update must happen before continue, or the loop is infinite.
:::

:::qa
When does a loop become infinite?
---
When the test never becomes false. The counter never decreases in a while, or a for has i + 1 instead of i += 1. The process stalls.

Kill it and look at the update line. Off-by-one is a different bug: i <= length reads one extra undefined. Keep < length.
:::


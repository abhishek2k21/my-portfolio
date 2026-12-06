---
title: Operators
slug: operators
section: javascript
code: js
description: "Arithmetic, strict equality, logical operators, and nullish coalescing."
tags: [javascript, operators, equality, nullish]
---

## Introduction

An operator is the mark that adds values, compares them, or combines them. Plus adds two numbers and also sticks two strings together. That double job creates bugs. In this chapter you will see arithmetic, strict equality, logical and and or, and nullish coalescing. Strict equality === does not change types. Loose equality == does. Keep === in an everyday file.

Nullish means null or undefined. ?? gives a fallback only for those two. || gives a fallback for every falsy value, such as 0 and an empty string. An amount of 0 can be valid, so || puts the wrong default on it. The sample file prints that difference. Arithmetic first, then comparison. Both files run in Node and the output is fixed.

## 1. Arithmetic

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Arithmetic
subtitle: Like Razorpay showing a bill and a tip
nodes: Plus | Divide | Remainder
captions: 240 | 5 | 20
pill: ok | focus
step: 1. Add | bill plus tip is 240. | focus: 0
step: 2. Divide | Dividing 200 by 40 gives 5. | focus: 1
step: 3. Remainder | The remainder of 200 % 30 is 20. | focus: 2
:::

### 1.1 From plus to remainder

:::steps
title: From plus to remainder
subtitle: Like Razorpay and From plus to remainder
nodes: Plus | Divide | Remainder
captions: 240 | 5 | 20
pill: ok | focus
step: 1. Add | bill plus tip is 240. | focus: 0
step: 2. Divide | Dividing 200 by 40 gives 5. | focus: 1
step: 3. Remainder | The remainder of 200 % 30 is 20. | focus: 2
:::

+, -, *, /, %, and ** are the arithmetic operators. % is remainder, not percent. 200 % 30 is 20, because 30 * 6 is 180 and 20 is left. ** is power. 2 ** 3 is 8. Division is never integer division. 5 / 2 is 2.5, not 2. In the sample, 200 / 40 is exactly 5, so the decimal surprise does not appear. When numbers do not divide evenly, the binary fraction from the values chapter comes back.

The sample file takes a bill of 200 and a tip of 40. Plus is 240, minus is 160, twice the tip is 80, divide is 5, and 200 % 30 is 20. Calculate those five lines yourself and match the file. If you expect 200 / 40 to print 5.0, the print is still 5, because a trailing zero is not shown. With negative numbers, the remainder takes the sign of the dividend. Keep amounts positive at the start so the sign rule can wait.

This file prints plus, minus, multiply, divide, and remainder on a bill and a tip. Dividing 200 by 40 prints 5.

```js Arithmetic.js run
// Arithmetic on two rupee amounts
const bill = 200;
const tip = 40;
console.log(bill + tip);
console.log(bill - tip);
console.log(tip * 2);
console.log(bill / tip);
console.log(bill % 30);
```

**Expected output**

```output
240
160
80
5
20
```

### 1.2 Plus also sticks strings

:::steps
title: Plus also sticks strings
subtitle: Like Razorpay and Plus also sticks strings
nodes: Number | String | Convert
captions: add | join | Number
pill: ok | focus
step: 1. Two numbers | 40 + 2 is the number 42. | focus: 0
step: 2. A string nearby | "40" + 2 becomes the string 402. | focus: 1
step: 3. Convert on purpose | Make a number first with Number("40"). | focus: 2
:::

If either side of plus is a string, JavaScript turns the other side into a string and sticks them. "40" + 2 is the string "402", not the number 42. 2 + 2 + "px" first makes the number 4, then "4px". Order matters. "px" + 2 + 2 is "px22", because the first string turns the rest into strings. This bug arrives from a form input, because an input's value is always a string. Call Number(value) before you add an amount.

Number("") is 0. Number(" ") is also 0. Number("12px") is NaN. NaN is not === to anything, not even itself. Use Number.isNaN(value). Do not write value === NaN. Number.isFinite rejects both infinity and NaN. Check a string from a form this way, then add. The minus operator tries to turn a string into a number: "40" - 2 is 38. Plus sticks. Minus does not. Remember that asymmetry.

## 2. Comparison

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Comparison
subtitle: Like Razorpay showing a strict check
nodes: === | == | null
captions: no coerce | coerces | special
pill: ok | focus
step: 1. Strict | === looks at both type and value. | focus: 0
step: 2. Loose | == changes types first. | focus: 1
step: 3. One exception | null == undefined is true. === is false. | focus: 2
:::

### 2.1 === and ==

:::steps
title: === and ==
subtitle: Like Razorpay and === and ==
nodes: === | == | null
captions: no coerce | coerces | special
pill: ok | focus
step: 1. Strict | === looks at both type and value. | focus: 0
step: 2. Loose | == changes types first. | focus: 1
step: 3. One exception | null == undefined is true. === is false. | focus: 2
:::

=== is strict equality. 2 === 2 is true. 2 === "2" is false, because number and string differ. 0 === false is false. == is loose equality and coerces first, so 2 == "2" becomes true and 0 == false is also true. Those are surprises. Everyday comparison should be === and !==. != is loose too. One common place for == is value == null, which catches both null and undefined. The sample file prints these lines with labels.

<, >, <=, and >= are direct on numbers. On strings they are dictionary order, by character codes. "9" > "10" can be true because the first character 9 is greater than 1. Do not compare amounts as strings. Use Number first. Comparing objects with === is identity, not the data inside. Two separate { amount: 1 } objects are never ===. Looking inside the data is the objects chapter. Stay on primitives for now.

### 2.2 Relational edges

:::steps
title: Relational edges
subtitle: Like Razorpay and Relational edges
nodes: NaN | String | Sort
captions: unordered | codes | numbers
pill: ok | focus
step: 1. NaN | NaN does not win any comparison. | focus: 0
step: 2. String codes | String compare uses the first character. | focus: 1
step: 3. Sort numbers | Make numbers before you sort. | focus: 2
:::

NaN makes every relational comparison false. NaN < 1 is false and NaN > 1 is also false. You would then treat NaN as not smaller inside an if. Remove it first with Number.isNaN. Infinity is a number. 1 / 0 is Infinity in JavaScript, not an error. -1 / 0 is -Infinity. Do not show those raw in a UI. Check finite with Number.isFinite. The sample arithmetic file does not print these edges, because it stays on clean integers. The edges are in the prose so you remember them separately.

The default array sort sorts like strings. [10, 9, 2].sort() can give you 10, 2, 9. A numeric sort needs (a, b) => a - b. That is a warning before the arrays chapter. The operator rule is this: the value should be the type you think it is. Coercion changes the type quietly. === does not coerce, so it shows you the truth. Loose operators show you yes when the types differ.

## 3. Logical and ??

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Logical and ??
subtitle: Like Razorpay showing a zero amount
nodes: And | Or | Falsy
captions: both | either | 0 and empty
pill: ok | focus
step: 1. And | The and operator returns the first falsy value. | focus: 0
step: 2. Or | The or operator returns the first truthy value. | focus: 1
step: 3. Falsy list | 0, empty string, null, undefined, NaN, and false are falsy. | focus: 2
:::

### 3.1 && and ||

:::steps
title: && and ||
subtitle: Like Razorpay and && and ||
nodes: And | Or | Falsy
captions: both | either | 0 and empty
pill: ok | focus
step: 1. And | The and operator returns the first falsy value. | focus: 0
step: 2. Or | The or operator returns the first truthy value. | focus: 1
step: 3. Falsy list | 0, empty string, null, undefined, NaN, and false are falsy. | focus: 2
:::

&& and || do not only return true or false. They return one of the operand values. && returns the first falsy value, or the last value if all are truthy. || returns the first truthy value, or the last if all are falsy. true && false is false. false || true is true. Short-circuit means the second side does not run when the first already decides. false && risky() will not call risky. The falsy list is short: false, 0, "", null, undefined, and NaN. An empty array is truthy.

! flips a value into the opposite boolean. !0 is true. !!value turns a value into a real boolean. People sometimes use that for a flag. A comparison is clearer than !: count === 0. Do not make || the default for an amount. 0 is falsy, so amount || 100 turns a zero amount into 100. That job belongs to the next operator, ??. The sample file prints and and or on their own lines.

### 3.2 ?? is only nullish

:::steps
title: ?? is only nullish
subtitle: Like Razorpay and ?? is only nullish
nodes: 0 | Empty | null
captions: kept | kept | guest
pill: ok | focus
step: 1. Zero stays | 0 ?? 5 stays zero. | focus: 0
step: 2. Empty stays | An empty string ?? guest stays an empty string. | focus: 1
step: 3. null falls through | null ?? guest becomes guest. | focus: 2
:::

?? is nullish coalescing. It replaces only null and undefined. 0 ?? 5 is 0. "" ?? "guest" is the empty string. null ?? "guest" is "guest". That differs from ||, because || also replaces 0 and an empty string. Use ?? for defaults of an amount, a count, or a score. For a name default, decide whether an empty string should become guest. If an empty string also counts as missing, trim and check first. ?? alone is not enough.

The last three lines of the sample are exactly these: nullish zero 0, nullish empty "", and nullish null guest. The empty string is shown through JSON.stringify, because console.log of an empty string looks like a missing line. ?? has low precedence. Write "label " + (0 ?? 5). Without parentheses, plus joins first. Mixing && or || with ?? without parentheses is a syntax error. Add parentheses. This operator is newer and replaces old || defaults where 0 is valid.

This file prints strict equality, loose equality, logical operators, and nullish coalescing. An empty string is not nullish, so it stays.

```js Compare.js run
// Labels make coercion and nullish results easy to read
console.log("strict same " + (2 === 2));
console.log("strict text " + (2 === "2"));
console.log("strict bool " + (0 === false));
console.log("loose null " + (null == undefined));
console.log("strict null " + (null === undefined));
console.log("and " + (true && false));
console.log("or " + (false || true));
console.log("nullish zero " + (0 ?? 5));
console.log("nullish empty " + JSON.stringify("" ?? "guest"));
console.log("nullish null " + String(null ?? "guest"));
```

**Expected output**

```output
strict same true
strict text false
strict bool false
loose null true
strict null false
and false
or true
nullish zero 0
nullish empty ""
nullish null guest
```

## 4. Assignment

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Assignment
subtitle: Like Razorpay showing a counter
nodes: = | += | ++
captions: bind | add | one
pill: ok | focus
step: 1. Bind | = puts a new value on the name. | focus: 0
step: 2. Add to it | += adds into the old value. | focus: 1
step: 3. Plus one | ++ increases by one. | focus: 2
:::

### 4.1 += and ++

:::steps
title: += and ++
subtitle: Like Razorpay and += and ++
nodes: = | += | ++
captions: bind | add | one
pill: ok | focus
step: 1. Bind | = puts a new value on the name. | focus: 0
step: 2. Add to it | += adds into the old value. | focus: 1
step: 3. Plus one | ++ increases by one. | focus: 2
:::

= is assignment, not equality. count = 1 sets the name to 1. count = count + 1 reads the old value and adds one. count += 1 is the short form. count++ also adds one. Prefix ++count adds first and then gives the value. Postfix count++ gives the old value first and then adds. console.log(count++) on one line prints the old number. To avoid that confusion, write count += 1 on its own line, then print. The sample files show a straight result and keep increment separate.

+= on a const is an error, because it is a reassignment. A counter should be let. *=, -=, and /= exist too. Do not chain them on one line until reading gets hard. An assignment expression also returns a value, so let a = b = 1 sets both to 1 and b must already be declared. Avoid that style. One name, one assignment. The operators chapter ends here: math with +, checks with ===, defaults with ??, updates with +=.

### 4.2 Precedence

:::steps
title: Precedence
subtitle: Like Razorpay and Precedence
nodes: * | + | Paren
captions: first | second | force
pill: ok | focus
step: 1. Multiply first | * runs before plus. | focus: 0
step: 2. Plus second | Plus adds afterward. | focus: 1
step: 3. Parentheses | Parentheses force the order. | focus: 2
:::

2 + 3 * 4 is 14, not 20, because multiply happens first. Parentheses make (2 + 3) * 4 into 20. Comparison happens after plus, so 2 + 2 === 4 is true. && runs before ||. ?? has very low precedence and cannot mix with && without parentheses. When you are unsure, write parentheses. They have no cost, only clarity. The sample compare file keeps each expression in parentheses so the plus in the label does not mix with ??.

Unary plus +value tries to turn a string into a number, like Number(value). It is small and easy to hide. Number(value) is clearer to read. Unary minus flips the sign. typeof is also a unary operator and its precedence is like unary plus. typeof 40 + 2 sticks plus onto the string "number" and makes "number2". typeof (40 + 2) is "number". Parentheses save you here too. Read operators one at a time. Do not spin five of them on one line.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Percent sign means remainder, not percent. | % is remainder.
line: Plus sticks strings when one side is text. | Plus sticks strings.
line: Use triple equals so types stay as they are. | === does not change types.
line: Double question mark replaces only null or undefined. | ?? replaces only null or undefined.
line: Zero is falsy, so or is the wrong default for an amount. | 0 is falsy, so or is wrong for an amount.
line: Multiply happens before plus. | Multiply runs before plus.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Arithmetic.** +, -, *, /, %, and ** are the arithmetic operators. % is remainder, not percent. 200 % 30 is 20, because 30 * 6 is 180 and 20 is left. ** is power. 2 ** 3 is 8. Division is never integer division. 5 / 2 is 2.5, not 2. In the sample, 200 / 40 is exactly 5, so the decimal surprise does not appear. When numbers do not divide evenly, the binary fraction from the values chapter comes back.
- **2. Comparison.** === is strict equality. 2 === 2 is true. 2 === "2" is false, because number and string differ. 0 === false is false. == is loose equality and coerces first, so 2 == "2" becomes true and 0 == false is also true. Those are surprises. Everyday comparison should be === and !==. != is loose too. One common place for == is value == null, which catches both null and undefined. The sample file prints these lines with labels.
- **3. Logical and ??.** && and || do not only return true or false. They return one of the operand values. && returns the first falsy value, or the last value if all are truthy. || returns the first truthy value, or the last if all are falsy. true && false is false. false || true is true. Short-circuit means the second side does not run when the first already decides. false && risky() will not call risky. The falsy list is short: false, 0, "", null, undefined, and NaN. An empty array is truthy.
- **4. Assignment.** = is assignment, not equality. count = 1 sets the name to 1. count = count + 1 reads the old value and adds one. count += 1 is the short form. count++ also adds one. Prefix ++count adds first and then gives the value. Postfix count++ gives the old value first and then adds. console.log(count++) on one line prints the old number. To avoid that confusion, write count += 1 on its own line, then print. The sample files show a straight result and keep increment separate.

## Practice Questions

1. What is 200 % 30?

:::answer
**Answer:** 20. That is the remainder, not a percent.

1. 30 * 6 = 180.
2. 200 - 180 = 20.
3. That is the last line of the sample.

**Edges:** 5 / 2 is 2.5 in JavaScript.
:::

2. What does "40" + 2 make?

:::answer
**Answer:** The string 402. Plus sticks a string.

1. An input value is a string.
2. Convert with Number() first.
3. "40" - 2 is the number 38.

**Edges:** value === NaN is never true.
:::

3. Why is 2 === "2" false?

:::answer
**Answer:** The types differ and === does not coerce.

1. 2 == "2" is true, and it is loose.
2. 0 === false is false.
3. Write === every day.

**Edges:** null == undefined is true.
:::

4. What is the difference between 0 || 5 and 0 ?? 5?

:::answer
**Answer:** || gives 5 because 0 is falsy. ?? keeps 0 because 0 is not nullish.

1. The falsy list includes 0 and an empty string.
2. Nullish is only null and undefined.
3. Use ?? for an amount default.

**Edges:** An empty string ?? guest stays an empty string.
:::

5. Why does count++ show the old number in a print?

:::answer
**Answer:** Postfix gives the old value first, then adds one.

1. ++count adds first.
2. Write += 1 on its own line.
3. += on const is an error.

**Edges:** Assignment also returns a value.
:::

6. What is 2 + 3 * 4?

:::answer
**Answer:** 14. Multiply happens before plus.

1. (2 + 3) * 4 = 20.
2. typeof 40 + 2 is the string number2.
3. ?? needs parentheses.

**Edges:** && and ?? without parentheses is a syntax error.
:::

## Assignment

Run Arithmetic.js and match the five lines by calculating them yourself. Then in a new file print "40" + 2 and Number("40") + 2. Run Compare.js and write why 0 ?? 5 keeps zero and why 0 || 5 becomes five. Finally set let count = 0, call console.log(count++) on one line, then on a separate line do count += 1 and print. In a note, write the difference between postfix and +=. Also try += on a const and note the error.

## Q&A

:::qa
What does the % operator do?
---
It gives the remainder, not a percent. 200 % 30 is 20, because 30 * 6 is 180 and 20 is left. Division is not integer division. 5 / 2 is 2.5.

** is power. 2 ** 3 is 8. A negative remainder takes the sign of the dividend. Practice on positive numbers at the start.
:::

:::qa
When does plus stick strings?
---
When either side is a string. "40" + 2 is the string 402. Order matters. "px" + 2 + 2 is px22, and 2 + 2 + "px" is 4px.

A form input always gives a string. Convert with Number(). Number("12px") is NaN, and NaN === NaN is false. Use Number.isNaN.
:::

:::qa
Which of === and == should you write every day?
---
===. It does not change types. 2 === "2" is false. == coerces and makes that true. 0 == false is also true.

One known place is value == null, which catches both null and undefined. Keep the other comparisons as === and !==.
:::

:::qa
Why does || break an amount of 0?
---
0 is falsy. amount || 100 turns zero into 100. An empty string is falsy too. && and || return a value, not only a boolean.

?? replaces only null and undefined. 0 ?? 5 keeps zero. Use ?? for an amount, a count, and a score.
:::

:::qa
How does postfix ++ fool a print?
---
count++ returns the old value and adds one afterward. console.log(count++) shows the old number. ++count adds first.

The direct way is count += 1 on its own line, then print. += on const is an error. A counter should be let.
:::

:::qa
When do you add parentheses for precedence?
---
When the order is not obvious. 2 + 3 * 4 is 14, multiply first. typeof 40 + 2 makes the string number2. ?? has low precedence.

&& and ?? without parentheses is a syntax error. Parentheses are cheap. Write Number() instead of unary plus. It is clearer to read.
:::


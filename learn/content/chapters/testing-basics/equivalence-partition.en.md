---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "An equivalence class is a set of inputs the rule should treat the same way. One representative is enough for that set."
tags: [equivalence, partition, classes]
---

## Introduction

An equivalence class is a set of inputs the rule should treat the same way. One value represents that set, so you do not run every member. A partition splits inputs into groups that do not overlap. The lesson amount is valid from 100 to 5000 with both ends included. 99 sits in the below class, 100 through 5000 sit in the valid class, and 5001 sits in the above class. This is a classroom assumption, not a PhonePe wallet limit. A boundary is the edge of the class. The class is the whole set behind that edge.

A fresher often takes one value from the valid class and forgets the invalid side. An invalid class is still a class. Too small is one class and too big is another. A type mismatch can be a third, such as text where an amount belongs. Keep those out of the same row as the valid class. The program AmountClass gives every number exactly one bucket: below, valid, or above. RepSample picks one representative from each bucket: 50, 2550, and 5050. Both programs are real Java, with no network. The output is fixed.

## 1. Groups that do not overlap

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Groups that do not overlap
subtitle: Like PhonePe showing three classes
nodes: Below | Valid | Above | One
captions: 99 | 100 | 5001 | only
pill: ok | focus
step: 1. Below | 99 and anything smaller is the too-small class. | focus: 0
step: 2. Valid | 100 through 5000 is the valid class. | focus: 1
step: 3. Above | 5001 and anything larger is the too-big class. | focus: 2
step: 4. One | One value sits in only one bucket. | focus: 3
:::

### 1.1 Three buckets

:::steps
title: Three buckets
subtitle: Like PhonePe and Three buckets
nodes: Below | Valid | Above | One
captions: 99 | 100 | 5001 | only
pill: ok | focus
step: 1. Below | 99 and anything smaller is the too-small class. | focus: 0
step: 2. Valid | 100 through 5000 is the valid class. | focus: 1
step: 3. Above | 5001 and anything larger is the too-big class. | focus: 2
step: 4. One | One value sits in only one bucket. | focus: 3
:::

A partition is sound when every input lands in exactly one class. 100 is valid, not below, because the lesson range is closed. 5000 is valid too. 5001 is above. If your table shows 100 in both below and valid, the partition is broken. The program checks in this order: less than 100, then greater than 5000, and everything left is valid. Order matters. If you test valid first with a wrong condition, the edges can fall into two buckets. That is why the code checks the exclusive sides first and leaves valid for last.

Name the class by behaviour, not by a single number. Below says what the rule will do: reject the value as too small. 99 is only a sample. If the range changes tomorrow, 99 might become valid, and the class name below can stay while its representative changes. A payment screen like PhonePe can reject an amount, and you claim no live limit here. You write three names and one expected message for each: too small, accepted, and too big. The message should come from the requirement. If it is missing, write an analysis question. The class still exists while the exact text arrives later.

### 1.2 Invalid is a class too

:::steps
title: Invalid is a class too
subtitle: Like PhonePe and Invalid is a class too
nodes: Small | Big | Type | Empty
captions: low | high | text | blank
pill: ok | focus
step: 1. Small | Too small is one invalid class. | focus: 0
step: 2. Big | Too big is a second invalid class. | focus: 1
step: 3. Type | Text can be a third class. | focus: 2
step: 4. Empty | An empty field can be a fourth class. | focus: 3
:::

Do not fold the invalid side into one bucket named negative. Too small and too big can show different messages. The text abc is not a number, so its message can be a type error. An empty field can be a required error. Four classes, four representatives. If you write only bad input, a fail will not say which rule ran. The numeric program on this page shows only the three numeric buckets. Keep type and empty in a handwritten table, because they are not integers and AmountClass treats its inputs as numbers. Separate case, separate data type.

When a second rule hides inside a class, you split the partition. Suppose a valid amount runs from 100 to 5000, and amounts above 1000 need an extra confirmation. Then 100 to 1000 and 1001 to 5000 are different classes, because the system does not treat them the same way. The representatives differ too. You split from the requirement, not from a guess. If nobody wrote a confirmation rule, one valid class is enough. Write extra rows when the behaviour changes. That is the heart of equivalence: same treatment, same class. Different treatment, different class.

## 2. The representative

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The representative
subtitle: Like PhonePe showing one value for a whole class
nodes: 99 | 100 | 2500 | 5001
captions: below | edge | middle | above
pill: ok | focus
step: 1. 99 | 99 prints as below. | focus: 0
step: 2. 100 | 100 prints as valid. | focus: 1
step: 3. 2500 | 2500 prints as valid. | focus: 2
step: 4. 5001 | 5001 prints as above. | focus: 3
:::

### 2.1 AmountClass

:::steps
title: AmountClass
subtitle: Like PhonePe and AmountClass
nodes: 99 | 100 | 2500 | 5001
captions: below | edge | middle | above
pill: ok | focus
step: 1. 99 | 99 prints as below. | focus: 0
step: 2. 100 | 100 prints as valid. | focus: 1
step: 3. 2500 | 2500 prints as valid. | focus: 2
step: 4. 5001 | 5001 prints as above. | focus: 3
:::

AmountClass prints five values: 99 below, 100 valid, 2500 valid, 5000 valid, and 5001 above. 100 and 5000 are there so the closed ends show up in the valid bucket. 2500 is the middle representative. 99 and 5001 are invalid representatives just outside the edge. Match the output to your table. If you marked 100 as below, either your range is open or the table is wrong. The lesson is closed, so 100 is valid. The program comment says the bounds are a classroom assumption. No HTTP call runs. The bucket method is only if statements.

Compare this program with the boundary program. BoundaryCheck says included and excluded. AmountClass says below, valid, and above. They belong to the same range family, with different words. Included is part of the valid class. Excluded is part of the below class or the above class. You can map the words. In an interview say that partitioning chooses the classes and boundary analysis chooses the edges of those classes. A suite with only one of them is thin. Running only 2500 represents the valid class and skips the edges. Running only 100 represents an edge and assumes the middle.

This program places each amount into one equivalence class: below, valid, or above. The range belongs to the lesson.

```java AmountClass.java run
public class AmountClass {
    static String bucket(int amount) {
        if (amount < 100) {
            return "below";
        }
        if (amount > 5000) {
            return "above";
        }
        return "valid";
    }

    public static void main(String[] args) {
        // One value stands for its class. Bounds are a classroom assumption.
        int[] values = {99, 100, 2500, 5000, 5001};
        for (int value : values) {
            System.out.println(value + " " + bucket(value));
        }
    }
}
```

**Expected output**

```output
99 below
100 valid
2500 valid
5000 valid
5001 above
```

### 2.2 RepSample

:::steps
title: RepSample
subtitle: Like PhonePe and RepSample
nodes: Below | Middle | Above | Math
captions: 50 | 2550 | 5050 | formula
pill: ok | focus
step: 1. Below | The below representative is 50. | focus: 0
step: 2. Middle | The valid representative is 2550. | focus: 1
step: 3. Above | The above representative is 5050. | focus: 2
step: 4. Math | The numbers are computed from the bounds. | focus: 3
:::

RepSample turns a class name into a number. For below it computes 100 minus 50, which is 50. For valid it takes the average of 100 and 5000, which is 2550. For above it computes 5000 plus 50, which is 5050. These numbers are not a chant. They are a formula. Change the range and the representatives change while the class names stay. In an interview, write the bounds first, then one inside number. 50 is a safe member of the too-small class because it sits away from the edge at 99 and still expects the same treatment. Keep 99 in the edge case.

When you choose a representative, skip a random pick. Random gives a different number tomorrow and the test stops being deterministic. Keep a formula or a written sample. 2550 is a sound pick because it sits in the middle of the valid range, away from a hidden kink, unless the requirement adds a confirmation rule. If behaviour changes at 1000, 2550 falls into the wrong class and you must split. The program currently assumes one valid class. Remember that when you read the comment. The PhonePe name only says a payment field can have classes like these. The numbers belong to the lesson.

This program picks one representative from each class. Below, valid, and above stay separate inputs. The middle value samples the valid class.

```java RepSample.java run
public class RepSample {
    static int rep(String bucket) {
        if (bucket.equals("below")) {
            return 100 - 50;
        }
        if (bucket.equals("valid")) {
            return (100 + 5000) / 2;
        }
        return 5000 + 50;
    }

    public static void main(String[] args) {
        // Representatives are computed from the same lesson bounds.
        String[] names = {"below", "valid", "above"};
        for (String name : names) {
            System.out.println(name + " " + rep(name));
        }
    }
}
```

**Expected output**

```output
below 50
valid 2550
above 5050
```

## 3. Class and edge together

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Class and edge together
subtitle: Like PhonePe showing class first then the edge
nodes: Read | Split | Pick | Edge
captions: rule | groups | one | neighbour
pill: ok | focus
step: 1. Read | Count the treatments in the rule. | focus: 0
step: 2. Split | Build one class per treatment. | focus: 1
step: 3. Pick | Take one representative from each class. | focus: 2
step: 4. Edge | Write a boundary where the class changes. | focus: 3
:::

### 3.1 Order of work

:::steps
title: Order of work
subtitle: Like PhonePe and Order of work
nodes: Read | Split | Pick | Edge
captions: rule | groups | one | neighbour
pill: ok | focus
step: 1. Read | Count the treatments in the rule. | focus: 0
step: 2. Split | Build one class per treatment. | focus: 1
step: 3. Pick | Take one representative from each class. | focus: 2
step: 4. Edge | Write a boundary where the class changes. | focus: 3
:::

Keep this order of work. First find the different treatments in the requirement: reject small, accept, reject big. Then one class per treatment. Then one representative from each class, a little inside the edge. Then boundary values where the class changes. A representative of the valid class looks like 2550. The boundaries are 100 and 5000, with 99 and 5001 outside. You can call 99 a representative of the below class, and it sits so close to the edge that the boundary list is the cleaner home. Keep 50 as the representative and 99 as the edge. The two rows stay separate.

Avoid a duplicate in the suite. If 100 is in the boundary case and also in the valid representative, you are running the same input twice. Keep it in one place. Usually the edge stays in the boundary case and the representative stays in the middle. The count then tells the truth. In the report write: 3 classes, 3 representatives, 4 edge values. That is a lesson count. The size of a production suite at PhonePe is not on this page. Your goal is to explain why you want both 2550 and 100, not one of them alone.

### 3.2 A broken partition

:::steps
title: A broken partition
subtitle: Like PhonePe and A broken partition
nodes: Overlap | Hole | Mix | Fix
captions: two | none | type | split
pill: ok | focus
step: 1. Overlap | If 100 sits in two classes, the partition is broken. | focus: 0
step: 2. Hole | A value with no class is a hole. | focus: 1
step: 3. Mix | Keep abc out of a numeric class. | focus: 2
step: 4. Fix | Count the treatments again and rebuild the classes. | focus: 3
:::

Two defects show up: overlap and a hole. Overlap puts one value in two classes, such as 100 in both below and valid. A hole leaves a value in no class, such as cutting the range at 4999 and forgetting 5000. The program leaves no hole because every int lands in one of the three buckets. Your handwritten table can leave a hole. Check it against the five program lines. 100 should be valid. 5000 should be valid. If 5000 is missing from the table, the maximum edge is uncovered. A partition is complete when every planned input has one class and only one.

A mix happens when you call abc below. Below means numeric and too small. abc is a type class. Give it a separate expected result. If the product shows the same generic error for both, you can still keep the classes apart until you write that the treatment is truly the same. The same message is not proof of the same treatment. Sometimes the screen is lazy. Read the requirement. If the cause differs, keep the class and note that the message is shared. When the message improves later, your cases are already in the right place.

## 4. The interview line

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The interview line
subtitle: Like PhonePe showing say the class then the edge
nodes: Define | Example | Rep | Edge
captions: words | range | one | four
pill: ok | focus
step: 1. Define | A class is a set with the same treatment. | focus: 0
step: 2. Example | Say the lesson range 100 to 5000. | focus: 1
step: 3. Rep | 50, 2550, and 5050 are the representatives. | focus: 2
step: 4. Edge | 99, 100, 5000, and 5001 are the edges. | focus: 3
:::

### 4.1 Two minutes

:::steps
title: Two minutes
subtitle: Like PhonePe and Two minutes
nodes: Define | Example | Rep | Edge
captions: words | range | one | four
pill: ok | focus
step: 1. Define | A class is a set with the same treatment. | focus: 0
step: 2. Example | Say the lesson range 100 to 5000. | focus: 1
step: 3. Rep | 50, 2550, and 5050 are the representatives. | focus: 2
step: 4. Edge | 99, 100, 5000, and 5001 are the edges. | focus: 3
:::

In an interview, say the definition, then the example, then that the numbers are a lesson. The definition: an equivalence class is a set of inputs the rule should treat the same way, so one value represents the set. The example: 100 to 5000 inclusive is valid. The representatives: 50, 2550, and 5050. The edges: 99, 100, 5000, and 5001. Then one line: you would also keep a separate class for text and for an empty field. That fits in two minutes. Skip any memorised internal slab. PhonePe's public site describes UPI payments. The amount groups on the board are the lesson, not a PhonePe slab.

If the interviewer changes the range, apply the formula. Write the new minimum and the new maximum, take the average, and take one number outside. Let go of the old 2550. That is what RepSample does: it computes from the bounds. You can do the same by hand. If they ask how many cases, say classes plus edges, not the count of raw inputs. You cover infinite integers with a representative. That answer is steady because you do not promise an infinite list. You promise a finite set of rows where each treatment appears once.

### 4.2 Today's table

:::steps
title: Today's table
subtitle: Like PhonePe and Today's table
nodes: Name | Rep | Edge | Message
captions: class | inside | change | text
pill: ok | focus
step: 1. Name | Write the behaviour name of the class. | focus: 0
step: 2. Rep | Write one inside value. | focus: 1
step: 3. Edge | Write the value where the class changes. | focus: 2
step: 4. Message | Write the expected message or a question. | focus: 3
:::

Today's table has four columns: class name, representative, edge, and message. Three numeric rows, plus two extra rows for type and empty. If the message is missing, write question open in that column. Skip the assumed pass. The program lines check the numeric rows: 50 below, 2550 valid, 5050 above. The edge column holds 99, 100, 5000, and 5001. You can reuse this table as conditions in the decision-table chapter, after the classes are clean. A decision table helps when several conditions choose one action together. For one amount field, the partition is enough today.

The chapter is complete when you can spot overlap and a hole in a minute. Ask whether one value sits in two classes or in none. Then show the representative apart from the edge. Run the program and match the output. If you change the range, the expected output changes too, so leave the sample on this page intact. Write your own range under a new class name so the locked outputs of BoundaryCheck and AmountClass stay safe. The next chapter turns login and refund rules into tables of conditions. There the columns are yes and no conditions instead of classes.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An equivalence class is a set of inputs with the same treatment. | A class shares one treatment.
line: One representative stands for the whole set. | One representative stands for the set.
line: One hundred is valid on the closed lesson range. | On the closed lesson range, 100 is valid.
line: I keep text in its own class. | Text stays in its own class.
line: Overlap means one value sits in two classes. | Overlap puts one value in two classes.
line: I compute the representative from the bounds. | The representative comes from the bounds.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Groups that do not overlap.** A partition is sound when every input lands in exactly one class. 100 is valid, not below, because the lesson range is closed. 5000 is valid too. 5001 is above. If your table shows 100 in both below and valid, the partition is broken. The program checks in this order: less than 100, then greater than 5000, and everything left is valid. Order matters. If you test valid first with a wrong condition, the edges can fall into two buckets. That is why the code checks the exclusive sides first and leaves valid for last.
- **2. The representative.** AmountClass prints five values: 99 below, 100 valid, 2500 valid, 5000 valid, and 5001 above. 100 and 5000 are there so the closed ends show up in the valid bucket. 2500 is the middle representative. 99 and 5001 are invalid representatives just outside the edge. Match the output to your table. If you marked 100 as below, either your range is open or the table is wrong. The lesson is closed, so 100 is valid. The program comment says the bounds are a classroom assumption. No HTTP call runs. The bucket method is only if statements.
- **3. Class and edge together.** Keep this order of work. First find the different treatments in the requirement: reject small, accept, reject big. Then one class per treatment. Then one representative from each class, a little inside the edge. Then boundary values where the class changes. A representative of the valid class looks like 2550. The boundaries are 100 and 5000, with 99 and 5001 outside. You can call 99 a representative of the below class, and it sits so close to the edge that the boundary list is the cleaner home. Keep 50 as the representative and 99 as the edge. The two rows stay separate.
- **4. The interview line.** In an interview, say the definition, then the example, then that the numbers are a lesson. The definition: an equivalence class is a set of inputs the rule should treat the same way, so one value represents the set. The example: 100 to 5000 inclusive is valid. The representatives: 50, 2550, and 5050. The edges: 99, 100, 5000, and 5001. Then one line: you would also keep a separate class for text and for an empty field. That fits in two minutes. Skip any memorised internal slab. PhonePe's public site describes UPI payments. The amount groups on the board are the lesson, not a PhonePe slab.

## Practice Questions

1. What is the definition of an equivalence class?

:::answer
**Answer:** It is a set of inputs the rule should treat the same way. One representative is enough for that set.

1. Same treatment means the same class.
2. A different treatment means a different class.
3. The groups do not overlap.
4. The edge stays in a separate boundary case.

**Edges:** The invalid side is still split into classes, not one bucket named negative.
:::

2. On an inclusive 100 to 5000 range, which classes hold 100 and 5001?

:::answer
**Answer:** 100 is valid because the end is included. 5001 is above.

1. 99 is below.
2. 5000 is valid.
3. 2500 is a valid representative in the sample output.
4. The program prints five lines.

**Edges:** Marking 100 as below is wrong for the closed lesson.
:::

3. How does RepSample compute 50, 2550, and 5050?

:::answer
**Answer:** 50 is 100 minus 50. 2550 is the average of 100 and 5000. 5050 is 5000 plus 50.

1. The numbers come from a formula.
2. Representatives change when the range changes.
3. Class names can stay the same.
4. A random pick is not deterministic.

**Edges:** Keep 99 as the edge and 50 as the representative.
:::

4. What is the difference between overlap and a hole?

:::answer
**Answer:** Overlap puts one value in two classes. A hole leaves a value in no class.

1. 100 in both below and valid is overlap.
2. A missing 5000 is a hole.
3. The program gives every int one bucket.
4. Check the handwritten table against the five lines.

**Edges:** A partition is complete when every planned input has exactly one class.
:::

5. Why do you keep abc out of the below class?

:::answer
**Answer:** Below means numeric and too small. abc is a type class. Different cause, different expected result.

1. An empty field can be a required class.
2. The same error text is not always the same treatment.
3. Read the requirement.
4. The numeric program does not take text input.

**Edges:** Classes can stay apart even when a generic error appears, until you write that the treatment is the same.
:::

6. When does a hidden rule inside a class ask for a split?

:::answer
**Answer:** When the treatment changes, such as an extra confirmation above 1000. Then you get two valid classes.

1. Split from the requirement.
2. Skip extra rows that come only from a guess.
3. The representatives will differ.
4. The program currently assumes one valid class.

**Edges:** One valid class is enough when nobody wrote a confirmation rule.
:::

## Assignment

Choose a lesson range, such as marks from 40 to 75 inclusive. Name three classes, pick a representative for each, and write the edges. Compute the numbers from a formula, not from a random pick. Add two extra rows for type and empty. Then write a small program in the style of AmountClass, with a new class name, that prints below, valid, and above for your range. Leave the locked sample on this page unchanged.

## Q&A

:::qa
How do you use partitioning and boundaries together?
---
Classes come first, from the treatments. Each class gives one representative a little inside the edge. Boundary values come next, where the class changes.

A valid representative can be 2550, with edges at 100 and 5000. 99 and 5001 are the outside edges. Do not run the same input in two places. Count classes and edges separately in the report.
:::

:::qa
Why is one representative enough?
---
Because the rule treats that set the same way. If 50 and -1000 are both too small, they should share a message. The second number adds little unless a separate rule such as overflow exists.

The edge runs separately because the treatment changes there. The representative stays in the middle. That split keeps the suite small and useful.
:::

:::qa
How does the program prevent overlap?
---
The bucket method checks less than 100 first, then greater than 5000, and what remains is valid. One value reaches only one return.

100 prints as valid, not below. 5000 prints as valid. If your table shows two buckets, fix the table from the program. The order of the checks matters.
:::

:::qa
Why do you keep text input out of a numeric class?
---
The cause is different. abc is not a number. Below is a small number. The expected message can be a type error, not too small.

If the screen shows one generic text for both, the classes can stay apart until the requirement says the treatment is the same. AmountClass takes ints only, so the text case is written separately.
:::

:::qa
What do you recompute when the range changes?
---
Representatives and edges. Class names can stay while the treatments stay. The average and the outside number come from the formula.

Holding the old 2550 is the mistake. RepSample computes from the bounds. Keep a new range in a new class file so the output on this page still matches.
:::

:::qa
How many test cases would you promise in an interview?
---
As many as there are classes and edges, not as many as there are inputs. Each treatment appears once. In the lesson, three numeric classes and four edges are enough to discuss.

Type and empty are extra classes. You do not promise an infinite list. You promise a finite set of rows that someone can run again tomorrow.
:::


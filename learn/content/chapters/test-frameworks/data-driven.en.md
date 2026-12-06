---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "One loop prints three cases: 100, 0, and 10. A fail in the middle does not stop the loop."
tags: [parameterized, data, junit]
---

## Introduction

A data-driven test is one method and many rows. DataLoop prints three cases: case 1 pass 100, case 2 pass 0, and case 3 pass 10. Those are 25 times 4, 10 times 0, and 5 times 2. DataFail breaks the middle of the same three slots: case 2 fail expected 0 actual 9, and the loop still reaches case 3. Both are concept models because the ParameterizedTest jar is not here. The three totals like Zomato are a classroom. No framework starts. There are three rows so you do not learn the loop from one number.

A fresher copies three methods. The same assert three times, the same bug three times. A loop keeps the assert in one place. The row changes. A list like Zomato is long. You learn the rule from three. The UI data-driven chapter showed cities. Here the values are numbers, and the idea is the same. On a fail the loop does not stop in this model, so all three lines show. Real JUnit can stop at the first assert. Note the difference. Here the three lines are required.

## 1. Three passes

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Three passes
subtitle: Like Zomato showing 100, 0, and 10
nodes: One | Two | Three | Index
captions: 100 | 0 | 10 | i
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Index | The case number comes from i. | focus: 3
:::

### 1.1 The loop

:::steps
title: The loop
subtitle: Like Zomato and The loop
nodes: One | Two | Three | Index
captions: 100 | 0 | 10 | i
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Index | The case number comes from i. | focus: 3
:::

DataLoop keeps three arrays: price, qty, and expected. The index is the same. actual is price times qty. On a match, pass and the number. The first Zomato-like total is 100, from 25 and 4. Zero qty is the second row, total 0, which is valid when the rule allows zero. The third is 5 times 2, which is 10. Three cases sit in one for loop. Do not sort the arrays. The order is part of the output. A parameterized test would do this from a table. Here the table is an array. The concept-model comment is there because there is no annotation.

The case number starts at 1, not at index 0, because a reader understands 1. The print uses i plus 1. A tester like Zomato would find case 0 odd. You keep 1. Three rows are few and enough. A fourth row belongs in a new class. The old three lines stay locked. If you add 7, the expected file breaks. Do not add it. New class, new output, and more than three only when you can match it yourself.

Three cases sit in one loop. 25 times 4 is 100, 10 times 0 is 0, and 5 times 2 is 10. This models a parameterized test.

```java DataLoop.java run
public class DataLoop {
    public static void main(String[] args) {
        // concept-model
        int[] price = {25, 10, 5};
        int[] qty = {4, 0, 2};
        int[] expected = {100, 0, 10};
        for (int i = 0; i < price.length; i++) {
            int actual = price[i] * qty[i];
            if (actual == expected[i]) {
                System.out.println("case " + (i + 1) + " pass " + actual);
            } else {
                System.out.println("case " + (i + 1) + " fail " + actual);
            }
        }
    }
}
```

**Expected output**

```output
case 1 pass 100
case 2 pass 0
case 3 pass 10
```

### 1.2 A fail in the middle

:::steps
title: A fail in the middle
subtitle: Like Zomato and A fail in the middle
nodes: First | Mid | Last | Go
captions: pass | 9 | pass | on
pill: ok | focus
step: 1. First | case 1 is pass. | focus: 0
step: 2. Mid | case 2 is fail expected 0 actual 9. | focus: 1
step: 3. Last | case 3 is pass. | focus: 2
step: 4. Go | The loop reaches the third. | focus: 3
:::

DataFail keeps actual 100, 9, and 10 against expected 100, 0, and 10. The middle is wrong. The line is fail expected 0 actual 9. The loop does not return. The third pass still shows. One bad row in a Zomato list should not hide the rest. You can write the count 2 pass and 1 fail. Showing only the first fail is a lie. Here the first is pass, the second is fail, and the third is pass. The report keeps all three lines. Real JUnit will stop at one assert if you assert inside one method. In this model each row is its own line, so it continues. Remember the difference.

Where 9 came from is the bug question. Expected was 0, the zero qty. Actual 9 means some other factor. In a classroom story a Zomato total might include an extra item. You start from the message. case 2 fail alone is not enough. expected and actual are there. That is the format from the assertions chapter. You brought it into the loop. No new word. The same fail line. Three cases, one format.

The middle of three cases fails. The loop does not stop. Expected and actual are in the line.

```java DataFail.java run
public class DataFail {
    public static void main(String[] args) {
        // concept-model
        int[] actual = {100, 9, 10};
        int[] expected = {100, 0, 10};
        for (int i = 0; i < actual.length; i++) {
            if (actual[i] == expected[i]) {
                System.out.println("case " + (i + 1) + " pass");
            } else {
                System.out.println("case " + (i + 1) + " fail expected " + expected[i] + " actual " + actual[i]);
            }
        }
    }
}
```

**Expected output**

```output
case 1 pass
case 2 fail expected 0 actual 9
case 3 pass
```

## 2. One method

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: One method
subtitle: Like Zomato showing rows apart
nodes: Once | Rows | Bug | Name
captions: assert | three | one | case
pill: ok | focus
step: 1. Once | The assert is in one place. | focus: 0
step: 2. Rows | Three rows are the data. | focus: 1
step: 3. Bug | One bug is not in three methods. | focus: 2
step: 4. Name | The case number is the name. | focus: 3
:::

### 2.1 Do not copy

:::steps
title: Do not copy
subtitle: Like Zomato and Do not copy
nodes: Once | Rows | Bug | Name
captions: assert | three | one | case
pill: ok | focus
step: 1. Once | The assert is in one place. | focus: 0
step: 2. Rows | Three rows are the data. | focus: 1
step: 3. Bug | One bug is not in three methods. | focus: 2
step: 4. Name | The case number is the name. | focus: 3
:::

If you write three methods, a multiply bug is fixed in three places. In the loop it is one place. A hundred Zomato items make the copy impossible. Three rows let you feel that. The data is in a separate array. The logic is in the loop. The data folder of the framework was this idea. Here the array is the model of that folder. The annotation would be CsvSource. You do not write it because the import would break. The concept-model comment is enough. In an interview say: one method, three rows, I did not import JUnit.

Keep the row shape the same. price, qty, expected. A fourth column waits until every row uses it. A Zomato city name waits until this is a UI test. Here the test is numbers. Do not mix the shape. A string in one row and an int in the next will break the loop. The sample is three ints. In the assignment, add a city string only when all three rows have it. And change the expected lines. Do not touch the old arrays.

### 2.2 Independent rows

:::steps
title: Independent rows
subtitle: Like Zomato and Independent rows
nodes: Own | No | Order | Fresh
captions: data | share | fixed | row
pill: ok | focus
step: 1. Own | Each row brings its own expected result. | focus: 0
step: 2. No | A row does not read another row's total. | focus: 1
step: 3. Order | The order is fixed for the output. | focus: 2
step: 4. Fresh | A shared total is flaky. | focus: 3
:::

Row 2 does not need row 1's 100. It expects its own 0. Two Zomato orders should not share one cart. That is independence. If you keep a running total, a new order breaks the assert. The sample has no running total. Each actual value comes only from that row's price and qty. The parallel chapter comes after this. A shared total will break even faster there. Do not share it even in sequence.

A fixed order does not mean the rows depend on each other. It means the output file is stable. A Zomato list might sort for the user. The classroom array does not. Sort only when the test is about sort. Here the test is about multiply. Do not sort quietly. The middle index of DataFail is 1. Remove it and the case numbers change. Keep it locked.

## 3. How many rows

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: How many rows
subtitle: Like Zomato showing three are enough
nodes: Happy | Zero | Small | Stop
captions: 100 | 0 | 10 | enough
pill: ok | focus
step: 1. Happy | 100 is the happy path. | focus: 0
step: 2. Zero | 0 is a boundary. | focus: 1
step: 3. Small | 10 is another happy path. | focus: 2
step: 4. Stop | Go past three only when there is a new class. | focus: 3
:::

### 3.1 Representatives

:::steps
title: Representatives
subtitle: Like Zomato and Representatives
nodes: Happy | Zero | Small | Stop
captions: 100 | 0 | 10 | enough
pill: ok | focus
step: 1. Happy | 100 is the happy path. | focus: 0
step: 2. Zero | 0 is a boundary. | focus: 1
step: 3. Small | 10 is another happy path. | focus: 2
step: 4. Stop | Go past three only when there is a new class. | focus: 3
:::

The three rows are three questions: a normal multiply, a zero qty, and a small multiply. You do not need a row for every Zomato dish. Equivalence: one representative. 25 and 4 are the normal class. 0 is a different class because the total is 0. 5 and 2 are a second sample of the same normal class, there to show the loop, not a new rule. A fourth normal row teaches nothing new. That is why three. If homework has a new rule, add a new row in a new class. Do not grow the old three.

A negative qty is not in this loop. That is the throw case, in the assertions chapter. Do not make it a data row unless the expected result is a throw. A Zomato qty of -1 is a separate test. Mix them and the loop's pass will hide the throw. Separate method. Data-driven is for when the expected value is one type. Sometimes a number and sometimes an exception means two tests. The sample is three numbers. It is clear.

### 3.2 The report

:::steps
title: The report
subtitle: Like Zomato and The report
nodes: Lines | Count | Mid | All
captions: three | 2 1 | show | keep
pill: ok | focus
step: 1. Lines | A line for each case. | focus: 0
step: 2. Count | Write 2 pass and 1 fail. | focus: 1
step: 3. Mid | Do not hide the middle fail. | focus: 2
step: 4. All | Keep all three lines. | focus: 3
:::

The DataFail report is 2 pass and 1 fail. Showing only the fail hides the scope. A dashboard like Zomato should also have all three. You claim no dashboard. You count the three lines. Write expected and actual for case 2. Build lesson-42 goes in the notebook. The program does not print the build. You add it. Do not write percent 66 without the count. Count first. Two and one is direct.

If a runner stops at the first fail, you do not know case 3. Write a note: the model continued, a real runner may stop. That is honesty. In a JUnit run like Zomato, case 3 might be skipped. Do not treat that as pass. Skip is different. In this model there is no skip. There is a pass, because the loop continues. The two worlds differ. Write the difference in a comment when you move to a real runner. For now the model's three lines are the truth.

## 4. Before parallel

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Before parallel
subtitle: Like Zomato showing do not share rows
nodes: Two | Store | Print | No
captions: results | first | fixed | race
pill: ok | focus
step: 1. Two | There will be two results. | focus: 0
step: 2. Store | Store them first. | focus: 1
step: 3. Print | Then a fixed order. | focus: 2
step: 4. No | No thread. | focus: 3
:::

### 4.1 The join in the next chapter

:::steps
title: The join in the next chapter
subtitle: Like Zomato and The join in the next chapter
nodes: Two | Store | Print | No
captions: results | first | fixed | race
pill: ok | focus
step: 1. Two | There will be two results. | focus: 0
step: 2. Store | Store them first. | focus: 1
step: 3. Print | Then a fixed order. | focus: 2
step: 4. No | No thread. | focus: 3
:::

The next chapter will join two results in a fixed order. The data rows here are three and sequential. Parallel can run them together. A shared array will break. Two Zomato orders need a lock when they write one list. You are not learning the lock now. You are learning that the model will not race. First the three lines are stable. Then two results sit in an array and print. No thread. That is the next page.

Assignment: in a new class, a fourth case 8 times 2 equals 16 pass, and a fail line from a wrong actual. Keep the three old cases too so the loop shows four. concept-model. Do not edit DataLoop.java. Do not add a Zomato dish name unless all four rows have it. Four output lines. Case numbers from 1. Write expected and actual on the fail.

### 4.2 What you say

:::steps
title: What you say
subtitle: Like Zomato and What you say
nodes: One | Three | Mid | Jar
captions: method | rows | fail | none
pill: ok | focus
step: 1. One | One method. | focus: 0
step: 2. Three | Three rows. | focus: 1
step: 3. Mid | A middle fail, and the loop continues. | focus: 2
step: 4. Jar | No JUnit import. | focus: 3
:::

One minute: one method, three rows, 100 then 0 then 10. The middle fail is expected 0 actual 9 and the loop still prints case 3. You did not import ParameterizedTest. Zomato is the story. Then show the three DataLoop lines. That is enough. Do not recite annotation syntax. Show the loop.

The three cases should stay in your head without opening the file. 100, 0, and 10. And the 9 in the middle, expected 0 actual 9. That is the heart of this chapter. A hundred Zomato rows come later. Today three representatives are enough. Parallel is next, without a race, with a fixed order. You are ready because the loop and the fail line are both in your mouth.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: One method runs three cases. | One method, three cases.
line: The cases are 100, 0, and 10. | 100, 0, and 10.
line: The middle fail does not stop the loop in this model. | The middle fail does not stop the loop.
line: I did not import a parameterized test annotation. | No parameterized annotation import.
line: Each row brings its own expected result. | Each row brings its own expected result.
line: A real runner may stop. This model continues. | A runner may stop. This model continues.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three passes.** DataLoop keeps three arrays: price, qty, and expected. The index is the same. actual is price times qty. On a match, pass and the number. The first Zomato-like total is 100, from 25 and 4. Zero qty is the second row, total 0, which is valid when the rule allows zero. The third is 5 times 2, which is 10. Three cases sit in one for loop. Do not sort the arrays. The order is part of the output. A parameterized test would do this from a table. Here the table is an array. The concept-model comment is there because there is no annotation.
- **2. One method.** If you write three methods, a multiply bug is fixed in three places. In the loop it is one place. A hundred Zomato items make the copy impossible. Three rows let you feel that. The data is in a separate array. The logic is in the loop. The data folder of the framework was this idea. Here the array is the model of that folder. The annotation would be CsvSource. You do not write it because the import would break. The concept-model comment is enough. In an interview say: one method, three rows, I did not import JUnit.
- **3. How many rows.** The three rows are three questions: a normal multiply, a zero qty, and a small multiply. You do not need a row for every Zomato dish. Equivalence: one representative. 25 and 4 are the normal class. 0 is a different class because the total is 0. 5 and 2 are a second sample of the same normal class, there to show the loop, not a new rule. A fourth normal row teaches nothing new. That is why three. If homework has a new rule, add a new row in a new class. Do not grow the old three.
- **4. Before parallel.** The next chapter will join two results in a fixed order. The data rows here are three and sequential. Parallel can run them together. A shared array will break. Two Zomato orders need a lock when they write one list. You are not learning the lock now. You are learning that the model will not race. First the three lines are stable. Then two results sit in an array and print. No thread. That is the next page.

## Practice Questions

1. What are the three DataLoop lines?

:::answer
**Answer:** case 1 pass 100, case 2 pass 0, case 3 pass 10.

1. 25 times 4, 10 times 0, 5 times 2.
2. There is one loop.
3. The case number starts at 1.
4. There is no annotation.

**Edges:** This is not a Zomato menu.
:::

2. What does DataFail do in the middle?

:::answer
**Answer:** case 2 fail expected 0 actual 9. case 3 still passes.

1. The loop does not return.
2. The count is 2 pass and 1 fail.
3. Only the first fail is a lie.
4. A real runner may stop.

**Edges:** Write that the model continued when the difference matters.
:::

3. Why a loop instead of three methods?

:::answer
**Answer:** The bug is fixed in one place. A hundred rows are not copied.

1. The data is in the array.
2. The logic is in the loop.
3. You do not import CsvSource.
4. Keep the shape the same.

**Edges:** Do not mix a string row and an int row.
:::

4. How are the rows independent?

:::answer
**Answer:** Each actual value comes only from that row's price and qty. There is no running total.

1. Row 2 does not need 100.
2. Share will break faster in parallel.
3. The order is fixed for the output.
4. Sort only when the test is about sort.

**Edges:** Two orders should not share one cart.
:::

5. Why is a negative qty not in this loop?

:::answer
**Answer:** That is the throw case. The expected type differs. Two tests.

1. The sample is three numbers.
2. 0 is a valid total.
3. -1 is a separate method.
4. A mix will hide the throw.

**Edges:** Data-driven is for when the type is the same.
:::

6. How many rows are enough?

:::answer
**Answer:** Three: normal, zero, and a second normal to show the loop. A new rule goes in a new class.

1. Not a row per dish.
2. Equivalence is the representative.
3. Do not grow the old three.
4. No percent without the count.

**Edges:** 2 pass and 1 fail is direct.
:::

## Assignment

In a new class, four cases: the old three and 8 times 2 equals 16 as pass, plus a fail line from a wrong actual that includes expected and actual. concept-model. Do not edit DataLoop.java. Add a Zomato dish only when all four rows have it. Case numbers from 1. Four or five lines.

## Q&A

:::qa
What is a data-driven test?
---
One method, many rows. Three cases, 100, 0, and 10, sit in one loop. A middle fail does not stop the loop in this model.

There is no ParameterizedTest import. There is no Zomato menu. An array stands in for the annotation.
:::

:::qa
Why does the loop not stop on the first fail?
---
So all three lines show. The count can be 2 pass and 1 fail. A single fail hides the scope.

Real JUnit may stop. Write that the model continued. Do not treat a skip as a pass.
:::

:::qa
Why is a loop better than three methods?
---
The bug is fixed in one place. A hundred rows are not copied. Data in the array, logic in the loop.

Keep the shape the same. CsvSource is not imported here.
:::

:::qa
How do the rows stay independent?
---
Each actual value comes only from that row's numbers. There is no running total. Two orders do not share a cart.

The order is fixed for the output, not as a dependency. Do not sort quietly.
:::

:::qa
Why is a negative qty not in the loop?
---
The expected type is different, a throw. Do not mix an exception into the number loop.

0 is a valid total. -1 is a separate method. The sample is three ints.
:::

:::qa
How many rows are enough?
---
Three: normal, zero, and a second normal to show the loop. Not every dish. A new rule is a new class.

Equivalence applies. No percent without the 2 and the 1.
:::


---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "Three rows on one flow. Pune thali, Jaipur dal, Kochi fish. An empty dish fails. No browser opens."
tags: [data-driven, rows, ui]
---

## Introduction

Data-driven UI means one flow and many rows. The flow stays: search the city, expect the dish. The rows change. CityRows prints three cases: Pune thali pass, Jaipur dal pass, and Kochi fish pass. RowFail fails the empty dish in the middle as fail Jaipur missing dish, and passes Pune and Kochi. This is not a private menu from Zomato. It is a classroom table. There are three rows so you do not learn the loop from a single example. No browser opens. It is a concept model because there is no UI driver. The order is fixed.

A fresher copies a new test for every city. Three copies, three places for the locator. The data row should live in one place and the flow in one place. The data folder of the framework does that job. A list like Zomato is long. You learn the rule from three rows. An empty dish has a different expected result. It is not a pass. Keep it in its own row so the fail name includes the city. The line from the reporting chapter applies here: each row gets its own line. One green bar would hide three rows.

## 1. One flow

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: One flow
subtitle: Like Zomato showing city and dish
nodes: Pune | Jaipur | Kochi | Order
captions: thali | dal | fish | fixed
pill: ok | focus
step: 1. Pune | Case 1 is Pune thali pass. | focus: 0
step: 2. Jaipur | Case 2 is Jaipur dal pass. | focus: 1
step: 3. Kochi | Case 3 is Kochi fish pass. | focus: 2
step: 4. Order | The loop runs from 1 to 3. | focus: 3
:::

### 1.1 Three passes

:::steps
title: Three passes
subtitle: Like Zomato and Three passes
nodes: Pune | Jaipur | Kochi | Order
captions: thali | dal | fish | fixed
pill: ok | focus
step: 1. Pune | Case 1 is Pune thali pass. | focus: 0
step: 2. Jaipur | Case 2 is Jaipur dal pass. | focus: 1
step: 3. Kochi | Case 3 is Kochi fish pass. | focus: 2
step: 4. Order | The loop runs from 1 to 3. | focus: 3
:::

CityRows keeps two arrays, cities and dishes, on the same index. The loop runs i from 0 to 2 and prints the case number as i plus 1. The three lines always arrive in this order. Do not sort the array or the output will break. On an app like Zomato the city list can change with the user. In the classroom the order is locked. That is the first rule of data-driven work: the row order is part of the test until you sort on purpose. If you sort on purpose, sort the expected result too. A quiet sort will look flaky.

There is one flow of code. Not three tests. If you write three methods, the locator appears three times. The loop gives three rows to one method. A page object method like addToCart could be searchCity here. The test only looks at the row. There is no real Zomato search box here. The classroom method name searchCity is enough. In the concept model the method is a print. A real driver comes later. The three lines already prove that one flow can run from many rows.

Three data rows print pass in a fixed order. This models data-driven UI, not a browser.

```java CityRows.java run
public class CityRows {
    public static void main(String[] args) {
        // concept-model
        String[] cities = {"Pune", "Jaipur", "Kochi"};
        String[] dishes = {"thali", "dal", "fish"};
        for (int i = 0; i < cities.length; i++) {
            System.out.println("case " + (i + 1) + " " + cities[i] + " " + dishes[i] + " pass");
        }
    }
}
```

**Expected output**

```output
case 1 Pune thali pass
case 2 Jaipur dal pass
case 3 Kochi fish pass
```

### 1.2 An empty dish

:::steps
title: An empty dish
subtitle: Like Zomato and An empty dish
nodes: Pune | Empty | Kochi | Name
captions: pass | fail | pass | city
pill: ok | focus
step: 1. Pune | Pune thali is pass. | focus: 0
step: 2. Empty | Jaipur with an empty dish is fail. | focus: 1
step: 3. Kochi | Kochi fish is pass. | focus: 2
step: 4. Name | The fail words include the city. | focus: 3
:::

RowFail treats an empty string as a missing dish. Jaipur's dish is empty in this sample, so the line is fail Jaipur missing dish. Pune and Kochi pass. Three lines. You see that one row failing does not stop the next row. The loop continues. On a list like Zomato one empty item should not skip the whole list. The report should have three lines. Showing only the first fail and hiding the rest makes the count a lie. The city is in the fail text so you know which row it was. Writing case 2 is also fine. One identifier is required.

Do not mark an empty dish as pass so the loop looks clean. The expected result is different. A missing dish is a fail. Thali is a pass. The two rows differ. There is no real Zomato menu item here. Thali, dal, and fish are classroom words. You can change them to your own city in the assignment, in a new class, and the expected lines must change too. Jaipur stays empty in the old class. Do not fill it in so everything passes. That is the green-bar trick.

An empty dish fails. A filled dish passes. The middle of the three rows fails.

```java RowFail.java run
public class RowFail {
    static String run(String city, String dish) {
        if (dish.isEmpty()) {
            return "fail " + city + " missing dish";
        }
        return "pass " + city + " " + dish;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(run("Pune", "thali"));
        System.out.println(run("Jaipur", ""));
        System.out.println(run("Kochi", "fish"));
    }
}
```

**Expected output**

```output
pass Pune thali
fail Jaipur missing dish
pass Kochi fish
```

## 2. Flow apart from data

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Flow apart from data
subtitle: Like Zomato showing one method many rows
nodes: Flow | Row | Folder | Test
captions: once | many | data | call
pill: ok | focus
step: 1. Flow | The flow is one method. | focus: 0
step: 2. Row | Rows are an array or a file. | focus: 1
step: 3. Folder | The file lives in the data folder. | focus: 2
step: 4. Test | The test runs the loop. | focus: 3
:::

### 2.1 Where it is written

:::steps
title: Where it is written
subtitle: Like Zomato and Where it is written
nodes: Flow | Row | Folder | Test
captions: once | many | data | call
pill: ok | focus
step: 1. Flow | The flow is one method. | focus: 0
step: 2. Row | Rows are an array or a file. | focus: 1
step: 3. Folder | The file lives in the data folder. | focus: 2
step: 4. Test | The test runs the loop. | focus: 3
:::

The framework shape returns here. The flow lives in pages. The rows live in data. The test only loops. If the rows are hard-coded inside the test method, the promise of the data folder breaks. CityRows keeps the arrays in the class because the chapter is one file. Read it as a model of the data folder. A long list like Zomato should be a file, not a method. Three rows are small for a file and enough to learn. When a fourth row arrives, do not edit the method. Add the row. That is the benefit of data-driven work.

Do not copy the locator inside the loop. It lives once in pages. Every row uses the same css #search. There is no real Zomato selector. The classroom id is search. If one city needs a different locator, that is a different flow, not data. Data is data only when the flow is the same. Give a different flow a different method. Otherwise the array will hold a string sometimes and a behaviour sometimes, and the loop will break. Keep one row shape: city and dish. Add a third field only when every row uses it.

### 2.2 Let the fail continue

:::steps
title: Let the fail continue
subtitle: Like Zomato and Let the fail continue
nodes: Catch | Next | Count | Stop
captions: row | keep | all | end
pill: ok | focus
step: 1. Catch | One row's fail does not break the loop. | focus: 0
step: 2. Next | The next row keeps running. | focus: 1
step: 3. Count | All lines enter the count. | focus: 2
step: 4. Stop | A full crash is different. | focus: 3
:::

RowFail still prints the third line when the second fails. That is continuation. If you return on the first fail, Kochi never runs and you might treat it as pass. That is a lie. On a list like Zomato you want the result of every row. Three lines in the report. Count 2 pass and 1 fail. Showing only 1 fail hides the scope. A full crash, such as the page never opening, is different. Do not start the loop then. That is a smoke fail. A row fail comes after smoke has passed.

Continuation does not mean shared state. One row's cart should not remain for the next row. A fresh row, from the flaky chapter. On a cart like Zomato, if the first city's item shows up in the second city's result, the fail points at the wrong city. Each row brings its own context. The program prints context now. It does not share it. In the assignment you can show a shared-cart bug, in a new class, where the second row leaks the first dish. Then the fix: clear the context. Do not add a leak to the old programs.

## 3. An expected result on every row

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: An expected result on every row
subtitle: Like Zomato showing empty is not a pass
nodes: City | Dish | Expect | Actual
captions: name | food | pass | line
pill: ok | focus
step: 1. City | The city is the input. | focus: 0
step: 2. Dish | The dish is the expected result. | focus: 1
step: 3. Expect | An empty dish expects fail. | focus: 2
step: 4. Actual | The program line is the actual result. | focus: 3
:::

### 3.1 The column

:::steps
title: The column
subtitle: Like Zomato and The column
nodes: City | Dish | Expect | Actual
captions: name | food | pass | line
pill: ok | focus
step: 1. City | The city is the input. | focus: 0
step: 2. Dish | The dish is the expected result. | focus: 1
step: 3. Expect | An empty dish expects fail. | focus: 2
step: 4. Actual | The program line is the actual result. | focus: 3
:::

Every row needs an expected column. Pune expects thali. Jaipur in the fail sample expects missing, so fail. Kochi expects fish. Without the column you will treat the loop as pass when the dish is empty. A sheet like Zomato would have this column. You claim no real sheet. You write three rows. The actual result is the program line. A match is pass. A miss is fail. RowFail does that on an empty string. CityRows runs when the expected result is filled. The two programs are the two situations.

Do not hide the expected result inside an if with no table. The reader should see the table. A reviewer like Zomato should see why Jaipur is empty. Write in a comment: empty dish is the negative row. If you hide it, someone will think the data is corrupt. It is not corrupt. It is a case. Keep the case in the data, not in the flow. The flow only checks empty. One rule. Many rows. That is the split.

### 3.2 More than three

:::steps
title: More than three
subtitle: Like Zomato and More than three
nodes: Add | Same | Order | Lock
captions: row | flow | fixed | old
pill: ok | focus
step: 1. Add | A new row does not change the method. | focus: 0
step: 2. Same | The shape stays the same. | focus: 1
step: 3. Order | Change the order on purpose. | focus: 2
step: 4. Lock | The old class stays locked. | focus: 3
:::

When a fourth row arrives, add one line to the array. The flow stays. That row has its own expected result. A list like Zomato changes often. Your classroom stays locked at three so the page output matches. The assignment can have a fourth city in a new class. Four output lines. A new public class. A concept-model comment. No browser. That is how you learn without breaking the sample. If you add Goa to CityRows, the course expected output breaks. Do not add it.

More rows do not mean more browsers. Data-driven and cross-browser are different dimensions. Three rows on one engine first. Then smoke on the next engine. Zomato can exist on all three engines. You will not launch them. You will make the three lines stable first. Then you will add the engine column. Changing both at once loses the reason for a fail. One dimension at a time. That is the last discipline of the UI track.

## 4. The end of the track

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The end of the track
subtitle: Like Zomato showing remember the three lines
nodes: One | Three | Empty | Model
captions: flow | rows | fail | print
pill: ok | focus
step: 1. One | One flow. | focus: 0
step: 2. Three | Three rows. | focus: 1
step: 3. Empty | An empty dish fails. | focus: 2
step: 4. Model | No browser opened. | focus: 3
:::

### 4.1 What you say

:::steps
title: What you say
subtitle: Like Zomato and What you say
nodes: One | Three | Empty | Model
captions: flow | rows | fail | print
pill: ok | focus
step: 1. One | One flow. | focus: 0
step: 2. Three | Three rows. | focus: 1
step: 3. Empty | An empty dish fails. | focus: 2
step: 4. Model | No browser opened. | focus: 3
:::

The interview line: you keep one UI flow and many rows. The three classroom rows are Pune thali, Jaipur dal, and Kochi fish. An empty dish fails and the loop continues. You do not copy the test per city. This is not a Zomato menu. No browser opened. Then say the three CityRows lines and the middle RowFail line. That is enough. Do not recite a long framework name. You learned the shape earlier. Data is a folder in that shape.

If they ask how many rows are enough, say as many as there are classes, not infinite cities. The equivalence idea applies here too. Three examples exist to show the loop, not the whole country. Every Zomato city is not your homework. Three are enough when the flow is the same. When the flow changes, write a new method. More rows do not change the flow. Remember that sentence.

### 4.2 API next

:::steps
title: API next
subtitle: Like Zomato and API next
nodes: Ui | Api | Same | No
captions: screen | status | rows | socket
pill: ok | focus
step: 1. Ui | The UI track ends here. | focus: 0
step: 2. Api | The next track has status codes. | focus: 1
step: 3. Same | Rows will matter there too. | focus: 2
step: 4. No | The network will stay closed there too. | focus: 3
:::

The UI track ends here. You saw locators, waits, pages, Selenium, Playwright, folders, flaky tests, browsers, reports, and rows. All models. A Zomato app did not open. The next track will bring HTTP status, still without a socket. Rows will be there too: one request, many bodies. Today's three lines will help that day. One flow, many data. An empty body fails. That sentence will speak in the API track as well.

In the assignment, write your own three rows, a new class, a fixed order, and one empty value that fails while the loop continues. Concept model. Do not edit CityRows. Do not scrape a Zomato menu. Keep the output under six lines so you can match it yourself. When it matches, the UI track is complete. You can say the truth: I can model a UI flow without starting a browser.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: One flow can run many rows. | One flow, many rows.
line: The three classroom rows stay in a fixed order. | Three rows, fixed order.
line: An empty dish is a fail, and the loop continues. | Empty fails. The loop continues.
line: I do not copy the test for every city. | No copy of the test per city.
line: A new row should not change the method. | A new row does not change the method.
line: I can model a UI flow without starting a browser. | A UI flow without starting a browser.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One flow.** CityRows keeps two arrays, cities and dishes, on the same index. The loop runs i from 0 to 2 and prints the case number as i plus 1. The three lines always arrive in this order. Do not sort the array or the output will break. On an app like Zomato the city list can change with the user. In the classroom the order is locked. That is the first rule of data-driven work: the row order is part of the test until you sort on purpose. If you sort on purpose, sort the expected result too. A quiet sort will look flaky.
- **2. Flow apart from data.** The framework shape returns here. The flow lives in pages. The rows live in data. The test only loops. If the rows are hard-coded inside the test method, the promise of the data folder breaks. CityRows keeps the arrays in the class because the chapter is one file. Read it as a model of the data folder. A long list like Zomato should be a file, not a method. Three rows are small for a file and enough to learn. When a fourth row arrives, do not edit the method. Add the row. That is the benefit of data-driven work.
- **3. An expected result on every row.** Every row needs an expected column. Pune expects thali. Jaipur in the fail sample expects missing, so fail. Kochi expects fish. Without the column you will treat the loop as pass when the dish is empty. A sheet like Zomato would have this column. You claim no real sheet. You write three rows. The actual result is the program line. A match is pass. A miss is fail. RowFail does that on an empty string. CityRows runs when the expected result is filled. The two programs are the two situations.
- **4. The end of the track.** The interview line: you keep one UI flow and many rows. The three classroom rows are Pune thali, Jaipur dal, and Kochi fish. An empty dish fails and the loop continues. You do not copy the test per city. This is not a Zomato menu. No browser opened. Then say the three CityRows lines and the middle RowFail line. That is enough. Do not recite a long framework name. You learned the shape earlier. Data is a folder in that shape.

## Practice Questions

1. What are the three lines of CityRows?

:::answer
**Answer:** case 1 Pune thali pass, case 2 Jaipur dal pass, case 3 Kochi fish pass.

1. The order is fixed.
2. There is one flow, not three tests.
3. Do not sort quietly.
4. No browser opens.

**Edges:** This is not a Zomato menu.
:::

2. What does RowFail do on Jaipur?

:::answer
**Answer:** An empty dish prints fail Jaipur missing dish. Pune and Kochi stay pass.

1. The loop does not stop on the second fail.
2. The city name is in the fail.
3. Do not turn empty into pass.
4. The report should have three lines.

**Edges:** Showing only the first fail makes the count a lie.
:::

3. Why not hard-code the rows inside the test method?

:::answer
**Answer:** The promise of the data folder would break. A new row should not change the method.

1. The flow lives in pages.
2. Do not copy the locator inside the loop.
3. A different locator is a different flow.
4. Keep the row shape the same.

**Edges:** A fourth row belongs in a new class for the assignment.
:::

4. Why does the loop continue when one row fails?

:::answer
**Answer:** Otherwise the remaining rows hide and the count becomes a lie.

1. A full crash is a smoke fail.
2. A row fail comes after smoke.
3. Each row has a fresh context.
4. A leak belongs in a new class in the assignment.

**Edges:** A shared cart shows the fail on the wrong city.
:::

5. Why not change three rows and three browsers at the same time?

:::answer
**Answer:** The reason for a fail gets lost. Rows on one engine first. Then the engine column.

1. The dimensions are different.
2. Do not launch.
3. Zomato can exist on all three. No claim.
4. One change at a time.

**Edges:** Make the three lines stable first.
:::

6. How many rows are enough?

:::answer
**Answer:** As many as there are classes. Three show the loop, not the whole country.

1. When the flow changes, write a new method.
2. More rows do not change the flow.
3. Equivalence applies here too.
4. Every city is not the homework.

**Edges:** When the flow is the same, three are enough to learn.
:::

## Assignment

Write your own three rows in a new class, in a fixed order, with one empty value that fails while the loop continues. Each line should include the city name. Concept model, no browser. Do not edit CityRows.java or RowFail.java. Do not scrape a Zomato menu. Write the output yourself and match it.

## Q&A

:::qa
What is data-driven UI?
---
One flow, many rows. CityRows prints three passes in a fixed order. The flow is not copied for each city.

This is not a Zomato menu. No browser opens. It is a concept model. An empty dish fails in a separate program.
:::

:::qa
Why does the loop not stop on the first fail?
---
Because the rest of the rows would hide. The count would become a lie. RowFail still prints the third line.

If the whole page never opens, that is a smoke fail, before the loop. A row fail comes after that.
:::

:::qa
Where do the rows live?
---
In the data folder, as a model. The flow lives in pages. The test only runs the loop. Hard-coding inside the method breaks the promise of the data folder.

A new row does not change the method. A different locator is a different flow.
:::

:::qa
Why do you not mark an empty dish as pass?
---
The expected result is different. Missing is a fail. Changing the data for a green bar is a trick. Jaipur stays empty in this sample.

Write in a comment that this is the negative row. If you hide it, people will think the data is corrupt.
:::

:::qa
Why not change three rows and three browsers together?
---
The reason for a fail gets lost. Make the rows stable on one engine first. Then add the engine column. Do not launch.

The dimensions differ. Zomato can exist on all three. You make no claim.
:::

:::qa
How many rows are enough?
---
As many as there are different classes. Three exist to show the loop. Every city is not the homework. When the flow changes, write a new method.

Equivalence still applies. More rows do not change the flow.
:::


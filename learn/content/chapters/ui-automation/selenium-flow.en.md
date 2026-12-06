---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "Open, find, wait, click. That is a Selenium flow without a driver. A hidden locator waits and a visible locator clicks."
tags: [selenium, flow, click]
---

## Introduction

A Selenium flow is four steps: open the page, find the element with a locator, wait until it is visible, then click. In real Selenium a WebDriver does that. The jar is not on this machine, so the program is a concept model. SeleniumFlow prints waiting css #cart when hidden and clicked css #cart when visible. SeleniumResult numbers those four steps and prints result clicked. The lesson cart is a classroom button. This is not a private storefront from Flipkart. No browser opens. The output is the same on every run.

The page object wraps this flow in one method. The test says addToCart. The four steps live inside the method. Without the page object you copy open, find, wait, and click into every test. On a catalogue like Flipkart, add to cart sits on many cards. You claim no real button. You keep css #cart because the id is stable. SeleniumFlow returns waiting or clicked only when the locator starts with css. A wrong prefix returns bad locator. That guard keeps an absolute xpath out of this flow.

## 1. Four steps

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Four steps
subtitle: Like Flipkart showing a flow for a cart button
nodes: Open | Find | Wait | Click
captions: page | css | state | done
pill: ok | focus
step: 1. Open | The page opens first. | focus: 0
step: 2. Find | Then css #cart is found. | focus: 1
step: 3. Wait | Hidden prints waiting. | focus: 2
step: 4. Click | Visible prints clicked. | focus: 3
:::

### 1.1 The order

:::steps
title: The order
subtitle: Like Flipkart and The order
nodes: Open | Find | Wait | Click
captions: page | css | state | done
pill: ok | focus
step: 1. Open | The page opens first. | focus: 0
step: 2. Find | Then css #cart is found. | focus: 1
step: 3. Wait | Hidden prints waiting. | focus: 2
step: 4. Click | Visible prints clicked. | focus: 3
:::

SeleniumFlow makes two calls, both on css #cart. The first is hidden, so the line is waiting. The second is visible, so the line is clicked. A click does not happen while hidden. The wait chapter's rule has entered this flow. The css prefix from the locator chapter is here too. Three chapters join in one line. A listing like Flipkart can paint a button late. You do not measure that paint time. You pass a state. The concept-model comment says the driver did not run. The print is what a driver would do later, in a fixed order.

If the locator does not start with css, the result is bad locator. An absolute xpath stops at that guard. Do not send it into this flow. First take a keep from LocatorReject. Then come here. That order keeps debug cheap. On a fail you know the string was wrong, not the state. A DOM like Flipkart can be long. One id is enough in the classroom. The program does not open a network. It only joins a string and a state. That is why the output is deterministic.

This models a Selenium flow: locator, then state. No browser opens. Hidden prints waiting and visible prints clicked.

```java SeleniumFlow.java run
public class SeleniumFlow {
    static String run(String locator, String state) {
        if (!locator.startsWith("css ")) {
            return "bad locator";
        }
        if (state.equals("visible")) {
            return "clicked " + locator;
        }
        return "waiting " + locator;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(run("css #cart", "hidden"));
        System.out.println(run("css #cart", "visible"));
    }
}
```

**Expected output**

```output
waiting css #cart
clicked css #cart
```

### 1.2 A numbered result

:::steps
title: A numbered result
subtitle: Like Flipkart and A numbered result
nodes: One | Two | Three | Done
captions: open | find | wait | click
pill: ok | focus
step: 1. One | Step 1 is open. | focus: 0
step: 2. Two | Step 2 is find css #cart. | focus: 1
step: 3. Three | Step 3 is wait visible. | focus: 2
step: 4. Done | Step 4 is click, then result clicked. | focus: 3
:::

SeleniumResult keeps four steps in an array, prints them from 1 to 4, then prints result clicked. The array order is the flow order. You can write the same list on a whiteboard. No loop races. If the index changes, the output changes, so do not shuffle the array. A cart journey like Flipkart can have more steps, such as quantity. Do not stuff those into this array. Quantity is a separate case. This flow stops at the button. One behaviour, four steps. The StepCount heuristic passes here, because four is focused.

Result clicked is true only when step 3 was visible. If you skip step 3 and still write clicked, the model is false. That is why there are two programs. SeleniumFlow shows the state. SeleniumResult shows the order. Do not read them apart. In an interview, say the order first, then say hidden returns waiting and visible returns clicked. The Flipkart name only says a cart button is a common action. There is no log from a private session. The print is the log.

Four steps print in a fixed order and the last line is result clicked. There is no driver.

```java SeleniumResult.java run
public class SeleniumResult {
    public static void main(String[] args) {
        // concept-model
        String[] steps = {"open", "find css #cart", "wait visible", "click"};
        for (int i = 0; i < steps.length; i++) {
            System.out.println((i + 1) + " " + steps[i]);
        }
        System.out.println("result clicked");
    }
}
```

**Expected output**

```output
1 open
2 find css #cart
3 wait visible
4 click
result clicked
```

## 2. What the test shows

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What the test shows
subtitle: Like Flipkart showing addToCart as one line
nodes: Test | Page | State | Word
captions: thin | method | if | clicked
pill: ok | focus
step: 1. Test | The test says addToCart. | focus: 0
step: 2. Page | The page method holds the four steps. | focus: 1
step: 3. State | The state sits inside the if. | focus: 2
step: 4. Word | clicked or waiting comes back. | focus: 3
:::

### 2.1 One call

:::steps
title: One call
subtitle: Like Flipkart and One call
nodes: Test | Page | State | Word
captions: thin | method | if | clicked
pill: ok | focus
step: 1. Test | The test says addToCart. | focus: 0
step: 2. Page | The page method holds the four steps. | focus: 1
step: 3. State | The state sits inside the if. | focus: 2
step: 4. Word | clicked or waiting comes back. | focus: 3
:::

The test does not need to show the four steps. One call is enough. The page object chapter already said that. The Selenium flow is the inside of that call. If the test contains find css #cart, you forgot the page object. Move it back into the method. On a site like Flipkart many tests use the same button. One method saves all of them. In the concept model the method is SeleniumFlow.run. The name can later be addToCart. run is fine for now because you are looking at the flow, not at a screen name.

The return word should match the test's expected result. clicked is expected when the state is visible. waiting is expected when you deliberately run the hidden case. Do not call the hidden case the happy path. It is the unit of the wait. The happy path is result clicked. The two rows are separate. A button like Flipkart may sit under an overlay. You claim no overlay screenshot. You write the state hidden. The report has three lines: locator, state, and return. Timeout belongs to missing, which is not a third state of this program. The wait chapter already covered it.

### 2.2 What you do not import

:::steps
title: What you do not import
subtitle: Like Flipkart and What you do not import
nodes: Jar | Driver | Sleep | Model
captions: missing | no | no | if
pill: ok | focus
step: 1. Jar | The Selenium jar is not on this machine. | focus: 0
step: 2. Driver | A WebDriver import will fail the compile. | focus: 1
step: 3. Sleep | Thread.sleep is a poor way to stay deterministic. | focus: 2
step: 4. Model | An if and a print are enough. | focus: 3
:::

The time to learn real Selenium is later, when you have a project. Do not write import org.openqa.selenium on this page. javac will not find the class and the sample will break. That is what a concept model means. You learn the flow, not the binary. There is no pom from a Flipkart automation repo here. You do not invent a version number. When you build your own project, take the version from the official Selenium docs. Here the version is replaced by the order: open, find, wait, click.

Do not put a sleep in this flow. A sleep of 2000 milliseconds will pass and fail at random and the output check will break because time moves. This course wants an exact output. A state string is exact. Even on a slow image like a Flipkart photo, you write a condition, not a sleep. If you add a sleep in the assignment, it breaks the rule. A new class also gets no sleep. The comment will say concept-model. Three or four lines of output, fixed.

## 3. The name of a failure

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The name of a failure
subtitle: Like Flipkart showing waiting apart from clicked
nodes: Bad | Wait | Click | Write
captions: prefix | hidden | visible | report
pill: ok | focus
step: 1. Bad | A wrong prefix is bad locator. | focus: 0
step: 2. Wait | Hidden is waiting. | focus: 1
step: 3. Click | Visible is clicked. | focus: 2
step: 4. Write | The report gives each a different title. | focus: 3
:::

### 3.1 Three results

:::steps
title: Three results
subtitle: Like Flipkart and Three results
nodes: Bad | Wait | Click | Write
captions: prefix | hidden | visible | report
pill: ok | focus
step: 1. Bad | A wrong prefix is bad locator. | focus: 0
step: 2. Wait | Hidden is waiting. | focus: 1
step: 3. Click | Visible is clicked. | focus: 2
step: 4. Write | The report gives each a different title. | focus: 3
:::

The three results are three bugs. The title for bad locator: the cart hook is not a css id. The title for waiting: the cart stayed hidden within the lesson. If clicked arrives at the wrong time, the title is: a click happened while the lesson state was hidden. Do not merge these into one Selenium failed. A team like Flipkart needs to know which layer broke. Your classroom report does that. Make the program line the actual result. Write the expected line ahead of time. If they do not match, the fail is real. If they match, the pass is real.

Keep the page object return inside these three words so the test can switch on them. Add a new word only when there is a new state. Useless synonyms, such as both done and clicked, break the suite. Pick one word and make that the expected result. SeleniumResult's result clicked belongs to that word family. A Flipkart screen might show different text, such as Added. Write a map: clicked means the lesson screen shows Added. Without the map you will treat the program's word as the product's word. They differ.

### 3.2 Cart is separate from quantity

:::steps
title: Cart is separate from quantity
subtitle: Like Flipkart and Cart is separate from quantity
nodes: Button | Qty | Price | Split
captions: click | number | sheet | cases
pill: ok | focus
step: 1. Button | The button flow is four steps. | focus: 0
step: 2. Qty | The quantity case is a boundary. | focus: 1
step: 3. Price | The price case matches the sheet. | focus: 2
step: 4. Split | Three cases are three rules. | focus: 3
:::

Do not stuff quantity into the add-to-cart flow. Quantity from 1 to 5 is a classroom boundary, work from the earlier track. Price 100 matching the sheet is a functional case. The button click is this Selenium flow. Three cases. Three expectations in one script make the fail fuzzy. On a product page like Flipkart all three appear together. Appearing together is not proof they are one case. Separate rules, separate cases. A page object can offer three methods: setQty, readPrice, and addToCart. The test calls them apart.

The data-driven chapter will later run three cities. Each city's addToCart is the same flow with different data. Do not write the flow inside the data. There is one flow. There are many rows. That is the rule of the later chapter. SeleniumResult's array is the flow, not the data. Do not fill it with cities. Real Flipkart SKUs will not appear here. The lesson cart id stays cart. When you write your own class, keep the flow and the data in two arrays, not one.

## 4. The interview line

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The interview line
subtitle: Like Flipkart showing four steps in one breath
nodes: Steps | State | Page | Jar
captions: four | if | method | later
pill: ok | focus
step: 1. Steps | Open, find, wait, click. | focus: 0
step: 2. State | Hidden is waiting. Visible is clicked. | focus: 1
step: 3. Page | The test only says addToCart. | focus: 2
step: 4. Jar | The driver is not on this machine. | focus: 3
:::

### 4.1 What you say

:::steps
title: What you say
subtitle: Like Flipkart and What you say
nodes: Steps | State | Page | Jar
captions: four | if | method | later
pill: ok | focus
step: 1. Steps | Open, find, wait, click. | focus: 0
step: 2. State | Hidden is waiting. Visible is clicked. | focus: 1
step: 3. Page | The test only says addToCart. | focus: 2
step: 4. Jar | The driver is not on this machine. | focus: 3
:::

A one-minute answer: a Selenium flow is open, find, wait, click. You wait while hidden and click when visible. The locator is a css id, not an absolute xpath. Those steps live inside a page method. The test says addToCart. There is no driver here, so a concept model prints the lines. A cart like Flipkart is the excuse for the example, not their DOM. Then say the numbered lines from SeleniumResult. That is enough. Do not write a long program on the whiteboard. Write the order. If the order stays, the code can come later.

If they compare it with Playwright, say the next chapter shows auto-wait. The idea is the same: no click before ready. The syntax can differ. Do not join a fight about tools. Both want a stable locator and a condition. Either tool can run on a site like Flipkart. Your job is the flow. The team will choose the tool. You can model both because you have a print for both. That flexibility makes a fresher strong.

### 4.2 The assignment shape

:::steps
title: The assignment shape
subtitle: Like Flipkart and The assignment shape
nodes: New | Prefix | Order | Match
captions: class | css | steps | out
pill: ok | focus
step: 1. New | A new class, not the old file. | focus: 0
step: 2. Prefix | A missing css prefix is bad locator. | focus: 1
step: 3. Order | Do not change the order of the steps. | focus: 2
step: 4. Match | Match the output to the run. | focus: 3
:::

Assignment: a new class that runs the same flow on a wishlist button. css #wish prints waiting when hidden and clicked when visible. A wrong prefix prints bad locator. Concept model, no sleep, no selenium import. Do not touch SeleniumFlow.java. Do not hunt a real Flipkart wish icon. The classroom id wish is enough. Three output lines. The public class name matches the file. When that runs, the Playwright chapter will look at the same button through auto-wait. The tool changes. The flow does not.

After this chapter you should have one sentence you can say half asleep: open, find, wait, click, and the test only says the action. If xpath shows up in the sentence, reread the locator chapter. If sleep shows up, reread the wait chapter. Selenium is the join of those two. The Flipkart cart is only the story. Your skill is the order. Without the order, no tool makes you a tester. The tool only runs the order faster.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The flow is open, find, wait, and click. | Open, find, wait, and click.
line: Hidden means waiting. Visible means clicked. | Hidden waits. Visible clicks.
line: The test only says add to cart. | The test only names the action.
line: I will not import Selenium on this page. | No Selenium import on this page.
line: A wrong prefix is a bad locator. | A wrong prefix is a bad locator.
line: Quantity stays in its own case. | Quantity stays in its own case.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four steps.** SeleniumFlow makes two calls, both on css #cart. The first is hidden, so the line is waiting. The second is visible, so the line is clicked. A click does not happen while hidden. The wait chapter's rule has entered this flow. The css prefix from the locator chapter is here too. Three chapters join in one line. A listing like Flipkart can paint a button late. You do not measure that paint time. You pass a state. The concept-model comment says the driver did not run. The print is what a driver would do later, in a fixed order.
- **2. What the test shows.** The test does not need to show the four steps. One call is enough. The page object chapter already said that. The Selenium flow is the inside of that call. If the test contains find css #cart, you forgot the page object. Move it back into the method. On a site like Flipkart many tests use the same button. One method saves all of them. In the concept model the method is SeleniumFlow.run. The name can later be addToCart. run is fine for now because you are looking at the flow, not at a screen name.
- **3. The name of a failure.** The three results are three bugs. The title for bad locator: the cart hook is not a css id. The title for waiting: the cart stayed hidden within the lesson. If clicked arrives at the wrong time, the title is: a click happened while the lesson state was hidden. Do not merge these into one Selenium failed. A team like Flipkart needs to know which layer broke. Your classroom report does that. Make the program line the actual result. Write the expected line ahead of time. If they do not match, the fail is real. If they match, the pass is real.
- **4. The interview line.** A one-minute answer: a Selenium flow is open, find, wait, click. You wait while hidden and click when visible. The locator is a css id, not an absolute xpath. Those steps live inside a page method. The test says addToCart. There is no driver here, so a concept model prints the lines. A cart like Flipkart is the excuse for the example, not their DOM. Then say the numbered lines from SeleniumResult. That is enough. Do not write a long program on the whiteboard. Write the order. If the order stays, the code can come later.

## Practice Questions

1. What are the four steps of a Selenium flow?

:::answer
**Answer:** Open, find, wait, and click. Hidden prints waiting. Visible prints clicked.

1. A page method hides these steps.
2. The test says addToCart.
3. A missing css prefix is bad locator.
4. You do not import a driver.

**Edges:** This is not a private Flipkart DOM.
:::

2. What does SeleniumResult print?

:::answer
**Answer:** 1 open, 2 find css #cart, 3 wait visible, 4 click, then result clicked.

1. The array order is the flow.
2. Quantity is not in this array.
3. Four steps are focused.
4. There is no race.

**Edges:** Do not write clicked after skipping step 3.
:::

3. Why is there no sleep in this flow?

:::answer
**Answer:** Time moves and the exact output breaks. A state string is fixed.

1. Write a condition even for a slow image.
2. The assignment also has no sleep.
3. Keep the concept-model comment.
4. A Selenium import breaks the compile.

**Edges:** Do not invent a version number.
:::

4. Why are bad locator and waiting different?

:::answer
**Answer:** bad locator is a prefix fail. waiting means the state is hidden. Each bug title is different.

1. Do not merge them into one Selenium failed.
2. Write the expected line ahead of time.
3. Map clicked to the screen text.
4. A word such as Added can be the product's text.

**Edges:** Do not keep both done and clicked as synonyms.
:::

5. Why do you keep quantity out of the cart click?

:::answer
**Answer:** Quantity is a boundary. Price is a sheet match. The click is the flow. Three rules, three cases.

1. The page can offer three methods.
2. Data-driven rows repeat the flow.
3. Flow and data are two arrays.
4. A real SKU does not appear here.

**Edges:** Appearing together is not proof of one case.
:::

6. What difference from Playwright matters right now?

:::answer
**Answer:** The next chapter will show auto-wait. The idea is the same: no click before ready. The syntax can differ.

1. Do not join a fight about tools.
2. Both want a stable locator.
3. The team will choose the tool.
4. You can model the flow.

**Edges:** Without the order, the tool does not make the tester.
:::

## Assignment

Write a new class for a wishlist button. css #wish prints waiting css #wish when hidden, clicked css #wish when visible, and bad locator without a css prefix. Write the order in a comment: open, find, wait, click. Concept model, no sleep, no selenium import. Do not edit SeleniumFlow.java. Write the three expected lines yourself. Do not copy a Flipkart icon.

## Q&A

:::qa
What is a Selenium flow in one line?
---
Open, find, wait, click. Hidden returns waiting and visible returns clicked. The test only says the action name, such as addToCart.

There is no driver on this machine, so this is a concept model. Without a css prefix the result is bad locator. There is no claim about a Flipkart DOM.
:::

:::qa
How does the page object join this flow?
---
The four steps live inside the method. The test does not copy them. If css #cart shows up in the test, the rule broke.

The return word is clicked or waiting. Do not add new synonyms. If the screen text differs, write a map.
:::

:::qa
How does a sleep break an exact output?
---
Time is not the same on every run. The course wants the same lines. A state string stays the same.

Sleep is also out of the assignment. A Selenium import is out because the class is not on the path. Write the order. Do not invent a version.
:::

:::qa
Why do you avoid turning the three results into one bug?
---
bad locator, waiting, and a click at the wrong time are different layers. One title sends the developer to the wrong place.

The program line is the actual result. The expected line is written ahead of time. A match is a pass. A mismatch is a fail.
:::

:::qa
Why is quantity a separate case?
---
It is a boundary rule. The click is a flow. The price is a sheet rule. Three expectations in one script hide the fail.

The page can offer three methods. Data rows repeat the flow. They do not store the flow inside the data.
:::

:::qa
Does the arrival of Playwright make this flow a waste?
---
No. Both refuse a click before ready. Auto-wait is the next chapter. The syntax changes. The order does not.

The team will choose the tool. You can model both. Without the order, the tool does not make you a tester.
:::


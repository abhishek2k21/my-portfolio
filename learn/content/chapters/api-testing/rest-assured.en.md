---
title: "REST Assured as a Model"
slug: rest-assured
section: api-testing
description: "The names given, when, and then. The library does not run. Status 200 and state PLACED pass through an if."
tags: [rest-assured, given-when-then]
---

## Introduction

REST Assured is a Java library that writes an HTTP test as given, when, then. Given is the setup. When is the call. Then is the assert. That jar is not on this machine, so RestAssuredModel is a concept model. It checks status 200 and body state=PLACED with an if and prints pass status 200 and state PLACED. RestField returns pass created id for 201 and field id, fail status 200 for status 200, and fail missing id for field name. This is not an Amazon order API. It is a classroom create. No request is sent.

A fresher treats given when then as magic. They are three sentences. In given you keep the body amount=100. In when you write the name POST and you do not call. In then you run the same check as the Postman test. An API like Amazon would use these three. You claim no client code of theirs. You learn the names and show the same work with an if. Do not write import io.restassured. The compile will break. The concept-model comment says exactly that.

## 1. Three words

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Three words
subtitle: Like Amazon showing setup, call, check
nodes: Given | When | Then | Print
captions: body | name | if | pass
pill: ok | focus
step: 1. Given | The body id=10;state=PLACED is given. | focus: 0
step: 2. When | When is named POST, not a call. | focus: 1
step: 3. Then | Then checks with an if. | focus: 2
step: 4. Print | Pass is one line with both conditions. | focus: 3
:::

### 1.1 Given when then

:::steps
title: Given when then
subtitle: Like Amazon and Given when then
nodes: Given | When | Then | Print
captions: body | name | if | pass
pill: ok | focus
step: 1. Given | The body id=10;state=PLACED is given. | focus: 0
step: 2. When | When is named POST, not a call. | focus: 1
step: 3. Then | Then checks with an if. | focus: 2
step: 4. Print | Pass is one line with both conditions. | focus: 3
:::

RestAssuredModel prints one happy path. The status is 200 and the body contains state=PLACED, so the line is pass. If either condition broke, else would print fail, and this sample does not take that branch. You can see both conditions in one if. That is not atomic. It is joined on purpose so you see that a library writes several checks in one chain. An order response like Amazon would carry a state. You keep PLACED as a classroom state. The split of fails lives in RestField, so you also see separate checks. Both programs sit in one chapter.

The risk of a chain is that fail only says fail, not which condition broke. That is why the second program returns separate lines. In a production test, keep the chain short or put the condition name in the message. A team like Amazon would keep a detailed message. You claim nothing. In the lesson you prefer the RestField style when you need to debug, and the RestAssuredModel style when you want the happy path in one line. Both are valid. The sample happy path stays locked. Do not break it.

This is not REST Assured. An if checks status 200 and state PLACED, then prints pass.

```java RestAssuredModel.java run
public class RestAssuredModel {
    public static void main(String[] args) {
        // concept-model
        int status = 200;
        String body = "id=10;state=PLACED";
        if (status == 200 && body.contains("state=PLACED")) {
            System.out.println("pass status 200 and state PLACED");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
pass status 200 and state PLACED
```

### 1.2 Separate fails

:::steps
title: Separate fails
subtitle: Like Amazon and Separate fails
nodes: Created | Status | Field | Word
captions: 201 | 200 | name | clear
pill: ok | focus
step: 1. Created | 201 and id is pass created id. | focus: 0
step: 2. Status | 200 is fail status 200. | focus: 1
step: 3. Field | name is fail missing id. | focus: 2
step: 4. Word | Each line has its own reason. | focus: 3
:::

RestField looks at the status first. If it is not 201, the line is fail status plus the actual number. If it is 201 and the field is not id, the line is fail missing id. If both are right, pass created id. Three calls, three lines. 200 fails in this sample because the expected create is 201. The exact code can fail even after the family is success. The HTTP chapter said that. A create like Amazon might return 201. You do not lock their code. You lock lesson 201. The program is a concept model because it acts out then, not a real client.

The field name is id, not the value. RestField does not check the value. It only takes the key name. The value is BodyCheck's job, and that one is not acting as a library. You keep the concepts apart. An Amazon order id would be long. You work with the word id. If you also need the value, that is a separate assert and a separate line. Put status, key, and value in one method and one fail hides three questions again. The two programs in this chapter show that boundary.

201 with field id is pass. A wrong status or a wrong field is fail. There is no library call.

```java RestField.java run
public class RestField {
    static String check(int status, String field) {
        if (status != 201) {
            return "fail status " + status;
        }
        if (!field.equals("id")) {
            return "fail missing id";
        }
        return "pass created id";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(check(201, "id"));
        System.out.println(check(200, "id"));
        System.out.println(check(201, "name"));
    }
}
```

**Expected output**

```output
pass created id
fail status 200
fail missing id
```

## 2. Why not the library

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Why not the library
subtitle: Like Amazon showing do not write the import
nodes: Jar | Import | If | Comment
captions: missing | break | works | mark
pill: ok | focus
step: 1. Jar | The REST Assured jar is absent. | focus: 0
step: 2. Import | The import will break the compile. | focus: 1
step: 3. If | An if runs without the jar. | focus: 2
step: 4. Comment | concept-model is written. | focus: 3
:::

### 2.1 The compile

:::steps
title: The compile
subtitle: Like Amazon and The compile
nodes: Jar | Import | If | Comment
captions: missing | break | works | mark
pill: ok | focus
step: 1. Jar | The REST Assured jar is absent. | focus: 0
step: 2. Import | The import will break the compile. | focus: 1
step: 3. If | An if runs without the jar. | focus: 2
step: 4. Comment | concept-model is written. | focus: 3
:::

The course CI does not start Selenium, Postman, or REST Assured. So do not write the import. Do not write the name of an internal Amazon test jar either. You write an if that prints the same decision. When you build your own Maven project, take the official dependency version from the docs. Inventing a version here is a lie. The concept-model comment tells the reader this is a model. The model output is still exact. You match it. The match is your test, not the library.

You can write given when then in comments above the code. Given body. When POST name only. Then if. Do not copy an Amazon tutorial and treat it as runnable. Runnable means the jar is on the path. It is not here. The comment is honest. Say the same thing in an interview. Say you ran REST Assured only when a project test is green. On this page say: I modeled given when then with an if. The true line protects you.

### 2.2 Chain and split

:::steps
title: Chain and split
subtitle: Like Amazon and Chain and split
nodes: Happy | Debug | Pick | Lock
captions: one | three | style | sample
pill: ok | focus
step: 1. Happy | One line shows the happy path. | focus: 0
step: 2. Debug | Three lines show the reason. | focus: 1
step: 3. Pick | Keep the split when you debug. | focus: 2
step: 4. Lock | Do not merge the sample outputs. | focus: 3
:::

You choose the style. One line for a demo. Separate fails for debug. In a review like Amazon the debug style helps faster. You claim no review of theirs. In the classroom, make RestField the everyday style. Make RestAssuredModel the whiteboard style. Do not merge them into one file in the assignment. Two questions, two classes. The old outputs stay locked. You write the new class's new output. concept-model belongs on both while you use the library's name.

JUnit arrives in the next track. Then can become assertEquals there, still as a concept model, because the JUnit jar is not here unless you bring it yourself. There is no Amazon surefire report on this page. You read println as an assert. The words pass and fail do that job. When the jar arrives, keep the words and change the body. A stable name, a replaceable tool. That is the design of the whole SDET track.

## 3. The body parser is separate

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The body parser is separate
subtitle: Like Amazon showing key and value without a library
nodes: Key | Value | Miss | Real
captions: id | 10 | name | java
pill: ok | focus
step: 1. Key | id and state will be found. | focus: 0
step: 2. Value | 10 and PLACED are the values. | focus: 1
step: 3. Miss | name will be missing. | focus: 2
step: 4. Real | That one is not a concept model. | focus: 3
:::

### 3.1 The next program

:::steps
title: The next program
subtitle: Like Amazon and The next program
nodes: Key | Value | Miss | Real
captions: id | 10 | name | java
pill: ok | focus
step: 1. Key | id and state will be found. | focus: 0
step: 2. Value | 10 and PLACED are the values. | focus: 1
step: 3. Miss | name will be missing. | focus: 2
step: 4. Real | That one is not a concept model. | focus: 3
:::

The next chapter will read the body by key, without acting as a library. BodyCheck is not a concept model because it only splits a string. REST Assured then hides that string. First learn to split the string yourself. Amazon JSON can be long. You start with a semicolon lesson. When you bring a JSON library, the key names stay: id, state, amount. The parser will change. The keys will not. So remember the keys now.

StatusMatch is also in the next chapter and it is real Java too. Actual number and expected number. Under REST Assured then, that is the comparison. You will see it apart so the library chain does not make you blind. A client like Amazon hides the comparison. In the classroom you open it. An open comparison makes the fail direct. A hidden comparison only shows red. You should own the reason for the red.

### 3.2 Headers later

:::steps
title: Headers later
subtitle: Like Amazon and Headers later
nodes: Auth | Demo | 401 | No
captions: name | token | missing | call
pill: ok | focus
step: 1. Auth | The header name will be Authorization. | focus: 0
step: 2. Demo | The value will be demo-token. | focus: 1
step: 3. 401 | Missing will be fail 401. | focus: 2
step: 4. No | The request still will not go out. | focus: 3
:::

A header also belongs in given. It is not stuffed into this chapter because the secret rule wants its own chapter. There is no signed Amazon request here. You will see demo-token later. For now given means the body string. That is enough. When the header arrives, there will still be no call. Only an if on the name and the value. 401 will be a status name, not a socket's answer. Repeat this line in every API chapter. No call.

Negative cases are their own chapter too. given when then can write them as well: given an empty amount, when POST, then 400. Do not put them in the happy-path chain. An order form like Amazon would hold many bad inputs. You will write three classroom negatives later. For now the happy path and the field split are enough. One chapter, one skill. You understand the chain. You understand the split. The parser is next.

## 4. Saying the truth

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Saying the truth
subtitle: Like Amazon showing modeled, not ran
nodes: Words | If | Jar | Story
captions: three | check | absent | Amazon
pill: ok | focus
step: 1. Words | given when then are three jobs. | focus: 0
step: 2. If | I checked with an if. | focus: 1
step: 3. Jar | The library was not on this machine. | focus: 2
step: 4. Story | Amazon is the story, not the API. | focus: 3
:::

### 4.1 The interview

:::steps
title: The interview
subtitle: Like Amazon and The interview
nodes: Words | If | Jar | Story
captions: three | check | absent | Amazon
pill: ok | focus
step: 1. Words | given when then are three jobs. | focus: 0
step: 2. If | I checked with an if. | focus: 1
step: 3. Jar | The library was not on this machine. | focus: 2
step: 4. Story | Amazon is the story, not the API. | focus: 3
:::

The interview line: given is the body, when is the name of the call you did not make, and then is the assert. You printed pass when the status was 200 and the state was PLACED. You also split fails for 201 versus the wrong status and the wrong field. You did not import REST Assured. Amazon is the story. Then show the three RestField lines. That is enough. Do not write tutorial code that does not compile. It will catch you.

If they ask for a project where the library really ran, say this course taught the model and the project is a separate build. An interview at Amazon can hear that too. The plan is better than a lie. You will add the Maven dependency when you can keep a test key and a local stub. A stub is also not the public network. It is a local rule. Here there is not even a stub. There is direct data. Direct data lets you see the rule. Seeing the rule comes before running the library.

### 4.2 The assignment

:::steps
title: The assignment
subtitle: Like Amazon and The assignment
nodes: New | Split | Comment | No
captions: class | fails | model | import
pill: ok | focus
step: 1. New | Write a new class. | focus: 0
step: 2. Split | Two separate fails, two lines. | focus: 1
step: 3. Comment | Write concept-model. | focus: 2
step: 4. No | No import and no URL. | focus: 3
:::

Assignment: a new class that prints fail state on 200 and state=CANCELLED, and pass on 200 and state=PLACED. Separately, status 500 prints fail status 500. Concept model. Do not edit RestAssuredModel.java. Do not invent an Amazon order id. Three lines. You will see that any state other than PLACED fails until you allow it. Keep the allow list short. Do not quietly pass UNKNOWN.

After this chapter you know the library's name and you can run the check without it. In the next chapter the parser is real Java, without a concept-model comment, because it does not act as the library. Not Amazon JSON. A lesson string. Remember the difference. A model is when you use the tool's name. Direct code is when you only compare a string or a number. Both live in this track. Both have exact output.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Given is the setup. When is the call I did not make. Then is the assert. | Setup, the call I did not make, and the assert.
line: I did not import REST Assured. | No REST Assured import.
line: 201 is the expected create code in this lesson. | 201 is the lesson create code.
line: A single fail word hides which check broke. | One fail word hides the check.
line: I will say I modeled it until a project test is green. | Model until a project test is green.
line: The keys stay even if the parser changes. | Keys stay. The parser can change.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three words.** RestAssuredModel prints one happy path. The status is 200 and the body contains state=PLACED, so the line is pass. If either condition broke, else would print fail, and this sample does not take that branch. You can see both conditions in one if. That is not atomic. It is joined on purpose so you see that a library writes several checks in one chain. An order response like Amazon would carry a state. You keep PLACED as a classroom state. The split of fails lives in RestField, so you also see separate checks. Both programs sit in one chapter.
- **2. Why not the library.** The course CI does not start Selenium, Postman, or REST Assured. So do not write the import. Do not write the name of an internal Amazon test jar either. You write an if that prints the same decision. When you build your own Maven project, take the official dependency version from the docs. Inventing a version here is a lie. The concept-model comment tells the reader this is a model. The model output is still exact. You match it. The match is your test, not the library.
- **3. The body parser is separate.** The next chapter will read the body by key, without acting as a library. BodyCheck is not a concept model because it only splits a string. REST Assured then hides that string. First learn to split the string yourself. Amazon JSON can be long. You start with a semicolon lesson. When you bring a JSON library, the key names stay: id, state, amount. The parser will change. The keys will not. So remember the keys now.
- **4. Saying the truth.** The interview line: given is the body, when is the name of the call you did not make, and then is the assert. You printed pass when the status was 200 and the state was PLACED. You also split fails for 201 versus the wrong status and the wrong field. You did not import REST Assured. Amazon is the story. Then show the three RestField lines. That is enough. Do not write tutorial code that does not compile. It will catch you.

## Practice Questions

1. What do given, when, and then mean?

:::answer
**Answer:** Given is the setup, when is the name of the call, and then is the assert. No call happens here.

1. The body is a classroom string.
2. The import will break the compile.
3. There is no claim of an Amazon API.
4. There is a concept-model comment.

**Edges:** Do not invent a version.
:::

2. What does RestAssuredModel print?

:::answer
**Answer:** pass status 200 and state PLACED. One happy path.

1. Both conditions are in one if.
2. The fail branch does not run in this sample.
3. The split is better for debug.
4. The output is locked.

**Edges:** A chain's fail can say only fail.
:::

3. Why does RestField call 200 a fail?

:::answer
**Answer:** The expected create is 201. The family is success. The exact code is not.

1. field name is fail missing id.
2. field id and 201 is pass.
3. The value is not in this program.
4. Three lines are three reasons.

**Edges:** The HTTP chapter said the same thing.
:::

4. Why do you not import the library?

:::answer
**Answer:** The jar is not on the path. The compile will break. An if is enough.

1. Do not write an internal Amazon jar name.
2. Take the version from the docs when you have a project.
3. The comment is honest.
4. Do not treat a tutorial as runnable.

**Edges:** The truth: I modeled it with an if.
:::

5. Why is BodyCheck not a concept model?

:::answer
**Answer:** It does not take the library's name. It splits a string. It is direct Java.

1. The keys will stay id, state, and amount.
2. The parser will change. The keys will not.
3. StatusMatch is also a direct comparison.
4. The chain should not make you blind.

**Edges:** You should own the reason for the red.
:::

6. Why do you not pass an UNKNOWN state?

:::answer
**Answer:** The allow list should stay short. What is not allowed is a fail.

1. PLACED is allowed in the lesson.
2. CANCELLED can fail in the assignment.
3. Write it in a new class.
4. Do not break the old happy path.

**Edges:** Do not quietly pass it.
:::

## Assignment

New class: pass on 200 and PLACED, fail state on 200 and CANCELLED, fail status 500 on 500. A concept-model comment. No import and no URL. Do not edit RestAssuredModel.java. Do not write an Amazon order id. Write the three output lines yourself.

## Q&A

:::qa
What do the three REST Assured words do?
---
Given is the setup, when is the name of the call, and then is the assert. No call happens on this page. An if does the assert.

The jar is absent. Do not write the import. This is not an Amazon API. The comment says concept-model.
:::

:::qa
Why is the one-line pass weak during debug?
---
fail only says fail. You do not know which condition broke. RestField gives separate lines.

One line is fine for a happy path. The split is better for an everyday test.
:::

:::qa
201 and 200 are both success. Why can it still fail?
---
The expected exact code is 201. Family is the first filter. The exact code is the second. RestField calls 200 fail status 200.

That is the same rule as the HTTP chapter. You do not lock an Amazon code.
:::

:::qa
Did you run the library?
---
No. I modeled it with an if. I will say the library ran when a project test is green.

I do not put a tutorial that does not compile on the whiteboard. I will take the version from the docs.
:::

:::qa
Why is the field value not in RestField?
---
It checks the key name. The value is BodyCheck's job, and that one does not act as the library. Separate concept, separate program.

Do not put three questions in one method. The fail reason should stay direct.
:::

:::qa
Why is a negative case not in this chain?
---
The happy path and the negatives are different chapters. An empty amount then 400 is a separate case.

An Amazon form can hold many bad inputs. Three classroom negatives come later. One chapter, one skill.
:::


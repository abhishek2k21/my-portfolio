---
title: Encapsulation, Static, and Final
slug: encapsulation-static-final
section: java-core
description: Private fields, static members, and final variables.
tags: [encapsulation, static, final]
---

## Introduction

Encapsulation means keeping data inside the class, and giving the outside only methods. Abhishek, a locker's PIN is that locker's secret. An outsider cannot read the PIN and print it. The outsider only sends a try, and the locker says yes or no. In Java that is built from a `private` field and a method.

The second part of this chapter is `static`. A `static` thing belongs to the class, not to one object. Even if there are a hundred lockers, their count is one number. The third part is `final`. A `final` variable is set once. A `final` method is not overridden. A `final` class is not extended.

In a backend service these three words arrive together. A user's password hash should be `private`. A GST percent should be `static final`, because it is the same rule on every bill and it should not change in the middle of a request. A number that belongs to one object, such as this locker's PIN, should not be static. If you put static in the wrong place, two users start seeing each other's data.

The programs are small. Think first, then run them, then match the output. Do not put a leading zero on an integer. In Java that kind of literal becomes a different number system. The numbers in this chapter are plain decimal: 1234, 3, 18, 100, 50.

## 1. Encapsulation

:::company
name: Zerodha
hi: Ek system jaise Zerodha ka PIN ko private rakh sakta hai aur bahar se sirf haan ya na de sakta hai. Yeh Zerodha ka secret design nahi hai.
en: A system like Zerodha's could keep a PIN private and answer only yes or no from the outside. This is a plausible analogy, not Zerodha's source code.
:::

:::steps
title: Private PIN
subtitle: Like Zerodha keeping a PIN behind an open method
nodes: PIN | open | Caller
captions: private field | gate | outside
pill: ok | hidden
step: 1. The PIN stays inside the class | main cannot read the field with a dot | focus: 0
step: 2. open checks the try | 1234 returns true and 1111 returns false | focus: 1
step: 3. Caller | This node is Caller. Its role in the picture is outside. | focus: 2
:::

### 1.1 private fields

:::steps
title: private fields
subtitle: Like a worked trace of private fields
nodes: private | main | pin | open
captions: start | check | result | edge
pill: ok | trace
step: 1. private | A field is visible only to code in that same class. | focus: 0
step: 2. main | Another class, even in the same file, cannot read that field with a dot and cannot write it. | focus: 1
step: 3. pin | The locker's is private for this reason. | focus: 2
step: 4. open | The program does not print the PIN. | focus: 3
:::

`private` is an access modifier. A `private` field is visible only to code in that same class. Another class, even `main` in the same file, cannot read that field with a dot and cannot write it. The locker's `pin` is private for this reason. The program does not print the PIN. It only prints the result of `open`.

This limit is the class's, not the object's. A method inside `Locker` can see another `Locker` object's private PIN, because both have the same class. An outside class, such as some `Checkout`, will be stopped by the compiler if it writes `locker.pin`. The guard stands at the class door, not at a separate lock on every object.

```text
locker.pin
```

This line is not allowed in `main`. There is no direct path that takes the PIN outside. If someday someone wants to print the PIN for a debug, they will write a method inside `Locker`, and they will make that method public only after thinking. Making the field public directly breaks encapsulation.

In a backend service the same rule applies to a password, a token, and the last digits of a card. Do not put the whole secret in an API response. The method should say whether the try is correct, or what the last four digits are. The full number stays private in the field. If a UPI handle is sensitive, hand it out through a getter only after thought, and do not leave the field open.

Writing a test is a little different with private. The test will not set the PIN from outside. It will give the PIN to the constructor, then give `open` a correct try and a wrong try. That is what the `Locker` program does. Behaviour is tested, not a theft of the field.

### 1.2 Methods as the gate

A method is the gate through which outside code can touch the data inside. `open` takes an `int` try and returns a `boolean`. On the correct PIN it returns `true`. On the wrong PIN it returns `false`. The method does not return the PIN. The caller does not receive the secret. The caller receives a decision.

You can also keep a rule on the gate. This program's `open` only checks equality. In a real locker you can count tries, close it after three, and add a wait on a wrong try. All of that code will go inside `open`. Outside, `main` will still only call `open`. When the rule changes, one method changes, not every caller.

`MAX_TRIES` on this class is `static final` and its value is 3. The program does not run a loop that counts tries yet. The constant is there so the limit is visible as a name. Later, when you add a counter, do not hide the number 3 inside the code. Say `MAX_TRIES`. A named constant is better than a magic number, because a lone 3 does not say whether it means tries or something else.

The program below shows the PIN, the count, and the constant together. For now, read `open` as a gate. The next sections open the `static` and `final` parts of the same file.

```java Locker.java run
public class Locker {
    private int pin;
    private static int lockers = 0;
    static final int MAX_TRIES = 3;

    Locker(int pin) {
        this.pin = pin;
        lockers = lockers + 1;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }

    static int count() {
        return lockers;
    }

    public static void main(String[] args) {
        // wrong pin stays false; count is shared by the class
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
        System.out.println(Locker.count());
        System.out.println(Locker.MAX_TRIES);
    }
}
```

**Expected output**

```output
true
false
1
3
```

The constructor stores `1234` in `this.pin`. `this.pin` is the object's field. The parameter is also named `pin`, so `this` is required, otherwise you would store the parameter into the same parameter. The first `open(1234)` matches the field, so it is `true`. The second `open(1111)` does not match, so it is `false`. The PIN never appeared on the screen.

`lockers = lockers + 1` is in the constructor. One object was created, and the count became 1. `Locker.count()` returns that shared number. `Locker.MAX_TRIES` prints the constant 3. The four lines are in this order: true, false, 1, 3.

If `main` wants to read the PIN directly, it cannot. The gate is `open`. For the count there is a separate gate, `count`, and that number is not a secret, so it can be returned. Making everything private and then offering no method turns the class into a closed box. Encapsulation is both hiding and offering work.

## 2. static

:::company
name: Zerodha
hi: Ek system jaise Zerodha ka order count sab orders ke beech ek shared static number rakh sakta hai. Yeh Zerodha ka secret design nahi hai.
en: A system like Zerodha's could keep one shared static order count across orders. This is a plausible analogy, not Zerodha's source code.
:::

:::steps
title: Shared order count
subtitle: Like Zerodha raising one class count for every new order
nodes: Order | count | Class
captions: new object | static field | one number
pill: ok | shared
step: 1. A new order is created | The static count grows by one | focus: 1
step: 2. The next order sees the same number | The count is not one order's PIN | focus: 1
step: 3. Order | This node is Order. Its role in the picture is new object. | focus: 0
step: 4. Class | This node is Class. Its role in the picture is one number. | focus: 2
:::

### 2.1 Class level not object level

:::steps
title: Class level not object level
subtitle: Like a worked trace of Class level not object level
nodes: static | new Locker | pin | lockers
captions: start | check | result | edge
pill: ok | trace
step: 1. static | A field lives once with the class. | focus: 0
step: 2. new Locker | Every does not create a new copy of it. | focus: 1
step: 3. pin | is not static, so each locker can have a different PIN. | focus: 2
step: 4. lockers | is static, so all lockers see one count. | focus: 3
:::

A `static` field lives once with the class. Every `new Locker` does not create a new copy of it. `pin` is not static, so each locker can have a different PIN. `lockers` is static, so all lockers see one count. The program has only one `new`, so the count prints as 1.

The count starts at 0, because the field is written `= 0`. When the class is used for the first time, this static field is set. Then the constructor adds one on every new object. If there were a second `new Locker(9999)`, that same static variable would become 2. The first object would also see 2 through `count()`. The second object would also see 2. The number is not copied between objects. It is one number on the class.

The `count` method is `static` too. It does not need an object. `Locker.count()` is the right call, because the work belongs to the class. `locker.count()` will also compile, but a reader will think the count belongs to this one locker. That impression is wrong. Write the class name when the member is static. Write the object name when the member belongs to that object, as in `locker.open(1234)`.

`main` itself is static. The JVM runs `main` without creating an object. That is why `new` happens first inside `main`, and then object methods run. A static method has no `this`. Inside `count` you cannot write `pin` directly, because `pin` belongs to one object and a static method does not know which object is being discussed. It should stay at class level, the way `Locker.count()` does, or some object should arrive as a parameter.

A static field can also be private. `lockers` is private static. An outside class cannot change it directly. It can only read it through `count()`. Shared does not mean open. Encapsulation applies to static too.

### 2.2 When static is a smell

Static is fine when the thing truly belongs to the class. A constant is fine. A pure helper is fine, one that builds an answer only from its parameters and does not touch a hidden object. `Tax.withTax` is that kind of helper. It needs the GST percent constant and an amount. It should not need to know whether the amount came from UPI or from a card.

Static is a smell when changing data lives in it, data that really belongs to one request or one user. If you drop every user's session into one static list, two requests will write on the same list. One user's data can land in another user's response. Tests get hard too, because one test's static count is still sitting there for the next test. A small counter such as `lockers` is fine for learning. In production, keep that counter on purpose, and do not forget to reset it between web requests, or the number will keep telling a lie.

Another smell: a static method that quietly creates many objects inside itself and hides rules spread across them. The caller thinks there is one method. Inside, there is a whole world. That kind of method will not let a test take a fake payment, because `new Card()` is hidden in its stomach. If a thing can change, make it a parameter or an object field. If a thing is always the same, such as a GST percent, leave it `static final`.

`Locker`'s count is static because the question is: how many lockers were created. It is not one locker's PIN. `open` is not static because the try is matched against one particular locker's PIN. Make the decision by asking: should this value be different on every object? If yes, it is an instance field. If no, and it really is a shared fact for everyone, it is static. The middle path, where you add static only because you do not feel like writing `new`, is the smell.

## 3. final

:::company
name: Zerodha
hi: Ek system jaise Zerodha ka tax percent ko static final rakh sakta hai taaki beech request mein woh na badle. Yeh Zerodha ka secret design nahi hai.
en: A system like Zerodha's could keep a tax percent static and final so a request cannot change it. This is a plausible analogy, not Zerodha's source code.
:::

:::steps
title: Final tax percent
subtitle: Like Zerodha locking a GST percent after one assignment
nodes: GST_PERCENT | 18 | withTax
captions: constant name | final value | helper
pill: ok | locked
step: 1. The value is set once | The compiler blocks a second assignment | focus: 0
step: 2. withTax uses that 18 | 100 becomes 118 | focus: 2
step: 3. 18 | This node is 18. Its role in the picture is final value. | focus: 1
:::

### 3.1 final variable

:::steps
title: final variable
subtitle: Like a worked trace of final variable
nodes: final | MAX_TRIES | GST_PERCENT | static final
captions: start | check | result | edge
pill: ok | trace
step: 1. final | A variable receives a value once. | focus: 0
step: 2. MAX_TRIES | After that, the compiler blocks assignment. | focus: 1
step: 3. GST_PERCENT | Static, because this is the class's constant. | focus: 2
step: 4. static final | Final, because no method should change it in the middle. | focus: 3
:::

A `final` variable receives a value once. After that, the compiler blocks assignment. `MAX_TRIES` is 3 and stays 3. `GST_PERCENT` is 18 and stays 18. Both are `static final`. Static, because this is the class's constant. Final, because no method should change it in the middle.

Capital letters, with `_` between words, is the common style for constants. `MAX_TRIES`, `GST_PERCENT`. Local variables and fields stay in camelCase. A constant should look different from a distance.

`pin` is not `final` in this program. The constructor sets it, and later no method changes it, but the language does not lock it. You can write `private final int pin` if you want, and set it once in the constructor. A blank final field means this: no value at the declaration, a value in the constructor, and closed after that. This file did not make pin final, so do not treat it as final. Only `MAX_TRIES` and `GST_PERCENT` are final.

Do not stick an extra zero in front of an integer literal. `3` is three. The PIN is `1234`. Writing that lines things up with a glued zero becomes another number system in Java, not decimal. Every number in this chapter is plain decimal.

```java Tax.java run
public class Tax {
    static final int GST_PERCENT = 18;

    static int withTax(int amount) {
        // integer percent, so 100 becomes 118
        return amount + (amount * GST_PERCENT) / 100;
    }

    public static void main(String[] args) {
        System.out.println(withTax(100));
        System.out.println(withTax(50));
    }
}
```

**Expected output**

```output
118
59
```

In `withTax(100)`, `100 * 18` is 1800, divided by `100` is 18. `100 + 18` is 118. In `withTax(50)`, `50 * 18` is 900, divided by 100 is 9, and `50 + 9` is 59. Both are `int`, so the fraction is cut off. Nothing like 9.0 is printed. Money may ask for a different type later. The point of this method is integer percent, as the comment says.

This method is static and it reads a final constant. It does not touch any object's data. Whether the payment is 100 rupees by UPI or 50 by card, the formula is the same. The fee that a card adds separately is not GST. Do not mix the two in one method. The GST percent here is a constant. A card's flat fee is that class's own rule, in the place where charge is written.

A local variable can be `final` too. After `final int fee = 10` inside a method, `fee = 12` does not compile. A parameter can also be final, so the method does not change that argument in the middle. At the start, recognise the field-level `static final`. That is the constant of this program.

### 3.2 final method and class

:::steps
title: final method and class
subtitle: Like a worked trace of final method and class
nodes: final | open | class Loose extends Locker | final class Locker
captions: start | check | result | edge
pill: ok | trace
step: 1. final | A child class cannot override a method. | focus: 0
step: 2. open | If the locker's were final, no could write its own and remove the PIN check. | focus: 1
step: 3. class Loose extends Locker | This lock is useful on security checks. | focus: 2
step: 4. final class Locker | You may want the child class to add extra logs, but you do not want the body of the real check to change. | focus: 3
:::

A child class cannot override a `final` method. If the locker's `open` were final, no `class Loose extends Locker` could write its own `open` and remove the PIN check. This lock is useful on security checks. You may want the child class to add extra logs, but you do not want the body of the real check to change.

```text
final boolean open(int attempt) {
    return attempt == pin;
}
```

A new `open` with the same signature in the child will be stopped by the compiler. Without `final`, override is allowed, and polymorphism can run that new body. `final` closes that path. An abstract method cannot be final, because abstract means the child will supply a body, and final means the child will not supply a body. The two do not stand together on one method.

Nobody can extend a `final` class. After `final class Locker`, `extends Locker` will not compile. Java's `String` class is final. Nobody can write `MyString extends String`. That keeps the meaning of `String`'s methods stable. If you think it is text, it stays text, and no hidden child class will change the equality rule.

```text
final class Locker {
}
```

Inside a final class there is less need to mark methods final separately, because the class itself cannot be extended, so there is no chance of an override. Even so, people write final on a method when the class is open and only some methods should be closed.

Remember a small map of three places. A `final` variable is one assignment. A `final` method has no override. A `final` class has no subclass. `static final` joins the two: one shared constant. `MAX_TRIES` and `GST_PERCENT` follow that pattern. Do not read them by creating an object. Read them through the class name.

> Remember this: a private field does not open from the outside, a static count is one shared number for all objects, and a final value is set once.

## Summary

- **1. Encapsulation.** A `private` field is visible only to code in that same class.
- **2. static.** A `static` field lives once with the class.
- **3. final.** A `final` variable receives a value once.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. `Locker`'s `pin` is private. Why can `main` not print the PIN directly, and why can `open`?

:::answer
Start from `Locker`, `pin`, `main`, `open`. A `private` field is visible only to code in that same class. Another class, even `main` in the same file, cannot read that field with a dot and cannot write it. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is `open(1234)` true and `open(1111)` false? Is the PIN being returned, or only a decision?

:::answer
Start from `open(1234)`, `open(1111)`. The constructor stores `1234` in `this.pin`. The parameter is also named `pin`, so `this` is required, otherwise you would store the parameter into the same parameter. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. `lockers` is static. If there is one more `new Locker`, where does the count grow: only on the new object, or in the shared number everyone sees?

:::answer
Start from `lockers`, `new Locker`. `Locker`'s count is static because the question is: how many lockers were created. `open` is not static because the try is matched against one particular locker's PIN. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is `Locker.count()` written with the class name? Why will `this.pin` not work inside `count`?

:::answer
Start from `Locker.count()`, `this.pin`, `count`. `Locker.count()` is the right call, because the work belongs to the class. `locker.count()` will also compile, but a reader will think the count belongs to this one locker. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why will changing `static final int MAX_TRIES = 3` to 4 in the middle of the program fail to compile?

:::answer
Start from `static final int MAX_TRIES = 3`. After `final int fee = 10` inside a method, `fee = 12` does not compile. A parameter can also be final, so the method does not change that argument in the middle. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is `withTax(50)` 59? Where does integer division take the fraction?

:::answer
Start from `withTax(50)`. In `withTax(100)`, `100 * 18` is 1800, divided by `100` is 18. In `withTax(50)`, `50 * 18` is 900, divided by 100 is 9, and `50 + 9` is 59. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. What do a final method and a final class close for a child class?

:::answer
Start from the sample in the question. A child class cannot override a `final` method. If the locker's `open` were final, no `class Loose extends Locker` could write its own `open` and remove the PIN check. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `Wallet.java`. Keep a private `int balance`. The constructor should set the balance. There should be a method `pay` that takes an amount. If the amount is larger than the balance, `pay` should return false and should not touch the balance. If the amount fits inside the balance, reduce the balance and return true. Do not open the balance directly from the outside, the way a PIN stays closed. The gate is `pay`.

Keep a `private static int wallets` that grows by one on every `new Wallet`. A static method `count` should return it. Keep a `static final int DAILY_CAP` with value 1000, with no leading zero. Before `pay`, also check that the amount is not larger than the cap. An amount larger than the cap returns false, no matter how large the balance is.

In `main`, create two wallets. On the first, keep 200 and pay 50 the way a UPI payment would, and print the result and the remaining balance through a method. For the remaining balance, provide a method `balance()`, and do not make the field public. On the second wallet, keep 40 and try a pay of 90 the way a card payment would, which should be false. At the end print `Wallet.count()`. It should be 2, because the static count is shared.

Rules:

- Keep the balance and the wallets counter private.
- Keep `DAILY_CAP` as `static final` and read it through the class name.
- Do not put a leading zero on integer numbers.
- The full solution is not here. The names, the rules, and the expected behaviour are above. You will write the body.
- The program should compile, and a failed pay should not change the balance.

## Q&A

:::qa
What does encapsulation mean?
---
Encapsulation keeps data inside the class and gives methods to the outside. `pin` is private, so `main` cannot read it with a dot. `open` compares it with the PIN from inside and returns only true or false. The secret stays inside the class, and the decision goes outside.

That keeps the rule in one place. A limit on tries, a fee, or a balance check will change inside the method. Every caller will not copy its own check. In a backend service a password hash and a card number stay private in the same way. An API does not print them in full. It says yes or no through a method.
:::

:::qa
Is private limited to one object, or to the whole class?
---
`private` is the class boundary. Code in `Locker` can see another `Locker` object's private PIN, because the class is the same. Another class such as `Checkout` cannot write `locker.pin`, even if it holds the object.

So do not understand encapsulation only as "this object hides its own data." The compiler looks at the class. The outside gate is the methods. The class inside can work on the private fields of its own objects, such as comparing the PINs of two lockers, without making the field public.
:::

:::qa
Why is a static count not a separate number on every object?
---
A `static` field is created once on the class. `lockers` is one number in that way. The constructor adds one to that same number on every `new`. The program creates one locker, so `Locker.count()` prints 1. If a second locker were created, that same number would be 2, and the first locker would see 2 as well.

`pin` is not static, so each locker has its own PIN. Keep the difference: what belongs to one object is an instance field. What is a shared fact for everyone is static. If you copy the count into every object the way you copy a PIN, the total will be wrong, because each copy will keep its own separate account.
:::

:::qa
When is static fine, and when is it a smell?
---
A constant and a pure helper are fine. `GST_PERCENT` is static final because 18 is the same on every bill. `withTax` is static because it builds a new number only from the amount and that constant. It does not need any user's object. Whether the payment is UPI or card, the GST formula here is the same.

The smell is when changing data that belongs to one user slides into static. A static list of sessions puts two requests in one box. Tests also spoil each other, because the static value is still sitting there after the test. `lockers` is a counter for learning. In production, keep a shared mutable static on purpose, or two users' data can mix.
:::

:::qa
What do a final variable, a final method, and a final class each close?
---
A `final` variable is set once. After `MAX_TRIES = 3` it cannot be given 4. `GST_PERCENT` is closed in the same way. Integer division with that constant turns 100 into 118 and 50 into 59. No fraction remains, because the type is `int`.

A child cannot override a `final` method. Nobody can extend a `final` class. `String` is a final class, so its rules cannot be changed by a subclass. An abstract method is not final, because a child body is required there. A lock on a variable, a lock on a method, and a lock on a class are three different decisions.
:::

:::qa
Why is withTax(50) 59, and not 59.0?
---
The method returns `int`. `50 * 18` is 900, and `900 / 100` is integer division, which gives 9. The leftover part is not kept here. `50 + 9` is 59. The comment says the same thing: integer percent, so 100 becomes 118. 50 becomes 59 by the same rule.

If the amount must keep a fractional currency unit, this formula is not enough. The point of this chapter is that `int` division cuts the fraction, and the constant is `static final`. A card's separate flat fee is not included in this method. The GST percent lives in one place, so 18 does not have to be copied into five files.
:::

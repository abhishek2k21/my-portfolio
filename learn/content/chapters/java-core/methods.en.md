---
title: Methods
slug: methods
section: java-core
description: Methods, return values, overloading, and pass by value.
tags: [methods, parameters, overloading]
---

## Introduction

When `main` grows long, a bill, a tip, an area, and a score all have to be read in one place. A method gives that work a name. Calling the name runs the same work again. Write it in one place and call it from many places, instead of copying and pasting.

This chapter answers three questions. Why does a method return a value, and what does `void` mean when no value comes back? How can one name, `area`, live with two parameter lists, and which difference fails to make an overload? Why does Java pass a copy of the argument, so an `int` changed inside the method stays the same outside?

There are three programs. The first splits a bill across people and adds a tip. The second calls both a square and a rectangle `area`. The third sends `score` into a method and shows that the number outside stayed the same. The third idea, a copy of a reference, lives in the prose. It has no separate runnable file, because `PassByValue` shows only the `int`.

In a backend service, a method is a small piece of the service. A name such as `share` gives the reader a contract: give two `int` values, receive one `int`. A broken contract is something the compiler stops. That clarity is what you want before a large class arrives.

## 1. Why methods

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: bill split ek method mein rakhta hai, taaki wahi hisaab dobara chale.
en: IRCTC keeps a bill split inside one method so the same math can run again. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Split the bill in a method
subtitle: Like IRCTC splitting a bill inside a method
nodes: Total 900 | share() | Each plus tip
captions: three people | returns 300 | add 20
pill: ok | 320
step: 1. share returns | 900 split across three people gives 300 | focus: 0
step: 2. addTip returns | The new number is 320, and the old each stays 300 | focus: 1
step: 3. Each plus tip | In "Split the bill in a method", Each plus tip is the last stop, after share(). The note "add 20" is what you check on this stop: Each plus tip means add 20 at this moment. | focus: 2
:::

A method is a named block inside a class. For now these methods are `static`, because `main` is `static` too and the next chapter will build objects. Here `static` means this much: you can call the method without building an object. Writing `share(900, 3)` is enough. `BillSplit.share(900, 3)` also works. Inside the same class, the short name is fine.

### 1.1 A named piece of work

:::steps
title: A named piece of work
subtitle: Like a worked trace of A named piece of work
nodes: share | total / people | total | people
captions: start | check | result | edge
pill: ok | trace
step: 1. share | The body of is one line, and the name is still better than the line. | focus: 0
step: 2. total / people | The name says that this splits a total across people. | focus: 1
step: 3. total | Read and you see the maths, while the purpose stays in the name. | focus: 2
step: 4. people | The next time you need the same split, write the name again. | focus: 3
:::

The body of `share` is one line, and the name is still better than the line. The name says that this splits a total across people. Read `total / people` and you see the maths, while the purpose stays in the name. The next time you need the same split, write the name again. When the rule changes, such as a minimum of one rupee, change one method. Five copy-pasted places will not fix themselves.

A parameter is the method's input. Inside `share`, `total` and `people` are local variables. They live only for that call of the method. They are separate from variables of the same spelling in `main`. The call `share(900, 3)` copies the first value into `total` and the second into `people`. The names do not have to match. `main` has `each`. The method has `total`. What gets passed is the value. The name stays behind.

Integer division is here as well. `900 / 3` is an exact `300`. `1000 / 3` would make the method return `333`, and one rupee would be truncated. The method's return type is `int`, and `int / int` is also `int`. A method does not hide the old mistake. It gives that same operator a name. The leftover part needs a separate thought, `total % people`. This program asks for no remainder.

### 1.2 Return and void

`return` is the method's answer, and the method ends right there. A line after `return` does not run on that path. `share` answers with an `int`. That `int` sits in the place of the call. `int each = share(900, 3);` means: run the method, take `300`, and store it in `each`.

`addTip` also returns an `int`. `addTip(each, 20)` adds `20` to that `300` and gives `320`. Neither method prints. Printing is `main`'s job. Keeping it that way is a good habit. The method does the arithmetic. The caller decides whether to print, to save, or to hand the value to the next method. `addTip(each, 20)` is given straight to `println`. A middle variable is optional when the value is needed only once.

`void` means there is no answer. A method like that does work, and it brings no value back. `int x = bump(score)` will fail to compile, because `bump` has no `int` to give. You call a `void` method as a statement. The `bump` in the next section is that kind of method. It is a demo. In production you write `void` when the work is a side effect, such as printing, or changing a field of some object. `bump` exists only to show that a local copy changes.

```java BillSplit.java run
public class BillSplit {
    // total split across people, integer division
    static int share(int total, int people) {
        return total / people;
    }

    static int addTip(int amount, int tip) {
        return amount + tip;
    }

    public static void main(String[] args) {
        int each = share(900, 3);
        System.out.println(each);
        System.out.println(addTip(each, 20));
    }
}
```

**Expected output**

```output
300
320
```

`900 / 3` gives `300`. Adding a tip of `20` to that `300` gives `320`. The first line is the share. The second line is the amount after the tip. `each` stays `300`, because `addTip` returns a new number. It leaves `each` alone.

PhonePe puts a bill split in a method named `share` and a tip in a method named `addTip`. The caller prints. The methods return numbers. Call the name again and the same contract runs again.

## 2. Overloading

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek hi naam area ek side se ya lambai aur chaudai se chalta hai.
en: Uber offers one name, area, that takes one side or takes length and width. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: One name, two lists
subtitle: Like Uber giving area two parameter lists
nodes: area(side) | Compiler | area(length, width)
captions: one int | picks a body | two ints
pill: ok | 16 and 20
step: 1. One argument | The square method returns 16 | focus: 0
step: 2. Two arguments | The rectangle method returns 20 | focus: 1
step: 3. area(length, width) | In "One name, two lists", area(length, width) is the last stop, after Compiler. The note "two ints" is what you check on this stop: area(length, width) means two ints at this moment. | focus: 2
:::

Sometimes one English name sits on two related jobs. A square's area is built from one side. A rectangle's area is built from length and width. Both deserve the name `area`. Java allows that when the parameter lists differ.

### 2.1 Same name, different parameters

:::steps
title: Same name, different parameters
subtitle: Like a worked trace of Same name, different parameters
nodes: area(int side) | int | area(int length, int width) | area(4)
captions: start | check | result | edge
pill: ok | trace
step: 1. area(int side) | Overloading means this: the same method name in the same class, with a different parameter list. | focus: 0
step: 2. int | The list means the count, the order, and the types. | focus: 1
step: 3. area(int length, int width) | The compiler looks at the call and chooses. | focus: 2
step: 4. area(4) | has one argument, so it is the square method. | focus: 3
:::

Overloading means this: the same method name in the same class, with a different parameter list. The list means the count, the order, and the types. `area(int side)` takes one `int`. `area(int length, int width)` takes two `int` values. The compiler looks at the call and chooses. `area(4)` has one argument, so it is the square method. `area(4, 5)` has two arguments, so it is the rectangle method.

That choice happens at compile time. The compiler can see the arguments, and it binds the method body then. Changing the body at run time by looking at the object's real class is overriding. That belongs to the later OOP chapters. In an overload, the body runs because the argument list matches. The name alone is not the identity. The name plus the parameter list is the identity.

`4 * 4` gives `16`. `4 * 5` gives `20`. Both are `int`. The method does not print. `main` prints. The comment in the file says: one argument is the square, two arguments are the rectangle. The comment is for you. The compiler decides from the list.

### 2.2 What fails to overload

Changing only the return type fails to make an overload. `int area(int side)` and `double area(int side)` cannot live together. On the call `area(4)` the compiler sees only the arguments, one `int`. It does not look at whether you will store the result in a `double` or in an `int`. It has no remaining way to choose between the two methods. The return type is outside the overload's key.

Changing only a parameter's name also fails to make an overload. `area(int side)` and `area(int x)` are one list: one `int`. The name is a local label inside the method. From the outside, the call `area(4)` would look the same in both. The compiler treats the second method as a repeat.

Adding or removing `static` also leaves the list unchanged. The key is always the parameters. When two methods look like the same job and the list is the same, give the second one a new name. When the list is truly different, the overload stays clear. A person reading `area(4)` and `area(4, 5)` can tell which one is which. Keep that test. Write an overload for the reader, and let the compiler follow.

```java OverloadDemo.java run
public class OverloadDemo {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        // one argument is the square, two arguments is the rectangle
        System.out.println(area(4));
        System.out.println(area(4, 5));
    }
}
```

**Expected output**

```output
16
20
```

`16` is the square. `20` is the rectangle. Both lines come from the same name. The difference is the count inside the parentheses.

PhonePe offers one name for a one-number cost and a two-number cost, and the compiler would pick from the argument list. The picture is the same idea as `area`. One argument, one body. Two arguments, the other body.

## 3. Pass by value

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: method amount ki copy leta hai, bahar wala number khud na badle.
en: Google Maps passes a copy of an amount into a method so the caller's number stays as it was. In public, a person searches a place and the map draws a route.
:::

:::steps
title: A copy goes in
subtitle: Like Google Maps handing a method a copy of an amount
nodes: Caller box 10 | Copy inside | Caller box 10
captions: score | copy becomes 11 | outside same
pill: ok | outside unchanged
step: 1. A copy goes in | Inside the method the number can become 11 | focus: 0
step: 2. The outside box stays | score stays 10 until a return is assigned back | focus: 1
step: 3. Caller box 10 | In "A copy goes in", Caller box 10 is the first stop, before Copy inside. The note "outside same" is what you check on this stop: Caller box 10 means outside same at this moment. | focus: 2
:::

When Java passes an argument, it gives a copy of the value. The method receives its own variable. That variable is a fresh box. The caller's variable keeps a separate box. The rule is easy to see on an `int`. On an object the rule is the same rule, and the value happens to be a reference. That second part lives in the prose.

### 3.1 An int stays the same outside

:::steps
title: An int stays the same outside
subtitle: Like a worked trace of An int stays the same outside
nodes: score | 10 | main | bump(score)
captions: start | check | result | edge
pill: ok | trace
step: 1. score | bump(score) puts a copy of that 10 into n. | focus: 0
step: 2. 10 | Inside bump, n = n + 1 makes that copy 11. | focus: 1
step: 3. main | When the method ends, ends. | focus: 2
step: 4. bump(score) | People expect the method to touch the caller's variable, because they passed score. | focus: 3
:::

`score` is `10` in `main`. `bump(score)` puts a copy of that `10` into `n`. Inside `bump`, `n = n + 1` makes that copy `11`. The box for `score` stays in `main`. Nobody assigned to it. When the method ends, `n` ends. The `11` leaves with it. The print is `10`.

People expect the method to touch the caller's variable, because they passed `score`. At the moment of the call, the number was copied, and the box was not shared. There are two boxes. One holds `10` and keeps holding `10`. The other receives `10` first, then becomes `11`, then the box disappears. That is pass by value. The value went. The variable stayed home.

`bump` is `void` and it returns nothing. If the goal had been to increase `score`, the method would return an `int` and `main` would write `score = bump(score);`. The assignment would land on the caller's box. An assignment inside the method lands on the method's box. This program exists to show that. Treat `bump` as a demo of the rule, and leave it out of a real project as a helper.

```java PassByValue.java run
public class PassByValue {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump changes its own copy, not score
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

Drop the hope that the output will be `11`. The `11` lived inside the method. The `score` outside is `10`. That line is the whole lesson of this program.

> Remember this: the method receives a copy of the `int`. Inside, `n = n + 1` leaves the outside `score` unchanged.

### 3.2 A copy of a reference still sees the object

:::steps
title: A copy of a reference still sees the object
subtitle: Like a worked trace of A copy of a reference still sees the object
nodes: PassByValue.java | int | deposit | balance
captions: start | check | result | edge
pill: ok | trace
step: 1. PassByValue.java | An object's variable holds a reference. | focus: 0
step: 2. int | Pass by value makes a copy of that reference. | focus: 1
step: 3. deposit | The copy points at the same object. | focus: 2
step: 4. balance | If the method changes a field of that object, the caller sees the change as well, because there is one object. | focus: 3
:::

An object's variable holds a reference. Pass by value makes a copy of that reference. The copy points at the same object. If the method changes a field of that object, the caller sees the change as well, because there is one object. If the method sets the parameter to a new object, it only redirects the local copy. The caller's variable still points at the old object.

The sketch is below. It is a fragment, and `PassByValue.java` does not run it. That file shows only the `int`.

```text
static void deposit(BankAccount account, int amount) {
    account.balance = account.balance + amount;
}

static void replace(BankAccount account) {
    account = new BankAccount("Temp", 0);
}
```

`deposit` goes through the reference and changes `balance`. The caller's account is that same object, so its balance will show the change. `replace` takes the parameter `account` over to a new object. The caller's variable stays put. The old account stays with its old balance. Those are two different jobs. Changing a field touches the object. Assigning the variable again touches only the local reference.

That is why the next chapter's two accounts stay apart when `new` happens twice. A copied reference is a copy of the address. `new` builds another object. Assignment copies the reference. Keep those two lines apart and the difference stays clear: "the method changed my object" is one event, and "the method changed my variable" is another.

PhonePe passes an amount by copying the number, so the caller's box stays at `10` after a local bump. On a wallet object, a copied reference would still see the same wallet, and a field change would show up for the caller. Reassigning the parameter would leave the caller's variable on the original wallet.

## Summary

- **1. Why methods.** A method is a named block inside a class.
- **2. Overloading.** Sometimes one English name sits on two related jobs.
- **3. Pass by value.** When Java passes an argument, it gives a copy of the value.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. What is the benefit of a small method such as `share`, when the body is only one division?

:::answer
**Answer:** A small method such as `share` is useful because the name says that `900` is being split across three people. A bare `900 / 3` shows the maths and hides the intent.

1. A parameter is the method's input. `share(900, 3)` copies the first value into `total` and the second into `people`.
2. The body does `total / people`. `900 / 3` is exactly `300`. The return type is `int`, so the result stays an `int`.
3. If the rule changes later, such as paying at least one rupee, only `share` has to change. Five pasted copies of the division will not change themselves.
4. The caller can print `300`, store it, or pass it to the next method. The method itself does not print.

```java MetShareAnswer.java run
public class MetShareAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // the name share tells you the line splits a bill; the body is still one division
        System.out.println(share(900, 3));
    }
}
```

**Expected output**

```output
300
```

**Edges:** If `people` is `0`, `900 / 0` throws `ArithmeticException`. If `people` is `1`, the result is the whole `900`, because there is one person. If `total` is `0`, the result is `0`. `1000 / 3` returns `333`, and `int` division drops the leftover rupee. `null` does not apply, because both parameters are `int`.
:::

2. Why does further code in the same method stay off the path after `return`?

:::answer
**Answer:** `return` hands back the method's answer and ends that method on the same line. Later code on that path does not run.

1. Inside `share(900, 3)` the line is `return total / people`. The arithmetic `900 / 3` is `300`.
2. `return` gives that `300` to the caller and leaves the method. The caller stores it with `int each = share(900, 3)`.
3. A line written after `return` is unreachable. Unreachable means the line can never run, so the file does not compile.
4. Printing, saving, or the next calculation belongs to the caller. The method has already answered.

```java MetReturnAnswer.java run
public class MetReturnAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // return hands 300 back and share ends on that line
        int each = share(900, 3);
        System.out.println(each);
    }
}
```

**Expected output**

```output
300
```

**Edges:** An early `return 0` makes any later arithmetic fail to compile. One return, `share(0, 1)`, gives `0` and stops there. If `people` is `0`, the division throws before a return is reached. Two callers can pass different numbers. Each call receives its own return.
:::

3. Why can you not assign a `void` method with `int x = bump(score)`?

:::answer
**Answer:** `int x = bump(score)` does not compile, because `bump` is `void`. `void` means the method returns no value, and an `int` box needs a value.

1. `score` is `10`. `bump(score)` receives a copy of that `10` and adds `1` to the copy.
2. The method's return type is `void`. There is no `int` to give back.
3. An assignment needs a value on the right. A `void` call is not a value, so the compiler stops.
4. Call a `void` method as a statement: `bump(score);`. The legal call below does that. The printed `score` stays `10`, because the copy changed and the caller's box did not.

```java MetVoidAnswer.java run
public class MetVoidAnswer {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump is void, so the call is a statement and not a value to store
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

**Edges:** If `bump` returned an `int` and you wrote `score = bump(score)`, the assignment would compile. A call with no assignment compiles whether `score` is `0` or `1`. `null` does not apply, because `score` is an `int`. Calling `bump(score)` twice still leaves the outside `score` at `10`.
:::

4. Which body does the compiler choose for `area(4)` and for `area(4, 5)`, and when does it choose?

:::answer
**Answer:** The compiler chooses the one-`int` body for `area(4)` and the two-`int` body for `area(4, 5)`. The choice happens at compile time, while the arguments are visible.

1. Overload means the same name with a different parameter list. The list is the count, the order, and the types.
2. `area(4)` has one argument, `4`. The compiler picks `area(int side)`. `4 * 4` is `16`.
3. `area(4, 5)` has two arguments. The compiler picks `area(int length, int width)`. `4 * 5` is `20`.
4. The object's class does not swap the body at run time here. Both calls are written in `main`, and the arguments are known ahead of the run.

```java MetAreaAnswer.java run
public class MetAreaAnswer {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        // one int selects the square body; two ints select the rectangle body
        System.out.println(area(4));
        System.out.println(area(4, 5));
    }
}
```

**Expected output**

```output
16
20
```

**Edges:** `area(0)` uses the square body and returns `0`. `area(1)` returns `1`. `area(4, 4)` runs the rectangle body, not the square, because there are two arguments, and the result is `16`. A call with a `double`, such as `area(4.0)`, matches neither of these `int` lists. A `null` argument does not apply, because the types are `int`.
:::

5. Why does a difference in the return type alone fail to make an overload?

:::answer
**Answer:** A difference in the return type alone does not make an overload, because the compiler looks only at the arguments at the call, not at the type of box where you might store the result.

1. When you write `area(4)`, the compiler sees one `int`. It does not see whether you will store the result in an `int` box or a `double` box.
2. `int area(int side)` and `double area(int side)` have the same parameter list: one `int`. The same list means this is one signature written twice, not two methods.
3. A signature is the name plus the parameter list. The return type is not the key of that signature.
4. Renaming a parameter is not enough either. `area(int side)` and `area(int x)` are still one list. The compiler does not treat the second method as new, and the file does not compile.

**Edges:** A call with one `int`, even if the caller ignores the result, still gives the compiler no way to pick between two bodies. Two methods with zero arguments are distinct only when the lists really differ. `null` does not decide this, because an `int` parameter cannot be `null`. Two different return types are legal when the parameter count or the parameter type differs, such as one `int` versus two `int` values.
:::

6. Why is `score` still `10` after `bump`?

:::answer
**Answer:** After `bump`, `score` is still `10` because the method receives a copy of `10`. The copy becomes `11` and then disappears with the method.

1. In `main`, the box `score` holds `10`. Pass by value means the argument's value is copied. The caller's box is not shared.
2. The parameter `n` inside `bump` is a second box. It starts by holding `10` as well.
3. `n = n + 1` changes only `n` to `11`. Nothing assigns to `score`.
4. The method ends, `n` is gone, and `11` goes with it. The print is `10`.

```java MetBumpAnswer.java run
public class MetBumpAnswer {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump adds 1 to its own copy, then that copy is thrown away
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

**Edges:** If `score` is `0`, the copy becomes `1` and the outside value stays `0`. If `score` is `1`, the outside value stays `1`. The outside box changes only with an assignment such as `score = bump(score)`, and that needs `bump` to return an `int`. This `bump` is `void`, so there is no return. Calling it twice still leaves `score` at `10`. `null` does not apply, because the type is `int`.
:::

7. When you pass an object, why does a field change show up for the caller, and why does replacing the parameter with `new` stay invisible to the caller?

:::answer
**Answer:** A field change shows up for the caller because the copied reference still points at the same object. Replacing the parameter with `new` stays invisible, because that assignment only retargets the method's local reference.

1. The caller holds an object whose balance is `100`. The method receives a copy of that reference. A reference is the address of an object, not a copy of the object.
2. `deposit` follows the address and does `balance = balance + 40`. There is one object, so the caller's balance becomes `140`.
3. `replace` does `account = new Wallet(0)`. That assignment hits the local variable that holds the copy. The caller's variable still points at the old object.
4. The print is `140`. The new wallet, with balance `0`, stayed inside the method.

```java MetRefAnswer.java run
public class MetRefAnswer {
    static class Wallet {
        int balance;

        Wallet(int balance) {
            this.balance = balance;
        }
    }

    static void deposit(Wallet account, int amount) {
        account.balance = account.balance + amount;
    }

    static void replace(Wallet account) {
        account = new Wallet(0);
    }

    public static void main(String[] args) {
        // deposit edits the one object; replace only retargets its own copy
        Wallet account = new Wallet(100);
        deposit(account, 40);
        replace(account);
        System.out.println(account.balance);
    }
}
```

**Expected output**

```output
140
```

**Edges:** An amount of `0` leaves the balance at `100`, on the same object. If two callers share one object, a field change shows up for both. After `replace`, the old balance is still `140`, not `0`. If `account` is `null`, `deposit` throws `NullPointerException` as soon as it writes the field. Two separate `new Wallet(100)` calls are two objects, and a deposit on one does not touch the other.
:::

## Assignment

Write `Parcel.java`. Give two `static` methods the name `cost`. The first takes only `int packets` and returns `packets * 30`. The second takes `int packets` and `int extra` and returns `packets * 30 + extra`. This is an overload, because the parameter lists differ.

In `main`, print `cost(5)`, then print `cost(5, 30)`.

Then write a `void` method `addOne` that adds `1` to its own `int` parameter. In `main`, keep `int seals = 10`, call `addOne(seals)`, and print `seals`. The number outside should stay as it was.

The output should have this shape:

```text
150
180
10
```

Rules:

- Both `cost` methods should return `int`. `main` should print.
- Leave a third `cost` out. A method that differs only in the return type will fail to compile.
- An assignment inside `addOne` is an update of the copy. Pass by value is the check this file is making.
- Leave the reference-style `deposit` out of this file. It will be clear on an object in the next chapter.

Bonus: store the result of `cost(5, 30)` in a variable and try the `addOne` pattern on it. The variable changes only when you assign the returned value back.

## Q&A

:::qa
What is the benefit of a method when the work is one line?
---
The name shows the purpose. Read `share` and you can tell that a total is being split across people. `total / people` is only the maths. The next place that needs the same rule calls the method again. When the rule changes, one body changes. Five copy-pasted places would drift apart.

A parameter is a contract. Two `int` values come in, and one `int` goes out. Send the wrong type and the compiler stops you. In a backend service, these small methods keep the service readable. A long `main` starts to hold the bill, the tip, and the check all at once.
:::

:::qa
What is the difference between return and void?
---
`return` gives an answer and ends the method right there. That value sits in the place of the call, as `300` sits in the place of `share(900, 3)`. You can store that value in a variable, print it, or hand it to the next method. `addTip` does the same thing. It leaves `each` alone. It gives a new number.

`void` means there is no answer. You cannot assign it as if it were an `int`. The call is a statement. `void` fits when the work is a side effect. In this chapter `bump` exists to show a side effect, and that side effect stays inside the local copy.
:::

:::qa
Which rule does overloading follow?
---
Two methods can share a name when the parameter lists differ. The count, the order, or the types have to differ. `area(int)` and `area(int, int)` work for that reason. The compiler looks at the call's arguments and chooses the body. `area(4)` is the square. `area(4, 5)` is the rectangle. That choice happens at compile time.

Keep this apart from overriding. In overriding the list is the same and a child class gives a new body. That runs at run time by looking at the object. In an overload, the list is the identity. The name alone is not the identity.
:::

:::qa
Why does changing only the return type fail to make an overload?
---
The compiler chooses an overload from the arguments, and it ignores the place where you meant to store the result. In `area(4)` it sees one `int`. Both `int area(int)` and `double area(int)` fit that call. Then no rule remains for the choice. Java refuses to keep both.

Changing a parameter's name is also too little. `side` and `x` are both one `int`. From the outside the call looks the same. The same list means the same method. Give a new name, or truly change the list. Separating the return type builds no new method.
:::

:::qa
What does pass by value do on an int?
---
The call `bump(score)` puts a copy of the number `10` into the parameter `n`. `n = n + 1` makes that copy `11`. `score` is a second box. The method never assigned to it, so it stays `10`. When the method ends, `n` goes away. The `11` goes with it.

When the outside number should change, the method returns a new `int` and the caller writes `score = ...`. The assignment has to happen in the method that owns the box. The other method has a copy of the value, and the box itself stays with the caller.
:::

:::qa
Why does a field change show up when you pass an object?
---
An object variable holds a reference. Java gives a copy of that reference. The object stays one object. The copy points at that same object. When the method changes `account.balance`, that object changes. The caller's variable is on that same object, so the new balance shows up.

Set the parameter to a different object with `new` and only the local copy turns. The caller's variable stays on the old object. A field edit and a variable reassignment are different. `PassByValue.java` shows only the first case, the `int`. The reference part is the same rule, with the value in the form of a copied address.
:::

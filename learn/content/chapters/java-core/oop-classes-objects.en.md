---
title: OOP Classes & Objects
slug: oop-classes-objects
section: java-core
description: A class as a blueprint, objects, constructors, and this.
tags: [class, object, constructor]
---

## Introduction

Until now, `static` methods did the work, and the data sat in variables inside `main`. A bank account is a different kind of data. It has a name, it has a balance, and it has work such as deposit. Those three stay together. A class is their blueprint. An object is one real account built from that blueprint.

This chapter answers three questions. Why are a class and an object different, and why do two uses of `new` build two separate balances? Why is a field state, and why is a method behaviour? How does a constructor start an object, and how does `this` take hold of the current object?

There are two programs. `BankAccount` keeps two people's money apart. `Book` builds a label from a title and a page count. Both have a constructor and `this`. Understand the blueprint first, then run the code. In the output, Riya's balance should stay clear of Abhishek's deposit. That is the most important check in this chapter.

In backend work, every request lands on some object. A user, an order, a payment. If two objects accidentally share one balance, one customer's money shows up in another customer's account. That bug can come from `static`, and it can come from a copied reference. This chapter separates the two.

## 1. Class and object

:::company
name: Paytm
hi: Ek system jaise Paytm ka wallet class ek blueprint ho sakta hai, aur har user ka new alag wallet object. Yeh Paytm ka private design nahi hai.
en: A system like Paytm's could treat a wallet class as a blueprint and build a separate wallet object for each user. This is not a private fact about Paytm.
:::

:::steps
title: Blueprint and two wallets
subtitle: Like Paytm building a new wallet for each user
nodes: Wallet class | First new | Second new
captions: blueprint | balance 100 | balance 50
pill: ok | balances apart
step: 1. First new | Abhishek's wallet starts at 100 | focus: 1
step: 2. Second new | Riya's wallet stays apart at 50 | focus: 2
step: 3. Wallet class | This node is Wallet class. Its role in the picture is blueprint. | focus: 0
:::

A class is the design of a form. It says which fields will exist and which methods will exist. An object is a filled-in form. You write the design once. You build as many forms as there are people.

### 1.1 Blueprint

:::steps
title: Blueprint
subtitle: Like a worked trace of Blueprint
nodes: BankAccount | String owner | int balance | deposit
captions: start | check | result | edge
pill: ok | trace
step: 1. BankAccount | The class says that every account will have a and an . | focus: 0
step: 2. String owner | It also says that will add an amount to the balance. | focus: 1
step: 3. int balance | The class itself is nobody's money. | focus: 2
step: 4. deposit | Until happens, no owner and no balance exist. | focus: 3
:::

The `BankAccount` class says that every account will have a `String owner` and an `int balance`. It also says that `deposit` will add an amount to the balance. The class itself is nobody's money. Until `new` happens, no owner and no balance exist. `main` has the design. It has an account only after `new`.

`new BankAccount("Abhishek", 100)` does three jobs. A new object is built on the heap. The constructor sets that object's fields. The expression returns a reference to that object. `first` holds that reference. `first` is the name you use to reach the object. The reference from the previous chapter is the same idea, now attached to your own class.

A class has one method body. The code of `deposit` is not copied for every object. What gets copied is the data: owner and balance. When `first.deposit(40)` runs, that shared body runs, and `balance` belongs to the object the call was made on. The data is separate. The instructions are shared. That sharing is the payoff of OOP. Skip writing the method a thousand times for a thousand accounts.

### 1.2 Many objects

`second = new BankAccount("Riya", 50)` builds a second object. Now there are two references and two objects. `first.deposit(40)` takes only the first object's balance from `100` to `140`. `second.balance` stays `50`. The output proves that. Two people's money lives in two objects.

Sharing happens when you forget the second `new`. `BankAccount second = first;` does not run a constructor. It is a copy of the reference that `first` holds. Both names point at one object. Then `first.deposit(40)` will take that one balance to `140`, and `second.balance` will show `140` as well. Riya's separate account was never built. That accident comes from a copied reference. The pass-by-value rule shows up here: the copy is of the address, and the object stays one object.

```text
BankAccount second = first;
```

The second accident is a `static` field. `static int balance` is one box on the class, and it is one box for every object. Then `first.deposit` would change that shared box and `second` would read the same box. For a bank, that is the wrong model. In this program `balance` has no `static` in front of it, so it is an instance field. Every `new` receives its own balance. `owner` is an instance field too. Abhishek and Riya hold separate `String` references.

> Remember this: two accounts need `new` twice. `second = first` gives one object two names, and the balance is shared.

`main` is `static`, so it has no `this` account of its own. It builds accounts and calls methods on them. Read `first.deposit(40)` as: object `first`, method `deposit`, argument `40`. The dot says which object the work belongs to.

A system like Paytm's could treat a wallet class as the blueprint and call `new` once per user. Two wallets then hold two balances. A second variable that only copies the first reference would be a second name for one wallet. The picture is two `new` calls, two boxes of money.

## 2. Fields and methods

:::company
name: Paytm
hi: Ek system jaise Paytm ka wallet owner aur balance state rakhe, aur deposit usi object ka balance badle. Yeh Paytm ka private ledger nahi hai.
en: A system like Paytm's could keep owner and balance as state, and let deposit change only that wallet. This is not a private fact about Paytm.
:::

:::steps
title: State and behaviour
subtitle: Like Paytm keeping wallet state apart from deposit
nodes: Fields | deposit | Updated balance
captions: owner, balance | behaviour | one wallet
pill: ok | state changed
step: 1. State | The name and the balance live inside that wallet | focus: 0
step: 2. Behaviour | deposit changes the balance of that same wallet | focus: 1
step: 3. Updated balance | This node is Updated balance. Its role in the picture is one wallet. | focus: 2
:::

An object carries two kinds of things. What it remembers is state. What it can do is behaviour. Both are written in the class. The values live in the object.

### 2.1 State

:::steps
title: State
subtitle: Like a worked trace of State
nodes: owner | balance | "Abhishek" | 100
captions: start | check | result | edge
pill: ok | trace
step: 1. owner | They are the object's state. | focus: 0
step: 2. balance | In Abhishek's object the owner is and the balance is at first, then after the deposit. | focus: 1
step: 3. "Abhishek" | In Riya's object the owner is and the balance is . | focus: 2
step: 4. 100 | The field names are the same. | focus: 3
:::

`owner` and `balance` are fields. They are the object's state. In Abhishek's object the owner is `"Abhishek"` and the balance is `100` at first, then `140` after the deposit. In Riya's object the owner is `"Riya"` and the balance is `50`. The field names are the same. The values differ. The name comes from the class. The value comes from the object.

A field's default shows up when a constructor never sets it. A `String` field is `null`. An `int` field is `0`. Calling `length()` on a null owner will crash. Filling both fields from arguments in the constructor is the better start. A bare `new` is a weak place to put your trust when you yourself gave no value.

The fields in this chapter are package-visible. `private` is not written in front of them. That is why `main` can read `first.owner` and `first.balance` directly. A later chapter will make the fields `private` and hide them behind methods, so nobody can subtract from the balance by reaching past the method. Right now you are learning to read directly. Hiding comes after that. Still, keep the rule: state that should live with the object belongs in a field, and a random local variable is the wrong home for it.

The state of two objects gets mixed when a field is `static`, or when both variables hold one reference. Both cases have already appeared above. Keeping state per object is the aim of this program.

### 2.2 Behaviour

`deposit` is behaviour. It changes state. `balance = balance + amount` changes the balance of the object the method was called on. In `first.deposit(40)` that object is the one `first` points at. The method is `void`. It returns no new balance. The caller reads the field afterwards. That is one style. Another style would have the method return the new balance. Both are fine when you stay consistent. This file updates the field, and `main` prints.

`Book`'s `label` is a second kind of behaviour. It leaves the state as it was. It builds a new `String` from the title and the pages and returns it. `"Clean Code"` plus `" ("` plus `400` plus `")"` becomes `"Clean Code (400)"`. `+` joins `String` here, because at least one side is a `String`. `pages` turns from a number into text. The method does not print. `main` prints the return value. Arithmetic and output stay apart, as they did in the previous chapter.

Inside behaviour you can write a field's name directly. In `balance = balance + amount`, that `balance` is the current object's field. The compiler reads it as `this.balance` when no parameter is hiding that name. The parameter of `deposit` is `amount`, and it is a different name from `balance`, so writing `this` is optional here. It is required in the constructor, because the names collide there. The next section is that collision.

A system like Paytm's could keep owner and balance as the wallet's state and let `deposit` change only the wallet the call names. A label-style method could read that state and return text, leaving the balance as it was. State is what the wallet remembers. Behaviour is what the wallet does.

## 3. Constructors and this

:::company
name: Paytm
hi: Ek system jaise Paytm ka constructor naya wallet owner aur opening balance se bhare, this se field pakad kar. Yeh Paytm ka private constructor nahi hai.
en: A system like Paytm's could fill a new wallet from an owner and an opening balance, using this to mean the wallet being built. This is not a private fact about Paytm.
:::

:::steps
title: Fill the new wallet
subtitle: Like Paytm using this to fill a wallet field
nodes: new wallet | this.owner | this.balance
captions: constructor | field | field
pill: ok | wallet ready
step: 1. this.owner | The field is separate from the parameter, and the owner is set | focus: 1
step: 2. this on deposit | The wallet to the left of the dot is the current this | focus: 1
step: 3. new wallet | This node is new wallet. Its role in the picture is constructor. | focus: 0
step: 4. this.balance | This node is this.balance. Its role in the picture is field. | focus: 2
:::

Leave the object unfinished and the later calls have nothing solid to stand on. A constructor is a block, shaped a bit like a method, that runs at `new` and gives the fields their starting values. `this` means the object that is being built now, or the object the method is running on.

### 3.1 Constructor

:::steps
title: Constructor
subtitle: Like a worked trace of Constructor
nodes: BankAccount(String owner, in | void BankAccount(...) | void | new
captions: start | check | result | edge
pill: ok | trace
step: 1. BankAccount(String owner, in | A constructor's name matches the class name. | focus: 0
step: 2. void BankAccount(...) | It has no return type in front of it. | focus: 1
step: 3. void | is an ordinary method, and the is what makes it ordinary. | focus: 2
step: 4. new | The fields stay at their defaults: owner , balance . | focus: 3
:::

A constructor's name matches the class name. It has no return type in front of it. `BankAccount(String owner, int balance)` is a constructor. `void BankAccount(...)` is an ordinary method, and the `void` is what makes it ordinary. `new` will not call it. The fields stay at their defaults: owner `null`, balance `0`. The program can still run, and the first line will print `null`. That is a quiet bug. Remember to leave the return-type slot empty.

A constructor runs when `new` happens, and it stays idle before that. The arguments are the ones inside the parentheses of `new`. `"Abhishek"` and `100` go to the first object. `"Riya"` and `50` go to the second. One constructor, two calls, two different starts. An overload can live here too: one constructor could take only the owner, and another could take the owner and the balance. This file has a single constructor, so `this` stays easy to see.

If you write no constructor, Java gives you an empty constructor with no parameters. The moment you write one constructor, that empty one disappears. `new BankAccount()` will then fail to compile when your constructor asks for two arguments. That stop is a good stop. An account will not be built without an owner.

### 3.2 this means the current object

:::steps
title: this means the current object
subtitle: Like a worked trace of this means the current object
nodes: owner | owner = owner | null | this.owner
captions: start | check | result | edge
pill: ok | trace
step: 1. owner | Inside the constructor, could have been two things. | focus: 0
step: 2. owner = owner | There is a parameter named . | focus: 1
step: 3. null | Write only and you get the parameter, while the field stays out of that bare name. | focus: 2
step: 4. this.owner | gives the parameter its own value again. | focus: 3
:::

Inside the constructor, `owner` could have been two things. There is a parameter named `owner`. There is a field named `owner`. The parameter wins. Write only `owner` and you get the parameter, while the field stays out of that bare name. `owner = owner` gives the parameter its own value again. The field stays `null`. `this.owner` is clearly the field, because `this` is the current object. The `owner` on the right is the parameter. `this.owner = owner` stores the argument in the field. That line is the lesson of this constructor.

`this.balance = balance` does the same job on the second field. Sharing the name has this cost. The names stay the same because `owner` is the right word for the parameter and for the field. `this` separates them. Name the parameter `ownerName` and the code can run without `this`. `this.owner = ownerName` is still clear to read. Both styles are fine. The program's style shows the same name plus `this`, because that is the place where people forget `this`.

On a method call, `this` is the object to the left of the dot. During `first.deposit(40)`, `this` and `first` are one object. A call `second.deposit(10)` would make `this` Riya's object, and only her balance would change. There is one body. `this` changes on every call. That is how a shared method can touch separate state, and keep the two wallets apart.

`Book` also has `this.title` and `this.pages`. Inside `label`, a bare `title` works, because no parameter has that name. Write `this.title` and it is still the same field. Both programs are below. The account comes first, because the balance of two objects is the main test. The book comes next, because a method that returns a value can do its work while leaving the state as it was.

```java BankAccount.java run
public class BankAccount {
    String owner;
    int balance;

    BankAccount(String owner, int balance) {
        // this.owner is the field, owner is the parameter
        this.owner = owner;
        this.balance = balance;
    }

    void deposit(int amount) {
        balance = balance + amount;
    }

    public static void main(String[] args) {
        BankAccount first = new BankAccount("Abhishek", 100);
        BankAccount second = new BankAccount("Riya", 50);
        first.deposit(40);
        System.out.println(first.owner);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
Abhishek
140
50
```

`Abhishek` is the first object's owner. `140` is that same object's balance, `100 + 40`. `50` is the second object's balance. The deposit never touched it. If the third line came out as `140`, both variables would be looking at one object, or `balance` would be `static`. This file has neither of those mistakes.

```java Book.java run
public class Book {
    String title;
    int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    String label() {
        return title + " (" + pages + ")";
    }

    public static void main(String[] args) {
        // label joins the title and the page count
        Book book = new Book("Clean Code", 400);
        System.out.println(book.label());
    }
}
```

**Expected output**

```output
Clean Code (400)
```

`label` left the title and the pages as they were. It gave a new `String`. The print is that string. The parentheses are in the output because they are part of the return value. They are the characters in the text, and they are separate from the parentheses of the method call.

A system like Paytm's could fill a new wallet in the constructor, with `this.owner` and `this.balance` storing the arguments on the wallet being built. Later, `deposit` would see that same wallet as `this` when the call is written on the left of the dot. One class, many wallets, and `this` always means the wallet of this call.

## Summary

- **1. Class and object.** It says which fields will exist and which methods will exist.
- **2. Fields and methods.**
- **3. Constructors and this.** Leave the object unfinished and the later calls have nothing solid to stand on.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why is a class different from an object? After you write `BankAccount`, when does an account actually get built?

:::answer
Start from `BankAccount`. Sharing happens when you forget the second `new`. `BankAccount second = first;` does not run a constructor. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Is the variable `first` the object itself, or a reference? What does `new` return?

:::answer
Start from `first`, `new`. `new BankAccount("Abhishek", 100)` does three jobs. The constructor sets that object's fields. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. After `BankAccount second = first`, why does a deposit show up under both names?

:::answer
Start from `BankAccount second = first`. Sharing happens when you forget the second `new`. `BankAccount second = first;` does not run a constructor. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `static int balance` mix the money of two accounts?

:::answer
Start from `static int balance`. In backend work, every request lands on some object. If two objects accidentally share one balance, one customer's money shows up in another customer's account. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. If `void` is written in front of a constructor, why does `new` refuse to call it?

:::answer
Start from `void`, `new`. A constructor's name matches the class name. `BankAccount(String owner, int balance)` is a constructor. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. In `this.owner = owner`, why are the left side and the right side different?

:::answer
Start from `this.owner = owner`. The fields in this chapter are package-visible. `private` is not written in front of them. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. During `first.deposit(40)`, which object is `this`?

:::answer
Start from `first.deposit(40)`, `this`. `main` is `static`, so it has no `this` account of its own. It builds accounts and calls methods on them. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `Meter.java`. Keep the class name as `Meter`. Keep two fields: `String owner` and `int units`. Both should be instance fields. Leave `static` off them.

The constructor should take the owner and the units. Inside, set `this.owner` and `this.units`, because you will keep the parameter names lined up with the fields. Write a method `topUp` that takes `int amount` and adds it to `units`. Write a method `label` that returns `owner + ": " + units`. `label` should leave `units` as it was.

In `main`, build two objects. The first owner is `Ankit`, with `10` units. The second owner is `Neha`, with `4` units. Call `topUp(3)` only on the first. Print the first meter's `label`. Then print the second meter's `units`. The second number should stay `4`.

The output should have this shape:

```text
Ankit: 13
4
```

Rules:

- Call `new` twice. Build the second meter with its own `new`, and leave an assignment such as `first = second` out of that job.
- Leave `units` non-static. A `static` units field is the failure this assignment is checking for.
- Write no return type on the constructor.
- `label` should not print. `main` should print.

Bonus: build a third variable `Meter alias = first` and print the alias's `label`. It will show Ankit. Then write in your notebook why the alias is a second name for Ankit's meter.

## Q&A

:::qa
What is the difference between a class and an object?
---
A class is a blueprint. It writes the design of the fields and the methods. `BankAccount` says there will be an owner, a balance, and a deposit. The class itself is nobody's money. An object is built with `new`. It has its own values.

`first` is a reference to that object. The reference lives in the variable. The object lives on the heap. From one class you can build as many objects as you want. The method body is shared. Each object's data is its own, until you mark that data `static`.
:::

:::qa
How do two objects keep separate balances?
---
Every `new` builds a new object, with its own fields. `first` is Abhishek's account, with a starting balance of `100`. `second` is Riya's account, with a balance of `50`. `first.deposit(40)` runs on the object `first` points at. Riya's field never enters that call. The output of `140` and `50` shows exactly that.

Sharing happens when the second `new` is missing. `second = first` is a second name for the same object. Then a deposit changes one balance and both names show the same number. Separate money needs a separate `new`.
:::

:::qa
Why does a static field share the balance?
---
A `static` field belongs to the class, and it belongs to no single object. There is one box, however many times you call `new`. `first.deposit` would change that box. `second.balance` would read the same box. Both customers' money would become one number. For a bank account, that is a bug.

An instance field is a separate box inside each object. In this program `owner` and `balance` are instance fields, because `static` is absent in front of them. Reach for `static` when the value truly should be shared, such as a counter that counts every account. Keep the money out of `static`.
:::

:::qa
How is a constructor different from an ordinary method?
---
A constructor's name matches the class, and it has no return type. `new` calls that constructor. The constructor itself returns no new object. The `new` expression gives the reference, and the constructor sets the fields. Add `void` and it becomes an ordinary method, and `new` will not call it. The fields can stay `null` and `0`.

The moment you write one constructor, Java's empty constructor goes away. `new BankAccount()` will then fail to compile when you ask for two arguments. An account should not be built without a starting value. The constructor is that stop.
:::

:::qa
Why do you have to write this.owner = owner?
---
When the parameter and the field share a name, the parameter wins. Write `owner` inside and you get the argument, while the field stays out of that bare name. `owner = owner` gives the parameter its own value again. The field stays `null`. `this.owner` is the current object's field. The `owner` on the right is the parameter. The assignment is between those two.

On every call, `this` is the object the method is running on. In `first.deposit(40)`, `this` is Abhishek's account. A call on `second` would make `this` Riya's account. There is one body. The current object changes. That is how shared behaviour can touch separate state.
:::

:::qa
Why does label() leave the state unchanged?
---
`label` reads the fields and returns a new `String`. `title + " (" + pages + ")"` is new text. `title` and `pages` stay as they were in that object. This behaviour answers a question, and it leaves the state alone. `main` prints. The method does not.

`deposit` is the other shape. It is `void` and it changes `balance`. Both methods are fine. Their purposes differ. When the method's name is `label`, keep it from changing a field. When the name is `deposit`, the change is expected. The name and the work should match each other.
:::

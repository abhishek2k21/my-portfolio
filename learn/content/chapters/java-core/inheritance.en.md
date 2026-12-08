---
title: Inheritance
slug: inheritance
section: java-core
description: extends makes a child that is also the parent. Constructors are not inherited, so the child calls super.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

A staff card and a student card both need a name and a label. Copying `label` into a second class means the next fix lands in one file and not the other, and the gate prints two different formats for the same name. `extends` keeps that method in one place. The child adds what is actually new, such as a desk. Interviewers want `super`, and the fact that constructors are not inherited. Where you'll see this in a real job: a staff pass that must still answer the name check every other pass answers.

## Definition

Inheritance means a child class is also the parent type. `extends` gives the child the parent's methods. The child adds its own fields. It does not receive the parent's constructors.

Think of a staff id that is still a mess card. The name line is the mess card's. The desk printed under it is new. You do not reprint the whole form to add one line.

Tiny example: `new StaffCard("Meera", "gate")` then `label()` prints `Meera`, because `label` lives on `MessCard`.

## How it works

### extends and super

`class StaffCard extends MessCard` says a staff card is a mess card. `label()` is written once on the parent. The child calls it. `name` on `MessCard` is `private`, which the encapsulation chapter required, so the child cannot read `name`. It calls `label()` instead. That is the point of the method: the parent keeps the field and offers the behaviour.

The parent constructor is `MessCard(String name)`. There is no empty one, because writing that constructor removed the default. Constructors are not inherited. `new StaffCard("Meera")` does not compile just because the parent can be built from a name. The child writes its own constructor. The first line must be `super(name)`, which runs the parent constructor before the child sets `desk`. A statement before `super(...)` does not compile, the same first-line rule as `this(...)`. The compiler inserts `super()` only when you write nothing. `super()` would look for an empty parent constructor, which does not exist, so you must write `super(name)` yourself.

`this(...)` and `super(...)` are both first-line calls. A constructor uses one of them, not both. This chapter uses `super` because the parent must run. The child does not also chain with `this`.

### Is-a, not has-a

A staff card is a mess card, so `extends` fits. A desk name is something the card has. That is a field, `String desk`, not a subclass of `String`. Using `extends` only to steal one method, when the child is not really the parent, couples two types that should have stayed separate. A change to `MessCard` then lands on every child, including one that only wanted a helper.

| | extends | a field |
| --- | --- | --- |
| What it is | The child is the parent type and receives its methods | The object contains another value |
| Syntax | `class StaffCard extends MessCard` | `String desk;` inside the class |
| When to use | A staff card must work wherever a mess card works | A desk, a count, or a note the card merely holds |
| Performance or memory | One object, with the parent's fields inside it | One field, no parent constructor to call |
| Common pitfall | Extending to copy one method when the child is not that thing | Forgetting `super(name)` when the parent has no empty constructor |

Which one should you pick? If you would say "a staff card is a mess card", use `extends` and call `super` with the parent's arguments. If you would say "a card has a desk", use a field. Do not extend `String` to add a word.

Two child objects do not share the parent's fields. `name` is private and instance, not `static`. Meera's card and Aman's card each run `super` with a different name. `label()` on each returns that object's name. The static chapter was the case of one shared slot. Inheritance does not make fields static.

Replacing `label` with a child version is overriding. You will learn that in the next chapter. This chapter adds `full()` and calls the parent's `label`. It does not write a second `label`.

## Example

A staff card has a desk and still answers `label`. Guess the three lines.

```java StaffDesk.java run
public class StaffDesk {
    public static void main(String[] args) {
        // the child keeps its own desk and uses the parent's label
        StaffCard card = new StaffCard("Meera", "gate");
        System.out.println(card.label());
        System.out.println(card.desk);
        System.out.println(card.full());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }

    String full() {
        return label() + " " + desk;
    }
}
```

**Expected output**

```output
Meera
gate
Meera gate
```

`super(name)` runs `MessCard`'s constructor, which stores Meera in the private field. `desk` is set after that, on the child. `label()` reads the private field from inside `MessCard`, which is why the child can show the name without touching the field. `full()` calls that method and adds the desk. `card.name` in `main` or in `StaffCard` would not compile. The fix is `label()`, and the program already uses it.

Two staff cards. Guess the name and the other desk.

```java TwoStaff.java run
public class TwoStaff {
    public static void main(String[] args) {
        // each child object has its own inherited name
        StaffCard a = new StaffCard("Meera", "north");
        StaffCard b = new StaffCard("Aman", "south");
        System.out.println(a.label());
        System.out.println(b.desk);
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }
}
```

**Expected output**

```output
Meera
south
```

Each `new` runs `super` with its own name and then stores its own desk. A's label is Meera. B's desk is south. Writing one card does not write the other. Inheritance reused `label`. It did not merge the two objects.

A junior card adds no field. It still must call `super`.

```java JuniorDesk.java run
public class JuniorDesk {
    public static void main(String[] args) {
        // the child constructor must call super
        Junior card = new Junior("Rahul");
        System.out.println(card.label());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class Junior extends MessCard {
    Junior(String name) {
        super(name);
    }
}
```

**Expected output**

```output
Rahul
```

`Junior` has no fields of its own. The constructor exists because the parent has no empty constructor to insert. `super(name)` is the whole body. `new Junior()` would not compile. The fix is the name argument you see. `label()` is inherited, so the child did not copy that method.

Try it yourself. `StaffCard` only has `StaffCard(String name, String desk)`. What happens on `new StaffCard("Meera")`, and what is the smallest constructor change that accepts one name and uses desk `"gate"`?

:::answer
new StaffCard("Meera") does not compile. The parent constructor is not inherited, and the child did not write a one-argument constructor. The smallest change is a second constructor, StaffCard(String name) { super(name); desk = "gate"; }, or a call that passes both arguments. super(name) stays the first line.
:::

## Common mistakes

- Expecting `new StaffCard("Meera")` to work because `MessCard` has a one-argument constructor. Constructors are not inherited.
- Forgetting `super(name)` and letting the compiler insert `super()`, which does not exist on this parent.
- Putting a print before `super(...)`. It must be the first line.
- Reading the parent's `private` name from the child. Call `label()`.
- Extending a class only to reuse one method when the child is not that type. Use a field, or a method you call.
- Thinking two children share one `name` because they share the method. The method is shared. The field is per object, unless it is `static`.

## Summary

- **is-a.** `extends` makes the child the parent type and gives it the parent's methods.
- **Not the constructors.** The child writes its own and calls `super(...)` on the first line.
- **private stays hidden.** The child uses a method. It does not read the parent's field.
- **A field is has-a.** A desk is a field. A staff card is a mess card, so that one is `extends`.
- **Per object.** Two children each run `super` with their own name. Inheritance is not a shared slot.

Next, a parent variable will point at a child object, and the child's method will run. That is polymorphism. This chapter did not replace `label`.

## Practice

1. `MessCard` has only `MessCard(String name)`, and `Junior` calls `super(name)`. What does `new Junior("Rahul")` print from `label()`, and why does `new Junior()` fail?

:::answer
label() prints Rahul. super(name) stores Rahul in the private field, and the inherited method reads it. new Junior() does not compile. The compiler would insert super() with no arguments, and MessCard has no empty constructor. The fix is to pass the name.
:::

2. Should a `StaffCard` extend `MessCard`, or should a mess card hold a `String desk` only? The staff card must answer `label()` like every other mess card, and it also has a desk.

:::answer
Extend MessCard, and keep desk as a field on the child. The staff card is a mess card, so extends is the is-a. The desk is something the card has, so it is not a parent type. super(name) sets the name. desk is assigned after that. Extending String, or copying label into a class that is not a mess card, is the other choice, and it is the wrong one here.
:::

## Interview Q&A

:::qa
What does extends give the child, and what does it not give?
---
The child receives the parent's methods, so StaffCard can call label without copying it. The child does not receive the parent's constructors. new StaffCard("Meera") fails unless the child declares a constructor that can accept that call. The child constructor's first line is super(name), which runs the parent constructor. Fields that are private stay invisible, so the child uses the method.
:::

:::qa
Why must super be the first line?
---
The parent constructor has to finish before the child sets its own fields. A statement above super(name) does not compile, the same rule as this() in the previous chapter. A constructor uses super(...) or this(...), not both. If you omit the call, the compiler inserts super() with no arguments. That compiles only when the parent still has an empty constructor. MessCard does not.
:::

:::qa
When is a field the better tool?
---
When the relationship is has-a. A desk name belongs in String desk. Extending MessCard is for is-a: a staff card must be usable as a mess card and must answer label. Extending a class only to steal one method couples the child to every future change in the parent. If you would not say the child is the parent, do not write extends.
:::

:::qa
Do two subclasses share the parent's fields?
---
No. name is an instance field, private on MessCard. Each new StaffCard runs super with its own string, so Meera and Aman have two names. They share the method code of label. They would share a value only if that field were static, which was the previous chapter's warning. Inheritance is not a way to make one slot for every card.
:::

:::qa
Why can the child not read name if it extends the class?
---
private is the class boundary from the encapsulation chapter. StaffCard is a different class, so name is invisible there even though a StaffCard object contains that field. label runs inside MessCard, where the field is visible, and returns the text. card.name in main does not compile either. The method is the door. Overriding that method is the next chapter, and this chapter does not replace it.
:::

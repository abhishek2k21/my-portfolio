---
title: Inheritance
slug: inheritance
section: java-core
description: A child class is a more specific type of the parent. extends gives the parent's methods. Constructors are not inherited, so the child calls super.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Both a staff card and a student card need a `name` and a `label()` method. If you copy `label()` into a second class, the next bug fix lands in only one file while the other stays outdated, causing the same name to format differently. Using `extends` keeps that shared method in one place while letting the child class add only what is new, such as a `desk`. Interviewers frequently ask how `super` works and expect you to know that constructors are not inherited. Where you'll see this in a real job: a specialized staff pass that must still answer the exact same name check as every other pass.

## Definition

Inheritance allows a child class to be a more specific type of a parent class using the `extends` keyword. The child automatically receives the parent's methods and can add its own fields, though it does not inherit the parent's constructors. The English term is inheritance.

For example, after `new StaffCard("Meera", "gate")`, calling `label()` prints `"Meera"`—even though `label` is written on `MessCard`, `StaffCard` can call it directly.

## How it works

### extends and super

Writing `class StaffCard extends MessCard` declares that a staff card is a mess card. Because `label()` is written once on the parent, the child can call it directly without rewriting it.

Notice that `name` on `MessCard` is `private` (from the Encapsulation chapter), so the child cannot read `name` directly and must call `label()`. The parent guards the field while the method exposes the behavior.

The parent's only constructor is `MessCard(String name)`—there is no empty constructor, because writing a parameterized constructor removed the default one. Since constructors are not inherited, `new StaffCard("Meera")` will not compile just because the parent accepts a name; the child must define its own constructor.

The first line of the child constructor must be `super(name)`, which runs the parent constructor before the child sets `desk`. Just like `this(...)`, placing any statement before `super(...)` will not compile. If you omit `super(...)`, the compiler automatically inserts `super()` with no arguments, which fails here because `MessCard` has no empty constructor.

Because both `this(...)` and `super(...)` must be on the first line, a constructor can use one or the other, never both. Here we use `super(name)` so the parent initializes `name` first.

### Is-a, not has-a

A staff card *is a* mess card, which is why `extends` fits naturally. By contrast, a `desk` name is something the card *has*, so it belongs in a field (`String desk;`), not as a subclass of `String`. Using `extends` just to borrow a single method when the child is not truly a kind of the parent ties two unrelated types together, so every future change to `MessCard` would ripple into classes that only wanted a helper.

| | extends | a field |
| --- | --- | --- |
| What it is | The child is the parent type and receives its methods | The object contains another value |
| Syntax | `class StaffCard extends MessCard` | `String desk;` inside the class |
| When to use | A staff card must work wherever a mess card works | A desk, a count, or a note the card merely holds |
| Performance or memory | One object, with the parent's fields inside it | One field, no parent constructor to call |
| Common pitfall | Extending to copy one method when the child is not that thing | Forgetting `super(name)` when the parent has no empty constructor |

Which one should you pick? If you can honestly say "a staff card is a mess card," use `extends` and call `super` with the parent's arguments. If you would say "a card has a desk," use a field instead.

Keep in mind that two child objects do not share the parent's instance fields. Even though `name` is inherited, it is still an instance field (not `static`), so Meera's card and Aman's card each run `super` with their own name and `label()` returns each object's own value.

Replacing `label()` with a child-specific version is called overriding, which you will learn in the next chapter (Polymorphism). Here, `StaffCard` simply adds `full()`, which calls the parent's `label()`.

## Example

A staff card has a desk. It still answers `label`. Guess the three lines.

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

`super(name)` runs the `MessCard` constructor. That constructor stores Meera in the private field. After that, `desk` is set on the child. `label()` reads the private field from inside `MessCard`. That is why the child can show the name without touching the field. `full()` calls that method and adds the desk. `card.name` in `main` does not compile. It does not compile inside `StaffCard` either. The fix is `label()`. The program already uses it.

There are two staff cards. Guess the name and the other desk.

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

Each `new` runs `super` with its own name. Then it stores its own desk. A's label is Meera. B's desk is south. Writing one card does not write the other. Inheritance reused `label`. It did not merge the two objects.

A junior card adds no new field. It still must call `super`.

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

`Junior` has no fields of its own. The constructor exists because the parent has no empty constructor. The compiler cannot insert one. `super(name)` is the whole body. `new Junior()` does not compile. The fix is the name you can see. `label()` is inherited. The child did not copy that method.

Try it yourself. `StaffCard` has only `StaffCard(String name, String desk)`. What happens on `new StaffCard("Meera")`? What is the smallest constructor change that takes one name and stores desk `"gate"`?

:::answer
new StaffCard("Meera") does not compile. The parent constructor is not inherited. The child did not write a one-argument constructor. The smallest change is a second constructor: StaffCard(String name) { super(name); desk = "gate"; }. You can also pass both arguments at the call. super(name) stays the first line.
:::

## Common mistakes

- Expecting `new StaffCard("Meera")` to work because `MessCard` has a one-argument constructor. Constructors are not inherited.
- Forgetting `super(name)`. The compiler inserts `super()`. That constructor does not exist on this parent.
- Printing before `super(...)`. That call must be the first line.
- Reading the parent's `private` name from the child. Call `label()`.
- Extending a class only to reuse one method when the child is not that type. Use a field, or call a method.
- Thinking two children share one `name` because they share the method. The method is shared. The field belongs to each object, unless it is `static`.

## Summary

- **is-a.** `extends` makes the child the parent type and gives it the parent's methods.
- **Not the constructors.** The child writes its own and calls `super(...)` on the first line.
- **private stays hidden.** The child uses a method. It does not read the parent's field.
- **A field is has-a.** A desk is a field. A staff card is a mess card, so that one is `extends`.
- **Per object.** Two children each run `super` with their own name. Inheritance is not a shared slot.

Next, a parent variable will point at a child object. The child's method will run. That is polymorphism. This chapter did not replace `label`.

## Practice

1. `MessCard` has only `MessCard(String name)`. `Junior` calls `super(name)`. What does `new Junior("Rahul")` print from `label()`? Why does `new Junior()` fail?

:::answer
label() prints Rahul. super(name) stores Rahul in the private field. The inherited method reads it. new Junior() does not compile. The compiler would insert super() with no arguments. MessCard has no empty constructor. The fix is to pass the name.
:::

2. Should a `StaffCard` extend `MessCard`, or should a mess card hold only a `String desk`? The staff card must answer `label()` like every other mess card. It also has a desk.

:::answer
Extend MessCard. Keep desk as a field on the child. The staff card is a mess card, so extends is the is-a. The desk is something the card has, so it is not a parent type. super(name) sets the name. desk is assigned after that. Extending String is the wrong choice. Copying label into a class that is not a mess card is also wrong.
:::

## Interview Q&A

:::qa
What does extends give the child, and what does it not give?
---
The child receives the parent's methods. StaffCard can call label without copying it. The child does not receive the parent's constructors. new StaffCard("Meera") fails unless the child writes a constructor that can accept that call. The first line of the child constructor is super(name). That call runs the parent constructor. Fields that are private stay invisible. The child uses the method.
:::

:::qa
Why must super be the first line?
---
The parent constructor has to finish before the child sets its own fields. A statement above super(name) does not compile. This is the same rule as this() in the previous chapter. A constructor uses super(...) or this(...), not both. If you omit the call, the compiler inserts super() with no arguments. That compiles only when the parent still has an empty constructor. MessCard does not.
:::

:::qa
When is a field the better tool?
---
When the relationship is has-a. A desk name belongs in String desk. Extending MessCard is for is-a. A staff card must be usable as a mess card and must answer label. Extending a class only to take one method joins the child to every future change in the parent. If you would not say the child is the parent, do not write extends.
:::

:::qa
Do two subclasses share the parent's fields?
---
No. name is an instance field, and it is private on MessCard. Each new StaffCard runs super with its own string. Meera and Aman have two names. They share the method code of label. They share a value only when that field is static. That was the warning in the previous chapter. Inheritance is not a way to make one slot for every card.
:::

:::qa
Why can the child not read name if it extends the class?
---
private is the class boundary from the encapsulation chapter. StaffCard is a different class. name is invisible there, even though a StaffCard object contains that field. label runs inside MessCard. The field is visible there, and the method returns the text. card.name in main does not compile either. The method is the way out. Overriding that method is the next chapter. This chapter does not replace it.
:::

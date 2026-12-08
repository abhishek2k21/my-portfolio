---
title: Classes and Objects
slug: classes-and-objects
section: java-core
description: A class is the blueprint. An object is one real card made from it, with its own fields.
tags: [class, object, fields]
template: concept
---

## Why it matters

Two students on one pair of variables cannot both keep a name. The second assignment replaces the first, and the attendance list forgets whoever came first. A blueprint lets you make two cards. Each card holds its own name and marks. Interviewers want the difference between the class and the object, and why two objects do not share fields. Where you'll see this in a real job: one order type, and a separate object for every order id on the desk.

## Definition

A class is the blueprint. An object is one real thing made from that blueprint with `new`. The class describes the fields and the methods. The object holds the values.

Think of a blank library card form. The form is the class. Meera's filled card and Rahul's filled card are two objects. Writing on Meera's card does not change Rahul's.

Tiny example: `Student meera = new Student();` then `meera.name = "Meera";` fills one card. A second `new Student()` is a different card.

## How it works

### What new does

`new Student()` asks for an object and runs the empty constructor the compiler writes when you do not write one. You will learn how to write a constructor in the next chapter. This chapter keeps that empty one, so `new Student()` is legal and the fields start at their defaults. A number field starts at `0`. A `boolean` starts at `false`. A reference such as `String` starts at `null`, the same default an array slot uses.

The variable `meera` holds a reference, not the whole card. `Student rahul = meera;` would make both names point at one object. This chapter's programs use two `new` calls so the cards are separate. Assigning `meera.marks = 90` writes one object's field. `rahul.marks` stays `71`.

### Fields and locals

A field is declared on the class and lives as long as the object lives. A local variable is declared inside a method and lives for that call. `String incoming` in `rename` is a local. `name` on `Student` is a field. The parameter `incoming` is also a local slot that starts as a copy of the argument, which is the rule from the methods chapter. The method body copies it into the field: `name = incoming`. The parameter name is deliberately not `name`, so this chapter does not need `this`. You will learn `this` two chapters from here.

An instance method, `line` or `rename`, runs on one object. The call `meera.line()` reads Meera's fields. `rahul.line()` reads Rahul's. There is no copy of the method's code per object. The code is on the class. The fields it sees are the object's. `main` is still `static` and has no card of its own, so it makes an object and then calls the method on that object. Calling `line()` from `main` with no object does not compile. The fix is the `new` you see in the programs.

| | Field | Local variable |
| --- | --- | --- |
| What it is | A slot on each object | A slot inside one method call |
| Syntax | `String name;` on the class | `String incoming` on the method |
| When to use | Data the card must still hold after the call | A scratch value for this call only |
| Performance or memory | Kept with the object | Dropped when the call returns |
| Common pitfall | Expecting two objects to share one name | Expecting `incoming` to still exist in `main` |

Which one should you pick? A name that the card must remember is a field. A temporary word used only while `rename` runs is a local. Two students need two objects, not two writes into one pair of locals in `main`.

### What this chapter leaves alone

Fields here are visible to `main`, which is how the first programs set them. Hiding them behind methods is the encapsulation chapter. You will learn `private` there. This chapter does not mark a field `private`, and it does not write a constructor. The method `rename` is the early shape of a setter: the object changes its own field when you call it.

Printing a `null` name does not throw by itself. `System.out.println(card.name)` prints the word `null`. Concatenation does the same, so `name + " " + marks` on a blank card is the text `null 0`. A method call on that `null`, such as `card.name.length()`, would throw. That call is not in the programs.

## Example

Two cards. Meera's marks change after Rahul exists. Guess both lines.

```java SeatCard.java run
public class SeatCard {
    public static void main(String[] args) {
        // two objects keep their own fields
        Student meera = new Student();
        meera.name = "Meera";
        meera.marks = 86;
        Student rahul = new Student();
        rahul.name = "Rahul";
        rahul.marks = 71;
        meera.marks = 90;
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Meera 90
Rahul 71
```

`meera` and `rahul` are two objects because there are two `new` calls. `line` reads the fields of the object before the dot. Changing `meera.marks` to `90` does not touch `rahul`. If both variables had been assigned from one `new`, both lines would say Meera. The fix for a shared card is another `new`.

A card nobody has filled in. Guess the three lines, including the word the blank name becomes.

```java BlankCard.java run
public class BlankCard {
    public static void main(String[] args) {
        // a new object starts from the field defaults
        Student card = new Student();
        System.out.println(card.marks);
        System.out.println(card.name);
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
0
null
null 0
```

`marks` is an `int`, so the default is `0`, not an error. `name` is a reference, so the default is `null`. The third line is concatenation: Java turns a `null` reference into the letters n-u-l-l and joins a space and `0`. The card exists. The name field is empty. Calling `length` on that `null` is the crash this program avoids.

The object changes its own field through a method. The parameter is not named `name`.

```java RenameCard.java run
public class RenameCard {
    public static void main(String[] args) {
        // the method runs on the object, so it can write the field
        Student card = new Student();
        card.rename("Aman");
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    void rename(String incoming) {
        name = incoming;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Aman 0
```

`rename` runs on `card`, so `name = incoming` writes that object's field. `incoming` is the copy of `"Aman"` and disappears when the call returns. `marks` was never set, so it stays `0`. The fix for a blank marks slot is an assignment, `card.marks = 86`, or a method that sets it. The next chapter will set both at `new`.

Try it yourself. You do `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` and print `a.name`. What is the line?

:::answer
The line is Rahul. `b = a` copies the reference, so both variables point at one object. `b.name = "Rahul"` writes that one field, and `a.name` reads it. A second `new Student()` is what would have kept Meera. Two variables are not two objects.
:::

## Common mistakes

- Using one pair of variables in `main` for every student, so the second name replaces the first.
- Writing `Student b = a` and believing you made a second card.
- Expecting a new object's `String` field to be `""`. It is `null` until you assign it.
- Calling an instance method from `main` with no object in front of the dot.
- Naming the parameter `name` and assigning `name = name`, which does not set the field. This chapter uses `incoming` on purpose.
- Treating the class as if it stored Meera's marks. The object stores them. The class describes the slots.

## Summary

- **Blueprint and card.** The class describes fields and methods. `new` makes one object that holds the values.
- **Two objects.** Two `new` calls mean two sets of fields. Writing one does not write the other.
- **Defaults.** A number field starts at `0`. A reference field starts at `null`.
- **Field versus local.** A field lives with the object. A parameter lives for the call, and you copy it into the field if the card should keep it.
- **Call on the object.** `meera.line()` reads Meera's fields. `main` has no fields of its own.

Next you will fill the card at the moment of `new`, instead of assigning fields afterward. That is a constructor.

## Practice

1. `Student a = new Student(); a.marks = 70; Student b = new Student();` What does `b.marks` print, and what would it print if the second line had been `Student b = a`?

:::answer
With a second new, b.marks prints 0, the default, because b is a different object and nobody assigned its marks. If the line is Student b = a, both names point at one object, so b.marks prints 70. The assignment copies the reference. It does not copy the fields into a new card.
:::

2. A blank `Student` has `name == null`. What does `card.line()` print when `line` returns `name + " " + marks`, and what call would throw?

:::answer
It prints null 0. Concatenation turns the null reference into the word null and joins the default marks, which is 0. The card itself is not null. card.name.length() would throw, because the method call is on the null reference. The programs print the field and do not call a method on it.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint: the field names, their types, and the methods. An object is one real card made with new, and it holds the values. The class does not store Meera's marks. Meera's object does. A second new makes a second set of fields. Assigning one variable to another copies the reference and does not create that second set.
:::

:::qa
Why do two Student objects not share a name?
---
Each new allocates its own fields. meera.name and rahul.name are different slots that happen to have the same declaration on the class. Setting meera.marks to 90 leaves rahul.marks at 71. They would share a name only if both variables pointed at one object, which is what Student b = a does. The method code is shared. The field values are not.
:::

:::qa
What is in a field before you assign it?
---
A numeric field is 0, a boolean is false, and a reference is null. new Student() is enough to get those defaults because this chapter uses the empty constructor the compiler provides. null is not the empty string. Printing it shows the word null, and calling a method on it would throw. That call is not run here.
:::

:::qa
How is a field different from a parameter?
---
A field is declared on the class and stays with the object. A parameter is a local copy that exists during the call. rename copies incoming into the field so the card still has the name after the call returns. This chapter names the parameter incoming so the assignment is obviously the field. The keyword this, for the case where the names match, is a later chapter.
:::

:::qa
Why can main not call line without an object?
---
line is an instance method. It reads fields, and main is static, so it has no fields. The call needs an object in front of the dot: meera.line(). A call with no object does not compile. The fix is new, then the call. static on main is still the word from the methods chapter. The chapter that explains static fields is later, and this chapter does not add one.
:::

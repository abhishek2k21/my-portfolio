---
title: Packages and Access Modifiers
slug: packages-access
section: java-core
description: Packages, imports, built-in API packages, and access modifiers.
tags: [packages, import, access]
---

## Why it matters

A package is a folder name that keeps a class in its family. Abhishek, when a project has two classes named `Order`, the compiler and you both need to know which order belongs to payments and which belongs to the shop. `shop.orders.OrderId` and `shop.payments` are different places. Even if the short name is the same, the package keeps them apart.

This chapter has four parts. First, why a package exists and how the `package` line joins the folder. Then Java's built-in packages: `java.lang`, `java.util`, and `java.io`. Then how to name your own package and when to write `import`. At the end, access modifiers: `private`, default, `protected`, and `public`.

A backend project without packages becomes one long list. If the UPI charge class, the card fee class, and the order id class all sit in one default package, the decision between private and public gets blurry. The package boundary says which type is for outside code and which is an inside secret. The access modifier is the lock on that boundary.

The programs below are complete files. Do not remove the `package` line from `OrderId`. That line is the first rule of this lesson. The compile flag `-d` is explained only here, not inside any program's code.

## Definition

A package is a folder of related classes, named in lowercase, such as shop.orders. import lets you use a class without writing the package every time. public is visible everywhere. protected is visible in the package and in subclasses. The default, with no keyword, is the package only. private is the class only.

## Example

Brute force dumps every class in the default package and makes every field public. The better step names a package and imports the class at the top. The optimal access is the smallest one that still lets the caller work: private for a field, package-private for a helper in the same folder, public for the type other packages must see. A wider modifier is the brute shortcut.

#### 1.1 Why packages

The name also shows the work. `shop.orders` is order code. `shop.payments` is UPI and card code. A new person opens the repo and guesses from the folder. If a hundred classes sit in one folder, search itself becomes the job. A package is the first sorting, before any framework.

#### 1.2 package and folder

```java OrderId.java run
package shop.orders;

public class OrderId {
    public static void main(String[] args) {
        // package name is the folder, class name is the file
        String id = "ORD-17";
        System.out.println(id);
        System.out.println(id.startsWith("ORD"));
    }
}
```

**Expected output**

```output
ORD-17
true
```

Keep a package name in lowercase letters. A dot between words. `shop.orders` is right. `Shop.Orders` may run, but it gets confused with a class name while reading, because a class is PascalCase. A long company name looks like `com.shop.orders`. This course's short name `shop.orders` is enough..flipkart.orders` for the same idea..

#### 2.1 java.lang

`java.lang` is Java's foundation library. `String`, `System`, `Integer`, `Math`, `Object`, and a large share of exceptions live here. The compiler treats this package as imported in every file of yours. That is why `OrderId` does not write `import java.lang.String`. `System.out.println` comes from this package too.

`java.lang` also has subpackages, such as the reflection package. A star import `java.lang.*` does not open those subpackages. The automatic import also stops at the direct classes of `java.lang`. You write a subpackage when you take up its work. The programs here do not need it.

#### 3.2 import

`import` brings a short name. After `import java.util.ArrayList;` you can write `ArrayList` in the file. Without the import you write `java.util.ArrayList` everywhere. That works, and sometimes the full name is better when you need to show the difference between two `List` names. In everyday code, an import stays clean.

A static import is different: `import static java.lang.Math.max;`. Then `max` runs directly. Use it rarely at the start. A reader should see the method's home. `Math.max` is clearer. The programs in this chapter do not need a static import.

An import does not copy code at runtime. It is only a name for the compiler. An unused import does not make the program larger, but it lies that this file uses that type. If an import is unused, remove it.

#### 4.1 private

```java AccessDemo.java run
class Secret {
    private int code = 7;

    int open() {
        return code;
    }
}

public class AccessDemo {
    public static void main(String[] args) {
        // code is private; outsiders use open()
        Secret secret = new Secret();
        System.out.println(secret.open());
    }
}
```

**Expected output**

```output
7
```

`open` has no modifier. That is default access, the name of the next subsection. `AccessDemo` in the same package can call it. If `AccessDemo` were in another package, `open` without a modifier would disappear too. Private is stricter than that: the same package is still not enough.

Think of private as the lock of encapsulation, which was `pin` in the previous chapter. Here the same lock is on `code`. Changing the package does not open private. Private is smaller than a package.

#### 4.2 default protected public

`protected` opens one more path than default. The same package can see it, of course. A subclass in another package can also see the inherited member. `Gift` is a child of `Box` and `size` is protected. `read`, inside that child class, returns `size`.

```java GiftDemo.java run
class Box {
    protected int size = 4;
}

class Gift extends Box {
    int read() {
        return size;
    }
}

public class GiftDemo {
    public static void main(String[] args) {
        // the child reads the protected field
        Gift gift = new Gift();
        System.out.println(gift.read());
    }
}
```

**Expected output**

```output
4
```

> Remember this: the package name is the folder, and the class name is the file. private reaches the class, default reaches the package, protected reaches the package and the subclass, and public reaches every place where the class itself is visible.

## Dry run

OrderId prints ORD-17. The class built that text from a number, and the package is how another class found OrderId. AccessDemo prints 7. That 7 was readable with the modifier the file used. If the field were private and the reader were another class, the print would not compile. GiftDemo prints 4. Trace which class was allowed to read 4, and which modifier made that legal.

## Common mistakes

- A public field because import felt hard. Import does not require public fields.
- Expecting private to be visible to a subclass. A subclass uses protected or a method.
- Package names with capitals. They compile and then look like class names.
- Two classes in different packages calling each other with no import and no full name.

## Summary

- **1. Packages in Java.** Without a package, every class falls into one unnamed default package.
- **2. API built-in packages.** `java.lang` is Java's foundation library.
- **3. Organizing your packages.** Name your package after the work, not after a company slogan.
- **4. Access modifiers.** The member is visible only inside that class.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. After `package shop.orders;`, which folder should hold the class file, and what full name will you write on the `java` command?

:::answer
**Answer:** The class file belongs in the folder `shop/orders/`, and the full name on the `java` command is `java shop.orders.OrderId`. `package shop.orders;` names the class family. Each dot is a folder boundary. The dry run stays on that name. 1.

```java PackageFolderAnswer.java run
package shop.orders;

public class PackageFolderAnswer {
    public static void main(String[] args) {
        // the class file follows the package folders
        System.out.println("shop/orders");
        System.out.println("java shop.orders.OrderId");
        System.out.println(PackageFolderAnswer.class.getName());
    }
}
```

**Expected output**

```output
shop/orders
java shop.orders.OrderId
shop.orders.PackageFolderAnswer
```
:::

2. What does `javac -d . OrderId.java` do that a compile without `-d` does not?

:::answer
**Answer:** `javac -d . OrderId.java` writes the `.class` under the current directory, inside the package folders: `shop/orders/OrderId.class`. A compile with no `-d` drops `OrderId.class` straight into the current folder, while the package line still makes the JVM look inside `shop/orders/`. `-d` is the compiler's output root.

```java JavacOutputRootAnswer.java run
package shop.orders;

public class JavacOutputRootAnswer {
    public static void main(String[] args) {
        // -d . writes the class file under the package folders
        System.out.println("shop/orders/OrderId.class");
        System.out.println(JavacOutputRootAnswer.class.getPackageName());
    }
}
```

**Expected output**

```output
shop/orders/OrderId.class
shop.orders
```
:::

3. `OrderId` uses `String`, so why is there no `import`? Why would `ArrayList` need an import?

:::answer
**Answer:** `OrderId` uses `String` with no import because `String` lives in `java.lang`, and the compiler treats `java.lang` as present in every file. `ArrayList` lives in `java.util`. That package is not automatic, so the file needs `import java.util.ArrayList;`, or the full name `java.util.ArrayList` at every use.

```java LangImportAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class LangImportAnswer {
    public static void main(String[] args) {
        // String is in java.lang; ArrayList needs its own import
        String id = "ORD-17";
        List<String> ids = new ArrayList<>();
        ids.add(id);
        System.out.println(id);
        System.out.println(id.startsWith("ORD"));
        System.out.println(ids.size());
    }
}
```

**Expected output**

```output
ORD-17
true
1
```
:::

## Interview Q&A

:::qa
What is the relationship between a package and a folder?
---
`package shop.orders;` gives the class its full family name: `shop.orders.OrderId`. The folder should also be `shop/orders/`. The class name is the file name. The file of the public class `OrderId` is `OrderId.java`. The comment in the program says the same thing. `javac -d . OrderId.java` writes the class file into that folder tree.
:::

:::qa
Why do we not write an import for java.lang, and why do we write one for java.util?
---
`java.lang` is automatic. `String`, `System`, `Integer`, and `Object` are available without an import. That is why `OrderId` uses `String` directly. Writing `import java.lang.String` is useless. `string` with a small s will not work, because the name is case-sensitive. `java.util` and `java.io` are not automatic. If you need `ArrayList`, write `import java.util.ArrayList;`, or write the full name everywhere.
:::

:::qa
What is the small map of private, default, protected, and public?
---
`private` is only inside that class. That is why `Secret.code` is hidden from `main`, and `open` can return 7 from inside. Default, meaning no modifier, reaches the same package. A subclass in another package does not get default either. `protected` is available to the same package, and to a subclass in another package as an inherited member.
:::

:::qa
What is the limit of keeping a class in the default package?
---
A class with no `package` line lives in the unnamed default package. `AccessDemo` and `GiftDemo` are there for learning. A class in a named package cannot import a class from that default package. Outside a small demo file, this limit stops the work.
:::

:::qa
Why is an import not needed for a class in the same package?
---
The compiler sees types in the same package by itself, the way it sees `java.lang`. Two files in `shop.orders` can write each other's name directly, when the member's access allows it. A type from another package needs an import or a full name. An import is not a copy of the code.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Packages](https://docs.oracle.com/javase/tutorial/java/package/packages.html)
2. [Creating a package](https://docs.oracle.com/javase/tutorial/java/package/createpkgs.html)
3. [Using package members](https://docs.oracle.com/javase/tutorial/java/package/usepkgs.html)
4. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
5. [The package tutorial](https://docs.oracle.com/javase/tutorial/java/package/index.html)
6. [java.base](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/module-summary.html)

---
title: Packages and Access Modifiers
slug: packages-access
section: java-core
description: Packages, imports, built-in API packages, and access modifiers.
tags: [packages, import, access]
---

## Introduction

A package is a folder name that keeps a class in its family. Abhishek, when a project has two classes named `Order`, the compiler and you both need to know which order belongs to payments and which belongs to the shop. `shop.orders.OrderId` and `shop.payments` are different places. Even if the short name is the same, the package keeps them apart.

This chapter has four parts. First, why a package exists and how the `package` line joins the folder. Then Java's built-in packages: `java.lang`, `java.util`, and `java.io`. Then how to name your own package and when to write `import`. At the end, access modifiers: `private`, default, `protected`, and `public`.

A backend project without packages becomes one long list. If the UPI charge class, the card fee class, and the order id class all sit in one default package, the decision between private and public gets blurry. The package boundary says which type is for outside code and which is an inside secret. The access modifier is the lock on that boundary.

The programs below are complete files. Do not remove the `package` line from `OrderId`. That line is the first rule of this lesson. The compile flag `-d` is explained only here, not inside any program's code.

## 1. Packages in Java

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: orders ko com.flipkart.orders jaisa package folder deta hai.
en: IRCTC gives orders a package folder such as com.flipkart.orders. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Package is a folder
subtitle: Like IRCTC keeping orders in a com.flipkart.orders folder
nodes: com.flipkart | orders | OrderId
captions: company root | package | class file
pill: ok | named
step: 2. The package name is the folder | com.flipkart.orders means an orders folder | focus: 1
step: 2. The class file sits in that folder | OrderId.java lives on that path | focus: 1
step: 1. com.flipkart | In "Package is a folder", com.flipkart is the first stop, before orders. The note "company root" is what you check on this stop: com.flipkart means company root at this moment. | focus: 0
step: 3. OrderId | In "Package is a folder", OrderId is the last stop, after orders. The note "class file" is what you check on this stop: OrderId means class file at this moment. | focus: 2
:::

### 1.1 Why packages

:::steps
title: Why packages
subtitle: Like a worked trace of Why packages
nodes: AccessDemo | List | java.util.List | shop.orders
captions: start | check | result | edge
pill: ok | trace
step: 1. AccessDemo | Without a package, every class falls into one unnamed default package. | focus: 0
step: 2. List | A small file, such as AccessDemo, can stay there for learning. | focus: 1
step: 3. java.util.List | In real shop code this breaks quickly. | focus: 2
step: 4. shop.orders | Two libraries can both bring a class named List. | focus: 3
:::

Without a package, every class falls into one unnamed default package. A small file, such as `AccessDemo`, can stay there for learning. In real shop code this breaks quickly. Two libraries can both bring a class named `List`. The package makes their full names different. `java.util.List` and some other family's `List` can live together.

A package is also an access boundary. A member with no modifier is visible only inside its own package. A class in another package cannot see it. That lets you keep inner helpers without making them public. Outside, only the class that other teams need is visible, such as the public class that builds an order id.

The name also shows the work. `shop.orders` is order code. `shop.payments` is UPI and card code. A new person opens the repo and guesses from the folder. If a hundred classes sit in one folder, search itself becomes the job. A package is the first sorting, before any framework.

Remember one limit of the default package. A class in a named package cannot import a class from the default package. So do not always leave `Secret` without a package when it must be called from `shop.orders`. A small learning file is fine in the default package. If another file will use a class tomorrow, give it a package name today.

### 1.2 package and folder

`package` is the first statement of the file. Comments can sit above it. `package shop.orders;` means: this file's class belongs to the `shop.orders` family. The folder must be the same path: `orders` inside `shop`, and the file inside that. The class name matches the file name. The public class `OrderId` lives in the file `OrderId.java`.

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

`id` is a local variable. An access modifier does not apply to it. `"ORD-17"` is printed, then `startsWith("ORD")` returns true, because the text starts with that prefix. `startsWith` is case-sensitive. `"ord"` would return false. `String` is available here without an import, because it lives in `java.lang`. That is the topic of the next section.

The class file must sit in the package folder, or the `java` command will not find it. `javac -d . OrderId.java` tells the compiler: write the `.class` under this directory, in the package folder. The dot means the current directory. After the command, `shop/orders/OrderId.class` is created. The command to run it is `java shop.orders.OrderId`. Just `java OrderId` will not work then, because the full name includes the package.

If you omit `-d`, the compiler writes `OrderId.class` in the current folder. The package line still says `shop.orders`. The JVM looks for `shop/orders/OrderId.class` and does not find it. The error will look like a missing class, even if the `.class` file is sitting in front of you. It is sitting in the wrong place. `-d` creates that place. Keeping the source file in `shop/orders/` as well is a good habit, so a person and the compiler share one map.

Keep a package name in lowercase letters. A dot between words. `shop.orders` is right. `Shop.Orders` may run, but it gets confused with a class name while reading, because a class is PascalCase. A long company name looks like `com.shop.orders`. This course's short name `shop.orders` is enough. Flipkart uses a name such as `com.flipkart.orders` for the same idea. That name is an analogy, not a claim about Flipkart's private tree.

## 2. API built-in packages

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: string ko java.lang se leta hai aur list ko java.util se.
en: Uber takes String from java.lang and a list from java.util. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Built-in packages
subtitle: Like Uber taking String from java.lang with no import
nodes: java.lang | java.util | java.io
captions: automatic | needs import | streams
pill: ok | found
step: 1. String is already visible | java.lang is assumed in every file | focus: 0
step: 2. ArrayList needs an import | java.util does not arrive on its own | focus: 1
step: 3. java.io | In "Built-in packages", java.io is the last stop, after java.util. The note "streams" is what you check on this stop: java.io means streams at this moment. | focus: 2
:::

### 2.1 java.lang

:::steps
title: java.lang
subtitle: Like a worked trace of java.lang
nodes: java.lang | String | System | Integer
captions: start | check | result | edge
pill: ok | trace
step: 1. java.lang | is Java's foundation library. | focus: 0
step: 2. String | String, System, Integer, Math, Object, and a large share of exceptions live here. | focus: 1
step: 3. System | The compiler treats this package as imported in every file of yours. | focus: 2
step: 4. Integer | That is why OrderId does not write import java.lang.String. | focus: 3
:::

`java.lang` is Java's foundation library. `String`, `System`, `Integer`, `Math`, `Object`, and a large share of exceptions live here. The compiler treats this package as imported in every file of yours. That is why `OrderId` does not write `import java.lang.String`. `System.out.println` comes from this package too.

Importing `java.lang` explicitly is not wrong, only useless. A reader will think `String` is some special local type. Leave it out. When an error says `String` was not found, the problem is not the import. The problem is the JDK, or the file extension, or you wrote `string` with a small s. Java is case-sensitive. The `S` in `java.lang.String` is capital.

This package has classes you use every day without thinking. `Object` is the parent of every class. `Exception` and `RuntimeException` will arrive in later chapters. `Integer` is a wrapper. Their home is `java.lang`, so an `import` line will not appear for them. When the home is some other package, the line will appear.

`java.lang` also has subpackages, such as the reflection package. A star import `java.lang.*` does not open those subpackages. The automatic import also stops at the direct classes of `java.lang`. You write a subpackage when you take up its work. The programs here do not need it.

### 2.2 java.util and java.io

`java.util` is the package of useful collections and helpers. `List`, `ArrayList`, `Set`, `Map`, `Objects`, and the older date types come from here. This is not automatic. You must write `import java.util.ArrayList;` at the top of the file, or the compiler does not recognise `ArrayList`. The collections chapter will show that import.

`java.io` is the older package of streams and files. `InputStream`, `Reader`, and `IOException` live here. In a backend service a file or network byte stream often reaches these types, even if a library sits above them. Newer code often uses `java.nio.file`, which has `Path` and `Files`. Know both. `java.io` is the name for byte and character streams. `java.nio.file` is the direct name for the file system. This chapter's program does not run them, because the topic here is finding the package.

Do not quietly assume `java.util` and `java.io` the way you assume `java.lang`. If you forget, the error "cannot find symbol" appears. The symbol is the name that is not in front of the compiler. An import brings that name forward from its package. The package folder lives inside the JDK on disk. You do not have to write that source every time.

Another built-in family is `java.time`, for dates. Keep it separate from `java.util.Date`. New backend code stays on `java.time`. Old code may be stuck on the date in `java.util`. Looking at the package name tells you which generation it is. That is why you learn to read the full name, not only the short class name.

## 3. Organizing your packages

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: orders aur payments ko alag package naam deta hai.
en: Google Maps gives orders and payments two different package names. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Separate packages
subtitle: Like Google Maps giving orders and payments separate packages
nodes: shop.orders | import | shop.payments
captions: order types | short name | payment types
pill: ok | linked
step: 1. Name the package after the work | Order id and fee live in different folders | focus: 0
step: 2. Import the other package | The same package is visible without an import | focus: 1
step: 3. shop.payments | In "Separate packages", shop.payments is the last stop, after import. The note "payment types" is what you check on this stop: shop.payments means payment types at this moment. | focus: 2
:::

### 3.1 A name like shop.orders

:::steps
title: A name like shop.orders
subtitle: Like a worked trace of A name like shop.orders
nodes: shop.orders | shop.payments | Payment | Upi
captions: start | check | result | edge
pill: ok | trace
step: 1. shop.orders | Name your package after the work, not after a company slogan. | focus: 0
step: 2. shop.payments | is order code: id, status, list of items. | focus: 1
step: 3. Payment | is UPI and card code: charge, fee, receipt. | focus: 2
step: 4. Upi | should not need the private fee formula from payments. | focus: 3
:::

Name your package after the work, not after a company slogan. `shop.orders` is order code: id, status, list of items. `shop.payments` is UPI and card code: charge, fee, receipt. `shop.orders` should not need the private fee formula from payments. It needs a public type such as `Payment`. The inner `Upi` class can stay in that payments package.

Keep the name stable. Changing a package changes every import and makes the git diff noisy. First build a small tree by the work. `shop` is the root. Under it, `orders` and `payments`. Build a deeper tree only when one folder has so many classes that scrolling gets tiring. Do not write `shop.orders.internal.helper.util` on the first day. That name is for hiding, not for understanding.

A class name must be unique inside the package. `shop.orders.OrderId` is one. If you need a second `OrderId`, give it a second package. The file's folder should match the package. `src/shop/orders/OrderId.java` is a common layout. `src` is the root of the source. `javac -d out` writes class files from that root into `out/shop/orders/`. You put `out` on the classpath when you run. In a small example, `-d .` makes the current folder itself the output root.

If the package line and the folder disagree, the compiler will error when the source layout is strict, and the runtime will error when the class file is in the wrong place. Keep the two together. A comment does not change the package. Only the `package` line changes it, and the folder changes with it.

### 3.2 import

`import` brings a short name. After `import java.util.ArrayList;` you can write `ArrayList` in the file. Without the import you write `java.util.ArrayList` everywhere. That works, and sometimes the full name is better when you need to show the difference between two `List` names. In everyday code, an import stays clean.

`import java.util.*;` brings every type in that package, not the subpackages. `java.util.concurrent` is a different package. Its class needs a separate import. A star import can cause a name clash when two packages have the same class name. At the start, import one class at a time, so the top of the file shows what this file depends on.

Classes in the same package do not need an import. Two files in `shop.orders` can see each other by the short name, when access allows it. This is automatic too, like `java.lang`, but only up to that package. `shop.payments.Upi` is visible from `shop.orders` when `Upi` is public and you write the import.

A static import is different: `import static java.lang.Math.max;`. Then `max` runs directly. Use it rarely at the start. A reader should see the method's home. `Math.max` is clearer. The programs in this chapter do not need a static import.

An import does not copy code at runtime. It is only a name for the compiler. An unused import does not make the program larger, but it lies that this file uses that type. If an import is unused, remove it.

## 4. Access modifiers

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: order id ko public rakhta hai aur fee field ko private.
en: Zomato keeps an order id public and a fee field private. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Four doors
subtitle: Like Zomato stopping a private fee outside its package
nodes: private | default | protected | public
captions: class | package | subclass | everywhere
pill: ok | guarded
step: 1. private stays in the class | secret.code is not visible outside | focus: 0
step: 4. public is the outside contract | OrderId can be used from another package | focus: 3
step: 2. default | In "Four doors", default sits between private and protected. The note "package" is what you check on this stop: default means package at this moment. | focus: 1
step: 3. protected | In "Four doors", protected sits between default and public. The note "subclass" is what you check on this stop: protected means subclass at this moment. | focus: 2
:::

### 4.1 private

:::steps
title: private
subtitle: Like a worked trace of private
nodes: private | Secret.code | main | open
captions: start | check | result | edge
pill: ok | trace
step: 1. private | The member is visible only inside that class. | focus: 0
step: 2. Secret.code | Even if another class is in the same package, a field is not visible. | focus: 1
step: 3. main | is hidden from for this reason. | focus: 2
step: 4. open | is inside the same class, so can read the code and return it. | focus: 3
:::

`private` is the smallest door. The member is visible only inside that class. Even if another class is in the same package, a `private` field is not visible. `Secret.code` is hidden from `main` for this reason. `open` is inside the same class, so `open` can read the code and return it.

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

`new Secret()` is allowed because `Secret` and `AccessDemo` are in the same file, which means the same default package, and `Secret` itself is not public but it is visible inside the package. `secret.open()` returns 7. If you write `secret.code`, the compiler will stop you. The comment says the same thing: the code is private, and outsiders use `open()`.

`open` has no modifier. That is default access, the name of the next subsection. `AccessDemo` in the same package can call it. If `AccessDemo` were in another package, `open` without a modifier would disappear too. Private is stricter than that: the same package is still not enough.

A local variable does not take an access modifier the way `code` the field does. Modifiers apply to fields, methods, and constructors. A class itself cannot be `private` at the top level. `Secret` has no modifier, so it is a package-private class. The public class of the file is `AccessDemo`, so the file name is `AccessDemo.java`. One file has one public class. That rule is the same inside a package.

Think of private as the lock of encapsulation, which was `pin` in the previous chapter. Here the same lock is on `code`. Changing the package does not open private. Private is smaller than a package.

### 4.2 default protected public

:::steps
title: default protected public
subtitle: Like a worked trace of default protected public
nodes: shop.orders | protected | Gift | Box
captions: start | check | result | edge
pill: ok | trace
step: 1. shop.orders | If you write no modifier, the access is default. | focus: 0
step: 2. protected | It is also called package-private. | focus: 1
step: 3. Gift | A class in the same package can see it. | focus: 2
step: 4. Box | A class in another package cannot see it, even if that class is a subclass. | focus: 3
:::

If you write no modifier, the access is default. It is also called package-private. A class in the same package can see it. A class in another package cannot see it, even if that class is a subclass. A helper method that is needed only inside `shop.orders` can be left without a keyword. The outside team will not be able to call it.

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

`Gift` does not declare its own `size` field. It comes from `Box`. `read` returns it as 4. `main` prints `gift.read()`. This file is in one default package, so the subclass path is easy to see. The extra strength of protected shows up when `Gift` is in another package and `Box` is in this package. Then a default `size` is not available to the subclass. Protected is available. An unrelated class in the other package still cannot read `size`, even after it is protected.

`public` is the most open. Another package, a subclass, and any outside code can see it, when the class itself reaches them too. `OrderId` is public because the `java` command launches it. The public class name matches the file. Keep a method public only when it is a contract for another package, such as `charge`. Do not make an inner helper public only because the compile stopped. First ask whether the other package truly needs it.

| Modifier | Same class | Same package | Subclass, other package | Everywhere |
| --- | --- | --- | --- | --- |
| private | yes | no | no | no |
| default | yes | yes | no | no |
| protected | yes | yes | yes | no |
| public | yes | yes | yes | yes |

The yes for a protected subclass is about inherited access. `Gift` reads its own `size`. Touching some other object's protected field in another package, at will, is a different and stricter rule. For this chapter's program this is enough: the child class can take the size out through `read`, and the design stays clean if outside code does not touch the field directly.

When you choose, think in this order. A field is almost always private. A helper inside the package is default. Protected is for a child class that will extend from another package, and even that should be rare. What another team or another package will call is public. The public method of UPI and Card can be `charge`. If their fee constant must not change from the outside, the field stays private.

> Remember this: the package name is the folder, and the class name is the file. private reaches the class, default reaches the package, protected reaches the package and the subclass, and public reaches every place where the class itself is visible.

## Summary

- **1. Packages in Java.** Without a package, every class falls into one unnamed default package.
- **2. API built-in packages.** `java.lang` is Java's foundation library.
- **3. Organizing your packages.** Name your package after the work, not after a company slogan.
- **4. Access modifiers.** The member is visible only inside that class.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. After `package shop.orders;`, which folder should hold the class file, and what full name will you write on the `java` command?

:::answer
**Answer:** The class file belongs in the folder `shop/orders/`, and the full name on the `java` command is `java shop.orders.OrderId`.

`package shop.orders;` names the class family. Each dot is a folder boundary. The dry run stays on that name.

1. The first piece, `shop`, is the outer folder.
2. The second piece, `orders`, is the folder inside `shop`.
3. The public class is `OrderId`, so the source file is `OrderId.java` and the class file is `shop/orders/OrderId.class`.
4. The launcher wants the full name `shop.orders.OrderId`: package, a dot, then the class. `java OrderId` leaves this family out.
5. The program below lives in `shop.orders` too. `getName()` returns the same full name the launcher uses.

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

**Edges:** Remove the package line and the class falls into the unnamed default package. No `shop/orders` folder is created, and the command is only `java ClassName`. One class still follows the package line when that line is present. A single piece such as `shop`, with no second piece, does not build the `shop.orders` path.
:::

2. What does `javac -d . OrderId.java` do that a compile without `-d` does not?

:::answer
**Answer:** `javac -d . OrderId.java` writes the `.class` under the current directory, inside the package folders: `shop/orders/OrderId.class`. A compile with no `-d` drops `OrderId.class` straight into the current folder, while the package line still makes the JVM look inside `shop/orders/`.

`-d` is the compiler's output root. The dot means the folder where the command runs. The dry run uses `OrderId`.

1. The first statement of the source is `package shop.orders;`.
2. `-d .` sets the root to the current directory.
3. The compiler creates `shop` under that root, `orders` inside it, and `OrderId.class` inside that.
4. The run command `java shop.orders.OrderId` looks up that same path. The `.class` extension stays off the command.
5. With no `-d`, the class file sits directly in the root. The JVM still looks for `shop/orders/OrderId.class` and misses the file that is sitting in front of you.

The program prints the package name and the path that `-d .` creates.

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

**Edges:** With `-d out`, the file becomes `out/shop/orders/OrderId.class`, and `out` has to sit on the classpath. On a lone class in the default package, `-d .` creates no extra folder. When the package line and the folder disagree, the class file lands in the wrong place and the launch misses it.
:::

3. `OrderId` uses `String`, so why is there no `import`? Why would `ArrayList` need an import?

:::answer
**Answer:** `OrderId` uses `String` with no import because `String` lives in `java.lang`, and the compiler treats `java.lang` as present in every file. `ArrayList` lives in `java.util`. That package is not automatic, so the file needs `import java.util.ArrayList;`, or the full name `java.util.ArrayList` at every use.

Dry run on the `OrderId` text:

1. `String id = "ORD-17"` builds the text. `String` is the class; `string` with a small s is a different name.
2. The first print is that text: `ORD-17`.
3. `startsWith("ORD")` matches the first three characters, `O`, `R`, and `D`. All three match, so the result is `true`.
4. The same text matched against `"ord"` would be `false`, because this check is case-sensitive.
5. `ArrayList` with no import produces "cannot find symbol". The symbol is a name the compiler cannot see. The import brings that name in from `java.util`.

The program puts one id into a list. The size is `1` because there was one `add`.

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

**Edges:** On an empty string `""`, `startsWith("ORD")` is false. A one-character `"O"` is false too, because the other two characters are absent. A subpackage of `java.lang`, such as the reflection package, stays outside the automatic import. Writing `import java.lang.String` is useless noise on top of a file that already sees `String`.
:::

4. Why does `import java.util.*` not bring a class from `java.util.concurrent`?

:::answer
**Answer:** `import java.util.*` brings the types that sit directly in `java.util`. `java.util.concurrent` is a separate package. The star does not open it. `ConcurrentHashMap` needs its own import, or the full name at each use.

1. `*` means the classes and interfaces of that one package.
2. `concurrent` after the dot is a new package name, not a class inside `java.util`.
3. `List` and `ArrayList` arrive through the star. The first line of the program is `list`.
4. `ConcurrentHashMap` does not arrive through the star. This file writes the full name, does `put("pool", 1)`, and the second line is `1`.
5. When two packages share a short name, a star import can hide a clash. Giving one type its full name keeps the file clear.

The subpackage rule is the whole point: a folder inside a folder is not imported on its own.

```java StarImportLimitAnswer.java run
import java.util.*;

public class StarImportLimitAnswer {
    public static void main(String[] args) {
        // java.util.* does not open the concurrent subpackage
        List<String> row = new ArrayList<>();
        row.add("list");
        java.util.concurrent.ConcurrentHashMap<String, Integer> jobs =
                new java.util.concurrent.ConcurrentHashMap<>();
        jobs.put("pool", 1);
        System.out.println(row.get(0));
        System.out.println(jobs.get("pool"));
    }
}
```

**Expected output**

```output
list
1
```

**Edges:** `import java.util.ArrayList;` also leaves `concurrent` out. `get(0)` on an empty list throws; this program added one item first. `java.util.concurrent.atomic` is a package further in, and `java.util.*` leaves that closed too. When the file needs one class, import that class by name.
:::

5. Why can `AccessDemo` not read `secret.code`, and why can `secret.open()` return 7?

:::answer
**Answer:** `AccessDemo` cannot read `secret.code` because `code` is private. Private means the member is visible only inside its own class. A second class in the same package is still outside that door. `secret.open()` returns 7 because `open` is written inside `Secret` and reads `code` from there.

Dry run on the chapter's object. The field starts at 7.

1. `new Secret()` builds the object. `code` holds 7.
2. `AccessDemo.main` is a different class. Writing `secret.code` is rejected by the compiler.
3. The body of `open` is `return code;`. That call runs inside a method of `Secret`, so the private field is visible there.
4. The return value is 7. `main` prints that value.
5. `open` has no modifier. That is default access: a class in the same package may call it. Private is the smaller door.

The program pulls the same 7 out through `Vault.open`. The class name is different so this file compiles alone. The rule is the same.

```java PrivateFieldAnswer.java run
class Vault {
    private int code = 7;

    int open() {
        return code;
    }
}

public class PrivateFieldAnswer {
    public static void main(String[] args) {
        // the private field stays inside Vault; open reads it
        Vault secret = new Vault();
        System.out.println(secret.open());
    }
}
```

**Expected output**

```output
7
```

**Edges:** From another package, a default `open` disappears as well. Private stays closed even in the same package. A local variable cannot take `private`. Modifiers sit on fields, methods, and constructors. One object with `code` equal to 7 is still unreadable from the outside through a dot.
:::

6. What is the difference between default access and `protected` when the subclass is in another package?

:::answer
**Answer:** Default access stops at the package. A subclass in another package does not receive a default member. `protected` is visible in the same package, and a subclass in another package can still use the member it inherited.

Dry run on `Gift` and `Box`. `size` starts at 4.

1. `Box` has `protected int size = 4`.
2. `Gift extends Box`. `Gift` declares no `size` field of its own. The field comes from `Box`.
3. `read()` does `return size;`. The call runs inside the child class, so the inherited field returns 4.
4. `main` prints `gift.read()`. The first line is 4.
5. An unrelated class in the same package can read a protected field too. The second line is that same 4, read by `Neighbor`.
6. Move `Gift` into another package. `protected size` remains available through `read()`. If `size` were default, that subclass in the other package could not touch it.

The extra path of protected opens when the subclass crosses the package boundary.

```java ProtectedReadAnswer.java run
class Parcel {
    protected int size = 4;
}

class Wrap extends Parcel {
    int read() {
        return size;
    }
}

class Neighbor {
    int peek(Parcel parcel) {
        return parcel.size;
    }
}

public class ProtectedReadAnswer {
    public static void main(String[] args) {
        // a child reads the inherited field; a same-package neighbor can too
        Wrap wrap = new Wrap();
        System.out.println(wrap.read());
        System.out.println(new Neighbor().peek(wrap));
    }
}
```

**Expected output**

```output
4
4
```

**Edges:** An unrelated class in another package still cannot read `size` after it is protected. That path is for a subclass using the inherited member. The field starts at 4, so a new object is not empty. If the subclass declares its own `size`, `read` sees that new field and the parent's 4 is hidden. Inside one package, both default and protected are visible to `Neighbor`. The split shows up in the other package.
:::

7. Which class in the file is public, `Secret` or `AccessDemo`, and how does the file name follow from that?

:::answer
**Answer:** The public class in the file is `AccessDemo`. `Secret` has no modifier, so it is a package-private class. When a file has one public class, the file name matches that class: `AccessDemo.java`.

1. A top-level class cannot be `private`. With no keyword, `Secret` is visible inside its package.
2. `AccessDemo` is marked `public`. The compiler wants the file name `AccessDemo.java`.
3. One source file holds one public class. The other class, `Secret`, can share that file without `public`.
4. `main` builds a `Secret` and takes 7 out through `open()`. `code` is private, so a direct dot read is rejected.
5. The program shows the same rule on its own public name. The first line is the public type. The second line is 7.

Naming the file `Secret.java` while the public class is `AccessDemo` stops the compile.

```java PublicFileNameAnswer.java run
class HiddenCode {
    private int code = 7;

    int open() {
        return code;
    }
}

public class PublicFileNameAnswer {
    public static void main(String[] args) {
        // the public class name is the file name
        System.out.println(PublicFileNameAnswer.class.getSimpleName());
        System.out.println(new HiddenCode().open());
    }
}
```

**Expected output**

```output
PublicFileNameAnswer
7
```

**Edges:** When both classes are package-private, the file name does not have to match either one. The moment one class is public, the file name follows that class. A file with a single public class uses that class as its name. Leave a helper such as `HiddenCode` without `public` until another package truly needs it.
:::

## Assignment

Write `Fee.java` in the package `shop.payments`. Keep the public class name as `Fee`, so the file name matches. Keep a private int field that holds the card's flat fee, such as 10. The constructor should set that fee. A public method `card(int amount)` should add the fee to the amount and return it. A public method `upi(int amount)` should return the amount as it is, because this fee does not apply on UPI.

Keep the package line as the first statement of the file. Keep the source in `shop/payments/Fee.java`. Compile with `javac -d . shop/payments/Fee.java`, so the class file becomes `shop/payments/Fee.class`. Run with `java shop.payments.Fee`. `main` should print both methods on 200. The UPI line should be 200. The card line should be 210, if the fee is 10.

Rules:

- Do not remove the `package` line, and do not turn it into a comment.
- Keep the fee field private. `main` must not read the field with a dot.
- The `-d` of `javac` is in the terminal command, not inside the program.
- Use this class from another package only when the class and the method are public. You can finish the assignment inside one package.
- The program should compile and print two numbers.

Bonus: in the same package, make a package-private class `Slip` whose method has no modifier. See that `Fee` can call it. Then think about why that method will not be visible from `shop.orders` without being public. Before you make it public, write down whether the outside team truly needs the slip.

## Q&A

:::qa
What is the relationship between a package and a folder?
---
`package shop.orders;` gives the class its full family name: `shop.orders.OrderId`. The folder should also be `shop/orders/`. The class name is the file name. The file of the public class `OrderId` is `OrderId.java`. The comment in the program says the same thing.

`javac -d . OrderId.java` writes the class file into that folder tree. Without it, the `.class` lands in the current folder and `java shop.orders.OrderId` does not find it. `-d` names the output root. If you keep the source in the same tree, you and the compiler are on one map.
:::

:::qa
Why do we not write an import for java.lang, and why do we write one for java.util?
---
`java.lang` is automatic. `String`, `System`, `Integer`, and `Object` are available without an import. That is why `OrderId` uses `String` directly. Writing `import java.lang.String` is useless. `string` with a small s will not work, because the name is case-sensitive.

`java.util` and `java.io` are not automatic. If you need `ArrayList`, write `import java.util.ArrayList;`, or write the full name everywhere. `import java.util.*` brings the types of that package, not a subpackage such as `java.util.concurrent`. `java.io` is the home of streams. The newer home of the file system is `java.nio.file`. The package name tells you where the class lives.
:::

:::qa
What is the small map of private, default, protected, and public?
---
`private` is only inside that class. That is why `Secret.code` is hidden from `main`, and `open` can return 7 from inside. Default, meaning no modifier, reaches the same package. A subclass in another package does not get default either.

`protected` is available to the same package, and to a subclass in another package as an inherited member. `Gift` reads `Box.size` in `read` through that relationship, and 4 is printed. `public` is everywhere the class itself is visible. Keep a field private. Keep an outside contract, such as the public class of an order id, public.
:::

:::qa
What is the limit of keeping a class in the default package?
---
A class with no `package` line lives in the unnamed default package. `AccessDemo` and `GiftDemo` are there for learning. A class in a named package cannot import a class from that default package. Outside a small demo file, this limit stops the work.

If another file will use a class, give it a name such as `shop.orders` or `shop.payments`. UPI and Card classes will sit well in the payments package. An order id will sit well in `shop.orders`. The public contract of both will be joined by an import. Inner helpers can stay on default access.
:::

:::qa
Why is an import not needed for a class in the same package?
---
The compiler sees types in the same package by itself, the way it sees `java.lang`. Two files in `shop.orders` can write each other's name directly, when the member's access allows it. A type from another package needs an import or a full name.

An import is not a copy of the code. It is a short name for the compiler. Remove an unused import, so the top of the file does not lie. If two packages share the same short name, give one the full name, such as `java.util.List`, and leave the other as the short import. The clash is then easy to see.
:::

:::qa
Why is javac -d not written inside the program?
---
`-d` is a compiler flag, not a Java statement. You write it on the terminal: `javac -d . OrderId.java`. The program's `package` line says which family it is. `-d` says under which output root the `.class` should be built. Together they create `shop/orders/OrderId.class`.

When you run, you write `java shop.orders.OrderId`. You do not write the `.class` extension, and you do not drop the package prefix. The short class name works only when the class is in the default package. `OrderId` is not in the default package. Its package line stays in the file.
:::

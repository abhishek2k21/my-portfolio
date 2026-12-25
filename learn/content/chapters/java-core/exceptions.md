---
title: Exceptions
slug: exceptions
section: java-core
description: Exceptions throw, try/catch, finally, aur try-with-resources se failures cleanly signal karti hain. Checked exceptions declare karni padti hain; unchecked nahi.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

Galat fee par `-1` return karne se har caller ko magic number yaad rakhna padta hai—aur koi galti se `-1` ko total mein jod dega. Named exception throw karne se invalid path turant abort ho jaata hai taaki galat state aage na jaaye.

Asli job mein yeh yahan dikhega: domain exceptions (`BadFee`) se invalid requests reject karna, try-with-resources se DB/file handles safely close karna, aur exceptions ko HTTP 400/500 responses mein map karna.

## Definition

**Exception** ek object hai jo error ya failure signal karta hai.
- **`throw`:** Failure signal karta hai aur current method se turant bahar nikalta hai.
- **`try` / `catch`:** Protected code chalata hai aur matching exception types handle karta hai.
- **`finally`:** `try` (aur `catch`) ke baad hamesha chalta hai, cleanup ke liye ideal—`finally` mein kabhi `return` mat likho.
- **Try-with-resources:** `try (Gate g = new Gate())` block exit hote hi kisi bhi `AutoCloseable` resource ko auto-close karta hai.

## How it works

### 1. Checked vs Unchecked Exceptions

| | Checked (`extends Exception`) | Unchecked (`extends RuntimeException`) |
| --- | --- | --- |
| Compiler enforcement | `throws` declare karna ya `catch` zaroori | `throws` ya `catch` zaroori nahi |
| Kab use karo | Recoverable caller/input failures (`BadFee`) | Programming bugs (`BadSlot`, `NullPointerException`) |
| Common pitfall | Har jagah `throws Exception` likhna | Khali `catch` block jo errors chhupa de |

Kaun sa chunein? **Checked** exceptions tab lo jab caller ko recoverable condition handle karni ho; **unchecked** (`RuntimeException`) out-of-bounds index jaise bugs ke liye rakho. Kabhi khali `catch {}` block mat likho.

### 2. `finally` aur Try-with-Resources

`finally` hamesha chalta hai chahe `try` succeed kare ya throw kare—`finally` mein kabhi `return` mat likho kyunki woh `try`/`catch` ki return value ya exception ko silently overwrite kar deta hai.

`AutoCloseable` resources (files, streams, connections) ke liye **try-with-resources** use karo:

```text
try (Gate gate = new Gate()) {
    System.out.println(gate.pass());
} // gate.close() automatically chalta hai, chahe pass() throw kare
```

## Example

Pehle, `pay(-5)` checked `BadFee` exception throw karta hai, jise `catch` handle karta hai aur phir `finally` chalta hai.

```java FeeCheck.java run
public class FeeCheck {
    public static void main(String[] args) {
        // the catch prints the reason; finally still runs
        try {
            System.out.println(pay(-5));
        } catch (BadFee e) {
            System.out.println(e.getMessage());
        } finally {
            System.out.println("done");
        }
    }

    static int pay(int rupees) throws BadFee {
        if (rupees < 0) {
            throw new BadFee("negative");
        }
        return rupees;
    }
}

class BadFee extends Exception {
    BadFee(String message) {
        super(message);
    }
}
```

**Expected output**

```output
negative
done
```

- `pay(-5)` return karne se pehle throw karta hai, isliye `catch` `"negative"` aur `finally` `"done"` print karta hai.

Agle example mein `at(2)` unchecked `RuntimeException` (`BadSlot`) throw karta hai bina `throws` clause ke.

```java SlotCheck.java run
public class SlotCheck {
    public static void main(String[] args) {
        // unchecked: no throws on at, the catch is a choice
        try {
            System.out.println(at(2));
        } catch (BadSlot e) {
            System.out.println(e.getMessage());
        }
    }

    static int at(int index) {
        if (index > 1) {
            throw new BadSlot("past end");
        }
        return index;
    }
}

class BadSlot extends RuntimeException {
    BadSlot(String message) {
        super(message);
    }
}
```

**Expected output**

```output
past end
```

- Callers `RuntimeException`s catch *kar sakte hain*, par root bug fix karna chahiye (2-slot shelf par index `2` pass na karna).

Aakhiri example mein try-with-resources `try` block exit hote hi `gate.close()` automatically call karta hai.

```java CloseGate.java run
public class CloseGate {
    public static void main(String[] args) {
        // close runs when the try block ends
        try (Gate gate = new Gate()) {
            System.out.println(gate.pass());
        }
    }
}

class Gate implements AutoCloseable {
    String pass() {
        return "in";
    }

    public void close() {
        System.out.println("closed");
    }
}
```

**Expected output**

```output
in
closed
```

- `gate.close()` automatically chalta hai chahe `gate.pass()` exception throw kar de.

### Khud try karo

Agar `FeeCheck` ke usi `try / catch / finally` block mein `pay(40)` call ho, to kya print hoga aur kya `finally` ab bhi chalega?

:::answer
`40` aur phir `done` print hoga. `pay(40)` succeed karta hai isliye `catch` skip hota hai, aur `finally` success aur failure dono paths par hamesha chalta hai.
:::

## Common mistakes

- **Exceptions nigalna (`catch (Exception e) {}`):** Failures ko silently chhupa deta hai aur corrupted state aage badhne deta hai.
- **Magic numbers (`-1`) return karna:** Callers check bhool kar `-1` ko total mein jod sakte hain.
- **`finally` mein `return`:** `try`/`catch` ki return value ya exception ko silently override kar deta hai.
- **Har jagah `Exception` catch/`throws` karna:** Specific error context kho jaata hai; specific types use karo.
- **`try` ke andar manual `close()`:** Agar `close()` se pehle exception aaye to resource band nahi hota; try-with-resources use karo.

## Summary

- `throw` magic return code ke bajay exception object ke saath method se turant bahar nikalta hai.
- **Checked exceptions** (`extends Exception`) ke liye `throws` aur caller handling zaroori hai; **unchecked** (`extends RuntimeException`) ke liye nahi.
- `finally` `try`/`catch` ke baad hamesha chalta hai; `finally` se kabhi `return` mat karo.
- **Try-with-resources** `try` block khatam hone par `AutoCloseable` resources ko automatically close karta hai.
- Khali `catch` blocks kabhi mat likho—log karo, handle karo, ya rethrow karo.

Aage `File I/O` try-with-resources ko real files read aur write karne par lagayega, jahan checked `IOException`s handle karne padte hain.

## Practice

1. `FeeCheck` ke `try / catch / finally` mein `pay(-5)` `BadFee("negative")` throw karta hai. Kaun si do lines print hongi?

:::answer
`negative` aur phir `done`. `catch (BadFee e)` `e.getMessage()` print karta hai aur `finally` `done` print karta hai.
:::

2. `at(2)` `BadSlot` throw karta hai jo `RuntimeException` extend karta hai. `at` `throws` kyun chhod sakta hai, aur `SlotCheck` kya print karta hai?

:::answer
`RuntimeException` unchecked hai, isliye compiler `throws` nahi maangta. `SlotCheck` `BadSlot` catch karke `past end` print karta hai.
:::

## Interview Q&A

:::qa
Checked aur unchecked exceptions mein kya farak hai?
---
Checked exceptions (`extends Exception`, `RuntimeException` chhod kar) compiler enforce karta hai—methods ko `throws` declare karna aur callers ko catch/propagate karna padta hai. Unchecked exceptions (`extends RuntimeException`) par compiler enforcement nahi hoti aur yeh aksar programming bugs dikhati hain.
:::

:::qa
`finally` kab chalta hai, aur usmein `return` kyun nahi likhna chahiye?
---
`finally` `try` (aur agar trigger hua to `catch`) ke baad hamesha chalta hai, chahe exception aaye ya na aaye. `finally` mein `return` likhne se exceptions silently swallow ho jaati hain aur `try`/`catch` ki return values overwrite ho jaati hain.
:::

:::qa
Try-with-resources kaise kaam karta hai?
---
`try (...)` ke andar declared koi bhi `AutoCloseable` resource `try` block exit hote hi apna `close()` method automatically chalata hai, chahe exception aaye.
:::

:::qa
Khali `catch` block khatarnak kyun hota hai?
---
Yeh error ko silently discard kar deta hai aur program ko invalid state mein chalne deta hai, jisse production bugs debug karna mushkil ho jaata hai.
:::

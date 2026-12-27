---
title: Exceptions
slug: exceptions
section: java-core
description: Exceptions throw, try/catch, finally, aur try-with-resources se failures cleanly signal karti hain. Checked exceptions declare karni padti hain; unchecked nahi.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

Maan lo aapka ek payment helper galat fee aane par `-1` return karta hai. Ab har caller ko yaad rakhna padega ki `-1` ka matlab error hai—aur jis din kisi ne `if (fee == -1)` check miss kiya, `-1` seedha bill ke total mein jud jayega. Upar se yeh bhi nahi pata chalta ki fail *kyun* hua.

Named exception throw karne se galat path turant ruk jaata hai aur call stack tab tak unwind hota hai jab tak koi handler use pakad na le. Ek baar aap checked vs. unchecked exceptions aur `finally` / try-with-resources ka cleanup flow samajh lo, to error handling bilkul natural lagti hai.

## Definition

**Exception** Java mein ek object hai jo failure ko represent karta hai aur throw hote hi normal execution ko turant rok deta hai. `throw` current method se turant bahar nikalta hai, `try` / `catch` risky code chalakar matching failure ko handle karta hai, `finally` error aaye ya na aaye cleanup chalata hai (siwaye JVM ke abrupt halt ke, jaise `System.exit(...)`, crash ya kill signal), aur **try-with-resources** (`try (Gate g = new Gate())`) block khatam hote hi kisi bhi `AutoCloseable` resource ko apne aap close kar deta hai.

## How it works

### Call stack par checked vs. unchecked exceptions

Jaise hi method mein `throw new BadFee("negative");` chalta hai, JVM wahi ruk jaati hai aur call stack par peeche jaakar matching `catch` block dhoondhti hai. Har exception class `Throwable` ke neeche hoti hai, jiske do branches hain: `Error` (JVM-level failures jaise `OutOfMemoryError`) aur `Exception`. Java Language Specification (JLS) ke mutabik, **unchecked** exceptions hain `RuntimeException` aur `Error` (aur unki sabhi subclasses), jabki **checked** exceptions hain baaki sabhi `Throwable` types—jismein `Throwable` khud, `Exception` khud, aur `RuntimeException` ke alawa baaki sabhi `Exception` subclasses aati hain:

| | Checked (`Throwable`, `Exception`, aur `RuntimeException` ke bahar ki `Exception` subclasses) | Unchecked (`RuntimeException`, `Error`, aur unki sabhi subclasses) |
| --- | --- | --- |
| Compiler enforcement | `throws` declare karna ya `catch` zaroori | `throws` ya `catch` zaroori nahi |
| Kab use karo | Recoverable caller/input failures (`BadFee`) | Programming bugs aur toota hua method contract (`BadSlot`, `NullPointerException`, `IllegalArgumentException`) |
| Common pitfall | Har jagah `throws Exception` likhna | Khali `catch` block jo errors chhupa de |

Compiler checked exceptions ko enforce kyun karta hai? Kyunki yeh recoverable situations dikhati hain—jaise galat input ya missing file—jahan caller ko decide karna chahiye ki aage kya karna hai. Unchecked exceptions (`RuntimeException`) array ke bahar padhne jaise code bugs ke liye hoti hain, warna har array access par `try/catch` likhna padta. "Programming bug" mein caller ka method contract todna bhi aata hai: `IllegalArgumentException` unchecked hai aur galat argument reject karne ka standard tareeka hai (neeche `MultiCatchDemo` negative count ke liye yahi use karta hai). Caller se umeed hai ki woh valid value bheje, na ki har call ko `try/catch` mein lapete.

### `finally` aur try-with-resources kyun zaroori hain

Socho aapne `try` mein ek file ya gate open kiya, aur agli hi line par exception aa gaya. Agar `gate.close()` neeche likha tha, to woh skip ho jayega aur resource leak hoga. `finally` block success aur failure dono par chalta hai (sirf JVM ka abrupt halt—`System.exit(...)`, JVM crash, ya process kill—isse rok sakta hai)—bas `finally` ke andar kabhi `return` mat likhna, kyunki wahan ka `return` `try` aur `catch` ki return value ya exception ko chupchap daba deta hai.

`AutoCloseable` resources ke liye **try-with-resources** aur bhi saaf hai:

```java
try (Gate gate = new Gate()) {
    System.out.println(gate.pass());
} // gate.close() automatically chalta hai, chahe pass() throw kare
```

Yahan alag se `finally` likhne ki zaroorat hi nahi—`try` block se bahar nikalte hi Java khud `close()` chala deta hai.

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

`Throwable` hierarchy mein **`Error`** (jaise `OutOfMemoryError` ya `StackOverflowError`) unrecoverable JVM failures hain jinhe normal code mein catch nahi karte, jabki **`Exception`** checked exceptions aur unchecked `RuntimeException`s mein batta hai. Jab do exceptions ka recovery logic same ho, to **multi-catch** (`catch (IllegalArgumentException | IllegalStateException e)`) clean option hai:

```java MultiCatchDemo.java run
public class MultiCatchDemo {
    public static void main(String[] args) {
        // Multi-catch handles unrelated exceptions with one handler
        try {
            validate(-1);
        } catch (IllegalArgumentException | IllegalStateException e) {
            System.out.println("Handled: " + e.getMessage());
        }
    }

    static void validate(int count) {
        if (count < 0) throw new IllegalArgumentException("negative count");
        if (count == 0) throw new IllegalStateException("empty batch");
    }
}
```

**Expected output**

```output
Handled: negative count
```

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
`40` aur phir `done` print hoga. `pay(40)` succeed karta hai isliye `catch` skip hota hai, aur `finally` normal aur exception dono paths par chalta hai (`System.exit(...)`, JVM crash ya process kill chhod kar).
:::

## Common mistakes

- Khali `catch (Exception e) {}` block likh dena, jo error ko chupchap daba deta hai aur program ko galat state mein aage chalne deta hai.
- Exception ki jagah `-1` jaise magic numbers return karna, jisse caller check bhool kar `-1` ko total mein jod sakta hai.
- `finally` ke andar `return` likhna, jo `try` aur `catch` ki return value ya exception ko silently override kar deta hai.
- Specific types ke bajay har jagah `Exception` catch karna ya `throws Exception` likh dena, jisse asal error context kho jaata hai.
- `try` block ke andar manually `close()` call karna; agar `close()` se pehle exception aaya to resource khula reh jayega, isliye try-with-resources use karo.
- Normal code mein `Throwable` ya `Error` catch karna, ya ek multi-catch mein subclass aur parent dono likhna (`catch (RuntimeException | IllegalArgumentException e)` compile error hai); multi-catch ke types unrelated hone chahiye.

## Summary

- `throw` magic return code ke bajay exception object ke saath method se turant bahar nikalta hai.
- `Throwable` ke do branches hain—`Error` aur `Exception`; **unchecked** exceptions `RuntimeException`, `Error`, aur unki subclasses hain (bina `throws`/`catch` ke), jabki **checked** exceptions baaki sabhi `Throwable` types hain (jismein `Throwable`, `Exception`, aur `RuntimeException` ke alawa `Exception` subclasses aati hain), jin par `throws` ya `catch` zaroori hai.
- `finally` `try`/`catch` ke baad normal aur exception dono exits par chalta hai (`System.exit(...)`, JVM crash ya kill chhod kar); `finally` se kabhi `return` mat karo. Unrelated exceptions ka handler same ho to multi-catch (`A | B`) use karo.
- **Try-with-resources** `try` block khatam hone par `AutoCloseable` resources ko automatically close karta hai.
- Khali `catch` blocks kabhi mat likho—log karo, handle karo, ya rethrow karo.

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
JLS ke mutabik, **unchecked** exceptions `RuntimeException` aur `Error` (aur unki sabhi subclasses) hain—in par compiler enforcement nahi hoti aur yeh programming bugs, toote contract (jaise `IllegalArgumentException`), ya JVM failures dikhati hain. **Checked** exceptions baaki sabhi `Throwable` types hain—jismein `Throwable` khud, `Exception` khud, aur `RuntimeException` ke alawa `Exception` subclasses aati hain—jinhein compiler `throws` ya `catch` se enforce karta hai.
:::

:::qa
`Throwable` hierarchy kya hai, aur multi-catch kab use karte hain?
---
`Throwable` ke do branches hain: `Error` (unrecoverable JVM failures jaise `OutOfMemoryError`, normal code mein catch nahi karte) aur `Exception` (checked exceptions plus unchecked `RuntimeException`s). Multi-catch (`catch (IllegalArgumentException | IllegalStateException e)`) se unrelated exception types ek hi handler share karte hain; types aapas mein subclass-parent nahi hone chahiye.
:::

:::qa
`finally` kab chalta hai, aur usmein `return` kyun nahi likhna chahiye?
---
`finally` `try` (aur agar trigger hua to `catch`) ke baad chalta hai, chahe exception aaye ya na aaye—siwaye `System.exit(...)`, fatal crash, ya OS kill signal ke. `finally` mein `return` likhne se exceptions silently swallow ho jaati hain aur `try`/`catch` ki return values overwrite ho jaati hain.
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

### Interview me ye bolo:

- "JLS ke hisaab se unchecked exceptions `RuntimeException`, `Error`, aur unki subclasses hain; checked exceptions baaki sabhi `Throwable` types hain (jismein `Throwable` khud, `Exception`, aur `RuntimeException` ke alawa `Exception` subclasses aati hain)."
- "Unchecked exceptions bugs ya contract violation dikhati hain, isliye galat argument reject karne ke liye `IllegalArgumentException` standard hai."
- "Files aur connections ke liye `try-with-resources` best hai kyunki block khatam hote hi `close()` apne aap safe tareeke se call hota hai."
- "`finally` normal aur exception dono paths par chalta hai, siwaye `System.exit(...)`, JVM crash ya OS kill signal ke."

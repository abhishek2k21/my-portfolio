---
title: Exceptions
slug: exceptions
section: java-core
description: try, catch, throw, checked exceptions, aur unchecked exceptions.
tags: [exceptions, try, catch]
---

## Why it matters

Exception ek aisi khabar hai jo method ke normal return ko beech mein kaat deti hai. Abhishek, `take` jab balance se zyada amount dekhta hai, to woh minus balance return nahi karta. Woh exception phenkta hai. Caller ya to use pakadta hai, ya program stack trace ke saath ruk jaata hai. Yeh ordinary `return` se alag rasta hai.

Is chapter mein teen hisse hain. Pehle exception kya hai, aur `Exception` aur `Error` alag kyun hain. Phir `try`, `catch`, aur `finally`. Ant mein `throw` aur `throws`, unchecked exception, checked exception, aur ek chhoti custom class. Beech mein ek rule baar baar aayega: khali `catch` se exception ko mat nigal jaana.

Backend mein yeh khabar hi payment ko safe rakhti hai. UPI se 140 nikalna jab balance 100 hai, to "ok" print hona jhoot hai. Card charge tab tak aage nahi badhna chahiye jab tak rule pass na ho. Exception us jhoot ko chup rehne nahi deta, bas tab, jab aap use pakad ke dikhao. Pakad ke khaali chhod doge to jhoot wapas aa jaata hai, bina line ke.

## Definition

Exception ek object hai jo normal path ko rokta hai. try risky call ko gherata hai. catch ek type sambhalta hai. finally chalta hai chahe try safal ho ya na ho. throw exception uthata hai. throws ek checked exception declare karta hai jise caller ko sambhalna hai. RuntimeException unchecked hai. SLF4J logging API hai: aapka code Logger se maangta hai, aur slf4j-simple jaisa binding line likhta hai.

## Example

Brute force stack trace print karke aage badhta hai, ya Exception pakad kar type chhupa deta hai. Better step specific type pakadta hai, message rakhta hai, aur anjaan failure ko nikalne deta hai. Handled failure ka optimal record SLF4J se ek log line hai, business result mein mila hua System.out nahi. API wahi rehti hai agar baad mein binding badlo.

#### 1.1 Not a normal return

Woh object ek exception hai. Is program mein type `IllegalArgumentException` hai, aur message `"not enough"` hai. `throw` ke baad us method ki baaki lines nahi chalti. Caller ke `try` ki baaki lines bhi nahi chalti. Control seedha matching `catch` pe jaata hai. Isliye `Withdraw` mein `"ok"` kabhi print nahi hota.

```java Withdraw.java run
public class Withdraw {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // a too-big amount is caught instead of crashing the main flow
        System.out.println(take(100, 40));
        try {
            take(100, 140);
            System.out.println("ok");
        } catch (IllegalArgumentException ex) {
            System.out.println("blocked");
        }
    }
}
```

**Expected output**

```output
60
blocked
```

#### 1.2 Exception versus Error

`Throwable` ko catch karna aur bhi bada jaal hai, kyunki `Error` bhi usme aa jaati hai. Use chhod do. Aapko business ka rasta `Exception` se milta hai. JVM ki aakhri haalat `Error` se milti hai. Dono ko ek `catch` mein mat milaao.

#### 2.1 catch the type you expect

`ReadAge` doosra style dikhata hai. Yahan exception ko `blocked` jaisa word nahi milta. Method ek sentinel `-1` return karta hai. `"21"` number ban jaata hai. `"ab"` number nahi hai, isliye `parseInt` `NumberFormatException` phenkta hai, aur catch `-1` de deta hai.

```java ReadAge.java run
public class ReadAge {
    static int parse(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException ex) {
            return -1;
        }
    }

    public static void main(String[] args) {
        // "ab" is not a number
        System.out.println(parse("21"));
        System.out.println(parse("ab"));
    }
}
```

**Expected output**

```output
21
-1
```

Ek se zyada catch ho sakte hain. Child type wala catch upar likho, parent neeche. Ulta likhoge to upar wala catch neeche wale ko kabhi mauka nahi dega, aur compiler unreachable catch bolega. Is chapter ke programs ko ek catch kaafi hai.

Khali catch exception nigal jaata hai.

```text
try {
    take(100, 140);
} catch (IllegalArgumentException ex) {
}
```

#### 2.2 finally

```text
try {
    openFile();
} catch (IOException ex) {
    System.out.println("read failed");
} finally {
    closeFile();
}
```

`finally` ke andar naya `return` mat rakho. Woh try ka return ya asli exception ko dhak sakta hai. Saaf karo, aur jawab try ya catch ko dene do. `System.exit` ya JVM ka crash `finally` ko mauka nahi deta. Ordinary exception aur ordinary return dono `finally` tak pahunchte hain.

#### 3.1 Unchecked

`throw` abhi exception banata aur bhejta hai. `throws` method ke signature pe likha hota hai aur caller ko batata hai ki yeh method woh exception nikaal sakta hai. Dono spelling paas mein hain. Kaam alag hai. `throw` ek line ka action hai. `throws` poore method ka wada hai.

Unchecked exception `RuntimeException` ki family hai. `IllegalArgumentException` unchecked hai. `Withdraw.take` pe `throws` nahi likha, aur `main` pehle call ko try mein bhi nahi daalta. Compiler naraz nahi hota. Doosri call ko humne khud try mein daala, kyunki hamein `blocked` print karna tha, compiler ne zabardasti nahi ki.

`ReadAge` bhi unchecked ko pakadta hai. `parseInt` `throws` ki maang `parse` pe nahi karta. Humne phir bhi catch likha, kyunki `"ab"` ek expected kharab input hai, crash nahi. Expected kharab input aur unexpected bug mein farak rakho. Expected ko naam wale catch se pakdo. Unexpected ko khaali catch mein mat daalo.

#### 3.2 Checked and a custom exception

Checked exception `Exception` ko extend karti hai aur `RuntimeException` ko nahi. Compiler caller se kehta hai: pakdo, ya apne `throws` mein likho. `LowBalance` aisi class hai. `take` pe `throws LowBalance` likha hai. `main` try ke bina compile nahi hoga, jab tak `main` khud `throws LowBalance` na likhe.

```java SafeWithdraw.java run
class LowBalance extends Exception {
    LowBalance(String message) {
        super(message);
    }
}

public class SafeWithdraw {
    static int take(int balance, int amount) throws LowBalance {
        if (amount > balance) {
            throw new LowBalance("low");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // LowBalance is checked, so main must catch it
        try {
            System.out.println(take(80, 30));
            take(80, 90);
        } catch (LowBalance ex) {
            System.out.println(ex.getMessage());
        }
    }
}
```

**Expected output**

```output
50
low
```

Custom class tab banao jab bana-banaaya type galat baat kare. `IllegalArgumentException` "argument kharab hai" kehta hai. `LowBalance` "balance kam hai" kehta hai. Naam hi document hai. Constructor mein `super(message)` bhoologe to `getMessage()` null dega, chahe aapne `"low"` socha ho. Parent ke paas message pahunchna chahiye.

> Yaad rakho: throw normal return nahi hai. Jo exception expect karte ho usi ko catch karo, aur khaali catch se use mat niglo.

### Logging with SLF4J

SLF4J is the API. The simple binding writes the line. Set the log file to standard output before the first logger is created, or the line goes to the error stream and the check misses it.

```java LogDemo.java run
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class LogDemo {
    public static void main(String[] args) {
        // point the simple binding at stdout before the first logger
        System.setProperty("org.slf4j.simpleLogger.logFile", "System.out");
        System.setProperty("org.slf4j.simpleLogger.showDateTime", "false");
        Logger log = LoggerFactory.getLogger(LogDemo.class);
        log.info("order saved");
        log.warn("retry once");
    }
}
```

**Expected output**

```output
[main] INFO LogDemo - order saved
[main] WARN LogDemo - retry once
```


## Dry run

Withdraw 60 print karta hai, safal change ke baad ka balance. ReadAge 21 print karta hai jab text parse hua. SafeWithdraw 50 print karta hai jab guard ne risky path mana kiya ya pichhla balance chhoda. LogDemo standard output pe do lines print karta hai: [main] INFO LogDemo - order saved aur [main] WARN LogDemo - retry once. Level aur message arguments hain. Binding ne thread name aur logger name likha.

## Common mistakes

- Khaali catch. Failure gayab ho jaati hai aur agli line safal dikhti hai.
- Exception object kho kar log karna. Throwable logger ko do.
- Logger us system property se pehle banana jo simple binding ko standard output pe point karti hai.
- Programming bug ke liye checked exception, jaise null jise aap test kar chuke hone chahiye.

## Summary

- **1. What an exception is.** Normal return method ka planned jawab hai.
- **2. try catch finally.** `try` un lines ko gher leta hai jahan se exception aa sakti hai.
- **3. throw and throws.** `throw` abhi exception banata aur bhejta hai.
- throw normal return nahi hai. Jo exception expect karte ho usi ko catch karo, aur khaali catch se use mat niglo.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `take(100, 40)` 60 kyun deta hai, aur `take(100, 140)` ke baad `"ok"` print kyun nahi hota?

:::answer
**Jawab:** `take(100, 40)` 60 deta hai kyunki 100 mein se 40 nikalna valid hai. `take(100, 140)` ke baad `"ok"` isliye nahi chhapta kyunki amount balance se bada hai, `throw` call ko tod deta hai, aur control seedha `catch` pe jaata hai. `throw` normal return nahi hai.

```java TakeBalanceAnswer.java run
public class TakeBalanceAnswer {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // 140 is above 100, so the ok line never runs
        System.out.println(take(100, 40));
        try {
            take(100, 140);
            System.out.println("ok");
        } catch (IllegalArgumentException ex) {
            System.out.println("blocked");
        }
    }
}
```

**Expected output**

```output
60
blocked
```
:::

2. `Exception` aur `Error` mein farak kya hai? `OutOfMemoryError` ko business catch mein kyun nahi rakhte?

:::answer
**Jawab:** `Exception` woh cheez hai jise program soch kar pakad sakta hai, jaise galat amount. `Error` JVM ki haalat batati hai, jaise `OutOfMemoryError`. Business catch mein `Error` nahi rakhte, kyunki memory khatam hone pe ek catch se payment theek nahi hoti. `Throwable` dono ka parent hai.

```java ExceptionFamilyAnswer.java run
public class ExceptionFamilyAnswer {
    public static void main(String[] args) {
        // Error and Exception are different branches under Throwable
        System.out.println(RuntimeException.class.isAssignableFrom(IllegalArgumentException.class));
        System.out.println(Exception.class.isAssignableFrom(OutOfMemoryError.class));
        System.out.println(Error.class.isAssignableFrom(OutOfMemoryError.class));
    }
}
```

**Expected output**

```output
true
false
true
```
:::

3. `ReadAge` `"ab"` pe `-1` kyun deta hai? Yeh sentinel kab kharab padega?

:::answer
**Jawab:** `ReadAge` `"ab"` pe `-1` deta hai kyunki `Integer.parseInt` us text ko number nahi bana pata, `NumberFormatException` phenkta hai, aur catch sentinel `-1` return karta hai.

```java AgeSentinelAnswer.java run
public class AgeSentinelAnswer {
    static int parse(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException ex) {
            return -1;
        }
    }

    public static void main(String[] args) {
        // -1 is both the failure flag and a real parse of the text "-1"
        System.out.println(parse("21"));
        System.out.println(parse("ab"));
        System.out.println(parse("-1"));
    }
}
```

**Expected output**

```output
21
-1
-1
```
:::

## Interview Q&A

:::qa
Exception normal return se alag kaise hai?
---
Normal return woh number ya object hai jo method ne plan karke diya. `take(100, 40)` 60 deta hai. Exception us plan ko todti hai. `take(100, 140)` minus balance nahi deta. Woh `IllegalArgumentException` throw karta hai, aur try ki agli line `"ok"` skip ho jaati hai. Catch `blocked` print karta hai.
:::

:::qa
Exception aur Error mein kya farak hai?
---
Dono `Throwable` ke neeche hain. `Exception` aapke program ke rule aur input ki baat karti hai: kam balance, kharab text, band file. Inhe soch kar pakda ja sakta hai. `Error` JVM ki haalat hai, jaise memory khatam ya stack bhar jaana. Use ek business catch se theek nahi kiya jaata. `catch (Exception ex)` `Error` ko nahi pakadta.
:::

:::qa
Checked aur unchecked exception ka farak kya hai?
---
Unchecked exception `RuntimeException` ki family hai. `IllegalArgumentException` aur `NumberFormatException` unchecked hain. Compiler `try` ya `throws` ki maang nahi karta. `Withdraw.take` bina `throws` ke compile hota hai. Aap catch tab likhte ho jab aapka jawab ho, jaise `blocked` ya `-1`. Checked exception `Exception` ko extend karti hai aur `RuntimeException` ko nahi. `LowBalance` checked hai.
:::

:::qa
Khali catch exception ko kaise nigal jaata hai?
---
Khaali braces wala catch compiler ko bolta hai ki exception handle ho gayi. Program agli line pe chala jaata hai. Na print, na log, na aage throw. `take(100, 140)` jaisa case gayab ho jaata hai. Baad mein lagta hai payment theek tha. Bug ka koi nishaan nahi bachta. `Withdraw` catch `blocked` print karta hai.
:::

:::qa
throw aur throws mein kya farak hai?
---
`throw` ek line hai jo exception ka object banati aur abhi bhejti hai. `throw new LowBalance("low")` usi waqt method se bahar nikal jaata hai. Uske baad ki return line nahi chalti. `throws` method ke naam ke baad likha hota hai. Woh caller ko batata hai ki yeh checked exception nikal sakti hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html)
2. [Catching exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/catch.html)
3. [The catch or specify requirement](https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html)
4. [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html)
5. [SLF4J manual](https://www.slf4j.org/manual.html)
6. [Try-with-resources](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)

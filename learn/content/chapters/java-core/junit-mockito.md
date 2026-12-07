---
title: JUnit & Mockito
slug: junit-mockito
section: java-core
description: A pure function, JUnit assertions, and a Mockito fake of a notifier.
tags: [junit, mockito, testing]
---

## Why it matters

Program chal gaya, iska matlab har rule sahi hai, yeh wada nahi. Aaj `total(25, 4)` `100` hai. Kal koi line badal de aur negative quantity bhi number dene lage. Aapko woh galti tab dikhegi jab koi order bigad chuka hoga. Test ek chhota check hai jo aap baar baar chala sakte ho. Woh rule ko yaad rakhta hai, aapki yaad se tez.

Is chapter mein teen sawal hain. Test behaviour ko kyun pakadta hai, private line ko kyun nahi? JUnit ka `@Test`, `assertEquals`, aur `assertThrows` kya kehte hain? Mockito ek `Notifier` ka fake kaise banata hai, aur `verify` us baat ko kaise pakadta hai ki `send` hua?

## Definition

Unit test aapke code ke ek hisse ko call karta hai aur result check karta hai. JUnit 5 method ko @Test se mark karta hai aur assertions se check karta hai. Failure galat assertion hai ya unexpected exception. Mockito fake collaborator deta hai. Aap stub karte ho ki woh kya lautaaye aur verify kar sakte ho ki aapke code ne use call kiya. Test ko asli database ya asli network nahi chahiye.

## Example

Brute force poora application chala kar screen dekhta hai. Better step test method hai jo calculator call kare aur 100 assert kare. Optimal fake, jab collaborator slow ho ya process ke bahar, mock hai: return stub karo, apna code call karo, outcome assert karo. Har call verify karna Mockito ka brute use hai. Pehle result assert karo. Call tab verify karo jab call khud behaviour ho.

#### 1.1 A check you can rerun

```java PriceCalculator.java run
public class PriceCalculator {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        // Happy path only. The negative qty check lives in the test fence.
        System.out.println(total(25, 4));
        System.out.println(total(10, 0));
    }
}
```

**Expected output**

```output
100
0
```

#### 2.1 @Test and assertEquals

Yeh sample is page pe nahi chalta. Fence `junit` hai, `java` nahi. Builder ise compile nahi karta. Asli project mein file `src/test/java` mein hogi, aur `pom` ki JUnit dependency test classpath pe hogi. Bina us dependency ke `org.junit` import nahi milega.

```junit
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PriceCalculatorTest {

    @Test
    void fourItemsCostOneHundred() {
        assertEquals(100, PriceCalculator.total(25, 4));
    }

    @Test
    void negativeQtyIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, -1));
    }
}
```

#### 2.2 assertThrows

`assertThrows` tab pass hota hai jab diya hua code diya hua exception phenke. Pehla argument class hai, `IllegalArgumentException.class`. Doosra argument woh kaam hai, yahan ek lambda: `PriceCalculator.total(25, -1)`. Quantity `-1` hai. Function `if` mein jaata hai aur exception phenkta hai. Test hare hota hai.

Zero ko is test mein mat daalna. `total(10, 0)` exception nahi deta. Woh `0` deta hai, jo `main` ne dikhaya. Negative aur zero ko ek test mein jod doge to iraada dhundhla ho jaayega. Alag method, alag naam. `negativeQtyIsRejected` sirf `-1` dekhta hai.

#### 3.1 A fake collaborator

```java NotifyDemo.java run
interface Notifier {
    void send(String message);
}

class ConsoleNotifier implements Notifier {
    public void send(String message) {
        System.out.println(message);
    }
}

public class NotifyDemo {
    public static void main(String[] args) {
        // Real notifier prints. A Mockito fake would not.
        Notifier notifier = new ConsoleNotifier();
        notifier.send("saved");
    }
}
```

**Expected output**

```output
saved
```

#### 3.2 when and verify

Asar check `verify` karta hai. `verify(notifier).send("saved")` kehta hai: fake pe `send` ek baar `"saved"` ke saath hua, nahi to test fail. Aap behaviour pakad rahe ho. "Save ke baad notifier ko yahi message mila." Console ki line nahi.

```junit
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;

class NotifyTest {

    void save(Notifier notifier) {
        notifier.send("saved");
    }

    @Test
    void saveTellsTheNotifier() {
        Notifier notifier = Mockito.mock(Notifier.class);
        doNothing().when(notifier).send("saved");
        save(notifier);
        verify(notifier).send("saved");
    }
}
```

> Yaad rakho: test behaviour pakadta hai. `assertEquals` mein pehle expected, phir actual. `assertThrows` exception ka type pakadta hai. Void fake pe `thenReturn` nahi hota. `verify` batata hai ki `send("saved")` hua. JUnit aur Mockito ke samples is page pe chalte nahi. Unhe Maven ki test dependency chahiye.

## Dry run

PriceCalculator 100 print karta hai. Wahi arithmetic ek test mein honi chahiye jo 100 assert kare, taaki baad ki edit user ko hairaan karne ki jagah test fail kare. NotifyDemo saved print karta hai. Fake notifier ne woh word record kiya. Test mein aap us interaction ko stub ya verify karte ho aur asli message nahi bhejte. Is chapter ke solah interview answers course ki review hain. Har ek idea aur result ka naam leta hai.

## Common mistakes

- Bina assertion ka test. Woh tab pass hota hai jab code sirf crash se bache.
- Jis class ko test kar rahe ho use mock karna. Padosi ko mock karo.
- Sirf verify, result pe koi assert nahi.
- Test jise network chahiye. Yeh unit test woh nahi hai.

## Summary

- **1. Why tests.** Ek baar `main` chala kar `100` dekh lena ek experiment hai.
- **2. JUnit 5.** JUnit 5 woh library hai jo test methods dhundhti hai aur unhe chalati hai.
- **3. Mockito.** Use ek `Notifier` chahiye jo message le jaaye.
- test behaviour pakadta hai. `assertEquals` mein pehle expected, phir actual. `assertThrows` exception ka type pakadta hai. Void fake pe `thenReturn` nahi hota. `verify` batata hai ki `send("saved")` hua. JUnit aur Mockito ke samples is page pe chalte nahi. Unhe Maven ki test dependency chahiye.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `PriceCalculator` ki `main` `100` aur `0` kyun print karti hai, exception kyun nahi?

:::answer
**Jawab:** `PriceCalculator` ki `main` `100` aur `0` isliye print karti hai kyunki `total(25, 4)` `25 * 4` hai aur `total(10, 0)` `10 * 0` hai. Dono quantity negative nahi, isliye `qty < 0` wali branch throw nahi karti aur stack trace nahi aata.

```java PriceMainAnswer.java run
public class PriceMainAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        // Both quantities are allowed, so main prints products and does not throw
        System.out.println(total(25, 4));
        System.out.println(total(10, 0));
    }
}
```

```output
100
0
```
:::

2. Zero quantity aur negative quantity ka iraada alag kaise hai?

:::answer
**Jawab:** Zero quantity ka iraada "kuch bill mat karo" hai, result number 0 hai. Negative quantity ka iraada "yeh call galat hai" hai, result `IllegalArgumentException` hai jiska message `qty` hai. Dono iraade ek `if` mein nahi milne chahiye, warna legal khaali bill error ban jaayega.

```java QtyIntentAnswer.java run
public class QtyIntentAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        System.out.println(total(10, 0));
        try {
            total(25, -1);
            System.out.println("no-throw");
        } catch (IllegalArgumentException ex) {
            // Negative qty is rejected. Zero qty is a real bill of nothing.
            System.out.println(ex.getClass().getSimpleName());
            System.out.println(ex.getMessage());
        }
    }
}
```

```output
0
IllegalArgumentException
qty
```
:::

3. Test private line ki jagah behaviour ko kyun pakadta hai?

:::answer
**Jawab:** Test behaviour ko pakadta hai, kyunki behaviour woh hai jo caller dekh sake: 25 guna 4 barabar 100. Private line yeh hai ki yeh version wahan kaise pahuncha. Line pakad loge to loop se multiply pe safai test ko laal kar degi, bill sahi rehte hue.

```java BehaviourHoldAnswer.java run
public class BehaviourHoldAnswer {
    static int byMultiply(int price, int qty) {
        return price * qty;
    }

    static int byAdd(int price, int qty) {
        int sum = 0;
        for (int i = 0; i < qty; i++) {
            sum = sum + price;
        }
        return sum;
    }

    public static void main(String[] args) {
        // Two private formulas, one visible result
        System.out.println(byMultiply(25, 4));
        System.out.println(byAdd(25, 4));
        System.out.println(byMultiply(10, 0));
        System.out.println(byAdd(10, 1));
    }
}
```

```output
100
100
0
10
```
:::

## Interview Q&A

:::qa
Abstract class aur interface mein farak kya hai?
---
Abstract class ek parent class hai. Uske paas fields, constructor, ordinary methods, aur abstract methods ho sakte hain. Aap uska object seedha nahi banate. Child class abstract methods ka body likhti hai.
:::

:::qa
Array ki length fixed kyun hoti hai?
---
Array ek object hai jiski memory ek block mein milti hai. Block ka size banate waqt decide hota hai. `length` usi object pe likh diya jaata hai, aur woh badalta nahi.
:::

:::qa
JDK, JRE, aur JVM mein farak kya hai?
---
JVM woh machine hai jo bytecode chalaati hai. JRE us runtime ka package hai: JVM plus libraries, taaki program chal sake. JDK usse bada hai: usme JRE hai aur `javac` compiler bhi hai.
:::

:::qa
List aur Set mein farak kya hai?
---
`List` order rakhti hai aur duplicate allow karti hai. `Playlist` mein `Asha` do baar hai, size 3 hai, aur `get(1)` `Raga` hai. Index 0 se shuru hota hai.
:::

:::qa
HashMap aur ArrayList mein farak kya hai?
---
ArrayList index se chalti hai. Pehli jagah 0 hai, uske baad 1. Same value do jagah ho sakti hai, aur `add` hamesha ek naya item lagata hai. HashMap key se chalti hai.
:::

:::qa
Comparable aur Comparator mein farak kya hai?
---
`Comparable` class ke andar hota hai. `compareTo` us class ka natural order hai. Ek class ek hi `compareTo` rakhti hai. `Collections.sort` bina extra rule ke usi ko use karta hai.
:::

:::qa
ExecutorService aur manually new Thread mein farak kya hai?
---
`new Thread` har task ke liye naya thread maangta hai. Banate waqt cost lagti hai, aur bahut threads machine ko thaka dete hain.
:::

:::qa
Design pattern class hoti hai ya naam?
---
Pattern ek naam hai ek shape ke liye. JDK mein `import java.util.Strategy` jaisa kuch nahi hai. Aap ordinary interface aur classes se shape likhte ho.
:::

:::qa
Encapsulation ka matlab kya hai?
---
Encapsulation data ko class ke andar rakhti hai aur bahar ko methods deti hai. `pin` private hai, isliye `main` use dot se nahi padh sakta.
:::

:::qa
Exception normal return se alag kaise hai?
---
Normal return woh number ya object hai jo method ne plan karke diya. `take(100, 40)` 60 deta hai. Exception us plan ko todti hai. `take(100, 140)` minus balance nahi deta.
:::

:::qa
Path aur file ke bytes mein farak kya hai?
---
`Path` location ka naam hai. `Path.of("note.txt")` object bana deta hai chahe disk pe file na ho. Bytes tab aate hain jab write safal ho. `readString` un bytes ko text banata hai.
:::

:::qa
Generics se type safe kaise rehti hai?
---
`Box<String>` compiler se kehta hai ki andar text hai. `get` `String` deta hai, `Object` nahi, aur aap khud cast nahi likhte. `Box<Integer>` mein text daalne ki koshish compile pe rukti hai.
:::

:::qa
Java 8 se beginner ko kaun se ideas pehle se yaad rakhne hain?
---
Lambda ek chhota behaviour hai jo aap method ko de sakte ho. Stream ek pipeline hai collection ke upar. `Optional` ek box hai jo value rakh sakta hai ya khali ho sakta hai.
:::

:::qa
Stack aur heap mein farak kya hai?
---
Stack har thread ki apni hoti hai. Method call ek frame rakhti hai. Parameters aur local variables us frame mein rehte hain. Method return karti hai to frame hatt jaata hai.
:::

:::qa
Lambda kis problem ko chhota karta hai?
---
Chhota behaviour, jaise "kya price 100 se badi hai", pehle ek poori class maangta tha agar kisi method ko woh rule object ki tarah chahiye tha. Lambda wahi rule ek expression mein likh deta hai.
:::

:::qa
Build tool kyun chahiye jab javac maujood hai?
---
`javac` ek file ko class bana deta hai. Library ka jar, uske jar, test ka alag classpath, aur final package, yeh sab aap har baar command mein likhoge to ek path galat hoga.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [JUnit 5 user guide](https://junit.org/junit5/docs/current/user-guide/)
2. [Mockito](https://site.mockito.org/)
3. [Assertions](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html)
4. [Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html)
5. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
6. [Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html)

---
title: JUnit & Mockito
slug: junit-mockito
section: java-core
description: A pure function, JUnit assertions, and a Mockito fake of a notifier.
tags: [junit, mockito, testing]
---

## Introduction

Program chal gaya, iska matlab har rule sahi hai, yeh wada nahi. Aaj `total(25, 4)` `100` hai. Kal koi line badal de aur negative quantity bhi number dene lage. Aapko woh galti tab dikhegi jab koi order bigad chuka hoga. Test ek chhota check hai jo aap baar baar chala sakte ho. Woh rule ko yaad rakhta hai, aapki yaad se tez.

Is chapter mein teen sawal hain. Test behaviour ko kyun pakadta hai, private line ko kyun nahi? JUnit ka `@Test`, `assertEquals`, aur `assertThrows` kya kehte hain? Mockito ek `Notifier` ka fake kaise banata hai, aur `verify` us baat ko kaise pakadta hai ki `send` hua?

Is page pe do running Java files hain. `PriceCalculator` happy path print karta hai: `100` aur `0`. `NotifyDemo` console pe `saved` likhta hai. JUnit aur Mockito ke samples `junit` fence mein hain. Woh is page pe compile nahi hote aur chalte nahi. Har Java file yahan akeli compile hoti hai, isliye test class doosri file ke type ko is builder se nahi bula sakti. Asli Maven project mein dono saath compile hote hain, test classpath pe JUnit aur Mockito ke saath.

Maven chapter ka `pom` JUnit Jupiter `5.11.0` ko `test` scope pe rakhta hai. Mockito ke liye usi scope pe Mockito Jupiter ki dependency chahiye. Bina un jars ke test file compile nahi hogi. Yahan jars nahi hain, isliye samples dikhaye gaye hain, chalaye nahi gaye. Pehle running program samjho. Phir test ko usi rule ki doosri kitaab samjho.

## 1. Why tests

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: price total ka test baar baar chalaye, taaki rule tootne pe pata chale.
en: Swiggy reruns a test of a price total so a broken rule shows up before a bad charge. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Price total check
subtitle: Jaise Swiggy price total ka test rakhe
nodes: Price | Qty | Total
captions: inputs | call | expected
pill: ok | rerunnable
step: 1. Rule likho | Chaar items ka total 100 rehna chahiye | focus: 0
step: 2. Dobara chalao | Test wahi result maangta hai | focus: 1
step: 3. Total | "Price total check" mein Total aakhri stop hai, Qty ke baad. Neeche likha "expected" batata hai ki is stop pe kya dekhna hai: Total ka matlab yahan expected hai. | focus: 2
:::

### 1.1 A check you can rerun

:::steps
title: A check you can rerun
subtitle: Jaise A check you can rerun ko chhote example se trace karo
nodes: main | 100 | total | +
captions: shuru | check | result | edge
pill: ok | trace
step: 1. main | Ek baar chala kar dekh lena ek experiment hai. | focus: 0
step: 2. 100 | Kal aap ke andar laga doge, phir se chalana yaad nahi rahega. | focus: 1
step: 3. total | Test us experiment ko file mein likh deta hai. | focus: 2
step: 4. + | Command saari files ko dobara chalati hai. | focus: 3
:::

Ek baar `main` chala kar `100` dekh lena ek experiment hai. Kal aap `total` ke andar `+` laga doge, phir se `main` chalana yaad nahi rahega. Test us experiment ko file mein likh deta hai. Command `mvn test` saari files ko dobara chalati hai. Jo rule toota, woh laal ho jaata hai. Jo rule zinda hai, woh hare rehta hai.

Test ka naam behaviour bole, method ka private naam nahi. `four items cost one hundred` padhte hi aap jaante ho kya pakda gaya hai. `test1` kuch nahi kehta. Jab test laal ho, naam hi pehli madad hai. Aap calculator kholte ho nahi. Aap padhte ho: chaar items ka total `100` rehna chahiye tha, ab nahi raha.

Test sasta hona chahiye. Network, database, aur aaj ki date test ko dheela aur jhootha bana dete hain. `total` ek pure function hai. Price aur quantity do, result bahar aata hai. Bahar ki duniya nahi badalti. Aise function ka test ek millisecond mein chalta hai aur kal bhi wahi result maangta hai. Is chapter ka pehla running program wahi function dikhata hai. `main` do safe calls print karti hai. Negative quantity `main` mein nahi hai, kyunki woh exception hai. Exception ka check test wale sample mein hai.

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

`25 * 4` `100` hai. `10 * 0` `0` hai. Zero quantity allowed hai. Result zero hai, exception nahi. Negative quantity alag iraada hai: woh number nahi, galti hai. `IllegalArgumentException` ka message `"qty"` hai. Running program us line tak jaata hi nahi. Isliye output mein stack trace nahi hai. Program khatam hota hai.

`total` package-private hai, `static` hai, aur kisi field ko nahi chhedta. Same package ki test class ise bula sakti hai. Public karna zaroori nahi, jab tak test doosre package mein na ho. Is chhoti misaal mein koi `package` line nahi hai. Default package mein calculator aur test saath reh sakte hain. Badi service mein dono ka package same rakho, ya method ko public banao agar woh sach mein API hai.

### 1.2 Test the behaviour not the private lines

Behaviour woh hai jo bahar se dikhe. `total(25, 4)` `100` deta hai. `total(25, -1)` exception deta hai. Yeh contract hai. Andar multiply likha hai ya koi aur hisaab, yeh tab tak test ka kaam nahi jab tak result wahi rahe. Kal aap implementation badloge, contract nahi. Test hare rehne chahiye.

Private line ko test karna ulta bandh hai. Aap `if` ke andar ki line number pakadte ho, phir koi naam sudhaarta hai, test laal ho jaata hai, aur behaviour sahi rehta hai. Aisa test dar banata hai. Log refactor chhod dete hain. Achha test dar nahi, contract pakadta hai. Private helper ko seedha mat bulao. Use public ya package behaviour ke through chhedo.

Quantity zero ek behaviour hai, bhool nahi. Kuch log sochte hain zero galat hai. Is function mein zero allowed hai aur result zero hai. Negative allowed nahi. Test dono iraadon ko alag rakhe to kal koi unhe ek `if` mein nahi mila dega. `main` zero dikhata hai. Test sample negative dikhata hai. Dono milkar contract poora karte hain.

Ek test ek baat pakde. `100` wala test exception ki baat mat kare. Exception wala test `100` ki baat mat kare. Jab ek laal ho, aapko pata ho kaun sa rule toota. Ek lambi test jo das `assert` kare, pehli failure pe ruk jaati hai aur baaki das rules chhup jaate hain. Chhoti tests sasti aur saaf hoti hain.

## 2. JUnit 5

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: jUnit se price total assert kare aur negative quantity pe exception maange.
en: Netflix asserts a price total with JUnit and expect an exception for a negative quantity. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Assert the total
subtitle: Jaise Netflix JUnit se total check kare
nodes: Expect | Call | Result
captions: wanted | total | pass or fail
pill: ok | expected first
step: 1. Equals | assertEquals pehle 100 maangta hai | focus: 0
step: 2. Throws | Negative quantity IllegalArgumentException deti hai | focus: 1
step: 3. Result | "Assert the total" mein Result aakhri stop hai, Call ke baad. Neeche likha "pass or fail" batata hai ki is stop pe kya dekhna hai: Result ka matlab yahan pass or fail hai. | focus: 2
:::

### 2.1 @Test and assertEquals

:::steps
title: @Test and assertEquals
subtitle: Jaise @Test and assertEquals ko chhote example se trace karo
nodes: @Test | void | main | mvn test
captions: shuru | check | result | edge
pill: ok | trace
step: 1. @Test | JUnit 5 woh library hai jo test methods dhundhti hai aur unhe chalati hai. | focus: 0
step: 2. void | method ke upar lagta hai. | focus: 1
step: 3. main | Runner us method ko bulata hai. | focus: 2
step: 4. mvn test | Method ka return hota hai. | focus: 3
:::

JUnit 5 woh library hai jo test methods dhundhti hai aur unhe chalati hai. `@Test` method ke upar lagta hai. Runner us method ko bulata hai. Method ka return `void` hota hai. Naam aapka hai. Koi `main` test class mein zaroori nahi. `mvn test` runner ko chalata hai, aap `java PriceCalculatorTest` nahi likhte.

`assertEquals` do values maangta hai. Pehla expected hai, doosra actual. `assertEquals(100, PriceCalculator.total(25, 4))` padho: ummeed `100`, jo function ne diya woh actual. Order ulta likhoge to failure ka message ulta lagega. Aadat bana lo: pehle woh number jo aap chahte ho, phir woh call jo program karta hai.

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

Class `public` nahi hai. JUnit 5 package-private class aur method ko chala leta hai. Do methods hain, dono pe `@Test` hai. Pehli method wahi call karti hai jo upar likhi hai: `assertEquals(100, PriceCalculator.total(25, 4))`. Agar function `99` de, to yeh test fail hota hai. Agar `100` de, to pass hota hai. Doosri method agle subsection ki hai. Dono ek hi sample mein hain, taaki aap ek test class ki poori shakal ek saath dekho.

Yeh code `PriceCalculator` ko naam se bulata hai. Woh class doosri file mein hai. Maven unhe ek saath compile karta hai. Is page ka Java builder nahi karta, isliye yeh fence `java` nahi hai. Koi doosri running file calculator ko nahi bulati. `PriceCalculator.java` akeli hai aur sirf apna `main` chalati hai.

### 2.2 assertThrows

`assertThrows` tab pass hota hai jab diya hua code diya hua exception phenke. Pehla argument class hai, `IllegalArgumentException.class`. Doosra argument woh kaam hai, yahan ek lambda: `PriceCalculator.total(25, -1)`. Quantity `-1` hai. Function `if` mein jaata hai aur exception phenkta hai. Test hare hota hai.

Agar function exception na phenke aur koi number de de, to test laal hota hai. Agar koi doosri exception aaye, jaise `NullPointerException`, to test laal hota hai. Type match honi chahiye. Message `"qty"` is sample mein check nahi ho raha. `assertThrows` type pakadta hai. Message alag se assert kar sakte ho, jab message contract ka hissa ho. Abhi type kaafi hai: negative quantity `IllegalArgumentException` hai.

Lambda `() -> ...` Java 8 wala chhota function hai. JUnit use tab chalata hai jab woh taiyaar ho. Exception uske andar aati hai, test method ke seedha flow mein nahi. Isliye test method khud crash nahi hoti. Runner exception ko pakad kar type milata hai. Aap `try/catch` se bhi yeh likh sakte ho. `assertThrows` us try ko ek line mein rakhta hai aur bhool kam karta hai. Bhool yeh hota hai ki aap catch karna bhool jao aur test galat tareeke se pass ho jaaye.

Zero ko is test mein mat daalna. `total(10, 0)` exception nahi deta. Woh `0` deta hai, jo `main` ne dikhaya. Negative aur zero ko ek test mein jod doge to iraada dhundhla ho jaayega. Alag method, alag naam. `negativeQtyIsRejected` sirf `-1` dekhta hai.

## 3. Mockito

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: test mein notifier ka fake banaye aur verify kare ki send hua.
en: IRCTC fakes a notifier in a test and verify that send was called. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Fake notifier
subtitle: Jaise IRCTC notifier ka fake banaye
nodes: Fake | Send | Verify
captions: mock | saved | call happened
pill: ok | no real send
step: 1. Fake banao | mock Notifier console pe print nahi karta | focus: 0
step: 3. Verify | send saved ek baar hua ya test fail | focus: 2
step: 2. Send | "Fake notifier" mein Send Fake aur Verify ke beech hai. Neeche likha "saved" batata hai ki is stop pe kya dekhna hai: Send ka matlab yahan saved hai. | focus: 1
:::

### 3.1 A fake collaborator

:::steps
title: A fake collaborator
subtitle: Jaise A fake collaborator ko chhote example se trace karo
nodes: PriceCalculator | NotifyDemo | Notifier | send
captions: shuru | check | result | edge
pill: ok | trace
step: 1. PriceCalculator | Use kisi aur object ki zaroorat nahi. | focus: 0
step: 2. NotifyDemo | Use ek chahiye jo message le jaaye. | focus: 1
step: 3. Notifier | Asli duniya mein woh email ho sakta hai. | focus: 2
step: 4. send | Test mein email nahi bhejni. | focus: 3
:::

`PriceCalculator` akela tha. Use kisi aur object ki zaroorat nahi. `NotifyDemo` akela nahi hai. Use ek `Notifier` chahiye jo message le jaaye. Asli duniya mein woh email ho sakta hai. Test mein email nahi bhejni. Aap ek fake chahte ho jo call yaad rakhe aur bahar kuch na kare.

Interface yahi madad karta hai. `Notifier` sirf `send` kehta hai. `ConsoleNotifier` print karta hai. Test mein aap doosri implementation de sakte ho. Haath se bhi fake likh sakte ho: ek class jo last message ek field mein rakh le. Mockito wahi fake generator hai. `Mockito.mock(Notifier.class)` ek object deta hai jo `Notifier` ki tarah dikhta hai. `send` void hai, isliye fake default pe kuch nahi karta. Koi print nahi, koi mail nahi.

Pehle asli notifier dekho, taaki fake ka farak saaf ho. `ConsoleNotifier` `println` karta hai. Output `saved` hai. Yeh production jaisa chhota raasta hai. Test is print ko padh kar pass-fail decide nahi karega. Print badal jaata hai, space badal jaata hai, test toot jaata hai, aur rule wahi rehta hai. Fake behtar hai: aap puchte ho "kya `send` hua", console ki spelling nahi.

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

`saved` console pe hai kyunki `ConsoleNotifier` print karta hai. Interface khud print nahi karta. Jo object variable mein hai, wahi karta hai. Mockito wahi variable mein fake rakhta hai. `main` ko farak nahi padta, jab tak type `Notifier` hai. Yahi wajah hai ki collaborator interface ke peeche ho. Concrete class ko test ke andar `new` karna email aur print ko test se chipka deta hai.

`Notifier` aur `ConsoleNotifier` isi file mein hain, public class `NotifyDemo` hai. Test sample inhe naam se bulata hai. Woh sample `junit` fence mein hai, isliye is page pe compile nahi hota. Maven project mein `NotifyDemo.java` main mein hoga aur test file test folder mein. Dono default package ho to package-private interface test ko dikhega. Alag package ho to interface `public` hona chahiye. Chhoti misaal default package pe rehti hai.

### 3.2 when and verify

:::steps
title: when and verify
subtitle: Jaise when and verify ko chhote example se trace karo
nodes: when(...).thenReturn(...) | send | thenReturn | doNothing().when(notifier).s
captions: shuru | check | result | edge
pill: ok | trace
step: 1. when(...).thenReturn(...) | tab chahiye jab method koi value deti hai aur aap woh value fake se chahte ho. | focus: 0
step: 2. send | Return karne ko kuch nahi hai. | focus: 1
step: 3. thenReturn | Void method pe fake pehle se kuch nahi karta. | focus: 2
step: 4. doNothing().when(notifier).s | usi default ko likh kar dikhata hai. | focus: 3
:::

`when(...).thenReturn(...)` tab chahiye jab method koi value deti hai aur aap woh value fake se chahte ho. `send` void hai. Return karne ko kuch nahi hai. Isliye `thenReturn` yahan nahi hai. Void method pe fake pehle se kuch nahi karta. `doNothing().when(notifier).send("saved")` usi default ko likh kar dikhata hai. Likhna zaroori nahi, lekin padhte waqt saaf hai: is call pe koi asar nahi.

Asar check `verify` karta hai. `verify(notifier).send("saved")` kehta hai: fake pe `send` ek baar `"saved"` ke saath hua, nahi to test fail. Aap behaviour pakad rahe ho. "Save ke baad notifier ko yahi message mila." Console ki line nahi.

Neeche ek chhota method `save` hai. Woh test class ke andar hai, production ki doosri Java file nahi. Is page pe doosri `.java` file `Notifier` ko nahi bula sakti, kyunki har Java file akeli compile hoti hai. Isliye chhota method usi sample mein hai jo chalta nahi. Asli project mein `save` aapki service mein hoga aur test use bulaega. Shape wahi rahegi: fake banao, method bulao, `verify` karo.

Yeh sample bhi is page pe run nahi hota. Iske imports `org.junit` aur `org.mockito` ke hain. Dono test dependency hain. JUnit Jupiter Maven wale `pom` mein thi. Mockito ke liye `org.mockito:mockito-junit-jupiter` ko bhi `test` scope pe rakhna hota hai. Version team ke BOM ya ek release number se aata hai. Yahan number andaza nahi lagaya gaya, taaki galat version na likh doon. Point yeh hai: bina test jar ke yeh file compile nahi hogi, aur is chapter ka builder use compile karta bhi nahi.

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

`Mockito.mock` fake banata hai. `doNothing` void call ko khali rakhta hai. `save` us fake pe `send("saved")` bulata hai. `verify` usi call ko dhundhta hai. Agar `save` message `"ok"` bheje, to `verify` fail hoga. Agar `save` `send` bulana bhool jaaye, to bhi fail hoga. Yahi test ka kaam hai. Print `saved` is sample mein nahi aata, kyunki fake console nahi hai.

`when` yahan `doNothing().when` ke roop mein hai, `thenReturn` ke roop mein nahi. Value wale method pe aap `when(repo.find()).thenReturn(order)` likhoge. Void pe `thenReturn` likhne ki jagah nahi. Agar default "kuch nahi" kaafi hai, to `doNothing` ki line hata sakte ho aur seedha `save` ke baad `verify` rakh sakte ho. Dono honest hain. Sample line ko dikhata hai, taaki aap use pehchaan lo.

> Yaad rakho: test behaviour pakadta hai. `assertEquals` mein pehle expected, phir actual. `assertThrows` exception ka type pakadta hai. Void fake pe `thenReturn` nahi hota. `verify` batata hai ki `send("saved")` hua. JUnit aur Mockito ke samples is page pe chalte nahi. Unhe Maven ki test dependency chahiye.

## Summary

- **1. Why tests.** Ek baar `main` chala kar `100` dekh lena ek experiment hai.
- **2. JUnit 5.** JUnit 5 woh library hai jo test methods dhundhti hai aur unhe chalati hai.
- **3. Mockito.** Use ek `Notifier` chahiye jo message le jaaye.
- test behaviour pakadta hai. `assertEquals` mein pehle expected, phir actual. `assertThrows` exception ka type pakadta hai. Void fake pe `thenReturn` nahi hota. `verify` batata hai ki `send("saved")` hua. JUnit aur Mockito ke samples is page pe chalte nahi. Unhe Maven ki test dependency chahiye.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `PriceCalculator` ki `main` `100` aur `0` kyun print karti hai, exception kyun nahi?

:::answer
**Jawab:** `PriceCalculator` ki `main` `100` aur `0` isliye print karti hai kyunki `total(25, 4)` `25 * 4` hai aur `total(10, 0)` `10 * 0` hai. Dono quantity negative nahi, isliye `qty < 0` wali branch throw nahi karti aur stack trace nahi aata.

`total` legal quantity pe `int` deta hai. `IllegalArgumentException` tab hi aata hai jab `qty` 0 se neeche ho. `main` usi side pe rehti hai jo legal hai.

`total(25, 4)` `4 < 0` check karta hai, jo false hai, multiply karta hai, pehli line `100`. `total(10, 0)` `0 < 0` check karta hai, jo false hai, multiply karta hai, doosri line `0`. Zero allowed hai. Message `"qty"` is path pe banta hi nahi.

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

**Edges:** Ek item, `total(25, 1)`, `25` likhega. Khaali bill zero quantity hai, exception nahi, `0`. `int` quantity `null` nahi ho sakti. Had `qty < 0` hai, aur `main` use paar nahi karti.
:::

2. Zero quantity aur negative quantity ka iraada alag kaise hai?

:::answer
**Jawab:** Zero quantity ka iraada "kuch bill mat karo" hai, result number 0 hai. Negative quantity ka iraada "yeh call galat hai" hai, result `IllegalArgumentException` hai jiska message `qty` hai. Dono iraade ek `if` mein nahi milne chahiye, warna legal khaali bill error ban jaayega.

Jo check dono iraadon ko ek method mein band kare, woh chhupa deta hai kaun sa rule toota. Zero product hai. Negative rejection hai.

`total(10, 0)` 0 deta hai, pehli line wahi hai. `total(25, -1)` `qty < 0` mein jaata hai aur throw karta hai. Catch `IllegalArgumentException` likhta hai, phir `qty`. `no-throw` print nahi hota. Zero guard mein gaya hi nahi. Negative product return nahi karta.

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

Agli fence wahi alag iraada do tests ki shakal mein hai. Yeh yahan nahi chalti. Is page ka compiler plain Java chalata hai, JUnit test dependency hai.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class QtyIntentSnippet {
    @org.junit.jupiter.api.Test
    void zeroIsANumber() {
        assertEquals(0, PriceCalculator.total(10, 0));
    }

    @org.junit.jupiter.api.Test
    void negativeIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, -1));
    }
}
```

**Edges:** Ek ordinary item product rehta hai. Zero khaali quantity hai aur 0 rehta hai. `int` `null` nahi hota. Had `qty < 0` hai. Zero ko usi branch mein daal doge to legal bill exception ban jaayega.
:::

3. Test private line ki jagah behaviour ko kyun pakadta hai?

:::answer
**Jawab:** Test behaviour ko pakadta hai, kyunki behaviour woh hai jo caller dekh sake: 25 guna 4 barabar 100. Private line yeh hai ki yeh version wahan kaise pahuncha. Line pakad loge to loop se multiply pe safai test ko laal kar degi, bill sahi rehte hue.

Contract dikhta hua result hai. Private formula use poora karne ka ek tareeka hai. Caller aur test contract baantte hain, formula nahi.

`byMultiply(25, 4)` `25 * 4` hai aur `100` likhta hai. `byAdd(25, 4)` 25 ko chaar baar jodta hai aur `100` likhta hai. Formula alag hain. Dikhta result nahi. `byMultiply(10, 0)` `0` likhta hai. `byAdd(10, 1)` `10` likhta hai. 100 wala test dono formula pe green rehta hai. Jo test loop ki ginti pakde, woh `byMultiply` pe fail hoga, bill ke bina badle.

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

Agli fence 100 ko pakadti hai, loop ka zikr nahi karti. Yeh yahan nahi chalti.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;

class BehaviourSnippet {
    @org.junit.jupiter.api.Test
    void priceTimesQty() {
        // Lock the result, not the private formula
        assertEquals(100, PriceCalculator.total(25, 4));
    }
}
```

**Edges:** Zero quantity contract ka hissa hai aur dono formula 0 dete hain. Ek item price deta hai, isliye `byAdd(10, 1)` `10` likhta hai. Is method ka koi `null` collaborator nahi. Had private helper ki line count assert karna hai: agla rename sahi result ko toota dikha dega.
:::

4. `assertEquals` ke pehle argument ko expected kyun kehte hain?

:::answer
**Jawab:** `assertEquals` ke pehle argument ko expected isliye kehte hain kyunki woh value hai jo aap chahte the. Doosra argument actual hai, jo code ne diya. Failure ka text expected versus actual likha jaata hai. Numbers ulta kar do to woh sentence galat side ko dosh dega.

Runner positions use karta hai. Naam `expected` aur `actual` tabhi padhne mein madad karte hain jab order wahi rahe.

`expected` 100 hai. `actual` `25 * 4` hai, woh bhi 100. Lines `100`, `100`, aur `true`. `wrong` 99 hai. `expected == wrong` `false` likhta hai. JUnit failure mein wahi positions message ban jaati hain: 100 chahiye tha, 99 mila. Ulta likhoge to asli bug aise bayaan hoga jaise code ne woh number diya ho jo aap chahte the.

```java ExpectedFirstAnswer.java run
public class ExpectedFirstAnswer {
    public static void main(String[] args) {
        int expected = 100;
        int actual = 25 * 4;
        // The wanted value is named first so a failure can say expected versus actual
        System.out.println(expected);
        System.out.println(actual);
        System.out.println(expected == actual);
        int wrong = 99;
        System.out.println(expected == wrong);
    }
}
```

```output
100
100
true
false
```

Agli fence 100 ko pehle slot mein rakhti hai. Yeh yahan nahi chalti.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;

class ExpectedFirstSnippet {
    @org.junit.jupiter.api.Test
    void wantedThenActual() {
        assertEquals(100, PriceCalculator.total(25, 4));
    }
}
```

**Edges:** Barabar values pass hoti hain, chahe wanted 0 ho aur actual 0. Ek hatka hua actual 99 fail karta hai. Do `null` references alag overload use karte hain, yeh `int` wala case nahi. Had arguments ko ulta karna hai: test asli bug pe fail ho sakta hai aur use ulta bayaan kar sakta hai.
:::

5. `assertThrows` tab fail kab hota hai jab function koi number de de?

:::answer
**Jawab:** `assertThrows` tab fail hota hai jab function koi number de de, kyunki assertion tabhi pass hoti hai jab lambda diye hue type ko throw kare. Normal return ka matlab woh exception hui hi nahi, test laal ho jaata hai.

`assertThrows(type, lambda)` lambda chalata hai, exception pakadta hai, aur type milata hai. Exception na ho to failure. Doosra exception type bhi failure hai.

`total(25, 4)` 100 deta hai. Lines `100` aur `returned-number`. `total(10, 0)` 0 deta hai, woh bhi return hai, isliye zero ke gird `assertThrows` bhi isi tarah fail hoga. Negative call hi `IllegalArgumentException` phenkti hai. Kisi aur bug se `NullPointerException` aaye to woh assertion khush nahi hogi jo `IllegalArgumentException` maangti ho.

```java ThrowsFailAnswer.java run
public class ThrowsFailAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        int value = total(25, 4);
        // A returned number means the exception never happened
        System.out.println(value);
        System.out.println("returned-number");
        System.out.println(total(10, 0));
    }
}
```

```output
100
returned-number
0
```

Agli fence woh assertion hai jo laal hoti hai, kyunki call 100 deti hai. Yeh yahan nahi chalti.

```junit
import static org.junit.jupiter.api.Assertions.assertThrows;

class ThrowsFailSnippet {
    @org.junit.jupiter.api.Test
    void returnIsNotAThrow() {
        // Fails on purpose: total(25, 4) returns 100
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, 4));
    }
}
```

**Edges:** Jo throw milta hai, `total(25, -1)`, wahi pass wala case hai. Return hua 0 khaali quantity hai aur `assertThrows` ko phir bhi fail karta hai. `null` lambda test nahi hai. Had doosra exception type hai: kuch throw hua, test phir bhi fail, kyunki type nahi milta.
:::

6. `ConsoleNotifier` aur `Mockito.mock` dono `Notifier` hain. Test print ki jagah fake kyun chunta hai?

:::answer
**Jawab:** Test print ki jagah fake isliye chunta hai kyunki fake message wahan rakhta hai jahan assertion use padh sake. Console print side effect hai, insaan padh sakta hai, baad ki assertion screen kuredhe bina use nahi dekh sakti. `ConsoleNotifier` aur `Mockito.mock` dono `Notifier` ho sakte hain, isliye test ke neeche wale code ko farak nahi padta uske haath mein kaun sa object hai.

Fake test double hai, wahi interface, aur woh facts rakhta hai jo test check karega. `Mockito.mock` woh double banata hai. Haath se likha recorder wahi chhota kaam karta hai.

`RecordingNotifier.send` `last` store karta hai, print nahi karta. `send("saved")` `last` set karta hai. Lines `saved` aur `console-lines:0`. Console notifier `saved` screen pe likh deta aur equality check ke paas padhne ko kuch nahi chhodta.

```java FakeNotifierAnswer.java run
public class FakeNotifierAnswer {
    interface Notifier {
        void send(String message);
    }

    static final class RecordingNotifier implements Notifier {
        String last;

        public void send(String message) {
            last = message;
        }
    }

    public static void main(String[] args) {
        RecordingNotifier fake = new RecordingNotifier();
        // The fake stores the message. It does not print it.
        fake.send("saved");
        System.out.println(fake.last);
        System.out.println("console-lines:0");
    }
}
```

```output
saved
console-lines:0
```

Agli fence usi fake ki Mockito shakal hai. Yeh yahan nahi chalti. Mockito test dependency hai, JUnit ki tarah.

```junit
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class FakeNotifierSnippet {
    @org.junit.jupiter.api.Test
    void fakeRecordsTheSend() {
        Notifier notifier = mock(Notifier.class);
        notifier.send("saved");
        verify(notifier).send("saved");
    }
}
```

**Edges:** Koi `send` na ho to `last` `null` rehta hai, khaali case. Ek `send` ek string rakhta hai. Doosra `send` `last` ko overwrite kar deta hai jab tak calls ki ginti alag na rakho. Had asli console ke against assert karna hai: test side effect padhne lagta hai, message check karne ki jagah.
:::

7. `send` void hai to `when(...).thenReturn` kyun nahi chahiye, aur `verify` kya pakadta hai?

:::answer
**Jawab:** `send` void hai, isliye `when(...).thenReturn` nahi chahiye. Fake karne ko koi value hai hi nahi. `verify` pakadta hai ki `send` us argument ke saath hua ya nahi. Void method pe mock pehle se kuch nahi karta, return stub karne ki zaroorat nahi.

`thenReturn` us method ke liye value deta hai jo value return karti hai. `doNothing().when(notifier).send("saved")` sirf wahi default likh kar dikhata hai. `verify(notifier).send("saved")` test ko tab fail karta hai jab woh call us text ke saath na hui ho.

Recorder ka `send` `calls` mein 1 jodta hai aur `last` store karta hai. Ek `send("saved")` chalta hai. Lines `1` aur `saved`. Stub karne ko return nahi. `"saved"` ki check is call se milti hai. `"ok"` ki check, ya aisa save jo `send` bhool jaaye, fail hogi.

```java VerifyVoidAnswer.java run
public class VerifyVoidAnswer {
    interface Notifier {
        void send(String message);
    }

    static final class RecordingNotifier implements Notifier {
        int calls;
        String last;

        public void send(String message) {
            calls = calls + 1;
            last = message;
        }
    }

    public static void main(String[] args) {
        RecordingNotifier fake = new RecordingNotifier();
        fake.send("saved");
        // send returns nothing, so the check is the recorded call, not a return value
        System.out.println(fake.calls);
        System.out.println(fake.last);
    }
}
```

```output
1
saved
```

Agli fence void `send` pe `verify` hai. `thenReturn` nahi hai. Yeh yahan nahi chalti.

```junit
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class VerifyVoidSnippet {
    @org.junit.jupiter.api.Test
    void voidSendIsVerified() {
        Notifier notifier = mock(Notifier.class);
        notifier.send("saved");
        verify(notifier).send("saved");
    }
}
```

**Edges:** Zero calls `verify` ko fail karti hain. Ek galat message bhi fail karta hai. `null` message alag argument hai, `"saved"` se nahi milta. Had woh method hai jo value return kare: `thenReturn` wahin lagta hai. `void` pe check `verify` hai.
:::

## Assignment

Apni notebook mein, ya ek alag Maven test folder mein, `total` ke liye do checks likho. Pehla: `assertEquals(100, PriceCalculator.total(25, 4))`. Doosra: quantity `-1` pe `assertThrows` se `IllegalArgumentException`. Class ka naam `PriceCalculatorTest` rakh sakte ho. Use is chapter ki running Java file mat banana. Yahan woh `junit` sample pehle se dikha hai, chalta nahi.

Agar aap Maven use kar rahe ho, to `junit-jupiter` `test` scope pe ho, file `src/test/java` mein ho, aur `mvn test` chalao. Is page ka builder us test ko nahi chalayega.

Rules:

- `PriceCalculator.java` ko test se link karne wali doosri public running file is assignment ke jawab mein chapter ke andar mat jodna. Apna kaam apne project folder mein rakho.
- Expected pehle likho, actual baad mein.
- Zero quantity ko exception mat bana dena. `total(10, 0)` ka result `0` hai.
- Mockito is assignment mein zaroori nahi. Pehle assertion haath se likho.
- Test ka naam behaviour bole, `test1` nahi.

Bonus: ek chhota `save` jaisa method apne project mein likho jo `Notifier` le. Test mein `Mockito.mock` se fake do, `send("saved")` bulao, aur `verify` karo. `thenReturn` mat likho, kyunki method void hai. Mockito ki test dependency lagani hogi. Woh bonus tab karna jab JUnit wala pehla test hare ho chuka ho.

## Q&A

:::qa
Unit test ek baar main chalane se behtar kyun hai?
---
`main` ek experiment hai. Aap use kal bhool jaate ho. Test file mein rehta hai. `mvn test` use har badlaav pe chala sakti hai. Jo rule toota, woh laal hota hai, chahe aapne `println` na dekha ho.

`PriceCalculator` ka `main` sirf happy path dikhata hai, `100` aur `0`. Negative quantity ka rule test mein rehta hai. Dono jagah ek hi function hai. `main` insaan ke dekhne ke liye hai. Test machine ke dobara chalane ke liye hai.
:::

:::qa
Behaviour test aur private line test mein farak kya hai?
---
Behaviour woh result hai jo bahar se dikhe. `total(25, 4)` `100` hai. `total(25, -1)` `IllegalArgumentException` hai. Andar multiply hai ya koi aur hisaab, yeh tab tak test ko nahi chhedna chahiye jab tak result same rahe. Aap implementation badal sako, test hare rahe.

Private line ya line number pakadoge to naam sudharte hi test laal hoga, jabki user ko wahi `100` mil raha hoga. Aisa test refactor rokta hai. Chhota test ek behaviour pakde. `100` alag method, negative alag method. Pehli failure ka naam hi bata de kaun sa rule toota.
:::

:::qa
assertEquals ka order kyun expected pehle hai?
---
`assertEquals(100, PriceCalculator.total(25, 4))` padho: ummeed `100` hai, function jo deta hai woh actual hai. JUnit ka message isi order pe banta hai. Ulta likhoge to laal test yeh kahega ki ummeed woh thi jo asal mein function ne di, aur dimaag ulajh jaayega.

Aadat chhoti hai aur har test mein kaam aati hai. Pehle woh number jo contract kehta hai. Phir woh call jo code karta hai. `fourItemsCostOneHundred` yahi ek line hai. Pass ka matlab function ne `100` diya. Fail ka matlab contract toota.
:::

:::qa
assertThrows negative quantity ko kaise pakadta hai?
---
`assertThrows` pehle exception ki class leta hai, phir woh kaam jo chalna hai. Lambda `PriceCalculator.total(25, -1)` bulati hai. Function `qty < 0` dekh kar `IllegalArgumentException` phenkta hai. Type mil jaaye to test pass hota hai.

Agar function number de de, ya koi doosri exception aaye, to test fail hota hai. Zero quantity yahan nahi aati, kyunki `total(10, 0)` exception nahi deta, `0` deta hai. Message `"qty"` is sample ka zaroori check nahi. Type contract hai. `try/catch` se bhi yeh likh sakte ho. `assertThrows` bhool kam karta hai, khaas kar woh bhool jab exception aaya hi nahi aur aapne use ignore kar diya.
:::

:::qa
Mockito mock ConsoleNotifier se alag kya karta hai?
---
`ConsoleNotifier` message print karta hai. `NotifyDemo` isliye `saved` likhta hai. Test ko print padhna padega. Space badla, test toota, rule wahi raha. `Mockito.mock(Notifier.class)` ek fake deta hai jo `Notifier` ki tarah dikhta hai aur default pe kuch nahi karta. Koi mail nahi, koi line nahi.

Interface ki wajah se `save` ko farak nahi padta andar console hai ya fake. Test fake deta hai. Production `main` console deta hai. Dono `send` bulate hain. Test us call ko `verify` se pakadta hai, `System.out` se nahi.
:::

:::qa
Void method pe when aur verify kaise bante hain?
---
`when(...).thenReturn(...)` tab hai jab fake ko koi value deni hai. `send` void hai, isliye return karne ko kuch nahi. Fake pehle se kuch nahi karta. `doNothing().when(notifier).send("saved")` usi baat ko likh kar dikhata hai. Line hatao to bhi void fake khali rehta hai.

`verify(notifier).send("saved")` check hai. `save` ke baad yeh maangta hai ki fake pe wahi call hui. Message alag hua ya call hui hi nahi, to test fail hota hai. Sample is page pe nahi chalta. Use JUnit aur Mockito ki test dependency chahiye, wahi scope jo production jar mein nahi jaata.
:::

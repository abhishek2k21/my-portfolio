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
name: PhonePe
hi: Ek system jaise PhonePe price total ka test baar baar chalaye, taaki rule tootne pe pata chale. Yeh PhonePe ka private test suite nahi hai.
en: A system like PhonePe could rerun a test of a price total so a broken rule shows up before a bad charge. This is not PhonePe's private test suite.
:::

:::steps
title: Price total check
subtitle: Jaise PhonePe price total ka test rakhe
nodes: Price | Qty | Total
captions: inputs | call | expected
pill: ok | rerunnable
step: 1. Rule likho | Chaar items ka total 100 rehna chahiye | focus: 0
step: 2. Dobara chalao | Test wahi result maangta hai | focus: 1
step: 3. Total | Yeh node Total hai. Picture mein iska kaam expected hai. | focus: 2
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
name: PhonePe
hi: Ek system jaise PhonePe JUnit se price total assert kare aur negative quantity pe exception maange. Yeh PhonePe ka private assertion nahi hai.
en: A system like PhonePe could assert a price total with JUnit and expect an exception for a negative quantity. This is not a private PhonePe assertion.
:::

:::steps
title: Assert the total
subtitle: Jaise PhonePe JUnit se total check kare
nodes: Expect | Call | Result
captions: wanted | total | pass or fail
pill: ok | expected first
step: 1. Equals | assertEquals pehle 100 maangta hai | focus: 0
step: 2. Throws | Negative quantity IllegalArgumentException deti hai | focus: 1
step: 3. Result | Yeh node Result hai. Picture mein iska kaam pass or fail hai. | focus: 2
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
name: PhonePe
hi: Ek system jaise PhonePe test mein notifier ka fake banaye aur verify kare ki send hua. Yeh PhonePe ka private mock nahi hai.
en: A system like PhonePe could fake a notifier in a test and verify that send was called. This is not PhonePe's private mock.
:::

:::steps
title: Fake notifier
subtitle: Jaise PhonePe notifier ka fake banaye
nodes: Fake | Send | Verify
captions: mock | saved | call happened
pill: ok | no real send
step: 1. Fake banao | mock Notifier console pe print nahi karta | focus: 0
step: 2. Verify | send saved ek baar hua ya test fail | focus: 2
step: 3. Send | Yeh node Send hai. Picture mein iska kaam saved hai. | focus: 1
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
`PriceCalculator`, `main`, `100`, `0` se shuru karo. Network, database, aur aaj ki date test ko dheela aur jhootha bana dete hain. Price aur quantity do, result bahar aata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Zero quantity aur negative quantity ka iraada alag kaise hai?

:::answer
Sawal ke sample se shuru karo. Negative quantity alag iraada hai: woh number nahi, galti hai. `IllegalArgumentException` ka message `"qty"` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Test private line ki jagah behaviour ko kyun pakadta hai?

:::answer
Sawal ke sample se shuru karo. Test behaviour ko kyun pakadta hai, private line ko kyun nahi? JUnit ka `@Test`, `assertEquals`, aur `assertThrows` kya kehte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `assertEquals` ke pehle argument ko expected kyun kehte hain?

:::answer
`assertEquals` se shuru karo. Test behaviour ko kyun pakadta hai, private line ko kyun nahi? JUnit ka `@Test`, `assertEquals`, aur `assertThrows` kya kehte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `assertThrows` tab fail kab hota hai jab function koi number de de?

:::answer
`assertThrows` se shuru karo. Agar function exception na phenke aur koi number de de, to test laal hota hai. Agar koi doosri exception aaye, jaise `NullPointerException`, to test laal hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `ConsoleNotifier` aur `Mockito.mock` dono `Notifier` hain. Test print ki jagah fake kyun chunta hai?

:::answer
`ConsoleNotifier`, `Mockito.mock`, `Notifier` se shuru karo. Test mein aap doosri implementation de sakte ho. Haath se bhi fake likh sakte ho: ek class jo last message ek field mein rakh le. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `send` void hai to `when(...).thenReturn` kyun nahi chahiye, aur `verify` kya pakadta hai?

:::answer
`send`, `when(...).thenReturn`, `verify` se shuru karo. `when(...).thenReturn(...)` tab chahiye jab method koi value deti hai aur aap woh value fake se chahte ho. Void method pe fake pehle se kuch nahi karta. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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

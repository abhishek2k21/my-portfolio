---
title: Exceptions
slug: exceptions
section: java-core
description: try, catch, throw, checked exceptions, aur unchecked exceptions.
tags: [exceptions, try, catch]
---

## Introduction

Exception ek aisi khabar hai jo method ke normal return ko beech mein kaat deti hai. Abhishek, `take` jab balance se zyada amount dekhta hai, to woh minus balance return nahi karta. Woh exception phenkta hai. Caller ya to use pakadta hai, ya program stack trace ke saath ruk jaata hai. Yeh ordinary `return` se alag rasta hai.

Is chapter mein teen hisse hain. Pehle exception kya hai, aur `Exception` aur `Error` alag kyun hain. Phir `try`, `catch`, aur `finally`. Ant mein `throw` aur `throws`, unchecked exception, checked exception, aur ek chhoti custom class. Beech mein ek rule baar baar aayega: khali `catch` se exception ko mat nigal jaana.

Backend mein yeh khabar hi payment ko safe rakhti hai. UPI se 140 nikalna jab balance 100 hai, to "ok" print hona jhoot hai. Card charge tab tak aage nahi badhna chahiye jab tak rule pass na ho. Exception us jhoot ko chup rehne nahi deta, bas tab, jab aap use pakad ke dikhao. Pakad ke khaali chhod doge to jhoot wapas aa jaata hai, bina line ke.

Programs ko pehle aankh se chalao. Kaun si line print hogi, kaun si skip hogi, yeh soch ke neeche ka output dekho. Jo line `throw` ke baad usi try mein hai, woh nahi chalegi.

## 1. What an exception is

:::company
name: Paytm
hi: Ek system jaise Paytm ka failed payment normal return ki jagah exception throw kar sakta hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could throw an exception when a payment fails instead of returning a normal number. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: A failed payment throws
subtitle: Jaise Paytm kam balance pe payment throw kare
nodes: balance | throw | catch
captions: 100 left | not enough | app handles
pill: warn | blocked
step: 1. Amount balance se bada | take exception phenkta hai | focus: 0
step: 2. App catch karti hai | ok skip hota hai aur blocked dikhta hai | focus: 2
step: 3. throw | Yeh node throw hai. Picture mein iska kaam not enough hai. | focus: 1
:::

### 1.1 Not a normal return

:::steps
title: Not a normal return
subtitle: Jaise Not a normal return ko chhote example se trace karo
nodes: take(100, 40) | take(100, 140) | -1 | throw
captions: shuru | check | result | edge
pill: ok | trace
step: 1. take(100, 40) | Normal return method ka planned jawab hai. | focus: 0
step: 2. take(100, 140) | 60 return karta hai, kyunki 100 mein se 40 nikal sakte hain. | focus: 1
step: 3. -1 | ke paas koi theek number nahi hai. | focus: 2
step: 4. throw | Minus 40 return karna yeh jhoot hoga ki nikaal liya. | focus: 3
:::

Normal return method ka planned jawab hai. `take(100, 40)` 60 return karta hai, kyunki 100 mein se 40 nikal sakte hain. `take(100, 140)` ke paas koi theek number nahi hai. Minus 40 return karna yeh jhoot hoga ki nikaal liya. Koi magic `-1` bhi caller bhool sakta hai. `throw` us raste ko band karke ek object upar bhejta hai.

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

Pehli call try ke bahar hai. 100 se 40 nikal ke 60 print hota hai. Doosri call try ke andar hai. Amount 140 balance se bada hai, isliye `throw` hota hai. `"ok"` wali line skip hoti hai. `catch` usi type ko pakadta hai aur `blocked` print karta hai. Message `"not enough"` object ke andar hai. Is catch ne use print nahi kiya. Usne caller ke liye ek stable word chuna. `ex.getMessage()` hota to `not enough` dikhta. Dono style theek hain, bas chup mat rehna.

Exception ko ordinary `if` ki jagah har line pe mat phenko. Amount bada hai, yeh ek if se pata chal jaata hai, aur phir throw us if ka natija hai. Yeh theek shape hai. Loop ke har step pe exception se control flow chalana padhai ke baad ki optimization ka sawal hai. Abhi itna kaafi hai: galat payment ko normal return mat banao.

Agar catch hata do aur `take(100, 140)` seedha chhod do, to program `blocked` nahi bolega. JVM stack trace print karegi: exception ka naam, message, aur kaun si line thi. Woh trace dushman nahi hai. Woh pata batati hai. Use padhna seekho. Pakad tab lo jab aap us case ka jawab jaante ho, jaise user ko `blocked` dikhana.

### 1.2 Exception versus Error

Dono ka parent `Throwable` hai. `Exception` woh cheez hai jise aapka program soch samajh kar pakad sakta hai. Galat amount, galat text, band file. `Error` woh cheez hai jo JVM ki haalat batati hai. `OutOfMemoryError` ya `StackOverflowError`. Inhe pakad ke business rule mat chalana. Memory khatam ho to ek catch se UPI payment theek nahi hota.

`Exception` ke neeche `RuntimeException` hai. `IllegalArgumentException` usi family mein hai. Ise unchecked kehte hain, kyunki compiler aapse `try` ya `throws` ki maang nahi karta. `NumberFormatException` bhi unchecked hai. Jo exception `Exception` ko extend kare aur `RuntimeException` ko na kare, woh checked hoti hai. Compiler uspe aapse wada maangta hai. Teesra section us wade ko code mein dikhata hai.

`catch (Exception ex)` har exception pakad leta hai, `Error` nahi, kyunki `Error` seedha `Throwable` pe jaata hai. Itna bada catch aksar galat hota hai. Usme `NullPointerException` bhi chhip jaati hai, jo asal mein aapki bug hai, user ki galat amount nahi. Jo type aap expect karte ho, wahi pakdo. `Withdraw` ne `IllegalArgumentException` pakda, poora `Exception` nahi.

`Throwable` ko catch karna aur bhi bada jaal hai, kyunki `Error` bhi usme aa jaati hai. Use chhod do. Aapko business ka rasta `Exception` se milta hai. JVM ki aakhri haalat `Error` se milti hai. Dono ko ek `catch` mein mat milaao.

## 2. try catch finally

:::company
name: Paytm
hi: Ek system jaise Paytm ka app failed payment ko catch karke user ko blocked dikha sakta hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could catch a failed payment and show the user that the payment was blocked. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: Catch what you expect
subtitle: Jaise Paytm sirf payment wali exception catch kare
nodes: try | catch | finally
captions: risky lines | expected type | cleanup
pill: warn | handled
step: 1. try throw ko ghere | Matching type wala catch hi chalta hai | focus: 0
step: 2. finally dono raaste pe | Resource band karo, khaali catch mat likho | focus: 2
step: 3. catch | Yeh node catch hai. Picture mein iska kaam expected type hai. | focus: 1
:::

### 2.1 catch the type you expect

:::steps
title: catch the type you expect
subtitle: Jaise catch the type you expect ko chhote example se trace karo
nodes: try | catch | ex | getMessage()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. try | un lines ko gher leta hai jahan se exception aa sakti hai. | focus: 0
step: 2. catch | us type ko naam deta hai. | focus: 1
step: 3. ex | Naam, jaise , us object ka variable hai. | focus: 2
step: 4. getMessage() | Uspe aur type ka naam milta hai. | focus: 3
:::

`try` un lines ko gher leta hai jahan se exception aa sakti hai. `catch` us type ko naam deta hai. Naam, jaise `ex`, us object ka variable hai. Uspe `getMessage()` aur type ka naam milta hai. Catch tabhi chalta hai jab try ke andar us type ki, ya uske child type ki, exception aaye. Koi exception na aaye to catch skip hota hai.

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

`Integer.parseInt` `String` ko `int` banata hai. `"21"` 21 hai. `"ab"` us format mein nahi hai. Catch us type ko expect karta hai, isliye program crash nahi hota. `-1` caller ke liye signal hai: yeh umar nahi hai. Asli umar kabhi `-1` nahi hoti, isliye signal alag dikhta hai. Agar valid value bhi negative ho sakti, to sentinel kharab hai. Tab throw behtar hai, jaisa `Withdraw` karta hai.

Form ka text galat ho to `-1` se page ek message dikha sakti hai. Paise ka balance galat ho to sentinel se kaam mat chalao. `take` ne throw kiya, taaki koi `-1` ko balance samajh ke aage na badhe. Dono programs jaan boojh ke alag hain. Galat text ek input ki galti hai. Zyada nikaalna ek rule ki galti hai jo chhupni nahi chahiye.

Catch ka type sakht rakho. `catch (Exception ex)` `NumberFormatException` ko bhi pakad lega aur kisi aur bug ko bhi. Phir aap `-1` de doge us bug pe bhi jise aap dekhna chahte the. Pehle socho kaun si exception is line se nikal sakti hai. `parseInt` se format wali nikal sakti hai. Wahi likho.

Ek se zyada catch ho sakte hain. Child type wala catch upar likho, parent neeche. Ulta likhoge to upar wala catch neeche wale ko kabhi mauka nahi dega, aur compiler unreachable catch bolega. Is chapter ke programs ko ek catch kaafi hai.

Khali catch exception nigal jaata hai.

```text
try {
    take(100, 140);
} catch (IllegalArgumentException ex) {
}
```

Yeh compile ho sakta hai. Program aage badhega jaise payment theek ho. Log khali rahega. Baad mein koi 140 wale case ko "kabhi hua hi nahi" samjhega. `Withdraw` ne `blocked` print kiya, isliye rukna dikhta hai. Kam se kam message log karo, ya exception ko aage throw karo. Khaali braces se exception ko mat kha jaana. Yeh is chapter ka sabse practical rule hai.

### 2.2 finally

`finally` woh block hai jo `try` ke baad chalta hai, chahe try safal raha ho, chahe catch chala ho, chahe exception aage ja rahi ho. Use saaf-safai ke liye rakho. File band karo, lock chhodo, connection wapas do. UPI ka socket khola hai to use dono raaston pe band karna hai: charge pass ho ya rule fail ho.

```text
try {
    openFile();
} catch (IOException ex) {
    System.out.println("read failed");
} finally {
    closeFile();
}
```

Yeh fragment idea dikhata hai. Is chapter ke teen programs `finally` use nahi karte, kyunki unka kaam print aur return se khatam ho jaata hai. Jab aap koi resource khologe, `finally` usko band karne ki jagah hai. `catch` ke andar close rakhoge to success path pe close bhool jayega. `try` ke aakhri line pe close rakhoge to throw us line ko skip kar dega. `finally` dono ke baad aata hai.

`finally` ke andar naya `return` mat rakho. Woh try ka return ya asli exception ko dhak sakta hai. Saaf karo, aur jawab try ya catch ko dene do. `System.exit` ya JVM ka crash `finally` ko mauka nahi deta. Ordinary exception aur ordinary return dono `finally` tak pahunchte hain.

Java mein `try-with-resources` nayi likhai hai jab resource `Closeable` ho. Parentheses mein resource khulte hain, aur band apne aap hota hai. File wale chapter mein woh form kaam aayega. Abhi `finally` ko naam se pehchaan lo: woh shared tail hai, jo success aur failure dono pe chalti hai. Use business ka doosra hisaab rakhne ke liye mat use karna. Band karo, hisaab try mein rakho.

## 3. throw and throws

:::company
name: Paytm
hi: Ek system jaise Paytm ka method throws se caller ko bata sakta hai ki payment fail ho sakti hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could put throws on a method so the caller knows the payment may fail. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: throw versus throws
subtitle: Jaise Paytm low balance ko checked exception banaye
nodes: throw | throws | LowBalance
captions: send now | method promise | custom type
pill: warn | low
step: 1. throw abhi object bheje | Method ki baaki return line nahi chalti | focus: 0
step: 2. throws signature pe hai | main catch kare warna compile rukta hai | focus: 1
step: 3. LowBalance | Yeh node LowBalance hai. Picture mein iska kaam custom type hai. | focus: 2
:::

### 3.1 Unchecked

:::steps
title: Unchecked
subtitle: Jaise Unchecked ko chhote example se trace karo
nodes: throw | throws | RuntimeException | IllegalArgumentException
captions: shuru | check | result | edge
pill: ok | trace
step: 1. throw | abhi exception banata aur bhejta hai. | focus: 0
step: 2. throws | method ke signature pe likha hota hai aur caller ko batata hai ki yeh method woh exception nikaal sakta hai. | focus: 1
step: 3. RuntimeException | Dono spelling paas mein hain. | focus: 2
step: 4. IllegalArgumentException | poore method ka wada hai. | focus: 3
:::

`throw` abhi exception banata aur bhejta hai. `throws` method ke signature pe likha hota hai aur caller ko batata hai ki yeh method woh exception nikaal sakta hai. Dono spelling paas mein hain. Kaam alag hai. `throw` ek line ka action hai. `throws` poore method ka wada hai.

Unchecked exception `RuntimeException` ki family hai. `IllegalArgumentException` unchecked hai. `Withdraw.take` pe `throws` nahi likha, aur `main` pehle call ko try mein bhi nahi daalta. Compiler naraz nahi hota. Doosri call ko humne khud try mein daala, kyunki hamein `blocked` print karna tha, compiler ne zabardasti nahi ki.

Unchecked ko programmer ki galti ya toote hue precondition pe use karte hain. Negative index, null jahan object zaroori ho, amount jo balance se bada ho agar aap use caller ki galti maante ho. Caller try likhe ya na likhe, code compile hota hai. Yeh chhota signature deta hai. Keemat yeh hai ki bhool jaoge to program rukega, compiler pehle nahi rokega.

`ReadAge` bhi unchecked ko pakadta hai. `parseInt` `throws` ki maang `parse` pe nahi karta. Humne phir bhi catch likha, kyunki `"ab"` ek expected kharab input hai, crash nahi. Expected kharab input aur unexpected bug mein farak rakho. Expected ko naam wale catch se pakdo. Unexpected ko khaali catch mein mat daalo.

Message ko kaam ka rakho. `"not enough"` padhne wale ko bataata hai rule kya toota. `"error"` ya `"exception"` bekaar message hai, kyunki type pehle se yeh keh raha hai ki yeh exception hai. User ko dikhane wala word alag ho sakta hai, jaise `blocked`. Log mein asli message rehna chahiye. Is program ne screen pe `blocked` chuna. Interview mein dono layers bol sakte ho: user ko stable line, log ko exception ka message.

### 3.2 Checked and a custom exception

:::steps
title: Checked and a custom exception
subtitle: Jaise Checked and a custom exception ko chhote example se trace karo
nodes: Exception | RuntimeException | throws | LowBalance
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Exception | Checked exception ko extend karti hai aur ko nahi. | focus: 0
step: 2. RuntimeException | Compiler caller se kehta hai: pakdo, ya apne mein likho. | focus: 1
step: 3. throws | try ke bina compile nahi hoga, jab tak khud na likhe. | focus: 2
step: 4. LowBalance | Expected output Pehli call yani 50 print karti hai. | focus: 3
:::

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

Pehli call `80 - 30` yani 50 print karti hai. Doosri call amount 90 dekhti hai, `throw new LowBalance("low")` karti hai. `super(message)` woh text exception ke andar rakh deta hai. `getMessage()` use lautata hai, isliye doosri line `low` hai. Doosri call ka koi number print nahi hota, kyunki throw us line se bahar aa jaata hai. Catch ke baad koi aur line nahi hai, isliye program khatam hota hai.

Custom class tab banao jab bana-banaaya type galat baat kare. `IllegalArgumentException` "argument kharab hai" kehta hai. `LowBalance` "balance kam hai" kehta hai. Naam hi document hai. Constructor mein `super(message)` bhoologe to `getMessage()` null dega, chahe aapne `"low"` socha ho. Parent ke paas message pahunchna chahiye.

Checked aur unchecked ka practical farak compiler ki zabardasti hai. `LowBalance` hatane pe `main` ka try hataya to compile rukega. `IllegalArgumentException` pe try hataya to compile chalega aur runtime pe trace aayega. Kai naye backend APIs business rules ko unchecked rakhte hain taaki signature har method pe `throws` se bhari na ho. `IOException` aur `SQLException` checked rehte hain, kyunki bahar ki duniya fail ho sakti hai. Interview mein definition yeh hai: checked ko declare ya catch karna padta hai, unchecked ko nahi.

Custom exception ko khaali catch mein mat daalna. `SafeWithdraw` message print karta hai. Print na karna ho to aage throw karo, taaki upar wala handler dekhe. Nigalne wala catch checked exception ko compiler ke liye "handle" dikhata hai aur insaan ke liye gayab kar deta hai. Compiler khush, payment dukhi. Aisa handle mat likho.

> Yaad rakho: throw normal return nahi hai. Jo exception expect karte ho usi ko catch karo, aur khaali catch se use mat niglo.

## Summary

- **1. What an exception is.** Normal return method ka planned jawab hai.
- **2. try catch finally.** `try` un lines ko gher leta hai jahan se exception aa sakti hai.
- **3. throw and throws.** `throw` abhi exception banata aur bhejta hai.
- throw normal return nahi hai. Jo exception expect karte ho usi ko catch karo, aur khaali catch se use mat niglo.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `take(100, 40)` 60 kyun deta hai, aur `take(100, 140)` ke baad `"ok"` print kyun nahi hota?

:::answer
`take(100, 40)`, `take(100, 140)`, `"ok"` se shuru karo. Pehli call `80 - 30` yani 50 print karti hai. Doosri call amount 90 dekhti hai, `throw new LowBalance("low")` karti hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `Exception` aur `Error` mein farak kya hai? `OutOfMemoryError` ko business catch mein kyun nahi rakhte?

:::answer
`Exception`, `Error`, `OutOfMemoryError` se shuru karo. `Exception` woh cheez hai jise aapka program soch samajh kar pakad sakta hai. `Error` woh cheez hai jo JVM ki haalat batati hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `ReadAge` `"ab"` pe `-1` kyun deta hai? Yeh sentinel kab kharab padega?

:::answer
`ReadAge`, `"ab"`, `-1` se shuru karo. Yahan exception ko `blocked` jaisa word nahi milta. Method ek sentinel `-1` return karta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. Khali `catch` compile ho sakta hai, phir bhi use galat kyun kehte hain?

:::answer
`catch` se shuru karo. Pehle exception kya hai, aur `Exception` aur `Error` alag kyun hain. Ant mein `throw` aur `throws`, unchecked exception, checked exception, aur ek chhoti custom class. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `throw` aur `throws` ka kaam alag kaise hai? `Withdraw.take` pe `throws` kyun nahi hai?

:::answer
`throw`, `throws`, `Withdraw.take`, `throws` se shuru karo. Form ka text galat ho to `-1` se page ek message dikha sakti hai. Paise ka balance galat ho to sentinel se kaam mat chalao. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `LowBalance` checked kyun hai? `main` try hata de to compile kyun rukega?

:::answer
`LowBalance`, `main` se shuru karo. Checked aur unchecked ka practical farak compiler ki zabardasti hai. `LowBalance` hatane pe `main` ka try hataya to compile rukega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `SafeWithdraw` ki doosri line `low` kahan se aati hai, `getMessage` ke bina wahi text kyun nahi milta?

:::answer
`SafeWithdraw`, `low`, `getMessage` se shuru karo. Pehli call `80 - 30` yani 50 print karti hai. Doosri call amount 90 dekhti hai, `throw new LowBalance("low")` karti hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`ChargeLimit.java` likho. Ek checked exception class banao, naam `LimitExceeded` rakho, jo `Exception` ko extend kare. Constructor ek message le aur `super` ko de. Ek method `charge` do jo balance, amount, aur mode ka naam le. Mode `"UPI"` ho to amount balance se bada hote hi `LimitExceeded` throw karo, message `"upi low"` rakho. Mode `"Card"` ho to amount balance se bada hone pe bhi ek alag message `"card low"` throw karo. Dono mein return tabhi ho jab amount balance ke andar ho: balance minus amount.

`main` mein try likho. Pehle UPI se `100` mein se `40` charge karke result print karo. Phir Card se `100` mein se `140` try karo. Catch mein `getMessage()` print karo. Khaali catch mat likhna. `finally` tabhi jodna jab koi saaf karne wali line ho. Sirf print ke liye finally ki zaroorat nahi.

Rules:

- `LimitExceeded` ko `RuntimeException` mat banana. Assignment checked exception ka hai, isliye method pe `throws` likhna padega.
- Jo type expect karte ho, catch mein wahi likho. `catch (Exception ex)` se kaam mat chalao.
- Message khali string mat rakho. Catch usi message ko dikhaye.
- Poora solution yahan nahi diya gaya. Naam, modes, aur behaviour upar hain.
- Program compile ho. Pass wali call number print kare. Fail wali call message print kare, aur uske baad koi jhoot wala success word na aaye.

## Q&A

:::qa
Exception normal return se alag kaise hai?
---
Normal return woh number ya object hai jo method ne plan karke diya. `take(100, 40)` 60 deta hai. Exception us plan ko todti hai. `take(100, 140)` minus balance nahi deta. Woh `IllegalArgumentException` throw karta hai, aur try ki agli line `"ok"` skip ho jaati hai. Catch `blocked` print karta hai.

Isliye galat payment ko ek ordinary number mat banao. Caller use sach samajh ke aage badha dega. Throw caller ko rokta hai, ya to catch ke zariye, ya stack trace ke zariye. Trace mein type, message, aur line number hota hai. Use padhna bhi handling ka hissa hai.
:::

:::qa
Exception aur Error mein kya farak hai?
---
Dono `Throwable` ke neeche hain. `Exception` aapke program ke rule aur input ki baat karti hai: kam balance, kharab text, band file. Inhe soch kar pakda ja sakta hai. `Error` JVM ki haalat hai, jaise memory khatam ya stack bhar jaana. Use ek business catch se theek nahi kiya jaata.

`catch (Exception ex)` `Error` ko nahi pakadta. `catch (Throwable ex)` pakad leta hai, aur yahi wajah hai ki use nahi likhna chahiye. Jo type aap expect karte ho, wahi catch karo. UPI ka low balance ek `Exception` hai. `OutOfMemoryError` usi catch mein nahi aani chahiye.
:::

:::qa
Checked aur unchecked exception ka farak kya hai?
---
Unchecked exception `RuntimeException` ki family hai. `IllegalArgumentException` aur `NumberFormatException` unchecked hain. Compiler `try` ya `throws` ki maang nahi karta. `Withdraw.take` bina `throws` ke compile hota hai. Aap catch tab likhte ho jab aapka jawab ho, jaise `blocked` ya `-1`.

Checked exception `Exception` ko extend karti hai aur `RuntimeException` ko nahi. `LowBalance` checked hai. `take` pe `throws LowBalance` hai, aur `main` use pakadta hai. Try hataoge to compile rukega, jab tak `main` khud throws na likhe. `IOException` bhi checked hoti hai. Naye business rules aksar unchecked hote hain. Bahar ki duniya ki failure aksar checked rehti hai.
:::

:::qa
Khali catch exception ko kaise nigal jaata hai?
---
Khaali braces wala catch compiler ko bolta hai ki exception handle ho gayi. Program agli line pe chala jaata hai. Na print, na log, na aage throw. `take(100, 140)` jaisa case gayab ho jaata hai. Baad mein lagta hai payment theek tha. Bug ka koi nishaan nahi bachta.

`Withdraw` catch `blocked` print karta hai. `SafeWithdraw` catch `low` print karta hai. `ReadAge` catch `-1` return karta hai, jo ek jaan boojh kar chuna signal hai. Teeno mein catch kuch karta hai. Khaali catch kuch nahi karta. Kam se kam message rakho, ya exception ko upar bhejo. Compiler ki khamoshi aur operator ki khamoshi ek nahi hain.
:::

:::qa
throw aur throws mein kya farak hai?
---
`throw` ek line hai jo exception ka object banati aur abhi bhejti hai. `throw new LowBalance("low")` usi waqt method se bahar nikal jaata hai. Uske baad ki return line nahi chalti. `throws` method ke naam ke baad likha hota hai. Woh caller ko batata hai ki yeh checked exception nikal sakti hai.

Unchecked pe `throws` likhna zaroori nahi, isliye `Withdraw.take` pe woh word nahi hai. Checked pe zaroori hai, isliye `SafeWithdraw.take` pe `throws LowBalance` hai. Spelling paas mein hai. Ek action hai, doosra signature ka wada hai. Dono ko ek dusre ki jagah mat likh dena.
:::

:::qa
finally kab chalta hai, aur usme return kyun nahi rakhte?
---
`finally` try ke baad chalta hai, chahe try safal ho, chahe catch chala ho, chahe exception aage ja rahi ho. File, lock, ya connection ko yahin band karte hain. Close ko sirf catch mein rakho ge to success pe woh bhool jayega. Close ko try ke aakhir mein rakho ge to throw use skip kar dega.

`finally` ke andar naya return asli return ya asli exception ko dhak sakta hai. Saaf karo, jawab try aur catch pe rehne do. `try-with-resources` baad mein isi saaf-safai ko chhota karega jab resource khud close hota ho. Is chapter ke teen programs ko finally ki zaroorat nahi, kyunki woh koi resource kholte nahi.
:::

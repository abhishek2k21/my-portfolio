---
title: Exceptions
slug: exceptions
section: java-core
description: Exception woh failure hai jise pakda ja sake. Checked failure declare honi chahiye. Unchecked ko zaroorat nahi. finally aur close phir bhi chalte hain.
tags: [exceptions, try, checked]
template: concept
---

## Why it matters

Agar koi fee method galat amount par `-1` return kare, toh har caller ko woh magic number yaad rakhna padta hai, aur kabhi na kabhi koi galti se us `-1` ko total mein jod dega. Lekin throw ki gayi failure galti se kabhi kisi total mein nahi judti: caller ko ya toh use handle karna padta hai, ya program ek tay jagah par ruk jata hai. Interview mein checked aur unchecked exceptions, `throw` aur `throws`, apni custom exception class, aur `finally` ya try-with-resources ke baare mein poocha jata hai taaki resources sahi se band hon. Asli job mein payment call negative amount ko ek naam wali failure ke saath mana karti hai, na ki aise sentinel number se jise agli line jod le.

## Definition

Exception ek aisa object hota hai jo batata hai ki koi operation fail ho gaya hai. English mein bhi ise exception hi kehte hain. `throw` use bhejta hai, `try` code ke block par nazar rakhta hai, `catch` ek type ki failure ko sambhalta hai, aur `finally` baad mein zaroor chalta hai—chahe `try` safal hua ho ya `catch` chala ho.

Chhota example: `pay(-5)` `BadFee` throw karta hai, `catch` block `negative` print karta hai, aur `finally` `done` print karta hai.

## How it works

### throw aur do parivaar

`throw new BadFee("negative")` likhte hi object banta hai aur method turant wahin ruk kar bahar aa jata hai—uske neeche ki lines nahi chaltin. Kyunki `BadFee extends Exception`, yeh ek checked exception hai: `pay` method ko `throws BadFee` likhna zaroori hai, aur caller ko ya toh ise catch karna hoga ya khud `throws` declare karna hoga. Compiler yeh rule zabardasti check karta hai aur bhoolne par code compile nahi hota, kyunki checked exception aisi failure hoti hai jise caller chupchaap ignore nahi kar sakta.

`BadSlot extends RuntimeException`, isliye yeh ek unchecked exception hai. `at` method ko `throws` likhne ki zaroorat nahi hai; caller chahe toh catch kar sakta hai, lekin compiler majboor nahi karta. Unchecked exceptions code ki apni galtiyon (bugs) ke liye hoti hain, jaise array ya shelf ke end ke baad ka index pass kar dena—wahan har line par `try-catch` lagane ke bajaye call karne wale bug ko theek karna chahiye. Checked exceptions un failures ke liye hoti hain jinka saamna ek zimmedar caller ko karna padta hai, jaise negative fee jaisa galat input.

Kabhi bhi `Exception` catch karke block ko khaali mat chhodiye. Khaali `catch` failure ki asli wajah ko nigal jata hai aur program aise aage badhta hai jaise sab theek ho. Hamare programs sabse chhote imaan daar handler ke roop mein `getMessage()` print karte hain; asli service us message ko record ya log karti hai, fenkti nahi.

| | checked | unchecked |
| --- | --- | --- |
| Kya hai | Failure jise caller saamna kare | Failure jo aksar bug hai |
| Syntax | `extends Exception`, aur `throws` | `extends RuntimeException`, `throws` zaroori nahi |
| Kab use karo | Galat input jo caller theek kar sake | Toota index ya null jo aap bhejte hi nahi |
| Speed ya memory | Object, sirf failure pe | Object, sirf failure pe |
| Common pitfall | Har method pe `throws Exception` | Khali catch jo use chhupa de |

Aapko kaun sa chunna chahiye? Negative fee ke liye checked exception lein kyunki caller ko faisla karna hoga, aur shelf ke baad wale index ke liye unchecked lein kyunki caller ko woh puchhna hi nahi chahiye tha. Programming ki galti ke liye checked exception mat banaiye, aur jab `throw` maujood ho toh magic return codes ka istemal band karein.

### finally aur close

`finally` block `try` ke baad chalta hai, aur agar `catch` chala ho toh uske baad bhi chalta hai. `FeeCheck` mein yeh `negative` ke baad `done` print karta hai. Ise aise kaam ke liye rakhein jo har haal mein hona chahiye, lekin iske andar se kabhi `return` mat karein—`finally` ka `return` `try` ya `catch` ke asli result ko chhupa deta hai.

Aisi cheezon ke liye jinhe band karna zaroori hai, try-with-resources sabse saaf tareeka hai. `try (Gate gate = new Gate())` likhne par block khatam hote hi `gate.close()` khud call ho jata hai, chahe block mein exception hi kyun na aaya ho. `Gate` `AutoCloseable` interface ko implement karta hai (jo humne interfaces chapter mein padha tha), isliye aapko sirf `close()` chalane ke liye alag se `finally` nahi likhna padta. Halanki `AutoCloseable` ka `close()` checked exception throw kar sakta hai, yahan wala `close()` aisa nahi karta, isliye `try` ko `catch` ki zaroorat nahi padti. Aage ke file chapter mein asli files isi tarah band hongi; yahan humne `Gate` liya hai taaki bina disk ke yeh mechanism saaf dikhe.

Yaad rahe ki library card bhari shelf par `false` return karta tha, jo tab bilkul sahi hai jab "nahi" ek normal jawab ho. `throw` tab use karein jab aage badhna jhoot ho—jaise negative fee accept kar lena—aur har `if` ko `try` mein mat lapetiye. Normal check par `false` return karna imaan daari hai, jabki khaali `catch` mein exception nigalna galti hai.

## Example

Negative fee. Dono lines guess karo, `finally` samet.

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

`pay(-5)` return se pehle throw karti hai. `println(pay(-5))` nahi chalta, isliye `-5` print nahi hota aur kisi cheez mein judta nahi. Catch `BadFee` se milta hai kyunki wahi type throw hui. `getMessage()` woh string hai jo `super` ko mili. `finally` catch ke baad `done` print karta hai. Catch hata do to yeh file compile nahi hogi, kyunki `BadFee` checked hai. Fix yeh catch hai, `-1` ka return nahi.

End ke baad ka index unchecked hai. Line guess karo.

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

`at` `throws` declare nahi karti. Compiler `main` ko bina try call karne deta hai. Yeh `main` phir bhi catch karti hai, isliye program rukne ki jagah message print karta hai. Woh catch chunav hai. Do slots ki shelf (index 0 aur 1) pe index 2 caller ka bug hai. Caller ko theek karna hamesha catch karne se behtar hai. Message se aap seekhte hue bug dekhte ho.

Gate khud band hoti hai. Dono lines guess karo.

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

`pass` pehle print hota hai. Block chhodte hi `close` chalti hai, isliye `closed` doosra hai. Aapne `finally` nahi likha. `try` ke baad parentheses resource hain. Agar `pass` throw karti, `close` phir bhi chalti, aur exception aage badhti. Yeh `pass` throw nahi karti. Is try ke around khali catch nigalna hota. Yahan catch nahi, kyunki safalta ko handler nahi chahiye.

Khud try karo. `pay(40)` usi try aur catch mein hai jo `FeeCheck` ka hai. Kya print hota hai? Kya `finally` phir bhi chalta hai?

:::answer
pay 40 return karti hai, isliye try 40 print karta hai. BadFee throw nahi hoti, isliye catch nahi chalta. finally phir bhi done print karta hai. Dono lines 40 aur done hain. finally sirf failure ke raaste ke liye nahi hai.
:::

## Common mistakes

- Buri fee pe `-1` return karna aur agli line ko use jodne dena.
- Catch karke kuch na karna, taaki failure gayab ho.
- Har method pe `throws Exception` taaki compiler chup rahe. Woh type likho jo aap sach mein throw karte ho.
- Index ke bug pe checked exception. Woh unchecked hai.
- `finally` ke andar `return`, jo try ka result chhupa deta hai.
- `close` sirf safalta pe call karna aur try ke throw pe chhod dena. Try-with-resources dono taraf band karta hai.

## Summary

- **throw.** Yeh method ko failure object ke saath chhodta hai. Caller ko normal return nahi milta.
- **checked.** `extends Exception` `throws` aur catch ya doosra `throws` majboor karta hai.
- **unchecked.** `extends RuntimeException` woh majboori nahi lagata. Tooti call ke liye use karo.
- **finally.** Yeh try aur catch ke baad chalta hai. Isse return mat karo.
- **close.** Try-with-resources block khatam hone pe `AutoCloseable` ka `close` call karta hai.

Aage `int` ko object ka roop milta hai. `Integer` null ho sakta hai. Do boxed values pe `==` do ints pe `==` jaisa sawal nahi. Woh cache wrapper chapter hai.

## Practice

1. `pay(-5)` message `negative` ke saath `BadFee` throw karti hai. Caller ke paas pehle program wala try, catch, aur finally hai. Lines kya hain?

:::answer
negative, phir done. pay return nahi karti, isliye -5 print nahi hota. Catch getMessage print karta hai. finally catch ke baad chalta hai. Catch hataane se compile nahi hota, kyunki BadFee checked hai. Khali catch compile ho jata aur negative shabd chhupa deta. Yahi nigalna hai.
:::

2. `at(2)` `BadSlot` throw karti hai, jo `RuntimeException` extend karti hai. `at` `throws` kyun chhod sakti hai? `SlotCheck` ka catch kya print karta hai?

:::answer
RuntimeException unchecked hai, isliye compiler throws ya catch pe majboor nahi karta. Catch optional hai aur yeh program use karta hai. Yeh past end print karta hai. Lambi marammat yeh hai ki at(2) us shelf pe na call karo jiska aakhri index 1 hai. Message se woh call dikhti hai.
:::

## Interview Q&A

:::qa
Checked aur unchecked mein farak kya hai?
---
Checked exception Exception extend karti hai, RuntimeException nahi. Jo method use throw kare use throws declare karna padta hai, aur caller ko catch karna padta hai ya throws declare karna padta hai. Compiler yeh zabardasti karta hai. Unchecked exception RuntimeException extend karti hai. Compiler catch pe majboor nahi karta. Checked tab jab caller ko galat input ka saamna ho, jaise negative fee. Unchecked tab jab call khud bug ho, jaise end ke baad ka index.
:::

:::qa
Buri fee pe -1 return kyun nahi?
---
-1 normal int hai. Agli line use total mein jod sakti hai aur bug chhote number jaisa dikhta hai, failure nahi. throw new BadFee method ko bina return chhodta hai, isliye println bura amount jodta hi nahi. Catch message print karta hai. Jo caller catch bhool jaaye, checked type pe compile nahi hota. Magic return value compile hoti hai aur phir jhoot bolti hai.
:::

:::qa
finally kab chalta hai?
---
Try ke baad, aur catch ke baad agar catch chala ho. FeeCheck catch se negative print karta hai aur finally se done. Agar pay(40) safal ho, try 40 print karta hai aur finally phir bhi done print karta hai. finally se return mat karo. Woh return try ya catch ki value ki jagah le leta hai. Jo step dono taraf hona ho, jaise log ki line, finally mein hai. Resource band karna try-with-resources mein hai.
:::

:::qa
try-with-resources kya jodta hai?
---
try (Gate gate = new Gate()) block khatam hone pe close call karta hai, safalta pe bhi aur failure pe bhi. Gate AutoCloseable implement karti hai, woh interface jiski close method hook hai. Aap sirf band karne wala finally nahi likhte. CloseGate in print karta hai phir closed. Agar close khud checked exception throw kare to use sambhalna padta hai. Yeh close throw nahi karta, isliye try mein catch nahi. Asli files baad ke chapter mein yahi shape use karti hain.
:::

:::qa
Khali catch mein kya galat hai?
---
Exception banta hai, throw hota hai, aur phir fenk diya jata hai. Program aise chalta hai jaise pay chala ho. Message ki wajah gayab hai, isliye agla bug mushkil hai. Message print karo, ya exception ko jaane do, ya call theek karo. main ke upar Exception sirf isliye mat pakdo ki program chup rahe. FeeCheck BadFee pakadta hai, woh type jise woh samajhta hai, aur negative print karta hai.
:::

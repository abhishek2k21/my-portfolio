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

`pay(-5)` ek checked `BadFee` exception throw karta hai, aur uske baad `finally` chalta hai. Dono output lines guess karo.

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

`pay(-5)` return karne se pehle hi throw kar deta hai, isliye `println(pay(-5))` skip ho jata hai aur `-5` na toh print hota hai aur na hi kisi total mein judta hai. `catch (BadFee e)` block failure ko pakad kar `e.getMessage()` (`"negative"`) print karta hai, aur phir `finally` `"done"` print karta hai. Kyunki `BadFee` `Exception` ko extend karta hai, yeh checked hai—`catch` block hatane par (bina `main` par `throws BadFee` lagaye) code compile nahi hoga.

Agle example mein out-of-bounds index ek unchecked `RuntimeException` throw karta hai. Output guess karo.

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

Kyunki `BadSlot` `RuntimeException` ko extend karta hai, `at` ko `throws` likhne ki zaroorat nahi hai aur compiler `main` ko catch karne par majboor nahi karta. Yahan `main` `BadSlot` ko catch karke `"past end"` print karta hai, halanki asli code mein caller ko theek karna chahiye taaki woh do-slot shelf par index `2` pass hi na kare.

Teesre example mein try-with-resources `try` block khatam hote hi `Gate` ko apne aap band kar deta hai. Dono lines guess karo.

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

`gate.pass()` `"in"` print karta hai, aur jaise hi `try` block khatam hota hai, Java apne aap `gate.close()` call karke `"closed"` print kar deta hai—bina kisi `finally` block ke. Agar `pass()` exception throw bhi karta, tab bhi exception aage badhne se pehle `close()` zaroor chalta. Kyunki `Gate.close()` koi checked exception declare nahi karta, yahan `catch` ki zaroorat nahi hai.

Khud try karo. Maan lo `FeeCheck` ke usi `try / catch / finally` block mein `pay(40)` call kiya jata hai. Kya print hoga, aur kya `finally` ab bhi chalega?

:::answer
Yeh `40` aur uske baad `done` print karega. `pay(40)` bina `BadFee` throw kiye `40` return karta hai, isliye `catch` block skip ho jata hai, aur `finally` phir bhi chalta hai kyunki `finally` success aur failure dono paths par chalta hai.
:::

## Common mistakes

- Galat amount par exception throw karne ke bajay `-1` return karna, jisse callers galti se `-1` ko total mein jod dein.
- Khaali `catch` block likhna jo exception ko nigal le aur failure ki wajah chhupa de.
- Compiler ko chup karane ke liye har method par `throws Exception` likh dena, jabki aapko exact exception type batana chahiye.
- Out-of-bounds index jaisi programming galti ke liye unchecked `RuntimeException` ke bajay checked exception banana.
- `finally` ke andar `return` likhna, jo `try` ya `catch` ki asli return value (ya exception) ko chupke se overwrite kar deta hai.
- Try-with-resources ke bajay sirf `try` block ke end par `close()` likhna, jisse exception aane par resource band hona reh jaye.

## Summary

- **`throw` turant bahar nikalta hai:** Exception throw karne se method bina koi value return kiye wahin ruk jata hai.
- **Checked (`extends Exception`):** `throws` declare karna aur caller mein catch ya propagate karna zaroori hota hai.
- **Unchecked (`extends RuntimeException`):** `throws` ya `catch` zaroori nahi hota; galat index jaisi code bugs ke liye sahi hai.
- **`finally` hamesha chalta hai:** `try` (aur agar `catch` chala ho toh uske) baad chalta hai; `finally` se kabhi `return` mat karein.
- **Try-with-resources:** `try` block khatam hone par kisi bhi `AutoCloseable` resource par apne aap `close()` call karta hai.

Agle chapter mein aap File I/O mein try-with-resources ko asli files par use karenge, jahan checked `IOException` ko handle karna padta hai.

## Practice

1. `FeeCheck` ke `try / catch / finally` block ke andar `pay(-5)` `BadFee("negative")` throw karta hai. Print hone wali dono lines kya hongi?

:::answer
Yeh `negative` aur uske baad `done` print karega. `pay(-5)` return karne se pehle hi throw karta hai isliye `-5` print nahi hota; `catch (BadFee e)` `e.getMessage()` print karta hai, aur uske baad `finally` `done` print karta hai. `catch` hatane par code compile nahi hoga kyunki `BadFee` checked hai.
:::

2. `at(2)` `BadSlot` throw karta hai, jo `RuntimeException` ko extend karta hai. `at` `throws` kyun chhod sakta hai, aur `SlotCheck` ka `catch` block kya print karta hai?

:::answer
Kyunki `RuntimeException` unchecked hai, compiler `at` ko `throws` declare karne ya callers ko catch karne par majboor nahi karta. `SlotCheck` apni marzi se `BadSlot` catch karta hai aur `past end` print karta hai, halanki sahi fix yeh hai ki caller do-slot shelf par index `2` pass hi na kare.
:::

## Interview Q&A

:::qa
Checked aur unchecked exceptions mein kya farak hai?
---
Checked exception `Exception` ko extend karti hai (`RuntimeException` ko nahi): jo method ise throw kare use `throws` declare karna padta hai, aur caller ko ise catch karna ya aage `throws` karna padta hai. Unchecked exception `RuntimeException` ko extend karti hai aur iske liye `throws` ya `catch` zaroori nahi hota. Checked exceptions recoverable input errors (jaise negative fee) ke liye aur unchecked exceptions programming bugs (jaise galat index) ke liye use karein.
:::

:::qa
Galat fee par `-1` return karne ke bajay exception throw kyun karein?
---
`-1` ek normal `int` hai, isliye agar caller check karna bhool jaye toh woh galti se `-1` ko total mein jod sakta hai. `BadFee` throw karne par method bina value return kiye bahar aa jata hai, aur kyunki yeh checked hai, compiler caller ko failure handle karne par majboor karta hai.
:::

:::qa
`finally` kab chalta hai?
---
`finally` `try` block ke baad chalta hai—aur agar `catch` chala ho toh uske baad—chahe `try` safal hua ho ya exception aaya ho. `finally` ke andar kabhi `return` mat likhein, kyunki woh `try` ya `catch` ke result ya exception ko overwrite kar deta hai. Cleanup ke liye `finally`, aur `AutoCloseable` resources band karne ke liye try-with-resources use karein.
:::

:::qa
Try-with-resources kya karta hai?
---
`try (Gate gate = new Gate())` `try` block khatam hote hi apne aap `gate.close()` call kar deta hai, chahe block normal khatam ho ya exception aaye, basharte `Gate` `AutoCloseable` implement karta ho. Isse files aur streams band karne ke liye alag `finally` likhne ki zaroorat nahi rehti.
:::

:::qa
Khaali `catch` block mein kya dikkat hai?
---
Khaali `catch` block exception ko pakad kar fenk deta hai, jisse program aise chalta rehta hai jaise sab theek hua ho aur failure ki wajah gayab ho jati hai. Hamesha error ko log/report karein, sahi se handle karein, ya aage propagate hone dein—use kabhi chupke se niglein nahi.
:::

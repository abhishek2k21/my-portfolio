---
title: Constructors
slug: constructors
section: java-core
description: Constructor new pe chalta hai aur fields set karta hai. Return type nahi hota, aur apna likhne se khali default hatt jata hai.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

Agar aap `new` karne ke baad fields alag se bharoge, toh object adhura reh sakta hai—kisi code path mein naam set ho gaya aur marks bhool gaye, toh system `0` ko hi asli score maan lega. Constructor woh jagah hai jo object bante hi apne aap chalta hai, taaki koi bhi card apni shuruaati values ke bina exist hi na kare. Interview mein aksar poochha jata hai ki constructor ka return type kyun nahi hota, default constructor kab gayab hota hai, aur do constructors ko overload kaise karte hain. Asli job mein, ek order bante hi uske paas order ID honi chahiye, na ki baad mein kisi patch se lagayi jaye.

## Definition

Constructor ek khaas block hai jo `new` se object banate waqt apne aap chalta hai; iska naam bilkul class ke naam jaisa hota hai aur iska koi return type nahi hota. Iska kaam object ke fields mein shuruaati values rakhna hai. English mein ise constructor kehte hain.

Chhota sa example dekho: `new Student("Meera", 86)` pehle constructor chalata hai aur uske baad `main` line print karta hai, isliye `ready` shabd pehle dikhta hai kyunki `new` ke return karne se pehle hi constructor print kar deta hai.

## How it works

### Yeh method nahi hai

Constructor dekhne mein method jaisa lagta hai, lekin yeh method nahi hai—iske naam ke aage `void`, `int`, ya `String` kuch bhi nahi lagta. `Student(String studentName, int studentMarks)` ek constructor hai, jabki `void Student(...)` ek aam method ban jati hai jiska naam bas class se milta hai, isliye `new` use call hi nahi karega. Iska seedha fix yahi hai ki naam ke aage se return type hata do.

Jab aap khud koi constructor nahi likhte, tabhi compiler aapke liye ek public khali constructor banata hai, aur pichhla chapter usi par chal raha tha. Jaise hi aap apna koi bhi constructor likh dete ho, woh khali default constructor gayab ho jata hai aur `new Student()` compile hona band ho jata hai kyunki ab zero-argument constructor bacha hi nahi. Aise mein aapko ya toh constructor ke maange hue arguments pass karne honge, ya khud ek doosra bina-argument wala constructor likhna hoga.

Constructor apna kaam poora karne ke baad hi `new` ko object ka reference wapas deta hai. Pehle program mein `"ready"` constructor ke andar print hota hai aur `"Meera 86"` `new` ke return hone ke baad, isliye aisa kabhi nahi hota ki `main` ke paas adhura object aa jaye aur constructor abhi chal hi raha ho.

### Overloading, abhi bina this

Constructors bhi bilkul methods ki tarah overload ho sakte hain. `Student(String)` aur `Student(String, int)` do alag constructors hain: `new Student("Meera")` pehle wale se match hokar year `1` set karta hai, jabki `new Student("Rahul", 3)` doosre wale se match hota hai, aur compiler arguments dekh kar khud chun leta hai. Ek hi constructor ke andar boolean flag laga kar alag kaam karwana wahi purani galti hai jo `fee` mein flag lagane par hui thi.

Is chapter mein dono constructors ke andar `name` aur `year` assign ho rahe hain, aur yeh dohrav jaan-boojh kar rakha gaya hai. Agle chapter (The this Keyword) mein aap `this(...)` se ek constructor ko doosre se call karna seekhoge taaki assignments ek hi jagah rahein. Abhi humne parameter ke naam bhi `studentName` aur `studentYear` rakhe hain taaki woh fields ke naam se na takrayein.

| | Constructor | Method |
| --- | --- | --- |
| Kya hai | Block jo `new` fields shuru karne ke liye chalata hai | Block jise aap baad mein naam se call karte ho |
| Syntax | `Student(String studentName, int studentMarks)` bina return type ke | `String line()` ya `void rename(String incoming)` |
| Kab use karo | Aisi values jo object ke paas bante waqt hi honi chahiye | Kaam jo object banne ke baad hota hai |
| Speed ya memory | Har `new` par ek baar | Har call par |
| Common pitfall | Aage `void` lagane se woh method ban jata hai jise `new` ignore kar deta hai, aur apna constructor likhne se khali default hatt jata hai | Yeh ummeed karna ki sirf `new` likhne se koi method chal jayegi |

Kaun sa chunna chahiye? Shuruaati values constructor mein rakho taaki adhura object bahar na ja sake, aur baad ke badlav jaise `rename` methods mein rakho. Constructor ke andar bina maange koi report print mat karo—siwaye pehle program ki us ek `ready` line ke, jo sirf execution order dikhane ke liye hai.

Constructor chahe toh doosre methods call kar sakta hai, lekin woh methods tab chalengi jab object abhi ban hi raha hoga. Isliye is chapter mein hum constructor ko sirf assignments tak rakhte hain taaki adhe-bane object par kuch na chale, aur jo fields aap assign nahi karte unmein wahi defaults (`0`, `false`, ya `null`) rehte hain.

## Example

Yahan constructor dono fields set karta hai aur `main` ke aage badhne se pehle `"ready"` print karta hai. Dono output lines ka order guess karo.

```java NewStudent.java run
public class NewStudent {
    public static void main(String[] args) {
        // the constructor finishes before main uses the object
        Student meera = new Student("Meera", 86);
        System.out.println(meera.line());
    }
}

class Student {
    String name;
    int marks;

    Student(String studentName, int studentMarks) {
        name = studentName;
        marks = studentMarks;
        System.out.println("ready");
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
ready
Meera 86
```

`new` pehle constructor chalata hai, `"Meera"` aur `86` store karta hai, aur `meera` ko reference return karne se pehle `"ready"` print karta hai. Uske baad `meera.line()` un stored fields ko padhta hai. Yaad rahe: ab `new Student()` compile nahi hoga kyunki apna constructor likhne se compiler ka khali default constructor hatt chuka hai.

Agle example mein do overloaded constructors hain—ek argument `year` ko `1` rakhta hai, aur do arguments diya gaya `year` rakhte hain. Output lines guess karo.

```java TwoGates.java run
public class TwoGates {
    public static void main(String[] args) {
        // one name sets year 1; two arguments set the year you pass
        Student meera = new Student("Meera");
        Student rahul = new Student("Rahul", 3);
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int year;

    Student(String studentName) {
        name = studentName;
        year = 1;
    }

    Student(String studentName, int studentYear) {
        name = studentName;
        year = studentYear;
    }

    String line() {
        return name + " " + year;
    }
}
```

**Expected output**

```output
Meera 1
Rahul 3
```

Compiler `new` ke arguments ki ginti dekh kar choose karta hai ki kaun sa constructor chalega (agle chapter mein `this(...)` se repeated `name = ...` assignment bhi hatt jaayegi).

### Khud try karo

Aap `Student(String studentName, int studentMarks)` likhte ho aur phir `new Student()` call karte ho. Kya hoga, aur sabse chhota fix kya hai jo naam bhi set kare?

:::answer
`new Student()` compile nahi hoga kyunki apna constructor likhne se compiler ka automatic khali constructor hatt gaya hai. Sabse chhota fix hai dono arguments pass karna (`new Student("Meera", 0)`), ya ek doosra one-argument constructor add karna jo sirf naam le aur marks ka default set kare.
:::

## Common mistakes

- Constructor ke aage `void` ya `int` laga dena: isse woh ek normal method ban jaata hai jise `new` kabhi call nahi karta.
- Parameters wala constructor likhne ke baad bhi `new Student()` ke chalne ki ummeed rakhna.
- `new` ke baad `main` mein fields assign karke use constructor samajhna: constructor ka naam class se match karta hai aur woh `new` pe apne aap chalta hai.
- Overloaded constructors mein assignments baar-baar copy karna, bajaye `this(...)` se chain karne ke (jo agle chapter mein aayega).
- Parameters ka naam `name` aur `marks` rakh kar `name = name;` likhna, jisse fields apni default values pe hi reh jaate hain.
- Constructor ke andar heavy kaam karna ya aise methods call karna jo maan lein ki saare fields pehle se set ho chuke hain.

## Summary

- **Runs on `new`:** Constructor shuruaati fields set karta hai aur `new` ke object reference return karne se pehle poora hota hai.
- **No return type:** Naam ke aage return type (yahan tak ki `void` bhi) lagane se woh method ban jaata hai jise `new` ignore karta hai.
- **Default disappears:** Compiler khali constructor tabhi banata hai jab aapne khud koi constructor na likha ho.
- **Overloading:** Alag parameter lists wale multiple constructors callers ko alag tarikon se object initialise karne dete hain.
- **Parameter names:** `studentName` jaise alag naam rakhne se field shadowing nahi hoti (jab tak aap `this` na seekh lo).

Agle chapter mein aap **`this`** seekhoge, jo current object ko refer karta hai aur `this(...)` se ek constructor ko doosre constructor se call karne deta hai.

## Practice

1. Class mein sirf `Student(String studentName, int studentMarks)` hai. Agar constructor `ready` print kare aur `main` uske baad `line()` print kare, to `new Student("Meera", 86)` kya print karega aur `ready` pehle kyun aata hai?

:::answer
Output mein pehle `ready` aur phir `Meera 86` print hoga. `new` `main` ko object reference return karne se pehle poora constructor chalata hai, isliye constructor ka print `main` ke `line()` call karne se pehle hota hai.
:::

2. `Student(String studentName)` `year` ko `1` set karta hai, aur `Student(String studentName, int studentYear)` diya gaya `year` store karta hai. `new Student("Meera")` aur `new Student("Rahul", 3)` `year` mein kya rakhenge?

:::answer
Meera ka `year` `1` hoga (one-argument constructor se) aur Rahul ka `year` `3` hoga (two-argument constructor se)—jise compiler bina kisi boolean flag ke argument count dekh kar choose karta hai.
:::

## Interview Q&A

:::qa
Constructor method se kaise alag hota hai?
---
Constructor ka naam bilkul class ke naam jaisa hota hai, iska koi return type (`void` bhi nahi) nahi hota, aur yeh `new` pe fields initialise karne ke liye apne aap chalta hai. Method ka ek return type (`void` samet) hota hai aur use baad mein explicit call kiya jaata hai—`Student(...)` ke aage `void` lagane se woh method ban jaata hai jise `new` ignore karta hai.
:::

:::qa
Default constructor kab gayab ho jaata hai?
---
Compiler ek public zero-argument constructor tabhi deta hai jab aapne **koi bhi** constructor na likha ho. Jaise hi aap apna koi constructor define karte ho, default constructor gayab ho jaata hai aur `new Student()` compile nahi hota jab tak aap khud zero-argument constructor na likho.
:::

:::qa
Kya constructors overload ho sakte hain, aur Java kaise chunta hai?
---
Haan—methods ki tarah ek class mein alag parameter lists wale multiple constructors ho sakte hain (jaise `Student(String)` aur `Student(String, int)`), aur compiler `new` mein pass kiye gaye arguments dekh kar compile time pe sahi constructor chunta hai.
:::

:::qa
Bina this ke name = name kyun nahi likhna chahiye?
---
Jab parameter aur field dono ka naam `name` ho, to `name = name;` parameter ko khud hi assign kar deta hai aur object ka field default (`null`) hi reh jaata hai. Jab tak aap `this.name = name;` use na karo, `studentName` jaisa alag parameter naam rakhna assignment ko clear rakhta hai.
:::

:::qa
Khali new ke baad main mein fields kyun nahi set karne chahiye?
---
Khali `new` se adhura object (`marks == 0`, `name == null`) program mein bahar aa sakta hai, aur agar kahin assignment chhoot jaaye to `0` asli score jaisa lagne lagta hai. Constructor object bante hi shuruaati values ensure karta hai.
:::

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

Ek constructor dono fields set karta hai. `main` ke aage badhne se pehle print karta hai. Dono lines ka order guess karo.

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

`new` pehle constructor mein jata hai. Assignments arguments ko fields mein rakhte hain. Print constructor ki aakhri line hai. `ready` `new` ke return se pehle aata hai. Phir `line` woh fields padhti hai. `new Student()` ab compile nahi hoga. Khali default chala gaya. Fix woh do arguments hain jo yeh constructor maangta hai.

Do constructors, `this` nahi. Years guess karo.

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

Ek-argument wala constructor year `1` likh deta hai. Do-argument wala woh year rakhta hai jo aapne diya. Dono `name` assign karte hain. Dohrava woh cheez hai jo agla chapter `this(...)` se hatayega. Aaj overload kaafi hai. Argument count constructor chunta hai, jaise `fee` ne method chuni thi.

Khud try karo. Aap `Student(String studentName, int studentMarks)` jodte ho aur phir `new Student()` likhte ho. Kya hota hai? Sabse chhota fix kya hai jo phir bhi naam set kare?

:::answer
new Student() compile nahi hota. Constructor likhne se woh khali wala hat gaya jo compiler deta tha. Sabse chhota fix jo naam set kare new Student("Meera", 0) hai. Ya doosra constructor jo sirf naam le aur marks ka default assign kare. Purana khali new tab wapas aata hai jab aapne jo constructor likhe woh sab hata do.
:::

## Common mistakes

- Constructor ke aage `void` ya `int` lagana, jo use method bana deta hai aur `new` use nahi chalati.
- Apna arguments wala constructor likhne ke baad bhi `new Student()` chalne ki ummeed.
- `new` ke baad `main` mein fields set karke use constructor kehna. Constructor woh block hai jiska naam class se milta hai.
- Assignments do constructors mein copy karke unhe alag hone dena. Agle chapter ka `this(...)` fix hai, aur abhi use nahi hota.
- Parameters ko `name` aur `marks` kehna aur `name = name` likhna. Yeh chapter `studentName` use karta hai taaki left side field ho.
- Constructor ke beech mein bhari kaam, ya aisi methods call karna jo har field set hone ki ummeed rakhein.

## Summary

- **new pe chalta hai.** Constructor shuruaati fields set karta hai aur caller ko object milne se pehle khatam hota hai.
- **Return type nahi.** Naam ke aage type use method bana deti hai. `new` us method ko nahi bulati.
- **Default chala gaya.** Compiler ka khali constructor tab hai jab aap koi na likho.
- **Overload.** Do constructors alag parameter lists ke saath. Arguments chunte hain kaun chale.
- **Naam.** Is chapter mein parameter ke naam fields se nahi milte, isliye assignment saaf hai.

Agla chapter `this` hai. `this` us object ko kahega jo ban raha hai. `this(...)` ek constructor ko doosre se call karega. Woh call pehli line honi chahiye.

## Practice

1. Class mein sirf `Student(String studentName, int studentMarks)` hai. `new Student("Meera", 86)` kya print karta hai agar constructor `ready` print kare aur phir `main` `line()` print kare? `ready` pehle kyun hai?

:::answer
Output ready hai, phir Meera 86. new constructor ko aakhir tak chalata hai usse pehle ke reference return kare, isliye constructor ke andar ki print pehle hoti hai. line woh fields padhti hai jo constructor ne rakhe. new Student() is class pe compile nahi hota, kyunki khali constructor ab nahi hai.
:::

2. `Student(String studentName)` `year` ko `1` karta hai, aur `Student(String studentName, int studentYear)` year store karta hai. `new Student("Meera")` aur `new Student("Rahul", 3)` `year` mein kya rakhte hain?

:::answer
Meera ka year 1 hai, ek-argument wale constructor se. Rahul ka year 3 hai, do-argument wale se. Naam dono bodies mein assign hota hai, wahi dohrav jo agle chapter mein this(...) hatayega. Compiler argument count se chunta hai. Boolean flag zaroori nahi.
:::

## Interview Q&A

:::qa
Constructor method se alag kaise hai?
---
Constructor ka naam class jaisa hota hai aur return type nahi hota. new use shuruaati fields set karne ke liye chalata hai. Method ka return type hota hai, void samet, aur aap use baad mein naam se call karte ho. void Student(...) method hai, isliye new use nahi chalati. Constructor new ke reference return karne se pehle khatam hota hai. Uske andar ki print caller ke use se pehle dikhti hai.
:::

:::qa
Default constructor kab gayab hota hai?
---
Compiler public khali constructor tab likhta hai jab aap koi na likho. Jo pehla constructor aap likhte ho, chahe ek argument wala ho, default hata deta hai. new Student() phir compile nahi hota. Fix woh arguments dena hai jo aapne declare kiye. Ya zero-argument constructor khud likhna agar khali shuruaat ab bhi imaan daar ho. Jab tak aapka koi constructor maujood hai, compiler wala version wapas nahi aata.
:::

:::qa
Kya constructors overload ho sakte hain, aur kaun chunta hai?
---
Haan. Alag parameter lists wale do constructors overload hain, wahi rule jo fee(int) aur fee(int, int) ka hai. new Student("Meera") ek-argument wali body chalata hai aur year 1 rakh sakta hai. new Student("Rahul", 3) doosri chalata hai. Compiler new ke arguments se chunta hai. Sirf return type se alag hona yahan mumkin nahi, kyunki constructor ka return type hota hi nahi.
:::

:::qa
Yeh chapter parameter ka naam name kyun nahi rakhta?
---
Agar parameter aur field ka naam ek ho, name = name parameter ko khud assign karta hai aur field default pe rehta hai. Yeh chapter parameter ko studentName kehta hai taaki left side saaf field ho. Keyword this.name tab fix hai jab naam milen. Woh agla chapter hai. Yahan ke programs bina uske compile hote hain aur fields set karte hain.
:::

:::qa
Khali new ke baad fields main mein kyun na set karein?
---
Khali new object ko defaults ke saath bahar nikalne deta hai: marks 0 aur name null. main ki baad ki line marks bhool sakti hai, aur 0 asli score jaisa dikhta hai. Constructor har baar chalta hai jab new chale, isliye shuruaati values optional nahi. Baad ke badlav, jaise rename, methods hain. Janm ki values constructor hain.
:::

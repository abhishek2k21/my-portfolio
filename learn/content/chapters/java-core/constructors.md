---
title: Constructors
slug: constructors
section: java-core
description: Constructor new pe chalta hai aur fields set karta hai. Return type nahi hota, aur apna likhne se khali default hatt jata hai.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

`new` ke baad bhara hua card adhura reh sakta hai. Ek raasta naam set karta hai aur marks bhool jata hai, aur gate `0` ko asli score padh leti hai. Constructor wahi ek jagah hai jo object paida hote waqt chalti hai, isliye card apni shuruaati values ke bina maujood nahi hota. Interviewer return type ka na hona, default constructor ka hatna, aur do constructors ka overload chahta hai. Asli job mein order ke paas id usi waqt honi chahiye jab woh bane, baad ki patch se nahi.

## Definition

Constructor woh block hai jo `new` object banate waqt chalta hai. Uska naam class se milta hai, aur uska return type nahi hota. Uska kaam fields mein shuruaati values rakhna hai.

Library ki desk socho jo khali card nahi deti. Aap naam kehte ho, aur jo card milta hai uspe naam pehle se hai. Aap corridor mein ja kar naam nahi likhte.

Chhota example: `new Student("Meera", 86)` constructor chalata hai, phir `main` line print karti hai. Shabd `ready` pehle aata hai kyunki constructor `new` ke return se pehle print karta hai.

## How it works

### Yeh method nahi hai

Constructor method jaisa dikhta hai aur method nahi hai. Naam ke aage `void`, `int`, ya `String` nahi hota. `Student(String studentName, int studentMarks)` constructor hai. `void Student(...)` ordinary method hai jiska naam class jaisa hai, aur `new` use nahi bulayegi. Woh galti chalte `new` mein compile nahi hoti, aur yeh chapter use nahi chalata. Fix return type hata dena hai.

Compiler public khali constructor tab likhta hai jab aap koi na likho. Classes wale chapter ne usi pe bharosa kiya tha. Jaise hi aap koi constructor likhte ho, woh khali wala chala jata hai. `new Student()` ab compile nahi hota, kyunki zero-argument constructor bacha nahi. Fix woh arguments dena hai jo aapka constructor maange, ya doosra constructor likhna jo kuch na maange. Dono tab milte hain jab aap dono likho.

Constructor khatam hota hai usse pehle jab `new` reference wapas de. Pehle program mein print `ready` constructor ke andar hota hai, aur `Meera 86` `new` ke return ke baad. Constructor ki field assignments wahi values hain jo `line` dekhti hai. Koi window nahi jisme `main` ke paas object ho aur constructor ab bhi intezaar kare.

### Overloading, abhi bina this

Constructors bhi methods ki tarah overload hote hain. `Student(String)` aur `Student(String, int)` do constructors hain. `new Student("Meera")` pehle se milta hai aur year `1` rakhta hai. `new Student("Rahul", 3)` doosre se milta hai. Compiler arguments se chunta hai. Ek constructor ke andar boolean flag wahi boo hai jo `fee` ke andar flag thi.

Is chapter ki dono bodies `name` aur `year` assign karti hain. Woh dohrav jaan boojh kar hai. Agle chapter ka `this(...)` ek constructor ko doosre se call karta hai taaki assignments ek jagah rahein. `this` wahan seekhoge. Yeh chapter `this` nahi likhta, aur parameter ke naam `studentName` aur `studentYear` rehte hain taaki woh fields ko na chhupayein.

| | Constructor | Method |
| --- | --- | --- |
| Kya hai | Block jo `new` fields shuru karne ke liye chalata hai | Block jise aap baad mein naam se call karte ho |
| Syntax | `Student(String studentName, int studentMarks)` bina return type | `String line()` ya `void rename(String incoming)` |
| Kab use karo | Values jo object ke paas janm pe hon | Kaam jo object ke maujood hone ke baad ho |
| Speed ya memory | Har `new` pe ek baar | Har call pe |
| Common pitfall | Aage `void` use method bana deta hai jise `new` chhod de, aur apna constructor khali default hata deta hai | Ummeed ki method sirf `new` likhne se chalegi |

Kaun sa chunoon? Shuruaati values constructor mein rakho taaki adhura card bahar na nikle. Baad ke edits, jaise rename, methods rehte hain. Constructor ko report print karne ki jagah mat banao jab caller ne nahi manga, siwaye pehle program ki `ready` line ke jo order dikhati hai.

Constructor methods call kar sakta hai, lekin woh methods tab chalti hain jab object ab bhi ban raha ho. Yeh chapter body ko assignments aur ek print tak rakhta hai, taaki adhe-set card pe kuch na chale. Jo fields aap assign nahi karte, unpe classes wale chapter ke defaults rehte hain: `0`, `false`, ya `null`.

## Example

Ek constructor dono fields set karta hai aur `main` ke aage badhne se pehle print karta hai. Dono lines ka order guess karo.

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

`new` pehle constructor mein jata hai. Assignments arguments ko fields mein rakhte hain. Print constructor ki aakhri line hai, isliye `ready` `new` ke return se pehle aata hai. Phir `line` woh fields padhti hai. `new Student()` ab compile nahi hoga, kyunki khali default chala gaya. Fix woh do arguments hain jo yeh constructor maangta hai.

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

Ek-argument wala constructor year `1` likh deta hai. Do-argument wala woh year rakhta hai jo aapne diya. Dono `name` assign karte hain. Dohrava woh cheez hai jo agla chapter `this(...)` se hatayega. Aaj overload kaafi hai: argument count constructor chunta hai, jaise `fee` ne method chuni thi.

Khud try karo. Aap `Student(String studentName, int studentMarks)` jodte ho aur phir `new Student()` likhte ho. Kya hota hai, aur sabse chhota fix kya hai jo phir bhi naam set kare?

:::answer
new Student() compile nahi hota. Constructor likhne se woh khali wala hat gaya jo compiler deta tha. Sabse chhota fix jo naam set kare new Student("Meera", 0) hai, ya doosra constructor jo sirf naam le aur marks ka default assign kare. Purana khali new tab wapas aata hai jab aapne jo constructor likhe woh sab hata do.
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

Aage `this` us object ko kahega jo ban raha hai, aur `this(...)` ek constructor ko doosre se call karega. Woh call pehli line honi chahiye.

## Practice

1. Class mein sirf `Student(String studentName, int studentMarks)` hai. `new Student("Meera", 86)` kya print karta hai agar constructor `ready` print kare aur phir `main` `line()` print kare, aur `ready` pehle kyun hai?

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
Constructor ka naam class jaisa hota hai aur return type nahi hota, aur new use shuruaati fields set karne ke liye chalata hai. Method ka return type hota hai, void samet, aur aap use baad mein naam se call karte ho. void Student(...) method hai, isliye new use nahi chalati. Constructor new ke reference return karne se pehle khatam hota hai, isliye uske andar ki print caller ke use se pehle dikhti hai.
:::

:::qa
Default constructor kab gayab hota hai?
---
Compiler public khali constructor tab likhta hai jab aap koi na likho. Jo pehla constructor aap likhte ho, chahe ek argument wala ho, default hata deta hai. new Student() phir compile nahi hota. Fix woh arguments dena hai jo aapne declare kiye, ya zero-argument constructor khud likhna agar khali shuruaat ab bhi imaan daar ho. Jab tak aapka koi constructor maujood hai, compiler wala version wapas nahi aata.
:::

:::qa
Kya constructors overload ho sakte hain, aur kaun chunta hai?
---
Haan. Alag parameter lists wale do constructors overload hain, wahi rule jo fee(int) aur fee(int, int) ka hai. new Student("Meera") ek-argument wali body chalata hai aur year 1 rakh sakta hai. new Student("Rahul", 3) doosri chalata hai. Compiler new ke arguments se chunta hai. Sirf return type se alag hona yahan mumkin nahi, kyunki constructor ka return type hota hi nahi.
:::

:::qa
Yeh chapter parameter ka naam name kyun nahi rakhta?
---
Agar parameter aur field ka naam ek ho, name = name parameter ko khud assign karta hai aur field default pe rehta hai. Yeh chapter parameter ko studentName kehta hai taaki left side saaf field ho. Keyword this.name tab fix hai jab naam milen, aur woh agla chapter hai. Yahan ke programs bina uske compile hote hain aur fields set karte hain.
:::

:::qa
Khali new ke baad fields main mein kyun na set karein?
---
Khali new object ko defaults ke saath bahar nikalne deta hai: marks 0 aur name null. main ki baad ki line marks bhool sakti hai, aur 0 asli score jaisa dikhta hai. Constructor har baar chalta hai jab new chale, isliye shuruaati values optional nahi. Baad ke badlav, jaise rename, methods hain. Janm ki values constructor hain.
:::

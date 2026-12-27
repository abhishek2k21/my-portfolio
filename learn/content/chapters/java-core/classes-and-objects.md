---
title: Classes aur Objects
slug: classes-and-objects
section: java-core
description: Class ek blueprint hai jo fields aur methods define karta hai, jabki new se bana har object apni independent field values rakhta hai.
tags: [class, object, fields]
template: concept
---

## Why it matters

Maan lo aapko apne program mein do students—Meera aur Rahul—ka naam aur marks track karne hain. Agar aap sirf local variables `name` aur `marks` use karoge, to aap dono ko ek saath nahi rakh sakte jab tak `name1`, `marks1`, `name2`, `marks2` na banao. Aur 50 students ya 10 attributes wale `Order` par yeh tareeka poori tarah toot jaata hai.

**Class** iska solution deti hai: aap `Student` ka ek blueprint design karte ho, aur phir `new` se jitne chaho utne independent **objects** bana lete ho. Ek baar aap yeh simple mental model samajh lo ki stack par kya rehta hai (local reference variable) aur heap par kya banta hai (object ki fields), to aliasing bugs aur `NullPointerException` dono bilkul clear ho jaate hain.

## Definition

**Class** ek blueprint hai jo **fields** (object ka data) aur **methods** (object ke actions) declare karta hai. **Object** us class ka ek real instance hai jo `new` ke zariye banta hai (conceptually heap memory mein).

Har baar jab `new Student()` chalta hai, Java memory mein ek naya block allocate karta hai jisme us object ki apni alag fields hoti hain—aur jo field aap assign nahi karte, woh Java ke type default (`0` numbers ke liye, `false` `boolean` ke liye, `null` `String` jaise references ke liye) se shuru hoti hai.

## How it works

### Stack par references vs heap par objects

Jab aap `Student meera = new Student();` likhte ho, to memory mein do cheezein hoti hain:
1. `new Student()` **heap** par ek object banata hai jisme uski apni `name` (`null`) aur `marks` (`0`) slots hoti hain.
2. `Student meera` ek local reference variable banata hai, conceptually **stack** par, jo us heap object ko refer karta hai.

Yeh stack/heap picture ek conceptual model hai, absolute law nahi. JIT compiler escape analysis se aise object ko scalar-replace kar sakta hai jo method se bahar nahi jaata, yani heap allocation hota hi nahi. References bhi hamesha stack par nahi hote: woh CPU registers mein, ya heap objects ke andar fields ki tarah bhi reh sakte hain.

Ab dhyan se dekho agar aap `Student rahul = meera;` likho to kya hoga. Yahan `new` nahi chala, isliye **koi doosra object nahi bana**. Java ne bas `meera` ka reference `rahul` mein copy kar diya—ab dono variables ek hi `Student` object ko refer kar rahe hain (reference literally koi raw memory address nahi hota; JVM use registers mein rakh sakti hai ya escape analysis se heap allocation skip bhi kar sakti hai)! `rahul.marks` badloge to `meera.marks` bhi badal jayega. Ek alag student banane ke liye doosri baar `new Student()` chalana zaroori hai.

### Fields vs local variables, aur `main` ko object kyun chahiye

| | Field | Local Variable / Parameter |
| --- | --- | --- |
| Kahan declare hota | Seedha class ke andar | Method ya parameter list ke andar |
| Lifetime | Jab tak object zinda hai | Sirf ek method call tak |
| Default value | `0`, `false`, ya `null` automatic | Koi nahi—padhne se pehle assign zaroori |
| Common pitfall | Do `new` objects se fields share ki ummeed | Field naam shadow karna (`name = name;`) |

Instance methods jaise `meera.line()` hamesha dot ke pehle wale object par chalte hain—isi se `line()` ko pata chalta hai ki *kis* student ka `name` aur `marks` padhna hai. Kyunki `main` `static` hai, woh poori class ka hissa hai aur uska apna koi object nahi hota, isliye instance method call karne se pehle `new` se object banana padta hai. (Aur jab tak aap aage `this` nahi seekhte, parameters ka naam fields se alag rakho taaki `name = name;` jaisi galti na ho.)

## Example

Pehle `new` se do independent `Student` objects banao aur dekho ki ek ko badalne par doosra unchanged rehta hai.

```java SeatCard.java run
public class SeatCard {
    public static void main(String[] args) {
        // two objects keep their own fields
        Student meera = new Student();
        meera.name = "Meera";
        meera.marks = 86;
        Student rahul = new Student();
        rahul.name = "Rahul";
        rahul.marks = 71;
        meera.marks = 90;
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Meera 90
Rahul 71
```

Kyunki `new Student()` do baar chala, `meera` aur `rahul` do alag objects ko refer karte hain (conceptually heap par). `meera.marks` ko `90` karne par `rahul.marks` `71` hi rehta hai.

Ab dekho ki bina kuch assign kiye naye allocate hue object mein kya values rehti hain.

```java BlankCard.java run
public class BlankCard {
    public static void main(String[] args) {
        // a new object starts from the field defaults
        Student card = new Student();
        System.out.println(card.marks);
        System.out.println(card.name);
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
0
null
null 0
```

Dhyan do `card.marks` `0` se aur `card.name` `null` se shuru hota hai. `line()` mein `null` ko `" "` ke saath jodne par `"null 0"` string ban jaati hai, lekin agar aap `card.name.length()` call karo to `NullPointerException` aa jayega.

Aakhir mein instance method (`rename`) se object ki field update karo.

```java RenameCard.java run
public class RenameCard {
    public static void main(String[] args) {
        // the method runs on the object, so it can write the field
        Student card = new Student();
        card.rename("Aman");
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    void rename(String incoming) {
        name = incoming;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Aman 0
```

Jab `card.rename("Aman")` chalta hai, woh `card` ke `name` field mein `"Aman"` likh deta hai, jabki `card.marks` apne default `0` par hi rehta hai.

### Khud try karo

Maan lo aap likhte ho `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` aur phir `a.name` print karte ho. Kya print hoga?

:::answer
`Rahul` print hoga. Kyunki `Student b = a;` ne `new Student()` chalane ke bajaye sirf reference copy kiya, isliye `a` aur `b` dono ek hi object ko refer kar rahe hain (conceptually heap memory mein).
:::

## Common mistakes

- `Student b = a;` ko object ki copy samajhna, jabki yeh `b` ko `a` wale hi object ka alias bana deta hai.
- Unassigned `String` field se `null` ke bajaye `""` (empty string) ki ummeed rakhna.
- `static main` se bina `new` ke object banaye seedha instance method call karne ki koshish karna.
- Parameter ka naam field ke barabar rakh kar `name = name;` likh dena, jo parameter ko khud par assign karke object ki field ko unchanged chhod deta hai.

## Summary

- Class fields aur methods declare karne wala blueprint hai, jabki `new` ek independent object instance banata hai (conceptually heap par).
- Do baar `new` chalane se do alag objects bante hain, jabki `Student b = a;` sirf usi object ka reference copy karta hai.
- Unassigned fields apne aap numbers ke liye `0`, `boolean` ke liye `false`, aur object references ke liye `null` se shuru hoti hain.
- Conceptual model mein fields object ke saath heap par rehti hain, jabki local variables aur parameters ek call ke stack frame mein rehte hain (JIT ise optimize kar sakta hai).
- Instance methods dot ke pehle wale object par chalte hain, isliye `static main` ko unhe call karne ke liye pehle instance banana padta hai.

## Practice

1. Aap likhte ho `Student a = new Student(); a.marks = 70; Student b = new Student();`. `b.marks` kya print karega, aur agar doosri line `Student b = a;` hoti to kya badalta?

:::answer
`new Student()` ke saath `b.marks` `0` (`int` ka default) print karega kyunki `b` ek bilkul naya object hai. `Student b = a;` par dono ek hi object ko point karte hain, isliye `b.marks` `70` print karega.
:::

## Interview Q&A

:::qa
Class aur object mein kya farak hai?
---
Class ek blueprint ya template hai jo batata hai ki entity mein kaun si fields aur methods honge. Object us class ka `new` se bana ek real instance hai (conceptually heap memory mein) jo apni actual field values rakhta hai.
:::

:::qa
Naye object par fields ki default values kya hoti hain?
---
Numeric fields `0` (ya floating-point ke liye `0.0`), `boolean` `false`, aur `String` ya arrays jaise reference fields `null` se initialize hote hain.
:::

:::qa
Field aur local variable mein kya farak hai?
---
Field class ke andar declare hoti hai, object jitni der zinda rehti hai (conceptually heap par), aur automatic default value paati hai. Local variable method ke andar declare hota hai, sirf us call tak rehta hai (conceptually uske stack frame mein), aur padhne se pehle initialize karna zaroori hota hai. Asal mein kahan rehte hain, yeh JIT optimize kar sakta hai.
:::

:::qa
main bina object banaye instance method ko seedha call kyun nahi kar sakta?
---
Kyunki `main` `static` hai—yani woh kisi ek object ka nahi balki poori class ka hissa hai. Instance methods ko padhne ya badalne ke liye ek target object ki fields chahiye hoti hain, isliye pehle `new` se object bana kar `obj.method()` call karna padta hai.
:::

### Interview me ye bolo:

- "Class ek blueprint hai aur `new` keyword har baar ek alag object banata hai, conceptually heap par, halaanki JIT escape analysis allocation avoid bhi kar sakta hai."
- "Do reference variables ek hi object ko point kar sakte hain, jise aliasing kehte hain—ek se badlav doosre se bhi dikhega."
- "Agar reference mein `null` hai, to us par dot laga kar field ya method access karne par `NullPointerException` aata hai."

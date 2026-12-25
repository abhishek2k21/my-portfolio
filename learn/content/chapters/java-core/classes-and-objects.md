---
title: Classes aur Objects
slug: classes-and-objects
section: java-core
description: Class ek blueprint hai jo fields aur methods define karta hai, jabki new se bana har object apni independent field values rakhta hai.
tags: [class, object, fields]
template: concept
---

## Why it matters

Do orders ya students ek hi local variables share nahi kar sakte—doosra assignment pehle ko overwrite kar deta hai. **Class** ek blueprint deta hai taaki `new` se bana har **object** apni alag state rakh sake.

Asli job mein yeh yahan dikhega: domain entities (`Order`, `User`, `Payment`) model karna jahan har request alag object instances banati ya load karti hai.

## Definition

**Class** ek blueprint hai jo fields (data) aur methods (behavior) declare karta hai; **object** `new` se bana ek real instance hai.
- Har `new Student()` memory mein apni alag fields allocate karta hai.
- Unassigned fields type defaults se shuru hoti hain (`0` numbers ke liye, `false` `boolean` ke liye, `null` objects ke liye).

## How it works

### 1. References vs Alag Objects (`new`)

`Student meera = new Student();` heap par ek object banata hai aur `meera` mein uska reference rakhta hai. `Student rahul = meera;` sirf **reference** copy karta hai jisse dono variables ek hi object ko point karte hain—jabki doosra `new Student()` ek naya independent object banata hai.

### 2. Fields vs Local Variables

| | Field | Local Variable / Parameter |
| --- | --- | --- |
| Kahan declare hota | Seedha class ke andar | Method ya parameter list ke andar |
| Lifetime | Jab tak object zinda hai | Sirf ek method call tak |
| Default value | `0`, `false`, ya `null` automatic | Koi nahi—padhne se pehle assign zaroori |
| Common pitfall | Do `new` objects se fields share ki ummeed | Field naam shadow karna (`name = name;`) |

Instance methods (jaise `meera.line()`) dot ke pehle wale object par chalte hain. Kyunki `main` `static` hai, uska apna koi object nahi hota—instance method call karne se pehle `new` se object banana padta hai.

## Example

Pehle do independent `Student` objects banao aur ek ko update karo bina doosre ko badle.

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

- `meera.marks = 90` karne par `rahul.marks` `71` hi rehta hai kyunki `new Student()` do baar chala.

Ab naye allocate kiye object par default field values dekho.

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

- `marks` `0` aur `name` `null` se shuru hota hai; `null` concatenate hone par `"null"` banta hai, jabki `card.name.length()` `NullPointerException` dega.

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

- `card.rename("Aman")` `card.name` mein `"Aman"` likhta hai, jabki `marks` `0` rehta hai.

### Khud try karo

Aap likhte ho `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` aur `a.name` print karte ho. Kya print hoga?

:::answer
`Rahul` print hoga. `b = a` ne naya object nahi banaya balki reference copy kiya, isliye `a` aur `b` ek hi `Student` ko point karte hain.
:::

## Common mistakes

- **`Student b = a;` ko object clone samajhna:** Yeh sirf usi object ka reference copy karta hai.
- **`null` ki jagah `""` ki ummeed:** Unassigned `String` fields `null` se shuru hoti hain.
- **`static main` se bina object ke instance method call karna:** Hamesha `obj.method()` call karo.
- **Fields shadow karna (`name = name;`):** Parameter khud ko assign ho jaata hai aur field unchanged rehti hai.

## Summary

- **Class** blueprint hai; `new` apni alag field storage ke saath ek **object** instance banata hai.
- Alag `new` calls independent objects banate hain; `b = a` sirf usi object ka alias banata hai.
- Unassigned fields `0` (numbers), `false` (`boolean`), aur `null` (object references) se shuru hoti hain.
- Fields object ke saath rehti hain, jabki parameters aur local variables sirf ek method call tak rehte hain.
- Instance methods dot ke pehle wale object ki fields access karte hain.

Aage aap **Constructors** seekhoge jo `new` chalte hi object ki fields automatically initialize kar dete hain.

## Practice

1. Aap likhte ho `Student a = new Student(); a.marks = 70; Student b = new Student();`. `b.marks` kya print karega, aur agar doosri line `Student b = a;` hoti to kya hota?

:::answer
`new Student()` ke saath `b.marks` `0` (default) print karega kyunki `b` alag object hai. `Student b = a;` par dono ek hi object ko point karte hain, isliye `b.marks` `70` print karega.
:::

## Interview Q&A

:::qa
Class aur object mein kya farak hai?
---
Class fields aur methods define karne wala blueprint hai; object `new` se allocate hua ek real instance hai jo memory mein actual values rakhta hai.
:::

:::qa
Naye object par fields ki default values kya hoti hain?
---
Numeric fields `0` / `0.0`, `boolean` `false`, aur reference fields (jaise `String`) `null` se initialize hoti hain.
:::

:::qa
Field aur local variable mein kya farak hai?
---
Field object se judi hoti hai, default value paati hai, aur object ke saath rehti hai. Local variable sirf ek method call ke andar rehta hai aur iski default value nahi hoti.
:::

:::qa
main bina object banaye instance method ko seedha call kyun nahi kar sakta?
---
`main` `static` hai (class se juda hai, kisi instance se nahi), isliye uske paas padhne ke liye koi object fields nahi hoti jab tak aap `new` se instance na banao.
:::

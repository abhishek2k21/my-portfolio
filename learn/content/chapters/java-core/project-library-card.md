---
title: Project: Library card
slug: project-library-card
section: java-core
description: Ek card naam, id, aur teen titles rakhta hai. Slip ek buffer mein banti hai. Id equals se milti hai.
tags: [project, strings, classes]
template: concept
---

## Why it matters

Socho ek student library desk par aata hai. Desk uska naam ek loose variable mein aur uski li hui kitaabein kisi alag method ke local array mein nahi rakhti—saari details ek hi card par rehti hain jo har jagah pass ho sake. Aap card issue karte ho, book borrow karte ho, slip print karte ho, aur doosre form par check karte ho ki kya yeh wahi member hai.

Agar yeh sab `main` mein bikhra ho, to chauthi kitaab chupke se kisi slot ko overwrite kar degi ya array crash kar degi, aur `==` se id check karne par asli member reject ho jayega. Ek hi `LibraryCard` class mein fields, fixed-size array, `StringBuilder`, aur `equals` ko saath jodna pichhle saare chapters ka perfect revision hai.

## Definition

Yeh mini-project ek `LibraryCard` class banata hai. Har card apna `name`, `id`, aur zyada se zyada teen borrowed book titles store karta hai. `borrow(title)` jagah hone par kitaab jod kar `true` (warna `false`) deta hai, `slip()` ek formatted summary line return karta hai, aur `sameId(other)` member ids ko unke characters se compare karta hai.

Jaise Meera, jiski id `L18` hai aur jisne Java aur SQL borrow ki hai, uski slip `Meera L18 | Java | SQL` banegi.

## How it works

### Card ka state design karna

Sabse pehle fields dekho aur jo cheezein bahar se nahi badalni chahiye unhein lock karo. `name` aur `id` dono `private final` hain kyunki ek baar card issue ho gaya, to us card par member ki identity nahi badalti—aur constructor `null` ya blank (`isBlank()`) values par `IllegalArgumentException` throw karta hai taaki adhoora card kabhi ban hi na sake.

Books rakhne ke liye `titles` ek `private final String[]` hai jiski length `3` hai. Humne `ArrayList` ke bajay array isliye liya kyunki abhi humne lists nahi padhe hain—aur fixed-size shelf aapko full-shelf limit cleanly handle karna sikhati hai. Saath mein `count` `0` se shuru hota hai aur batata hai ki abhi kitne slots bhare hain. Yaad rakho: `titles.length` hamesha `3` rahega, bhale hi `0` kitaabein li hon, isliye `count` hi `slip()` ko khali slots ka `null` print karne se rokta hai.

### `borrow`, `slip`, aur `sameId` kaise kaam karte hain

Shelf mein kitaab jodne ka akela rasta `borrow(String title)` hai. Pehle yeh `null` ya blank (`isBlank()`) `title` par `IllegalArgumentException` throw karta hai, phir `if (count == titles.length)` check karke shelf bhari hone par turant `false` return kar deta hai—na koi out-of-bounds write. Warna title ko `titles[count]` par rakhta hai, `count` ko `1` badhata hai, aur `true` return karta hai. Order dhyan se dekho: agar pehle `count` badhaya aur baad mein assign kiya, to index `0` chhoot jayega aur teesri kitaab par crash ho jayega. Caller bas `borrow("Java")` bolta hai aur boolean sunta hai; woh kabhi `titles` array ko haath nahi lagata.

`slip()` print hone wali line `StringBuilder` se banata hai. Loop ke andar `line = line + title` likhne se har step par ek naya `String` object banta aur poora text copy hota hai. `StringBuilder` mein `name`, `" "`, `id`, aur har `" | "` + `titles[i]` append karne se ek hi buffer edit hota hai aur aakhir mein ek baar `toString()` chalta hai. Yahan `StringBuffer` ki zaroorat nahi kyunki is single-threaded desk par synchronization lock ka extra kharch bekaar hai, aur return type `String` hai taaki caller hamara buffer mutate na kar sake.

Aakhir mein `sameId(LibraryCard other)` `==` ke bajay `id.equals(other.id)` use karta hai. Do alag `new` calls se bane `LibraryCard` objects memory mein alag addresses par hote hain, isliye `a == b` hamesha `false` dega. Aur `new String("L18")` string pool ke bahar ek alag `String` object banata hai, isliye characters same hone par bhi `id == other.id` fail ho sakta hai.

| | `==` | `equals` |
| --- | --- | --- |
| Kya hai | Memory mein same object | Characters ka same sequence |
| Syntax | `a == b` | `id.equals(other.id)` |
| Kab use karo | Jab check karna ho ki dono variables ek hi card ko point kar rahe hain | Jab check karna ho ki dono cards ki membership id same hai |
| Speed ya memory | Ek reference comparison | Characters par loop chalta hai |
| Common pitfall | Pooled literals par `true`, par `new String` par `false` | `null` id par call karne se crash |

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Kya hai | Taiyaar immutable slip | Mutable buffer jo line banaye | Wahi buffer thread lock ke saath |
| Syntax | `toString()` ka return value | `line.append(title)` | `append` synchronization ke saath |
| Kab use karo | Final line screen ko dene ke liye | `slip()` ke loop mein line jodne ke liye | Sirf tab jab do threads ek buffer share karein |
| Speed ya memory | Loop mein `+` karne par har baar naya object | Ek hi buffer mein edits | Wahi edits, plus lock ka overhead |
| Common pitfall | Har kitaab par `slip = slip + title` | Aakhir mein `toString()` bhoolna | Single-threaded code mein lock ka kharch |

## Example

### Sab mila kar ek program kaise banta hai

Neeche ke chaar standalone programs ek hi `LibraryCard` class par bane hain—har ek apni `main` mein naya `LibraryCard` instance banakar ek feature dikhata hai:
1. **`IssueCard`** constructor validation ke saath ek naya valid card banata hai aur khaali slip print karta hai.
2. **`BorrowSlip`** ek card banakar `borrow(...)` se 3-book limit test karta hai aur `StringBuilder` se slip jodta hai.
3. **`SameReader`** check karta hai ki do card objects ek hi reader ke hain ya nahi—`==` nahi, `.equals()` se ID milakar.
4. **`InvalidCardInput`** usi class ko galat data (`"   "`, `null`) dekar prove karta hai ki guards invalid state ko andar nahi jaane dete.

Pehle ek naya card dekho jis par abhi koi kitaab nahi li gayi hai.

```java IssueCard.java run
public class IssueCard {
    public static void main(String[] args) {
        // a new card has a name and an id, and no books yet
        LibraryCard card = new LibraryCard("Meera", "L18");
        System.out.println(card.slip());
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
Meera L18
```

- Kyunki `count` `0` se shuru hota hai, `for` loop (`i < count`) ek baar bhi nahi chalta. `titles` ke teeno slots `null` hain, aur `slip()` unhein cleanly skip kar deta hai.

Ab 3-slot wali shelf par 4 kitaabein borrow karke dekho ki chauthi request par kya hota hai.

```java BorrowSlip.java run
public class BorrowSlip {
    public static void main(String[] args) {
        // the fourth borrow is refused; the array does not grow
        LibraryCard card = new LibraryCard("Meera", "L18");
        System.out.println(card.borrow("Java"));
        System.out.println(card.borrow("SQL"));
        System.out.println(card.slip());
        System.out.println(card.borrow("DSA"));
        System.out.println(card.borrow("OS"));
        System.out.println(card.slip());
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
true
true
Meera L18 | Java | SQL
true
false
Meera L18 | Java | SQL | DSA
```

- Java, SQL, aur DSA slots `0`, `1`, aur `2` mein jaate hain, jisse `count` `3` ho jaata hai. Jab `"OS"` aata hai, to `count == titles.length` true hota hai, isliye `borrow` array ko chhue bina `false` return kar deta hai.

Aakhir mein object identity (`==`) aur id matching (`sameId`) ka farak dekho jab ek id `new String` se bani ho.

```java SameReader.java run
public class SameReader {
    public static void main(String[] args) {
        // == is the object; sameId uses equals on the letters
        LibraryCard a = new LibraryCard("Meera", "L18");
        LibraryCard b = new LibraryCard("Meera K", "L18");
        LibraryCard c = new LibraryCard("Meera", new String("L18"));
        System.out.println(a == b);
        System.out.println(a.sameId(b));
        System.out.println(a.sameId(c));
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
false
true
true
```

- `a == b` `false` hai kyunki woh heap par do alag `LibraryCard` objects hain. `a.sameId(b)` aur `a.sameId(c)` dono `true` dete hain kyunki `equals` `"L18"` ke characters match karta hai, bhale hi `c` ki id pool ke bahar `new String("L18")` se bani ho.

Ab dekho jab koi blank `name` ya `null` book `title` bhejta hai: `LibraryCard` turant `IllegalArgumentException` ke saath fail-fast karta hai.

```java InvalidCardInput.java run
public class InvalidCardInput {
    public static void main(String[] args) {
        // null or blank name, id, and book title are rejected immediately
        try {
            new LibraryCard("   ", "L18");
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
        LibraryCard card = new LibraryCard("Meera", "L18");
        try {
            card.borrow(null);
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
Rejected: Name cannot be null or blank
Rejected: Title cannot be null or blank
```

- Constructor aur `borrow` mein `null` aur `isBlank()` check karne se har card par hamesha asli naam, id, aur book title hi save hota hai.

### Khud try karo

Maan lo Meera ke card (`id = "L18"`) par abhi sirf `"Java"` hai. `slip()` kya return karega, aur `"L18"` id wale doosre card ke saath `sameId` kya return karega?

:::answer
`slip()` `Meera L18 | Java` return karega. Doosre card par `sameId` `true` return karega chahe woh alag object ho aur naam thoda alag ho, jabki dono cards par `==` `false` dega.
:::

## Common mistakes

- `slip()` mein loop ko `count` ke bajay `titles.length` tak chalana, jisse khali slots ke liye `null` print ho jaata hai.
- `titles[count] = title` se pehle `count` badha dena, jisse index `0` chhoot jaata hai aur teesri kitaab par `ArrayIndexOutOfBoundsException` aata hai.
- Loop ke andar `StringBuilder` ke bajay `+` se slip jodna, jo har step par extra `String` copies banata hai.
- Cards ya ids ko `==` se compare karna, jisse `new String(...)` ya user input se aayi id match nahi hoti.
- `titles` ko public chhod dena taaki bahar ka code `borrow` ko bypass karke slots overwrite kar sake.

## Summary

- `LibraryCard` `name`, `id`, fixed `titles` array, aur `count` ko ek encapsulated type mein bandhta hai.
- `borrow` `count == titles.length` check karke teen-slot array ko bachata hai aur shelf full hone par `false` return karta hai.
- `slip` ek `StringBuilder` mein sirf `count` borrowed titles jodta hai aur ek immutable `String` return karta hai.
- `sameId` object references (`==`) ke bajay `equals` se id ke characters compare karta hai.
- `titles` ko private rakhne se callers ko `borrow` use karna padta hai aur array ki internal mechanics chhupi rehti hain.

## Practice

1. Meera ka card `"Java"`, phir `"SQL"`, phir `"DSA"`, phir `"OS"` borrow karta hai. Aakhri `borrow` kya return karega, aur uske baad `slip()` kya dikhayega?

:::answer
Aakhri `borrow` `false` return karega. Shelf ki length `3` hai aur Java, SQL, aur DSA use bhar chuke hain. `slip()` ab bhi `Meera L18 | Java | SQL | DSA` dikhayega kyunki `borrow` array ko chhue bina return kar jaata hai.
:::

2. Card `a` `new LibraryCard("Meera", "L18")` hai aur card `c` `new LibraryCard("Meera", new String("L18"))` hai. `a == c` aur `a.sameId(c)` kya print karenge?

:::answer
`a == c` `false` print karega kyunki dono variables heap par do alag objects ko point karte hain. `a.sameId(c)` `true` print karega kyunki `equals` `"L18"` ke characters compare karta hai, bhale hi ek id pooled literal na ho.
:::

## Interview Q&A

:::qa
Shelf length 3 ka array kyun hai, badhti hui list kyun nahi?
---
Yeh project jaan-boojh kar abhi tak padhe gaye core concepts par bana hai. Array ki length `3` fixed hai, isliye `borrow` ko `count` aur `titles.length` check karke shelf full hone par `false` return karna padta hai.
:::

:::qa
`slip()` `+` ya `StringBuffer` ke bajay `StringBuilder` kyun use karta hai?
---
Loop mein `+` har baar ek naya `String` copy banata hai. `StringBuilder` ek hi buffer mein likhta hai aur `toString()` par ek baar copy nikalta hai. `StringBuffer` synchronization lock jodta hai jiski is single-threaded desk par koi zaroorat nahi hai.
:::

:::qa
Member ids match karne ke liye `==` galat test kyun hai?
---
`==` check karta hai ki do references memory mein ek hi object ko point karte hain ya nahi. Do `LibraryCard` objects hamesha alag hote hain, aur runtime par bana `new String("L18")` pooled literal `"L18"` se alag object hota hai. `equals` asli characters compare karta hai.
:::

### Interview me ye bolo:

- "Constructor aur methods ke entry point par hi `null` ya `isBlank()` check lagane se object kabhi invalid state mein nahi aata."
- "Card IDs jaise strings ko hamesha `.equals()` se compare karte hain, `==` se nahi."
- "Loop mein slip ya report jodte waqt `StringBuilder` use karne se extra temporary strings nahi banti."

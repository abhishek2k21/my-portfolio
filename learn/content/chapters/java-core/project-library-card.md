---
title: Project: Library card
slug: project-library-card
section: java-core
description: Ek card naam, id, aur teen titles rakhta hai. Slip ek buffer mein banti hai, aur id equals se milti hai.
tags: [project, strings, classes]
template: concept
---

## Why it matters

Library ki desk member ka naam ek variable mein aur kitaabein doosri method ke locals mein nahi rakhti. Card ko chalna padta hai: issue, title borrow, slip print, aur doosre form pe wahi id pehchaan. Agar yeh steps `main` ki dhirri lines hon, chauthi kitaab slot ko chupke se overwrite karegi ya id check `==` se asli member ko mana kar dega. Interviewer ko yeh shape isliye pasand hai kyunki fields, limit, loop, aur `equals` ek type mein dikhte hain. Asli job mein membership slip woh hai jise screen print kar sake bina yeh jaane ki line kaise judi.

## Definition

Yeh project ek `LibraryCard` type hai. Woh naam, id, aur zyada se zyada teen titles rakhta hai. `borrow` title tab tak leta hai jab tak shelf bhari na ho. `slip` ek line return karti hai. `sameId` ids ko letters se compare karti hai.

Woh card socho jo library sach mein deti hai. Naam ek baar chhapa hai. Stamp ki jagah teen kitaabon ki hai, anant list nahi. Jagah bhar jaaye to clerk na kehta hai. Woh chautha khaana nahi banate.

Chhota example: Meera, id `L18`, Java aur SQL borrow ke saath, `Meera L18 | Java | SQL` print karti hai.

## How it works

Card ko tukdon mein banao. Print wali line se shuru mat karo.

Fields private hain. `name` aur `id` `final` hain kyunki yeh card member ka naam nahi badalta. `titles` length 3 ka `String` array hai, kisi borrow se pehle chuna hua, kyunki array badhta nahi. `count` 0 se shuru hota hai. Yahi batata hai kitne slots use hue, jo `titles.length` nahi hai. Khali slots `null` rehte hain. `slip` unhe print nahi karegi.

`borrow` hi akeli writer hai. Agar `count` pehle se 3 hai, woh `false` return karti hai aur assign nahi karti. Warna title `titles[count]` pe rakhti hai, phir `count` mein ek jodti hai, phir `true` return karti hai. Order maayne rakhta hai. Pehle `count` badhaoge to ek slot chhoot jaayega. Caller haan ya na sunta hai. Caller array nahi likhta. Yahi pichhle chapter ki abstraction hai: action `borrow` hai, shelf tareeka hai. Encapsulation yeh hai ki array private hai.

`slip` `StringBuilder` use karti hai. `line = line + title` wala loop har kitaab pe badhta hua text copy karta. Teen titles cost chhupa dete hain, aur aadat phir bhi galat hai. `append` naam, space, id, phir har use hue slot pe ` | ` aur title. `toString` ek baar, return pe. `StringBuffer` lock wala bhai hai. Is desk pe ek thread hai, isliye builder chuno. Return `String` hai, kyunki caller append jaari nahi rakhe.

`sameId` `id.equals` use karti hai, `==` nahi. Do cards alag objects hain chahe letters milen, isliye cards pe `==` false hai. Do ids bhi alag objects ho sakte hain same letters ke saath, kyunki `new String("L18")` pooled literal nahi hai. `equals` woh sawal hai jo desk poochti hai. `==` woh sawal hai "kya yeh wahi object hai?"

| | == | equals |
| --- | --- | --- |
| Kya hai | Wahi object | Wahi characters |
| Syntax | `a == b` | `id.equals(other.id)` |
| Kab use karo | Sach mein wahi card memory mein | Wahi membership id |
| Speed ya memory | Ek reference check | Characters pe chalta hai |
| Common pitfall | Do literals pe true, `new String` pe false | Null id pe call |

Kaun sa chunoon? Membership check `equals` hai. `==` tab rakho jab sawal ho "kya yeh wahi card hai jo maine abhi issue kiya?"

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| Kya hai | Taiyaar slip | Buffer jo use banaye | Wahi buffer, lock ke saath |
| Syntax | `toString` ka return | `line.append(title)` | `append`, aur lock |
| Kab use karo | Line jo screen ko do | `slip` ke andar ka loop | Buffer jo do threads share karein |
| Speed ya memory | Loop mein `+` se naya object | Ek buffer mein edits | Wohi edits, aur lock |
| Common pitfall | Har kitaab pe `slip = slip + title` | `toString` bhoolna | Is ek desk pe use karna |

Kaun sa chunoon? `StringBuilder` se banao. `String` return karo. Yahan `StringBuffer` mat use karo.

Abhi list type nahi hai, isliye shelf array hai aur limit asli hai. `try` nahi hai aur abstract class nahi hai. Bhari shelf `false` return karti hai. Throw nahi karti.

## Example

Naye card pe koi kitaab nahi. Line guess karo.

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
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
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
        return id.equals(other.id);
    }
}
```

**Expected output**

```output
Meera L18
```

Constructor do strings rakhta hai. `count` 0 hai, isliye `slip` ka loop nahi chalta. Line naam, space, aur id hai. Teen slots maujood hain aur `null` hain. Woh print nahi hote. Isliye loop `count` pe rukta hai, `titles.length` pe nahi.

Teen ki shelf pe chaar borrow. Booleans aur dono slips guess karo.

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
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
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
        return id.equals(other.id);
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

Java aur SQL aa jaate hain, aur beech ki slip dono dikhati hai. DSA teesra title hai, isliye agla `borrow` `true` hai aur aakhri slip mein teen titles hain. OS chauthi maang hai. `count` pehle se 3 hai, isliye `borrow` `false` return karti hai aur slip nahi badalti. Bhari shelf ka fix woh `false` hai, end ke baad likhai nahi. `titles[3]` throw karta, aur yeh program woh nahi karta.

Do forms, ek id, aur ek id `new String` se bani. Teen lines guess karo. Cards wahi object nahi hain. Ids milti hain.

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
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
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
        return id.equals(other.id);
    }
}
```

**Expected output**

```output
false
true
true
```

`a` aur `b` do `new` hain, isliye `==` false hai chahe dono ids `L18` hon. `sameId` `equals` use karti hai, isliye doosri line true hai. `c` `new String("L18")` se bana hai, jo pooled literal nahi, aur `equals` phir bhi true hai. `id == other.id` wala check us teesre card pe bug hota. `b` pe naam alag hai aur id phir bhi milti hai, jo desk chahti hai jab form naam thoda lamba likhe.

Khud try karo. Shelf pe sirf Java hai. `slip` kya return karti hai, aur id `L18` wala doosra card `sameId` pe kya deta hai?

:::answer
Agar naam aur id Meera aur L18 hon to slip Meera L18 | Java hai. sameId us card pe true hai jiski id L18 ho, chahe woh doosra object ho aur naam same na ho. Do cards pe == false hai. Id ke letters hi membership test hain.
:::

## Common mistakes

- `slip` ko `titles.length` tak ghumana aur khali slots ka `null` print karna.
- Assignment se pehle `count` badhana, taaki pehla title galat slot mein jaaye.
- Loop ke andar `+` se slip jodna. Letters milte hain aur copies woh hissa hai jo dikhta nahi.
- Cards ya ids ko `==` se compare karke us member ko mana karna jiski id runtime pe bani.
- `count` 3 hone pe `titles[count]` likhna. Method `false` return karti hai.
- `titles` public chhodna taaki `main` chautha title rakh sake aur `borrow` ko ignore kare.

## Summary

- **Ek type.** Card naam, id, shelf, aur count rakhta hai. `main` actions call karti hai.
- **Fixed shelf.** Teen slots. `borrow` false deti hai jab `count` length pe pahunch chuka ho.
- **Slip.** `StringBuilder` sirf use hue titles append karta hai. Return `String` hai.
- **Id.** `sameId` `equals` use karti hai. `==` poochta hai ki kya yeh wahi object hai.
- **Dono chhupao.** Array private hai, aur caller slot likhne ki jagah `borrow` kehta hai.

Aage abstract class hai, woh parent jise aap construct nahi karte. Library card ordinary class raha, kyunki ek card issue karne ke liye aadhe parent ki zaroorat nahi thi.

## Practice

1. Meera ka card Java, phir SQL, phir DSA, phir OS borrow karta hai. Aakhri `borrow` kya return karta hai, aur uske baad `slip` kya dikhati hai?

:::answer
Aakhri borrow false return karti hai. Shelf ki length 3 hai, aur Java, SQL, aur DSA use bhar chuke hain. slip phir bhi Meera L18 | Java | SQL | DSA dikhati hai. OS store nahi hota. Method assignment se pehle return karti hai, isliye array end ke baad nahi likha jata.
:::

2. Card `a` `new LibraryCard("Meera", "L18")` hai aur card `c` `new LibraryCard("Meera", new String("L18"))` hai. `a == c` aur `a.sameId(c)` kya print karte hain?

:::answer
a == c false print karta hai kyunki do variables do objects pe hain. a.sameId(c) true print karta hai kyunki equals L18 ke characters compare karta hai. new String aisa object banata hai jo pooled literal nahi, isliye ids pe == galat test hota. Desk ko letters chahiye.
:::

## Interview Q&A

:::qa
Shelf length 3 ka array kyun hai, badhti hui list kyun nahi?
---
Yeh project sirf woh use karta hai jo pehle ke chapters ne sikhaya. Array ki length fixed hai, isliye card teen titles rakh sakta hai aur chautha mana karta hai. borrow count ko titles.length se check karti hai aur end ke baad likhne ki jagah false return karti hai. Badhti hui list aage ka chapter hai. Use yahan lana yeh jhoot hota ki woh pehle se hai. false hi bhari shelf hai.
:::

:::qa
slip StringBuilder kyun use karti hai?
---
Loop mein har plus naya String banata hai aur ab tak ka text copy karta hai. Teen titles cost chhupa dete hain, aur aadat wahi hai jis se StringBuilder wale chapter ne roka tha. append ek buffer mein likhta hai. toString ek baar copy karta hai, aur wahi String screen print karti hai. StringBuffer lock jodta, is ek thread wali desk ko woh nahi chahiye. Return String hai kyunki caller buffer ko edit jaari nahi rakhe.
:::

:::qa
== membership test kyun nahi?
---
== poochta hai ki do variables ek object pe hain ya nahi. Do new se do LibraryCard objects kabhi wahi object nahi, chahe dono ids L18 hon. new String("L18") bhi literal se alag object hai, isliye ids pe == fail ho sakta hai jab letters milen. sameId equals call karti hai, jo characters pe chalti hai. Desk "same member" se yahi check maanti hai.
:::

:::qa
Caller kya nahi kar sakta?
---
Caller titles[i] nahi likhta aur khali null slots nahi padhta. borrow aur slip actions hain. Array, count, aur teen pe rukne ka faisla class ke andar rehte hain. Yahi abstraction hai. Fields pe private encapsulation hai, taaki main chautha title chupke se na rakh sake. Dono is card mein jaan boojh kar hain.
:::

:::qa
Naye card pe slip agar titles.length tak ghoome to kya hota hai?
---
count 0 hai aur teen slots null hain. titles.length tak ka loop un null ko append karega aur slip teen baar shabd null dikhayegi. Loop ki condition i < count hai taaki sirf borrowed titles aayein. Bilkul naye card pe loop ki body nahi chalti, aur line sirf naam aur id hai.
:::

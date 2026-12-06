---
title: Generics
slug: generics
section: java-core
description: Type-safe Box, generic methods, aur a simple bound.
tags: [generics, type-safety]
---

## Introduction

Generics compiler se type ka wada karwate hain. Abhishek, ek dabba jo kabhi naam rakhe aur kabhi score, bina bataye, woh dabba aage jaake galat cast pe girta hai. `Box<String>` keh deta hai: is dabbe mein `String` hai. `get` usi type ko lautata hai. Aap `(String)` khud nahi likhte. Compiler galat type ko compile se pehle rok deta hai.

Is chapter mein teen hisse hain. Pehle yeh, ki bina generics ke type kho jaata hai aur compiler check kya karta hai. Phir ek generic class, `Box<T>`, aur yeh baat ki `new T()` aasaan nahi hai. Ant mein bound: `T extends Comparable<T>`, jisse `bigger` number bhi le sake aur text bhi. Wildcards ka ek chhota note ant mein hai. Unhe lamba nahi karna.

Backend mein list of orders, list of payments, aur ek helper jo do amounts mein se bada chune, sab generics pe tikte hain. `List<String>` aur `List<Integer>` alag wade hain. UPI ka id text hai. Card ka fee number hai. Dono ko ek hi raw list mein daaloge to baad mein cast ki bhet mein milenge. Generic list woh bhet compile time pe rok deti hai.

Programs do hain. Pehla dabba do types ke saath. Doosra ek method jo compare kar sake. Dono ko chala ke output match karo. Angle brackets ko sajaawat mat samajhna. Woh type ka hissa hai.

## 1. Why generics

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: IRCTC keeps a typed box of items. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: A typed box
subtitle: Jaise IRCTC ek box ko sirf books ke liye lock kare
nodes: Box | Book | Count
captions: T | String | Integer
pill: ok | type safe
step: 1. Box of books | Galat cheez andar nahi jaati | focus: 0
step: 1. Box of counts | Integer alag box hai | focus: 0
step: 2. Book | "A typed box" mein Book Box aur Count ke beech hai. Neeche likha "String" batata hai ki is stop pe kya dekhna hai: Book ka matlab yahan String hai. | focus: 1
step: 3. Count | "A typed box" mein Count aakhri stop hai, Book ke baad. Neeche likha "Integer" batata hai ki is stop pe kya dekhna hai: Count ka matlab yahan Integer hai. | focus: 2
:::

### 1.1 Raw types lose the type

:::steps
title: Raw types lose the type
subtitle: Jaise Raw types lose the type ko chhote example se trace karo
nodes: Object | String | ClassCastException | Box
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Object | Generics se pehle collections rakhte the. | focus: 0
step: 2. String | Aap daalte, nikalte, aur khud cast karte. | focus: 1
step: 3. ClassCastException | Cast galat ho to runtime pe aati. | focus: 2
step: 4. Box | Program compile ho chuka hota tha. | focus: 3
:::

Generics se pehle collections `Object` rakhte the. Aap `String` daalte, `Object` nikalte, aur khud cast karte. Cast sahi ho to chalta. Cast galat ho to `ClassCastException` runtime pe aati. Program compile ho chuka hota tha. Customer ke request pe girta tha.

Raw type woh purani likhai hai jisme aap `Box` likhte ho aur `<String>` nahi likhte.

```text
Box name = new Box("Abhishek");
```

Is line mein compiler yeh nahi jaanta ki andar `String` hai. `get` aapko `Object` jaisa loose result deta hai. Aap us dabbe ko number ki tarah bhi treat kar baithoge. Compiler sirf warning dega, rokne ki poori taakat nahi. Naye code mein raw type mat likho. Warning ko "baad mein dekhenge" mat banao. Baad mein wahi cast girta hai.

`Box<String>` likhte hi `get` ka type `String` hai. `Box<Integer>` ka `get` `Integer` hai. Dono classes ek hi source se banti hain, par compiler do alag wade rakhta hai. `name.get()` pe aap `.length()` jaisa `String` ka kaam soch sakte ho. `score.get()` pe aap number soch sakte ho. Ek ko doosre mein daalne ki koshish compile pe rukti hai.

Raw type isliye ab bhi compiler mein hai kyunki purana code chalta rehna chahiye. Aapka naya `Box` us raste se na guzre. Agar koi library raw type return kare, to use seedha apni list mein mat bikhrao. Ek boundary pe type lagao, phir andar generic use karo.

### 1.2 The compiler checks

Generic check compile time ka hai. JVM ko runtime pe `Box<String>` aur `Box<Integer>` aksar ek hi `Box` dikhte hain. Ise type erasure kehte hain. Compiler brackets ka use karke galat assignment rokta hai, phir bytecode mein woh extra type hata deta hai. Isliye galat cast runtime tak pahunchti hi nahi, jab aap brackets sahi likhte ho.

Erasure ki ek seedhi keemat hai. Aap runtime pe `T` se naya object nahi bana sakte, kyunki asli class ka naam mita hua hota hai. Agle section ki dusri subsection isi keemat ko kholegi. Yahan itna hai: suraksha compiler ki hai. Running program ke paas woh brackets nahi hote.

`Box<String>` ko `Box<Object>` ki jagah nahi diya ja sakta. Dono ka rishta "String ek Object hai" se aage nahi badhta. Agar parent box mein koi `Integer` daal de, to jo code use `String` box samajh raha tha woh toot jayega. Compiler yeh daanav band karta hai. Is rule ko invariance kehte hain. `String` ka beta-baap `Object` se hai. `Box<String>` ka beta-baap `Box<Object>` se nahi hai.

Check ka faayda tab dikhta hai jab method lamba ho. `charge` ki list `List<Integer>` ho to aap usme `"UPI"` nahi daal sakte. Bina generics ke woh string list mein baith jaati, aur baad mein fee ka sum cast pe girta. Compiler ki ek line us poore debug se sasti hai. Brackets likhna us sasti line ka keemat hai.

Warning ko ignore karke raw aur generic milaoge to compiler "unchecked" bolega. Woh bol raha hai: is assignment ke baad main type ki zimmaari nahi leta. Use chhota karo. Boundary ke bahar raw type ko ek generic variable mein jaan ke daalo, aur us line pe nazar rakho.

## 2. A generic class

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: Uber keeps a typed box of items. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Store, do not construct
subtitle: Jaise Uber box ko value bahar se de, andar new T na ho
nodes: Caller | Box | Field
captions: value | T | final
pill: ok | stored
step: 1. Caller value deta hai | String aur Integer pehle se bane hain | focus: 0
step: 2. Box reference rakhta hai | new T() compile nahi hota | focus: 1
step: 3. Field | "Store, do not construct" mein Field aakhri stop hai, Box ke baad. Neeche likha "final" batata hai ki is stop pe kya dekhna hai: Field ka matlab yahan final hai. | focus: 2
:::

### 2.1 Box of T

:::steps
title: Box of T
subtitle: Jaise Box of T ko chhote example se trace karo
nodes: T | <T> | Box | String
captions: shuru | check | result | edge
pill: ok | trace
step: 1. T | Class ke naam ke baad likhte hi class ke andar ek type ki tarah chalta hai. | focus: 0
step: 2. <T> | Box use store karti hai, return karti hai, aur yeh nahi jaanti ki T String hai ya Integer. | focus: 1
step: 3. Box | Constructor ko milta hai. | focus: 2
step: 4. String | pehle autobox hoke banta hai, phir dabbe mein jaata hai. | focus: 3
:::

`T` type parameter hai. Class ke naam ke baad `<T>` likhte hi class ke andar `T` ek type ki tarah chalta hai. `Box` use store karti hai, return karti hai, aur yeh nahi jaanti ki `T` `String` hai ya `Integer`. Jo `new` karega, woh batayega.

```java BoxDemo.java run
class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxDemo {
    public static void main(String[] args) {
        // same Box class, two different type arguments
        Box<String> name = new Box<>("Abhishek");
        Box<Integer> score = new Box<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

`name` ek `Box<String>` hai. Constructor ko `"Abhishek"` milta hai. `get` wahi text lautata hai. `score` ek `Box<Integer>` hai. `10` pehle autobox hoke `Integer` banta hai, phir dabbe mein jaata hai. `println` us `Integer` ko `10` dikhata hai. Do lines yahi hain.

`new Box<>("Abhishek")` mein dahine side brackets khaali hain. Ise diamond kehte hain. Compiler baayi side se `String` padh leta hai. Aap `new Box<String>("Abhishek")` bhi likh sakte ho. Diamond us dohraane ko hata deta hai. Baayi side pe brackets khaali nahi chhod sakte. `Box name` raw ho jayega.

`value` private final hai. Constructor ke baad use badla nahi ja sakta. `get` use return karta hai, copy banane ka koi alag rule yahan nahi. `String` aur `Integer` dono immutable hain, isliye bahar wala code dabbe ke andar ka number badal nahi payega. Aapka khud ka mutable object ho to `get` usi reference ko dega. Woh alag zimmaari hai. Is program ka value badalta nahi.

`Box<int>` compile nahi hota. Type parameter reference maangta hai. `int` ki jagah `Integer` likho. `10` likhte hi autobox ho jayega, jaise `score` mein hua. UPI id ko `Box<String>` mein rakho. Card ki fee ko `Box<Integer>` mein rakho. Ek hi `Box<Object>` mein dono daal ke baad cast mat karo.

### 2.2 You cannot new T easily

`T item = new T();` compile nahi hota. Erasure ke baad compiler ko `T` ka asli constructor nahi dikhta. `T` kisi bhi class ka naam ho sakta hai. Kisi ke paas khali constructor hota hai, kisi ke paas nahi. `Integer` ka koi aisa khali `new` nahi jo aap yahan chaho. Compiler andaza nahi lagata.

```text
T item = new T();
```

Yeh line generic class ke andar allowed nahi hai. `Box` is problem se bachi hai, kyunki woh naya `T` banati hi nahi. Caller value bana ke deta hai. `"Abhishek"` pehle se `String` hai. `10` call se pehle `Integer` ban jaata hai. Constructor sirf `this.value = value` karta hai.

Agar sach mein andar naya object chahiye, to caller se factory lo, ya `Class<T>` token lo aur uske documented methods use karo. Woh agla level hai. Is chapter ka dabba store karta hai. Woh factory nahi hai. `new T()` se kaam chalaane ki koshish pe error aaye to use "thoda cast" se mat todna. Design wapas caller ke haath mein do: value bahar bano, dabba andar rakhe.

Array bhi `new T[10]` se nahi banta. Erasure ko array ka runtime component type chahiye hota hai, jo `T` ke paas nahi hai. Is chapter ko array ki yeh limit ek line mein kaafi hai. `Box` ek value rakhta hai, array of `T` nahi.

`private final T value` isliye theek hai kyunki `T` yahan ek field ka type hai, ek naya instance nahi. Field reference rakhti hai. `new` reference banane ki koshish hai. Dono ko ek mat samajhna. Store karna erasure ke baad bhi chal jaata hai. `new T()` nahi chalta.

## 3. Bounds

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: Google Maps keeps a typed box of items. In public, a person searches a place and the map draws a route.
:::

:::steps
title: The bigger value
subtitle: Jaise Google Maps do prices mein se badi chune, bound ke saath
nodes: Left | Bound | Right
captions: compare | extends | winner
pill: ok | bounded
step: 2. Bound compare kholta hai | Comparable type hi method mein aata hai | focus: 1
step: 2. Bada result lautata hai | 8 aur jdk jeet te hain | focus: 1
step: 1. Left | "The bigger value" mein Left pehla stop hai, Bound se pehle. Neeche likha "compare" batata hai ki is stop pe kya dekhna hai: Left ka matlab yahan compare hai. | focus: 0
step: 3. Right | "The bigger value" mein Right aakhri stop hai, Bound ke baad. Neeche likha "winner" batata hai ki is stop pe kya dekhna hai: Right ka matlab yahan winner hai. | focus: 2
:::

### 3.1 extends Comparable

:::steps
title: extends Comparable
subtitle: Jaise extends Comparable ko chhote example se trace karo
nodes: <T extends Comparable<T>> | T | Comparable | extends
captions: shuru | check | result | edge
pill: ok | trace
step: 1. <T extends Comparable<T>> | Bound type parameter ko seema deta hai. | focus: 0
step: 2. T | ka matlab hai: aisa type ho jo apne jaise type se compare ho sake. | focus: 1
step: 3. Comparable | Generic bound mein phir bhi likhte hain, nahi. | focus: 2
step: 4. extends | negative deta hai jab baaya chhota ho, zero jab barabar ho, positive jab baaya bada ho. | focus: 3
:::

Bound type parameter ko seema deta hai. `<T extends Comparable<T>>` ka matlab hai: `T` aisa type ho jo apne jaise type se compare ho sake. `Comparable` ek interface hai. Generic bound mein phir bhi `extends` likhte hain, `implements` nahi. Yeh likhai ka rule hai. `implements` yahan compile nahi hoga.

`compareTo` negative deta hai jab baaya chhota ho, zero jab barabar ho, positive jab baaya bada ho. `bigger` tab `a` return karta hai jab `a.compareTo(b) >= 0`. Warna `b` return karta hai. Barabar pe baaya wala rehta hai, kyunki `>=` hai.

```java MaxNumber.java run
public class MaxNumber {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the bound lets us call compareTo
        System.out.println(bigger(3, 8));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
8
jdk
```

`bigger(3, 8)` mein `3` aur `8` `Integer` ban jaate hain, kyunki `Integer` `Comparable<Integer>` hai. `3.compareTo(8)` negative hai, isliye method `8` return karta hai. Print `8` hai. `bigger("java", "jdk")` `String` pe chalta hai, kyunki `String` bhi `Comparable<String>` hai. Pehla alag character `a` aur `d` hai. `a` pehle aata hai, isliye `"java"` chhota hai aur method `"jdk"` return karta hai.

Method khud generic hai, class nahi. `static` ke baad `<T extends Comparable<T>>` likha hai, return type `T` se pehle. Ise generic method kehte hain. `Box` poori class ko `T` deta hai. `bigger` sirf is method ko `T` deta hai. Dono forms kaam ke hisaab se hain. Ek dabbe ka type class pe rehta hai. Ek compare ka type call pe rehta hai.

Bina bound ke `T` pe `compareTo` nahi milta. Compiler sirf itna jaanta hai ki `T` koi reference type hai. `Object` pe `compareTo` nahi hai. Bound woh method call legal banati hai. `String` aur `Integer` dono bound poori karte hain, isliye ek hi method text bhi leti hai aur number bhi. Koi apna class tabhi is method mein aayega jab woh `Comparable` implement kare.

`null` pe `compareTo` gir jayega. `bigger` null check nahi karta. Caller se non-null maango, ya method ke andar check likho. Do card fees ho to unhe `Integer` ki tarah is method mein de sakte ho. Do UPI ids text hon to `String` wala rasta chalega. `"java"` aur `"jdk"` isi text compare ka chhota demo hain. Case alag ho to order alag hoga, kyunki `compareTo` character codes dekhta hai.

### 3.2 A one-line note on wildcards

:::steps
title: A one-line note on wildcards
subtitle: Jaise A one-line note on wildcards ko chhote example se trace karo
nodes: ? | List<?> | String | ? extends Number
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ? | Wildcard ka matlab hai "koi type, jiska naam main nahi le raha". | focus: 0
step: 2. List<?> | ek aisi list hai jisme item ka type anjaan hai. | focus: 1
step: 3. String | Aap size poochh sakte ho. | focus: 2
step: 4. ? extends Number | Aap andar nahi daal sakte, kyunki compiler ko nahi pata us jagah legal hai ya nahi. | focus: 3
:::

Wildcard `?` ka matlab hai "koi type, jiska naam main nahi le raha". `List<?>` ek aisi list hai jisme item ka type anjaan hai. Aap size poochh sakte ho. Aap `String` andar nahi daal sakte, kyunki compiler ko nahi pata us jagah `String` legal hai ya nahi.

`? extends Number` ka matlab hai list kisi `Number` ke subtype ki hai, jaise `Integer` ya `Double`. Aap padh sakte ho, `Number` ki tarah. Likhna phir bhi band rehta hai, kyunki subtype pata nahi. Is chapter mein aapka kaam `Box<T>` aur `<T extends Comparable<T>>` hai. Wildcard ko itna pehchaan kaafi hai. Lamba PECS abhi nahi.

> Yaad rakho: Box<T> type ka wada compiler check karta hai. new T() erasure ki wajah se nahi banta. Bound mein extends likhte hain, chahe seema ek interface ho.

## Summary

- **1. Why generics.** Generics se pehle collections `Object` rakhte the.
- **2. A generic class.** Class ke naam ke baad `<T>` likhte hi class ke andar `T` ek type ki tarah chalta hai.
- **3. Bounds.** `<T extends Comparable<T>>` ka matlab hai: `T` aisa type ho jo apne jaise type se compare ho sake.
- Box<T> type ka wada compiler check karta hai. new T() erasure ki wajah se nahi banta. Bound mein extends likhte hain, chahe seema ek interface ho.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Raw `Box` type ke saath `get` ka type kyun kho jaata hai? Galat cast runtime pe kya exception deti hai?

:::answer
**Jawab:** Raw `Box` pe `get` ka type kho jaata hai kyunki aap `<String>` likhte hi nahi. Compiler andar `String` ka wada nahi rakhta. `get` erasure ke baad `Object` jaisa loose result deta hai. Galat cast, jaise us text ko `Integer` banana, runtime pe `ClassCastException` deti hai.

1. `new LooseBox("Abhishek")` value `String` hai, par variable raw hai. Brackets gayab hain.
2. Sahi cast `(String) raw.get()` chalti hai. Pehli line `Abhishek`.
3. `(Integer) raw.get()` compiler ko sirf warning deti hai, kyunki raw type pe woh zimmaari chhod chuka hai.
4. Runtime pe object `String` hai aur cast `Integer` maangti hai. Doosri line `ClassCastException`.
5. `null` ko `Integer` banana throw nahi karta. Teesri line `null` hai. Nuksan tab hai jab andar galat non-null type ho.

Naye code mein raw type mat likho. `Box<String>` pe yeh galat cast compile hi nahi hoti.

```java RawCastAnswer.java run
class LooseBox<T> {
    private final T value;

    LooseBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class RawCastAnswer {
    public static void main(String[] args) {
        // a raw box forgets the type, so a wrong cast fails at runtime
        LooseBox raw = new LooseBox("Abhishek");
        System.out.println((String) raw.get());
        try {
            Integer score = (Integer) raw.get();
            System.out.println(score);
        } catch (ClassCastException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
        LooseBox rawNull = new LooseBox(null);
        System.out.println(String.valueOf((Integer) rawNull.get()));
    }
}
```

**Expected output**

```output
Abhishek
ClassCastException
null
```

**Edges:** Khali box `new LooseBox(null)` cast pe nahi girta. Ek hi sahi value ho to pehli line wahi value hai. Doosri galat cast har baar `ClassCastException` hai jab value `String` ho aur cast `Integer` ho. Warning ko "baad mein" mat chhodo. Wahi cast customer ke request pe girti hai.
:::

2. `Box<String>` ko `Box<Object>` ki jagah pass karna compiler kyun rokta hai?

:::answer
**Jawab:** Compiler `Box<String>` ko `Box<Object>` ki jagah pass nahi karne deta, kyunki generic type invariant hota hai. `String` `Object` ka subtype hai. `Box<String>` `Box<Object>` ka subtype nahi hai. Agar assignment chalne dete, to koi `Object` wale box mein `Integer` daal deta, aur jo code use `String` box samajh raha tha woh baad mein toot jaata.

1. `Slot<String> name` sirf `String` rakhta hai. `get` ka type `String` hai. Pehli line `Abhishek`.
2. `Slot<Object> slot` alag wada hai. Usme `Integer` `10` pada hai. Doosri line `10`.
3. `slot = name` likhoge to compiler rukta hai. Dono brackets alag hain, isliye dono variables alag type hain.
4. Andar `10` pehle se `Integer` bana hai. Yeh `name` wale box mein daalne ki koshish bhi compile pe rukti hai.
5. Program dono boxes ko alag rakhta hai. Output do alag values hai, ek shared box nahi.

Yahi rukawat lambi `charge` list ko `"UPI"` jaise text se bachati hai jab list `List<Integer>` ho.

```java BoxInvarianceAnswer.java run
class Slot<T> {
    private final T value;

    Slot(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxInvarianceAnswer {
    public static void main(String[] args) {
        // Box<String> and Box<Object> stay separate types
        Slot<String> name = new Slot<>("Abhishek");
        Slot<Object> slot = new Slot<>(Integer.valueOf(10));
        System.out.println(name.get());
        System.out.println(slot.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

**Edges:** `null` `Slot<String>` mein ja sakta hai, aur woh phir bhi `Slot<Object>` nahi ban jaata. Ek hi item wale box ka `get` wahi item deta hai. Khali... box ka constructor value maangta hai, isliye bina value ke `new Slot<>()` compile nahi hota. Wildcard `Slot<?>` padhne ke liye alag sawal hai. Likhna usme bhi band rehta hai.
:::

3. `BoxDemo` mein `name.get()` `Abhishek` kyun deta hai, aur `score` ke `10` ko `Integer` kaun banata hai?

:::answer
**Jawab:** `name.get()` `Abhishek` isliye deta hai kyunki constructor ne wahi `String` store kiya aur `get` use lautata hai. `score` ke `10` ko `Integer` autobox banata hai. Constructor `T` maangta hai, `T` yahan `Integer` hai, aur `int` seedha type argument nahi ban sakta. Compiler `Integer.valueOf(10)` laga deta hai.

1. `NameBox<String> name` ka `get` `String` return karta hai. Pehli line `Abhishek`.
2. `10` source mein primitive literal hai.
3. `new NameBox<>(10)` diamond se `Integer` padhta hai. Autobox `10` ko `Integer` object banata hai, phir field mein rakhta hai.
4. `println` us object ko `10` dikhata hai. Doosri line `10`.
5. `getClass().getSimpleName()` batata hai runtime class `Integer` hai. Teesri line wahi hai. Yeh `int` nahi raha.

Do boxes ek hi class `NameBox` se bante hain. Wada brackets ka hai.

```java TypedBoxAnswer.java run
class NameBox<T> {
    private final T value;

    NameBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class TypedBoxAnswer {
    public static void main(String[] args) {
        // 10 is autoboxed to Integer before the box stores it
        NameBox<String> name = new NameBox<>("Abhishek");
        NameBox<Integer> score = new NameBox<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
        System.out.println(score.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
10
Integer
```

**Edges:** `new NameBox<Integer>(null)` store ho jata hai. `get` null deta hai, aur us null pe `getClass()` girta hai. Ek character ka naam, jaise `"A"`, bhi `String` hai. Doosri baar `get` wahi value dubara deta hai, copy ka alag number nahi. `NameBox<int>` compile nahi hota.
:::

4. Diamond `new Box<>("Abhishek")` baayi side ke type ko kaise padhta hai? Khaali `Box` bina brackets ke kya ban jaata hai?

:::answer
**Jawab:** Diamond `new Box<>("Abhishek")` baayi side ka type padhta hai. `Box<String> name` pehle hi keh chuka hai ki `T` `String` hai, isliye khaali `<>` ka matlab `Box<String>` hai. Bina brackets ke `Box` raw type ban jaata hai. Uspe `get` compiler ke liye loose `Object` hai, chahe andar ab bhi `String` ho.

1. Baayi side `OpenBox<String>` hai.
2. `new OpenBox<>("Abhishek")` brackets khaali hain. Compiler `String` baayi side se bhar deta hai.
3. `get()` wahi text lautata hai. Pehli line `Abhishek`.
4. `OpenBox raw = name` brackets hata deta hai. Yeh raw variable hai.
5. `raw.get()` compile time pe `Object` jaisa hai. Runtime class phir bhi `String` hai. Doosri line `String`.

Diamond dohraane ko hataata hai. Raw type wada hataata hai.

```java DiamondReadAnswer.java run
class OpenBox<T> {
    private final T value;

    OpenBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class DiamondReadAnswer {
    public static void main(String[] args) {
        // the diamond copies the type argument from the left
        OpenBox<String> name = new OpenBox<>("Abhishek");
        OpenBox raw = name;
        System.out.println(name.get());
        System.out.println(raw.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
String
```

**Edges:** Baayi side pe `<>` khali nahi chhod sakte. `OpenBox name` bina brackets raw hai. Khali string `""` bhi `String` hai, `get` use hi dega. `null` store karoge to `getClass()` gir jayega, isliye upar wali doosri line non-null value pe hai. Ek hi box do variables se dikhe, typed aur raw, tab bhi object ek hai.
:::

5. `new T()` generic class ke andar compile kyun nahi hota? `Box` naya value kaise paata hai?

:::answer
**Jawab:** `new T()` generic class ke andar compile nahi hota kyunki erasure ke baad compiler ko `T` ka asli constructor nahi dikhta. `T` kisi bhi class ka naam ho sakta hai. Kisi ke paas khali constructor hota hai, kisi ke paas nahi. `Box` naya value isliye nahi banata. Caller value bana ke deta hai, aur constructor sirf `this.value = value` karta hai.

1. `"Abhishek"` call se pehle hi `String` hai. `Held` use store karta hai.
2. `get` wahi reference lautata hai. Pehli line `Abhishek`.
3. `new T()` likhoge to compile rukta hai. `Integer` ka koi khali `new` nahi jo yahan chaho.
4. Khali string `""` ek asli value hai. `isEmpty()` true hai. Doosri line `true`. Yeh null nahi hai.
5. `null` bhi store ho sakta hai, kyunki `T` reference hai. Teesri line `null`. Box ne use banaya nahi. Caller ne diya.

Store karna erasure ke baad bhi chalta hai. `new T()` nahi chalta.

```java CallerValueAnswer.java run
class Held<T> {
    private final T value;

    Held(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class CallerValueAnswer {
    public static void main(String[] args) {
        // the caller builds the value; the box only stores the reference
        Held<String> name = new Held<>("Abhishek");
        System.out.println(name.get());
        System.out.println(new Held<>("").get().isEmpty());
        System.out.println(String.valueOf(new Held<String>(null).get()));
    }
}
```

**Expected output**

```output
Abhishek
true
null
```

**Edges:** Ek hi value do baar `get` karoge to wahi text aata hai. `new Held<Integer>(10)` mein `10` caller ki taraf autobox hota hai, box ke andar `new Integer` haath se nahi likha jata. Array `new T[10]` bhi isi erasure ki wajah se nahi banta. Factory chahiye ho to caller se factory lo, `new T()` se kaam mat chalao.
:::

6. Bound mein `Comparable` interface hai, phir bhi `extends` kyun likha hai? `bigger(3, 8)` `8` kyun deta hai?

:::answer
**Jawab:** Bound mein `Comparable` interface hai, phir bhi `extends` isliye likha hai kyunki type-parameter ki seema ka keyword `extends` hi hai. `implements` wahan compile nahi hota. `bigger(3, 8)` `8` deta hai kyunki `3.compareTo(8)` negative hai, `>= 0` fail hota hai, aur method `b` return karta hai.

`compareTo` negative deta hai jab baaya chhota ho, zero jab barabar ho, positive jab baaya bada ho.

1. `3` aur `8` `Integer` ban jaate hain. `Integer` `Comparable<Integer>` hai, isliye bound poori hoti hai.
2. `Integer.valueOf(3).compareTo(8)` ka result `-1` hai. Pehli line `-1`. Baaya chhota hai.
3. `bigger` mein `if (a.compareTo(b) >= 0)` false hai. `return b` chalta hai. Doosri line `8`.
4. `bigger(8, 8)` pe `compareTo` zero hai. `>= 0` true hai, isliye baaya wala rehta hai. Teesri line `8`.
5. Bina bound ke `T` pe `compareTo` milta hi nahi, kyunki `Object` pe woh method nahi hai.

Barabar pe left isliye jeetta hai kyunki test `>` nahi, `>=` hai.

```java BoundBiggerAnswer.java run
public class BoundBiggerAnswer {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // 3 compared with 8 is negative, so the method returns 8
        System.out.println(Integer.valueOf(3).compareTo(8));
        System.out.println(bigger(3, 8));
        System.out.println(bigger(8, 8));
    }
}
```

**Expected output**

```output
-1
8
8
```

**Edges:** `null` pe `compareTo` `NullPointerException` deta hai. `bigger` null check nahi karta. Ek hi number `bigger(8, 8)` left ko rakhta hai. `String` bhi yeh bound poori karta hai, agla sawal usi pe hai. Jo class `Comparable` implement na kare, woh is method mein aati hi nahi.
:::

7. `"java"` aur `"jdk"` mein `bigger` `"jdk"` kyun chunta hai? `compareTo` pehla alag character kahan dekhta hai?

:::answer
**Jawab:** `bigger` `"jdk"` chunta hai kyunki `"java".compareTo("jdk")` negative hai. `compareTo` pehla character dekhta hai jo alag ho. Dono strings `j` se shuru hoti hain. Doosra character `a` aur `d` hai. `a` pehle aata hai, isliye `"java"` chhoti hai aur method daayi wali string return karta hai.

1. Index `0` dono pe `j` hai. Pehli line `j`. Yahan farak nahi.
2. Index `1` pe `"java"` ka character `a` hai. Doosri line `a`.
3. Index `1` pe `"jdk"` ka character `d` hai. Teesri line `d`.
4. Char codes mein `a` `d` se chhota hai. Farak `97 - 100` yani `-3` hai. Chauthi line `-3`.
5. Negative hone se `>= 0` fail hota hai. `bigger` `"jdk"` return karta hai. Paanchvi line `jdk`.

Case alag ho to order alag hoga, kyunki yeh compare character codes dekhta hai, dictionary ki narmi nahi.

```java TextBiggerAnswer.java run
public class TextBiggerAnswer {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the first different character is a versus d
        System.out.println("java".charAt(0));
        System.out.println("java".charAt(1));
        System.out.println("jdk".charAt(1));
        System.out.println("java".compareTo("jdk"));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
j
a
d
-3
jdk
```

**Edges:** Dono strings barabar hon to `compareTo` zero hai aur `bigger` baayi wali rakhta hai. Ek character wala pair `"a"` aur `"d"` index `0` pe hi alag hai. Khali string `""` `"jdk"` se chhoti hoti hai, kyunki pehla string doosre ka prefix khatam ho chuka hota hai. `null` pe `compareTo` girta hai.
:::

## Assignment

`Pair.java` likho. Generic class `Pair<T>` do fields rakhe, `left` aur `right`, dono private final. Constructor dono values le. `getLeft` aur `getRight` unhe return karein. `new T()` andar mat likhna. Dono values caller dega.

`main` mein ek `Pair<String>` banao jiske left pe `"UPI"` ho aur right pe ek sample handle, jaise `"abhi@upi"`. Ek `Pair<Integer>` banao jiske left pe `10` ho aur right pe `15`, jaise do card fees. Char values print karo, har value alag line pe.

Bonus method `bigger` ko copy karke ek `smaller` likho, same bound ke saath. `compareTo` jab negative ho to baaya return karo, warna daaya. `smaller(3, 8)` se `3` aana chahiye. `smaller("java", "jdk")` se `"java"` aana chahiye. Wildcard is assignment mein nahi chahiye.

Rules:

- Raw `Pair` mat banana. Brackets mein type likho.
- `Pair<int>` mat likhna. Number ke liye `Integer` use karo.
- Field private final rakho. Bahar se seedha field mat badalna.
- Poora solution yahan nahi hai. Fields, methods, aur do pairs upar hain.
- Program compile ho aur values usi order mein aayein jis order mein aap print call likho.

## Q&A

:::qa
Generics se type safe kaise rehti hai?
---
`Box<String>` compiler se kehta hai ki andar text hai. `get` `String` deta hai, `Object` nahi, aur aap khud cast nahi likhte. `Box<Integer>` mein text daalne ki koshish compile pe rukti hai. Galat cast ka `ClassCastException` us request tak pahunchta hi nahi.

Raw `Box` yeh wada hata deta hai. `get` loose ho jaata hai aur warning aati hai. Purana code isi style mein tha. Naya code brackets ke saath likho. UPI ka id `Box<String>` mein rahe. Card ki fee `Box<Integer>` mein rahe. Dono ko ek raw dabbe mein mat milaao.
:::

:::qa
Type erasure ka Box pe kya asar hai?
---
Compiler brackets se check karta hai, phir bytecode mein `Box<String>` aur `Box<Integer>` aksar ek hi `Box` ban jaate hain. Runtime pe asli type parameter mita hua hota hai. Isliye check compile ka hai, JVM ke har `get` pe alag se nahi.

Erasure ki wajah se `new T()` nahi chalta. Compiler ko pata nahi `T` ka kaun sa constructor call karna hai, aur har `T` ke paas khali constructor hota bhi nahi. `Box` value bahar se lekar store karta hai. Woh naya `T` banane ki koshish nahi karta. Store chalta hai. `new T()` nahi.
:::

:::qa
Box<String> Box<Object> kyun nahi hai?
---
`String` ek `Object` hai, par `Box<String>` ek `Box<Object>` nahi hai. Agar hota, to koi us box mein `Integer` daal sakta, aur jo code `String` expect kar raha tha woh cast pe girta. Compiler yeh conversion band karta hai. Ise invariance kehte hain.

`name` ko `score` mein nahi daal sakte. Dono `Box` hain, type parameter alag hai. Method agar kisi bhi box ka size maange, to wildcard `List<?>` jaisa chhota tool hai. Is chapter ka `Box` apna `T` naam ke saath rakhta hai. Use `Object` wale box mein zabardasti mat daalo.
:::

:::qa
new T() kyun nahi likh sakte?
---
`T item = new T();` compile nahi hota. Erasure `T` ka class naam hata deti hai, aur language yeh nahi maan sakti ki har type ka khali constructor hai. `Integer` us andaze mein nahi banta. Array `new T[10]` bhi isi family ki limit hai.

`Box` isliye constructor mein value leta hai. `"Abhishek"` caller banata hai. `10` autobox hoke caller ki taraf se aata hai. Dabba reference rakhta hai. Naya instance banana ho to caller se factory ya `Class<T>` lena agla topic hai. Is chapter mein `new T()` ko error se "fix" mat karna. Value bahar se do.
:::

:::qa
Comparable bound pe extends kyun hai, implements kyun nahi?
---
Type parameter ki seema `extends` se likhi jaati hai, chahe seema class ho ya interface. `T extends Comparable<T>` sahi hai. `T implements Comparable<T>` generic bound mein nahi chalega. `Comparable` interface hi hai. Likhai ka keyword phir bhi `extends` hai.

Bound ke baad `compareTo` call legal hai. `bigger(3, 8)` `Integer` pe chalta hai aur `8` deta hai, kyunki 3 chhota hai. `bigger("java", "jdk")` `"jdk"` deta hai, kyunki pehle alag character pe `"java"` chhota padta hai. Bina bound ke `T` pe `compareTo` compile nahi hota.
:::

:::qa
Wildcard is chapter mein kitna jaanna hai?
---
`?` ka matlab anjaan type hai. `List<?>` pe aap size padh sakte ho. Aap `String` add nahi kar sakte, kyunki compiler ko item ka type nahi pata. `? extends Number` padhne ke liye hai, kisi `Number` subtype ki list. Likhna usme bhi band rehta hai.

`Box<T>` aur `bigger` ka bound aapka asal tool hai. Wildcard ko ek pehchaan ki tarah rakho, lamba design abhi nahi. Jab method sirf list ka size maange aur type ka naam bekaar ho, tab `?` yaad aayega. Jab type ko return karna ho, tab naam wala `T` rakho.
:::

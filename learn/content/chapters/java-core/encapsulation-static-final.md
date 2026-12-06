---
title: Encapsulation/Static/Final
slug: encapsulation-static-final
section: java-core
description: private fields, static members, aur final variables.
tags: [encapsulation, static, final]
---

## Introduction

Encapsulation ka matlab hai data ko class ke andar rakhna, aur bahar se sirf methods dena. Abhishek, ek locker ka pin number usi locker ka raaz hai. Bahar wala banda pin padh ke print nahi kar sakta. Woh sirf ek try bhejta hai, aur locker haan ya na bolta hai. Java mein yeh `private` field aur ek method se banta hai.

Is chapter ke doosre hisse `static` ke hain. `static` cheez object ki nahi, class ki hoti hai. Sau lockers bhi hon, unka count ek hi number hai. Teesra hissa `final` hai. `final` variable ek baar set hota hai. `final` method override nahi hota. `final` class extend nahi hoti.

Backend mein yeh teen words ek saath aate hain. User ka password hash `private` hona chahiye. GST ka percent `static final` hona chahiye, kyunki woh har bill pe same rule hai aur beech request mein badalna nahi chahiye. Jo number har object ka apna hai, jaise is locker ka pin, woh static nahi hona chahiye. Galat jagah static lagaoge to do users ek dusre ka data dekhne lagte hain.

Programs chhote hain. Pehle soch ke chalao, phir output match karo. Integer pe leading zero mat lagana. Java mein aisa literal alag number system ban jaata hai. Is chapter ke numbers seedhe decimal hain: 1234, 3, 18, 100, 50.

## 1. Encapsulation

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: pIN ko private rakhta hai aur bahar se sirf haan ya na deta hai.
en: IRCTC keeps a PIN private and answer only yes or no from the outside. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Private PIN
subtitle: Jaise IRCTC PIN ko open method ke peeche rakhe
nodes: PIN | open | Caller
captions: private field | gate | outside
pill: ok | hidden
step: 1. PIN class ke andar hai | main field ko dot se nahi padh sakta | focus: 0
step: 2. open try check kare | 1234 true deta hai aur 1111 false | focus: 1
step: 3. Caller | "Private PIN" mein Caller aakhri stop hai, open ke baad. Neeche likha "outside" batata hai ki is stop pe kya dekhna hai: Caller ka matlab yahan outside hai. | focus: 2
:::

### 1.1 private fields

:::steps
title: private fields
subtitle: Jaise private fields ko chhote example se trace karo
nodes: private | main | pin | open
captions: shuru | check | result | edge
pill: ok | trace
step: 1. private | field sirf usi class ke code se dikhti hai. | focus: 0
step: 2. main | Doosri class, chahe woh same file ke mein ho, us field ko dot se nahi padh sakti aur nahi likh sakti. | focus: 1
step: 3. pin | Locker ka isi liye private hai. | focus: 2
step: 4. open | Program pin ko print nahi karta. | focus: 3
:::

`private` ek access modifier hai. `private` field sirf usi class ke code se dikhti hai. Doosri class, chahe woh same file ke `main` mein ho, us field ko dot se nahi padh sakti aur nahi likh sakti. Locker ka `pin` isi liye private hai. Program pin ko print nahi karta. Woh sirf `open` ka result print karta hai.

Yeh limit object ki nahi, class ki hai. `Locker` ke andar koi method doosre `Locker` object ka private pin dekh sakta hai, kyunki dono ka class same hai. Bahar ki class, jaise koi `Checkout`, `locker.pin` likhegi to compiler rok dega. Guard class ke darwaze pe hai, har object ke alag taale pe nahi.

```text
locker.pin
```

Yeh line `main` mein allowed nahi hai. Pin ko bahar nikalne ka koi seedha rasta nahi rakha gaya. Agar kal ko koi debug ke liye pin print karna chahe, to woh `Locker` ke andar ek method likhega, aur us method ko soch samajh kar public karega. Seedha field public kar dena encapsulation todna hai.

Backend mein yahi rule password, token, aur card ke last digits pe lagta hai. API response mein poora secret mat daalo. Method yeh bataaye ki try sahi hai ya nahi, ya last four digits kya hain. Poora number field mein private rahe. UPI handle agar sensitive hai, to usse bhi getter se soch ke do, field ko open mat chhodo.

Private se test likhna thoda alag hota hai. Test bahar se pin set nahi karega. Woh constructor ko pin dega, phir `open` ko sahi try aur galat try dega. Yahi `Locker` ka program karta hai. Behavior test hota hai, field ki chori nahi.

### 1.2 Methods as the gate

Method woh gate hai jahan se bahar ka code andar ke data ko chhoo sakta hai. `open` ek `int` try leta hai aur `boolean` deta hai. Sahi pin pe `true`. Galat pin pe `false`. Method pin return nahi karta. Caller ko raaz nahi milta, faisla milta hai.

Gate pe aap rule bhi rakh sakte ho. Is program ka `open` sirf barabari check karta hai. Asli locker mein aap tries gin sakte ho, teen ke baad band kar sakte ho, aur galat try pe wait laga sakte ho. Woh saara code `open` ke andar aayega. Bahar wala `main` phir bhi sirf `open` call karega. Rule badlega to ek method badlega, har caller nahi.

`MAX_TRIES` is class pe `static final` hai aur value 3 hai. Program abhi tries ginne ka loop nahi chalata. Constant isliye rakha hai ki limit ek naam se dikhe. Baad mein jab aap counter jodoge, to number 3 ko code mein chhupakar mat likhna. `MAX_TRIES` bolo. Naam wale constant ko magic number se behtar maante hain, kyunki 3 akela yeh nahi batata ki woh tries hain ya kuch aur.

Neeche ka program pin, count, aur constant ko ek saath dikhata hai. Abhi `open` ko gate ki tarah padho. Agle sections usi file ke `static` aur `final` hisse ko kholenge.

```java Locker.java run
public class Locker {
    private int pin;
    private static int lockers = 0;
    static final int MAX_TRIES = 3;

    Locker(int pin) {
        this.pin = pin;
        lockers = lockers + 1;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }

    static int count() {
        return lockers;
    }

    public static void main(String[] args) {
        // wrong pin stays false; count is shared by the class
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
        System.out.println(Locker.count());
        System.out.println(Locker.MAX_TRIES);
    }
}
```

**Expected output**

```output
true
false
1
3
```

Constructor `1234` ko `this.pin` mein rakhta hai. `this.pin` object ka field hai. Parameter ka naam bhi `pin` hai, isliye `this` zaroori hai, warna aap parameter ko usi parameter mein daal doge. Pehli `open(1234)` field se match karti hai, isliye `true`. Doosri `open(1111)` match nahi karti, isliye `false`. Pin screen pe kabhi nahi aaya.

`lockers = lockers + 1` constructor mein hai. Ek object bana, count 1 hua. `Locker.count()` woh shared number lautata hai. `Locker.MAX_TRIES` constant 3 print karta hai. Char lines isi order mein hain: true, false, 1, 3.

Agar `main` pin ko seedha padhna chahe, to woh nahi padh sakta. Gate `open` hai. Count ke liye alag gate `count` hai, aur woh number secret nahi hai, isliye return ho sakta hai. Har cheez private kar dena aur phir koi method na dena class ko band dabba bana deta hai. Encapsulation chhupana aur kaam dena dono hai.

## 2. static

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: order count sab orders ke beech ek shared static number rakhta hai.
en: Uber keeps one shared static order count across orders. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Shared order count
subtitle: Jaise Uber har naye order pe ek class count badhaye
nodes: Order | count | Class
captions: new object | static field | one number
pill: ok | shared
step: 2. Naya order banta hai | Static count ek se badhta hai | focus: 1
step: 2. Doosra order wahi number dekhe | Count kisi ek order ka pin nahi hai | focus: 1
step: 1. Order | "Shared order count" mein Order pehla stop hai, count se pehle. Neeche likha "new object" batata hai ki is stop pe kya dekhna hai: Order ka matlab yahan new object hai. | focus: 0
step: 3. Class | "Shared order count" mein Class aakhri stop hai, count ke baad. Neeche likha "one number" batata hai ki is stop pe kya dekhna hai: Class ka matlab yahan one number hai. | focus: 2
:::

### 2.1 Class level not object level

:::steps
title: Class level not object level
subtitle: Jaise Class level not object level ko chhote example se trace karo
nodes: static | new Locker | pin | lockers
captions: shuru | check | result | edge
pill: ok | trace
step: 1. static | field class ke paas ek baar rehta hai. | focus: 0
step: 2. new Locker | Har uski nayi copy nahi banata. | focus: 1
step: 3. pin | static nahi hai, isliye har locker ka pin alag ho sakta hai. | focus: 2
step: 4. lockers | static hai, isliye saare lockers ek hi count dekhte hain. | focus: 3
:::

`static` field class ke paas ek baar rehta hai. Har `new Locker` uski nayi copy nahi banata. `pin` static nahi hai, isliye har locker ka pin alag ho sakta hai. `lockers` static hai, isliye saare lockers ek hi count dekhte hain. Program mein ek hi `new` hai, isliye count 1 print hota hai.

Count shuru mein 0 hai, kyunki field pe `= 0` likha hai. Class jab pehli baar use hoti hai, yeh static field set hota hai. Phir constructor har naye object pe usme ek jodta hai. Doosra `new Locker(9999)` hota to wahi static variable 2 ho jaata. Pehla object bhi `count()` se 2 hi dekhta. Doosra object bhi 2 hi dekhta. Number objects ke beech banta nahi. Woh class pe ek hai.

`count` method bhi `static` hai. Use object ki zaroorat nahi. `Locker.count()` sahi call hai, kyunki kaam class ka hai. `locker.count()` bhi compile ho jayega, par padhne wale ko lagega ki count is ek locker ka hai. Woh galat impression hai. Class ka naam likho jab member static ho. Object ka naam likho jab member us object ka ho, jaise `locker.open(1234)`.

`main` khud static hai. JVM object banaye bina `main` chalati hai. Isliye `main` ke andar pehle `new` hota hai, phir object methods chalte hain. Static method ke andar `this` nahi hota. `count` ke andar `pin` seedha nahi likh sakte, kyunki `pin` kisi ek object ka hai aur static method yeh nahi jaanta kis object ki baat ho rahi hai. Use `Locker.count()` ki tarah class level pe hi rehna chahiye, ya phir koi object parameter mein aana chahiye.

Static field private bhi ho sakta hai. `lockers` private static hai. Bahar ki class use seedha nahi badal sakti. Woh `count()` se sirf padh sakti hai. Shared hone ka matlab open hone ka nahi hai. Encapsulation static pe bhi lagti hai.

### 2.2 When static is a smell

Static tab theek hai jab cheez sach mein class ki ho. Constant theek hai. Pure helper theek hai, jo sirf apne parameters se jawab banata hai aur kisi chhupe hue object ko nahi chhedta. `Tax.withTax` aisa helper hai. Use GST percent constant chahiye aur amount chahiye. Use pata nahi hona chahiye ki amount UPI se aaya hai ya Card se.

Static tab smell hai jab badalta hua data usme reh jaata hai, jo asal mein ek request ka ya ek user ka hai. Ek static list mein saare users ke sessions daal doge, to do requests ek hi list pe lakirengi. Ek user ka data doosre ki response mein ja sakta hai. Test bhi mushkil hota hai, kyunki ek test ka static count agle test mein pada reh jaata hai. `lockers` jaisa chhota counter seekhne ke liye theek hai. Production mein us counter ko soch kar rakho, aur web request ke beech use reset karna mat bhoolna, warna number jhoot bolta rahega.

Ek aur smell: static method jo andar hi andar kai objects banata hai aur unpe faile hue rules chhupata hai. Caller ko lagta hai ek method hai. Andar poori duniya hai. Aisa method test mein fake payment nahi lene deta, kyunki `new Card()` uske pet mein chhupa hota hai. Jo cheez badal sakti hai, use parameter ya object field banao. Jo cheez hamesha same hai, jaise GST percent, use static final rehne do.

`Locker` ka count static isliye hai kyunki sawal yeh hai: kitne lockers bane. Yeh kisi ek locker ka pin nahi hai. `open` static nahi hai kyunki try ek khaas locker ke pin se milti hai. Faisla yeh poochh kar karo: kya yeh value har object pe alag honi chahiye? Haan, to instance field. Nahi, aur yeh sach mein sabka shared fact hai, to static. Beech ka rasta, jahan aap static isliye laga dete ho kyunki `new` likhne ka mann nahi, wahi smell hai.

## 3. final

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: tax percent ko static final rakhta hai taaki beech request mein woh na badle.
en: Google Maps keeps a tax percent static and final so a request cannot change it. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Final tax percent
subtitle: Jaise Google Maps GST percent ko ek baar lock kare
nodes: GST_PERCENT | 18 | withTax
captions: constant name | final value | helper
pill: ok | locked
step: 1. Value ek baar set ho | Compiler doosri assignment rok deta hai | focus: 0
step: 3. withTax wahi 18 use kare | 100 ka result 118 hota hai | focus: 2
step: 2. 18 | "Final tax percent" mein 18 GST_PERCENT aur withTax ke beech hai. Neeche likha "final value" batata hai ki is stop pe kya dekhna hai: 18 ka matlab yahan final value hai. | focus: 1
:::

### 3.1 final variable

:::steps
title: final variable
subtitle: Jaise final variable ko chhote example se trace karo
nodes: final | MAX_TRIES | GST_PERCENT | static final
captions: shuru | check | result | edge
pill: ok | trace
step: 1. final | variable ko ek baar value milti hai. | focus: 0
step: 2. MAX_TRIES | Uske baad assignment compiler rok deta hai. | focus: 1
step: 3. GST_PERCENT | Static isliye ki yeh class ka constant hai. | focus: 2
step: 4. static final | Final isliye ki koi method beech mein use badal na de. | focus: 3
:::

`final` variable ko ek baar value milti hai. Uske baad assignment compiler rok deta hai. `MAX_TRIES` 3 hai aur 3 hi rahega. `GST_PERCENT` 18 hai aur 18 hi rahega. Dono `static final` hain. Static isliye ki yeh class ka constant hai. Final isliye ki koi method beech mein use badal na de.

Naam capital letters mein, words ke beech `_`, yeh constants ki aam style hai. `MAX_TRIES`, `GST_PERCENT`. Local variable aur field camelCase mein rehte hain. Constant ko door se alag dikhna chahiye.

`pin` is program mein `final` nahi hai. Constructor use set karta hai, aur baad mein koi method use badalta nahi, par language use lock nahi karti. Aap chaaho to `private final int pin` likh sakte ho, aur constructor mein ek baar set kar sakte ho. Blank final field ka yahi matlab hai: declare pe value nahi, constructor mein value, uske baad band. Is file ne pin ko final nahi banaya, isliye use final mat samajh lena. Sirf `MAX_TRIES` aur `GST_PERCENT` final hain.

Integer literal ke aage extra zero mat lagana. `3` teen hai. Pin `1234` hai. Zero chipka ke align karne wali likhai Java mein doosra number system ban jaati hai, decimal nahi. Is chapter ke saare numbers seedhe decimal hain.

```java Tax.java run
public class Tax {
    static final int GST_PERCENT = 18;

    static int withTax(int amount) {
        // integer percent, so 100 becomes 118
        return amount + (amount * GST_PERCENT) / 100;
    }

    public static void main(String[] args) {
        System.out.println(withTax(100));
        System.out.println(withTax(50));
    }
}
```

**Expected output**

```output
118
59
```

`withTax(100)` mein `100 * 18` yani 1800, usse `100` se bhaag kar 18. `100 + 18` yani 118. `withTax(50)` mein `50 * 18` yani 900, bhaag 100 se 9, aur `50 + 9` yani 59. Dono `int` hain, isliye fraction kat jaata hai. 9.0 koi print nahi hota. Paisa baad mein alag type maang sakta hai. Is method ka point integer percent hai, jaisa comment kehta hai.

Yeh method static hai aur final constant padhta hai. Woh kisi object ka data nahi chhedta. UPI ka 100 rupaye ka payment ho ya Card ka 50, formula same hai. Fee jo Card alag se jodta hai, woh GST nahi hai. Dono ko ek method mein mat gholna. GST percent yahan constant hai. Card ki flat fee us class ka apna rule hai jahan charge likha hai.

`final` local variable bhi hota hai. Method ke andar `final int fee = 10` ke baad `fee = 12` compile nahi hota. Parameter ko bhi final bana sakte ho, taaki method us argument ko beech mein na badle. Shuru mein field wale `static final` ko pehchaan lo. Wahi is program ka constant hai.

### 3.2 final method and class

:::steps
title: final method and class
subtitle: Jaise final method and class ko chhote example se trace karo
nodes: final | open | class Loose extends Locker | final class Locker
captions: shuru | check | result | edge
pill: ok | trace
step: 1. final | method ko child class override nahi kar sakti. | focus: 0
step: 2. open | Locker ka agar final hota, to koi apna likh ke pin check ko hata nahi sakti. | focus: 1
step: 3. class Loose extends Locker | Security wale checks pe yeh lock kaam aata hai. | focus: 2
step: 4. final class Locker | Aap chahte ho ki beta class extra log jod sake, par asli check ki body na badle. | focus: 3
:::

`final` method ko child class override nahi kar sakti. Locker ka `open` agar final hota, to koi `class Loose extends Locker` apna `open` likh ke pin check ko hata nahi sakti. Security wale checks pe yeh lock kaam aata hai. Aap chahte ho ki beta class extra log jod sake, par asli check ki body na badle.

```text
final boolean open(int attempt) {
    return attempt == pin;
}
```

Child mein same signature se naya `open` compiler rok dega. Bina `final` ke override allowed hai, aur polymorphism us naye body ko chala sakta hai. `final` us raste ko band karta hai. Abstract method final nahi ho sakta, kyunki abstract ka matlab hai child body dega, aur final ka matlab hai child body nahi dega. Dono ek method pe ek saath nahi tikte.

`final` class ko koi extend nahi kar sakta. `final class Locker` ke baad `extends Locker` compile nahi hoga. Java ki `String` class final hai. Koi `MyString extends String` nahi likh sakta. Isse `String` ke methods ka matlab stable rehta hai. Aapko lagta hai text hai, to text hi rahega, koi chhupa hua beta class barabari ka rule nahi badlega.

```text
final class Locker {
}
```

Final class ke andar methods ko alag se final likhne ki zaroorat kam padti hai, kyunki class hi extend nahi hoti, to override ka mauka hi nahi. Phir bhi method pe final tab likhte hain jab class khuli hai aur sirf kuch methods band karne hain.

Teen jagah ka chhota naksah yaad rakho. `final` variable ek assignment. `final` method pe koi override nahi. `final` class pe koi subclass nahi. `static final` dono ko jodta hai: ek shared constant. `MAX_TRIES` aur `GST_PERCENT` usi pattern ke hain. Unhe object banake mat padhna. Class ke naam se padho.

> Yaad rakho: private field bahar se nahi khulti, static count sab objects ka ek shared number hai, aur final value ek baar set hoti hai.

## Summary

- **1. Encapsulation.** `private` field sirf usi class ke code se dikhti hai.
- **2. static.** `static` field class ke paas ek baar rehta hai.
- **3. final.** `final` variable ko ek baar value milti hai.
- private field bahar se nahi khulti, static count sab objects ka ek shared number hai, aur final value ek baar set hoti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `Locker` ka `pin` private hai. `main` pin ko seedha print kyun nahi kar sakta, aur `open` kyun kar sakta hai?

:::answer
**Jawab:** `pin` private hai, isliye `main` use seedha print nahi kar sakta. `open` kar sakta hai kyunki `open` usi `Locker` class ke andar hai, jahan private field dikhti hai.

1. Private ka matlab hai field sirf usi class ke code se padhi ya likhi ja sakti hai. Doosri class, chahe same file ke `main` mein ho, `locker.pin` compile nahi karwa sakti.
2. Constructor `1234` ko `this.pin` mein rakhta hai. `main` woh number nahi dekhta.
3. `open` class ke andar `attempt == pin` karta hai. Yahan field dikhti hai, kyunki method ka code Locker ka hai.
4. `open(1234)` `true` deta hai. Pin screen pe number ki tarah nahi aaya. Aaya sirf faisla.

```java EncPinAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncPinAnswer {
    public static void main(String[] args) {
        // main is outside the locker class, so it calls open instead of reading pin
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
    }
}
```

**Expected output**

```output
true
```

**Edges:** Galat try `1111` bhi `open` se guzarti hai, result `false`, pin phir bhi print nahi hota. Ek hi locker ho to gate wahi `open` hai. `locker` `null` ho to `open` crash karta hai, pin dikhta nahi. Do lockers ke pin `1234` aur `9999` hon to har `open` apne object ka pin dekhta hai. Private hataoge to `main` number padh lega, gate ka maksad toot jaayega.
:::

2. `open(1234)` true kyun hai aur `open(1111)` false kyun hai? Pin return ho raha hai ya sirf faisla?

:::answer
**Jawab:** `open(1234)` true hai kyunki try field `1234` se match karti hai. `open(1111)` false hai kyunki `1111` match nahi karta. Method pin return nahi karta, sirf `boolean` faisla return karta hai.

1. Constructor pin `1234` store karta hai. `open` ek `int` try leta hai.
2. Pehli call `attempt == pin` karti hai. `1234 == 1234` true hai.
3. Doosri call `1111 == 1234` karti hai. Yeh false hai.
4. Return type `boolean` hai, `int` nahi. `boolean` haan ya naa hai. Pin ka number return value mein hai hi nahi.

```java EncOpenAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncOpenAnswer {
    public static void main(String[] args) {
        // open compares the try with the hidden pin and returns only true or false
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
    }
}
```

**Expected output**

```output
true
false
```

**Edges:** Try `0` false hai. Try `1234` dubara bhi true hai, pin badalta nahi. Khali try yahan nahi, type `int` hai, `null` nahi ho sakta. Do same galat tries, `1111` aur `1111`, dono false dete hain aur pin reveal nahi hota. `locker` `null` ho to comparison se pehle hi crash.
:::

3. `lockers` static hai. Ek aur `new Locker` ho to count kiske paas badlega, sirf naye object ke paas ya sabke shared number mein?

:::answer
**Jawab:** `lockers` static hai, isliye ek aur `new Locker` count sabke shared number mein badalta hai. Naye object ke paas alag count nahi banta.

1. Static field class pe ek baar rehta hai. `lockers` shuru mein `0` hai.
2. Pehla `new Locker()` constructor mein `lockers = lockers + 1` karta hai. Shared number `1` ho jaata hai.
3. Doosra `new Locker()` wahi line dubara chalata hai. Number `2` ho jaata hai. Yeh kisi ek locker ka pin nahi hai.
4. `Locker.lockers`, `first.lockers`, aur `second.lockers` teeno `2` padhte hain. Teen naam, ek box.

```java EncCountAnswer.java run
public class EncCountAnswer {
    static class Locker {
        static int lockers = 0;

        Locker() {
            lockers = lockers + 1;
        }
    }

    public static void main(String[] args) {
        // one static counter moves for every new Locker, not a private copy per object
        Locker first = new Locker();
        Locker second = new Locker();
        System.out.println(Locker.lockers);
        System.out.println(first.lockers);
        System.out.println(second.lockers);
    }
}
```

**Expected output**

```output
2
2
2
```

**Edges:** Zero `new` pe count `0` rehta hai. Ek `new` pe count `1` hai, aur wohi `1` us akela object bhi dekhta hai. Do objects same pin rakh sakte hain, count phir bhi `2` hai, kyunki count objects ginta hai, pin nahi. `null` reference count ko wapas `0` nahi karta. Box class pe pada rehta hai.
:::

4. `Locker.count()` class ke naam se kyun likha gaya hai? `count` ke andar `this.pin` kyun nahi chalega?

:::answer
**Jawab:** `Locker.count()` class ke naam se likha gaya hai kyunki `count` static hai aur kisi ek object ka kaam nahi. `count` ke andar `this.pin` nahi chalega, kyunki static method ke paas `this` hota hi nahi.

1. `new Locker(1234)` pin object pe rakhta hai aur shared `lockers` ko `1` karta hai.
2. `count` sirf `lockers` return karta hai. Call `Locker.count()` class ka naam use karti hai. Print `1` hai.
3. `this` us object ko kehta hai jispe method call hui. Static method object banaye bina chal sakta hai, isliye `this` hai hi nahi.
4. `pin` kisi ek locker ka hai. Static method yeh nahi jaanta kis locker ki baat ho. `this.pin` compiler rok deta hai. Pin chahiye ho to object wala `open` use karo.

```java EncCallAnswer.java run
public class EncCallAnswer {
    static class Locker {
        private int pin;
        private static int lockers = 0;

        Locker(int pin) {
            this.pin = pin;
            lockers = lockers + 1;
        }

        static int count() {
            return lockers;
        }
    }

    public static void main(String[] args) {
        // count belongs to the class, so the call uses the class name
        Locker locker = new Locker(1234);
        System.out.println(Locker.count());
    }
}
```

**Expected output**

```output
1
```

**Edges:** Zero objects pe `Locker.count()` `0` dega, bina `this` ke. Ek object ke baad `1`. Doosra `new` count `2` kar deta hai, aur class naam se call phir bhi sahi hai. `locker.count()` compile ho jaata hai, par padhne wale ko lagta hai yeh ek locker ka pin-count hai. Woh galat impression hai. `null` locker se static call bhi count padh leti hai, kyunki box class pe hai.
:::

5. `static final int MAX_TRIES = 3` ko program ke beech mein 4 karna compile kyun nahi hoga?

:::answer
**Jawab:** `static final int MAX_TRIES = 3` ko beech mein `4` karna compile nahi hoga, kyunki `final` ek hi assignment allow karta hai. `3` ke baad doosri assignment compiler rok deta hai.

1. `final` variable ko ek baar value milti hai. Yahan woh value `3` hai, declare ke saath.
2. Static isliye hai ki yeh class ka constant hai, har locker ki copy nahi. Final isliye hai ki koi method use `4` na kar de.
3. `MAX_TRIES = 4` likhoge to compiler error dega. Program start hi nahi hoga. Neeche wali file assignment nahi karti, sirf `3` print karti hai.
4. Constant ka naam `MAX_TRIES` batata hai ki `3` tries ki limit hai. Nanga `3` yeh baat nahi kehta.

```java EncMaxAnswer.java run
public class EncMaxAnswer {
    static final int MAX_TRIES = 3;

    public static void main(String[] args) {
        // final freezes the 3, so a later MAX_TRIES = 4 is rejected at compile time
        System.out.println(MAX_TRIES);
    }
}
```

**Expected output**

```output
3
```

**Edges:** Local `final int fee = 10` ke baad `fee = 12` bhi compile nahi hota. Ek hi read, chahe `main` ek baar chalaye, value `3` rehti hai. Do objects `MAX_TRIES` padhein to dono `3` dekhte hain. `null` is constant ko nahi badalta. `0` se shuru karke baad mein `3` dena tab hi chalega jab declare pe value na ho aur assignment sirf ek baar ho, jaise blank final constructor mein. Yahan value declare pe hi `3` hai.
:::

6. `withTax(50)` 59 kyun hai? Integer divide fraction ko kahan le jaata hai?

:::answer
**Jawab:** `withTax(50)` `59` hai kyunki `50 * 18 / 100` integer divide mein `9` bachta hai, aur `50 + 9 = 59`. Fraction `int` mein nahi tikti.

1. `GST_PERCENT` `18` hai, static final constant. Formula `amount + (amount * GST_PERCENT) / 100` hai.
2. `50 * 18 = 900`. Phir `900 / 100`. Dono `int` hain, isliye result `9` hai, `9.0` nahi. Bacha hua hissa cut jaata hai.
3. `50 + 9 = 59`. Wahi print hai.
4. `100` pe same formula `1800 / 100 = 18`, phir `100 + 18 = 118` hota. `50` pe half-rupee jaisa hissa yahan nahi bacha, kyunki `900 / 100` seedha poora `9` deta hai. Point wala print nahi aata.

```java EncTaxAnswer.java run
public class EncTaxAnswer {
    static final int GST_PERCENT = 18;

    static int withTax(int amount) {
        return amount + (amount * GST_PERCENT) / 100;
    }

    public static void main(String[] args) {
        // 50 * 18 is 900, 900 / 100 drops the fraction and leaves 9, then 50 + 9
        System.out.println(withTax(50));
    }
}
```

**Expected output**

```output
59
```

**Edges:** `withTax(0)` `0` hai. `withTax(1)` mein `1 * 18 / 100` `0` hai, isliye result `1` rehta hai, chhota tax gir jaata hai. `withTax(100)` `118` hai. Negative amount is `int` formula ko ulta le jaata hai, aur fraction phir bhi zero ki taraf gir jaati hai. `null` amount nahi ho sakta, type `int` hai. Do calls `50` aur `50` dono `59` deti hain, constant `18` beech mein badalta nahi.
:::

7. Final method aur final class child class ke liye kya band karte hain?

:::answer
**Jawab:** Final method child ko us method ki nayi body likhne se rokta hai. Final class child ko `extends` se rokta hai, isliye koi subclass override kar hi nahi sakti.

1. `final boolean open(int attempt)` ka matlab hai koi child same signature se naya `open` nahi likh sakti. Pin check ki body lock hai.
2. Bina `final` ke child `open` badal kar hamesha `true` kar sakti thi. Final woh rasta band karta hai. Compiler naya `open` reject karta hai.
3. `final class Locker` ka matlab hai `class Loose extends Locker` compile nahi hoga. Class hi extend nahi hoti, to override ka mauka nahi.
4. Is program mein `open(1234)` true hai aur `open(1111)` false hai. Body wahi hai jo class mein likhi hai. Koi child use badal nahi sakti.

```java EncLockAnswer.java run
public class EncLockAnswer {
    static final class Locker {
        final boolean open(int attempt) {
            return attempt == 1234;
        }
    }

    public static void main(String[] args) {
        // final on the method blocks a new body; final on the class blocks a child
        Locker locker = new Locker();
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
    }
}
```

**Expected output**

```output
true
false
```

**Edges:** Final method wali class khud extend ho sakti hai jab class final na ho, par woh method override nahi hoga. Final class ke andar alag se har method pe `final` ki kam zaroorat hai, kyunki child hai hi nahi. Abstract method final nahi ho sakta, kyunki abstract child se body maangta hai aur final body mana karta hai. `null` locker pe `open` crash karta hai. Do objects same final `open` use karte hain, body ek hi rehti hai.
:::

## Assignment

`Wallet.java` likho. Ek private `int balance` rakho. Constructor balance set kare. Ek method `pay` ho jo amount le. Amount balance se bada ho to `pay` false return kare aur balance ko mat chhedo. Amount balance ke andar ho to balance ghatao aur true return karo. Pin ki tarah balance ko bahar se seedha mat kholna. Gate `pay` hai.

Ek `private static int wallets` rakho jo har `new Wallet` pe ek badhe. Ek static method `count` use return kare. Ek `static final int DAILY_CAP` rakho, value 1000, bina leading zero ke. `pay` se pehle yeh bhi check karo ki amount cap se bada to nahi. Cap se bada amount false de, chahe balance kitna bhi ho.

`main` mein do wallets banao. Pehle pe 200 rakho aur 50 ka UPI jaisa pay karo, result aur remaining balance ek method se print karo. Remaining balance ke liye ek method `balance()` do, field public mat karna. Doosre wallet pe 40 rakho aur 90 ka Card jaisa pay try karo, jo false hona chahiye. Ant mein `Wallet.count()` print karo. Woh 2 hona chahiye, kyunki static count shared hai.

Rules:

- Balance aur wallets counter private rakho.
- `DAILY_CAP` ko `static final` rakho aur usse class ke naam se padho.
- Integer numbers pe leading zero mat lagana.
- Pure program ka solution yahan nahi hai. Naam, rules, aur expected behaviour upar hain. Body aap likhoge.
- Program compile ho aur failed pay balance ko na badle.

## Q&A

:::qa
Encapsulation ka matlab kya hai?
---
Encapsulation data ko class ke andar rakhti hai aur bahar ko methods deti hai. `pin` private hai, isliye `main` use dot se nahi padh sakta. `open` andar se pin se compare karta hai aur sirf true ya false deta hai. Raaz class ke andar rehta hai, faisla bahar jaata hai.

Isse rule ek jagah rehta hai. Tries ki limit, fee, ya balance ka check method ke andar badlega. Har caller apna check copy nahi karega. Backend mein password hash aur card number isi tarah private rehte hain. API unhe poora print nahi karti. Woh ek method se haan ya na bolti hai.
:::

:::qa
private sirf usi object tak hai ya poori class tak?
---
`private` class ki boundary hai. `Locker` ka code doosre `Locker` object ka private pin dekh sakta hai, kyunki class same hai. `Checkout` jaisi doosri class `locker.pin` nahi likh sakti, chahe object uske haath mein ho.

Isliye encapsulation ko "yeh object apna data chhupata hai" itna hi mat samajhna. Compiler class dekhta hai. Bahar ka gate methods hain. Andar ki class apne objects ke private fields pe kaam kar sakti hai, jaise do lockers ka pin compare karna, bina field ko public kiye.
:::

:::qa
static count har object ka alag number kyun nahi hota?
---
`static` field class pe ek baar banta hai. `lockers` isi tarah ek hai. Constructor har `new` pe usi ek number mein ek jodta hai. Program ek locker banata hai, isliye `Locker.count()` 1 print karta hai. Doosra locker banta to wahi number 2 hota, aur pehla locker bhi 2 dekhta.

`pin` static nahi hai, isliye har locker ka pin alag hai. Farak yaad rakho: jo cheez ek object ki hai, woh instance field hai. Jo cheez sabka shared fact hai, woh static hai. Count ko pin ki tarah har object mein copy kar doge to total galat ho jayega, kyunki har copy apna alag hisaab rakhegi.
:::

:::qa
Static kab theek hai aur kab smell hai?
---
Constant aur pure helper theek hain. `GST_PERCENT` static final hai kyunki har bill pe 18 same hai. `withTax` static hai kyunki woh sirf amount aur us constant se naya number banata hai. Use kisi user ke object ki zaroorat nahi. UPI ho ya Card, GST ka formula yahan same hai.

Smell tab hai jab badalta hua, ek user ka data static mein chala jaye. Static list of sessions do requests ko ek hi dabbe mein daal deti hai. Test bhi ek dusre ko bigaadte hain, kyunki static value test ke baad padi rehti hai. `lockers` seekhne ka counter hai. Production mein shared mutable static ko jaan ke rakho, warna do users ka data mil sakta hai.
:::

:::qa
final variable, final method, aur final class alag kya band karte hain?
---
`final` variable ek baar set hota hai. `MAX_TRIES = 3` ke baad use 4 nahi diya ja sakta. `GST_PERCENT` bhi isi tarah band hai. Integer divide us constant se 100 ko 118 aur 50 ko 59 banata hai. Fraction nahi bachta, kyunki type `int` hai.

`final` method ko child override nahi kar sakti. `final` class ko koi extend nahi kar sakta. `String` final class hai, isliye uske rules ko subclass se badla nahi ja sakta. Abstract method final nahi hota, kyunki usme child ka body zaroori hota hai. Variable pe lock, method pe lock, aur class pe lock teen alag faisle hain.
:::

:::qa
withTax(50) 59 kyun hai, 59.0 kyun nahi?
---
Method `int` return karta hai. `50 * 18` yani 900, aur `900 / 100` integer divide hai, jo 9 deta hai. Bacha hua hissa yahan nahi rakha jaata. `50 + 9` yani 59. Comment yahi keh raha hai: integer percent, isliye 100, 118 ban jaata hai. 50 isi rule se 59 banta hai.

Paisa agar paise tak chahiye ho to yeh formula kaafi nahi. Is chapter ka point yahi hai ki `int` divide fraction kaat deta hai, aur constant `static final` hai. Card ki alag flat fee is method mein shamil nahi. GST ka percent ek jagah hai, taaki 18 ko paanch files mein copy na karna pade.
:::

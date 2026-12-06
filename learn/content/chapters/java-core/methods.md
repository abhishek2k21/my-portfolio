---
title: Methods
slug: methods
section: java-core
description: Methods, return values, overloading, aur pass by value.
tags: [methods, parameters, overloading]
---

## Introduction

`main` lambi hoti jaati hai to usme bill, tip, area, aur score ek saath padhne padte hain. Method us kaam ko ek naam de deta hai. Naam bulane se wahi kaam phir chalta hai. Copy-paste ki jagah ek jagah likho, kai jagah call karo.

Is chapter mein teen sawal hain. Method return kyun karta hai, aur `void` ka matlab kya hai jab koi value wapas nahi aani? Ek hi naam, `area`, do parameter lists ke saath kaise rehta hai, aur kaun sa farak overload nahi banata? Java argument ko copy kyun karti hai, isliye `int` method ke andar badalne pe bahar wahi ka wahi kyun rehta hai?

Programs teen hain. Pehla bill ko logon mein baantta hai aur tip jodta hai. Doosra square aur rectangle dono ko `area` kehta hai. Teesra `score` ko method mein bhejta hai aur dikhata hai ki bahar wala number nahi badla. Teesra idea, reference ki copy, prose mein hai. Uske liye alag runnable file nahi hai, kyunki `PassByValue` sirf `int` dikhata hai.

Backend mein method hi service ka chhota hissa hota hai. `share` jaise naam se reader ko contract milta hai: do `int` do, ek `int` lo. Contract galat hua to compiler rokta hai. Yahi clarity badi class se pehle chahiye.

## 1. Why methods

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: bill split ek method mein rakhta hai, taaki wahi hisaab dobara chale.
en: IRCTC keeps a bill split inside one method so the same math can run again. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Bill ko method mein baanto
subtitle: Jaise IRCTC bill ko method mein baante
nodes: Total 900 | share() | Each plus tip
captions: three people | returns 300 | add 20
pill: ok | 320
step: 1. share return | 900 teen logon mein 300 deta hai | focus: 0
step: 2. addTip return | Naya number 320 hai, purana each nahi badalta | focus: 1
step: 3. Each plus tip | "Bill ko method mein baanto" mein Each plus tip aakhri stop hai, share() ke baad. Neeche likha "add 20" batata hai ki is stop pe kya dekhna hai: Each plus tip ka matlab yahan add 20 hai. | focus: 2
:::

Method class ke andar ek named block hai. Abhi yeh `static` hain, kyunki `main` bhi `static` hai aur agla chapter object banayega. `static` ka matlab yahan itna hai: object banaye bina call kar sakte ho. `share(900, 3)` likhna kaafi hai. `BillSplit.share(900, 3)` bhi chalta hai. Same class ke andar chhota naam theek hai.

### 1.1 A named piece of work

:::steps
title: A named piece of work
subtitle: Jaise A named piece of work ko chhote example se trace karo
nodes: share | total / people | total | people
captions: shuru | check | result | edge
pill: ok | trace
step: 1. share | ka kaam ek line ka hai, phir bhi uska naam us line se better hai. | focus: 0
step: 2. total / people | Naam batata hai ki yeh total ko logon mein baant raha hai. | focus: 1
step: 3. total | padhoge to maths dikhegi, irada nahi. | focus: 2
step: 4. people | Agli baar wahi baant chaahiye to naam dobara likho. | focus: 3
:::

`share` ka kaam ek line ka hai, phir bhi uska naam us line se better hai. Naam batata hai ki yeh total ko logon mein baant raha hai. `total / people` padhoge to maths dikhegi, irada nahi. Agli baar wahi baant chaahiye to naam dobara likho. Rule badle, jaise minimum ek rupaya, to ek method badlo. Paanch copy-paste jagah khud nahi sudhrenge.

Parameter method ka input hai. `share` ke andar `total` aur `people` local variables hain. Woh sirf us method ki call tak zinda rehte hain. `main` ke variables unke naam se nahi milte. Call `share(900, 3)` pehli value ko `total` mein copy karti hai aur doosri ko `people` mein. Naam match karna zaroori nahi. `main` mein `each` hai. Method mein `total` hai. Jo pass hota hai woh value hai, naam nahi.

Integer division yahan bhi hai. `900 / 3` exact `300` hai. `1000 / 3` hota to method `333` deti, aur ek rupaya truncate ho jaata. Method ka return type `int` hai, aur `int / int` bhi `int` hai. Method purani galti ko chhupa nahi deti. Woh usi operator ko ek naam de deti hai. Bacha hua hissa chahiye ho to alag se `total % people` sochna padega. Yeh program remainder nahi maangta.

### 1.2 Return and void

`return` method ka jawab hai, aur method wahin khatam ho jaata hai. `return` ke baad ki line us path pe nahi chalti. `share` jawab `int` deta hai. Call ki jagah woh `int` baith jaata hai. `int each = share(900, 3);` ka matlab hai: method chalao, `300` lo, `each` mein rakho.

`addTip` bhi `int` return karta hai. `addTip(each, 20)` us `300` mein `20` jod kar `320` deta hai. Dono methods print nahi karte. Print `main` ka kaam hai. Yeh banta rehna accha hai. Method hisaab kare. Caller decide kare ki print karna hai, save karna hai, ya agle method ko dena hai. `addTip(each, 20)` seedha `println` mein diya gaya hai. Beech ka variable zaroori nahi jab value ek hi baar chahiye.

`void` ka matlab hai: koi jawab nahi. Aisa method kaam karta hai, value nahi laata. `int x = bump(score)` compile nahi hoga, kyunki `bump` ke paas dene ko `int` nahi hai. `void` method ko statement ki tarah call karte ho. Agle section ka `bump` isi tarah ka hai. Woh demo hai. Production mein `void` tab likhte ho jab kaam side effect ho, jaise print, ya kisi object ki field badalna. `bump` sirf yeh dikhane ke liye hai ki local copy badalti hai.

```java BillSplit.java run
public class BillSplit {
    // total split across people, integer division
    static int share(int total, int people) {
        return total / people;
    }

    static int addTip(int amount, int tip) {
        return amount + tip;
    }

    public static void main(String[] args) {
        int each = share(900, 3);
        System.out.println(each);
        System.out.println(addTip(each, 20));
    }
}
```

**Expected output**

```output
300
320
```

`900 / 3` se `300`. Us `300` pe tip `20` jodne se `320`. Pehli line share hai. Doosri line tip ke baad ki amount hai. `each` `300` hi rehta hai, kyunki `addTip` naya number return karta hai. Woh `each` ko chhedta nahi.

## 2. Overloading

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek hi naam area ek side se ya lambai aur chaudai se chalta hai.
en: Uber offers one name, area, that takes one side or takes length and width. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Ek naam, do lists
subtitle: Jaise Uber area ko do parameter lists de
nodes: area(side) | Compiler | area(length, width)
captions: one int | picks a body | two ints
pill: ok | 16 and 20
step: 1. Ek argument | Square wala method 16 return karta hai | focus: 0
step: 2. Do arguments | Rectangle wala method 20 return karta hai | focus: 1
step: 3. area(length, width) | "Ek naam, do lists" mein area(length, width) aakhri stop hai, Compiler ke baad. Neeche likha "two ints" batata hai ki is stop pe kya dekhna hai: area(length, width) ka matlab yahan two ints hai. | focus: 2
:::

Kabhi ek English naam do related kaamon pe baithta hai. Square ka area ek side se banta hai. Rectangle ka area lambai aur chaudai se. Dono ko `area` kehna padhta hai. Java yeh tab allow karti hai jab parameter list alag ho.

### 2.1 Same name different parameters

:::steps
title: Same name different parameters
subtitle: Jaise Same name different parameters ko chhote example se trace karo
nodes: area(int side) | int | area(int length, int width) | area(4)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. area(int side) | Overloading ka matlab hai: same class mein same method name, alag parameter list. | focus: 0
step: 2. int | List ka matlab count, order, aur types hain. | focus: 1
step: 3. area(int length, int width) | Compiler call dekh kar choose karta hai. | focus: 2
step: 4. area(4) | ek argument hai, isliye square wala method. | focus: 3
:::

Overloading ka matlab hai: same class mein same method name, alag parameter list. List ka matlab count, order, aur types hain. `area(int side)` ek `int` leta hai. `area(int length, int width)` do `int` leta hai. Compiler call dekh kar choose karta hai. `area(4)` ek argument hai, isliye square wala method. `area(4, 5)` do arguments hain, isliye rectangle wala method.

Yeh choice compile time pe hoti hai. Compiler ko arguments dikh rahe hain, woh method ki body tabhi baandh deta hai. Run time pe object ki asli class dekh kar body badalna overriding hai. Woh agle OOP chapters ka topic hai. Overload mein body isliye chalti hai kyunki argument list match karti hai. Naam akela identity nahi hai. Naam plus parameter list identity hai.

`4 * 4` se `16`. `4 * 5` se `20`. Dono `int` hain. Method print nahi karta. `main` print karta hai. Comment file mein likha hai: ek argument square hai, do arguments rectangle hain. Comment compiler ke liye nahi hai. Compiler list se decide karta hai. Comment aapke liye hai.

### 2.2 What does not overload

Sirf return type badal dena overload nahi hai. `int area(int side)` aur `double area(int side)` dono ek saath nahi reh sakte. Call `area(4)` likhne pe compiler ko sirf arguments dikhte hain, ek `int`. Woh yeh nahi dekhta ki aap result `double` mein rakhoge ya `int` mein. Do methods mein se choose karne ka tarika uske paas nahi bachta. Isliye return type overload ki key nahi hai.

Sirf parameter ka naam badalna bhi overload nahi hai. `area(int side)` aur `area(int x)` ek hi list hai: ek `int`. Naam method ke andar ka local label hai. Bahar se call `area(4)` dono mein same dikhegi. Compiler doosri method ko naya nahi maanta.

`static` laga ya hata dena bhi list ko nahi badalta. Key hamesha parameters ki hai. Jab do methods same kaam ke lagte hon aur list same ho, doosra naam do. Jab list sach mein alag ho, tab overload saaf rehta hai. `area(4)` aur `area(4, 5)` padh ke insaan bhi samajh jaata hai kaun sa wala hai. Woh test rakhna. Sirf compiler ke liye overload mat likhna.

```java OverloadDemo.java run
public class OverloadDemo {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        // one argument is the square, two arguments is the rectangle
        System.out.println(area(4));
        System.out.println(area(4, 5));
    }
}
```

**Expected output**

```output
16
20
```

`16` square hai. `20` rectangle hai. Dono lines same naam se aati hain. Farq parentheses ke andar ka count hai.

## 3. Pass by value

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: method amount ki copy leta hai, bahar wala number khud na badle.
en: Google Maps passes a copy of an amount into a method so the caller's number stays as it was. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Copy jaati hai, box nahi
subtitle: Jaise Google Maps amount ki copy method ko de
nodes: Caller box 10 | Copy inside | Caller box 10
captions: score | n becomes 11 | outside same
pill: ok | outside unchanged
step: 1. Copy jaati hai | Method ke andar number 11 ban sakta hai | focus: 0
step: 2. Box bahar rehta hai | score 10 rehta hai jab tak return assign na ho | focus: 1
step: 3. Caller box 10 | "Copy jaati hai, box nahi" mein Caller box 10 pehla stop hai, Copy inside se pehle. Neeche likha "outside same" batata hai ki is stop pe kya dekhna hai: Caller box 10 ka matlab yahan outside same hai. | focus: 2
:::

Java argument pass karte waqt value ki copy deti hai. Method ko apna variable milta hai. Woh variable caller ke variable ka doosra naam nahi hai. Yahi rule `int` pe saaf dikhta hai. Object pe bhi wahi rule hai, bas value ek reference hoti hai. Woh doosra hissa prose mein hai.

### 3.1 int does not change outside

:::steps
title: int does not change outside
subtitle: Jaise int does not change outside ko chhote example se trace karo
nodes: score | main | 10 | bump(score)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. score | us ki copy mein daalta hai. | focus: 0
step: 2. main | ke andar us copy ko bana deta hai. | focus: 1
step: 3. 10 | ka box mein pada rehta hai. | focus: 2
step: 4. bump(score) | Use kisine assign nahi kiya. | focus: 3
:::

`score` `main` mein `10` hai. `bump(score)` us `10` ki copy `n` mein daalta hai. `bump` ke andar `n = n + 1` us copy ko `11` bana deta hai. `score` ka box `main` mein pada rehta hai. Use kisine assign nahi kiya. Method khatam hoti hai to `n` khatam ho jaata hai. `11` usi ke saath jaata hai. Print `10` hai.

Log sochte hain method caller ke variable ko chhed legi, kyunki unhone `score` pass kiya. Pass hote waqt number copy hua, box share nahi hua. Do boxes hain. Ek mein `10` hai aur rehta hai. Doosre mein pehle `10` aata hai, phir `11` ho jaata hai, phir box gayab. Isi ko pass by value kehte hain. Value gayi, variable nahi gaya.

`bump` `void` hai aur return bhi nahi karta. Agar irada `score` badhana hota, to method `int` return karti aur `main` likhta: `score = bump(score);`. Assignment caller ke box pe hoti. Method ke andar ki assignment caller ke box pe nahi hoti. Yeh program wahi dikhane ke liye hai. `bump` ko apne project mein rakhne layak helper mat samajhna. Yeh rule ka demo hai.

```java PassByValue.java run
public class PassByValue {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump changes its own copy, not score
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

Output `11` hone ki ummeed tod do. `11` method ke andar tha. Bahar wala `score` `10` hai. Yahi line is program ka poora sabak hai.

> Yaad rakho: method ko `int` ki copy milti hai. Andar `n = n + 1` bahar wale `score` ko nahi badalta.

### 3.2 A reference copy still sees the object

:::steps
title: A reference copy still sees the object
subtitle: Jaise A reference copy still sees the object ko chhote example se trace karo
nodes: PassByValue.java | int | deposit | balance
captions: shuru | check | result | edge
pill: ok | trace
step: 1. PassByValue.java | Object ka variable reference rakhta hai. | focus: 0
step: 2. int | Pass by value us reference ki copy banata hai. | focus: 1
step: 3. deposit | Copy bhi usi object ko point karti hai. | focus: 2
step: 4. balance | Method agar us object ki field badle, to caller ko bhi badlav dikhega, kyunki object ek hi hai. | focus: 3
:::

Object ka variable reference rakhta hai. Pass by value us reference ki copy banata hai. Copy bhi usi object ko point karti hai. Method agar us object ki field badle, to caller ko bhi badlav dikhega, kyunki object ek hi hai. Method agar parameter ko naye object pe set kar de, to woh sirf local copy ko modta hai. Caller ka variable purane object pe rehta hai.

Sketch yeh hai. Yeh poori file nahi hai. `PassByValue.java` yeh nahi chalata. Woh sirf `int` dikhata hai.

```text
static void deposit(BankAccount account, int amount) {
    account.balance = account.balance + amount;
}

static void replace(BankAccount account) {
    account = new BankAccount("Temp", 0);
}
```

`deposit` reference ke peeche jaakar `balance` badalta hai. Caller ka account wahi object hai, isliye uska balance badla dikhega. `replace` parameter `account` ko naye object pe le jaata hai. Caller ka variable nahi hilta. Purana account purane balance ke saath rehta hai. Do alag kaam hain. Field badalna object ko chhedta hai. Variable ko dobara assign karna sirf local reference ko chhedta hai.

Yahi reason agle chapter mein do accounts alag rehte hain jab do baar `new` hota hai. Reference copy object ki copy nahi hai. `new` object ki copy banata hai. Assignment reference ki copy banata hai. In dono lines ko alag rakhoge to "method ne mera object badal diya" aur "method ne mera variable badal diya" ka farak saaf rahega.

## Summary

- **1. Why methods.** Method class ke andar ek named block hai.
- **2. Overloading.** Kabhi ek English naam do related kaamon pe baithta hai.
- **3. Pass by value.** Java argument pass karte waqt value ki copy deti hai.
- method ko `int` ki copy milti hai. Andar `n = n + 1` bahar wale `score` ko nahi badalta.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `share` jaisa chhota method likhne ka fayda kya hai, jab body mein sirf ek divide hai?

:::answer
**Jawab:** `share` jaisa chhota method isliye faydemand hai kyunki naam bataata hai ki `900` teen logon mein baanta ja raha hai. Sirf `900 / 3` likhoge to maths dikhegi, irada nahi.

1. Parameter method ka input hai. `share(900, 3)` pehli value `total` mein copy karta hai aur doosri `people` mein.
2. Body `total / people` karti hai. `900 / 3` exact `300` hai. Return type `int` hai, isliye result `int` hi rehta hai.
3. Kal rule badle, jaise kam se kam ek rupaya dena, to sirf `share` badlega. Paanch jagah copy-paste ki hui divide khud nahi badlegi.
4. Caller `300` print kar sakta hai, save kar sakta hai, ya agle method ko de sakta hai. Method khud print nahi karta.

```java MetShareAnswer.java run
public class MetShareAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // the name share tells you the line splits a bill; the body is still one division
        System.out.println(share(900, 3));
    }
}
```

**Expected output**

```output
300
```

**Edges:** `people` `0` ho to `900 / 0` `ArithmeticException` deta hai. `people` `1` ho to result poora `900` hai, baantne ko ek hi insaan. `total` `0` ho to result `0` hai. `1000 / 3` `333` deta hai, ek rupaya `int` division kaat deti hai. `null` yahan nahi, dono parameters `int` hain.
:::

2. `return` ke baad usi method mein aur code kyun nahi chalta?

:::answer
**Jawab:** `return` method ka jawab dekar usi method ko wahin khatam kar deta hai. Uske baad ki line us path pe chalti hi nahi.

1. `share(900, 3)` body mein `return total / people` likha hai. `900 / 3` ka hisaab `300` hai.
2. `return` woh `300` caller ko de deta hai aur method se bahar nikal jaata hai. Caller `int each = share(900, 3)` mein wahi `300` rakhta hai.
3. `return` ke baad koi aur line likhoge to compiler use unreachable maanta hai. Unreachable ka matlab hai woh line kabhi chal hi nahi sakti, isliye file compile nahi hoti.
4. Print, save, ya agla hisaab caller kare. Method jawab de chuka.

```java MetReturnAnswer.java run
public class MetReturnAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // return hands 300 back and share ends on that line
        int each = share(900, 3);
        System.out.println(each);
    }
}
```

**Expected output**

```output
300
```

**Edges:** `return 0` jaldi likh doge to baad ka hisaab compile hi nahi hoga. Ek hi return, `share(0, 1)`, `0` deta hai aur wahin rukta hai. `people` `0` ho to return tak pahunchne se pehle divide crash karti hai. Do callers same method ko alag numbers de sakte hain. Har call apna return alag leti hai.
:::

3. `void` method ko `int x = bump(score)` kyun assign nahi kar sakte?

:::answer
**Jawab:** `int x = bump(score)` compile nahi hota, kyunki `bump` `void` hai. `void` ka matlab hai method koi value wapas nahi deta, aur `int` box ko value chahiye.

1. `score` `10` hai. `bump(score)` us `10` ki copy leta hai aur copy mein `1` jodta hai.
2. Method ka return type `void` hai. Dene ko koi `int` hai hi nahi.
3. Assignment right side se value maangti hai. `void` call value nahi hai, isliye compiler ruk jaata hai.
4. `void` method ko statement ki tarah call karo: `bump(score);`. Neeche wahi legal call hai. `score` print `10` rehta hai, kyunki copy badli thi, box nahi.

```java MetVoidAnswer.java run
public class MetVoidAnswer {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump is void, so the call is a statement and not a value to store
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

**Edges:** `bump` ko `int` return karaoge aur `score = bump(score)` likhoge to assignment chalega. Bina assign kiye call, chahe `score` `0` ho ya `1`, compile hoti hai. `null` yahan nahi, `score` `int` hai. Do baar `bump(score)` call karoge to bhi bahar wala `score` `10` rehta hai.
:::

4. `area(4)` aur `area(4, 5)` compiler kaun si body choose karta hai, aur kab?

:::answer
**Jawab:** Compiler `area(4)` ke liye ek-`int` wali body chunta hai aur `area(4, 5)` ke liye do-`int` wali body. Yeh choice compile time pe hoti hai, jab arguments dikh rahe hote hain.

1. Overload ka matlab hai same naam, alag parameter list. List ka matlab count, order, aur types hain.
2. `area(4)` mein ek argument hai, `4`. Compiler `area(int side)` chunta hai. `4 * 4` se `16`.
3. `area(4, 5)` mein do arguments hain. Compiler `area(int length, int width)` chunta hai. `4 * 5` se `20`.
4. Run time pe object ki class yahan body nahi badalti. Dono calls `main` mein likhe hain, arguments pehle se pata hain.

```java MetAreaAnswer.java run
public class MetAreaAnswer {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        // one int selects the square body; two ints select the rectangle body
        System.out.println(area(4));
        System.out.println(area(4, 5));
    }
}
```

**Expected output**

```output
16
20
```

**Edges:** `area(0)` square body se `0` deta hai. `area(1)` `1` deta hai. `area(4, 4)` rectangle body chalati hai, square nahi, kyunki arguments do hain, result `16`. Koi call jisme `double` ho, jaise `area(4.0)`, in dono `int` lists se match nahi karegi. `null` argument yahan nahi, types `int` hain.
:::

5. Sirf return type alag ho to overload kyun nahi banta?

:::answer
**Jawab:** Sirf return type alag ho to overload nahi banta, kyunki compiler call pe sirf arguments dekhta hai, result kis type mein rakha jayega yeh nahi.

1. `area(4)` likhte waqt compiler ko ek `int` dikhta hai. Use nahi dikhta ki aap result `int` box mein rakhoge ya `double` box mein.
2. `int area(int side)` aur `double area(int side)` dono ki parameter list same hai: ek `int`. List same ho to yeh do methods nahi, ek hi signature do baar hai.
3. Signature ka matlab hai naam plus parameter list. Return type signature ki key nahi hai.
4. Parameter ka naam badalna bhi kaafi nahi. `area(int side)` aur `area(int x)` bhi ek hi list hai. Compiler doosri method ko naya nahi maanta, file compile nahi hoti.

**Edges:** Ek hi `int` argument wala call, chahe result ko ignore karo, compiler ko phir bhi do bodies mein se choose karne ka tarika nahi milta. Zero arguments ki do methods bhi tabhi alag hain jab list sach mein alag ho. `null` yahan faisla nahi karta, kyunki `int` parameter `null` ho hi nahi sakta. Do alag return types tab chalenge jab parameter count ya type alag ho, jaise ek `int` aur do `int`.
:::

6. `bump` ke baad `score` `10` kyun rehta hai?

:::answer
**Jawab:** `bump` ke baad `score` `10` rehta hai kyunki method ko `10` ki copy milti hai. Andar wali copy `11` ban kar method ke saath khatam ho jaati hai.

1. `main` mein `score` ka box `10` hai. Pass by value ka matlab hai argument ki value copy hoti hai, caller ka box share nahi hota.
2. `bump` ka parameter `n` doosra box hai. Shuru mein usme bhi `10` aata hai.
3. `n = n + 1` sirf `n` ko `11` karta hai. `score` pe koi assignment nahi hui.
4. Method khatam, `n` gayab, `11` usi ke saath gaya. Print `10` hai.

```java MetBumpAnswer.java run
public class MetBumpAnswer {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump adds 1 to its own copy, then that copy is thrown away
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

**Edges:** `score` `0` ho to copy `1` banegi aur bahar `0` hi rahega. `score` `1` ho to bahar `1` rahega. `score = bump(score)` tabhi bahar badlega jab method `int` return kare. Yahan `void` hai, return hai hi nahi. Do baar call karna bhi `score` ko `10` hi chhodta hai. `null` nahi, type `int` hai.
:::

7. Object pass karne pe field badalna caller ko kyun dikhta hai, aur parameter ko `new` se badalna kyun nahi dikhta?

:::answer
**Jawab:** Field badalna caller ko dikhta hai kyunki copy bhi usi object ko point karti hai. Parameter ko `new` se badalna nahi dikhta, kyunki woh sirf method ke local reference ko naye object pe le jaata hai.

1. `account` caller ke paas balance `100` wala object hai. Method ko us reference ki copy milti hai. Reference ka matlab hai object ka pata, object ki copy nahi.
2. `deposit` us pata se `balance = balance + 40` karta hai. Object ek hai, isliye caller ka balance `140` ho jaata hai.
3. `replace` likhta hai `account = new Wallet(0)`. Yeh assignment copy wale local variable pe hai. Caller ka variable purane object pe rehta hai.
4. Print `140` hai. Naya wallet balance `0` ke saath method ke andar hi reh gaya.

```java MetRefAnswer.java run
public class MetRefAnswer {
    static class Wallet {
        int balance;

        Wallet(int balance) {
            this.balance = balance;
        }
    }

    static void deposit(Wallet account, int amount) {
        account.balance = account.balance + amount;
    }

    static void replace(Wallet account) {
        account = new Wallet(0);
    }

    public static void main(String[] args) {
        // deposit edits the one object; replace only retargets its own copy
        Wallet account = new Wallet(100);
        deposit(account, 40);
        replace(account);
        System.out.println(account.balance);
    }
}
```

**Expected output**

```output
140
```

**Edges:** Amount `0` ho to balance `100` rehta hai, object wahi. Ek hi object do callers ke paas ho to field badalna dono ko dikhega. `replace` ke baad purana balance `140` hi rehta hai, `0` nahi. `account` `null` ho to `deposit` field likhte hi `NullPointerException` deta hai. Do alag `new Wallet(100)` do objects hain, ek ka deposit doosre ko nahi chhuta.
:::

## Assignment

`Parcel.java` likho. Do `static` methods ka naam `cost` rakho. Pehla sirf `int packets` le aur `packets * 30` return kare. Doosra `int packets` aur `int extra` le aur `packets * 30 + extra` return kare. Yeh overload hai, kyunki parameter list alag hai.

`main` mein `cost(5)` print karo, phir `cost(5, 30)` print karo.

Phir ek `void` method `addOne` likho jo apne `int` parameter mein `1` jod de. `main` mein `int seals = 10` rakho, `addOne(seals)` call karo, aur `seals` print karo. Bahar wala number nahi badalna chahiye.

Output is shape ka hona chahiye:

```text
150
180
10
```

Rules:

- Dono `cost` methods `int` return karein. Print `main` kare.
- Sirf return type badal kar teesra `cost` mat banana. Woh compile nahi hoga.
- `addOne` ke andar ki assignment ko bahar ka update mat samajhna. Pass by value yahi check kar raha hai.
- Reference wala `deposit` is file mein mat jodna. Woh agle chapter ke object pe saaf dikhega.

Bonus: `cost(5, 30)` ke result ko ek variable mein rakho aur usme `addOne` jaisa pattern try karo. Variable tabhi badlega jab aap return value ko wapas assign karo.

## Q&A

:::qa
Method likhne ka fayda kya hai jab kaam ek line ka ho?
---
Naam irada dikhata hai. `share` padh ke pata chalta hai ki total logon mein bat raha hai. `total / people` sirf maths hai. Agli jagah wahi rule chahiye to method dobara call karte ho. Rule badle to ek body badalti hai. Paanch copy-paste jagah alag-alag reh jaati hain.

Parameter contract hai. Do `int` aayenge, ek `int` jayega. Galat type bhejoge to compiler rok dega. Backend mein yahi chhote methods service ko padhne layak rakhte hain. Lambi `main` mein bill, tip, aur check ek saath hone lagte hain.
:::

:::qa
return aur void mein farak kya hai?
---
`return` jawab deta hai aur method ko wahin khatam karta hai. Call ki jagah woh value baith jaati hai, jaise `share(900, 3)` ki jagah `300`. Us value ko variable mein rakh sakte ho, print kar sakte ho, ya agle method ko de sakte ho. `addTip` bhi yahi karta hai. Woh `each` ko chhedta nahi. Woh naya number deta hai.

`void` ka matlab jawab nahi hai. Use `int` ki tarah assign nahi kar sakte. Call ek statement hoti hai. `void` tab theek hai jab kaam side effect ho. `bump` is chapter mein side effect dikhane ke liye hai, aur woh side effect local copy tak simat jaata hai.
:::

:::qa
Overloading kaun sa rule follow karti hai?
---
Same name tab do methods ho sakte hain jab parameter list alag ho. Count, order, ya types alag hone chahiye. `area(int)` aur `area(int, int)` isliye chal jaate hain. Compiler call ke arguments dekh kar body choose karta hai. `area(4)` square hai. `area(4, 5)` rectangle hai. Yeh choice compile time pe hoti hai.

Overriding se isko alag rakhna. Overriding mein list same hoti hai aur child class nayi body deti hai. Woh run time pe object dekh kar chalti hai. Overload mein list hi pehchan hai. Naam akela pehchan nahi hai.
:::

:::qa
Sirf return type badalne se overload kyun nahi banta?
---
Compiler overload arguments se choose karta hai, result ko rakhne ki jagah se nahi. `area(4)` mein use ek `int` dikhta hai. `int area(int)` aur `double area(int)` dono us call pe fit baithte hain. Phir decide karne ka koi rule nahi bachta. Java dono ko ek saath rakhne deti nahi.

Parameter ka naam badalna bhi kaafi nahi. `side` aur `x` dono ek `int` hain. Bahar se call same dikhti hai. List same hai to method same hai. Naya naam do, ya list sach mein badlo. Return type ko alag karne se naya method nahi banta.
:::

:::qa
Pass by value int pe kya karta hai?
---
Call `bump(score)` number `10` ki copy parameter `n` mein daalti hai. `n = n + 1` us copy ko `11` karta hai. `score` doosra box hai. Use method ne assign nahi kiya, isliye woh `10` rehta hai. Method khatam hote hi `n` jaata hai. `11` usi ke saath jaata hai.

Agar bahar wala number badalna ho to method naya `int` return kare aur caller `score = ...` likhe. Assignment usi method mein honi chahiye jiske paas box hai. Doosri method ke paas box ki copy hai, box khud nahi.
:::

:::qa
Object pass karne pe field change kyun dikhta hai?
---
Object wale variable mein reference hota hai. Java us reference ki copy deti hai, object ki copy nahi. Copy bhi usi object ko point karti hai. Method `account.balance` badle to woh object badalta hai. Caller ka variable usi object pe hai, isliye naya balance dikhta hai.

Parameter ko `new` se doosre object pe set karoge to sirf local copy mudti hai. Caller ka variable purane object pe rehta hai. Field edit aur variable reassignment alag hain. `PassByValue.java` sirf pehla case, `int`, dikhata hai. Reference wala hissa yahi rule hai, value ke roop mein address ki copy.
:::

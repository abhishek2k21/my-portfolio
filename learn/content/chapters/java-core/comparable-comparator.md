---
title: Comparable & Comparator
slug: comparable-comparator
section: java-core
description: Natural order with Comparable, and other orders with Comparator.
tags: [comparable, comparator, sort]
---

## Introduction

Abhishek, table pe teen cheezein hain. Pen 20 ka hai, apple 30 ka, book 10 ki. Ek baar aap unhe saste se mehenge ki taraf rakhte ho. Doosri baar wahi cheezein naam se, apple se shuru. Saman wahi hai. Order do hain. Java mein pehla order class ke andar likha ja sakta hai. Doosra order bahar se, class ko chhede bina.

Is chapter mein teen sawal hain. `compareTo` ka number negative, zero, ya positive kyun hota hai? `Comparator` doosra order kaise lagata hai? `TreeSet` duplicate ko kaise pehchanta hai jab woh `equals` ki jagah order use karta hai?

Main examples chhote rakhunga. Ek program pehle price se sort karta hai, phir naam se. Doosra program scores ka set banata hai jisme 40 do baar aata hai aur ek hi baar rehta hai. Dono mein `main` hai. Output neeche hai. Pehle socho kaun sa naam pehle aayega, phir chalao.

Backend job mein sort har list pe aata hai. Products price se, users naam se, tickets date se. Ek class ka ek natural order hota hai. Baaki orders `Comparator` hain, taaki class har screen ke liye na badle. Yahan wahi farak seekhna hai.

## 1. Comparable

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: Cheapest first
subtitle: Jaise Myntra saste se mehenge ki taraf rakhe
nodes: Book | Pen | Apple
captions: 10 | 20 | 30
pill: ok | compareTo
step: 1. Natural order price hai | Chhoti price pehle aati hai | focus: 0
step: 2. Book index zero pe | 10 sabse chhoti price hai | focus: 0
step: 3. Pen | Yeh node Pen hai. Picture mein iska kaam 20 hai. | focus: 1
step: 4. Apple | Yeh node Apple hai. Picture mein iska kaam 30 hai. | focus: 2
:::

### 1.1 compareTo contract

:::steps
title: compareTo contract
subtitle: Jaise compareTo contract ko chhote example se trace karo
nodes: Comparable<Product> | compareTo | Product | int
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Comparable<Product> | ka matlab hai: is class ka ek natural order hai, aur woh mein likha hai. | focus: 0
step: 2. compareTo | Method doosra leta hai aur ek deta hai. | focus: 1
step: 3. Product | Number ka sign order batata hai. | focus: 2
step: 4. int | - Negative number: yeh wala pehle aaye, doosra baad mein. | focus: 3
:::

`Comparable<Product>` ka matlab hai: is class ka ek natural order hai, aur woh `compareTo` mein likha hai. Method doosra `Product` leta hai aur ek `int` deta hai. Number ka sign order batata hai.

- Negative number: yeh wala pehle aaye, doosra baad mein.
- Zero: is order mein dono ek jaise hain. Na yeh pehle, na woh.
- Positive number: yeh wala baad mein aaye.

Price wale order mein book 10 aur pen 20 hain. Book se pen ko compare karo to negative aana chahiye, kyunki 10 chhota hai. Pen se book ko compare karo to positive. Sign ulta hota hai. Yeh contract ka pehla hissa hai. A pehle B hai, to B baad mein A hai. Dono ek saath true nahi ho sakte.

Doosra hissa chain hai. Agar A pehle B hai aur B pehle C hai, to A pehle C hai. Price 10, 20, 30 pe yeh seedha hai. Book, phir pen, phir apple. Aap `compareTo` mein aaj price dekho aur kal kabhi naam, aisa mix mat karna. Ek method ek order pakde.

Teesra hissa yeh hai ki same objects, jab tak unke fields na badle, same result den. Is sample mein `name` aur `price` dono `final` hain. Constructor ke baad price nahi badalti. Order hilta nahi. Agar price baad mein change ho sakti, to sort kiya hua list jhoot bolne lagta hai.

`Integer.compare(this.price, other.price)` yeh sign sahi deta hai. `this.price - other.price` chhoti prices pe aksar chal jaata hai, lekin bade `int` pe subtraction overflow kar sakta hai aur sign ulta ho sakta hai. Isliye sample minus nahi likhta. `Integer.compare` overflow se sign nahi bigaadta. Prices 10, 20, 30 chhoti hain, phir bhi habit wahi rakho jo badi sankhya pe bhi sahi ho.

Contract ki ek salah bhi hai. `compareTo` zero de to `equals` bhi true ho, aur `equals` true ho to `compareTo` zero ho. Ise lightly samjho: order ka "same" aur object ka "same" ek baat hon. Sample ka `compareTo` sirf price dekhta hai. Do products ka naam alag ho aur price 10 ho, to `compareTo` zero hai. `equals` humne likha hi nahi, to woh identity wala default hai: do `new Product` alag objects hain. List sort is farak ko chup chaap seh leta hai. `TreeSet` nahi sehta. Woh baat section 3 mein hai. Is list ki prices 10, 20, aur 30 alag hain, isliye sample ka output is gap pe depend nahi karta.

### 1.2 Sort by price

Natural order tab kaam aata hai jab aap `Collections.sort(items)` likhte ho aur koi doosra rule nahi dete. Sort `compareTo` ko call karta hai. Chhoti price pehle aati hai kyunki `Integer.compare` chhoti sankhya ko pehle rakhta hai.

List yeh hai, daalne ka order: pen 20, apple 30, book 10. Sort ke baad price order: book 10, pen 20, apple 30. Index 0 pe book hai. Program wahi naam print karta hai. Apple mehenga hai, isliye woh ant mein hai. Hum poori list nahi chhapte. Pehla naam kaafi hai, aur woh har run pe book hi hai.

`Collections.sort` list ko usi jagah reorder karta hai. Nayi list nahi banti. Pen wahi object rehta hai, uski jagah badalti hai. Sort stable hai: agar do items `compareTo` pe zero hon, to unka purana aapas ka order rehta hai. Is list mein prices alag hain, isliye stability output ko nahi badalti. Naam yaad rakho jab do products ki price same ho.

Class `public` nahi hai, file ka public type `SortProducts` hai. `Product` usi file mein helper hai. Yeh Java ka rule hai: public class ka naam file se match kare. Helper class same file mein bina `public` ke reh sakti hai. Aap `Product.java` alag se bhi bana sakte ho. Is lesson mein ek file kaafi hai.

## 2. Comparator

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: Then by name
subtitle: Jaise Myntra wahi items naam se dubara rakhe
nodes: Apple | Book | Pen
captions: name | a | order
pill: ok | comparator
step: 1. Class wahi rehti hai | compareTo price pe hi hai | focus: 0
step: 2. Bahar ka rule naam hai | Apple pehle aata hai | focus: 0
step: 3. Book | Yeh node Book hai. Picture mein iska kaam a hai. | focus: 1
step: 4. Pen | Yeh node Pen hai. Picture mein iska kaam order hai. | focus: 2
:::

### 2.1 Another order without changing the class

:::steps
title: Another order without changing the class
subtitle: Jaise Another order without changing the class ko chhote example se trace karo
nodes: Product | Comparator | compareTo | items.sort(...)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Product | Price wala order class ke andar hai. | focus: 0
step: 2. Comparator | Naam wala order class ke andar nahi hai. | focus: 1
step: 3. compareTo | ko chhedne ki zaroorat nahi. | focus: 2
step: 4. items.sort(...) | Aap use sort ke waqt dete ho. | focus: 3
:::

Price wala order class ke andar hai. Naam wala order class ke andar nahi hai. `Product` ko chhedne ki zaroorat nahi. `Comparator` bahar ka rule hai. Aap use sort ke waqt dete ho. Kal teesra screen weight se sort maange, to teesra comparator likhoge. `compareTo` ek hi rehta hai.

`items.sort(...)` list ka method hai. Woh ek `Comparator` maangta hai. `Collections.sort(items)` bina comparator ke natural order maangta hai, isliye `Product` ko `Comparable` hona pada. Dono sorts isi program mein hain. Pehle natural, phir naam. Dono usi `items` list pe hain. Doosra sort pehle wale order ko mita deta hai. Objects wahi hain.

Agar class aapki nahi hai, to `compareTo` aap badal hi nahi sakte. `String` ka natural order spelling hai. Aap use ulta sort karna chaaho to comparator bahar se lagta hai. Apni class ho tab bhi doosra order bahar rakho. Class mein ek hi `compareTo` hota hai. Do `compareTo` nahi ho sakte. Doosra, teesra, chautha order comparator hai.

### 2.2 comparing helper

`Comparator.comparing(item -> item.name)` ek comparator banata hai jo har item se naam nikalta hai aur un naam ko `String` ke order se compare karta hai. `apple`, `book`, `pen`. Pehla naam `apple` hai. Program doosri line mein wahi print karta hai.

`item -> item.name` ka matlab abhi itna hai: item lo, uska `name` do. Arrow agle chapter mein khulega. Yahan yeh jaan lo ki `comparing` us nikalne wale kaam ko order bana deta hai. Aap khud `compare` method likh sakte ho. Helper tab kaafi hai jab order ek field ka natural order ho. Naam `String` hai, `String` comparable hai, isliye `comparing` kaafi hai.

`comparingInt` tab use hota hai jab field `int` ho, jaise price. Woh extra box banaye bina number compare karta hai. Is program mein price `compareTo` sambhalta hai aur naam `comparing` sambhalta hai. Dono ko ek saath dekhna hi is file ka point hai.

```java SortProducts.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Product implements Comparable<Product> {
    final String name;
    final int price;

    Product(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(Product other) {
        // Smaller price comes first
        return Integer.compare(this.price, other.price);
    }
}

public class SortProducts {
    public static void main(String[] args) {
        List<Product> items = new ArrayList<>();
        items.add(new Product("pen", 20));
        items.add(new Product("apple", 30));
        items.add(new Product("book", 10));
        Collections.sort(items);
        System.out.println(items.get(0).name);
        // Second order is by name, class stays the same
        items.sort(Comparator.comparing(item -> item.name));
        System.out.println(items.get(0).name);
    }
}
```

**Expected output**

```output
book
apple
```

Pehli line price order ka pehla naam hai. 10 sabse chhoti price hai, uska naam book hai. Doosri line naam order ka pehla naam hai. `apple` spelling mein `book` aur `pen` se pehle aata hai. Pen 20 ka hai, apple 30 ka. Price order mein pen beech mein hai. Naam order mein pen ant mein hai. Hum index 0 print karte hain, isliye beech wala naam output mein nahi aata.

```bash
javac SortProducts.java
java SortProducts
```

Agar aap price badal kar 5 kar do apple ki, to pehli line apple ho sakti hai. Phir compile karke dekho. Doosri line tab bhi apple rahegi, kyunki naam order price nahi dekhta. Yeh ek badlav dono orders ka farak dikha deta hai.

## 3. Sorted sets

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: One copy when equal
subtitle: Jaise Myntra same price wali doosri copy na gine
nodes: Price | Compare | Shelf
captions: 40 | zero | once
pill: ok | TreeSet
step: 1. Zero compare duplicate hai | Doosri same value set mein nahi jaati | focus: 0
step: 2. First aur last | Chhoti value pehle, badi ant mein | focus: 1
step: 3. Shelf | Yeh node Shelf hai. Picture mein iska kaam once hai. | focus: 2
:::

### 3.1 TreeSet

:::steps
title: TreeSet
subtitle: Jaise TreeSet ko chhote example se trace karo
nodes: TreeSet | HashSet | compareTo | add(40)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. TreeSet | ek set hai jo items ko sorted rakhta hai. | focus: 0
step: 2. HashSet | unique rakhta hai, order ka wada nahi karta. | focus: 1
step: 3. compareTo | unique bhi rakhta hai aur order bhi. | focus: 2
step: 4. add(40) | Uniqueness uske compare se aati hai. | focus: 3
:::

`TreeSet` ek set hai jo items ko sorted rakhta hai. `HashSet` unique rakhta hai, order ka wada nahi karta. `TreeSet` unique bhi rakhta hai aur order bhi. Uniqueness uske compare se aati hai. `compareTo` ya comparator zero de, to doosra item set mein nahi jaata.

Integer ka natural order number line hai. 10 chhota hai, 40 bada. `add(40)` pehli baar set mein 40 rakhta hai. `add(10)` 10 rakhta hai. `add(40)` dubara zero compare deta hai, kyunki `Integer` 40 aur 40 ko same maanta hai. Size 2 rehta hai. `first()` sabse chhoti value hai, 10. `last()` sabse badi, 40.

```java ScoreSet.java run
import java.util.TreeSet;

public class ScoreSet {
    public static void main(String[] args) {
        TreeSet<Integer> scores = new TreeSet<>();
        scores.add(40);
        scores.add(10);
        // 40 is already in the set
        scores.add(40);
        System.out.println(scores.size());
        System.out.println(scores.first());
        System.out.println(scores.last());
    }
}
```

**Expected output**

```output
2
10
40
```

Daalne ka order 40, phir 10, phir 40 tha. Set us order mein nahi chhapta. Woh sorted order rakhta hai, isliye `first` 10 hai, `last` 40 hai. Doosri 40 nayi nahi hai. `Integer` ka `compareTo` zero hai aur `equals` bhi true hai. Yeh set theek hai. Khaali set pe `first()` ya `last()` `NoSuchElementException` dete hain. Is program mein do adds ke baad set khaali nahi hai, isliye dono calls safe hain.

Scores ki list chahiye ho jisme 40 do baar dikhe, to `TreeSet` galat dabba hai. List lo. Set tab lo jab doosri 40 ka koi matlab nahi. Exam ka highest aur lowest nikalna ho, aur duplicate roll na ho, to `TreeSet` seedha `first` aur `last` de deta hai.

### 3.2 The comparator must agree with equals

:::steps
title: The comparator must agree with equals
subtitle: Jaise The comparator must agree with equals ko chhote example se trace karo
nodes: equals | compare | compareTo | Product
captions: shuru | check | result | edge
pill: ok | trace
step: 1. equals | Yeh baat lightly rakho, lekin jano. | focus: 0
step: 2. compare | Sorted set "same" ka faisla compare se karta hai, se nahi. | focus: 1
step: 3. compareTo | Agar ya zero deta hai aur false deta hai, to set ek aise object ko duplicate maan leta hai jise aap alag samajhte ho. | focus: 2
step: 4. Product | Ulta bhi bura hai: true ho aur compare zero na ho, to set do copies rakh sakta hai jinhe aap ek maante ho. | focus: 3
:::

Yeh baat lightly rakho, lekin jano. Sorted set "same" ka faisla compare se karta hai, `equals` se nahi. Agar `compare` ya `compareTo` zero deta hai aur `equals` false deta hai, to set ek aise object ko duplicate maan leta hai jise aap alag samajhte ho. Ulta bhi bura hai: `equals` true ho aur compare zero na ho, to set do copies rakh sakta hai jinhe aap ek maante ho.

Sample `Product` ko yaad karo. Sirf price compare hoti hai. Pen aur book dono ki price 10 ho, to `compareTo` zero hai. Naam alag hain. `equals` default hai, to woh dono objects ko equal nahi kehta. `Collections.sort` wali list dono ko rakhegi, kyunki list duplicate se nahi darti. `TreeSet<Product>` unme se ek ko chhod dega. Aap sochoge dono products save hue. Set ek ko hata chuka hoga. Output chhota dikhega aur bug shant rahega.

`Integer` is problem se bachta hai. 40 aur 40 compare pe zero hain aur `equals` pe bhi same hain. Isliye `ScoreSet` ka size 2 hai, aur woh size sach hai: do alag scores, ek duplicate hata. Apni class ko `TreeSet` mein daalne se pehle yeh sawal poocho. Kya compare zero sirf tab hai jab `equals` true ho? Agar nahi, to ya to `equals` aur `hashCode` ko usi field pe likho jispe compare hai, ya set mat use karo aur list sort karo.

Comparator ke saath wahi salah hai. Jo comparator aap `TreeSet` ke constructor mein dete ho, woh bhi `equals` se agree kare. Naam se compare karo aur `equals` id se ho, to same naam ke do alag products mein se ek gir sakta hai. Screen pe sort dikhana ho to list aur comparator kaafi hain. Set tab jab uniqueness sach mein chahiye, aur "same" ka matlab clear ho.

> Yaad rakho: Comparable class ke andar ek natural order hai. Comparator bahar se doosra order hai. TreeSet zero compare ko duplicate maanta hai.

## Summary

- **1. Comparable.** `Comparable<Product>` ka matlab hai: is class ka ek natural order hai, aur woh `compareTo` mein likha hai.
- **2. Comparator.** Kal teesra screen weight se sort maange, to teesra comparator likhoge.
- **3. Sorted sets.** `TreeSet` ek set hai jo items ko sorted rakhta hai.
- Comparable class ke andar ek natural order hai. Comparator bahar se doosra order hai. TreeSet zero compare ko duplicate maanta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `compareTo` negative, zero, aur positive hone ka matlab kya hai? Book aur pen ki price pe sign kya hoga?

:::answer
`compareTo` se shuru karo. Price wale order mein book 10 aur pen 20 hain. Book se pen ko compare karo to negative aana chahiye, kyunki 10 chhota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `Integer.compare` ko minus se better kyun maana gaya, jab sample ki prices chhoti hain?

:::answer
`Integer.compare` se shuru karo. `Integer.compare(this.price, other.price)` yeh sign sahi deta hai. `this.price - other.price` chhoti prices pe aksar chal jaata hai, lekin bade `int` pe subtraction overflow kar sakta hai aur sign ulta ho sakta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Pehli output line `book` kyun hai? Doosri line `apple` kyun hai? List nayi banti hai ya wahi reorder hoti hai?

:::answer
`book`, `apple` se shuru karo. `Collections.sort` list ko usi jagah reorder karta hai. Pen wahi object rehta hai, uski jagah badalti hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `Collections.sort(items)` comparator kyun nahi maangta, aur `items.sort(...)` kyun maangta hai?

:::answer
`Collections.sort(items)`, `items.sort(...)` se shuru karo. `Collections.sort(items)` bina comparator ke natural order maangta hai, isliye `Product` ko `Comparable` hona pada. Doosra sort pehle wale order ko mita deta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `ScoreSet` mein `add(40)` do baar hai aur `size` 2 kyun hai? `first` 10 kyun hai jab 40 pehle add hua?

:::answer
`ScoreSet`, `add(40)`, `size`, `first` se shuru karo. Integer ka natural order number line hai. `add(40)` pehli baar set mein 40 rakhta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Do products ki price same ho aur naam alag, to list sort aur `TreeSet` alag vyavhaar kyun karte hain?

:::answer
`TreeSet` se shuru karo. `compareTo` zero de to `equals` bhi true ho, aur `equals` true ho to `compareTo` zero ho. Ise lightly samjho: order ka "same" aur object ka "same" ek baat hon. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

Ek class `RankCard` banao, file ke hisaab se public class alag rakhna agar aap sort wala `main` doosri file mein rakhte ho. Simple raasta yeh hai: helper class bina `public` ke, aur public class wahi ho jisme `main` ho, jaise `SortProducts`. Card pe do fields hon: `subject` naam aur `marks` number. Dono `final` rakhna. Natural order marks se ho, chhote se bade ki taraf, `Integer.compare` se.

`main` mein teen cards daalo, marks alag rakho taaki pehla naam clear ho. `Collections.sort` ke baad index 0 ka subject print karo. Phir `Comparator.comparing` se subject ke naam pe sort karo aur phir se index 0 print karo. Pehle paper pe dono naam likho, phir output se milao.

Doosri file mein `TreeSet` of `Integer` banao. Teen `add` karo jisme ek number do baar aaye. `size`, `first`, aur `last` print karo. Khaali set pe `first` mat call karna. Bonus: ek sentence comment mein likho ki marks same hone pe `TreeSet` kya karega, chahe aap usse run na karo. Class ka `compareTo` sirf marks dekhe, yeh aap likh kar yaad rakho.

## Q&A

:::qa
Comparable aur Comparator mein farak kya hai?
---
`Comparable` class ke andar hota hai. `compareTo` us class ka natural order hai. Ek class ek hi `compareTo` rakhti hai. `Collections.sort` bina extra rule ke usi ko use karta hai. Product ki price yahi order hai.

`Comparator` bahar hota hai. Class ko edit kiye bina doosra order lagta hai, jaise naam. Aap kai comparators rakh sakte ho. Jo class aapki nahi hai, uska `compareTo` aap badal nahi sakte, comparator badal sakte ho. Interview line: ek natural order andar, baaki orders bahar.
:::

:::qa
compareTo ka contract simple words mein kya hai?
---
Return negative ho to yeh object pehle aaye. Zero ho to is order mein dono same hon. Positive ho to yeh object baad mein aaye. Sign ulta hona chahiye jab aap dono objects ki jagah badlo. Order transitive ho: A pehle B, B pehle C, to A pehle C.

`Integer.compare` yeh sign overflow ke bina deta hai. Fields ko sort ke dauran mat badlo. Salah yeh hai ki zero aur `equals` ek hi "same" ko dikhayein. Sample sirf price se zero hota hai. List usse chalti hai. Sorted set usse item gira sakta hai. Woh farak section ke ant mein hai.
:::

:::qa
SortProducts ki do lines book aur apple kyun hain?
---
Pehla sort natural order hai, price se. 10, 20, 30. Book 10 ki hai, isliye index 0 ka naam book hai. Doosra sort comparator se hai, naam se. apple, book, pen. Index 0 apple hai. Wahi list reorder hoti hai. Nayi list nahi banti.

Beech ke naam print nahi hote. Pen dono orders mein maujood hai, kabhi beech mein, kabhi ant mein. Output sirf pehla naam maangta hai, isliye do lines kaafi hain. Price change karoge to pehli line badal sakti hai. Naam sort price nahi dekhta.
:::

:::qa
Comparator.comparing kya karta hai?
---
Woh ek comparator banata hai jo har item se ek key nikalta hai aur us key ke natural order se sort karta hai. `item -> item.name` naam nikalta hai. `String` ka order spelling hai, isliye apple pehle aata hai. Aapko `compare` method khud likhne ki zaroorat nahi jab ek field kaafi ho.

`comparingInt` tab hai jab field `int` ho. Is program mein price pehle se `compareTo` mein hai, isliye helper naam pe laga hai. Arrow wala hissa agle chapter mein khulega. Yahan matlab itna hai: item do, naam lo, us naam se order banao.
:::

:::qa
TreeSet duplicate ko kaise hataata hai?
---
Woh `equals` ko pehle nahi poochta. Woh compare karta hai. Result zero ho to naya item nahi jaata. `Integer` mein 40 aur 40 zero hain, aur `equals` bhi true hai, isliye size 2 hai: 10 aur 40. `first` chhoti value hai, `last` badi, daalne ke order se nahi.

Khaali set pe `first` aur `last` exception dete hain. Duplicate scores ki list chahiye ho to set mat lo. Set tab lo jab doosri copy ka matlab nahi, aur aap `first` ya `last` sorted values chahte ho.
:::

:::qa
Comparator ya compareTo ko equals se agree karna kyun chahiye?
---
`TreeSet` zero ko duplicate maanta hai. Agar do products ki price same hai aur naam alag hai, aur `compareTo` sirf price dekhta hai, to set ek ko hata dega. `equals` unhe alag maanta rahega agar aapne `equals` likha hi nahi. Aap ek item kho doge bina `add` ke false ko dekhe samjhe.

List sort isse nahi girti. Woh dono ko rakhti hai. Jab uniqueness chahiye, tab compare wala "same" aur `equals` wala "same" ek hon. `Integer` yeh karta hai, isliye score set safe hai. Apni class pe yeh check kiye bina `TreeSet` mat bharna.
:::

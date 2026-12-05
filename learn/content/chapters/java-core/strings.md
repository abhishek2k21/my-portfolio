---
title: Strings
slug: strings
section: java-core
description: String methods, equals versus ==, immutability, aur StringBuilder.
tags: [string, equals, stringbuilder]
---

## Introduction

`String` text rakhta hai, lekin yeh primitive nahi hai. Yeh ek class hai. Variable us object ka reference rakhta hai. Double quotes wala literal, jaise `"Abhishek"`, ek `String` object banata hai. Single quotes sirf `char` ke liye hain. `"A"` aur `'A'` same cheez nahi.

Is chapter mein teen sawal hain. `String` immutable kyun hai, aur `trim` purane text ko chhedta kyun nahi? `equals` aur `==` alag sawal kyun poochte hain? Loop mein `+` mahanga kyun padta hai, aur `StringBuilder` us copy ko kaise bachata hai?

Examples ek naam saaf karte hain, phir do alag objects ko compare karte hain, phir ek sheher ka naam jodte hain. Dono files poori hain. Output neeche hai. Methods ko call karke dekho, phir socho: purana variable badla, ya naya object bana?

Backend mein naam, email, aur city har request pe `String` hain. `==` se email compare karoge to kabhi-kabhi sahi dikhega aur kabhi galat. `equals` letters dekhta hai. Yeh chapter wahi farak haath mein deta hai, taaki login ka check bharose layak ho.

## 1. String is an object

:::company
name: Zomato
hi: Ek system jaise Zomato ka dish name trim karke naya text bana sakta hai, purana naam chhedhe bina. Yeh Zomato ka private store nahi hai.
en: A system like Zomato's could trim a dish name into new text and leave the old name as it was. This is not a private fact about Zomato.
:::

:::steps
title: Dish name saaf karo
subtitle: Jaise Zomato dish name ke kinare saaf kare
nodes: Raw name | trim | Clean name
captions: extra spaces | new object | letters only
pill: ok | name clean
step: 1. Purana object | Spaces wala naam wahi ka wahi rehta hai | focus: 0
step: 2. Naya object | trim naya String return karta hai | focus: 1
step: 3. Clean name | Yeh node Clean name hai. Picture mein iska kaam letters only hai. | focus: 2
:::

Jab type class ho, value seedha box mein nahi baithti. Box mein reference hota hai. Reference batata hai object kahan hai. Do variables ek hi object ko point kar sakte hain. Do variables same letters ke do alag objects ko bhi point kar sakte hain. Yeh farak aage `==` mein kaam aayega.

### 1.1 Immutability

:::steps
title: Immutability
subtitle: Jaise Immutability ko chhote example se trace karo
nodes: trim | toLowerCase | substring | String
captions: shuru | check | result | edge
pill: ok | trace
step: 1. trim | Immutable ka matlab hai: object banne ke baad uske andar ke letters badalte nahi. | focus: 0
step: 2. toLowerCase | , , aur purane ko edit nahi karte. | focus: 1
step: 3. substring | Woh naya return karte hain. | focus: 2
step: 4. String | Aap naya reference pakad ke rakhte ho. | focus: 3
:::

Immutable ka matlab hai: object banne ke baad uske andar ke letters badalte nahi. `trim`, `toLowerCase`, aur `substring` purane `String` ko edit nahi karte. Woh naya `String` return karte hain. Aap naya reference pakad ke rakhte ho. Purana reference purane object pe hi rehta hai.

Isliye `raw.trim()` likh kar `raw` ko print karoge to spaces gayab nahi hoti. `trim` ka result aapne kisi variable mein rakha hi nahi. Woh naya object bana aur phir kho gaya, kyunki koi reference usse pakde nahi raha. Sahi line yeh hai: `String clean = raw.trim();`. `raw` ab bhi `"  Abhishek  "` hai. `clean` naya object hai, `"Abhishek"`.

Java `String` ko immutable isliye rakhti hai kyunki kai references ek object ko share kar sakte hain. Agar koi method beech ke letters badal de, to har jagah woh badlav dikhega, chahe doosre code ne maanga na ho. Naya object banao to purane references safe rehte hain. Yahi reason pool ko bhi possible banata hai. Pool ko agle section mein halka sa dekhenge. Abhi itna kaafi hai: method se text "badalta" dikhe to asal mein naya text mila hai.

`String` ko `null` bhi bana sakte ho. `null` pe `trim()` call karoge to `NullPointerException` aayegi, kyunki reference kisi object pe hai hi nahi. Empty string `""` alag hai. Uski length `0` hai, aur `trim()` usi khali text ka naya object de sakta hai. Form ka khali input aksar `""` hota hai. Gayab value aksar `null` hoti hai.

### 1.2 Useful methods

`trim()` dono taraf ke spaces hataata hai. Beech ka space nahi hataata. `"  Abhishek  "` ban ke `"Abhishek"` ho jaata hai. `"Abhi shek"` pe beech ka space reh jaayega. Sirf kinare saaf hote hain. Java 11 ke baad `strip()` bhi hai, jo unicode space bhi hataata hai. Is program mein `trim` hai. Wahi seekho.

`length()` ek method hai, isliye parentheses hain. Array pe `length` field thi. `String` pe method hai. `"Abhishek"` mein `8` characters hain. Index `0` se `7` tak. Space count mein tabhi aata hai jab woh string mein ho. `clean` pe spaces hat chuki hain, isliye length `8` hai, `12` nahi.

`toLowerCase()` naya string deta hai jisme letters chhote hain. `"Abhishek"` se `"abhishek"`. `clean` khud capital hi rehta hai, kyunki method ne use edit nahi kiya. Program seedha return value print karta hai, usse variable mein nahi rakhta. Print ke baad woh naya object bhi chhoot jaata hai. `clean` waisa ka waisa hai.

`substring(0, 3)` index `0` se shuru karta hai aur index `3` se pehle rukta hai. End index exclusive hai. Isliye characters `0`, `1`, aur `2` aate hain: `A`, `b`, `h`. Result `"Abh"` hai. `"Abhi"` nahi, kyunki `i` index `3` pe hai aur `3` range mein shamil nahi. Yeh rule baar baar aata hai. Start andar hai, end bahar hai.

`substring(0, 0)` khali string deta hai. `substring(0, 8)` poora `"Abhishek"` deta hai, kyunki end length ke barabar ho sakta hai. `substring(0, 9)` crash karega, `StringIndexOutOfBoundsException`. Length se aage mat jaana. Crash wala call is chapter ke program mein nahi hai.

```java UserName.java run
public class UserName {
    public static void main(String[] args) {
        // trim removes spaces on both sides
        String raw = "  Abhishek  ";
        String clean = raw.trim();
        System.out.println(clean);
        System.out.println(clean.length());
        System.out.println(clean.toLowerCase());
        System.out.println(clean.substring(0, 3));
    }
}
```

**Expected output**

```output
Abhishek
8
abhishek
Abh
```

Pehli line trimmed text hai, quotes ke bina. Doosri line method `length()` hai. Teesri line naya lower-case string hai. Chauthi line teen characters hain, end index chhod kar. `raw` print nahi hua. Agar use print karte to kinare ke spaces dikhte.

## 2. Comparing text

:::company
name: Zomato
hi: Ek system jaise Zomato ka do dish names ko letters se compare kar sakta hai, yeh dekhe bina ki dono ek hi object hain. Yeh Zomato ka private check nahi hai.
en: A system like Zomato's could compare two dish names by their letters, not by whether both boxes point at one object. This is not a private fact about Zomato.
:::

:::steps
title: Letters ya same object
subtitle: Jaise Zomato do dish names ko equals se mile
nodes: Dish one | Dish two | Letter match
captions: new object | new object | equals
pill: ok | same letters
step: 1. == poochta hai | Dono boxes ek hi object pe hain ya nahi | focus: 0
step: 2. equals poochta hai | Letters same hon to true milta hai | focus: 1
step: 3. Letter match | Yeh node Letter match hai. Picture mein iska kaam equals hai. | focus: 2
:::

Do naam same dikhte hain. Sawal yeh hai ki aap letters compare kar rahe ho, ya yeh ki dono variables ek hi object ko point kar rahe hain. Java mein yeh do alag operators aur methods hain.

### 2.1 equals

:::steps
title: equals
subtitle: Jaise equals ko chhote example se trace karo
nodes: equals | String | true | false
captions: shuru | check | result | edge
pill: ok | trace
step: 1. equals | usme letters compare karta hai. | focus: 0
step: 2. String | Same characters, same order, same length ho to result hota hai. | focus: 1
step: 3. true | Case bhi matter karta hai. | focus: 2
step: 4. false | Case hatana ho to pehle se naya string lo, phir karo. | focus: 3
:::

`equals` ek method hai. `String` usme letters compare karta hai. Same characters, same order, same length ho to result `true` hota hai. Ek letter alag ho to `false`. Case bhi matter karta hai. `"Java".equals("java")` false hai. Case hatana ho to pehle `toLowerCase()` se naya string lo, phir `equals` karo.

`a.equals(b)` tab theek hai jab `a` null na ho. `a` agar `null` hai to method call `NullPointerException` degi, kyunki `null` pe koi method nahi chalti. Ulta likhna safe hai jab ek taraf literal ho: `"java".equals(a)`. Literal wala object null nahi hota. `a` null ho to `equals` false return karta hai, crash nahi karta. Form input pe yeh order apna lo.

`equals` ko `=` mat samajhna. `=` assign hai. `equals` sawal poochta hai aur `boolean` deta hai. `if` ki condition mein wahi `boolean` chahiye. Naam check, city check, code check, sab `equals` se honge.

### 2.2 The == trap

`==` reference compare karta hai jab dono taraf objects hon. Sawal yeh hai: kya dono variables ek hi object ko point karte hain? Letters ka sawal `==` nahi poochta. `new String("java")` har baar naya object banata hai. `a` aur `b` ke letters same hain, objects alag hain. `a == b` isliye `false` hai. `a.equals(b)` `true` hai.

Pool ka idea yahan halka sa aata hai. Jab aap bina `new` ke `String x = "java";` likhte ho, Java us literal ko ek pool mein rakh sakti hai. Doosri baar wahi literal likho to ho sakta hai wahi object mil jaaye, aur `==` true ho. Yeh memory bachane ki scheme hai. Yeh aapki comparison rule nahi hai. `new` pool wali sharing ko todta hai, isliye is program mein `==` false hai. Interview mein ek line kaafi hai: pool same literal ko share kar sakta hai. Code mein text ke liye `equals` likho. Pool pe bharosa mat karo.

```text
String a = new String("java");
String b = new String("java");
boolean sameObject = a == b;
boolean sameLetters = a.equals(b);
```

`sameObject` false rahega. `sameLetters` true rahega. Program yeh dono line print karta hai, aur saath mein ek `StringBuilder` bhi chalata hai. Builder agle section mein hai. File wahi pe aayegi, jab append ka reason clear ho.

> Yaad rakho: text compare karna ho to `equals` use karo. `==` poochta hai ki reference same object pe hai ya nahi.

## 3. Building text

:::company
name: Zomato
hi: Ek system jaise Zomato ka kitchen line dish ke tukde ek StringBuilder buffer mein jod sakta hai. Yeh Zomato ka private buffer nahi hai.
en: A system like Zomato's could join pieces of a dish line in one StringBuilder buffer. This is not a private fact about Zomato.
:::

:::steps
title: Dish line jodo
subtitle: Jaise Zomato naam ke tukde ek buffer mein jode
nodes: Start text | append | Full line
captions: Ben | buffer grows | Bengaluru
pill: ok | line built
step: 1. Loop mein plus | Har jod naya String copy karta hai | focus: 0
step: 2. Builder | append usi buffer mein letters rakhta hai | focus: 1
step: 3. Full line | Yeh node Full line hai. Picture mein iska kaam Bengaluru hai. | focus: 2
:::

Naam jodna, path jodna, aur log line jodna roz ka kaam hai. Chhoti jagah `+` theek hai. Loop mein wahi `+` naye objects ki line laga deta hai.

### 3.1 Why + in a loop is costly

:::steps
title: Why + in a loop is costly
subtitle: Jaise Why + in a loop is costly ko chhote example se trace karo
nodes: String | line + i | line | first + " " + last
captions: shuru | check | result | edge
pill: ok | trace
step: 1. String | immutable hai, isliye purane ko lamba nahi karta. | focus: 0
step: 2. line + i | Purane saare letters naye object mein copy hote hain, phir naya hissa copy hota hai. | focus: 1
step: 3. line | Purana object peeche chhoot jaata hai. | focus: 2
step: 4. first + " " + last | Ek baar likhna theek hai. | focus: 3
:::

`String` immutable hai, isliye `line + i` purane `line` ko lamba nahi karta. Woh naya `String` banata hai. Purane saare letters naye object mein copy hote hain, phir naya hissa copy hota hai. Purana object peeche chhoot jaata hai.

Ek baar `first + " " + last` likhna theek hai. Teen hisse, teen chhote objects, kaam khatam. Loop mein yahi har chakkar hota hai. Pehle 1 character copy, phir 2, phir 3, aise aage. Chakkar badhte hain to copy bhi badhti hai. Hazaar chakkar pe wahi copy baar baar hoti hai. Program sahi result dega, lekin bekaar kaam karega. Chhoti file mein yeh dikhta nahi. Request ke andar bada report banoge to dikhega.

```text
String line = "";
for (int i = 0; i < 1000; i++) {
    line = line + i;
}
```

Yeh sketch hai, poori file nahi. Har `+` naya `String` hai. `line` har baar naye object ko point karta hai. Purane objects baad mein garbage ho jaate hain. Result sahi hai. Raasta mehnga hai.

### 3.2 StringBuilder

:::steps
title: StringBuilder
subtitle: Jaise StringBuilder ko chhote example se trace karo
nodes: StringBuilder | append | String | "Ben"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. StringBuilder | Uska buffer badal sakta hai. | focus: 0
step: 2. append | usi builder mein letters jodta hai. | focus: 1
step: 3. String | Har jod pe poora purana text naye mein copy nahi hota. | focus: 2
step: 4. "Ben" | Sheher ke program mein builder se shuru hota hai. | focus: 3
:::

`StringBuilder` mutable hai. Uska buffer badal sakta hai. `append` usi builder mein letters jodta hai. Har jod pe poora purana text naye `String` mein copy nahi hota. Sheher ke program mein builder `"Ben"` se shuru hota hai. `append("galuru")` usi buffer mein baaki letters rakh deta hai. Print `Bengaluru` dikhata hai.

`println` builder ko print karte waqt uska text le leta hai. Aapko beech mein `toString()` khud likhne ki zaroorat nahi, jab tak aap `String` variable na chahte ho. `String done = city.toString();` likhoge to wahan ek `String` banega, ek baar. Loop ke har chakkar mein nahi.

`append` builder ka reference return bhi karta hai, isliye chain chal sakti hai: `city.append("ga").append("luru")`. Program chain nahi karta. Ek `append`, phir print. Padhna aasaan hai. Builder khud badla. `"Ben"` wala shuru ka content ab akela object nahi dikhta. `String` hota to `"Ben"` safe rehta aur naya object banta. Yahi farak hai.

Compare wala program dono ideas ek saath dikhata hai. Pehle do `String` objects, `==` false, `equals` true. Phir builder se sheher ka naam.

```java CompareNames.java run
public class CompareNames {
    public static void main(String[] args) {
        // two objects, same letters, different references
        String a = new String("java");
        String b = new String("java");
        System.out.println(a == b);
        System.out.println(a.equals(b));
        StringBuilder city = new StringBuilder("Ben");
        city.append("galuru");
        System.out.println(city);
    }
}
```

**Expected output**

```output
false
true
Bengaluru
```

`false` reference ka jawab hai. `true` letters ka jawab hai. `Bengaluru` builder ka buffer hai. Teen line teen sawal hain. Unhe ek result mat samajhna.

## Summary

- **1. String is an object.** Jab type class ho, value seedha box mein nahi baithti.
- **2. Comparing text.** Sawal yeh hai ki aap letters compare kar rahe ho, ya yeh ki dono variables ek hi object ko point kar rahe hain.
- **3. Building text.** Naam jodna, path jodna, aur log line jodna roz ka kaam hai.
- text compare karna ho to `equals` use karo. `==` poochta hai ki reference same object pe hai ya nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `raw.trim()` call karke `raw` ko print karo to spaces kyun rehti hain? Result kahan jaata hai?

:::answer
`raw.trim()`, `raw` se shuru karo. Isliye `raw.trim()` likh kar `raw` ko print karoge to spaces gayab nahi hoti. `trim` ka result aapne kisi variable mein rakha hi nahi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `"Abhishek"` pe `substring(0, 3)` `"Abh"` kyun hai? Index `3` include kyun nahi hota?

:::answer
`"Abhishek"`, `substring(0, 3)`, `"Abh"`, `3` se shuru karo. `length()` ek method hai, isliye parentheses hain. Space count mein tabhi aata hai jab woh string mein ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `length()` parentheses maangta hai, array ka `length` nahi. Dono mein farak kya hai?

:::answer
`length()`, `length` se shuru karo. `length()` ek method hai, isliye parentheses hain. Space count mein tabhi aata hai jab woh string mein ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `new String("java")` do baar banane pe `==` false kyun hai aur `equals` true kyun hai?

:::answer
`new String("java")`, `==`, `equals` se shuru karo. `==` reference compare karta hai jab dono taraf objects hon. Sawal yeh hai: kya dono variables ek hi object ko point karte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. String pool ko comparison ki rule kyun nahi banana chahiye?

:::answer
Sawal ke sample se shuru karo. Jab aap bina `new` ke `String x = "java";` likhte ho, Java us literal ko ek pool mein rakh sakti hai. Doosri baar wahi literal likho to ho sakta hai wahi object mil jaaye, aur `==` true ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Loop mein `line = line + i` har chakkar naya object kyun banata hai?

:::answer
`line = line + i` se shuru karo. `String` immutable hai, isliye `line + i` purane `line` ko lamba nahi karta. Purane saare letters naye object mein copy hote hain, phir naya hissa copy hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `StringBuilder` mutable kaise hai, aur `append` purane `String` ko edit kyun nahi karta?

:::answer
`StringBuilder`, `append`, `String` se shuru karo. `String` immutable kyun hai, aur `trim` purane text ko chhedta kyun nahi? `equals` aur `==` alag sawal kyun poochte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`Platform.java` likho. Ek `String raw` rakho jiski value `"  Majestic "` ho, kinare pe spaces. `trim` ka result `clean` mein rakho. `clean` print karo, phir `clean.length()` print karo, phir `substring(0, 3)` print karo.

Phir `new String("majestic")` se ek doosra object banao. `clean.toLowerCase().equals(...)` print karo. Uske baad wahi lower-case text aur us doosre object ka `==` print karo. Letters same hone chahiye, object same nahi.

Aakhir mein `StringBuilder` se `"Maje"` shuru karo aur `"stic Station"` append karo. Builder print karo.

In steps pe output is shape ka hona chahiye:

```text
Majestic
8
Maj
true
false
Majestic Station
```

Rules:

- `trim` ke result ko variable mein rakho. Sirf call karke `raw` mat print karna.
- Text compare `equals` se karo. `==` ko alag line pe dikhao, taaki dono ka farak file mein dikhe.
- `substring` ka end index exclusive hai. `3` ka matlab teen characters.
- Poora solution yahan se copy mat dhundo. File khud likho, phir output milao.

Bonus: `clean` ko `null` karke `equals` wala order ulta try karo, sirf apni notebook mein. `"majestic".equals(clean)` crash nahi karega. `clean.equals(...)` karega. Runnable file mein `null` wala crash mat chhodna.

## Q&A

:::qa
String immutable hone ka matlab kya hai?
---
Immutable ka matlab hai object ke andar ke letters baad mein badalte nahi. `trim` aur `toLowerCase` purane `String` ko edit nahi karte. Woh naya `String` return karte hain. Aap naya reference save karo to naya text milta hai. Purana variable purana text hi dikhata hai.

Java yeh isliye karti hai kyunki kai variables ek hi `String` object share kar sakte hain. Koi ek method beech mein letter badal de to baaki sab ko woh badlav dikhega. Naya object banao to purane references safe rehte hain. Isi liye method ka result assign karna padta hai.
:::

:::qa
substring(0, 3) "Abh" kyun deta hai?
---
`substring` ka start index andar hota hai aur end index bahar. `0` se shuru, `3` se pehle rukna, iska matlab indexes `0`, `1`, aur `2` hain. `"Abhishek"` mein yeh `A`, `b`, `h` hain. `i` index `3` pe hai, isliye woh is call mein nahi aata.

End ko length ke barabar rakh sakte ho, usse aage nahi. `substring(0, 8)` poora naam dega. `substring(0, 9)` `StringIndexOutOfBoundsException` dega. Range likhte waqt end ko "ek kam" sochne ki aadat daal lo. Kai Java APIs yahi exclusive end use karti hain.
:::

:::qa
equals aur == text pe alag kyun hain?
---
`equals` letters compare karta hai. `String` is method mein characters, order, aur length dekhta hai. Same text ho to `true`. `==` objects pe reference compare karta hai. Dono variables ek hi object ko point karte hon to `true`. Alag objects, same letters, to `==` false rehta hai aur `equals` true hota hai.

`new String("java")` jaan ke do objects banata hai, isliye `==` false hai. Bina `new` ke same literal kabhi same pooled object de sakta hai. Woh coincidence logic nahi hai. Naam, email, aur city ke liye `equals` likho.
:::

:::qa
String pool ko lightly samajhne ka sahi tareeka kya hai?
---
Literal `"java"` ko JVM ek pool mein rakh sakti hai, taaki wahi text doosri baar naya object na bane. Do variables bina `new` ke same literal pakadte hain to `==` true ho sakta hai. Yeh sharing hai. Yeh "letters barabar hain" ka proof nahi hai.

`new String("java")` pool se alag object bana sakta hai. Tab letters same rehte hain aur `==` false ho jaata hai. Pool ko interview mein ek line mein bol dena kaafi hai. Application ke `if` mein pool ko assume mat karo. `equals` assume karo.
:::

:::qa
Loop mein + costly kyun padta hai?
---
Har `+` naya `String` banata hai, kyunki purana `String` badal nahi sakta. Naye object mein purane saare letters copy hote hain, phir naya hissa. Loop ka agla chakkar phir se copy karta hai. Chakkar badhte hain to copy bhi badhti hai.

Do ya teen hisse jodne mein yeh cost chhoti hai. `first + " " + last` theek hai. Hazaar tukde jodne hon to `StringBuilder` lo. Builder ek buffer badalta hai. Poora text har chakkar naye `String` mein nahi jaata.
:::

:::qa
StringBuilder String se alag kaise hai?
---
`StringBuilder` mutable hai. `append` usi object ke buffer mein letters jodta hai. `"Ben"` ke baad `"galuru"` jodoge to wahi builder `Bengaluru` dikhata hai. Naya `String` har `append` pe nahi banta. Jab `String` chahiye, tab `toString()` ek baar bulao. `println` yeh kaam khud kar leta hai.

`String` pe aisa append nahi hota. `+` naya object deta hai aur purana chhod deta hai. Chhota jod `String` pe rakho, padhne mein seedha hai. Loop aur badi joining `StringBuilder` pe rakho. Dono tools hain. Ek ko doosre ki jagah har line pe mat thopna.
:::

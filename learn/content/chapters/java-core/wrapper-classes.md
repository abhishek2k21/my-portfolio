---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer and the other wrappers, autoboxing, parsing, aur the cache trap.
tags: [wrapper, autoboxing, integer]
---

## Introduction

Primitive type seedha value rakhta hai. `int` ek number hai, object nahi. Uska koi method nahi, aur woh `null` nahi ho sakta. Kai jagah Java ko object chahiye: collection, generic type, aur woh API jo "value gayab hai" dikhane ke liye `null` rakhti hai. Wrapper class us primitive ki object form hai. `int` ka wrapper `Integer` hai.

Is chapter mein teen hisse hain. Pehle wrappers kyun hain, aur collection unhe kyun maangta hai. Phir boxing: compiler primitive aur wrapper ke beech value kaise khiskata hai, aur `null` ko `int` banate hi program kyun girta hai. Ant mein `parseInt`, `valueOf`, aur `Integer` ka cache jo `-128` se `127` tak `==` ko jhoot ka sach dikha sakta hai.

Abhishek, payment code mein yeh trap seedha nuksaan karta hai. Do `Integer` objects dono 200 hon, aur `==` false bole. Card ki fee aur UPI ka amount number se same hain, reference se nahi. Compare galat tool se karoge to sahi payment bhi reject ho jayegi. Is chapter ka cache wala program wahi dikhata hai.

`java.lang` ke wrappers bina import ke milte hain. `Integer`, `Long`, `Double`, `Float`, `Short`, `Byte`, `Character`, `Boolean`. Har primitive ka ek wrapper hai. Roz ke code mein `Integer`, `Double`, aur `Boolean` sabse zyada dikhte hain. Baaki ko pehchaan lo, taaki signature padh sako.

## 1. Why wrappers

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: form age ko Integer object bana hai jab list object maange.
en: IRCTC turns a form age into an Integer object when a list needs an object. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Why a wrapper
subtitle: Jaise IRCTC age ko list ke liye Integer banaye
nodes: int | Integer | List
captions: primitive | object | tickets
pill: ok | boxed
step: 1. int null nahi ho sakta | Khali age ke liye Integer null rakh sakta hai | focus: 0
step: 3. List int nahi leti | Form ki age Integer ban kar baithti hai | focus: 2
step: 2. Integer | "Why a wrapper" mein Integer int aur List ke beech hai. Neeche likha "object" batata hai ki is stop pe kya dekhna hai: Integer ka matlab yahan object hai. | focus: 1
:::

### 1.1 Object form of a primitive

:::steps
title: Object form of a primitive
subtitle: Jaise Object form of a primitive ko chhote example se trace karo
nodes: int age = 24 | Integer age = Integer.valueO | Integer.parseInt | Integer.valueOf
captions: shuru | check | result | edge
pill: ok | trace
step: 1. int age = 24 | usi number ka object hai. | focus: 0
step: 2. Integer age = Integer.valueO | Object ke paas methods hain. | focus: 1
step: 3. Integer.parseInt | aur class ke static methods hain. | focus: 2
step: 4. Integer.valueOf | pe aap nahi likh sakte, kyunki class nahi hai. | focus: 3
:::

`int age = 24` ek primitive hai. `Integer age = Integer.valueOf(24)` usi number ka object hai. Object ke paas methods hain. Primitive ke paas nahi. `Integer.parseInt` aur `Integer.valueOf` class ke static methods hain. `int` pe aap `parseInt` nahi likh sakte, kyunki `int` class nahi hai.

Wrapper `null` ho sakta hai. Primitive nahi ho sakta. Form mein umar khali ho to `Integer` us khali hone ko `null` se dikha sakta hai. `int` ko koi na koi number dena hi padta hai. `0` aur "user ne kuch nahi likha" ek nahi hain. Yahi farak database ke NULL column aur Java ke primitive ke beech baar baar aata hai.

Har primitive ka ek hi wrapper naam hai. `int` ka `Integer`, `char` ka `Character`, `boolean` ka `Boolean`. Spelling mein `int` chhota hai aur `Integer` class hai, isliye bada I. `char` ka wrapper `Char` nahi kehlata. `Character` poora word hai. Galat naam "cannot find symbol" ban jaata hai.

Wrapper object heap pe rehta hai. Primitive variable apni value khud rakhta hai. Assignment `Integer boxed = age` ek naya reference banati hai, number ki copying jaisi seedhi baat nahi. Agle section ka autobox yahi kaam compiler se karwata hai. Aap khud `valueOf` na likho, tab bhi woh call ho sakti hai.

`equals` wrapper pe number ka compare karta hai. `==` reference ka compare karta hai, jab dono taraf objects hon. Primitive `int` pe `==` number hi compare karta hai, kyunki wahan reference hota hi nahi. Tool us type pe depend karta hai. Wrapper ko primitive samajh ke `==` lagana is chapter ka sabse bada phanda hai.

### 1.2 Collections need objects

`ArrayList` jaise collections objects rakhte hain. Generic type ke andar primitive allowed nahi. `ArrayList<int>` compile nahi hota. `ArrayList<Integer>` hota hai. Aap `add(24)` likhte ho, compiler 24 ko `Integer` bana ke rakhta hai. `get` se wapas `int` maangoge to compiler object ko primitive mein khol dega. Yeh kholna tab girta hai jab andar `null` ho.

Isliye wrapper "extra class" nahi hai. Woh collection ka ticket hai. Bina ticket ke number list mein baith hi nahi sakta. Aage ke chapters `List<Integer>` aur `Box<Integer>` dikhayenge. Wahan `int` seedha type parameter nahi banega. Yahan se yeh yaad rakho: generic angle brackets ke andar reference type aata hai.

Collection ke bahar bhi kai APIs `Integer` return karti hain, taaki missing value `null` ho sake. Ek query jo optional count deti hai, woh `int` de to 0 aur missing ek ho jaate hain. `Integer` de to `null` ka matlab missing hai, aur `0` ka matlab ginti zero hai. Unbox karne se pehle `null` check karo. Check bhoolne ka program agle section mein hai.

Map ki key bhi object hoti hai. `int` ko key banana ho to woh `Integer` ban kar jaata hai. Do keys `==` se nahi, `equals` aur `hashCode` se milti hain. `Integer` yeh methods theek se likh ke aata hai. Aapka khud ka UPI id class tab tak theek se nahi milega jab tak aap `equals` na likho. Woh collections wale chapter ka point hai. Yahan itna hai: wrapper ek ready-made object hai jiska number wala `equals` likha hua hai.

## 2. Boxing

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: typed age ko box karke baad mein wapas int mein khol hai.
en: Uber boxes a typed age and later unbox it back into an int. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Box and unbox
subtitle: Jaise Uber age 24 ko box kare aur null pe ruk jaye
nodes: age | boxed | null
captions: int 24 | Integer | crash
pill: warn | unbox
step: 1. Autobox valueOf lagaye | int again unbox se 24 ban jaata hai | focus: 0
step: 3. null ko int mein daalo | intValue NullPointerException deta hai | focus: 2
step: 2. boxed | "Box and unbox" mein boxed age aur null ke beech hai. Neeche likha "Integer" batata hai ki is stop pe kya dekhna hai: boxed ka matlab yahan Integer hai. | focus: 1
:::

### 2.1 Autobox and unbox

:::steps
title: Autobox and unbox
subtitle: Jaise Autobox and unbox ko chhote example se trace karo
nodes: Integer boxed = age | age | int | Integer.valueOf(age)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Integer boxed = age | Autoboxing woh conversion hai jisme compiler primitive ko wrapper bana deta hai. | focus: 0
step: 2. age | Unboxing ulta hai: wrapper se primitive. | focus: 1
step: 3. int | jab ek hai, to compiler laga deta hai. | focus: 2
step: 4. Integer.valueOf(age) | pe compiler laga deta hai. | focus: 3
:::

Autoboxing woh conversion hai jisme compiler primitive ko wrapper bana deta hai. Unboxing ulta hai: wrapper se primitive. `Integer boxed = age` jab `age` ek `int` hai, to compiler `Integer.valueOf(age)` laga deta hai. `int again = boxed` pe compiler `boxed.intValue()` laga deta hai. Aapki line chhoti dikhti hai. Bytecode mein method call hoti hai.

`FormAge` yeh dono conversion, parsing, aur cache ko ek file mein dikhata hai. Pehle do prints parsing aur box-unbox hain. Aakhri do prints cache hain, jinhe agla section kholega. Program ko yahin padh lo, cache ki lines ko abhi note kar lo.

```java FormAge.java run
public class FormAge {
    public static void main(String[] args) {
        // 127 stays in the Integer cache, 200 does not
        String typed = "24";
        int age = Integer.parseInt(typed);
        Integer boxed = age;
        int again = boxed;
        System.out.println(age);
        System.out.println(again);
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
        System.out.println(Integer.valueOf(200) == Integer.valueOf(200));
    }
}
```

**Expected output**

```output
24
24
true
false
```

`typed` text hai, number nahi. `parseInt` use `int` 24 banata hai. `boxed = age` autobox hai. `again = boxed` unbox hai. Dono prints 24 hain, kyunki number bacha hua hai. Wrapper ek chakkar laga ke wapas primitive ban sakta hai, jab tak woh `null` na ho.

`valueOf(127) == valueOf(127)` true hai. `valueOf(200) == valueOf(200)` false hai. Dono lines `==` use karti hain, jo `Integer` pe reference dekhta hai. 127 cache ki wajah se same object hai. 200 do alag objects hain. Number dono baar same hai. `==` ka jawab same nahi. Yeh agle numbered section ka pura topic hai. Yahan se yeh le jao: autobox `valueOf` se hota hai, isliye cache autobox pe bhi lagta hai.

`Integer a = 127; Integer b = 127;` bhi isi cache ko chhuta hai, kyunki assignment autobox hai. `Integer a = 200; Integer b = 200;` pe `a == b` false ho sakta hai. Payment ka amount 200 is range ke bahar hai. Use `==` se mat milao. `equals` use karo, ya dono ko `int` mein khol ke `==` karo. Primitive pe `==` number hai. Wrapper pe `==` identity hai.

### 2.2 null unbox crashes

`Integer empty = null` ek reference hai jo kisi object pe nahi hai. Use `int` mein daalte hi compiler `empty.intValue()` likh deta hai. `null` pe method call `NullPointerException` hai. Yeh compile time pe nahi rukta, kyunki type `Integer` hai aur `null` us type ki valid value hai. Girna runtime pe hota hai.

```java UnboxTrap.java run
public class UnboxTrap {
    public static void main(String[] args) {
        // unboxing a null Integer throws NullPointerException
        Integer empty = null;
        String result;
        try {
            int value = empty;
            result = String.valueOf(value);
        } catch (NullPointerException ex) {
            result = "null unbox";
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
null unbox
```

`int value = empty` hi girta hai. `String.valueOf(value)` tak program pahunchta nahi. Catch `NullPointerException` pakadta hai aur `result` ko `"null unbox"` de deta hai. Print wahi hai. Exception chapter ka `try` yahan ek jaani hui crash ko dikhane ke liye hai. Asli code mein `null` ko pehle check karo, har unbox ko try mein mat daalo.

Database ka column NULL ho, query `Integer` de, aur aap use seedha `int` field mein daal do, to poori request yahin girti hai. UPI ka optional fee, jo kabhi set nahi hua, `null` ho sakta hai. Card ki required fee `int` ho sakti hai, kyunki woh hamesha hoti hai. Optional cheez ko unbox karne se pehle `if (empty == null)` likho. Uske baad hi `int` banao.

`null` aur `0` alag hain. `intValue` `null` pe zero nahi deta. Woh girta hai. Koi purani aadat yeh soch sakti hai ki khali ka matlab zero hai. Java ka unbox aisa nahi maanta. Zero chahiye ho to khud likho: null ho to 0, warna `intValue`. Woh faisla aapka code kare, chup chap conversion nahi.

List mein `null` add ho sakta hai jab type `Integer` ho. Baad mein loop `int x = list.get(i)` likhega aur beech wale null pe gir jayega. Loop ke bahar ka try poori list ko rok dega. Item ko check karke aage badhna zyada saaf hai. Wrapper ki yeh keemat hai ki `null` possible hai. Wahi keemat bina check ke nuksaan hai.

## 3. Parsing and cache

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: form text "24" ko parseInt se int bana hai.
en: Google Maps parses form text such as "24" into an int. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Parse the form text
subtitle: Jaise Google Maps form text "24" ko int mein parse kare
nodes: "24" | parseInt | equals
captions: form text | int 24 | safe compare
pill: ok | parsed
step: 2. parseInt "24" ko 24 de | valueOf object de aur cache chhue | focus: 1
step: 3. 200 cache ke bahar hai | == false ho sakta hai, equals true rahe | focus: 2
step: 1. "24" | "Parse the form text" mein "24" pehla stop hai, parseInt se pehle. Neeche likha "form text" batata hai ki is stop pe kya dekhna hai: "24" ka matlab yahan form text hai. | focus: 0
:::

### 3.1 parseInt and valueOf

:::steps
title: parseInt and valueOf
subtitle: Jaise parseInt and valueOf ko chhote example se trace karo
nodes: Integer.parseInt(String) | int | NumberFormatException | "24"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Integer.parseInt(String) | Text number na ho to aati hai, jo unchecked hai. | focus: 0
step: 2. int | nahi chalta, jaise exception chapter ne se dikhaya tha. | focus: 1
step: 3. NumberFormatException | bhi nahi chalta, kyunki point integer format nahi hai. | focus: 2
step: 4. "24" | Aage peeche space bhi is method ko pasand nahi. | focus: 3
:::

`Integer.parseInt(String)` primitive `int` deta hai. Text number na ho to `NumberFormatException` aati hai, jo unchecked hai. `"24"` chal jaata hai. `"ab"` nahi chalta, jaise exception chapter ne `-1` se dikhaya tha. `"24.0"` bhi nahi chalta, kyunki point integer format nahi hai. Aage peeche space bhi is method ko pasand nahi. Form ki string ko trim karke do, phir parse karo.

`Integer.valueOf(String)` `Integer` object deta hai. Andar woh parse karta hai aur phir box karta hai. `Integer.valueOf(int)` seedha object deta hai, aur cache wala rasta yahin hai. Naam same hai, parameter alag hai. Overload hai. String wala parse hai. int wala box hai.

`FormAge` ne string pe `parseInt` kiya, phir assignment se box kiya. Aap `Integer.valueOf(typed)` likh ke seedha object bhi le sakte the. Dono tab same number dete hain jab text sahi ho. Farak return type ka hai: `parseInt` se `int`, `valueOf` se `Integer`. Method agar primitive maange to `parseInt` seedha baithta hai. Method agar object ya collection maange to `valueOf` seedha baithta hai.

`intValue()` woh method hai jo wrapper ko primitive banata hai. Unbox yahi call hai. `doubleValue()` aur `longValue()` tab kaam aate hain jab type badalna ho. `Integer` se `double` chahiye ho to method saaf dikhta hai. Chup chaap `(double) boxed` bhi unbox karke convert karta hai. Shuru mein `parseInt`, `valueOf`, aur `intValue` teeno naam alag yaad rakho. Teeno ko "number banao" mat kaho.

Boolean ka parse `Boolean.parseBoolean` hai. Woh sirf `"true"` ko true maanta hai, case ko thoda narmi se, aur baaki text pe false de deta hai, exception nahi. `Integer.parseInt` itna narm nahi. Kharab text pe throw karta hai. Dono wrappers ko ek hi aadat se mat padho. Jo method exception deta hai, uske aas paas soch ke catch ya validation rakho. Khaali catch se `NumberFormatException` mat nigalna.

### 3.2 Integer cache from -128 to 127

:::steps
title: Integer cache from -128 to 127
subtitle: Jaise Integer cache from -128 to 127 ko chhote example se trace karo
nodes: Integer.valueOf | -128 | 127 | valueOf(127)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Integer.valueOf | Java se se tak ke values ke liye same cached objects lauta sakta hai. | focus: 0
step: 2. -128 | Yeh range language ka wada hai. | focus: 1
step: 3. 127 | isi mein hai, isliye do ek hi object hain aur true hai. | focus: 2
step: 4. valueOf(127) | Do calls do objects bana sakte hain, isliye false hai. | focus: 3
:::

Java `Integer.valueOf` se `-128` se `127` tak ke values ke liye same cached objects lauta sakta hai. Yeh range language ka wada hai. `127` isi mein hai, isliye do `valueOf(127)` ek hi object hain aur `==` true hai. `200` is range ke bahar hai. Do calls do objects bana sakte hain, isliye `==` false hai. `FormAge` ki aakhri do lines yahi hain: true, phir false.

`equals` number dekhta hai. `Integer.valueOf(200).equals(Integer.valueOf(200))` true hoga, chahe `==` false ho. Payment, fee, aur age ko wrapper pe `equals` se milao, ya unbox karke `int` pe `==` karo. `==` ko tabhi chhodo jab aap jaan ke identity poochh rahe ho. Roz ke number pe aap identity nahi poochh rahe.

Cache se badi range kuch JDK pe ho sakti hai, ek system property se. Uspe bharosa mat karo. Wada `-128` se `127` tak hai, dono kinare shamil. `128` ko `127` jaisa same object mat maan lena. `FormAge` ne `200` isliye chuna kyunki woh wade ke bahar hai aur output false dikhta hai. Aapka Card amount bhi aksar is range se bada hoga. `200 == 200` wali `Integer` line ko proof mat banana ki amounts alag hain.

`Long` ka `valueOf` bhi ek cache rakhta hai, usi chhoti range ke aas paas. `Boolean` do objects reuse karta hai, `TRUE` aur `FALSE`. `Character` chhote codes cache karta hai. Rule ek hai: wrapper pe `==` tab hi stable hai jab aap cache ka wada jaante ho. Na jaano to `equals` likho. `String` pe bhi `==` reference hai aur `equals` text hai. `Integer` pe wahi aadat lao.

Autobox is cache se hota hua jaata hai, kyunki autobox `valueOf` hai. `Integer a = 10; Integer b = 10; a == b` true ho sakta hai, aur yahi line aapko galat seekha deti hai. Aap sochte ho `==` number hai. Phir `Integer a = 200` pe woh aadat toot jaati hai. `FormAge` dono cases ek saath dikhata hai taaki aadat na bane. Chhote demo numbers aksar 127 ke andar hote hain. Unpe `==` true dekh ke production ka 200 mat likh dena.

> Yaad rakho: Integer ka cache -128 se 127 tak hai. Us range ke bahar == do wrappers ko alag bol sakta hai, chahe number same ho. Number ke liye equals use karo.

## Summary

- **1. Why wrappers.** `Integer age = Integer.valueOf(24)` usi number ka object hai.
- **2. Boxing.** Autoboxing woh conversion hai jisme compiler primitive ko wrapper bana deta hai.
- **3. Parsing and cache.** `Integer.parseInt(String)` primitive `int` deta hai.
- Integer ka cache -128 se 127 tak hai. Us range ke bahar == do wrappers ko alag bol sakta hai, chahe number same ho. Number ke liye equals use karo.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `int` `null` kyun nahi ho sakta, aur `Integer` kyun ho sakta hai? Form ki khali umar pe kaun sa type behtar hai?

:::answer
**Jawab:** `int` `null` nahi ho sakta kyunki primitive ke paas reference nahi hota. Uske andar hamesha koi number hota hai. `Integer` object hai, isliye uska reference `null` ho sakta hai, matlab koi object hai hi nahi. Form ki khali umar pe `Integer` behtar hai, kyunki khali aur `0` alag baatein hain.

1. `int filled = 24` number `24` khud variable mein rakhta hai. Print `24`.
2. `int zero = 0` bhi ek asli number hai. Teesri line `0`. Yeh "user ne kuch nahi likha" nahi hai.
3. `Integer blank = null` kisi object pe point nahi karta. `blank == null` true hai. Pehli line `true`.
4. `int blank = null` compile hi nahi hota. Compiler ke paas null rakhne ki jagah primitive pe nahi hai.
5. Database ka NULL column isi khali hone ko dikhata hai. Use `Integer` mein lao. Required age, jo hamesha honi hai, `int` reh sakti hai.

`0` ko khali ka bhasha mat banao.

```java NullAgeAnswer.java run
public class NullAgeAnswer {
    public static void main(String[] args) {
        // a blank form age fits in Integer; int must hold a number
        Integer blank = null;
        int filled = 24;
        int zero = 0;
        System.out.println(blank == null);
        System.out.println(filled);
        System.out.println(zero);
    }
}
```

**Expected output**

```output
true
24
0
```

**Edges:** Ek hi `Integer` null ho to list mein woh ek item hai, size `1`, aur value null hai. Khali list ka size `0` hai, woh null reference nahi hai. Unbox `int value = blank` null pe `NullPointerException` deta hai. Zero chahiye ho to khud likho: null ho to `0`, warna number.
:::

2. `ArrayList<int>` compile kyun nahi hota? List mein number rakhna ho to type kya likhoge?

:::answer
**Jawab:** `ArrayList<int>` compile nahi hota kyunki type argument reference maangta hai. `int` primitive hai, class nahi. List mein number rakhna ho to `List<Integer>` ya `ArrayList<Integer>` likho. `add(24)` pe compiler `24` ko `Integer` bana deta hai.

1. `List<Integer> ages` wada hai: is list ki value `Integer` hogi.
2. `new ArrayList<>()` diamond baayi side se `Integer` padh leta hai.
3. `ages.add(24)` primitive `24` ko box karke object banata hai, phir list ke index `0` pe rakhta hai.
4. `get(0)` woh object lautata hai. Print `24`. Size `1` hai, kyunki ek hi add hua.
5. `ArrayList<int>` likhoge to compiler rukta hai. Woh `<int>` ko type argument nahi maanta.

Teesri line khali list hai. `isEmpty()` true hai. Number tab aata hai jab `add` ho.

```java ListIntegerAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class ListIntegerAnswer {
    public static void main(String[] args) {
        // a list stores Integer objects, not the primitive int
        List<Integer> ages = new ArrayList<>();
        ages.add(24);
        System.out.println(ages.get(0));
        System.out.println(ages.size());
        System.out.println(new ArrayList<Integer>().isEmpty());
    }
}
```

**Expected output**

```output
24
1
true
```

**Edges:** List mein `null` add ho sakta hai, kyunki `Integer` null ho sakta hai. Baad mein `int x = ages.get(i)` us null pe gir jayega. Ek hi number ho to size `1` rehti hai. Doosri baar `add(24)` size `2` kar deti hai, kyunki list duplicate rakhti hai. Primitive array `int[]` alag cheez hai. Woh list nahi hai.
:::

3. `Integer boxed = age` pe compiler kaun sa method laga deta hai? `int again = boxed` pe kaun sa?

:::answer
**Jawab:** `Integer boxed = age` pe compiler `Integer.valueOf(age)` laga deta hai. Ise autobox kehte hain: primitive se wrapper. `int again = boxed` pe compiler `boxed.intValue()` laga deta hai. Ise unbox kehte hain: wrapper se primitive.

`age` ki value `24` hai.

1. `int age = 24` primitive hai. Pehli line `24`.
2. `Integer.valueOf(24)` heap pe object banata hai, cache ke rule ke saath. `boxed` us object ko pakadta hai.
3. `boxed.intValue()` object se primitive `24` nikalta hai. Doosri line `24`.
4. `Integer shortForm = age` wahi `valueOf` chup chap karta hai. Aapne method ka naam nahi likha, compiler ne likha.
5. `int shortAgain = shortForm` wahi `intValue` chup chap karta hai. Teesri line phir `24`.

Number bacha rehta hai. Badlav type ka hai, value ka nahi, jab tak wrapper `null` na ho.

```java BoxUnboxAnswer.java run
public class BoxUnboxAnswer {
    public static void main(String[] args) {
        // the short assignments are valueOf and intValue
        int age = 24;
        Integer boxed = Integer.valueOf(age);
        int again = boxed.intValue();
        Integer shortForm = age;
        int shortAgain = shortForm;
        System.out.println(age);
        System.out.println(again);
        System.out.println(shortAgain);
    }
}
```

**Expected output**

```output
24
24
24
```

**Edges:** `boxed` null ho to `int again = boxed` `NullPointerException` pe girta hai, kyunki `intValue` null pe call nahi ho sakti. Ek hi value `24` do baar print ho sakti hai, jaise upar hua. `0` bhi box hota hai. `valueOf(0)` null nahi deta. Khali form aur zero alag hain.
:::

4. `UnboxTrap` `"null unbox"` kyun print karta hai? `String.valueOf(value)` us crash se pehle chalta hai ya nahi?

:::answer
**Jawab:** `UnboxTrap` `"null unbox"` isliye print karta hai kyunki `int value = empty` null wrapper ko primitive banane ki koshish karta hai aur `NullPointerException` phenkta hai. `String.valueOf(value)` us crash se pehle nahi chalta. Woh line try mein `value` ke baad hai, aur control pehle hi catch pe chala jata hai.

1. `Integer empty = null` ek reference hai, object nahi.
2. `int value = empty` compiler ki nazar mein `empty.intValue()` hai.
3. `null` pe method call `NullPointerException` hai. `value` set hota hi nahi.
4. `String.valueOf(value)` skip hota hai. Catch `result` ko `"null unbox"` de deta hai.
5. Print pehli line wahi text hai.
6. `Integer zero = 0` asli object hai. `intValue()` `0` deta hai aur `String.valueOf` tak pahunchta hai. Doosri line `0`.

Crash assignment pe hai, print pe nahi.

```java NullUnboxAnswer.java run
public class NullUnboxAnswer {
    public static void main(String[] args) {
        // unboxing null throws before String.valueOf can run
        Integer empty = null;
        String result;
        try {
            int value = empty;
            result = String.valueOf(value);
        } catch (NullPointerException ex) {
            result = "null unbox";
        }
        System.out.println(result);
        Integer zero = 0;
        System.out.println(String.valueOf(zero.intValue()));
    }
}
```

**Expected output**

```output
null unbox
0
```

**Edges:** Khali catch yahan galat hota, kyunki phir `"null unbox"` bhi nahi dikhta. Ek item `Integer.valueOf(24)` unbox pe `24` deta hai, throw nahi. List ke beech ka null isi line pe girta hai. Optional fee ko unbox se pehle `if (empty == null)` se alag karo.
:::

5. `parseInt` aur `valueOf` ka return type alag kaise hai? `"24"` dono pe kya banta hai?

:::answer
**Jawab:** `parseInt` ka return type primitive `int` hai. `valueOf(String)` ka return type `Integer` object hai. Dono `"24"` pe number `24` banate hain. Farak type ka hai, print ke digit ka nahi.

1. `"24"` text hai. Pehla character `2`, doosra `4`. Dono digits hain.
2. `Integer.parseInt("24")` seedha `int` `24` deta hai. Pehli line `24`.
3. `Integer.valueOf("24")` andar parse karta hai aur phir box karke `Integer` deta hai. `intValue()` se wapas `24`. Doosri line `24`.
4. Method agar primitive maange to `parseInt` seedha baithta hai. Method agar object ya list maange to `valueOf` seedha baithta hai.
5. `"ab"` digit nahi hai. `parseInt` `NumberFormatException` phenkta hai. Teesri line `bad text` hai.

`valueOf(int)` alag overload hai. Woh parse nahi karta, seedha box karta hai. String wala `valueOf` parse karta hai.

```java ParseVersusValueAnswer.java run
public class ParseVersusValueAnswer {
    public static void main(String[] args) {
        // parseInt returns int; valueOf(String) returns Integer
        int primitive = Integer.parseInt("24");
        Integer object = Integer.valueOf("24");
        System.out.println(primitive);
        System.out.println(object.intValue());
        try {
            Integer.parseInt("ab");
            System.out.println("parsed");
        } catch (NumberFormatException ex) {
            System.out.println("bad text");
        }
    }
}
```

**Expected output**

```output
24
24
bad text
```

**Edges:** Khali string `""` aur `" 24"` space ke saath dono `parseInt` pe girte hain. `"24.0"` bhi girta hai, kyunki point integer format nahi hai. Ek digit `"7"` `7` ban jata hai. `valueOf("ab")` bhi wahi `NumberFormatException` deta hai, return type alag hone ke baad bhi.
:::

6. `valueOf(127) == valueOf(127)` true kyun hai, aur `valueOf(200) == valueOf(200)` false kyun hai?

:::answer
**Jawab:** `valueOf(127) == valueOf(127)` true hai kyunki `127` cache ke andar hai aur dono calls wahi ek object lauti hain. `valueOf(200) == valueOf(200)` false hai kyunki `200` cache ke bahar hai aur dono calls do alag objects bana sakti hain. `==` yahan number nahi, reference dekhta hai.

Cache ka wada `-128` se `127` tak hai, dono kinare shamil.

1. `127` kinare pe hai, phir bhi andar hai. Do `valueOf(127)` same cached object hain. Pehli line `true`.
2. `200` wade ke bahar hai. Do objects, do references. Doosri line `false`.
3. `equals` number dekhta hai. `200` aur `200` barabar hain. Teesri line `true`.
4. `-128` kinara andar hai. Chauthi line `true`.
5. `128` wade ke bahar ki pehli value hai. Paanchvi line `false`.

`FormAge` ki aakhri do lines isi pair ki pehli do lines hain: true, phir false.

```java IntegerCacheAnswer.java run
public class IntegerCacheAnswer {
    public static void main(String[] args) {
        // the promised cache is -128 through 127
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
        System.out.println(Integer.valueOf(200) == Integer.valueOf(200));
        System.out.println(Integer.valueOf(200).equals(Integer.valueOf(200)));
        System.out.println(Integer.valueOf(-128) == Integer.valueOf(-128));
        System.out.println(Integer.valueOf(128) == Integer.valueOf(128));
    }
}
```

**Expected output**

```output
true
false
true
true
false
```

**Edges:** Kuch JDK cache ko `127` se aage badha sakte hain. Us extra range pe bharosa mat karo. Wada `-128` se `127` tak hai. Ek hi `valueOf(200)` khud se `==` true hota hai, kyunki dono taraf wahi reference hai. Do alag calls ka `==` hi sawal hai. `null == null` true hai, par woh number compare nahi hai.
:::

7. Do card amounts jo `Integer` hain aur dono 200 hain, unhe `==` se compare karna kyun kharab hai?

:::answer
**Jawab:** Do card amounts jo `Integer` hain aur dono `200` hain, unhe `==` se compare karna kharab hai kyunki `==` reference dekhta hai. `200` cache ke bahar hai, isliye do autobox do objects bana sakte hain aur `==` false aa sakta hai, chahe number same ho. Number ke liye `equals` use karo, ya dono ko `int` mein khol ke `==` karo.

1. `Integer card = 200` autobox hai, andar `Integer.valueOf(200)`.
2. `Integer other = 200` doosri call hai. Doosra object ban sakta hai.
3. `card == other` false hai. Pehli line `false`. Amounts alag nahi hue. References alag hue.
4. `card.equals(other)` number `200` milata hai. Doosri line `true`.
5. `intValue()` dono se primitive nikalta hai. Primitive pe `==` number hai. Teesri line `true`.
6. `127` cache mein hai, isliye `==` true de deta hai. Chauthi line `true`. Yahi chhoti value galat aadat sikhati hai. Phir production ka `200` toot jaata hai.

Payment ka amount aksar `127` se bada hota hai. Use wrapper pe `==` mat sikhao.

```java EqualsAmountAnswer.java run
public class EqualsAmountAnswer {
    public static void main(String[] args) {
        // 200 is outside the cache, so == can miss equal amounts
        Integer card = 200;
        Integer other = 200;
        System.out.println(card == other);
        System.out.println(card.equals(other));
        System.out.println(card.intValue() == other.intValue());
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
    }
}
```

**Expected output**

```output
false
true
true
true
```

**Edges:** Dono variables ek hi object ko pakde hon to `==` true ho jayega, number ki wajah se nahi, identity ki wajah se. `null` amount pe `equals` call mat karna. Pehle null check karo. Ek hi amount `200` ho aur doosra `201` ho to `equals` false hai, aur yeh sahi false hai. Cache wala `127` is sawal ka reliable proof nahi hai.
:::

## Assignment

`AgeCheck.java` likho. Teen `String` variables rakho: `"18"`, `"ab"`, aur `"127"`. Har ek pe `Integer.parseInt` try karo. Sahi text ko ek `ArrayList<Integer>` mein daalo. `ArrayList` abhi naya lage to teen `Integer` variables bhi chalenge, bas list ki zaroorat assignment ke shabd mein hai to import `java.util.ArrayList` aur `java.util.List` likhna. Kharab text pe exception ko niglo mat. Ek counter badhao jis ka naam `bad` ho, aur aage badho.

Ant mein do `Integer` banao `valueOf(200)` se aur `equals` se compare karke result print karo. `==` se bhi compare karke dekho, taaki cache trap aapke run mein dikhe. Print mein yeh saaf ho ki `equals` true hai. `==` wala result true maan ke aage ka code mat likhna.

UPI ki ek amount `"200"` string se parse karke `int` mein rakho. Card ki fee `Integer` mein rakho, value 10. Dono ko jodte waqt fee ko tabhi unbox karo jab woh null na ho. Null ho to jod mat banana, ek line `missing fee` print karna.

Rules:

- `==` se do `Integer` values ka business faisla mat lena.
- `parseInt` ki `NumberFormatException` ko khaali catch mein mat dalna. Counter ya message hona chahiye.
- Null `Integer` ko seedha `int` mein mat dalna.
- Poori file ka solution yahan nahi hai. Cases upar hain.
- Program compile ho. `"ab"` poori run ko na giraaye.

## Q&A

:::qa
Wrapper class primitive se alag kya hai?
---
Primitive seedha value hai. `int`, `double`, `boolean` null nahi ho sakte aur unpe methods nahi hote. Wrapper us value ka object hai. `Integer` `int` ka object hai, `Character` `char` ka, `Boolean` `boolean` ka. Object null ho sakta hai aur uspe `equals`, `intValue`, aur static `parseInt` jaise methods hote hain.

`java.lang` mein yeh classes automatic milti hain. Import nahi likhte. Generic aur collection primitive nahi rakhte, isliye `ArrayList<Integer>` likhte hain, `ArrayList<int>` nahi. Wrapper woh ticket hai jisse number object wale API mein baithta hai.
:::

:::qa
Autoboxing aur unboxing kya karte hain?
---
Autoboxing primitive ko wrapper bana deta hai. `Integer boxed = age` ke peeche `Integer.valueOf(age)` hota hai. Unboxing wrapper ko primitive bana deta hai. `int again = boxed` ke peeche `boxed.intValue()` hota hai. `FormAge` mein dono ke baad print 24 hi rehta hai.

Yeh conversion tab girti hai jab wrapper null ho. `int value = empty` null pe `intValue` call kar baithta hai aur `NullPointerException` aati hai. `UnboxTrap` usi crash ko pakad ke `null unbox` print karta hai. Optional fee ya khali umar ko pehle null check karo, phir unbox karo.
:::

:::qa
parseInt aur valueOf mein kya farak hai?
---
`Integer.parseInt("24")` primitive 24 deta hai. Text kharab ho to `NumberFormatException` aati hai. `Integer.valueOf("24")` `Integer` object deta hai. `Integer.valueOf(24)` bhi object deta hai, aur `-128` se `127` tak cache use karta hai. Naam ek hai, parameter batata hai ki parse ho raha hai ya box.

Jo method `int` maange, use `parseInt` seedha de sakta hai. Jo collection `Integer` maange, use `valueOf` seedha de sakta hai. `FormAge` parse karke assignment se box karta hai. Dono raaste sahi text pe same number dete hain. Return type alag hai, isliye agla step alag hai.
:::

:::qa
Integer cache == ko kaise dhoka deta hai?
---
`valueOf` `-128` se `127` tak same cached object de sakta hai. `FormAge` mein `valueOf(127) == valueOf(127)` true hai, kyunki dono references ek object pe hain. `valueOf(200) == valueOf(200)` false hai, kyunki 200 us wade ke bahar hai aur do alag objects ban sakte hain. Number same hai, `==` false hai.

`equals` 200 aur 200 ko true bolta hai. Amount, fee, aur age ko `equals` se milao, ya `int` mein khol ke compare karo. Cache kuch JDK pe bada ho sakta hai. Uspe mat ruko. Wada sirf `-128` se `127` tak hai. Card ka 200 is wade mein nahi aata.
:::

:::qa
null ko int mein daalne se kya hota hai?
---
Compiler unbox likh deta hai, yani `intValue()`. `null` pe woh call `NullPointerException` hai. `UnboxTrap` try ke andar yahi karta hai aur catch `null unbox` rakhta hai. `String.valueOf` wali line chalti hi nahi, kyunki girna usse pehle ho jaata hai.

`null` zero nahi hai. Unbox zero nahi bhar deta. Database ka NULL column `Integer` mein aata hai aur seedha `int` field mein girta hai. Check likho. Null ho to ek message, jaise missing fee. Value ho to tab `int` banao. Har unbox ko try-catch mein band karna un boxes ko chhupa deta hai jo aapko dikhne chahiye.
:::

:::qa
Payment amounts ko Integer pe == se kyun nahi milana chahiye?
---
`==` do `Integer` references ko dekhta hai, unke number ko nahi, jab tak cache unhe ek object na bana de. Chhote demo values 127 ke andar hoti hain, isliye `==` true dikh ke aadat bana deta hai. 200 pe wahi aadat false de deti hai. `FormAge` ki aakhri line yahi false hai.

UPI ka amount aur Card ka amount barabar hain ya nahi, yeh `equals` ka sawal hai, ya primitive `int` ka sawal hai. Dono ko `int` mein khol lo aur `==` karo, ya `equals` call karo. Reference compare se sahi payment reject ho sakti hai. Cache ko business rule mat banao.
:::

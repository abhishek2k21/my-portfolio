---
title: JVM Memory & GC
slug: jvm-memory-gc
section: java-core
description: Stack versus heap, garbage collection, and the errors that mean memory trouble.
tags: [jvm, heap, gc]
---

## Introduction

Program chal raha hai, iska matlab JVM memory use kar rahi hai. Kuch values method ke andar chhoti zindagi jeeti hain. Kuch objects methods ke beech shared rehte hain. Jab koi object kisi ko nahi chahiye, garbage collector use hata sakta hai. Aap `free` nahi likhte. Aap reference chhodte ho, collector kaam karta hai.

Is chapter mein teen sawal hain. Stack aur heap alag kyun hain? Collector unreachable object ko kaise dhundhta hai, aur young aur old ka simple matlab kya hai? Memory ki dikkat `OutOfMemoryError` aur `StackOverflowError` mein kaise banti hai, aur ek list jo sirf badhti hai leak kyun kehlaati hai?

Dono programs khatam hote hain. Koi infinite recursion nahi hai. Koi list ko tab tak nahi bharte jab tak process crash ho. `System.gc` ek hint hai, command nahi. Hum use call nahi karte. Pehle socho har line kiski zindagi chhoti hai, phir output dekho.

Backend mein yeh farak tab samajh aata hai jab server dheere dheere memory khaata hai. Request khatam ho gayi, lekin object ek static list mein pada rehta hai. Heap bhar jaata hai. Doosri taraf ek method khud ko bina rukhe bulati hai to stack bhar jaata hai. Dono errors alag hain. Dono ka ilaaj alag hai. Isliye naam yaad rakhna kaafi nahi. Jagah yaad rakhni hai.

## 1. Stack and heap

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: order object heap pe rakhe aur method calls stack pe.
en: IRCTC keeps order objects on the heap and method calls on the stack. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Stack and heap
subtitle: Jaise IRCTC order heap pe aur call stack pe rakhe
nodes: Call | Stack | Heap
captions: method | frame | order object
pill: ok | two places
step: 1. Call aati hai | Frame stack pe push hota hai | focus: 0
step: 2. Order banta hai | Object heap pe rehta hai | focus: 1
step: 3. Heap | "Stack and heap" mein Heap aakhri stop hai, Stack ke baad. Neeche likha "order object" batata hai ki is stop pe kya dekhna hai: Heap ka matlab yahan order object hai. | focus: 2
:::

### 1.1 Local variables

:::steps
title: Local variables
subtitle: Jaise Local variables ko chhote example se trace karo
nodes: depth | depth(4) | left | 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. depth | Har thread ki apni stack hoti hai. | focus: 0
step: 2. depth(4) | Method call ek frame push karti hai. | focus: 1
step: 3. left | Frame ke andar parameters aur local variables rehte hain. | focus: 2
step: 4. 4 | Method return karti hai to frame pop ho jaata hai. | focus: 3
:::

Har thread ki apni stack hoti hai. Method call ek frame push karti hai. Frame ke andar parameters aur local variables rehte hain. Method return karti hai to frame pop ho jaata hai. Agli call naya frame laati hai. Socho bartan ki ek dher, sabse upar wala bartan abhi wala method hai. Kaam khatam, bartan hata do.

`depth` isi dher ko chhoti si ginti se dikhati hai. `depth(4)` ek frame banata hai jisme `left` ki value `4` hai. Woh `depth(3)` ko bulata hai. Phir `2`, phir `1`, phir `0`. `left == 0` pe method `0` return karti hai. Har caller us result mein `1` jodta hai. Chaar calls milkar `4` banate hain. Base case woh rukawat hai. Bina rukawat ke dher badhta rahega.

Har call ka `left` alag hai. `depth(4)` wala frame `4` rakhta hai jab neeche wala frame `3` rakhta hai. Woh ek variable share nahi karte. Return ke baad neeche wala frame hatt jaata hai, upar wala apna `1 +` karke khud return karta hai. Isliye recursion padhte waqt "ek hi left badal raha hai" mat sochna. Har frame ki apni copy hai.

`main` ke andar `String name` bhi ek local variable hai. Variable khud us frame mein hai jo `main` ka hai. `"Abhishek"` ek `String` object hai. Object heap pe rehta hai. Variable us object ko point karta hai. `println` pehle `4` likhta hai, phir naam. Dono lines isliye aati hain kyunki recursion ruk jaati hai aur `main` aage badhta hai.

```java StackDemo.java run
public class StackDemo {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // four calls, then stop. This is not an infinite recursion.
        System.out.println(depth(4));
        String name = "Abhishek";
        System.out.println(name);
    }
}
```

**Expected output**

```output
4
Abhishek
```

Pehli line recursion ka result hai. Doosri line local variable ka text hai. Comment file mein likha hai: yeh infinite recursion nahi hai. `left` har call pe ek kam hota hai aur zero pe ruk jaata hai. Agar base case hata doge to yahi method stack bhar degi. Woh version yahan nahi chalega. Hum crash nahi dikhate. Hum rukawat dikhate hain.

Stack chhoti hoti hai, heap ke muqable. Frames ke liye woh theek hai. Hazaar objects store karne ki jagah stack nahi hai. Objects heap pe jaate hain. Local variable sirf unka address, ya primitive value, frame mein rakhta hai. `int left` ki value frame mein hai. `name` ka address frame mein hai. Characters object mein hain.

### 1.2 Objects

Heap woh shared area hai jahan objects bante hain. `new` wahan memory maangta hai. `ArrayList`, `String`, aapka order object, sab heap pe rehte hain. Saari threads ek hi heap dekhti hain. Stack alag hoti hai har thread ki. Isliye ek thread ka local variable doosri thread seedha nahi padh sakti, jab tak aap reference kisi shared jagah pe na rakh do.

String literal thodi khaas hoti hai. JVM same text ko dobara use kar sakti hai, string pool se. Pool bhi heap ki duniya mein hai. Isliye `name` method ke khatam hone pe gayab ho jaata hai, lekin literal `"Abhishek"` pool ki wajah se turant "kachra" maan lena hamesha sahi nahi. Seekhne ke liye saaf object woh hai jo aap `new` se banate ho aur jise koi static jagah pakad ke na baithe.

Jab `main` return karti hai, uska frame hatt jaata hai. Local references uske saath jaate hain. Agar koi aur reference nahi bacha, to object unreachable ho jaata hai. Collector use baad mein hata sakta hai. "Baad mein" important hai. Reference chhoot te hi memory wapas nahi aati. Collector apne time pe aata hai. Aap us waqt ko business code se control nahi karte.

Do threads ek hi object ko heap pe dekh sakti hain. Concurrency chapter ka counter isi wajah se careful tha. Object shared hai. Stack shared nahi hai. Jab aap socho "yeh variable private hai", to poochho: variable local hai, ya object kisi static field ya doosri thread ke haath mein hai? Local hona aur object ka private hona alag baatein hain.

## 2. Garbage collection

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: un order objects ko chhod de jo kisi reference se nahi milte, aur collector baad mein unhe hata sake.
en: Uber drops order objects that no reference can reach, and a collector reclaims them later. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Unreachable order
subtitle: Jaise Uber chhoda hua order baad mein hat sake
nodes: Root | Chain | Object
captions: live ref | reachable | or gone
pill: ok | unreachable can go
step: 1. Reference todo | Order kisi root se nahi milta | focus: 0
step: 2. Collector aata hai | Memory baad mein reuse ho sakti hai | focus: 1
step: 3. Object | "Unreachable order" mein Object aakhri stop hai, Chain ke baad. Neeche likha "or gone" batata hai ki is stop pe kya dekhna hai: Object ka matlab yahan or gone hai. | focus: 2
:::

### 2.1 Unreachable objects

:::steps
title: Unreachable objects
subtitle: Jaise Unreachable objects ko chhote example se trace karo
nodes: remove | clear | null | System.gc
captions: shuru | check | result | edge
pill: ok | trace
step: 1. remove | Garbage collection ka rule seedha hai. | focus: 0
step: 2. clear | Jo object kisi zinda reference se pahunch ke bahar hai, use collector hata sakta hai. | focus: 1
step: 3. null | Zinda shuruaat kuch roots se hoti hai. | focus: 2
step: 4. System.gc | Method ke local variables roots hain, jab tak frame zinda hai. | focus: 3
:::

Garbage collection ka rule seedha hai. Jo object kisi zinda reference se pahunch ke bahar hai, use collector hata sakta hai. Zinda shuruaat kuch roots se hoti hai. Method ke local variables roots hain, jab tak frame zinda hai. Static fields bhi roots hain, jab tak class loaded hai. In roots se jo chain ban jaaye, woh objects reachable hain. Baaki unreachable hain.

Aap object ko free nahi karte. Aap reference hataate ho. Local variable method ke end pe khud hatt jaata hai. List mein se `remove` ya `clear` andar ke references hataata hai. `null` assign karna bhi reference todta hai. Jab aakhri reference ja chuka ho, object unreachable hai. Collector uski memory ko baad ke objects ke liye wapas le sakta hai.

`System.gc` sirf ek hint hai. Aap JVM se request kar sakte ho ki collector ek baar soche. JVM us request ko maan bhi sakti hai aur ignore bhi kar sakti hai. Yeh memory wapas laane ka button nahi hai. Business method ke end pe `System.gc` likhna galat aadat hai. Timing slow ho sakti hai, aur leak phir bhi leak rehti hai agar reference aapne khud pakda hua hai. Is chapter ka koi program yeh hint call nahi karta.

Ek chhoti soch: teen objects bane, method ne unhe ek local list mein rakha, method khatam hui, list local thi. Frame gaya, list gayi, teen objects unreachable ho sakte hain. Collector unhe tab lega jab use jagah chahiye, ya jab uski policy bole. Aapke `println` ko collector ka wait nahi karna chahiye. Program sahi tab hai jab references sahi hon, na ki jab aapne collector ko aawaz di ho.

### 2.2 Young and old in simple words

Zyada tar objects ki zindagi chhoti hoti hai. Request aayi, thodi calculation hui, response gaya, beech ke objects kisiko nahi chahiye. JVM is aadat ko maan kar heap ko generations mein sochti hai. Naye objects young area mein aate hain. Wahan chhoti safai tez hoti hai, kyunki zyada tar naye objects pehle hi marr chuke hote hain. Is chhoti safai ko log minor collection kehte hain.

Jo object kai chhoti safaaiyon ke baad bhi kisi root se pahunch mein hai, use collector old area ki taraf badha deta hai. Promote ka yahi matlab hai: yeh object lambi zindagi wala lagta hai, isliye use young room se nikaal kar old room mein rakh do. Old area ki safai kam hoti hai. Jab hoti hai, to pause lamba ho sakta hai, kyunki wahan woh objects hain jinhe aapne sambhal ke rakha hai.

Yeh picture seekhne ke liye kaafi hai. Asli collector, jaise aaj kal ka default G1, regions mein kaam karta hai, lekin young aur old ka idea uske andar bhi maujood hai. Naam aur flags yaad karne ki jaldi nahi. Jaldi yeh hai: chhoti zindagi wale objects saste hain, lambi zindagi wale objects aapki zimmedari hain. Jo cheez aap static list mein hamesha ke liye daalte ho, woh young room mein tik ke nahi rehti. Woh old ki taraf jaati hai aur heap pe baith jaati hai.

## 3. Leaks and errors

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: static list mein har order hamesha add kare to woh leak banata hai.
en: Google Maps leaks memory if a static list only adds order objects and never drops them. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Growing order list
subtitle: Jaise Google Maps list sirf badhe to heap bhare
nodes: Static | Add | Heap
captions: always live | no remove | stays full
pill: bad | leak if only add
step: 1. Har order add | Static list request ke baad bhi pakdi rehti hai | focus: 0
step: 2. Clear todo | Local list clear se references chhodti hai | focus: 1
step: 3. Heap | "Growing order list" mein Heap aakhri stop hai, Add ke baad. Neeche likha "stays full" batata hai ki is stop pe kya dekhna hai: Heap ka matlab yahan stays full hai. | focus: 2
:::

### 3.1 A static list that only grows

:::steps
title: A static list that only grows
subtitle: Jaise A static list that only grows ko chhote example se trace karo
nodes: free | static | add | remove
captions: shuru | check | result | edge
pill: ok | trace
step: 1. free | Java mein leak ka matlab C wala bhoola hua nahi hai. | focus: 0
step: 2. static | Yahan leak ka matlab hai: aap woh reference pakde hue ho jo ab kaam ka nahi. | focus: 1
step: 3. add | Collector object ko nahi chhu sakta, kyunki aapki chain us tak pahunchti hai. | focus: 2
step: 4. remove | Sabse seedhi kahani ek list hai jo sirf karti hai. | focus: 3
:::

Java mein leak ka matlab C wala bhoola hua `free` nahi hai. Yahan leak ka matlab hai: aap woh reference pakde hue ho jo ab kaam ka nahi. Collector object ko nahi chhu sakta, kyunki aapki chain us tak pahunchti hai. Sabse seedhi kahani ek `static` list hai jo sirf `add` karti hai. Static field class ke saath zinda rehta hai. Class tab tak zinda rehti hai jab tak program chalta hai. Har order us list mein chala jaata hai. Koi `remove` nahi. List badhti rehti hai. Heap bharti rehti hai.

```text
static List<String> orders = new ArrayList<>();
orders.add("order-1");
orders.add("order-2");
```

Yeh sketch padhne ke liye hai. Yeh running file nahi hai. Isme `clear` nahi hai. Agar har request ek naya id is list mein daalti rahe, aur list static ho, to objects request ke khatam hone ke baad bhi reachable rehte hain. Wohi leak hai. Server crash tab karta hai jab heap aur nahi badh sakti. Hum woh had yahan nahi laate.

Neeche wala program ulta habit dikhata hai, aur khatam hota hai. List local hai, static nahi. Do strings add hoti hain. Size `2` print hota hai. `clear` andar ke references hata deta hai. Size `0` print hota hai. List object khud `main` ke frame se reachable rehta hai, jab tak method chalti hai. Andar ke `"order-1"` aur `"order-2"` clear ke baad list se jude nahi rehte. Method ke end pe list bhi local hone ki wajah se chhoot sakti hai.

```java LeakSketch.java run
import java.util.ArrayList;
import java.util.List;

public class LeakSketch {
    public static void main(String[] args) {
        // Local list: add two names, then drop them with clear.
        List<String> held = new ArrayList<>();
        held.add("order-1");
        held.add("order-2");
        System.out.println(held.size());
        held.clear();
        System.out.println(held.size());
    }
}
```

**Expected output**

```output
2
0
```

Pehli line bataati hai ki do cheezein andar hain. Doosri line bataati hai ki `clear` ke baad ginti zero hai. Yeh program memory ko bhar kar girta nahi. Yeh dikhata hai ki reference hatana aapke haath mein hai. Collector tab madad kar sakta hai jab aapne chain tod di ho. Static list jo sirf badhti hai, woh chain nahi todti. Local list jo `clear` ho jaati hai, woh todti hai.

Cache likhte waqt yahi sawal poochho. Kya is map mein purani entry nikalne ka rasta hai? Kya key request ke baad bhi padi rahegi? Agar jawab "hamesha add, kabhi remove" hai, to aap leak likh rahe ho, chahe class ka naam `Cache` ho. Naam se memory nahi chhootti. Reference se chhootti hai.

### 3.2 OutOfMemoryError versus StackOverflowError

:::steps
title: OutOfMemoryError versus StackOverflowError
subtitle: Jaise OutOfMemoryError versus StackOverflowError ko chhote example se trace karo
nodes: OutOfMemoryError | StackOverflowError | depth | left == 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. OutOfMemoryError | tab aata hai jab JVM nayi memory nahi de paati. | focus: 0
step: 2. StackOverflowError | Heap wali aam shakal yeh hai: objects itne reachable hain, ya ek allocation itni badi hai, ki young aur old milkar bhi jagah nahi bana paate. | focus: 1
step: 3. depth | Message mein aksar Java heap space dikhta hai. | focus: 2
step: 4. left == 0 | Static list jo sirf badhti hai, woh isi error ki kahani hai, lambi chalane pe. | focus: 3
:::

`OutOfMemoryError` tab aata hai jab JVM nayi memory nahi de paati. Heap wali aam shakal yeh hai: objects itne reachable hain, ya ek allocation itni badi hai, ki young aur old milkar bhi jagah nahi bana paate. Message mein aksar Java heap space dikhta hai. Static list jo sirf badhti hai, woh isi error ki kahani hai, lambi chalane pe. Is page pe hum us had tak list nahi bharte. Error ka naam pehchaan lo. Use jaan boojh kar produce mat karo.

`StackOverflowError` heap ki kahani nahi hai. Yeh usi thread ki stack ki kahani hai. Frames itne gad gaye ki naya frame nahi ban sakta. Sabse aam wajah recursion hai jiski base case nahi, ya base case tak pahunchne mein bahut saari calls hain. `depth` is page pe safe hai kyunki `left == 0` pe woh return karti hai. Char frames ke baad dher kam hota hai. Agar woh `if` na hota, to yahi method stack error tak jaati.

| Error | Jagah | Aam wajah |
| --- | --- | --- |
| OutOfMemoryError | heap | reachable objects jo chhoote nahi, ya bahut badi allocation |
| StackOverflowError | ek thread ki stack | recursion jo rukti nahi |

Dono `Error` hain. Inhe pakad ke ignore karna ilaaj nahi hai. `OutOfMemoryError` ke baad process aksar beemar hi rehta hai. `StackOverflowError` us thread ka stack bataata hai, heap ko khali nahi karta. Log mein stack trace padho. Heap error pe poochho: kaun si collection badh rahi hai? Stack error pe poochho: kaun si method khud ko bula rahi hai?

Heap ka maximum number print karke seekhna is chapter ka raasta nahi. Woh number aapki machine pe alag hoga, aur woh GC ka rule nahi batata. Rule yeh hai: chhoti zindagi stack frame aur young object mein rakho, lambi zindagi sirf tab rakho jab sach mein chahiye, aur recursion ko ek aisi rukawat do jo zaroor aaye.

> Yaad rakho: local variables stack frame mein rehte hain, objects heap pe. Collector unreachable object hata sakta hai. `System.gc` sirf hint hai. `OutOfMemoryError` heap ki dikkat hai. `StackOverflowError` stack ki dikkat hai. Is page ka code dono errors se pehle ruk jaata hai.

## Summary

- **1. Stack and heap.** Frame ke andar parameters aur local variables rehte hain.
- **2. Garbage collection.** Jo object kisi zinda reference se pahunch ke bahar hai, use collector hata sakta hai.
- **3. Leaks and errors.** Java mein leak ka matlab C wala bhoola hua `free` nahi hai.
- local variables stack frame mein rehte hain, objects heap pe. Collector unreachable object hata sakta hai. `System.gc` sirf hint hai. `OutOfMemoryError` heap ki dikkat hai. `StackOverflowError` stack ki dikkat hai. Is page ka code dono errors se pehle ruk jaata hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `depth(4)` chaar kyun return karti hai, aur har call ka `left` alag kyun hai?

:::answer
**Jawab:** `depth(4)` 4 isliye return karti hai kyunki har call `1 + depth(left - 1)` deti hai, aur `depth(0)` 0 deti hai. 1 ki chaar jod 4 banati hain. Har call ka `left` alag hai, kyunki har call ka apna stack frame hai aur parameter usi frame mein rehta hai.

Stack frame ek call ka private hissa hai. Us call ke parameters aur locals wahin rehte hain. `left` heap pe ek shared variable nahi hai.

`depth(4)` 4 dekhti hai, `depth(3)` bulati hai. Us frame ka `left` 3 hai, phir 2, phir 1, phir `depth(0)` jo 0 de kar rukti hai. Jis frame ka left 1 hai woh `1 + 0` deta hai. Left 2 wala `1 + 1`. Phir `1 + 2`, phir `1 + 3`, jo 4 hai. Pehli line `4`. `depth(0)` `0` likhti hai. `depth(1)` `1` likhti hai.

```java StackDepthAnswer.java run
public class StackDepthAnswer {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // Each call keeps its own left. depth(4) adds one four times.
        System.out.println(depth(4));
        System.out.println(depth(0));
        System.out.println(depth(1));
    }
}
```

```output
4
0
1
```

**Edges:** Zero rukawat hai: ek frame 0 deta hai, aage call nahi. Ek step, `depth(1)`, 1 deta hai. `left` `int` hai, `null` argument ho hi nahi sakta. Had `left == 0` hata dena hai. Frames rukte nahi, us thread ki stack `StackOverflowError` deti hai. Yeh program rukawat rakhta hai.
:::

2. `String name` ka variable kahan rehta hai, aur `String` object kahan rehta hai?

:::answer
**Jawab:** Variable `String name` `main` ke stack frame mein rehta hai aur ek reference pakde rehta hai. `String` object, `"Abhishek"` ke characters, heap pe rehte hain.

Reference chhota value hai jo batata hai object kahan hai. `main` return kare to frame chala jaata hai. Object tab tak rehta hai jab tak koi reference use pahunch sake. String literal pool mein bhi reh sakta hai, aur pool bhi heap ki duniya hai.

`name` `"Abhishek"` pe set hai. Pehli line wahi text hai. `length()` heap object padhti hai aur `8` likhti hai. Khaali string `""` bhi object hai, uski length `0`. Phir `name` ko `null` diya jaata hai: variable frame mein rehta hai, kisi object pe nahi. Aakhri line `true`.

```java NameHeapAnswer.java run
public class NameHeapAnswer {
    public static void main(String[] args) {
        String name = "Abhishek";
        // The variable sits in the frame. The characters sit on the heap.
        System.out.println(name);
        System.out.println(name.length());
        System.out.println("".length());
        name = null;
        System.out.println(name == null);
    }
}
```

```output
Abhishek
8
0
true
```

**Edges:** `null` ka matlab variable hai, object nahi, isliye uspe `length` mat bulao. Khaali string length 0 ka ek object hai, null nahi. Ek character bhi heap object hai, reference frame mein. Had yeh sochna hai ki characters local variable ke andar baithe hain. Sirf reference baithe hain.
:::

3. Unreachable ka matlab kya hai, aur `System.gc` use guarantee kyun nahi banata?

:::answer
**Jawab:** Unreachable ka matlab koi root references ke peeche object tak nahi pahunchta. Roots mein zinda stack locals aur static fields aate hain. `System.gc` ise guarantee nahi banata. Woh hint hai, runtime use nazarandaaz kar sakta hai.

Collector unreachable objects baad mein apne time pe hata sakta hai. Aakhri reference chhootne ka matlab yeh nahi ki agle line pe bytes wapas aa gaye.

`new String("order-1")` object banata hai, local `order` root hai jo use point karta hai. Pehli line `order-1`. `order = null` woh root chhodta hai. Aur koi point na kare to object unreachable hai. `System.gc()` collection maangta hai, wada nahi karta. Aakhri line `true` hai kyunki variable null hai, collection chali ho ya na chali ho.

```java UnreachableHintAnswer.java run
public class UnreachableHintAnswer {
    public static void main(String[] args) {
        String order = new String("order-1");
        System.out.println(order);
        order = null;
        System.gc();
        // gc is a hint. The reference is already null either way.
        System.out.println(order == null);
    }
}
```

```output
order-1
true
```

**Edges:** Ek extra reference, jaise list jo string ab bhi pakde, object ko reachable rakhti hai. Khaali local jo kabhi set nahi hua, sirf null hai, collect karne ko object nahi. `System.gc` us object pe kuch nahi badalta jo ab bhi referenced ho. Had yeh padhna hai ki is line pe memory wapas aa gayi. Nahi aayi.
:::

4. Young area aur old area ka farak simple words mein kya hai?

:::answer
**Jawab:** Young area woh jagah hai jahan naye objects allocate hote hain, aur zyadatar agle minor collection pe mar jaate hain. Old area un objects ko rakhta hai jo kai collections se bach gaye, aur use kam baar collect kiya jaata hai.

Minor collection young objects ko dekhti hai. Promotion survivor ko old area mein le jaata hai. Yeh program generation number print nahi kar sakta. Woh naya local dikhata hai, aur ek static root jo object ko lambi der pakad sakta hai.

`new String("ticket")` taazi allocation hai, jo young area se shuru hoti hai. Pehli line `ticket`. `main` return kare to woh local root nahi rehta. `kept` static hai, class load rahe tab tak root hai. `kept.add("kept")` us chain pe ek string rakhta hai. Doosri line `1`.

```java YoungOldAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class YoungOldAnswer {
    static List<String> kept = new ArrayList<>();

    public static void main(String[] args) {
        String ticket = new String("ticket");
        System.out.println(ticket);
        // A static list is a long-lived root. The local name dies with main.
        kept.add("kept");
        System.out.println(kept.size());
    }
}
```

```output
ticket
1
```

**Edges:** Bilkul naya object young se shuru hota hai. Ek static reference use itni der rakh sakta hai ki baad ki collection use promote kar de. Jiska koi root nahi, woh promote nahi hota; young space se hat sakta hai. Is print ki had yeh hai ki `1` list ka size hai, yeh report nahi ki runtime ne kaun sa area chuna. `System.gc` promotion ka wada nahi karta.
:::

5. Static list jo sirf `add` karti hai, collector uske objects ko kyun nahi le jaata?

:::answer
**Jawab:** Collector un objects ko nahi le jaata, kyunki static list root hai aur `add` chain ko sirf lamba karta hai. Jis object tak root pahunch sake, woh reachable hai, garbage nahi.

Yahan leak bhoola hua `free` nahi hai. Woh reference hai jo aap tab bhi pakde ho jab request khatam ho chuki.

`held` static hai, class load rahe tab tak jeeta hai. `add("order-1")` ek string rakhta hai. `remove` ya `clear` nahi bula. Lines `1` aur `order-1`. Collector static field dekhta hai, phir list, phir string. String wahin rehti hai.

```java StaticHoldAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class StaticHoldAnswer {
    static List<String> held = new ArrayList<>();

    public static void main(String[] args) {
        held.add("order-1");
        // The static list is a root, so the collector must leave the string alone
        System.out.println(held.size());
        System.out.println(held.get(0));
    }
}
```

```output
1
order-1
```

**Edges:** Khaali static list mein element nahi, list object khud reachable rehta hai. Ek string add ho aur kabhi remove na ho, woh kaafi hai rehne ke liye. Static field ko `null` kar do to poori chain chhoot jaati hai. Had woh cache hai jo sirf `add` karti hai. Class ka naam objects ko unreachable nahi banata.
:::

6. `LeakSketch` do numbers kyun print karta hai, `2` phir `0`?

:::answer
**Jawab:** `LeakSketch` `2` phir `0` isliye print karta hai kyunki local list mein do strings add hoti hain, size print hota hai, `clear` andar ke references hata deta hai, size dubara print hota hai.

`clear` list ko khaali karta hai. List object ko khatam nahi karta. List `main` se reachable rehti hai jab tak `main` return na kare. Strings unreachable ho jaati hain agar koi aur root unhe point na kare.

`local` `main` ki nayi `ArrayList` hai, static field nahi. Do `add` `"order-1"` aur `"order-2"` rakhte hain. Pehli line `2`. `clear` dono slots hata deta hai. Doosri line `0`. Yeh run heap nahi bharta. Andar ke references jaate hue dikhta hai.

```java LeakClearAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class LeakClearAnswer {
    public static void main(String[] args) {
        List<String> local = new ArrayList<>();
        local.add("order-1");
        local.add("order-2");
        System.out.println(local.size());
        local.clear();
        // clear drops the inner references. The list object itself is still local.
        System.out.println(local.size());
    }
}
```

```output
2
0
```

**Edges:** Ek `add` phir `clear` `1` phir `0` likhega. Khaali list `0` aur `0`. `null` list clear nahi ho sakti. Had list ko static bana kar sirf `add` karna hai: doosra number 0 se upar rahega, collector strings ko nahi le jaayega.
:::

7. `OutOfMemoryError` aur `StackOverflowError` alag jagah kyun bharte hain?

:::answer
**Jawab:** `OutOfMemoryError` aur `StackOverflowError` alag jagah bharte hain. Pehla tab aata hai jab heap allocation nahi de paati, aksar isliye ki bahut objects ab bhi reachable hain ya ek array bahut bada hai. Doosra tab aata hai jab ek thread naya stack frame nahi daal paati, aksar isliye ki recursion ki rukawat nahi.

Heap shared object area hai. Har thread ki apni stack hai. Ek bharna doosre ke bharne ka matlab nahi. Dono `Error` hain. Unhe pakad kar aage badhna ilaaj nahi.

`depth(4)` tab rukti hai jab `left` 0 ho, 4 return karti hai, pehli line `4`. Program phir do jagah ke naam likhta hai, `heap` aur `stack`, aur return karta hai. Heap fail hone tak allocate nahi karta, stack fail hone tak recurse nahi karta.

```java TwoErrorsAnswer.java run
public class TwoErrorsAnswer {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // Stop while the stack and the heap still have room
        System.out.println(depth(4));
        System.out.println("heap");
        System.out.println("stack");
    }
}
```

```output
4
heap
stack
```

**Edges:** `depth(0)` ek frame use karti hai aur 0 deti hai. Har call ek frame tab tak safe hai jab tak rukawat pahunch sake. Badi list ke andar `null` slot bhi heap leta hai. Had dono errors ko jaan kar paida karna hai. Yeh page dono jagah ka naam leta hai aur unse pehle return karta hai.
:::

## Assignment

`FrameNote.java` likho. Ek method `steps` ho jo `int left` le. `left` zero ho to `0` return kare. Warna `1 + steps(left - 1)` return kare. `main` mein `steps(3)` print karo. Uske baad ek local `ArrayList` banao, usme ek string `"note"` daalo, size print karo, `clear` karo, size phir print karo.

Example shape:

```text
3
1
0
```

Rules:

- Base case hatao mat. Program khatam hona chahiye.
- List ko static mat banana. Local rakho, aur `clear` se khali karo.
- Heap size poochhne wala runtime call mat likhna.
- `System.gc` mat likhna. Woh sirf hint hai, aur is assignment ka hisaab nahi.
- Public class ka naam file ke naam se match kare.
- Teen line ka output upar wale shape jaisa ho.

Bonus: ek comment mein likho ki `steps` ka frame stack pe hai aur list ka object heap pe hai. Comment chalta nahi. Woh aapke liye yaad hai.

## Q&A

:::qa
Stack aur heap mein farak kya hai?
---
Stack har thread ki apni hoti hai. Method call ek frame rakhti hai. Parameters aur local variables us frame mein rehte hain. Method return karti hai to frame hatt jaata hai. `int` ki value yahin padti hai. Reference variable ka address bhi yahin padta hai.

Heap shared hoti hai. `new` se bana object wahan rehta hai. Saari threads us object ko dekh sakti hain agar unke paas reference ho. Stack chhoti hoti hai aur call ke hisaab se badhti ghatti hai. Heap objects ke hisaab se bharti hai. Dono ko ek memory mat keh dena.
:::

:::qa
Garbage collector object ko kab hata sakta hai?
---
Jab object kisi root se pahunch ke bahar ho. Roots mein zinda method ke local variables aur static fields aate hain. Inse jo chain banti hai, woh objects reachable hain. Jinki chain toot chuki hai, woh unreachable hain. Collector unki memory baad mein reuse kar sakta hai.

Aap `free` nahi likhte. Aap reference chhodte ho. `clear`, `remove`, ya method ka khatam hona, yeh sab reference hata sakte hain. Hataate hi memory usi millisecond wapas aaye, yeh wada nahi hai. Collector apni policy pe aata hai.
:::

:::qa
System.gc likhne se memory kyun nahi khali maan leni chahiye?
---
`System.gc` JVM ko ek hint deta hai. JVM us hint ko chala bhi sakti hai aur chhod bhi sakti hai. Yeh button nahi hai jo leak ko theek kar de. Agar aapne object ko static list mein pakda hua hai, to collector use chhod nahi sakta, chahe aap hint kitni baar do.

Is chapter ka koi program yeh call nahi karta. Aadat yeh rakho: reference sahi rakho, collector ko apna time do. Production method ke aakhir mein hint lagana slow aur bekaar dono ho sakta hai. Leak ka ilaaj hint nahi, chhoot hai.
:::

:::qa
Young aur old generation ka simple matlab kya hai?
---
Naye objects young area mein aate hain. Zyada tar ki zindagi chhoti hoti hai, isliye wahan ki safai tez aur aksar hoti hai. Jo object kai safaaiyon ke baad bhi kisi root se juda hai, use old area ki taraf promote kar diya jaata hai.

Old area kam safa hota hai. Wahan woh data rehta hai jise aap lambi der pakadte ho. Static collection jo sirf badhti hai, wahi objects old ki taraf jaate hain aur heap ko bharte hain. Chhoti zindagi sasti hai. Lambi zindagi aapki zimmedari hai.
:::

:::qa
Java mein memory leak kaise ho sakta hai jab GC hai?
---
Collector sirf unreachable object hata sakta hai. Agar aap reference pakde rehte ho, to object reachable rehta hai. `static` list jo har request pe `add` karti hai aur kabhi `remove` nahi karti, leak ka seedha sample hai. Objects request ke khatam hone ke baad bhi list ki wajah se zinda rehte hain.

`LeakSketch` yeh leak nahi karta. List local hai. Do items ke baad `clear` size ko zero kar deta hai. Output `2` phir `0` hai. Program crash nahi karta. Asli khatra woh list hai jo program ki poori zindagi badhti rahe. Cache likho to nikalne ka rasta bhi likho.
:::

:::qa
OutOfMemoryError aur StackOverflowError alag kaise hain?
---
`OutOfMemoryError` tab aata hai jab allocation ke liye heap ki jagah nahi banti. Bahut saare reachable objects, ya ek bahut badi allocation, yeh aam wajah hai. Static list jo sirf badhti hai, lambi daud pe isi error ki taraf jaati hai. Hum us had tak program nahi chalate.

`StackOverflowError` ek thread ki stack bharne pe aata hai. Bina base case ke recursion frames gadte jaati hai. `StackDemo` safe hai kyunki zero pe rukti hai aur `4` print karti hai. Dono errors ko catch karke ignore mat karo. Heap error pe growing collection dhundho. Stack error pe woh method dhundho jo khud ko bina rukawat ke bula rahi hai.
:::

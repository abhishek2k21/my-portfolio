---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: Big O ka matlab, ek loop aur nested loop, aur extra space versus in-place.
tags: [big-o, time, space]
---

## Introduction

Abhishek, ab tak aap loop chala chuke ho. Aap array bhi bana chuke ho. DSA ka pehla sawal yeh nahi hai ki code chalta hai ya nahi. Sawal yeh hai ki input bada ho to code kitna kaam karega. Chhoti list pe jo program meetha lagta hai, woh lakh numbers pe atak sakta hai.

Is chapter mein teen sawal hain. Ek loop kitne steps leta hai, aur nested loop usse itna bada kyun ho jaata hai? Big O un steps ka naam kaise rakhta hai, aur chhote terms kyun gayab ho jaate hain? Extra array aur in-place reverse mein memory ka farak kya hai?

Hum yahan clock nahi dekhenge. Laptop tez ho ya slow, step ka shape same rehta hai. Isliye hum `n` ko input ka size maante hain aur count karte hain. `n` badla, to count kaise badla, wahi complexity hai.

Do programs hain. Pehla ek loop aur ek nested loop ka count print karta hai. Doosra ek copy banata hai, phir usi array ko ulta karta hai. Pehle numbers haath se gino. Phir output se milao. Naam baad mein lagana. Pehle kaam dikhna chahiye.

## 1. Counting the work

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: passenger list badi ho to har naam ko har train se milana bahut dheema ho hai.
en: Swiggy slows down when a growing passenger list is checked against every train. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Nested work
subtitle: Jaise Swiggy har passenger ke liye har train dekhe
nodes: Train | Passenger | Check
captions: outer | inner | step
pill: warn | n times n
step: 1. Ek train | Bahar wala loop ek baar | focus: 0
step: 2. Har passenger | Andar wala loop n baar | focus: 1
step: 3. Kul kaam | n guna n checks, jod nahi | focus: 2
:::

Complexity ek feeling nahi hai. Yeh ek count hai. Aap sochte ho "yeh loop chhota hai", lekin computer ko aapka feeling nahi dikhta. Use yeh dikhta hai ki body kitni baar chali.

### 1.1 One loop

:::steps
title: One loop
subtitle: Jaise One loop ko chhote example se trace karo
nodes: n | n = 4 | i | 0, 1, 2, 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. n | Ek loop tab seedha hota hai jab har element ek baar milta hai. | focus: 0
step: 2. n = 4 | items hain to body baar chalti hai. | focus: 1
step: 3. i | Array ka size double ho, to yeh kaam bhi lagbhag double hota hai. | focus: 2
step: 4. 0, 1, 2, 3 | Isliye hum ise linear kehte hain. | focus: 3
:::

Ek loop tab seedha hota hai jab har element ek baar milta hai. `n` items hain to body `n` baar chalti hai. Array ka size double ho, to yeh kaam bhi lagbhag double hota hai. Yeh seedha rishta hai. Isliye hum ise linear kehte hain.

Kyun count karte hain, seconds kyun nahi? Seconds machine pe depend karte hain. Aapka laptop aur doosra server same loop ko alag time denge. Step count machine ko side pe rakh deta hai. Interviewer bhi yahi poochta hai. Woh stopwatch nahi maangta. Woh poochta hai input bada hone pe kaam kis shape mein badhega.

`n = 4` pe neeche wala single counter char baar badhta hai. `i` ki values `0, 1, 2, 3` hain. Har value pe `single` ek se badhta hai. Ant mein `4`. Yeh chhota number hai, lekin rule bada hai. `n` ko `1000` karo to wahi loop `1000` baar chalega. Body mein ek increment hai, isliye steps bhi `1000` ke aas-paas hain.

```text
for (int i = 0; i < n; i++) single++;
```

Condition `i < n` hai, `i <= n` nahi. `i` zero se chalta hai. Char steps ka matlab char indexes hain: zero se teen tak. Yeh wahi off-by-one hai jo array chapter mein aayega. Yahan bhi yaad rakho. Ek extra chakkar count ko bigaad deta hai, aur kabhi array ke bahar bhi nikal jaata hai.

Hum body ko ek step maan rahe hain. Agar body mein teen simple lines hon, to exact number `3n` ho sakta hai. Shape phir bhi line ki tarah rehti hai. Agle section mein constant ko naam se hata denge. Abhi itna kaafi hai: ek loop input ke saath seedha badhta hai.

### 1.2 Nested loops

Nested loop ka matlab hai loop ke andar loop. Bahar wala ek baar aage badhta hai. Andar wala us ek baar mein poora ghoom ke wapas zero pe aa jaata hai. Andar wala yaad nahi rakhta ki woh pehle ho chuka hai. Woh har outer step pe naya janam leta hai.

`n = 4` ho to bahar `4` baar chalta hai. Har bahar ke chakkar mein andar bhi `4` baar chalta hai. Kul `4 * 4 = 16`. Program wahi number print karta hai. Yeh multiply hai, jod nahi. Log kabhi `4 + 4` soch ke `8` bol dete hain. Woh galat hai, kyunki andar wala loop reset hota hai.

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

`i` aur `j` alag variables hain. Dono ka apna counter hai. `j` har `i` pe `0` se shuru hota hai aur `n` tak jaata hai. Isliye table ban jaati hai. Char rows, har row mein char cells. Cells ki ginti `16` hai. Agar `n` `1000` ho, to cells `10` lakh hain. Bahar wala loop akela sirf `1000` hota. Farq yahin se dikhta hai.

Kyun yeh mehnga padta hai? Kyunki har pair milta hai. Pehla element doosre har element ke saath, phir teesra, aise hi. Kai sorts aur kai simple checks isi shape mein girte hain. Chhoti list pe `16` mazaak lagta hai. Job ke data pe wahi shape minute kha jaati hai. Isliye DSA shuru mein hi yeh count sikhati hai.

Neeche dono counts ek hi `n` pe hain. Pehli line single loop hai. Doosri line nested loop hai. Dono ko alag variables mein rakha hai, taaki ek doosre ko overwrite na kare.

```java OpCount.java run
public class OpCount {
    public static void main(String[] args) {
        // n steps once, then n*n steps
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
    }
}
```

**Expected output**

```output
4
16
```

`n` ki value `4` hai. Single loop `4` baar increment karta hai, isliye pehli line `4` hai. Nested loop `4` guna `4` hai, isliye doosri line `16` hai. Aap `n` ko `5` karke khud chalaoge to lines `5` aur `25` honi chahiye. Woh multiply hai. Use jod mat banana.

## 2. Big O names

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek ticket dekhna list ke saath nahi badalta, aur poori passenger list padhna size ke saath badhta hai.
en: Netflix treats one ticket lookup as flat work and a full passenger-list scan as work that grows with the list. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Growth families
subtitle: Jaise Netflix ek ticket, poori list, ya har jodi alag speed se dekhe
nodes: Ticket | Coach | Pair
captions: O(1) | O(n) | O(n^2)
pill: ok | family name
step: 1. Ek ticket | Kaam passenger list ke saath nahi badhta | focus: 0
step: 2. Poori coach | Ek baar padhna seedha O(n) hai | focus: 1
step: 3. Har jodi | Nested check square O(n^2) hai | focus: 2
:::

Count exact ho sakta hai. Naam us family ka hota hai. Big O woh family hai. Hum yeh poochte hain: `n` bahut bada ho, to kaun sa term jeetega?

### 2.1 O(1) O(n) O(n^2)

:::steps
title: O(1) O(n) O(n^2)
subtitle: Jaise O(1) O(n) O(n^2) ko chhote example se trace karo
nodes: O(1) | n | a[0] | O(n)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. O(1) | ka matlab yeh nahi ki sirf ek line hai. | focus: 0
step: 2. n | Matlab yeh hai ki kaam ke saath nahi badhta. | focus: 1
step: 3. a[0] | Array ka pehla slot padhna hai. | focus: 2
step: 4. O(n) | Array mein chaar numbers hon ya chaar lakh, woh ek slot hi hai. | focus: 3
:::

`O(1)` ka matlab yeh nahi ki sirf ek line hai. Matlab yeh hai ki kaam `n` ke saath nahi badhta. Array ka pehla slot padhna `a[0]` hai. Array mein chaar numbers hon ya chaar lakh, woh ek slot hi hai. Teen variables banana bhi `O(1)` hai. Unki ginti fixed hai. Input lambi ho to bhi teen hi rehte hain.

`O(n)` ek aisi line hai jo input ke saath badhti hai. Upar wala single loop yahi hai. `n` double, steps double. Array ko ek baar padhna, ek baar copy karna, ek baar sum nikalna, yeh sab isi family mein aate hain jab har element ek constant kaam kare.

`O(n^2)` nested wala shape hai, jab dono loops `n` tak jaate hain. `n` double ho to kaam chaar guna ke kareeb ho jaata hai. `4` se `8` karo to `16` se `64` ho jaata hai. Yeh square hai. Isliye naam mein `n^2` hai. Upar ka program `n = 4` pe `16` dikha ke isi naam ka chhota proof deta hai.

Aur bhi naam hain, jaise `O(log n)`, jo binary search mein aayega. Abhi teen naam kaafi hain. Inhe mix mat karo. Ek slot padhna square nahi hai. Do poori loops linear nahi hain. Naam us loop ke shape se aata hai, file ke naam se nahi.

### 2.2 Drop constants and smaller terms

Exact count kabhi `3n + 2` hota hai. Big O use `O(n)` likh deta hai. `3` constant hai. Woh `n` ke saath nahi badhta. `n` jab hazar hai, `3n` bhi hazar ki line pe hai. Doosra linear program `n` ho sakta hai. Dono ki family ek hai. Interview mein hum family bolte hain, exact `3` nahi, jab tak koi exact count na maange.

Chhota term bhi hat jaata hai. Socho kaam `n^2 + 5n + 20` hai. `n = 4` pe square `16` hai aur `5n` bhi `20` hai. Chhote `n` pe dono dikhte hain. `n = 1000` pe square `10` lakh hai aur `5n` sirf `5000` hai. Square baaki ko kha jaata hai. Isliye hum sabse tez badhne wala term rakhte hain. Baaki ko drop kar dete hain.

Yeh beimaani nahi hai. Yeh zoom out hai. Hum yeh nahi keh rahe ki `16` aur `20` same number hain. Hum keh rahe hain ki bade input pe shape square ki hai. Chhote sample se shape seekho. Bade `n` se naam choose karo. Dono kaam alag hain.

> Yaad rakho: Big O exact step count nahi hai. Yeh growth ka naam hai. Ek loop `O(n)` hai. Poora nested loop `O(n^2)` hai. Fixed variables `O(1)` hain.

Constant drop karne ka matlab yeh nahi ki constant jaan na lo. Production mein `3n` aur `n` ka farak bill mein dikhta hai. DSA ke naam mein hum use chhupa dete hain taaki do ideas ki family compare ho sake. Jab do algorithms dono `O(n)` hon, tab constant wapas zaroori ho jaata hai. Pehle family alag karo. Phir constant ki baat karo.

## 3. Space

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: waiting list ki extra copy rakhta hai, ya usi list ke do kone badal hai bina doosri list ke.
en: IRCTC keeps an extra copy of a waiting list, or swap the two ends of that same list without a second copy. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Copy or swap
subtitle: Jaise IRCTC list ki copy rakhe ya usi list ke kone badle
nodes: List | Copy | Swap
captions: seats | extra | in place
pill: ok | extra space
step: 1. Nayi copy | Har seat ka ek aur slot, O(n) | focus: 0
step: 2. Do kone | Left, right, aur ek temp | focus: 1
step: 3. Wahi list | Ulta order, doosri tray nahi | focus: 2
:::

Time steps ka count hai. Space extra memory ka count hai. Input ka array caller de chuka hai. Usse hum aksar extra nahi kehte. Extra woh hai jo aapka code input ke upar maangta hai.

### 3.1 An extra array

:::steps
title: An extra array
subtitle: Jaise An extra array ko chhote example se trace karo
nodes: new int[a.length] | O(n) | n | copy.length
captions: shuru | check | result | edge
pill: ok | trace
step: 1. new int[a.length] | ek naya array banata hai. | focus: 0
step: 2. O(n) | Usme utne slots hain jitne original mein hain. | focus: 1
step: 3. n | Teen numbers ke liye teen naye slots. | focus: 2
step: 4. copy.length | Lakh numbers ke liye lakh naye slots. | focus: 3
:::

`new int[a.length]` ek naya array banata hai. Usme utne slots hain jitne original mein hain. Teen numbers ke liye teen naye slots. Lakh numbers ke liye lakh naye slots. Yeh `O(n)` extra space hai. Copy ka loop bhi `O(n)` time hai. Time aur space dono input ke saath badhte hain.

Kyun copy banate hain? Kabhi purana array safe rakhna hota hai. Doosra method purane order ko padhega. Aap naya order alag tray pe rakhte ho. Tray ka kiraya `n` slots hai. Agar aapko purana order nahi chahiye, to tray barbaadi hai. Wahi kaam purane array mein ho sakta hai.

`copy.length` print karna yeh dikhata hai ki nayi tray bani hai. Value `3` hai kyunki `a` mein teen numbers the. Length field hai, method nahi. `copy.length()` mat likhna. Woh compile nahi hoga. Yeh Java core wala rule yahan bhi wahi hai.

Copy ke slots shuru mein `0` hote hain. Loop unme `a[i]` daalta hai. Bina loop ke copy khali zeros dikhayegi, original numbers nahi. `new` size deta hai. Values aap bharte ho. Yeh farak space ke saath time bhi jodta hai. Size mil gayi, kaam khatam nahi hua.

### 3.2 Reverse in place

:::steps
title: Reverse in place
subtitle: Jaise Reverse in place ko chhote example se trace karo
nodes: left | right | t | O(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. left | In-place ka matlab hai nayi tray nahi. | focus: 0
step: 2. right | Ek temporary hai, kyunki swap mein ek value ko ek pal ke liye rakhna padta hai. | focus: 1
step: 3. t | Array lakh ki ho to bhi yeh teen hi rehte hain. | focus: 2
step: 4. O(1) | Pehle swap mein aur jagah badalte hain. | focus: 3
:::

In-place ka matlab hai nayi tray nahi. Wahi array, ulta order. Do index hain, `left` aur `right`. Ek temporary `t` hai, kyunki swap mein ek value ko ek pal ke liye rakhna padta hai. Teen variables. Array lakh ki ho to bhi yeh teen hi rehte hain. Extra space `O(1)` hai.

`a` shuru mein `{1, 2, 3}` hai. `left` index `0` pe hai. `right` index `2` pe hai. Pehle swap mein `1` aur `3` jagah badalte hain. Array `{3, 2, 1}` ban jaata hai. Phir `left` badhta hai aur `right` ghatta hai. Dono index `1` pe milte hain. `left < right` ab jhoot hai. Loop rukta hai. Beech wala `2` apni jagah rehta hai, kyunki uska koi doosra partner nahi hai.

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

`t` kyun chahiye? Agar seedha `a[left] = a[right]` likh do, to left ki purani value mit jaati hai. Right ko wapas dene ke liye woh value kahin nahi rehti. Teen numbers ka swap ek chhoti kahani hai. Bina `t` ke aap ek number kho dete ho. Space `O(1)` hai, lekin woh ek slot zaroori hai. Zero extra variables se do values exchange nahi hoti, jab tak koi aur trick na ho. Yahan trick nahi hai. Seedha `t` hai.

Agar `left < right` ki jagah aap loop chalte raho, to aap wahi pair dubara swap kar doge. Reverse undo ho jayega. Rukna isliye zaroori hai. Odd length pe beech wala element akela reh jaata hai. Even length pe beech mein do element swap hote hain, koi akela nahi bachta. Dono cases mein condition same rehti hai.

Neeche pehli line copy ki length hai. Doosri aur teesri line reverse ke baad ke ends hain. Beech wala `2` print nahi hota. Usse gayab mat samajhna.

```java SpaceDemo.java run
public class SpaceDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(copy.length);
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
3
3
1
```

Pehla `3` `copy.length` hai. Copy mein `{1, 2, 3}` pada hai, lekin program use print nahi karta. Woh sirf itna dikhata hai ki extra array bani. Phir `a` ulta hota hai. `a[0]` ab `3` hai. `a[2]` ab `1` hai. Poora array `{3, 2, 1}` hai. Output ki doosri aur teesri line wahi ends hain.

## Complexity

Is section ka kaam naya algorithm nahi hai. Yeh us bill ko ek jagah likhta hai jo upar ke loops ne dikhaya. `n` input ki lambai hai. Extra space ka matlab woh memory hai jo input ke array ke upar aap banate ho. Input khud ko dobara mat gino.

Ek loop har element ko ek baar chhuta hai. Chaar elements pe chaar kadam. Hazaar pe hazaar. Time `O(n)` hai, extra space `O(1)` agar sirf ek counter ho. Nested loop har element ko har element se milata hai. Chaar pe solah ke kareeb. Time `O(n^2)` hai. `2n` ya `n + 10` ko `O(n)` hi likho. Constant aur chhota term gir jaata hai. Yeh galat nahi hai. Yeh bade `n` ka shape hai.

Naya array jitna input lamba hai, space `O(n)` hai. Reverse jo do indexes ko swap kare, extra space `O(1)` hai aur time phir `O(n)` hai. Khali input pe dono loops zero baar chalte hain. Ek element pe nested loop ka andar wala hissa chhota hai, lekin shape `n^2` tab dikhta hai jab `n` bada ho. Clock ko chhote sample pe mat napo.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| One loop | `O(n)` | `O(1)` | Har element ek baar. Counter ke ilawa kuch nahi banta. |
| Nested loops | `O(n^2)` | `O(1)` | Har jodi ek baar. Chaar pe lagbhag solah, hazaar pe das lakh. |
| Drop constants | `O(n)` | `O(1)` | `2n` aur `n + 10` dono `O(n)` hain. Constant shape nahi badalta. |
| Extra array | `O(n)` | `O(n)` | Nayi tray input jitni lambi hai. Time copy ka bhi `O(n)` hai. |
| Reverse in place | `O(n)` | `O(1)` | Do pointers swap karte hain. Doosri poori copy nahi banti. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Two Sum](https://leetcode.com/problems/two-sum/). Nested loop `O(n^2)` hai. Map se average `O(n)` ho jaata hai. Khali array aur ek element pe pair nahi hota.

:::answer
**Jawab:** indexes `0` aur `1`, values `2` aur `7`.

Har index pe complement `target - a[i]` dekho. Pehle se dekhe hue value ka index map mein rakho. `2` aata hai, complement `7` abhi map mein nahi, `2` ko index `0` pe daal do. `7` aata hai, complement `2` milta hai, pair `0` aur `1` hai. Aage `11` aur `15` dekhne ki zaroorat nahi. Har jodi ka do loop `n * n` checks karta. Map ek walk mein pichhla number dhundh leta hai.

```java Dsa01I1.java run
public class Dsa01I1 {
    public static void main(String[] args) {
        // remember the index of each value already seen
        int[] a = {2, 7, 11, 15};
        int target = 9;
        int first = -1;
        int second = -1;
        java.util.Map<Integer, Integer> seen = new java.util.HashMap<>();
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                first = seen.get(need);
                second = i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
0
1
```

**Time and space:** Average `O(n)` time aur `O(n)` space hai, map har value ka index rakhti hai.

**Edges:** Khali array aur ek element pe pair nahi milta, dono indexes `-1` reh sakte hain. Duplicate values ho to pehla index map mein rehta hai jab tak doosra use complement ki tarah na maange.
:::

2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/). Sort karke padosi `O(n log n)` hai. Set average `O(n)` time aur `O(n)` space hai.

:::answer
**Jawab:** `true`. `1` do baar aaya.

Set mein number daalte jao. `add` false lautaaye to wahi number pehle aa chuka hai. Walk: `1` naya hai, `2` naya hai, `3` naya hai, doosra `1` reject hota hai. Sort karke padosi compare bhi sahi hai, uska bill `n log n` hai. Set average ek walk hai, extra memory numbers ki hai.

```java Dsa01I2.java run
public class Dsa01I2 {
    public static void main(String[] args) {
        // a failed add means this value was stored earlier
        int[] a = {1, 2, 3, 1};
        java.util.Set<Integer> seen = new java.util.HashSet<>();
        boolean dup = false;
        for (int x : a) {
            if (!seen.add(x)) dup = true;
        }
        System.out.println(dup);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Average `O(n)` time aur `O(n)` space hai.

**Edges:** Khali array aur ek element pe duplicate nahi hota, jawab `false`. Poori unique line bhi `false`. Sorted hona zaroori nahi, set order nahi maangta.
:::

3. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). Har din ko har pichhle din se milana `O(n^2)` hai. Ek min rakhna `O(n)` hai.

:::answer
**Jawab:** best profit `5` hai. Buy `1`, sell `6`.

Prices `7, 1, 5, 3, 6, 4`. `low` pehle `7` hai. `1` usse chhota hai, `low` `1` ban jaata hai. `5 - 1 = 4`, best `4`. `3` bechne se `2` milta, best nahi badalta. `6 - 1 = 5`, best `5`. `4 - 1 = 3`, chhota. Har din ko har pichhle din se milana square hai. Ek running minimum linear hai, kyunki bechne ka din hamesha kharidne ke baad hai.

```java Dsa01I3.java run
public class Dsa01I3 {
    public static void main(String[] args) {
        // keep the lowest price so far and the best gap
        int[] price = {7, 1, 5, 3, 6, 4};
        int low = price[0];
        int best = 0;
        for (int i = 1; i < price.length; i++) {
            if (price[i] < low) low = price[i];
            else if (price[i] - low > best) best = price[i] - low;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** Ek walk `O(n)` time aur `O(1)` space hai.

**Edges:** Ek price pe profit `0` rakho. Girti hui line pe bhi `0`, kyunki sell buy se pehle nahi ho sakta. Duplicate prices gap `0` dete hain.
:::

4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Har shuru aur ant `O(n^2)` hai. Kadane ek walk `O(n)` hai. Sab negative pe sabse kam bura element.

:::answer
**Jawab:** mixed row pe `6`, sab negative pe `-1`.

Mixed row pe running piece aur best dono `-2` se shuru. `1` akela `-2 + 1` se bada hai, piece `1`. `-3` piece ko `-2` karta hai, best `1` pe tikta hai. `4` naya piece shuru karta hai. `-1`, `2`, `1` usi piece mein judte hain: `3`, phir `5`, phir `6`. `-5` piece ko `1` karta hai, best `6` nahi girta. Aakhri `4` piece ko `5` karta hai, `6` se chhota.

Sab negative `{-3, -1, -2}` pe khaali piece allowed nahi. `-1` akela `-3` se kam bura hai, wahi best rehta hai. Zero yahan jawab nahi.

```java Dsa01I4.java run
public class Dsa01I4 {
    static int maxSum(int[] a) {
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            int joined = cur + a[i];
            cur = a[i] > joined ? a[i] : joined;
            if (cur > best) best = cur;
        }
        return best;
    }
    public static void main(String[] args) {
        // one walk for a mixed row, one walk for an all-negative row
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

**Time and space:** Ek walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali array pe pehla slot mat padho. Ek element khud best hai. Sab negative ho to sabse kam bura element, zero nahi.
:::

5. [Valid Anagram](https://leetcode.com/problems/valid-anagram/). Sort `O(n log n)` hai. 26 counts `O(n)` time aur `O(1)` space hain jab alphabet fixed ho.

:::answer
**Jawab:** `true`. `eat` aur `tea` same letters hain.

`26` slots. `eat` pe `e`, `a`, `t` ek-ek badhte hain. `tea` unhi slots ko ek-ek ghatata hai. Ant mein har slot `0`. Length pehle barabar hai, dono `3`. Sort karke strings compare karna bhi sahi hai, bill `n log n` hai. Fixed alphabet pe count seedha `n` hai.

```java Dsa01I5.java run
public class Dsa01I5 {
    public static void main(String[] args) {
        // plus one word, minus the other, on a fixed alphabet
        String a = "eat";
        String b = "tea";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) count[a.charAt(i) - 'a']++;
        for (int i = 0; i < b.length(); i++) count[b.charAt(i) - 'a']--;
        boolean ok = a.length() == b.length();
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Count `O(n)` time aur `O(1)` space hai jab alphabet `26` pe atka ho.

**Edges:** Length alag ho to turant `false`. Khali dono strings `true`. Ek letter ka farq ant mein koi slot non-zero chhodta hai. Capital letter is `26` slot array se bahar ja sakta hai.
:::

6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/). Har index ka loop `O(n^2)` hai. Prefix aur suffix `O(n)` time hain. Division wala zero alag se tootata hai.

:::answer
**Jawab:** `24, 12, 8, 6`.

Array `1, 2, 3, 4`. Left se product bharo: index `0` pe `1` (uske left mein kuch nahi), index `1` pe `1`, index `2` pe `1*2 = 2`, index `3` pe `2*3 = 6`. Phir right se guna karo: index `3` pe `6 * 1 = 6`, index `2` pe `2 * 4 = 8`, index `1` pe `1 * 12 = 12`, index `0` pe `1 * 24 = 24`. Division se zero toot jaata hai, yahan division hai hi nahi. Har index ka alag loop square hota.

```java Dsa01I6.java run
public class Dsa01I6 {
    public static void main(String[] args) {
        // left product, then right product, no division
        int[] a = {1, 2, 3, 4};
        int[] out = new int[a.length];
        int left = 1;
        for (int i = 0; i < a.length; i++) {
            out[i] = left;
            left *= a[i];
        }
        int right = 1;
        for (int i = a.length - 1; i >= 0; i--) {
            out[i] *= right;
            right *= a[i];
        }
        System.out.println(out[0]);
        System.out.println(out[1]);
        System.out.println(out[2]);
        System.out.println(out[3]);
    }
}
```

**Expected output**

```output
24
12
8
6
```

**Time and space:** Do walks `O(n)` time hain aur output row `O(n)` space hai.

**Edges:** Ek element pe jawab `1` hai, kyunki left aur right dono khaali product `1` hain. Zero ho to us index ka product baaki numbers ka product hai, doosre indexes `0` ho jaate hain. Khali input pe output bhi khali hai.
:::

7. [Move Zeroes](https://leetcode.com/problems/move-zeroes/). Nayi array `O(n)` space hai. Do pointers in place `O(n)` time aur `O(1)` space hain.

:::answer
**Jawab:** `1, 3, 12, 0, 0`.

Write pointer `0` se chalta hai. `0` skip. `1` index `0` pe likho. Doosra `0` skip. `3` agle slot pe. `12` uske baad. Ab teen non-zero likh chuke. Bachi hui do jagah `0` se bharo. Non-zero ka aapas ka order `1` phir `3` phir `12` wahi hai. Nayi array bhi yahi result de sakti hai, uski extra row `n` hoti hai. Yahan wahi array kaafi hai.

```java Dsa01I7.java run
public class Dsa01I7 {
    public static void main(String[] args) {
        // pack non-zeros forward, then fill the tail with zeros
        int[] a = {0, 1, 0, 3, 12};
        int w = 0;
        for (int x : a) {
            if (x != 0) a[w++] = x;
        }
        while (w < a.length) a[w++] = 0;
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
12
0
0
```

**Time and space:** In-place pack `O(n)` time aur `O(1)` extra space hai.

**Edges:** Khali array pe kuch nahi likhna. Ek zero wahi rehta hai. Sab non-zero pe tail fill nahi chalti. Order sirf non-zero values ka stable hai, zeros ka nahi.
:::
## Summary

- **1. Counting the work.** Aap sochte ho "yeh loop chhota hai", lekin computer ko aapka feeling nahi dikhta.
- **2. Big O names.** Hum yeh poochte hain: `n` bahut bada ho, to kaun sa term jeetega?
- **3. Space.** Extra woh hai jo aapka code input ke upar maangta hai.
- Big O exact step count nahi hai. Yeh growth ka naam hai. Ek loop `O(n)` hai. Poora nested loop `O(n^2)` hai. Fixed variables `O(1)` hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `n = 4` pe single loop `4` kyun deta hai, aur nested loop `8` kyun nahi deta?

:::answer
**Jawab:** single loop `4` deta hai, nested loop `16` deta hai. `8` galat hai.

`n = 4` rakho. Single counter sirf `i` pe chalta hai: `0`, phir `1`, phir `2`, phir `3`. Har value pe ek increment. Ant `4`.

Nested count alag hai. `i = 0` pe `j` bhi `0, 1, 2, 3` chalta hai, chaar increments. `i = 1` pe `j` wapas `0` se shuru hota hai, chaar aur. `i = 2` pe chaar aur. `i = 3` pe chaar aur. `4 * 4 = 16`. `n + n` sirf `8` hai, woh do outer trips ka jod hai, char trips ka product nahi.

```java Dsa01Q1.java run
public class Dsa01Q1 {
    public static void main(String[] args) {
        // one pass over n, then n fresh inner passes
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
        System.out.println(n + n);
    }
}
```

**Expected output**

```output
4
16
8
```

**Time and space:** Nested count `O(n^2)` time aur `O(1)` space hai, kyunki sirf do counters extra hain.

**Edges:** `n = 0` pe dono counts `0` rehte hain. `n = 1` pe single `1` aur nested `1` hai, square tabhi dikhta hai jab `n` bada ho. Yahan duplicates ka sawal nahi, bounds ka hai.
:::

2. `n` ko `10` karo to nested count kitna hoga? Sirf number nahi, multiply ka reason bhi likho.

:::answer
**Jawab:** nested count `100` hai.

`n = 10`. Bahar wala `i` das baar aage badhta hai: `0` se `9`. Har ek `i` pe andar wala `j` phir se `0` se `9` tak chalta hai, das increments. Das outer steps guna das inner steps: `10 * 10 = 100`. `10 + 10` yahan `20` hota, woh is loop ka hisaab nahi. Inner counter har outer step pe zero se janam leta hai, isliye multiply likho.

```java Dsa01Q2.java run
public class Dsa01Q2 {
    public static void main(String[] args) {
        // 10 outer steps, each one restarts j at 0
        int n = 10;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(nested);
    }
}
```

**Expected output**

```output
100
```

**Time and space:** Yeh count `O(n^2)` time aur `O(1)` space hai, sirf ek integer badhta hai.

**Edges:** `n = 0` pe loop body zero baar chalti hai, count `0`. `n = 1` pe count `1`. Unsorted data is sawal mein hai hi nahi, input ek size hai.
:::

3. `O(1)` ka matlab "ek hi line" kyun nahi hai? Ek example do jo `n` ke saath nahi badalti.

:::answer
**Jawab:** `O(1)` ka matlab fixed kaam hai, source ki ek line nahi. Example: pehla slot padhna, `n` badalne pe bhi ek hi read.

Do arrays lo, dono ka pehla number `8`. Pehli length `3` hai, doosri length `8` hai. Dono pe `row[0]` ek slot hai. Lambi row mein saat aur numbers pade hain, unhe yeh read chhuta hi nahi. Teen local variables banana bhi isi family mein hai jab unki ginti input ke saath na badhe. Ek hi source line `O(n)` ho sakti hai agar us line ke peeche ek loop `n` tak jaaye. Naam line count se nahi, `n` ke saath growth se aata hai.

```java Dsa01Q3.java run
public class Dsa01Q3 {
    public static void main(String[] args) {
        // index 0 is one slot on both lengths
        int[] shortRow = {8, 1, 1};
        int[] longRow = {8, 1, 1, 4, 4, 4, 4, 4};
        System.out.println(shortRow.length);
        System.out.println(shortRow[0]);
        System.out.println(longRow.length);
        System.out.println(longRow[0]);
    }
}
```

**Expected output**

```output
3
8
8
8
```

**Time and space:** Ek index padhna `O(1)` time aur `O(1)` extra space hai.

**Edges:** Khali array pe index `0` crash karta hai, pehle length dekho. Ek element pe wahi ek slot poora input hai, phir bhi read ki ginti `1` rehti hai.
:::

4. `n^2 + 5n` mein bade `n` pe kaun sa term jeetta hai, aur chhote `n` pe dono kyun dikhte hain?

:::answer
**Jawab:** bade `n` pe `n^2` jeetta hai. Chhote `n = 4` pe `5n` bhi saaf dikhta hai, aur yahan woh square se bada bhi hai.

`n = 4`: square `16`, `5 * 4 = 20`. Dono numbers ek dusre ke kareeb hain, linear term chhupti nahi. `n = 1000`: square `1000000`, `5 * 1000 = 5000`. `5000` ab million ke saamne chhota hai. Isliye family ka naam square ka hai, chahe chhote sample pe `20` bada dikhe. `16` aur `20` ko barabar mat bolo. Woh ek run ke numbers hain. Naam bade `n` ke shape ka hai.

```java Dsa01Q4.java run
public class Dsa01Q4 {
    public static void main(String[] args) {
        // square versus 5n at a small n and a large n
        int small = 4;
        int large = 1000;
        System.out.println(small * small);
        System.out.println(5 * small);
        System.out.println(large * large);
        System.out.println(5 * large);
    }
}
```

**Expected output**

```output
16
20
1000000
5000
```

**Time and space:** Dono terms likhna `O(1)` time aur `O(1)` space hai; square wale loop ka bill alag se `O(n^2)` time hota.

**Edges:** `n = 0` pe square `0` aur `5n` bhi `0`. `n = 1` pe square `1` aur `5n` `5`, chhota term jeet-sa dikhta hai. Bada `n` hi naam decide karta hai.
:::

5. Extra array ki space `O(n)` kyun hai jab original array pehle se maujood hai?

:::answer
**Jawab:** extra space `O(n)` hai kyunki `copy` nayi row hai, original input ka bill nahi.

`a` mein `{1, 2, 3}` pehle se pada hai. `new int[a.length]` teen aur slots maangta hai. Loop unme `1`, `2`, `3` bharta hai. Print dono lengths `3` dikhati hai: input ki lambai, aur uske upar bani doosri lambai. Input double ho to copy bhi double slots leti hai. Purani row ko dobara extra mat gino. Extra wahi hai jo is method ne input ke upar allocate kiya.

```java Dsa01Q5.java run
public class Dsa01Q5 {
    public static void main(String[] args) {
        // the copy is a second row, same length as the input
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(a.length);
        System.out.println(copy.length);
    }
}
```

**Expected output**

```output
3
3
```

**Time and space:** Copy banana `O(n)` time aur `O(n)` extra space hai.

**Edges:** Khali input pe copy ki length `0` hoti hai, loop nahi chalta. Ek element pe copy ki length `1`. Duplicates copy mein waise hi rehte hain, space unse nahi badalti.
:::

6. Reverse mein `t` hata do to kaun si value kho jaati hai? `left` aur `right` rukte kyun hain jab woh milte hain?

:::answer
**Jawab:** `t` hataoge to `1` kho jaata hai. `left` aur `right` index `1` pe milte hain, isliye rukte hain.

Bina temp ke `{1, 2, 3}` pe `dropped[0] = dropped[2]` likhte hi left `3` ban jaata hai aur purana `1` gayab. Agli line `dropped[2] = dropped[0]` phir `3` hi likhti hai. Dono ends `3` hain. Beech ka `2` bachta hai, `1` nahi.

Temp ke saath pehla swap `1` ko `t` mein rokta hai, left pe `3` aata hai, right pe `1` wapas jaata hai. Array `{3, 2, 1}`. `left` `1` ho jaata hai, `right` `1` ho jaata hai. `left < right` ab jhoot hai. Doosri baar swap karoge to wahi pair palat ke purana order laut aayega. Milte hi rukna zaroori hai.

```java Dsa01Q6.java run
public class Dsa01Q6 {
    public static void main(String[] args) {
        // without a temp the old left value is gone
        int[] dropped = {1, 2, 3};
        dropped[0] = dropped[2];
        dropped[2] = dropped[0];
        System.out.println(dropped[0]);
        System.out.println(dropped[2]);
        int[] a = {1, 2, 3};
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
        System.out.println(left);
    }
}
```

**Expected output**

```output
3
3
3
2
1
1
```

**Time and space:** In-place reverse `O(n)` time aur `O(1)` extra space hai, temp ek hi slot hai.

**Edges:** Khali array pe loop shuru hi nahi hota. Ek element pe `left` aur `right` dono `0` hain, swap nahi hota. Do elements pe ek swap hota hai aur koi beech nahi bachta.
:::

## Assignment

`StepCount.java` likho. Ek `int n = 5` rakho. Ek counter single loop se badhao, `0` se `n` tak, jaise is chapter mein hai. Doosra counter do nested loops se badhao, dono `n` tak. Dono counts alag lines pe print karo. Pehli line `5` honi chahiye. Doosri line `25` honi chahiye.

Uske baad ek array `{1, 2, 3, 4}` banao. Use in-place reverse karo, bina doosre array ke. Swap ke liye ek `t` rakho. `left` aur `right` ko tab tak chalao jab tak `left < right` hai. Reverse ke baad pehla slot aur aakhri slot print karo. Woh lines `4` aur `1` honi chahiye.

File ka naam aur public class ka naam same rakho. `main` ka shape wahi rakho jo Java core mein tha. Naya array reverse ke liye mat banana. Comment mein ek line likho: kaun sa count `O(n)` hai aur kaun sa `O(n^2)`. Program compile ho aur chaar lines de.

```text
5
25
4
1
```

## Q&A

:::qa
Big O aur exact step count mein farak kya hai?
---
Exact count yeh batata hai ki is `n` pe body kitni baar chali. `OpCount` mein woh numbers `4` aur `16` hain. Big O us count ki family ka naam hai jab `n` bada ho. Single loop `O(n)` hai. Nested wala `O(n^2)` hai.

Hum exact count chhote sample pe dekhte hain, taaki aankh ko yakeen ho. Naam bade input ke liye rakhte hain. Dono ko ek number mat bana dena. `16` ek run ka result hai. `O(n^2)` us loop ke shape ka naam hai.
:::

:::qa
Nested loop hamesha O(n^2) kyun nahi hota?
---
Tab hota hai jab dono loops input ke size tak jaate hain. Agar andar wala loop hamesha teen baar chale, chahe `n` kuch bhi ho, to woh constant hai. Bahar wala `n` hai. Mila ke kaam ab bhi `O(n)` hai. Andar ki teen lines constant hain.

Is chapter ka program dono loops ko `n` tak le jaata hai. Isliye yahan `n * n` banta hai. Agli baar nested dikhe to pehle poocho: andar wala `n` pe depend karta hai ya nahi? Naam us jawab se aayega, indent se nahi.
:::

:::qa
O(1) space aur O(n) space ko reverse ke example se kaise alag karoge?
---
Copy wala hissa `new int[a.length]` karta hai. Slots ki ginti input jitni hai. Input double ho to extra slots bhi double hote hain. Yeh `O(n)` extra space hai. `copy.length` ki line `3` isi tray ko dikhati hai.

Reverse `left`, `right`, aur `t` rakhta hai. Yeh teen naam `n` ke saath nahi badhte. Array wahi rehta hai, sirf andar ki values jagah badalti hain. Yeh `O(1)` extra space hai. Input ka array extra bill mein mat jodna. Woh caller pehle se de chuka hai.
:::

:::qa
Constant drop karna kab galat faisla ban jaata hai?
---
Jab do algorithms ek hi family mein hon. Dono `O(n)` hon to `n` aur `10n` ka farak asli machine pe dikhega. Tab constant wapas lao. Big O ne use isliye chhupaya tha kyunki hum family compare kar rahe the.

Jab ek algorithm `O(n)` ho aur doosra `O(n^2)`, tab constant se faisla mat badlo. `5n` bade `n` pe `n^2` se chhota rehta hai. Pehle sabse bada term dekho. Phir usi family ke andar constant ki baat karo.
:::

:::qa
Time complexity kam karne ke liye space badhana kab theek hai?
---
Jab aap wohi kaam baar baar kar rahe ho aur result rakh sakte ho. Prefix sum agle chapter mein yahi karega. Ek extra array banao, phir har range ek subtraction se nikal aayegi. Extra `O(n)` space, baad ke sawal tez.

Yeh tab bhi theek hai jab purana data kharab nahi karna. Copy ka kiraya us suraksha ka daam hai. Agar ek hi baar ulta karna hai aur purana order nahi chahiye, to copy mat maango. In-place sasta hai. Tool sawal ke hisaab se chuno.
:::

:::qa
Interview mein n = 4 wala trace kyun maanga jaata hai jab Big O bade n ki baat karta hai?
---
Kyunki bade `n` pe aap table nahi likh sakte. Chhota `n` yeh dikhata hai ki aap loop ko sach mein chala sakte ho. `4` aur `16` aankhon se verify ho jaate hain. Jo banda nested ko jod samajh raha hai, woh yahin pakda jaata hai.

Phir aap ek line mein family bolte ho. Trace yakeen hai. Big O naam hai. Dono ke bina jawab adhoora lagta hai. Pehle chhote input pe steps likho. Phir bolo yeh shape `n` ke saath kaise badlegi.
:::

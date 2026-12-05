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
name: IRCTC
hi: Ek system jaise IRCTC ka passenger list badi ho to har naam ko har train se milana bahut dheema ho sakta hai. Yeh IRCTC ka private search number nahi hai.
en: A system like IRCTC could slow down when a growing passenger list is checked against every train. This is not a claim about IRCTC's private code.
:::

:::steps
title: Nested work
subtitle: Jaise IRCTC har passenger ke liye har train dekhe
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
name: IRCTC
hi: Ek system jaise IRCTC pe ek ticket dekhna list ke saath nahi badalta, aur poori passenger list padhna size ke saath badhta hai. Yeh IRCTC ka official time nahi hai.
en: A system like IRCTC could treat one ticket lookup as flat work and a full passenger-list scan as work that grows with the list. This is not an official IRCTC timing.
:::

:::steps
title: Growth families
subtitle: Jaise IRCTC ek ticket, poori list, ya har jodi alag speed se dekhe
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
hi: Ek system jaise IRCTC waiting list ki extra copy rakh sakta hai, ya usi list ke do kone badal sakta hai bina doosri list ke. Yeh IRCTC ka storage design nahi hai.
en: A system like IRCTC could keep an extra copy of a waiting list, or swap the two ends of that same list without a second copy. This is not IRCTC's storage design.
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
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/). Sort karke padosi `O(n log n)` hai. Set average `O(n)` time aur `O(n)` space hai.
3. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). Har din ko har pichhle din se milana `O(n^2)` hai. Ek min rakhna `O(n)` hai.
4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Har shuru aur ant `O(n^2)` hai. Kadane ek walk `O(n)` hai. Sab negative pe sabse kam bura element.
5. [Valid Anagram](https://leetcode.com/problems/valid-anagram/). Sort `O(n log n)` hai. 26 counts `O(n)` time aur `O(1)` space hain jab alphabet fixed ho.
6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/). Har index ka loop `O(n^2)` hai. Prefix aur suffix `O(n)` time hain. Division wala zero alag se tootata hai.
7. [Move Zeroes](https://leetcode.com/problems/move-zeroes/). Nayi array `O(n)` space hai. Do pointers in place `O(n)` time aur `O(1)` space hain.
## Summary

- **1. Counting the work.** Aap sochte ho "yeh loop chhota hai", lekin computer ko aapka feeling nahi dikhta.
- **2. Big O names.** Hum yeh poochte hain: `n` bahut bada ho, to kaun sa term jeetega?
- **3. Space.** Extra woh hai jo aapka code input ke upar maangta hai.
- Big O exact step count nahi hai. Yeh growth ka naam hai. Ek loop `O(n)` hai. Poora nested loop `O(n^2)` hai. Fixed variables `O(1)` hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `n = 4` pe single loop `4` kyun deta hai, aur nested loop `8` kyun nahi deta?

:::answer
`n = 4`, `4`, `8` se shuru karo. Kyun count karte hain, seconds kyun nahi? Aapka laptop aur doosra server same loop ko alag time denge. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `n` ko `10` karo to nested count kitna hoga? Sirf number nahi, multiply ka reason bhi likho.

:::answer
`n`, `10` se shuru karo. Ek loop har element ko ek baar chhuta hai. Time `O(n)` hai, extra space `O(1)` agar sirf ek counter ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `O(1)` ka matlab "ek hi line" kyun nahi hai? Ek example do jo `n` ke saath nahi badalti.

:::answer
`O(1)`, `n` se shuru karo. `O(1)` ka matlab yeh nahi ki sirf ek line hai. Matlab yeh hai ki kaam `n` ke saath nahi badhta. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `n^2 + 5n` mein bade `n` pe kaun sa term jeetta hai, aur chhote `n` pe dono kyun dikhte hain?

:::answer
`n^2 + 5n`, `n`, `n` se shuru karo. `n = 4` pe square `16` hai aur `5n` bhi `20` hai. `n = 1000` pe square `10` lakh hai aur `5n` sirf `5000` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Extra array ki space `O(n)` kyun hai jab original array pehle se maujood hai?

:::answer
`O(n)` se shuru karo. `new int[a.length]` ek naya array banata hai. Usme utne slots hain jitne original mein hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Reverse mein `t` hata do to kaun si value kho jaati hai? `left` aur `right` rukte kyun hain jab woh milte hain?

:::answer
`t`, `left`, `right` se shuru karo. Ek temporary `t` hai, kyunki swap mein ek value ko ek pal ke liye rakhna padta hai. Array lakh ki ho to bhi yeh teen hi rehte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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

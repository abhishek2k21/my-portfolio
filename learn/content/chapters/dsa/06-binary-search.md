---
title: Binary Search
slug: binary-search
section: dsa
description: Search a sorted array, and the first index that is not smaller than the target.
tags: [binary-search, lower-bound]
---

## Introduction

Ek sorted array mein number dhundhna har slot ko chhukar bhi ho sakta hai. Woh `O(n)` hai. Binary search beech se poochta hai aur aadha hissa phenk deta hai. Bache hue hisse pe wahi sawal hai. Isliye badi list pe yeh bahut kam checks leta hai.

Is chapter mein teen sawal hain. Aadha phenkna sirf sorted array pe hi sach kyun hai, aur `lo`, `mid`, `hi` window ko kaise chhota karte hain? Exact value mil jaaye to index kyun lautate hain, aur na mile to `-1` kyun? Lower bound exact match se alag kyun hai, aur uska `hi` length se kyun shuru hota hai?

Do programs hain. Array `1, 3, 5, 7, 9` hai. Target `7` index `3` pe hai. Target `4` hai hi nahi, isliye `-1`. Doosra array `1, 2, 2, 4` hai. Jo value `2` se chhoti na ho, uska pehla index `1` hai. Jo value `3` se chhoti na ho, uska pehla index `3` hai, yaani `4`. Dono ko exact search mat samajh lena. Doosra "pehli fit" dhundhta hai.

Jaise dictionary ka beech kholte ho, waisa hi yeh idea hai. Beech wala shabd aapke shabd se pehle hai to aage ka hissa rakho. Baad mein hai to peeche ka hissa rakho. Random list pe yeh nahi chalega. Pehle sort, phir yeh search. Ya list pehle se sorted ho.

## 1. Half the array

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: sorted price list ke beech wale price se poochhe aur aadha hissa hata de.
en: Google Maps checks the middle price of a sorted list and drop the half that cannot hold the target. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Drop half
subtitle: Jaise Google Maps sorted prices ke beech se aadha hataaye
nodes: Low | Mid | High
captions: lo | check | hi
pill: ok | log n
step: 1. Beech | mid = lo + (hi - lo) / 2 | focus: 0
step: 2. Target bada | Left hissa hatao, lo = mid + 1 | focus: 1
step: 3. Target chhota | Right hissa hatao, hi = mid - 1 | focus: 2
:::

Har step window ko lagbhag aadha kar deta hai. Window woh indexes hain jahan jawab abhi ho sakta hai. Bahar wale indexes ho nahi sakte, kyunki order unhe mana kar chuka hai.

### 1.1 Sorted only

:::steps
title: Sorted only
subtitle: Jaise Sorted only ko chhote example se trace karo
nodes: 1, 3, 5, 7, 9 | 5 | 7 | 7, 1, 9, 3, 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 3, 5, 7, 9 | Sorted ka matlab hai left se right badhta hua order. | focus: 0
step: 2. 5 | Sorted line mein bada number beech ke left mein nahi baith sakta. | focus: 1
step: 3. 7 | Left hissa jaayaz taur pe phenka ja sakta hai. | focus: 2
step: 4. 7, 1, 9, 3, 5 | Yahi adhikaar binary search ko tez banata hai. | focus: 3
:::

Sorted ka matlab hai left se right badhta hua order. `1, 3, 5, 7, 9` sorted hai. Beech mein `5` hai. Target `7` hai. `7` bada hai `5` se. Sorted line mein bada number beech ke left mein nahi baith sakta. Left hissa jaayaz taur pe phenka ja sakta hai. Yahi adhikaar binary search ko tez banata hai.

Agar array `7, 1, 9, 3, 5` ho, to beech `9` hai. Target `3` chhota hai `9` se. Unsorted line mein chhota number right mein bhi pada hai. Left phenk doge to `1` chala jayega. Right phenk doge to `3` chala jayega. Koi bhi phenkna surakshit nahi. Search `-1` de sakti hai jab value array mein maujood ho. Yeh bug dheeme nahi dikhta. Chhoti list pe aankh dekh leti hai. Badi list pe aap galat "nahi mila" maan loge.

Isliye pehla kadam yeh poochna hai: kya order ka wada hai? Problem "sorted" likhe to aage badho. Na likhe to pehle sort karo, aur sort ka cost alag se jodo. Ya seedha linear scan karo. Galat jagah binary search lagana tez galat jawab hai. Tez hona us jhoot ko aur bura banata hai, kyunki aap use trust kar lete ho.

Duplicates allowed hain lower bound wale program mein. `2` do baar hai. Woh ab bhi sorted hai, kyunki left wala `2` right wale se bada nahi hai. Non-decreasing order kaafi hai. Strict "har agla bada ho" zaroori nahi. Exact search duplicates pe koi bhi matching index de sakti hai. Lower bound hamesha pehla wala degi. Woh farak teesre section mein hai.

### 1.2 lo mid hi

`lo` window ka left index hai. Exact search mein `hi` window ka right index hai, aakhri possible slot. `mid` beech hai. Use `lo + (hi - lo) / 2` se nikaalte hain. Chhoti list pe `(lo + hi) / 2` bhi wahi `mid` deta hai. Bade indexes pe `lo + hi` `int` ki limit ke bahar ja sakta hai aur negative ban sakta hai. Tab `mid` bakwaas hota hai. Pehle farak nikaalo, phir aadha karo. Yahi form aadat bana lo.

Integer division point ko kaat deta hai. `lo = 0`, `hi = 4` pe `mid = 2`. Aapko `2.5` nahi milta. Index poora hona chahiye. Jo slot is `mid` pe nahi pada, woh kisi aadhe mein abhi zinda hai. Agla step use dekhega, agar woh window mein bacha. Kuch hamesha ke liye chhoot nahi jaata. Woh baad ke chakkar ka kaam hai.

```text
mid = lo + (hi - lo) / 2
```

Har branch window ko chhota karti hai. `mid` ko window mein wapas waisa ka waisa mat chhodna, jab woh jawab na ho. Warna agli baar wahi `mid` aayega aur loop rukega nahi. Yeh infinite loop hai, crash se bhi chuppi wala bug. Condition har baar `lo` ko upar kare ya `hi` ko neeche, `mid` ke paar. Rukna tab hai jab window khatam ho, ya jab value mil jaaye.

Kitne steps? `n`, phir lagbhag `n/2`, phir `n/4`, jab tak ek na bache. Yeh `log n` hai. Dus lakh sorted ids pe bhi checks bees ke kareeb hain, dus lakh nahi. Paanch numbers pe farq chhupa hai. Shape ko chhote trace se mat naapo. Trace se sahi index naapo. Shape se cost naapo.

## 2. Find the value

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: exact price ka index lautaye, aur woh price list mein na ho to -1 de.
en: Zomato returns the index of an exact price, and -1 when that price is not in the list. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Exact price
subtitle: Jaise Zomato sorted list mein exact price ka index dhundhe
nodes: 1 | 3 | 5 | 7 | 9
captions: drop | drop | mid | hit | keep
pill: ok | index or -1
step: 3. Mid 5 | Target 7 bada hai, lo aage badhta hai | focus: 2
step: 4. Mid 7 | Barabar mila, return index 3 | focus: 3
step: 3. Missing 4 | Window khatam, return -1 | focus: 2
step: 1. 1 | "Exact price" mein 1 pehla stop hai, 3 se pehle. Neeche likha "drop" batata hai ki is stop pe kya dekhna hai: 1 ka matlab yahan drop hai. | focus: 0
step: 2. 3 | "Exact price" mein 3 1 aur 5 ke beech hai. Neeche likha "drop" batata hai ki is stop pe kya dekhna hai: 3 ka matlab yahan drop hai. | focus: 1
step: 5. 9 | "Exact price" mein 9 aakhri stop hai, 7 ke baad. Neeche likha "keep" batata hai ki is stop pe kya dekhna hai: 9 ka matlab yahan keep hai. | focus: 4
:::

Exact search ka kaam hai: yeh value kis index pe hai? Kahin nahi hai to aisa number do jo index ho hi na sake.

### 2.1 Equal

:::steps
title: Equal
subtitle: Jaise Equal ko chhote example se trace karo
nodes: a[mid] == target | mid | 3 | 7
captions: shuru | check | result | edge
pill: ok | trace
step: 1. a[mid] == target | Caller ne value khud bheji thi. | focus: 0
step: 2. mid | Agar aap return kar do, to caller use index maan sakta hai. | focus: 1
step: 3. 3 | is array ki length se bhi bahar hai. | focus: 2
step: 4. 7 | Woh khoj ka pata nahi, khoj ka shikaar hai. | focus: 3
:::

`a[mid] == target` milte hi `mid` return karo. Value return mat karo. Caller ne value khud bheji thi. Use jagah chahiye. Index `3` pe `7` pada hai. Agar aap `7` return kar do, to caller use index maan sakta hai. `7` is array ki length se bhi bahar hai. Woh khoj ka pata nahi, khoj ka shikaar hai. Method ka return index hai.

`7` ka trace chhota hai. `lo = 0`, `hi = 4`, `mid = 2`, value `5`. `5 < 7`, isliye left mar chuka. `lo = mid + 1`, yaani `3`. Ab `lo = 3`, `hi = 4`, `mid = 3`, value `7`. Barabar. Return `3`. `lo = mid` nahi kiya, jab `5` dekha tha. `5` jawab nahi tha. Use window mein rakhoge to wahi slot phir aayega.

`mid + 1` aur `mid - 1` isliye `mid` ko chhodte hain. Woh slot check ho chuka hai. Woh target nahi tha. Bachi hui window uske sirf ek taraf hai. Sorted hone ki wajah se doosri taraf mein target ho hi nahi sakta. Yeh phenkna hi poora algorithm hai. Baaki loop sirf window ko variables mein rakhta hai.

### 2.2 Missing

Target `4` is array mein nahi hai. `3` hai aur `5` hai. `4` unke beech gayab hai. Trace: `mid = 2`, value `5`. `5 > 4`, isliye `hi = 1`. Phir `mid = 0`, value `1`. `1 < 4`, isliye `lo = 1`. Phir `mid = 1`, value `3`. `3 < 4`, isliye `lo = 2`. Ab `lo = 2` aur `hi = 1`. `lo <= hi` jhoot hai. Loop rukta hai. Return `-1`.

`-1` isliye kyunki koi bhi asli index `-1` nahi hota. Caller `if (index == -1)` likh sakta hai. `0` return karna khatarnaak hai. Index `0` pe `1` pada hai, asli element. "Nahi mila" aur "pehla slot" alag hone chahiye. Signal aisa number ho jo slot na ho.

Sabse kareeb ki value mat lautana. `3` chaar ke kareeb hai, lekin `3` chaar nahi hai. Is method ka wada exact match hai. "Pehli value jo target se chhoti na ho" doosre program ka wada hai. Dono ko ek return mein mat mila dena. Interview mein pehle poocho: exact chahiye, ya pehli fit?

```java BinarySearchDemo.java run
public class BinarySearchDemo {
    static int search(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

Pehli line target `7` ka index hai. Array `1, 3, 5, 7, 9` mein `7` chaarwa slot hai, aur index `0` se ginti hoti hai, isliye `3`. Doosri line target `4` hai. Woh maujood nahi, isliye `-1`.

## 3. Lower bound

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hli price dhundhe jo maangi hui price se chhoti na ho, chahe exact price list mein ho ya na ho.
en: Swiggy finds the first price that is not smaller than a target, even when that exact price is missing. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: First fitting price
subtitle: Jaise Swiggy pehli price dhundhe jo target se chhoti na ho
nodes: 1 | 2 | 2 | 4
captions: too small | first fit | later | next fit
pill: ok | lower bound
step: 1. Chhoti price | lo = mid + 1, yeh fit nahi | focus: 0
step: 2. Barabar ya badi | hi = mid, is slot ko mat phenko | focus: 1
step: 4. Target 3 | Pehli fit index 3 hai, value 4 | focus: 3
step: 3. 2 | "First fitting price" mein 2 1 aur 2 ke beech hai. Neeche likha "later" batata hai ki is stop pe kya dekhna hai: 2 ka matlab yahan later hai. | focus: 2
:::

Lower bound exact value ka koi bhi index nahi maangta. Woh pehla index maangta hai jiski value target se chhoti na ho. Chhoti nahi, matlab `>=`. Barabar bhi chalega. Bada bhi chalega, agar barabar kahin na ho.

### 3.1 First fit

:::steps
title: First fit
subtitle: Jaise First fit ko chhote example se trace karo
nodes: 1, 2, 2, 4 | 2 | 0 | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 2, 2, 4 | Index bhi hai, lekin woh pehla nahi hai. | focus: 0
step: 2. 2 | Duplicates hon to pehla wala chuno. | focus: 1
step: 3. 0 | Exact search beech wale pe bhi ruk sakti thi, ke hisaab se. | focus: 2
step: 4. 1 | Lower bound ka ek hi sahi index hai. | focus: 3
:::

Array `1, 2, 2, 4` hai. Target `2`. Index `0` ki value `1` hai. Yeh `2` se chhoti hai. Index `1` ki value `2` hai. Yeh chhoti nahi hai. Yahi pehli fit hai. Index `2` bhi `2` hai, lekin woh pehla nahi hai. Duplicates hon to pehla wala chuno. Exact search beech wale `2` pe bhi ruk sakti thi, `mid` ke hisaab se. Lower bound ka ek hi sahi index hai.

Target `3`. `1` chhoti hai. Dono `2` chhote hain. `4` chhoti nahi hai. Pehli fit index `3` hai. Array mein `3` hai hi nahi. Phir bhi jawab `-1` nahi hai. Lower bound yeh nahi kehta ki value maujood hai. Woh kehta hai ki yahan se aage values target se chhoti nahi hain. `3` yahan baithta to `4` se pehle baithta. Wahi jagah return hoti hai.

Yeh "insert yahan karo" wala index bhi hai. Sorted line mein nayi value ko isi jagah rakhoge to order nahi tootega. Is chapter mein hum insert nahi karte. Hum sirf index bolte hain. Idea wahi hai.

`a[mid] < target` ho to `mid` bahut chhota hai. Fit uske baad hai. `lo = mid + 1`. `a[mid] >= target` ho to `mid` khud fit ho sakta hai. Use phenkna mana hai. `hi = mid` rakho, `hi = mid - 1` nahi. `mid - 1` sahi jagah ko window se nikaal dega. Phir aap doosre duplicate pe chale jaoge, ya ek aage ki value pe. Pehli fit ka wada toot jayega.

### 3.2 hi starts at length

:::steps
title: hi starts at length
subtitle: Jaise hi starts at length ko chhote example se trace karo
nodes: hi | length - 1 | -1 | a.length
captions: shuru | check | result | edge
pill: ok | trace
step: 1. hi | Exact search mein hi length - 1 tha, kyunki jawab ya to andar koi index hai ya -1. | focus: 0
step: 2. length - 1 | Lower bound mein jawab array ke baad wala index bhi ho sakta hai. | focus: 1
step: 3. -1 | Target sabse bade se bhi bada ho to pehli fit "ant ke baad" hai. | focus: 2
step: 4. a.length | Wahan insert hota to naya ant hota. | focus: 3
:::

Exact search mein `hi` `length - 1` tha, kyunki jawab ya to andar koi index hai ya `-1`. Lower bound mein jawab array ke baad wala index bhi ho sakta hai. Target sabse bade se bhi bada ho to pehli fit "ant ke baad" hai. Woh index `a.length` hai. Wahan slot nahi hai. Wahan insert hota to naya ant hota. Isliye `hi` shuru mein `a.length` hai, `a.length - 1` nahi.

Window aadhi-khuli hai. `lo` shaamil hai. `hi` shaamil nahi. Jab `lo == hi`, loop rukta hai. Condition `lo < hi` hai, `lo <= hi` nahi. `<=` is `hi` ke saath `a[length]` padh sakta hai. Woh slot nahi hai. Crash hoga. Strict `<` is half-open window se milta hai.

`hi = mid` window ko phir bhi chhota karta hai. `lo < hi` ho to safer `mid` hamesha `hi` se chhota nikalta hai. `mid` left ki taraf sata hua hai, point kaatne ki wajah se. Isliye `hi = mid` ek kadam zaroor ghatata hai. Infinite loop nahi banta. Yeh baat `mid - 1` wale version se alag hai. Wahan aap candidate ko hata dete ho. Yahan aap candidate ko nayi `hi` bana dete ho, taaki woh abhi window ke bahar na ho, lekin agli baar left side mein aaye.

Target `2` ka chhota trace: `lo = 0`, `hi = 4`, `mid = 2`, value `2`. Yeh chhoti nahi, `hi = 2`. Phir `mid = 1`, value `2`, `hi = 1`. Phir `mid = 0`, value `1`, `1 < 2`, `lo = 1`. Ab `lo` aur `hi` dono `1` hain. Return `1`.

Target `3`: `mid = 2`, value `2`, `2 < 3`, `lo = 3`. Phir `mid = 3`, value `4`, `4` chhoti nahi, `hi = 3`. `lo` aur `hi` milte hain. Return `3`. Yahi `4` wala slot hai.

```java LowerBound.java run
public class LowerBound {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(lower(a, 3));
    }
}
```

**Expected output**

```output
1
3
```

Pehli line target `2` ki pehli fit hai. Index `1` pe pehla `2` hai. Doosri line target `3` ki pehli fit hai. Index `3` pe `4` hai. `3` khud array mein nahi hai. Jawab phir bhi valid index hai.

> Yaad rakho: binary search sirf sorted array pe sach bolta hai. Exact miss `-1` hai. Lower bound mein `hi` length se shuru hota hai, kyunki fit ant ke baad bhi ho sakti hai.

Dono programs ko ek hi template mat bana lena. `hi` ki shuruaat alag hai. Loop ki condition alag hai. Barabar milne pe ek return karta hai, doosra `hi` ko `mid` pe laata hai. Farq chhota dikhta hai. Ek `mid - 1` poori pehli fit ko mita deta hai.

## Complexity

Seedhi scan har slot ko chhuti hai. `n` slots pe time `O(n)` hai, space `O(1)`. Binary search sirf sorted array pe sahi hai. Har step beech poochta hai aur aadha hissa phenk deta hai. `n, n/2, n/4` jab tak ek na bache. Steps `log2(n)` hain. Time `O(log n)`, extra space `O(1)` kyunki sirf `lo`, `mid`, `hi` hain.

`8` ko `1, 3, 5, 7, 9` mein dhoondhna: beech `5`, phir right, beech `7` ya `9`. Teen se kam checks. Lower bound bhi wahi `O(log n)` hai. Woh pehla index deta hai jo target se chhota nahi. Target gayab ho tab bhi ek seat batata hai. Unsorted array pe yahi code galat hissa phenk deta hai. Wahan bill wapas `O(n)` scan hai.

`mid = (lo + hi) / 2` chhote index pe theek hai. Bahut bade `lo + hi` pe `int` overflow ho sakta hai. Safer form `lo + (hi - lo) / 2` hai. Dono ka hisaab chhote numbers pe same hai. Khali array pe `hi` shuru se `lo` ke peeche hai, loop chalti hi nahi.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Linear scan | `O(n)` | `O(1)` | Har slot. Sorted hone ka faayda nahi uthata. |
| Exact binary search | `O(log n)` | `O(1)` | Aadha phenko. Unsorted pe yeh galat hai. |
| Lower bound | `O(log n)` | `O(1)` | Pehli seat jo target se chhoti nahi. Gayab target pe bhi rukti hai. |
| Safer mid | `O(log n)` | `O(1)` | `lo + (hi - lo) / 2` overflow se bachta hai. Steps nahi badalte. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Binary Search](https://leetcode.com/problems/binary-search/). Sorted hona zaroori hai. Na mile to `-1`. `lo` aur `hi` ko galat update karoge to loop atak sakti hai.

:::answer
**Jawab:** target `7` ka index `3` hai. Missing `4` pe `-1`.

Sorted `1, 3, 5, 7, 9`. Pehla mid `5`, `7` bada hai, `lo = 3`. Agle mid pe `7` milta hai. `4` ke liye window `5` se left jaati hai, phir `1` aur `3` dono chhote padte hain, `lo` `hi` se aage nikal jaata hai. `lo` ya `hi` ko `mid` ke paar update na karo to wahi mid phir aata hai aur loop atak sakti hai.

```java Dsa06I1.java run
public class Dsa06I1 {
    static int search(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // hit, then a missing value
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

**Time and space:** Search `O(log n)` time aur `O(1)` space hai.

**Edges:** Khali array `-1`. Ek element hit pe `0`, miss pe `-1`. Unsorted input pe yeh phenkna galat ho sakta hai.
:::

2. [Search Insert Position](https://leetcode.com/problems/search-insert-position/). Lower bound `O(log n)`. Jawab `0` se `length` tak ho sakta hai.

:::answer
**Jawab:** target `2` ka insert index `1` hai.

`1, 3, 5, 6` pe pehli value jo `2` se chhoti na ho, index `1` ki `3` hai. `2` wahan baithta to order rehta. Jawab `0` se `length` tak ho sakta hai. Exact search missing pe `-1` deti hai. Yahan missing bhi ek jagah hai.

```java Dsa06I2.java run
public class Dsa06I2 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // 2 would sit between 1 and 3
        int[] a = {1, 3, 5, 6};
        System.out.println(lower(a, 2));
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Lower bound `O(log n)` time aur `O(1)` space hai.

**Edges:** Target sabse aage ho to `0`. Sabse peeche ho to `length`, yahan `4`. Duplicates pe pehla fit. Khali array pe `0`.
:::

3. [First Bad Version](https://leetcode.com/problems/first-bad-version/). Pehla true `O(log n)`. Ek call mehngi ho to linear scan mat chalao.

:::answer
**Jawab:** pehla bad version `4` hai.

Versions `1` se `5`, bad ka shuru `4` se hai. Mid `3` abhi good hai, `lo = 4`. Mid `4` bad hai, `hi = 4`. Dono milte hain. Linear scan har version ko ek mehngi call dega. Yahan calls log ke around hain. Pehla true lower bound jaisa hai: candidate ko mat phenko.

```java Dsa06I3.java run
public class Dsa06I3 {
    public static void main(String[] args) {
        // versions 1..5, the first bad one is 4
        int lo = 1;
        int hi = 5;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid >= 4) hi = mid;
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Calls `O(log n)` time aur `O(1)` space hain.

**Edges:** Pehla hi version bad ho to jawab `1`. Aakhri hi bad ho to jawab `n`. Ek hi version pe wahi version. Good/bad ka order ulta ho to yeh half drop galat hai.
:::

4. [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/). Aadha hissa sorted hota hai. Duplicates hon to worst `O(n)` ho sakta hai.

:::answer
**Jawab:** minimum `1` hai.

`3, 4, 5, 1, 2`. Mid `5` end `2` se bada hai, isliye chhota hissa right mein hai, `lo = 3`. Agle mid `1` end se bada nahi, `hi = 3`. `a[3] = 1`. Ek half sorted rehta hai. Duplicates hon to `a[mid] == a[hi]` wala case half safely nahi phenkta, worst `O(n)` ho sakta hai.

```java Dsa06I4.java run
public class Dsa06I4 {
    public static void main(String[] args) {
        // the right side of mid holds the smaller run
        int[] a = {3, 4, 5, 1, 2};
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] > a[hi]) lo = mid + 1;
            else hi = mid;
        }
        System.out.println(a[lo]);
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Bina duplicates `O(log n)` time aur `O(1)` space hai.

**Edges:** Already sorted pe minimum pehla element hai. Ek element wahi hai. Poora rotate, jaise `2, 1`, bhi yahi compare pakadta hai.
:::

5. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/). Pehle decide karo kaun sa hissa sorted hai. Time `O(log n)` bina duplicates.

:::answer
**Jawab:** target `0` index `4` pe hai.

`4, 5, 6, 7, 0, 1, 2`. Pehla mid `7`. Left `4..7` sorted hai, `0` us range mein nahi, `lo = 4`. Agle mid `1`. Left `0, 1` sorted hai aur `0` usme hai, `hi` peeche aata hai. Agle mid pe `0` milta hai. Pehle yeh decide karo kaun sa half sorted hai, phir target us half mein hai ya nahi.

```java Dsa06I5.java run
public class Dsa06I5 {
    public static void main(String[] args) {
        // decide which half is sorted, then keep or drop it
        int[] a = {4, 5, 6, 7, 0, 1, 2};
        int target = 0;
        int lo = 0;
        int hi = a.length - 1;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) {
                ans = mid;
                break;
            }
            if (a[lo] <= a[mid]) {
                if (a[lo] <= target && target < a[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else if (a[mid] < target && target <= a[hi]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Bina duplicates `O(log n)` time aur `O(1)` space hai.

**Edges:** Missing target `-1`. Ek element match pe `0`. Duplicates half ka faisla dhundhla kar dete hain aur worst `O(n)` ho sakta hai.
:::

6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/). Answer pe binary search `O(log x)`. `mid * mid` overflow karta hai, isliye divide se compare karo.

:::answer
**Jawab:** `sqrt(8)` ka floor `2` hai.

`lo = 0`, `hi = 8`. Mid `4`, `4 <= 8/4` jhoot, `hi = 3`. Mid `1` fit hai, answer `1`. Mid `2` fit hai, answer `2`. Mid `3` `8/3` se bada hai, ruk jao. `mid * mid` bade `mid` pe `int` overflow karta hai. Divide se compare karo: `mid <= x / mid`.

```java Dsa06I6.java run
public class Dsa06I6 {
    public static void main(String[] args) {
        // compare by division so mid * mid never overflows
        int x = 8;
        int lo = 0;
        int hi = x;
        int ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid == 0 || mid <= x / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Search `O(log x)` time aur `O(1)` space hai.

**Edges:** `x = 0` aur `x = 1` apne aap floor hain. `x = 2` floor `1` hai. Negative is method ka wada nahi.
:::

7. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/). Speed pe binary search. Har check `O(n)` hai, total `O(n log m)`.

:::answer
**Jawab:** speed `4` hai.

Piles `3, 6, 7, 11`, hours `8`. Speed `4`: ghante `1 + 2 + 2 + 3 = 8`, fit. Speed `3`: `1 + 2 + 3 + 4 = 10`, zyada. Binary search speed pe chalti hai, har check saari piles padhta hai. Total `O(n log m)`, `m` sabse badi pile.

```java Dsa06I7.java run
public class Dsa06I7 {
    public static void main(String[] args) {
        // search the speed, count hours at the middle speed
        int[] piles = {3, 6, 7, 11};
        int h = 8;
        int lo = 1;
        int hi = 11;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) hi = mid;
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Total `O(n log m)` time aur `O(1)` extra space hai.

**Edges:** Ek pile ho to speed `ceil(pile / h)` hai. `h` piles jitna ho to speed sabse badi pile hai. Khali piles is sawal ka normal input nahi.
:::
## Summary

- **1. Half the array.** Har step window ko lagbhag aadha kar deta hai.
- **2. Find the value.** Exact search ka kaam hai: yeh value kis index pe hai?
- **3. Lower bound.** Lower bound exact value ka koi bhi index nahi maangta.
- binary search sirf sorted array pe sach bolta hai. Exact miss `-1` hai. Lower bound mein `hi` length se shuru hota hai, kyunki fit ant ke baad bhi ho sakti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array unsorted ho to beech se left phenkna galat kyun ho sakta hai? Ek chhota counterexample socho.

:::answer
**Jawab:** haan, galat ho sakta hai. Counterexample: `7, 1, 9, 3, 5` mein beech `9` hai, aur target `1` uske left pe hai.

Index `2` ki value `9` hai. Left phenk doge to indexes `0` aur `1` jaate hain, unme `1` pada hai. Sorted line mein aap yeh tab karte ho jab target beech se bada ho aur left mein bada number ho hi na sake. Yahan order ka wada nahi, isliye `1` left mein zinda hai. Use phenkna "nahi mila" jhoot de sakta hai.

```java Dsa06Q1.java run
public class Dsa06Q1 {
    public static void main(String[] args) {
        // middle is 9, and 1 sits on its left
        int[] a = {7, 1, 9, 3, 5};
        int mid = a.length / 2;
        System.out.println(a[mid]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
9
1
```

**Time and space:** Is counterexample ko dekhna `O(1)` time aur `O(1)` space hai. Unsorted scan `O(n)` time hai.

**Edges:** Khali array pe beech hai hi nahi. Ek element pe left phenkne ko kuch nahi bachta. Duplicates sorted line mein reh sakte hain, unsorted line mein nahi.
:::

2. `lo + (hi - lo) / 2` ko `(lo + hi) / 2` se alag kyun rakha gaya hai, jab chhoti list pe dono same hain?

:::answer
**Jawab:** chhoti list pe dono `2` dete hain. Bade indexes pe `lo + hi` `-794967296` ban jaata hai, safe form `1750000000` rehti hai.

`lo = 0`, `hi = 4` pe sum chhota hai, aadha `2` hi hai. `lo = 1500000000` aur `hi = 2000000000` ka seedha sum `int` ki limit ke bahar jaata hai aur negative ban jaata hai. Negative mid galat slot hai. Pehle farq `hi - lo` nikaalo, phir aadha karo, phir `lo` jodo. Chhoti list pe farq chhupta hai, isliye form ko bade index ki aadat banao.

```java Dsa06Q2.java run
public class Dsa06Q2 {
    public static void main(String[] args) {
        // short indexes agree; large indexes overflow the sum
        int slo = 0;
        int shi = 4;
        System.out.println((slo + shi) / 2);
        System.out.println(slo + (shi - slo) / 2);
        int lo = 1500000000;
        int hi = 2000000000;
        System.out.println(lo + hi);
        System.out.println(lo + (hi - lo) / 2);
    }
}
```

**Expected output**

```output
2
2
-794967296
1750000000
```

**Time and space:** Beech nikalna `O(1)` time aur `O(1)` space hai.

**Edges:** `lo == hi` pe dono forms wahi index dete hain. Ek element pe mid `0` hai. Overflow tab dikhta hai jab indexes `int` ke aadhe se bade hon.
:::

3. Target `7` pe pehla `mid` `5` kyun dekhta hai, aur `lo` uske baad `3` kyun hota hai?

:::answer
**Jawab:** pehla `mid` index `2` hai, value `5`. `5 < 7` hai, isliye `lo` `mid + 1` ban ke `3` hota hai.

Array `1, 3, 5, 7, 9`. `lo = 0`, `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`. Slot `5` target `7` se chhota hai, left mar chuka. `5` khud jawab nahi, use window mein mat chhodo. Agli window `lo = 3`, `hi = 4`, agla mid `3`, value `7`, wahi hit.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 5, so lo jumps to 3
        int[] a = {1, 3, 5, 7, 9};
        int lo = 0;
        int hi = 4;
        int mid = lo + (hi - lo) / 2;
        System.out.println(a[mid]);
        System.out.println(mid);
        lo = mid + 1;
        System.out.println(lo);
    }
}
```

**Expected output**

```output
5
2
3
```

**Time and space:** Har step `O(1)` hai. Poori search `O(log n)` time aur `O(1)` space hai.

**Edges:** Target pehle slot pe ho to `lo` nahi badalta. Ek element pe mid `0` hai. Missing value `lo` ko `hi` se aage nikaal deti hai aur `-1` aata hai.
:::

4. Missing `4` pe `-1` kyun hai? Sabse kareeb `3` return karna wade ke khilaaf kyun hai?

:::answer
**Jawab:** `-1`, kyunki `4` array mein hai hi nahi. Sabse kareeb `3` value `4` nahi hai.

Walk: mid `5`, `5 > 4`, `hi = 1`. Mid `1`, `1 < 4`, `lo = 1`. Mid `3`, `3 < 4`, `lo = 2`. Ab `lo = 2` aur `hi = 1`, window khatam, return `-1`. Index `1` ki value `3` hai. Use return karoge to caller sochega target mil gaya. Wada exact match hai. Kareebi value doosra sawal hai.

```java Dsa06Q4.java run
public class Dsa06Q4 {
    static int search(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // 4 is absent, and the nearby 3 is a different value
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 4));
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
-1
3
```

**Time and space:** Search `O(log n)` time aur `O(1)` space hai.

**Edges:** Khali array turant `-1`. Ek element match ho to `0`, na ho to `-1`. Duplicates pe koi bhi matching index chal sakta hai, missing pe hamesha `-1`.
:::

5. `1, 2, 2, 4` mein target `2` ka lower bound `2` index kyun nahi hai?

:::answer
**Jawab:** lower bound index `1` hai, index `2` nahi. Dono slots `2` hain, pehla wala index `1` hai.

`1, 2, 2, 4`. Target `2`. Index `0` ki `1` chhoti hai. Index `1` ki `2` chhoti nahi. Yahi pehli fit. Index `2` bhi `2` hai, lekin woh baad ka duplicate hai. Exact search beech wale `2` pe ruk sakti thi. Lower bound ka ek hi sahi index hai: pehla `>=`.

```java Dsa06Q5.java run
public class Dsa06Q5 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // first slot that is not below 2
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
2
```

**Time and space:** Lower bound `O(log n)` time aur `O(1)` space hai.

**Edges:** Target sabse chhote se bhi chhota ho to index `0`. Sabse bade se bada ho to `length`. Koi duplicate na ho to exact index aur lower bound same ho sakte hain.
:::

6. Lower bound ka `hi` `length` se kyun shuru hota hai? `lo <= hi` is version mein kya bigaad sakta hai?

:::answer
**Jawab:** `hi` `length` se shuru hota hai kyunki jawab `4` ho sakta hai, array ke baad wala index. `lo <= hi` us index ko padh ke crash karta hai.

`a.length` `4` hai. Slot `4` nahi hai, read crash. Target `5` har value se bada hai, pehli fit "ant ke baad" hai, return `4`. `hi` shuru se `4` hai taaki yeh jawab window mein rahe. Condition `lo < hi` hai. `lo <= hi` jab `lo` aur `hi` dono `4` hon, `mid` `4` bana ke `a[4]` padhega. Strict `<` us read ko rokta hai.

```java Dsa06Q6.java run
public class Dsa06Q6 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // hi begins at length, and that index is not a slot
        int[] a = {1, 2, 2, 4};
        System.out.println(a.length);
        try {
            int ignored = a[a.length];
            System.out.println(ignored);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
        System.out.println(lower(a, 5));
    }
}
```

**Expected output**

```output
4
crash
4
```

**Time and space:** Lower bound `O(log n)` time aur `O(1)` space hai.

**Edges:** Khali array ka lower bound `0` hai, jo length bhi hai. Ek element target se chhota ho to jawab `1`. Duplicates pe pehla fit hi rehta hai.
:::

## Assignment

`BoundPractice.java` likho. Sorted array `{2, 4, 6, 8, 10}` pe exact search likho, `lo` aur `hi` wala, safer `mid` ke saath. `search(a, 6)` print karo. Index `2` hona chahiye. `search(a, 5)` print karo. `5` nahi hai, line `-1` honi chahiye.

Phir lower bound likho. `hi` ko `a.length` se shuru karo. Loop `lo < hi`. Value `mid` pe target se chhoti ho to `lo = mid + 1`, warna `hi = mid`. `lower(a, 5)` print karo. Pehli value jo `5` se chhoti nahi, woh `6` hai, index `2`. `lower(a, 11)` print karo. Sab values chhoti hain, isliye fit ant ke baad hai. Line `5` honi chahiye, jo length hai.

File ka naam aur public class same rakho. Dono methods ko ek mein mat mila dena. `-1` sirf exact search ka hai. Lower bound length bhi de sakta hai. Paper pe dono traces likho, phir code.

```text
2
-1
2
5
```

## Q&A

:::qa
Binary search linear scan se tez kab hai, aur kab nahi?
---
Sorted array pe bade `n` pe tez hai, kyunki har check aadha hissa hata deta hai. Dus lakh pe bees ke kareeb checks hain. Linear scan har slot ko dekhta hai. Yahi jeet hai.

Chhoti list pe farq gayab hai, aur sort pehle se na ho to sort ka bill alag hai. Ek hi baar dhundhna ho aur list gardi ho, to sort karke search karna linear se mehnga pad sakta hai. Kai baar dhundhna ho to ek baar sort, phir kai binary searches, aksar jeet jaata hai. Pehle yeh poocho: sorted hai ya nahi, aur kitni queries hain?
:::

:::qa
mid ko window mein rehne dena infinite loop kyun banata hai?
---
Agla `mid` usi `lo` aur `hi` se nikalta hai. Agar dono pointer nahi badle, to `mid` wahi rehta hai. Condition phir wahi hai. Loop kabhi `lo <= hi` ko jhoot nahi banata. Program atak jaata hai.

Isliye exact search mein fail hone pe `lo = mid + 1` ya `hi = mid - 1` hai. `mid` check ho chuka hai. Lower bound mein `hi = mid` tab safe hai jab `mid` purani `hi` se chhota ho. Window phir bhi sikudti hai. Rule yeh hai: har chakkar ke baad possible range chhoti honi chahiye.
:::

:::qa
Return index aur return value mein farak kya hai?
---
Index bataata hai value kahan hai. Value woh hai jo aapne dhundi. `7` index `3` pe hai. Method `3` deta hai. `7` dena caller ko uski hi cheez wapas dena hai, aur woh number ek kharab index bhi lag sakta hai.

Missing pe value hoti hi nahi. Index wala signal `-1` hai. Lower bound pe bhi hum index dete hain, value nahi. `3` dhundhne pe hum `4` ki value nahi lautaate. Hum uski jagah `3` lautaate hain, jo index hai. Naam milte hain. Matlab alag hai. Return ko bol ke chalo.
:::

:::qa
Lower bound duplicates pe exact search se behtar jawab kab deta hai?
---
Jab aapko run ki shuruat chahiye. `2, 2` mein pehla `2` index `1` hai is array `1, 2, 2, 4` pe. Exact search `mid` ke hisaab se index `2` bhi de sakti hai. Dono indexes value `2` rakhte hain. "Pehli baar kahan aaya" ka sawal sirf ek index maanta hai.

Agar sirf "kahin maujood hai ya nahi" poochna ho, to exact search kaafi hai. Lower bound tab extra hai jab boundary chahiye: pehla `>=`, ya insert position. Sawal ka verb dekho. Find alag hai. First position alag hai.
:::

:::qa
hi = a.length wali jagah ko padhna kyun nahi chahiye?
---
Woh index array ke bahar hai. `a[a.length]` crash karta hai. `hi` wahan ek kinara hai, slot nahi. Loop `lo < hi` isi liye hai taaki `mid` us kinare tak na pahunche jab window khali ho rahi ho. Jab `lo == hi == length`, aap return kar dete ho. Padhte nahi.

Exact search mein `hi` hamesha andar ka index tha, jab tak window zinda thi. Wahan `a[hi]` legal tha. Yeh assumption lower bound pe mat le jaana. Shuruaat badli, to padhne ka haq bhi badla. Dono code ko ek copy-paste se mat jodna.
:::

:::qa
Agar target sabse chhote se bhi chhota ho to lower bound kya dega?
---
Koi bhi value target se chhoti nahi hai, kyunki target sabse aage hai. Pehli fit index `0` hai. Loop `lo` ko kabhi aage nahi badhata, aur `hi` ko `0` tak kheench laata hai. Return `0`.

Yeh `-1` nahi hai. Jagah maujood hai: line ki shuruat. Ant ke baad wala case ulta hai, target sabse bada ho. Tab return length hota hai. Dono edges paper pe ek baar chala lena. Beech ka `2` aur `3` wala trace in edges ko cover nahi karta.
:::

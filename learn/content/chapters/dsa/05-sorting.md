---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort, merge sort, quick sort, aur Arrays.sort.
tags: [sorting, bubble, merge]
---

## Introduction

Sorting ka matlab hai numbers ko ek order mein rakhna. Yahan order badhta hua hai. Chhota left mein, bada right mein. Aap loop aur array jaante ho. Aap recursion ka base case bhi jaan chuke ho. Sort un teeno ko ek kaam pe lagaata hai.

Is chapter mein teen sawal hain. Bubble sort padosi ko swap karke aakhri tail ko sorted kyun chhod deta hai? Merge sort list ko aadha kyun karta hai, aur do sorted hisse ko kaise jodta hai? `Arrays.sort` kab likhna chahiye, aur apna sort kab likhna chahiye?

Teen programs hain. Bubble `4, 1, 3, 2` ko `1, 2, 3, 4` banata hai, aur indexes `0`, `1`, aur `3` print karta hai. Woh lines `1`, `2`, aur `4` hain. Merge `5, 1, 4, 2` ko sort karke pehla `1` aur aakhri `5` print karta hai. `Arrays.sort` `9, 2, 7` pe pehla `2` aur aakhri `9` print karta hai. Beech ke numbers gayab nahi hote. Woh print nahi hote. Poori line paper pe likh ke chalao.

Chhoti list pe teeno sort ek jaise tez lagenge. Farq bade `n` pe dikhta hai. Bubble nested loops hai. Merge list ko baar baar aadha karta hai. Library wahi tez raasta hai jab aapko seekhna nahi, kaam khatam karna hai.

## 1. Bubble sort

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: padosi prices ko swap karke badi price ko row ke end tak pahuncha hai.
en: IRCTC swaps neighbouring prices until the larger price sits at the end of the row. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Neighbour prices
subtitle: Jaise IRCTC padosi prices swap karke sorted tail banaye
nodes: 4 | 1 | 3 | 2
captions: price | price | price | price
pill: warn | n squared
step: 1. Do padosi | Left wali price badi ho to swap | focus: 0
step: 2. Ek pass | Sabse badi price end pe pahunchti hai | focus: 1
step: 3. Tail chhodo | Agla pass sorted end ko nahi chhedta | focus: 2
step: 4. 2 | "Neighbour prices" mein 2 aakhri stop hai, 3 ke baad. Neeche likha "price" batata hai ki is stop pe kya dekhna hai: 2 ka matlab yahan price hai. | focus: 3
:::

Bubble ka rule chhota hai. Do padosi dekho. Left wala bada ho to unhe badlo. Baaki list ki chinta is `if` ko nahi hai. Loops yeh rule baar baar chalate hain.

### 1.1 Swap neighbours

:::steps
title: Swap neighbours
subtitle: Jaise Swap neighbours ko chhote example se trace karo
nodes: 4, 1, 3, 2 | j | j = 0 | 4 > 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 4, 1, 3, 2 | Pehle pass mein un pairs pe chalta hai jahan dono slots abhi tail mein nahi gire. | focus: 0
step: 2. j | Sabse bada number, 4, aakhri slot pe pahunch gaya. | focus: 1
step: 3. j = 0 | Woh ek-ek padosi se aage badha. | focus: 2
step: 4. 4 > 1 | Ek hi lambi kood nahi ki. | focus: 3
:::

Array `4, 1, 3, 2` hai. Pehle pass mein `j` un pairs pe chalta hai jahan dono slots abhi tail mein nahi gire. `j = 0` pe `4 > 1`. Swap. Array `1, 4, 3, 2`. `j = 1` pe `4 > 3`. Swap. Array `1, 3, 4, 2`. `j = 2` pe `4 > 2`. Swap. Array `1, 3, 2, 4`. Sabse bada number, `4`, aakhri slot pe pahunch gaya. Woh ek-ek padosi se aage badha. Ek hi lambi kood nahi ki.

Swap ke liye `t` chahiye. `a[j]` ko seedha `a[j + 1]` se replace kar doge to left ki value mit jaati hai. `t` use ek pal rok ke rakhta hai. Yeh wahi teen line ka swap hai jo reverse mein tha. Yahan padosi hain, do kinare nahi.

```text
t = a[j]
a[j] = a[j + 1]
a[j + 1] = t
```

Kyun sirf padosi? Kyunki rule local hai. Aapko poori list ka sabse chhota dhundhne ki zaroorat nahi is inner `if` mein. Galat order wala pair khud sudhar jaata hai. Kai passes ke baad har pair theek ho jaata hai, isliye poori list theek ho jaati hai. Yeh dheema hai. Yeh saaf bhi hai. Pehli baar sort dekhte waqt saaf jeetta hai.

Agar left chhota ya barabar ho, to swap nahi hota. `1` aur `3` pehle pass ke baad milte hain aur apni jagah rehte hain. Barabar numbers ko hum nahi chhedte. Dono same hain. Unki order se jawab nahi badalta, integers pe.

### 1.2 The sorted tail

Pehle pass ke baad aakhri slot sahi hai. `4` wahan hai. Dusre pass ko us slot se khelne ki zaroorat nahi. Inner loop tab tak chalta hai jab `j < a.length - 1 - i`. `length - 1` isliye, kyunki hum `j` aur `j + 1` dono padhte hain. Agar `j` aakhri index tak pahunch jaaye, to `j + 1` array ke bahar hoga. `- i` isliye, kyunki `i` passes khatam ho chuke hain aur utne bade numbers tail mein baith chuke hain.

`i = 1` pe array `1, 3, 2, 4` hai. `j` sirf `0` aur `1` tak jaata hai. `j = 0` pe `1 > 3` jhoot hai. `j = 1` pe `3 > 2` sach hai. Swap. Array `1, 2, 3, 4`. Ab aakhri do slots `3, 4` sorted tail hain. `i = 2` pe `j` sirf `0` hai. `1 > 2` jhoot hai. `i = 3` pe inner limit zero hai. `j` bhi zero se shuru hota hai, isliye `j < 0` jhoot hai. Inner loop chalta hi nahi. List pehle hi `1, 2, 3, 4` hai.

Tail sorted isliye banti hai kyunki har pass agla sabse bada number unsorted hisse ke aakhri slot pe rakhta hai. Woh slot tail ka naya shuru hai. Peeche wale passes apne bade numbers aur right rakh chuke hain. Order banta chala jaata hai.

Bina `- i` ke bhi sort ho sakta hai. Aap tail ko dobara compare karoge. Jawab sahi rahega. Kaam zyada hoga. Bound optimization hai, aur yeh dikhane ka tareeka bhi hai ki tail khatam ho chuki hai. `O(n^2)` se yeh chhoti bachat aapko `O(n)` nahi de deti. Dono loops ab bhi input ke saath badhte hain. Complexity chapter wala square yahin hai. Chaar numbers pe `16` jaisa chhota kaam hai. Hazaar numbers pe yeh bubble dheema padta hai.

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
2
4
```

Shuru `4, 1, 3, 2` tha. Ant `1, 2, 3, 4` hai. Program `a[0]`, `a[1]`, aur `a[3]` print karta hai. Woh `1`, `2`, aur `4` hain. Index `2` ki value `3` hai. Woh line output mein nahi hai. Use apne trace mein likho.

## 2. Merge sort

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: price list ko aadha kare, dono hisse sort kare, phir unhe ek sorted row mein jod de.
en: Uber splits a price list in half, sort both parts, and join them into one sorted row. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Split then merge
subtitle: Jaise Uber price list ko aadha karke sorted row jode
nodes: 1,5 | 2,4 | 1,2,4,5
captions: left | right | merged
pill: ok | n log n
step: 1. Aadha todo | Beech se do chhoti ranges | focus: 0
step: 2. Chhota head | Dono sorted hisse mein se chhoti price | focus: 1
step: 3. tmp wapas | Merged line asli array mein | focus: 2
:::

Merge sort padosi ko baar baar nahi khinchta. Woh list ko tab tak todta hai jab tak ek element na bache. Ek element pehle se sorted hai. Phir woh do sorted hisse ko milata hai.

### 2.1 Split

:::steps
title: Split
subtitle: Jaise Split ko chhote example se trace karo
nodes: sort | l | r | l >= r
captions: shuru | check | result | edge
pill: ok | trace
step: 1. sort | method range leta hai, se tak. | focus: 0
step: 2. l | Ek index, ya khali range, todne layak nahi. | focus: 1
step: 3. r | Recursion chapter wala rukna yahin hai. | focus: 2
step: 4. l >= r | Bina is line ke aadha karte raho ge aur stack gir jayegi. | focus: 3
:::

`sort` method range leta hai, `l` se `r` tak. `l >= r` ho to ruk jao. Ek index, ya khali range, todne layak nahi. Yeh base case hai. Recursion chapter wala rukna yahin hai. Bina is line ke aadha karte raho ge aur stack gir jayegi.

Warna `m = (l + r) / 2`. Left `l` se `m` tak hai. Right `m + 1` se `r` tak hai. Pehle left ko sort karo. Phir right ko. Phir merge. Order yahi hai. Bina sorted halves ke merge ka wada toot jaata hai. Merge yeh maan ke chalta hai ki dono hisse andar se badhte hue hain.

Is sample mein array `5, 1, 4, 2` hai. Indexes `0` se `3` hain. Beech wala index `(0 + 3) / 2` hai, yaani `1`. Left indexes `0` aur `1` hain, values `5, 1`. Right indexes `2` aur `3` hain, values `4, 2`. Left phir do single slots mein bikhar jaata hai, phir `1, 5` ban ke wapas aata hai. Right `2, 4` ban ke wapas aata hai. Phir in dono ka merge poori list `1, 2, 4, 5` banata hai.

`(l + r) / 2` is file mein seedha likha hai. Indexes chhote hain, sum `int` mein fit hai. Bahut bade indexes pe `l + r` overflow kar sakta hai. Binary search wala chapter beech nikalne ka safer hisaab dikhayega: `l + (r - l) / 2`. Yahan sample chhota hai, isliye yeh line kaafi hai. Bade index pe us safer form ki aadat le aana. Galat beech range ko bigaad deta hai.

Gehraai yahan `n` nahi hai. Har call range ko lagbhag aadha karti hai. Frames ka dher `log n` ke kareeb hai. `fact` har call pe sirf ek ghatata tha, isliye gehraai `n` thi. Merge ki recursion stack usse chhoti hai. Yeh bhi recursion hai. Shrink ka size alag hai.

### 2.2 Merge two halves

Do pointers hain. `i` left hisse pe chalta hai. `j` right hisse pe. `tmp[k]` un dono heads mein se chhote ko leta hai. Barabar pe code left ko leta hai, kyunki condition `a[i] <= a[j]` hai. Phir jis pointer ka number chala gaya, woh aage badhta hai.

Ek hissa khatam ho to doosre ka bacha hua hissa seedha copy ho jaata hai. Woh hissa pehle se sorted hai. Use dobara compare karne ki zaroorat nahi. Bas order mein utha lo. Phir `tmp` ki us range ko wapas `a` mein likho. Caller `a` dekhta hai, `tmp` nahi. Scratch pad ant mein asli array mein aana chahiye.

`5` aur `1` mil ke `1, 5` ho chuke hain. `4` aur `2` mil ke `2, 4` ho chuke hain. Ab poora merge: `1` aur `2` mein se `1`. Phir `5` aur `2` mein se `2`. Phir `5` aur `4` mein se `4`. Left mein `5` bachta hai. Result `1, 2, 4, 5`. Program `a[0]` aur `a[3]` print karta hai. `1` aur `5`. Beech ke `2` aur `4` sahi hain. Woh print nahi hote.

```text
while both halves have items, take the smaller head
copy what is left in the other half
write tmp back into a
```

`tmp` kyun chahiye? Dono hisse `a` ke andar hi rehte hain. Chhota number seedha `a` mein likhoge to koi aisi value mit sakti hai jo doosre hisse ko abhi chahiye. Alag tray pe merged line likhna saaf hai. Phir ek loop use wapas copy karta hai. Extra space `O(n)` hai, kyunki `tmp` har element ke liye ek slot rakhta hai. In-place merge mushkil hai. Is chapter mein woh nahi hai. Saaf tarika pehle seekho.

Time ka shape bubble se alag hai, aur iska naam `O(n log n)` hai. `n log n` do hisson ka product hai. Pehla hissa `n`: har level pe lagbhag saare elements ek baar copy hote hain. Doosra hissa `log n`: list ko aadha karte jao to kitni baar aadha hoga jab tak ek element na bache. `log2(4)` hai `2`. `log2(8)` hai `3`. `log2(1024)` hai `10`.

Sample `5, 1, 4, 2` pe ungli se gin lo. Sabse neeche level pe chaar single elements hain, copy lagbhag `4`. Uske upar do pairs merge hote hain, `1, 5` aur `2, 4`, phir se lagbhag `4` copies. Sabse upar ek merge poori line `1, 2, 4, 5` likhta hai, phir `4` copies. Teen baar `n` jaisa kaam, aur useful split levels `2` hain kyunki `n = 4`. Bade `n` pe levels `log2(n)` rehte hain aur har level `n` rehta hai. Product `n * log2(n)` hai. `n = 1024` pe yeh lagbhag `1024 * 10` hai. Bubble wahan `1024 * 1024` ke kareeb hai. Fark bada hai. Chaar elements pe `16` aur `8` paas paas dikhte hain, isliye clock mat dekho.

Yeh best, average, aur worst teeno pe same shape hai. Merge hamesha aadha kaatta hai, data sorted ho ya ulta. Quick sort ka worst alag hai. Merge ka extra space `tmp` ki wajah se `O(n)` hai, aur recursion stack `O(log n)` hai kyunki gehrai aadha hone se aati hai.

```java MergeSortDemo.java run
public class MergeSortDemo {
    static void merge(int[] a, int l, int m, int r, int[] tmp) {
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= m) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        for (int t = l; t <= r; t++) a[t] = tmp[t];
    }
    static void sort(int[] a, int l, int r, int[] tmp) {
        if (l >= r) return;
        int m = (l + r) / 2;
        sort(a, l, m, tmp);
        sort(a, m + 1, r, tmp);
        merge(a, l, m, r, tmp);
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {5, 1, 4, 2};
        sort(a, 0, a.length - 1, new int[a.length]);
        System.out.println(a[0]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
5
```

`5, 1, 4, 2` sort hone ke baad `1, 2, 4, 5` hai. Pehli line pehla slot hai. Doosri line aakhri slot hai. `a[1]` hai `2`. `a[2]` hai `4`. Dono output mein nahi hain.

## 3. The library

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: roz ki price row ke liye library sort call kare, aur bubble ko seekhne ke sample tak rakhe.
en: Google Maps calls a library sort for an everyday price row and keep bubble sort for a learning sample. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Library sort
subtitle: Jaise Google Maps Arrays.sort se price row seedhi kare
nodes: 9 | 2 | 7
captions: raw | raw | raw
pill: ok | one call
step: 1. Import | java.util.Arrays ke bina compile nahi | focus: 0
step: 2. Ek call | Arrays.sort wahi array badalta hai | focus: 1
step: 1. Order | Pehla 2, beech 7, aakhri 9 | focus: 0
step: 3. 7 | "Library sort" mein 7 aakhri stop hai, 2 ke baad. Neeche likha "raw" batata hai ki is stop pe kya dekhna hai: 7 ka matlab yahan raw hai. | focus: 2
:::

Apna sort samajhne ke liye hai. Roz ka code library ko bulata hai. Java ke paas `Arrays.sort` hai.

### 3.1 Arrays.sort

:::steps
title: Arrays.sort
subtitle: Jaise Arrays.sort ko chhote example se trace karo
nodes: Arrays | java.util | System | String
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Arrays | aur se aate hain, isliye unka import nahi likhte. | focus: 0
step: 2. java.util | Woh line file ki pehli line hai. | focus: 1
step: 3. System | Use hataoge to class compile nahi hogi. | focus: 2
step: 4. String | Beech mein khali line nahi hai is file mein. | focus: 3
:::

`Arrays` package `java.util` mein hai. `System` aur `String` `java.lang` se aate hain, isliye unka import nahi likhte. `Arrays` ke liye `import java.util.Arrays;` zaroori hai. Woh line file ki pehli line hai. Use hataoge to class compile nahi hogi. Beech mein khali line nahi hai is file mein. Import ke turant baad class hai. Use "saaf" karte hue khali line mat ghusa dena jab tak aap jaan ke format na kar rahe ho. Yahan program waisa hi hai jaise file mein hai.

`Arrays.sort(a)` wahi array badalta hai. Naya array return nahi hota. `{9, 2, 7}` ke baad order `2, 7, 9` hai. `a[0]` hai `2`. `a[2]` hai `9`. Beech ka `7` print nahi hota. Method call ke baad hi print hai. Sort se pehle print karoge to purana order dikhega.

Andar kaun sa algorithm hai, yeh JDK ke version ka detail hai. `int` array pe yeh ek tez library sort hai. Object array pe Java alag raasta use karti hai. Naam yaad rakhna is chapter ka target nahi hai. Target yeh hai: ek call, poora array, badhta order. Aap nested loops nahi likhte. Aap `tmp` nahi banate. Library woh sambhalti hai.

```java BuiltInSort.java run
import java.util.Arrays;
public class BuiltInSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {9, 2, 7};
        Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
9
```

`9, 2, 7` sort hone ke baad `2, 7, 9` hai. Pehli line sabse chhota hai. Doosri line sabse bada hai. Index `1` ki value `7` hai. Use trace mein rakho.

### 3.2 When to write your own

Service ka code `int` array ko sort karna chahe to `Arrays.sort` likho. Bubble wahan mat chipkao. Aap dekh chuke ho ki bubble `O(n^2)` hai. Library is shape se behtar hai, aur edge cases pe woh aapke haath se zyada tested hai. Interview mein bhi, jab tak koi na kahe "library mat use karna", tab tak `Arrays.sort` adult jawab hai.

Apna sort tab likho jab aap seekh rahe ho, ya jab interviewer bubble ya merge ka trace maange. Tab library se kaam chhup jaata hai. Apna sort tab bhi likho jab data array of `int` na ho. Linked structure, ya koi aisa order jo seedha `sort` ko na bataya ja sake. Comparator baad mein aayega. Abhi itna kaafi hai: plain `int` array, production, library.

Bubble ko "galat" mat kehna. Use "seekhne ka sort" kehna. Merge ko "samajhne ka tez sort" kehna. `Arrays.sort` ko "kaam wala sort" kehna. Teenon ka maqsad alag hai. Ek file mein teeno ko ek hi sawal pe mat lada dena.

> Yaad rakho: bubble padosi swap karta hai aur tail ko chhod deta hai. Merge do sorted hisse jodta hai, isliye `tmp` chahiye. Kaam ke `int` array pe `Arrays.sort` likho.

Chaar numbers ka trace band karo tab hi jab beech ke chhupe slots bhi sahi hon. Output ki kam lines aapko aadha sort na dikha dein.

## 4. Quick sort

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: delivery time ki list ko ek pivot ke around chhote aur bade hisson mein baant hai.
en: Zomato splits a list of delivery times around one pivot into a smaller side and a larger side. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Pivot then two sides
subtitle: Jaise Zomato ek delivery time ke around list baante
nodes: 5,1,4,2,8 | Pivot 8 | 1,2,4,5,8
captions: mixed | last element | sorted
pill: ok | average n log n
step: 1. Mixed row | 5, 1, 4, 2, 8 abhi order mein nahi hai | focus: 0
step: 2. Pivot | Aakhri element 8 apni final jagah pe jaata hai | focus: 1
step: 3. Sorted | Pehla 1, beech 4, aakhri 8 | focus: 2
:::

Quick sort ek element ko uski final jagah pe pahunchata hai, aur baaki list ko do hisse mein baant deta hai. Jo pivot se chhote ya barabar hain, woh left mein jaate hain. Jo bade hain, woh right mein rehte hain. Phir wahi kaam dono hisse pe chalta hai. Bubble har padosi ko baar baar dekhta hai. Quick sort har round mein ek pivot ko settle karta hai.

### 4.1 Partition

:::steps
title: Partition
subtitle: Jaise Partition ko chhote example se trace karo
nodes: 5, 1, 4, 2, 8 | 8 | i | j
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 5, 1, 4, 2, 8 | Is file ka pivot range ka aakhri element hai. | focus: 0
step: 2. 8 | bhi left se pivot se ek pehle tak chalta hai. | focus: 1
step: 3. i | Jab pivot se chhota ya barabar ho, use wali jagah se swap karo aur aage badhao. | focus: 2
step: 4. j | Ant mein pivot ko pe swap karo. | focus: 3
:::

Is file ka pivot range ka aakhri element hai. Sample `5, 1, 4, 2, 8` hai. Pehli call ka pivot `8` hai. `i` left se chalta hai. `j` bhi left se pivot se ek pehle tak chalta hai. Jab `a[j]` pivot se chhota ya barabar ho, use `i` wali jagah se swap karo aur `i` aage badhao. Ant mein pivot ko `i` pe swap karo. Ab pivot ki left har value chhoti ya barabar hai, aur right har value badi hai. `8` pehle se sabse bada hai, isliye woh ant pe hi settle hota hai. Phir left hissa `5, 1, 4, 2` sort hota hai.

Doosri useful call left pe hoti hai. Numbers chhote padte hain aur swap hote hain. Program poora sorted array print nahi karta. Woh `a[0]`, `a[2]`, aur `a[4]` print karta hai. Sorted line `1, 2, 4, 5, 8` hai, isliye teeno lines `1`, `4`, aur `8` hain. Chhupe `2` aur `5` trace mein rakho. Agar woh galat hon to beech ke print ke bina bhi sort adhoora hai.

Barabar values left mein jaati hain, kyunki condition `<=` hai. Do same numbers ka order palat sakta hai. Is sort ko stable mat kehna. Stable ka matlab barabar keys apna purana order na toden. Interview mein yeh farq bolo. `Arrays.sort` objects pe alag promise rakhta hai. Yeh haath ka quick sort woh promise nahi deta.

### 4.2 Average and the worst case

:::steps
title: Average and the worst case
subtitle: Jaise Average and the worst case ko chhote example se trace karo
nodes: n | log n | O(n log n) | 1, 2, 3, 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. n | Average case tab hai jab pivot list ko lagbhag aadha kaat de. | focus: 0
step: 2. log n | Har level pe lagbhag comparisons hote hain, kyunki har element ek baar pivot se milta hai. | focus: 1
step: 3. O(n log n) | Levels ke kareeb hote hain, kyunki hissa aadha hota jaata hai. | focus: 2
step: 4. 1, 2, 3, 4 | Yahi woh number hai jo sorting card quick sort se maangta hai. | focus: 3
:::

Average case tab hai jab pivot list ko lagbhag aadha kaat de. Har level pe lagbhag `n` comparisons hote hain, kyunki har element ek baar pivot se milta hai. Levels `log n` ke kareeb hote hain, kyunki hissa aadha hota jaata hai. Time `O(n log n)` hai. Yahi woh number hai jo sorting card quick sort se maangta hai. Yeh promise har input pe nahi hai. Yeh achhe pivot ka promise hai.

Worst case tab hai jab pivot hamesha sabse chhota ya sabse bada reh jaaye. Already sorted `1, 2, 3, 4` pe aakhri element `4` pivot hai. Teeno bache numbers usse chhote hain, isliye left mein teen elements jaate hain aur right khali rehti hai. Agli call `1, 2, 3` pe wahi hota hai. Comparisons `3 + 2 + 1` hain, yaani `6`. Formula `n * (n - 1) / 2` hai. Yeh `O(n^2)` hai, bubble jaisa shape. Mixed `3, 1, 4, 2` pe program `4` comparisons ginata hai. Chhoti list pe farq chhota hai. Hazaar sorted numbers pe last-pivot quick sort bubble jitna dheema padta hai.

Extra space recursion stack hai. Achhe pivot pe gehrai `O(log n)` hai. Worst pe gehrai `O(n)` hai, kyunki har call sirf ek element hataati hai. `tmp` array nahi banta. Is hisaab se quick sort merge se kam extra memory maangta hai, jab tak stack worst case mein na jaaye. Random pivot, ya pehle array ko shuffle karna, worst case ko roz ke input pe rare bana deta hai. Is file mein shuffle nahi hai, taaki aap worst case ki ginti khud dekh sako.

```java QuickSortDemo.java run
public class QuickSortDemo {
    static int compares;
    static void sort(int[] a, int l, int r) {
        if (l >= r) return;
        int pivot = a[r];
        int i = l;
        for (int j = l; j < r; j++) {
            compares++;
            if (a[j] <= pivot) {
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
                i++;
            }
        }
        int t = a[i];
        a[i] = a[r];
        a[r] = t;
        sort(a, l, i - 1);
        sort(a, i + 1, r);
    }
    static int run(int[] src) {
        compares = 0;
        int[] a = src.clone();
        sort(a, 0, a.length - 1);
        return compares;
    }
    public static void main(String[] args) {
        // last element is the pivot; count compares on two shapes
        int[] mixed = {5, 1, 4, 2, 8};
        sort(mixed, 0, mixed.length - 1);
        System.out.println(mixed[0] + " " + mixed[2] + " " + mixed[4]);
        System.out.println(run(new int[]{1, 2, 3, 4}));
        System.out.println(run(new int[]{3, 1, 4, 2}));
    }
}
```

**Expected output**

```output
1 4 8
6
4
```

Pehli line sorted sample ke teen slots hain. Doosri line sorted input ki `6` comparisons hain, worst shape. Teesri line mixed input ki `4` comparisons hain. `run` copy pe kaam karta hai, isliye pehli array ki ginti teesri line mein nahi milti. `compares` static hai. `run` use har call se pehle zero karti hai. Bina zero ke doosri ginti pehli ke upar jud jaati.

> Yaad rakho: average `O(n log n)` hai jab pivot aadha kaate. Worst `O(n^2)` hai jab pivot har baar kinare pe settle ho, jaise sorted input aur last pivot. Space stack ki gehrai hai, average `O(log n)`, worst `O(n)`.

## Complexity

Bubble har pass mein sabse bada number ant pe pahunchata hai. Do loops hain, time `O(n^2)`, space `O(1)`. Already sorted input pe bhi yeh code poori `n^2` comparisons karta hai, kyunki early stop is file mein nahi hai. Early stop best case ko `O(n)` bana sakta hai. Worst phir bhi `O(n^2)` rehta hai.

Merge sort hamesha aadha kaatta hai. `5, 1, 4, 2` pe pehla level chaar elements copy karta hai, doosra level phir chaar. `log2(4)` hai `2`. Har level `n` kaam, levels `log n`, time `O(n log n)`. Yeh best, average, aur worst teeno pe hai, kyunki split data pe depend nahi karta. Space `tmp` ki `O(n)` hai, stack `O(log n)`.

Quick sort average `O(n log n)` hai jab pivot aadha kaate. Worst `O(n^2)` hai jab pivot kinare pe rahe, jaise sorted `1, 2, 3, 4` aur last pivot, comparisons `6`. Stack average `O(log n)`, worst `O(n)`. `Arrays.sort` library hai. Roz ke `int` array pe wahi likho.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Bubble sort | `O(n^2)` | `O(1)` | Do loops. Tail chhoti hoti hai par shape `n^2` rehta hai. |
| Merge sort | `O(n log n)` | `O(n)` | Har level `n` copy, `log n` levels. Best bhi yahi hai. |
| Quick sort average | `O(n log n)` | `O(log n)` | Achha pivot aadha kaatta hai. Space stack hai, `tmp` nahi. |
| Quick sort worst | `O(n^2)` | `O(n)` | Last pivot aur sorted input. Har call ek hi element hatati hai. |
| Arrays.sort on ints | `library` | `library` | Apna bubble mat chipkao. Object sort ka stable promise alag hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Sort Colors](https://leetcode.com/problems/sort-colors/). Teen pointers `O(n)` time `O(1)` space. Sirf `0, 1, 2`.

:::answer
**Jawab:** `0, 0, 1, 1, 2, 2`.

`lo` agla `0` rakhta hai, `hi` agla `2`, `mid` beech mein chalta hai. `2` dikhe to `hi` se swap, `mid` wahin ruko kyunki naya value abhi dekha nahi. `0` dikhe to `lo` se swap aur dono aage. `1` pe sirf `mid` aage. Ek walk, teen pointers. Sirf `0, 1, 2` ka wada hai.

```java Dsa05I1.java run
public class Dsa05I1 {
    public static void main(String[] args) {
        // lo holds the next 0, hi holds the next 2, mid walks
        int[] a = {2, 0, 2, 1, 1, 0};
        int lo = 0;
        int mid = 0;
        int hi = a.length - 1;
        while (mid <= hi) {
            if (a[mid] == 0) {
                int t = a[lo];
                a[lo] = a[mid];
                a[mid] = t;
                lo++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;
            } else {
                int t = a[hi];
                a[hi] = a[mid];
                a[mid] = t;
                hi--;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
0
0
1
1
2
2
```

**Time and space:** Ek walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali array pe loop nahi chalta. Ek value wahi rehti hai. `0` aur `2` ke beech `1` already sorted ho to `mid` sirf aage badhta hai.
:::

2. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/). Peeche se merge `O(m + n)` time `O(1)` extra. Aage se likhoge to value mit ti hai.

:::answer
**Jawab:** `1, 2, 2, 3, 5, 6`.

`nums1` ke peeche khaali slots hain. `i` `3` pe hai, `j` `6` pe, likhne ki jagah index `5`. Pehle `6`, phir `5`, phir `3`, phir `2` (left wala, barabar pe left), phir doosra `2`, phir `1`. Aage se likhoge to `nums1` ka zinda number zero se overwrite ho jaata. Peeche se likhna `O(1)` extra rakhta hai.

```java Dsa05I2.java run
public class Dsa05I2 {
    public static void main(String[] args) {
        // fill from the back so a live value is not overwritten
        int[] a = {1, 2, 3, 0, 0, 0};
        int[] b = {2, 5, 6};
        int i = 2;
        int j = 2;
        int k = 5;
        while (j >= 0) {
            if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];
            else a[k--] = b[j--];
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
2
2
3
5
6
```

**Time and space:** Merge `O(m + n)` time aur `O(1)` extra space hai.

**Edges:** Ek side khali ho to doosri seedha copy hoti hai. Dono khali pe kuch nahi. Barabar values pe left wala pehle aata hai.
:::

3. [Kth Largest Element](https://leetcode.com/problems/kth-largest-element-in-an-array/). Poora sort `O(n log n)`. Quick-select average `O(n)`, worst `O(n^2)`.

:::answer
**Jawab:** doosra sabse bada `5` hai.

Sort ke baad `1, 2, 3, 4, 5, 6`. `n - k = 4`, slot `5`. Poora sort `O(n log n)` hai. Quick-select average `O(n)` hai, worst `O(n^2)` jab pivot har baar kinare pe gire. Chhote sample pe sort seedha hai. Bade `n` pe select tab socho jab poora order nahi chahiye.

```java Dsa05I3.java run
public class Dsa05I3 {
    public static void main(String[] args) {
        // full sort, then the slot n-k
        int[] a = {3, 2, 1, 5, 6, 4};
        int k = 2;
        java.util.Arrays.sort(a);
        System.out.println(a[a.length - k]);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** Yeh demo `O(n log n)` time aur `O(1)` extra space library sort ke saath hai. Quick-select average `O(n)` time hai.

**Edges:** `k = 1` sabse bada element hai. `k = n` sabse chhota. Ek element wahi jawab hai. Duplicates ho to unhe alag rank mat samajhna jab tak sawal distinct na kahe.
:::

4. [Largest Number](https://leetcode.com/problems/largest-number/). Custom order se sort. `0` ki kai copies ek hi `0` print karen.

:::answer
**Jawab:** `"210"`.

`10` aur `2` ko number ki tarah sort karoge to `2` phir `10`, ya ulta `10` phir `2` jo `"102"` hai. Join compare karo: `"210"` bada hai `"102"` se, isliye `2` pehle. Kai zeros ka input `"00"` nahi, ek `"0"` hona chahiye, warna leading zeros number ko badal dete hain.

```java Dsa05I4.java run
public class Dsa05I4 {
    public static void main(String[] args) {
        // compare the two joins, not the numbers alone
        String[] parts = {"10", "2"};
        java.util.Arrays.sort(parts, (p, q) -> (q + p).compareTo(p + q));
        StringBuilder out = new StringBuilder();
        for (String p : parts) out.append(p);
        System.out.println(out);
    }
}
```

**Expected output**

```output
210
```

**Time and space:** Sort `O(n log n)` comparisons hai, har comparison strings ki lambai jitni. Space sort ke hisaab se.

**Edges:** Ek number wahi string hai. Sab zero ho to ek `0` print karo. `[0, 0]` ko `00` mat chhodna.
:::

5. [Meeting Rooms](https://leetcode.com/problems/meeting-rooms/). Start time se sort `O(n log n)`, phir ek walk. Overlap pichhle end se.

:::answer
**Jawab:** `false`. Do meetings overlap karti hain.

Start se sort ke baad bhi `[0, 30]` pehle hai. Agli meeting `5` pe shuru hoti hai, aur `5 < 30`, pichhla end abhi khatam nahi hua. Ek overlap kaafi hai. Sort `O(n log n)`, phir ek walk. Overlap pichhle end se compare hota hai, kisi door wali meeting se nahi.

```java Dsa05I5.java run
public class Dsa05I5 {
    public static void main(String[] args) {
        // after sorting by start, compare each start with the previous end
        int[][] rooms = {{0, 30}, {5, 10}, {15, 20}};
        java.util.Arrays.sort(rooms, (p, q) -> Integer.compare(p[0], q[0]));
        boolean ok = true;
        for (int i = 1; i < rooms.length; i++) {
            if (rooms[i][0] < rooms[i - 1][1]) ok = false;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
false
```

**Time and space:** Sort `O(n log n)` time hai, walk `O(n)` time, extra space sort ke hisaab se `O(1)` ya `O(n)`.

**Edges:** Ek meeting hamesha `true`. Khali list `true`. Chhune wale ends, `end == next start`, overlap nahi maane jaate is rule mein. Unsorted input pe pehle sort zaroori hai.
:::

6. [Sort List](https://leetcode.com/problems/sort-list/). Linked list pe merge sort `O(n log n)`. Random index nahi hota.

:::answer
**Jawab:** `1, 2, 3, 4`.

List `4 → 2 → 1 → 3`. Random index nahi hota, isliye slow aur fast pointer se aadha todo. Left `4 → 2`, right `1 → 3`. Dono ko sort karke merge: chhota head uthao. Ant `1 → 2 → 3 → 4`. Array wala merge yahan seedha index se nahi likh sakte.

```java Dsa05I6.java run
public class Dsa05I6 {
    static class Node {
        int v;
        Node next;
        Node(int v, Node next) {
            this.v = v;
            this.next = next;
        }
    }
    static Node merge(Node a, Node b) {
        Node dummy = new Node(0, null);
        Node t = dummy;
        while (a != null && b != null) {
            if (a.v <= b.v) {
                t.next = a;
                a = a.next;
            } else {
                t.next = b;
                b = b.next;
            }
            t = t.next;
        }
        t.next = a != null ? a : b;
        return dummy.next;
    }
    static Node sort(Node head) {
        if (head == null || head.next == null) return head;
        Node slow = head;
        Node fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node right = slow.next;
        slow.next = null;
        return merge(sort(head), sort(right));
    }
    public static void main(String[] args) {
        // split by walking, there is no random index
        Node head = sort(new Node(4, new Node(2, new Node(1, new Node(3, null)))));
        while (head != null) {
            System.out.println(head.v);
            head = head.next;
        }
    }
}
```

**Expected output**

```output
1
2
3
4
```

**Time and space:** Merge sort `O(n log n)` time aur `O(log n)` stack space hai, merge ke nodes alag se `O(1)` extra ho sakte hain jab links hilte hain.

**Edges:** Khali list aur ek node base hain. Do nodes ek split mein ek-ek ho jaate hain. Duplicates `<=` pe left pehle rehte hain.
:::

7. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/). Count sort tab jab range chhoti ho. Warna library sort.

:::answer
**Jawab:** `3, 2, 2, 1`.

`arr2` order `3` phir `2` maangta hai. Counts: `1` ek baar, `2` do baar, `3` ek baar. Pehle `3`, phir dono `2`. Bacha `1` order list mein nahi tha, ant mein chhota-se-bada. Range chhoti ho to count array seedha hai. Range badi ho to library sort aur custom rank.

```java Dsa05I7.java run
public class Dsa05I7 {
    public static void main(String[] args) {
        // count the small range, then emit in the given order
        int[] a = {2, 1, 2, 3};
        int[] order = {3, 2};
        int[] count = new int[4];
        for (int x : a) count[x]++;
        java.util.List<Integer> out = new java.util.ArrayList<>();
        for (int x : order) {
            while (count[x] > 0) {
                out.add(x);
                count[x]--;
            }
        }
        for (int v = 0; v < count.length; v++) {
            while (count[v] > 0) {
                out.add(v);
                count[v]--;
            }
        }
        for (int x : out) System.out.println(x);
    }
}
```

**Expected output**

```output
3
2
2
1
```

**Time and space:** Count `O(n + k)` time aur `O(k)` space hai, `k` value range.

**Edges:** Khali `arr1` khali output. `arr2` mein na ho to bache numbers sorted tail mein jaate hain. Duplicates count jitni baar emit hote hain.
:::
## Summary

- **1. Bubble sort.** Baaki list ki chinta is `if` ko nahi hai.
- **2. Merge sort.** Merge sort padosi ko baar baar nahi khinchta.
- **3. The library.**
- **4. Quick sort.** Quick sort ek element ko uski final jagah pe pahunchata hai, aur baaki list ko do hisse mein baant deta hai.
- bubble padosi swap karta hai aur tail ko chhod deta hai. Merge do sorted hisse jodta hai, isliye `tmp` chahiye. Kaam ke `int` array pe `Arrays.sort` likho.
- average `O(n log n)` hai jab pivot aadha kaate. Worst `O(n^2)` hai jab pivot har baar kinare pe settle ho, jaise sorted input aur last pivot. Space stack ki gehrai hai, average `O(log n)`, worst `O(n)`.
## Practice Questions

1. `4, 1, 3, 2` ke pehle pass ke baad array kya hai? `4` aakhri slot pe kyun pahunchta hai?

:::answer
**Jawab:** pehle pass ke baad line `1, 3, 2, 4` hai. `4` aakhri slot pe padosi swaps se pahunchta hai.

`j = 0`: `4 > 1`, swap, line `1, 4, 3, 2`. `j = 1`: `4 > 3`, swap, line `1, 3, 4, 2`. `j = 2`: `4 > 2`, swap, line `1, 3, 2, 4`. `4` ek lambi kood nahi karta. Har baar woh apne right padosi se badalta hai, aur teen swaps ke baad end pe tik jaata hai.

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 4 to the end
        int[] a = {4, 1, 3, 2};
        for (int j = 0; j < a.length - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
2
4
```

**Time and space:** Ek pass `O(n)` time aur `O(1)` space hai. Poora bubble `O(n^2)` time hai.

**Edges:** Pehle se sorted line pe pehla pass koi swap nahi karta. Ek element pe inner pairs hain hi nahi. Duplicates `>` pe nahi badalte.
:::

2. Inner loop `a.length - 1 - i` tak kyun hai? `- i` hata do to sort galat hoga ya sirf slow?

:::answer
**Jawab:** `- i` hataane se sort galat nahi hota, sirf slow hota hai. Bound wale checks `6` hain, bina bound `12`. Dono ka ant `1 ... 4` hai.

`length - 1` isliye hai kyunki `j` aur `j + 1` dono padhne hain. `j` aakhri index tak jaaye to `j + 1` bahar hai. `- i` isliye hai kyunki `i` passes ke baad utne bade numbers tail mein baith chuke hain. Unhe dobara compare karoge to `>` false rehta hai, order wahi rehta hai, checks badh jaate hain. `6` se `12` yahin dikhta hai. Shape phir bhi square hai.

```java Dsa05Q2.java run
public class Dsa05Q2 {
    static int checks(int[] a, boolean skipTail) {
        int seen = 0;
        for (int i = 0; i < a.length; i++) {
            int limit = skipTail ? a.length - 1 - i : a.length - 1;
            for (int j = 0; j < limit; j++) {
                seen++;
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        return seen;
    }
    public static void main(String[] args) {
        // both finish sorted; the tail bound only cuts checks
        int[] withBound = {4, 1, 3, 2};
        int[] noBound = {4, 1, 3, 2};
        System.out.println(checks(withBound, true));
        System.out.println(checks(noBound, false));
        System.out.println(withBound[0]);
        System.out.println(withBound[3]);
        System.out.println(noBound[0]);
        System.out.println(noBound[3]);
    }
}
```

**Expected output**

```output
6
12
1
4
1
4
```

**Time and space:** Dono versions `O(n^2)` time aur `O(1)` space hain.

**Edges:** Ek element pe dono limits `0` hain, koi check nahi. Sorted input pe bhi checks utne hi rehte hain, swaps nahi hote. Duplicates swap nahi maangte.
:::

3. Merge `l >= r` pe kyun return karta hai? Ek element ko sort karne ko kya bacha hai?

:::answer
**Jawab:** `l >= r` pe return isliye hai kyunki ek index, ya khali range, todne layak nahi. Ek element mein sort karne ko kuch nahi bachta.

`l = 2, r = 2` ek hi slot hai. Woh pehle se order mein hai. Aadha karoge to range chhoti nahi hoti aur stack girti hai. `l = 0, r = 3` chaar slots hain, beech `1` pe todo, left `0..1` aur right `2..3`. Base line wahi rukna hai jo recursion ko ek element pe rokta hai.

```java Dsa05Q3.java run
public class Dsa05Q3 {
    static String decide(int l, int r) {
        if (l >= r) return "stop";
        return "split";
    }
    public static void main(String[] args) {
        // one index has nothing left to split
        System.out.println(decide(2, 2));
        System.out.println(decide(0, 3));
    }
}
```

**Expected output**

```output
stop
split
```

**Time and space:** Base check `O(1)` time aur `O(1)` space hai. Poora merge sort `O(n log n)` time aur `O(n)` extra space hai.

**Edges:** Khali range `l > r` bhi yahin rukti hai. Ek element sorted maana jaata hai. Do elements ek split ke baad do base calls ban jaate hain.
:::

4. `1, 5` aur `2, 4` ko merge karo to poori line kya banegi? `a[1]` output mein kyun nahi hai?

:::answer
**Jawab:** poori line `1, 2, 4, 5` hai. `a[1]` `2` hai. Chapter ka print sirf pehla aur aakhri slot dikhata hai, isliye `2` un do lines mein nahi aata.

Heads: `1` aur `2` mein se `1`. Phir `5` aur `2` mein se `2`. Phir `5` aur `4` mein se `4`. Left mein `5` bachta hai. Line `1, 2, 4, 5`. Index `1` ki value `2` line ke andar hai. Lesson `a[0]` aur `a[3]` print karta hai, yaani `1` aur `5`. Beech chhupa rehta hai, delete nahi hota.

```java Dsa05Q4.java run
public class Dsa05Q4 {
    public static void main(String[] args) {
        // smaller head each time: 1, then 2, then 4, then 5
        int[] left = {1, 5};
        int[] right = {2, 4};
        int[] tmp = new int[4];
        int i = 0;
        int j = 0;
        int k = 0;
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) tmp[k++] = left[i++];
            else tmp[k++] = right[j++];
        }
        while (i < left.length) tmp[k++] = left[i++];
        while (j < right.length) tmp[k++] = right[j++];
        for (int x : tmp) System.out.println(x);
    }
}
```

**Expected output**

```output
1
2
4
5
```

**Time and space:** Do sorted hisse jodna `O(n)` time aur `O(n)` extra space hai `tmp` ki wajah se.

**Edges:** Ek hissa khali ho to doosra seedha copy ho jaata hai. Barabar heads pe left wala pehle jaata hai, duplicates ka order wahin se stable rehta hai. Ek element wahi element hai.
:::

5. `tmp` hata kar seedha `a` mein likhna kyun khatarnak hai?

:::answer
**Jawab:** `2` mit jaata hai, jo left half ko abhi chahiye.

Array `2, 4 | 1, 3`. Pehla chhota head right ka `1` hai. Use seedha index `0` pe likhoge to wahan pada `2` gayab ho jaata hai. Left half ko `2` baad mein likhna tha. Ab slot `1` pe `4` pada hai, `2` kahin nahi. `tmp` merged line alag tray pe likhta hai, phir poori range wapas `a` mein aati hai. Seedha `a` mein likhna us value ko mita sakta hai jo doosra half abhi padhna chahta hai.

```java Dsa05Q5.java run
public class Dsa05Q5 {
    public static void main(String[] args) {
        // writing the right head into index 0 erases 2
        int[] a = {2, 4, 1, 3};
        int stillNeeded = a[0];
        int incoming = a[2];
        a[0] = incoming;
        System.out.println(stillNeeded);
        System.out.println(a[0]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
2
1
4
```

**Time and space:** Safe merge `O(n)` time aur `O(n)` extra space hai.

**Edges:** Ek element pe merge likhta hi nahi. Dono halves ek-ek hon aur right chhota ho to left ka akela number pehli likhai mein mit sakta hai.
:::

6. Roz ke backend code mein bubble kyun nahi likhte, aur `import` `Arrays` pe kyun zaroori hai?

:::answer
**Jawab:** roz ke backend mein bubble isliye nahi likhte kyunki woh `O(n^2)` hai. `import` isliye zaroori hai kyunki `Arrays` `java.util` mein hai.

`{9, 2, 7}` library sort ke baad `2, 7, 9` hai. `System` aur `String` `java.lang` se aate hain, unka import nahi likhte. `Arrays.sort` likhoge to file ke upar `import java.util.Arrays;` chahiye, warna compile nahi hota. Yahan poora naam `java.util.Arrays` likha hai, isliye alag import line nahi. Hazaar numbers pe bubble padosi swaps mein atak jaata hai. Library ka int sort wahi kaam tez karta hai.

```java Dsa05Q6.java run
public class Dsa05Q6 {
    public static void main(String[] args) {
        // library sort, name qualified so this file has no import line
        int[] a = {9, 2, 7};
        java.util.Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
7
9
```

**Time and space:** Library int sort `O(n log n)` time hai. Extra space library ke andar hai, caller ke bubble jaisa `O(1)` swap nahi dikhta.

**Edges:** Khali array pe sort kuch nahi karta. Ek element wahi rehta hai. Duplicates order mein reh jaate hain. Pehle se sorted input bhi safe hai.
:::

## Assignment

`SortPractice.java` likho. Array `{3, 1, 2}` pe bubble sort chalao, padosi swap ke saath, aur tail wala inner bound ke saath. Teen slots teen lines pe print karo. Order `1`, phir `2`, phir `3` hona chahiye.

Uske baad ek alag array `{8, 8, 1}` banao. Uspe `Arrays.sort` chalao. Pehla slot aur aakhri slot print karo. Lines `1` aur `8` honi chahiye. Do `8` ka order aapas mein same reh sakta hai. Unhe alag karne ki zaroorat nahi. Import likhna mat bhoolna.

File ka naam aur public class same rakho. Merge ko is assignment mein mat likhna. Bubble ek baar haath se, library ek baar call se. Dono ke beech farak comment ki ek line mein likho: kaun sa seekhne ke liye hai, kaun sa kaam ke liye.

```text
1
2
3
1
8
```

## Q&A

:::qa
Bubble sort ko O(n^2) kyun kehte hain jab tail har pass chhoti ho jaati hai?
---
Tail ki bachat constant ko aur chhote terms ko chhuti hai. Comparisons phir bhi lagbhag `n + (n - 1) + ... + 1` hain. Is jod ka bada term `n^2` hai. Complexity chapter ne yahi kaha tha: sabse tez badhne wala term naam ban jaata hai.

Chaar elements pe yeh chhota lagta hai. Hazaar elements pe comparisons lakh ke aas-paas pahunchte hain. Tail ko chhodna samajh ka hissa hai. Woh square ko line nahi bana deta. Isliye bade data pe bubble pehli choice nahi hai.
:::

:::qa
Merge sort recursion chapter se kaise judta hai?
---
`sort` khud ko do chhoti ranges pe bulata hai. Base case `l >= r` hai, jahan aur todne ko kuch nahi. Har call ko bharosa hai ki chhoti range sorted wapas aayegi. Phir woh do ranges ko merge karke apna jawab banati hai. Yeh wahi "chhota sawal, phir jodo" hai.

Farq shrink ka hai. Factorial ek se ghatata hai. Merge aadha karta hai. Stack ki gehraai isliye `log n` ke kareeb rehti hai, `n` frames nahi. Base case yahan bhi zaroori hai. Use hataoge to range kabhi rukegi nahi.
:::

:::qa
Barabar elements pe bubble aur merge alag kyun dikh sakte hain?
---
Bubble `>` pe swap karta hai, `>=` pe nahi. Barabar padosi apni jagah rehte hain. Merge `<=` pe left wala pehle leta hai. Dono stable behaviour ki taraf hain, is chhote code mein. Do same numbers ka aapas ka order result ki value nahi badalta.

Agar aap objects sort karoge aur unki original order rakhni ho, to stable ka naam baad mein aayega. Abhi `int` pe `8` aur `8` same hain. Assignment mein dono `8` ko lekar ghabraana nahi hai. Pehla `1` hai, aakhri `8` hai.
:::

:::qa
Arrays.sort naya array kyun nahi deta?
---
Yeh method `void` jaisa kaam karta hai aapke array pe. Woh andar ki values badalta hai. Variable `a` usi object ko point karta rehta hai. Naya reference nahi milta. Isliye `a = Arrays.sort(a)` mat likhna. Woh compile nahi hoga, kyunki assign karne ko koi array return nahi ho raha.

Agar purana order bhi chahiye, to pehle copy banao, phir copy pe sort chalao. Woh extra `O(n)` space aap maangte ho. Library khud purani line nahi bachati. In-place hone ka yahi matlab hai is call pe.
:::

:::qa
Interview mein bubble trace kaise dikhana chahiye?
---
Poori array har swap ke baad likho, sirf ant ka order nahi. `4, 1, 3, 2` se `1, 4, 3, 2`, phir `1, 3, 4, 2`, phir `1, 3, 2, 4`. Phir dusra pass `1, 2, 3, 4`. Tail ko alag se gher lo, taaki dikhe inner loop chhota kyun hua.

Output ki teen lines `1`, `2`, `4` hain. Bolo ki index `2` pe `3` hai, print nahi hua. Jo banda sirf printed numbers ko poori array maan le, woh `3` kho deta hai. Trace poori line ka hota hai.
:::

:::qa
Merge ke tmp ko har level pe naya banana padta hai kya?
---
Is program mein ek hi `tmp` `main` se pass hota hai, length poore array jitni. Har merge usi tray ke us hisse ko use karta hai jo uski range hai. Har call apna naya array nahi banati. Yeh space ko `O(n)` pe rokta hai.

Agar har call `new int[r - l + 1]` kare, to jawab phir bhi sahi ho sakta hai. Allocation zyada hoga. Is file ka design ek scratch pad hai. Use wapas `a` mein copy karna mat bhoolna. Caller `tmp` nahi padhta.
:::

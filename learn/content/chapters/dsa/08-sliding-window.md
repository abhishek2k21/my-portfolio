---
title: Sliding Window
slug: sliding-window
section: dsa
description: Fixed window maximum sum, aur longest substring without a repeated letter.
tags: [sliding-window, substring]
---

## Introduction

Ek lambi line hai, aur aapko usme ek chhota tukda dekhna hai. Tukda lagataar hota hai. Beech mein se ek number chhod kar doosra nahi utha sakte. Is tukde ko window kehte hain. Window array pe ho to woh subarray hai. Window string pe ho to woh substring hai. Dono mein edges hain: ek start, ek end. Sawal yeh hai ki edges ko kaise hilana hai bina poori line ko har baar shuru se jode.

Is chapter mein teen sawal hain. Fixed size ki window pe pehla sum kaise banta hai, aur agla sum purane sum se kaise slide hota hai? Repeat letter na ho, to start kaise aage kudti hai? Fixed window aur grow-shrink window ek doosre se kaise alag hain, aur aap memory mein kya rakhte ho?

Array `2, 1, 5, 1, 3` hai aur window ki size `3` hai. Teen lagataar numbers ke sums `8`, `7`, aur `9` hain. Sabse bada `9` hai, woh `5 + 1 + 3` hai. String `abca` mein sabse lambi substring jisme koi letter do baar na ho, uski length `3` hai. `abc` bhi `3` hai aur `bca` bhi `3` hai. String `bbbb` mein har window ek hi letter tak rukti hai, isliye length `1` hai. Program yahi numbers print karega. Pehle khidki ko haath se shift karo, phir output se milao.

Main window ko ek bus ki khidki ki tarah sochta hoon. Khidki ki chaudai kabhi fixed hoti hai, jaise hamesha teen seats. Kabhi khidki kisi seat se tab tak khulti hai jab tak rule na toote, jaise ek letter do baar na dikhe. Dono mein aap poori bus ko har second dobara nahi ginte. Aap sirf woh seat dekhte ho jo khidki mein aayi, aur woh seat jo khidki se bahar gayi.

## 1. Fixed size

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: pichhle teen orders ka sum rakhe, naya order jode aur sabse purana order hata de.
en: IRCTC keeps the sum of the last three orders by adding the newest order and removing the oldest. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Sum of the last three orders
subtitle: Jaise IRCTC ke last 3 orders ka sum
nodes: Sum 8 | Sum 7 | Sum 9
captions: 2+1+5 | drop 2 add 1 | drop 1 add 3
pill: ok | best 9
step: 1. Pehli window | indexes 0, 1, 2 ka sum 8 hai, yahi shuru ka best hai | focus: 0
step: 2. Slide | 2 nikalta hai aur 1 aata hai, sum 7 best ko nahi haraata | focus: 1
step: 3. Jeet | 1 nikalta hai aur 3 aata hai, 5+1+3 ka sum 9 best ban jaata hai | focus: 2
:::

Fixed window ki width pehle se pata hai. Is program mein width `k` hai, aur `k` ki value `3` hai. Teen numbers andar hain. Ek naya number right se aata hai to ek purana number left se nikalta hai. Width `3` hi rehti hai.

### 1.1 First window

:::steps
title: First window
subtitle: Jaise First window ko chhote example se trace karo
nodes: 0 | 1 | 2 | 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 0 | Pehli window indexes 0, 1, aur 2 pe hai. | focus: 0
step: 2. 1 | Yeh sum ek baar seedha jod kar banta hai. | focus: 1
step: 3. 2 | zero se shuru hota hai, phir loop se tak chalta hai. | focus: 2
step: 4. 5 | Teen se zyada slots is loop mein nahi chhute, kyunki hi teen hai. | focus: 3
:::

Pehli window indexes `0`, `1`, aur `2` pe hai. Values `2`, `1`, aur `5` hain. Inka sum `8` hai. Yeh sum ek baar seedha jod kar banta hai. `sum` zero se shuru hota hai, phir loop `i = 0` se `i < k` tak chalta hai. Pehle `2` judta hai, sum `2`. Phir `1` judta hai, sum `3`. Phir `5` judta hai, sum `8`. Teen se zyada slots is loop mein nahi chhute, kyunki `k` hi teen hai.

`best` isi pehli window ke sum se shuru hota hai. Woh zero se shuru nahi hota. Zero is array ki koi window nahi hai. Agar baad ki windows chhoti hon, to pehli window hi jeetti rehni chahiye. `best = 0` rakhoge aur saari windows negative hon, to zero jhootha jeet jaayega, kyunki koi window zero nahi thi. Is array mein numbers positive hain, isliye woh jhooth yahan dikhta nahi. Aadat phir bhi sahi rakho: pehli poori window ka sum hi shuru ka best hai.

Is loop ke baad aapke paas do numbers hain. `sum` abhi ki window hai. `best` ab tak ki sabse badi window hai. Abhi dono `8` hain, kyunki aur koi window dekhi hi nahi. Array ki length `5` hai. Width `3` hai. Iska matlab do aur windows baaki hain. Unhe alag se poora jodna ho to aap `1 + 5 + 1` likhoge aur phir `5 + 1 + 3` likhoge. Beech ke numbers do baar jude hain. Slide un do baar ko hata deta hai.

Agar `k` array ki length se bada ho, to pehla loop `a[i]` pe aisi jagah maangega jo hai hi nahi, aur program crash karega. Is file mein `k` `3` hai aur length `5` hai, isliye pehli window andar hai. `k` kam se kam `1` bhi maana hua hai. Yeh checks method ke andar likhe nahi hain. Sample unhe toda nahi hai.

### 1.2 Slide

Doosra loop `i = k` se chalta hai, yaani `i = 3` se, array ke end tak. Har step mein ek number window mein aata hai aur ek number window se jaata hai. Line yeh hai: `sum += a[i] - a[i - k]`. `a[i]` naya number hai. `a[i - k]` woh number hai jo ab window ki left boundary se bahar hai.

`i` jab `3` hai, tab naya number `a[3]` hai, yaani `1`. Jo number jaata hai woh `a[3 - 3]` hai, yaani `a[0]`, jo `2` hai. Purana sum `8` tha. Naya sum `8 + 1 - 2` hai, yaani `7`. Yeh window indexes `1`, `2`, `3` hai: `1 + 5 + 1`. Beech ka `1` aur `5` purane sum mein pehle se tha. Unhe dubara nahi joda. Sirf `2` nikla aur naya `1` aaya.

`7` `best` se bada nahi hai. `best` `8` pe rehta hai. `best` tabhi badalta hai jab naya sum strictly bada ho. Barabar sum pe purana `best` reh jaata hai. Is program ko index nahi chahiye, sirf sabse bada sum chahiye, isliye barabar hone pe print nahi badalta.

`i` jab `4` hai, tab naya number `a[4]` hai, yaani `3`. Jo jaata hai woh `a[4 - 3]` hai, yaani `a[1]`, jo `1` hai. Sum `7 + 3 - 1` hota hai, yaani `9`. Yeh window indexes `2`, `3`, `4` hai: `5 + 1 + 3`. `9` `8` se bada hai, isliye `best` `9` ban jaata hai. Loop khatam. `println` sirf `best` likhta hai, teen alag sums nahi.

Galti yahan `i - k` ko `i - k + 1` samajh lene ki hai. `i - k + 1` nayi window ka start hai, woh abhi andar hai. Use sum se mat hatao. Hataane wala index usse ek peeche hai, `i - k`. Is sample mein `i = 4` pe start index `2` hai aur hatne wala index `1` hai. `a[1]` hatta hai. `a[2]` window mein rehta hai.

```java WindowSum.java run
public class WindowSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
9
```

Ek hi line hai, kyunki sawal sabse bada sum maangta hai, windows ki list nahi. Array `2, 1, 5, 1, 3` aur window `3` pe teen sums `8`, `7`, aur `9` hain. `9` jeetta hai. Woh aakhri window `5, 1, 3` hai. Pehli window `8` best ki shuruaat thi. Beech ki window `7` use hara nahi paayi.

## 2. A moving start

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek order note ki window tab tak badhaye jab tak koi letter do baar na aaye.
en: Uber grows an order-note window until a letter appears twice, then jump the start past the older copy. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Window until a letter repeats
subtitle: Jaise Uber ke order note mein repeat na ho
nodes: a | b | c | a
captions: start 0 | length 2 | length 3 | start jumps
pill: ok | length 3
step: 1. Window badhti hai | abc tak koi letter do baar nahi, length 3, best 3 | focus: 0
step: 4. Start kudti hai | doosra a index 0 pe pada hai, start 1 pe chali jaati hai, bca ki length 3 | focus: 3
step: 2. b | "Window until a letter repeats" mein b a aur c ke beech hai. Neeche likha "length 2" batata hai ki is stop pe kya dekhna hai: b ka matlab yahan length 2 hai. | focus: 1
step: 3. c | "Window until a letter repeats" mein c b aur a ke beech hai. Neeche likha "length 3" batata hai ki is stop pe kya dekhna hai: c ka matlab yahan length 3 hai. | focus: 2
:::

Agli window ki width koi `k` nahi deta. Rule yeh hai: substring mein koi letter do baar nahi aana chahiye. End har step ek aage badhta hai. Start wahin rehti hai jab tak rule poora ho, aur aage kud jaati hai jab koi letter window ke andar doosri baar dikhe.

### 2.1 No repeat

:::steps
title: No repeat
subtitle: Jaise No repeat ko chhote example se trace karo
nodes: longest | abca | 3 | abc
captions: shuru | check | result | edge
pill: ok | trace
step: 1. longest | method length return karta hai, substring khud nahi. | focus: 0
step: 2. abca | Aap bhi keh sakte ho aur bhi. | focus: 1
step: 3. 3 | Program letters print nahi karta, sirf woh length. | focus: 2
step: 4. abc | Do ek window mein nahi reh sakte, isliye sabse lambi safe window ek character ki hai. | focus: 3
:::

`longest` method length return karta hai, substring khud nahi. `abca` ka answer `3` hai. Aap `abc` bhi keh sakte ho aur `bca` bhi. Dono ki length `3` hai. Program letters print nahi karta, sirf woh length. `bbbb` ka answer `1` hai. Do `b` ek window mein nahi reh sakte, isliye sabse lambi safe window ek character ki hai.

End index `i` hai. Woh `0` se string ke end tak ek ek karke badhta hai. Start `0` se shuru hoti hai. Window woh characters hain jo `start` se `i` tak hain, dono ends samet. Length `i - start + 1` hai. `+ 1` isliye hai kyunki dono ends count hote hain. Index `1` se `3` tak teen characters hain, `3 - 1` sirf `2` deta hai, `3 - 1 + 1` teen deta hai. Yeh `+ 1` bhoolte hi answer ek kam ho jaata hai.

`best` zero se shuru hota hai. Khali string pe loop nahi chalta aur `0` sahi length hai. Is file ki dono strings khali nahi hain. Jaise hi pehla letter aata hai, length kam se kam `1` ho jaati hai. `best` sirf tab badalta hai jab abhi ki length purani `best` se badi ho. Window baad mein chhoti ho sakti hai. `best` uske saath chhoti nahi hoti. Humein sabse lambi chahiye, abhi ki nahi.

Repeat ka matlab hai wahi letter window ke andar pehle se maujood hai. Bahar wali purani copy se matlab nahi. `abca` mein doosra `a` tab problem hai jab pehla `a` abhi bhi start ke right mein, ya start pe, pada ho. Pehla `a` start se pehle nikal chuka ho to woh is window ka hissa nahi. Naya `a` uske saath repeat nahi banata. Yahi test agla subsection rakhta hai.

### 2.2 Last index of a letter

Method ek `int` array rakhta hai, size `26`, naam `last`. `Arrays.fill` har slot mein `-1` daal deta hai. `-1` ka matlab hai yeh letter abhi dekha hi nahi gaya. Zero se bharna galat hota, kyunki index `0` asli jagah hai. `a` wahan baith sakta hai. "Dekha nahi" aur "index zero pe dekha" alag hone chahiye. `-1` string se pehle ki jagah hai.

Letter ka slot `s.charAt(i) - 'a'` hai. `a` slot `0` hai, `b` slot `1` hai, `c` slot `2` hai. Yeh hisaab sirf small letters `a` se `z` pe sahi hai. `abca` aur `bbbb` usi range mein hain. Capital `A`, space, ya digit is array mein galat slot maangegi, ya negative index pe crash karegi. Is chapter ke samples woh nahi karte. Koi bhi character allowed ho to `26` ka array chhota padta hai, aur map us letter ko key bana sakta hai. Yahan letters jaane hue hain, isliye chhota array kaafi hai.

Loop ke andar pehle purana index dekho, phir naya index likho. Order ulta kar doge to purani jagah mit jaayegi aur start ko pata nahi chalega ki letter pehle kahan tha. Test yeh hai: `last[c] >= start`. Purana index start ke barabar ya uske right mein hai to woh abhi window ke andar hai. Start ko `last[c] + 1` pe le jao, yaani purani copy ke turant baad. Purana index start se chhota hai to woh copy pehle hi bahar hai. Start ko mat hilao. Dono cases ke baad `last[c] = i` nayi jagah likh deta hai.

`abca` ki walk yeh hai. `i = 0`, letter `a`, purana index `-1`. `-1` start `0` se chhota hai, start `0` rehti hai. `last` of `a` ab `0` hai. Length `1`, `best` `1`. `i = 1`, letter `b`, purana `-1`, start `0`, length `2`, `best` `2`. `i = 2`, letter `c`, wahi tarah length `3`, `best` `3`. Window `abc` hai. `i = 3`, letter `a`. `a` ka purana index `0` hai, aur `0 >= start 0` sach hai. Start `0 + 1` ban jaati hai, yaani `1`. Phir `a` ka last index `3` ho jaata hai. Length `3 - 1 + 1` hai, yaani `3`. `best` pehle se `3` hai, rehta hai. Nayi window indexes `1` se `3` hai, letters `bca`. Purana `a` index `0` pe bahar hai.

`bbbb` mein har step repeat hai. `i = 0` pe `b` ka last `-1` hai, start `0`, length `1`, `best` `1`, last index `0`. `i = 1` pe purana index `0` start ke barabar hai, start `1` ban jaati hai, length `1`. `i = 2` pe start `2`. `i = 3` pe start `3`. Har baar window sirf current `b` hai. `best` `1` se upar nahi jaata. Do `b` kabhi ek window mein nahi tikte, kyunki start purani copy ke agle index pe kud jaati hai.

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
    }
}
```

**Expected output**

```output
3
1
```

Pehli line `abca` hai. Sabse lambi unique window ki length `3` hai. Doosri line `bbbb` hai. Wahan length `1` hai. Program substring print nahi karta. `abc` aur `bca` dono `3` hain, isliye sirf number kaafi hai. `best` chhoti window ke saath neeche nahi aata, isliye `bbbb` ke beech mein length `1` hi rehti hai aur wahi print hoti hai.

## 3. Name the difference

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: bhi fixed teen orders ka sum rakhe aur kabhi repeat tak badhti window ka start.
en: Google Maps stores a fixed sum of three orders, or a moving start when the window grows until a repeat. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Fixed width or a moving start
subtitle: Jaise Google Maps ki fixed aur badhti order window
nodes: k = 3 | start | best
captions: width stays | jumps forward | longest kept
pill: ok | one pass
step: 1. Fixed slide | naya order judta hai, purana a[i - k] sum se nikalta hai | focus: 0
step: 2. Start jump | repeat pe start purani copy ke agle index pe chali jaati hai | focus: 1
step: 3. best | "Fixed width or a moving start" mein best aakhri stop hai, start ke baad. Neeche likha "longest kept" batata hai ki is stop pe kya dekhna hai: best ka matlab yahan longest kept hai. | focus: 2
:::

Dono programs ek line pe chalte hain. Dono mein right edge aage badhti hai. Farq width ka hai, aur us cheez ka hai jo aap extra variables mein rakhte ho.

### 3.1 Fixed versus grow-shrink

:::steps
title: Fixed versus grow-shrink
subtitle: Jaise Fixed versus grow-shrink ko chhote example se trace karo
nodes: k | WindowSum | 3 | i - k + 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. k | Fixed window mein har step ke baad bhi rehta hai. | focus: 0
step: 2. WindowSum | Naya number aaya, purana number gaya, width nahi badli. | focus: 1
step: 3. 3 | Aap start ko alag variable mein rakhte bhi nahi. | focus: 2
step: 4. i - k + 1 | Start se nikal jaati hai jab zaroorat ho. | focus: 3
:::

Fixed window mein `k` har step ke baad bhi `k` rehta hai. `WindowSum` mein `k` `3` hai. Naya number aaya, purana number gaya, width nahi badli. Aap start ko alag variable mein rakhte bhi nahi. Start `i - k + 1` se nikal jaati hai jab zaroorat ho. Is sample mein start pehle `0` hai, phir `1`, phir `2`. Har baar exactly ek kadam.

Grow-shrink window mein koi fixed `k` nahi hai. End `i` hai, aur `i` sirf aage jaata hai. Start tab tak nahi hilti jab tak window safe hai, isliye window badi hoti hai. `abca` mein start `0` pe ruki aur `i` `2` tak pahuncha, length `1` se `3` ho gayi. Repeat aaya to start aage kudi. Us jump ki lambai `1` bhi ho sakti hai aur usse zyada bhi. `bbbb` mein har baar start ek kadam kudti hai aur length `1` pe chipak jaati hai. `abca` ke aakhri step mein start `0` se `1` gayi aur `i` `2` se `3` gaya, isliye length `3` hi rahi. Na badi, na chhoti.

Dono mein end peeche nahi aata. Yahi inhe har index ko baar baar shuru se dekhne se alag rakhta hai. Fixed window har step exactly ek leaving value aur ek entering value dekhti hai. Grow-shrink window start ko seedha us index pe rakh deti hai jahan se window phir safe ho. Beech ke indexes ek ek karke start se aage nahi dhakelte, kyunki `last` array pehle se bata deta hai ki letter ki purani copy kahan thi.

Agar aap fixed window ko grow-shrink ki tarah start se poora jodte raho, to answer same aa sakta hai aur kaam zyada hota hai. `2, 1, 5` ko jodo, phir `1, 5, 1` ko shuru se jodo. Beech ka hissa do baar juda. Slide us dohraane ko hataata hai. Chhoti list pe dono tarike `9` dete hain. Aadat slide ki rakho, taaki lambi list pe bhi har number ek baar jude aur ek baar ghate.

### 3.2 What you store

:::steps
title: What you store
subtitle: Jaise What you store ko chhote example se trace karo
nodes: WindowSum | int | sum | best
captions: shuru | check | result | edge
pill: ok | trace
step: 1. WindowSum | poori window ki copy nahi rakhta. | focus: 0
step: 2. int | Woh do int rakhta hai: abhi ka sum, aur ab tak ka best. | focus: 1
step: 3. sum | Window ka matlab indexes se nikal jaata hai. | focus: 2
step: 4. best | pata hai, pata hai, isliye kaun se teen numbers andar hain, yeh alag list mein likhne ki zaroorat nahi. | focus: 3
:::

`WindowSum` poori window ki copy nahi rakhta. Woh do `int` rakhta hai: abhi ka `sum`, aur ab tak ka `best`. Window ka matlab indexes se nikal jaata hai. `i` pata hai, `k` pata hai, isliye kaun se teen numbers andar hain, yeh alag list mein likhne ki zaroorat nahi. Sum add aur subtract se update ho jaata hai. Max sum ke sawal mein yahi store kaafi hai.

`UniqueWindow` sum nahi rakhta. Woh `start` rakhta hai, `best` rakhta hai, aur har letter ka aakhri index rakhta hai. Substring ka naya `String` har step pe nahi banta. Range `start` se `i` tak hi window hai. `26` slots isliye kaafi hain kyunki sample `a` se `z` hai. Har slot mein count nahi, index pada hai. Count rakhoge to repeat pe start ko ek ek kadam aage le jaakar count ghatate raho, jab tak woh letter window mein ek baar na reh jaye. Last index us walk ko ek assignment bana deta hai: start purani copy ke agle index pe chali jaati hai.

Jo cheez update ho sake, use store karo. Sum update ho jaata hai, isliye fixed window numbers ki list nahi maangti. "Sabse bada letter" add-subtract se nahi nikalta, kyunki bada letter nikal jaaye to agla bada letter aapne phenk diya hota hai agar aapne sirf ek max rakha ho. Woh sawal baad ke deque chapter ka hai. Yahan unique letters ka sawal index se nikalta hai, isliye last index store hota hai. Naam sliding window dono pe lagta hai. Andar ka store sawal ke hisaab se badalta hai.

> Yaad rakho: fixed window ki width nahi badalti. Naya number aata hai aur purana `a[i - k]` nikalta hai. Repeat wale letter wali window ki start aage kudti hai, end peeche nahi aata, aur answer length hai, substring ki poori copy nahi.

## Complexity

Fixed window `2, 1, 5, 1, 3` size `3` pe pehli teen ka sum `8` hai. Agla window purana sum mein se left ghatata hai aur naya right jodta hai. Har slide `O(1)` hai. Windows `n - k + 1` hain, total time `O(n)`. Har window ko shuru se jodna `O(nk)` hota. Extra space `O(1)` hai, sum aur best do numbers.

`abca` ka longest unique `3` hai. Last index ki `26` slots fixed alphabet pe `O(1)` space hain. Har character ek baar aage badhta hai aur start sirf aage jaata hai, time `O(n)`. Count rakhoge to start ek-ek kadam khisak sakta hai, phir bhi total `O(n)` hai kyunki start `n` se zyada nahi badhta. Khali string best `0`. `k` zero ya `k > n` pe fixed window ka loop khali hai, jawab `0` rakhna chahiye na ki crash.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Fixed window sum | `O(n)` | `O(1)` | Pehli window `O(k)`, har agla slide `O(1)`. |
| Recompute every window | `O(nk)` | `O(1)` | Sahi jawab, bekar kaam. Slide yahi kaam hatata hai. |
| Longest unique substring | `O(n)` | `O(1)` | 26 last indexes. Start sirf aage. Open alphabet pe space `O(k)`. |
| Window maximum, naive | `O(nk)` | `O(1)` | Har window ka max alag se. Deque isko `O(n)` banata hai, agle chapter mein. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/). Fixed window ka sum `O(n)`. Average ke liye sum ko `k` se baanto. `k` length se bada ho to input galat hai.

:::answer
**Jawab:** average `12.75` hai.

`1, 12, -5, -6, 50, 3`, `k = 4`. Windows: `1+12-5-6 = 2`, `12-5-6+50 = 51`, `-5-6+50+3 = 42`. Best sum `51`. Average `51 / 4 = 12.75`. Har window ko shuru se jodna `O(nk)` hai. Slide `O(n)` hai. `k` length se bada ho to input invalid hai.

```java Dsa08I1.java run
public class Dsa08I1 {
    public static void main(String[] args) {
        // keep the best sum, then divide by k
        int[] a = {1, 12, -5, -6, 50, 3};
        int k = 4;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best / 4.0);
    }
}
```

**Expected output**

```output
12.75
```

**Time and space:** Window `O(n)` time aur `O(1)` extra space hai.

**Edges:** `k = 1` pe average sabse bada element hai. Ek window ho to wahi average hai. Khali array ya `k > n` pe window ban hi nahi sakti.
:::

2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). Last index `O(n)`. Khali string `0`. Poori unique string `n`.

:::answer
**Jawab:** length `3` hai.

`abcabcbb` pe `abc` length `3` tak jaati hai. Doosra `a` start ko purane `a` ke baad le jaata hai, window phir `bca` jitni rehti hai. Aage repeats length ko `3` se upar nahi jaane dete. Last index `O(n)`. Khali string `0`. Poori unique string `n`.

```java Dsa08I2.java run
public class Dsa08I2 {
    public static void main(String[] args) {
        // last index, start only moves forward
        String s = "abcabcbb";
        int[] last = new int[128];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai fixed character range pe.

**Edges:** Khali string `0`. Ek character `1`. Sab same characters `1`. Space ya unicode ho to `128` slots kam pad sakte hain, map use karo.
:::

3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/). Grow aur shrink `O(n)`. Na bane to `0`. Sab positive maana gaya hai.

:::answer
**Jawab:** sabse chhoti length `2` hai. `4 + 3` target `7` ko chhoota hai.

`2, 3, 1, 2` sum `8`, length `4`. Shrink karte hue `4 + 3` length `2` pe sum `7` rehta hai. Usse chhoti window `7` nahi banati. Grow aur shrink dono sirf aage jaate hain, total `O(n)`. Na bane to `0`. Values positive maani gayi hain, negative pe shrink ka rule toot jaata hai.

```java Dsa08I3.java run
public class Dsa08I3 {
    public static void main(String[] args) {
        // grow until the sum fits, then shrink from the left
        int[] a = {2, 3, 1, 2, 4, 3};
        int target = 7;
        int sum = 0;
        int start = 0;
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < a.length; i++) {
            sum += a[i];
            while (sum >= target) {
                int len = i - start + 1;
                if (len < best) best = len;
                sum -= a[start];
                start++;
            }
        }
        System.out.println(best == Integer.MAX_VALUE ? 0 : best);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Grow aur shrink `O(n)` time aur `O(1)` space hain.

**Edges:** Khali array `0`. Ek element target se bada ya barabar ho to length `1`, warna `0`. Target `0` positive array pe alag se sochna, yahan target positive hai.
:::

4. [Permutation in String](https://leetcode.com/problems/permutation-in-string/). Fixed window counts `O(n)`. Length `1` se chhoti ho to false.

:::answer
**Jawab:** `true`.

Pattern `ab`. Text `eidbaooo` mein window `ba` counts `a:1, b:1` pattern se milte hain. Fixed window har step pe ek letter jodti hai aur ek purana hatati hai. Text pattern se chhota ho to `false`. Counts `O(n)`.

```java Dsa08I4.java run
public class Dsa08I4 {
    public static void main(String[] args) {
        // fixed window of counts, compare with the pattern
        String s1 = "ab";
        String s2 = "eidbaooo";
        int[] need = new int[26];
        int[] win = new int[26];
        for (int i = 0; i < s1.length(); i++) need[s1.charAt(i) - 'a']++;
        boolean ok = false;
        for (int i = 0; i < s2.length(); i++) {
            win[s2.charAt(i) - 'a']++;
            if (i >= s1.length()) win[s2.charAt(i - s1.length()) - 'a']--;
            if (i >= s1.length() - 1 && java.util.Arrays.equals(need, win)) ok = true;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Fixed counts `O(n)` time aur `O(1)` space hain `26` pe.

**Edges:** Khali pattern `true` maan sakte ho. Text chhota ho to `false`. Pattern mein repeat ho to count `1` se zyada match karna zaroori hai.
:::

5. [Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/). Do types ki window `O(n)`. Teesri type aate hi start aage.

:::answer
**Jawab:** length `3` hai.

`1, 2, 1` mein do hi types hain, poori line ek window hai. Teesri type aati to start aage badhti jab tak types wapas do na ho jaayein. Map type ka count rakhta hai. Window `O(n)` hai kyunki start sirf aage jaata hai.

```java Dsa08I5.java run
public class Dsa08I5 {
    public static void main(String[] args) {
        // at most two types, start moves when a third arrives
        int[] a = {1, 2, 1};
        java.util.Map<Integer, Integer> count = new java.util.HashMap<>();
        int start = 0;
        int best = 0;
        for (int i = 0; i < a.length; i++) {
            count.put(a[i], count.getOrDefault(a[i], 0) + 1);
            while (count.size() > 2) {
                int left = a[start];
                count.put(left, count.get(left) - 1);
                if (count.get(left) == 0) count.remove(left);
                start++;
            }
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Walk `O(n)` time hai aur map `O(1)` space hai jab types do pe atki hon, worst distinct types `O(n)`.

**Edges:** Khali array `0`. Ek fruit `1`. Ek hi type poori length. Teesri type ke aate hi purani type bahar nikal sakti hai.
:::

6. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/). Window `O(n)`. `k` replacements. Max frequency window ke andar.

:::answer
**Jawab:** length `4` hai.

`ABAB`, `k = 2`. Poori string mein sabse frequent letter do baar hai. `4 - 2 = 2`, replacements `k` ke barabar hain, isliye poori string ek window ban sakti hai. Max frequency window ke andar wali hai, poori string ki alag ginti nahi. Window `O(n)`.

```java Dsa08I6.java run
public class Dsa08I6 {
    public static void main(String[] args) {
        // window length minus the most frequent char must fit in k
        String s = "ABAB";
        int k = 2;
        int[] count = new int[26];
        int start = 0;
        int best = 0;
        int maxFreq = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'A';
            count[c]++;
            if (count[c] > maxFreq) maxFreq = count[c];
            while (i - start + 1 - maxFreq > k) {
                count[s.charAt(start) - 'A']--;
                start++;
                maxFreq = 0;
                for (int f : count) if (f > maxFreq) maxFreq = f;
            }
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Walk `O(n)` time hai `26` frequency refresh ke saath, space `O(1)`.

**Edges:** `k = 0` pe longest same-letter run. Khali string `0`. `k` length se bada ho to poori string. Ek character `1`.
:::

7. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/). Naive `O(nk)`. Deque of indexes `O(n)`. `k` 1 ho to array khud hi answer hai.

:::answer
**Jawab:** `3, 3, 5, 5, 6, 7`.

Har window ka max alag se nikalna `O(nk)` hai. Deque indexes rakhta hai, bade se chhote candidates, front current max. Window se bahar index front se hatao. Naye number se chhote peeche wale indexes hatao. `k = 1` pe array khud hi answer hai.

```java Dsa08I7.java run
public class Dsa08I7 {
    public static void main(String[] args) {
        // deque stores indexes, front is the max of this window
        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;
        java.util.ArrayDeque<Integer> dq = new java.util.ArrayDeque<>();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) System.out.println(a[dq.peekFirst()]);
        }
    }
}
```

**Expected output**

```output
3
3
5
5
6
7
```

**Time and space:** Deque walk `O(n)` time aur `O(k)` space hai.

**Edges:** Khali array pe koi window nahi. `k = 1` pe har element print hota hai. `k` length ke barabar ho to ek hi max. Negative numbers compare ko nahi todte.
:::
## Summary

- **1. Fixed size.** Is program mein width `k` hai, aur `k` ki value `3` hai.
- **2. A moving start.** Rule yeh hai: substring mein koi letter do baar nahi aana chahiye.
- **3. Name the difference.** Farq width ka hai, aur us cheez ka hai jo aap extra variables mein rakhte ho.
- fixed window ki width nahi badalti. Naya number aata hai aur purana `a[i - k]` nikalta hai. Repeat wale letter wali window ki start aage kudti hai, end peeche nahi aata, aur answer length hai, substring ki poori copy nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array `2, 1, 5, 1, 3` aur `k = 3` pe teeno windows ka sum kya hai, aur `best` pehle `8` kyun banta hai?

:::answer
**Jawab:** teen sums `8`, `7`, aur `9` hain. `best` pehle `8` banta hai kyunki pehli window hi shuruaat hai.

Indexes `0..2`: `2 + 1 + 5 = 8`. Slide: `8 + 1 - 2 = 7`, window `1, 5, 1`. Slide: `7 + 3 - 1 = 9`, window `5, 1, 3`. `best` ko `8` se seed karo, zero se nahi. `7` use nahi haraata. `9` baad mein jeetta hai. Pehla number isliye `8` hai kyunki abhi koi doosri window dekhi hi nahi gayi.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 7 then 9
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        System.out.println(sum);
        sum += a[3] - a[0];
        System.out.println(sum);
        sum += a[4] - a[1];
        System.out.println(sum);
    }
}
```

**Expected output**

```output
8
7
9
```

**Time and space:** Slides `O(n)` time aur `O(1)` space hain.

**Edges:** `k` length se bada ho to pehli window ban hi nahi sakti. `k = 1` pe har element khud window hai. Khali array pe sum `0` mat maan lena jab koi window hai hi nahi. Negative numbers pe bhi pehli window se seed karo.
:::

2. `i = 4` pe sum mein se `a[1]` kyun ghatta hai? `a[2]` us waqt window ke andar kyun rehta hai?

:::answer
**Jawab:** `a[1]` isliye ghatta hai kyunki `i - k = 1`, woh slot ab window se bahar hai. `a[2]` andar rehta hai kyunki nayi window ka start `i - k + 1 = 2` hai.

`i = 4`, `k = 3`. End index `4` hai, value `3` andar aati hai. Hatne wala index `1` hai, value `1`. Start index `2` hai, value `5`, woh abhi zinda hai. `i - k + 1` ko ghata doge to `5` sum se nikal jaayega aur `9` bigad jaayega.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {2, 1, 5, 1, 3};
        int i = 4;
        int k = 3;
        System.out.println(i - k);
        System.out.println(i - k + 1);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
1
5
```

**Time and space:** Ek slide `O(1)` time aur `O(1)` space hai.

**Edges:** Pehli window pe `i - k` negative ho sakta hai, isliye slide `i = k` se shuru karo. `k = 1` pe hatne wala index `i - 1` hai aur start khud `i` hai. Khali array pe yeh index hai hi nahi.
:::

3. `best` ko zero se shuru karna is program mein kyun zaroori nahi, aur negative windows pe woh shuruaat kyun jhoothi ho sakti hai?

:::answer
**Jawab:** is positive program mein zero se shuru karna zaroori nahi, pehli window ka sum hi best hai. Negative windows pe zero jhoot bolta hai.

`{-3, -1, -2}`, `k = 2`. Pehli window `-4`. Doosri `-3`. Asli best `-3` hai. `0` usse bada hai, aur `0` kisi window ka sum nahi. `best = 0` rakhoge to koi negative window jeet hi nahi paayegi. Positive sample mein yeh jhoot chhup jaata hai, isliye aadat pehli poori window se seed karne ki rakho.

```java Dsa08Q3.java run
public class Dsa08Q3 {
    public static void main(String[] args) {
        // real best is -3, and 0 would beat every real window
        int[] a = {-3, -1, -2};
        int k = 2;
        int sum = a[0] + a[1];
        int best = sum;
        sum += a[2] - a[0];
        if (sum > best) best = sum;
        System.out.println(best);
        System.out.println(0 > best);
    }
}
```

**Expected output**

```output
-3
true
```

**Time and space:** Fixed window `O(n)` time aur `O(1)` space hai.

**Edges:** Khali array pe koi window nahi, alag se `0` ya invalid decide karo. Ek element `k = 1` pe wahi element best hai, chahe negative ho. `k` length se bada ho to seed line crash kar sakti hai.
:::

4. `abca` mein doosra `a` aane pe start `0` se `1` kyun chali jaati hai, aur length `3` hi kyun rehti hai?

:::answer
**Jawab:** doosra `a` start ko `0` se `1` le jaata hai. Length `3` rehti hai, best bhi `3`.

`abca`. `i = 0, 1, 2` pe `a b c`, start `0`, length `3`. `i = 3` pe `a` ka purana index `0` hai, aur `0 >= start`. Start `0 + 1 = 1` ho jaati hai. Nayi window indexes `1..3` hai, letters `bca`, length `3 - 1 + 1 = 3`. Best pehle se `3` tha, upar nahi jaata. Purana `a` bahar hai, do `a` ek window mein nahi.

```java Dsa08Q4.java run
public class Dsa08Q4 {
    public static void main(String[] args) {
        // second a pushes start to 1, length stays 3
        String s = "abca";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        int seenStart = 0;
        int seenLen = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
            if (i == 3) {
                seenStart = start;
                seenLen = len;
            }
        }
        System.out.println(seenStart);
        System.out.println(seenLen);
        System.out.println(best);
    }
}
```

**Expected output**

```output
1
3
3
```

**Time and space:** Last-index walk `O(n)` time aur `O(1)` space hai `26` slots pe.

**Edges:** Khali string best `0`. Ek letter length `1`. Poori unique string length `n`. Do same letters lagatar hon to length `1` pe atak jaati hai.
:::

5. `last` array mein `-1` kyun bhara hai? Zero bharne se index `0` ka kya matlab bigad jaata?

:::answer
**Jawab:** `-1` ka matlab letter abhi dekha nahi gaya. Zero bharoge to index `0` "pehle se dekha" ban jaata hai.

`last[0]` shuru mein `-1` hai. `0 >= start` jab start `0` ho to `true` hai. Matlab har letter ka fake purana index `0` hai, chahe pehla character abhi aaya ho. Start us letter ke baad kud jaayegi aur pehli window kharab ho jaayegi. `-1` string se pehle ki jagah hai, `0` asli slot hai. Dono alag rehne chahiye.

```java Dsa08Q5.java run
public class Dsa08Q5 {
    public static void main(String[] args) {
        // -1 means unseen, 0 would look like index 0
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        System.out.println(last[0]);
        int filledWithZero = 0;
        int start = 0;
        System.out.println(filledWithZero >= start);
    }
}
```

**Expected output**

```output
-1
true
```

**Time and space:** Fill `O(1)` time hai fixed `26` pe, space `O(1)`.

**Edges:** Khali string loop nahi chalti, `-1` unused rehta hai. Pehla character index `0` pe baithta hai, isliye unseen marker `0` nahi ho sakta. Alphabet `26` se bahar ho to yeh array chhota padta hai.
:::

6. `bbbb` pe `best` `2` kyun nahi hota, jabki string mein `b` char baar hai?

:::answer
**Jawab:** `best` `1` hai, `2` nahi. String mein `b` chaar baar hai, ek window mein do `b` nahi reh sakte.

`i = 0` pe length `1`, best `1`, last index `0`. `i = 1` pe purana index start ke barabar hai, start `1` ho jaati hai, length phir `1`. `i = 2` pe start `2`. `i = 3` pe start `3`. Har window sirf current `b` hai. Chaar `b` poori string ki ginti hai, unique window ki lambai nahi.

```java Dsa08Q6.java run
public class Dsa08Q6 {
    public static void main(String[] args) {
        // each new b jumps start, so the window length stays 1
        String s = "bbbb";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
        System.out.println(s.length());
    }
}
```

**Expected output**

```output
1
4
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali string `0`. Ek `b` length `1`. `abab` jaisi mixed line `2` tak ja sakti hai. Yahan char repeats length ko `1` pe rokte hain.
:::

7. Fixed window sum store karti hai. Unique window last index kyun store karti hai, poori substring kyun nahi?

:::answer
**Jawab:** fixed window sum rakhti hai kyunki naya number jodna aur purana ghatana ek number se ho jaata hai. Unique window last index rakhti hai kyunki sawal yeh hai ki letter andar pehle se hai ya nahi. Poori substring ki copy jawab nahi badalti.

Sum wala best `9` hai, `5 + 1 + 3`. Unique wala best `3` hai, `abca` ki lambai. Letters khud store karoge to har slide pe string copy `O(k)` ho jaayegi. Index aur start se lambai `i - start + 1` nikal aati hai.

```java Dsa08Q7.java run
public class Dsa08Q7 {
    public static void main(String[] args) {
        // one number for the sum, one length for the unique window
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        String s = "abca";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int longest = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > longest) longest = len;
        }
        System.out.println(best);
        System.out.println(longest);
    }
}
```

**Expected output**

```output
9
3
```

**Time and space:** Dono walks `O(n)` time hain. Sum `O(1)` extra space hai. Last index `O(1)` space hai fixed alphabet pe.

**Edges:** Khali input pe sum window nahi banti aur unique length `0` hai. Ek element dono mein wahi ek value hai. Duplicates sum mein judte hain, unique window mein start aage kudti hai.
:::

## Assignment

`WindowPractice.java` likho. Public class ka naam file se milao. Pehla hissa fixed window ka hai. Array `4, 2, 6, 1` rakho aur `k` ko `2` rakho. Pehli window `4 + 2` hai, sum `6`. Agli window `2 + 6` hai, sum `8`. Aakhri window `6 + 1` hai, sum `7`. `main` sabse bada sum print kare, yaani `8`. Purani window ko shuru se mat jodna. Naya number jodo aur jo number nikal gaya use ghatao. `best` pehli window ke sum se shuru ho.

Doosra hissa unique substring ki length ka hai. Method `abcabc` pe `3` de, kyunki `abc` se lambi koi unique window nahi banti. Doosra `a` aate hi start purane `a` ke baad chali jaati hai, aur window phir `bca`, `cab`, ya `abc` jitni hi rehti hai. Length `3` se upar nahi jaati. `aaaa` pe method `1` de. `last` ko `-1` se bharo, aur sirf small `a` se `z` maano. `main` pehle `8` print kare, phir `3`, phir `1`. Teen lines hon. Substring khud print mat karna.

## Q&A

:::qa
Fixed window mein purana sum dubara kyun nahi jodte?
---
Agli window purani window se sirf do jagah alag hoti hai. Ek naya number right se aata hai. Ek purana number left se nikalta hai. Beech ke numbers dono windows mein hote hain. Unhe dubara jodna wahi kaam do baar karna hai. `sum += a[i] - a[i - k]` wahi do jagah update karta hai.

`2, 1, 5` ka sum `8` hai. Agli window `1, 5, 1` hai. `2` nikalta hai aur naya `1` aata hai, sum `7` ho jaata hai. Beech ka `1` aur `5` purane sum mein pehle se maujood hain. Isliye teesri baar poori window `5, 1, 3` bhi ek update se `9` ban jaati hai.
:::

:::qa
a[i - k] exactly kaun sa number hai?
---
`i` nayi window ka end hai. Window ki width `k` hai, isliye nayi window ka start `i - k + 1` hai. Jo number us start se ek kadam pehle pada hai, woh ab bahar hai. Uska index `i - k` hai. Use sum se hataate hain.

`i = 4` aur `k = 3` pe start index `2` hai. Hatne wala index `1` hai. `a[1]` ki value `1` hai, woh ghatti hai. `a[2]` ki value `5` abhi andar hai. Use mat ghatao. `i - k + 1` ko hata doge to ek zinda number sum se nikal jaayega aur `9` bigad jaayega.
:::

:::qa
Unique window mein start peeche kyun nahi jaati?
---
End `i` sirf aage badhta hai, aur start bhi sirf aage jaati hai ya rukti hai. Peeche jaane ki zaroorat nahi, kyunki jo letter start se pehle chhoot gaya, woh is window ka hissa nahi raha. Use dubara andar laane se wahi repeat wapas aa sakta hai jise aap hata chuke ho.

`abca` mein pehla `a` start ke bahar chala jaata hai jab doosra `a` aata hai. Start `1` pe hai. Use `0` pe wapas le jaoge to window mein do `a` ho jayenge. Rule toot jaayega. Isliye start kabhi ghatti nahi. Yahi ek line ki walk hai.
:::

:::qa
last[c] >= start ka matlab kya hai?
---
`last[c]` us letter ki pichhli jagah hai. Woh start ke barabar ya start se badi hai to pichhli copy abhi window ke andar hai. Naya letter repeat hai. Start ko `last[c] + 1` pe le jao, purani copy ke turant baad. Phir `last[c]` ko current index se update karo.

`-1` ka matlab letter pehle dekha hi nahi gaya. `-1 >= start` false rehta hai, isliye start nahi hilti. Zero ko "nahi dekha" mat banao. Index `0` asli jagah hai. Pehle purana index padho, phir naya likho. Pehle likh doge to purani jagah mit jaayegi.
:::

:::qa
Fixed window aur grow-shrink window mein store alag kyun hai?
---
Fixed window ka sawal sum hai. Sum ek number hai. Naya aaya, purana gaya, wahi number update ho jaata hai. Poori window ki list rakhne ki zaroorat nahi. `k` pata hai aur `i` pata hai, isliye window ki jagah bhi nikal jaati hai.

Unique window ka sawal yeh hai ki koi letter andar do baar to nahi. Uske liye har letter ki aakhri jagah chahiye, aur window ki start chahiye. Sum yahan jawab nahi hai. `26` ka array small letters ke liye kaafi hai. Koi bhi character aane lage to wahi yaad map mein rakhi jaati hai. Store sawal ke peeche chalta hai.
:::

:::qa
abca ka answer 3 hai, lekin program abc print kyun nahi karta?
---
Method `int` return karta hai. Sawal lambai ka hai, letters ki list ka nahi. `abc` bhi length `3` hai aur `bca` bhi length `3` hai. Dono sahi hain. Ek ko chun kar string banana extra faisla hai, jo is file mein hai hi nahi. `best` sabse badi lambai yaad rakhta hai.

`bbbb` pe bhi yahi rule hai. Char `b` hain, lekin ek window mein do `b` nahi reh sakte, isliye lambai `1` hai. Program doosri line pe `1` likhta hai, `bbbb` nahi. Output padhte waqt number ko length samjho, substring mat dhoondho.
:::

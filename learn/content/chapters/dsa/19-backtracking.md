---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Introduction

Backtracking ek tarika hai choices ko try karne ka. Aap ek choice pakadte ho, us choice ke saath aage badhte ho, aur jab woh raasta khatam ho jaye to choice hata dete ho. Hataane ke baad agli choice saaf state se shuru hoti hai. Is chapter mein do chhote programs hain. Pehla subsets banata hai. Doosra permutations banata hai.

Abhishek, aap basic Java jaante ho: class, `main`, array, `if`, aur method call. Yahan recursion bhi hai. Recursion ka matlab hai ek method khud ko call kare, chhote kaam ke saath, aur ek base case pe ruk jaye. Backtracking recursion ke upar ek aadat hai. Call se wapas aane ke baad shared state ko purani halat mein lao.

SubsetDemo array `1, 2` ke subsets print karta hai. Order skip-first hai. Khali subset screen pe `-` dikhta hai. Uske baad `2`, phir `1`, phir `1,2`. PermDemo letters `A` aur `B` ke permutations print karta hai. Pehle `AB`, phir `BA`. Dono files poori hain. Output neeche likha hai. Pehle haath se order socho, phir print se match karo.

Interview mein yeh sawal aksar "saare answers lao" ke roop mein aata hai. Ek answer nikaalna alag kaam hai. Saare answers tabhi saaf rehte hain jab undo bhoola na jaye. Isliye yahan formula ratne se pehle do programs ko line by line padho. Chhota input isliye rakha hai taaki poora call tree kaagaz pe sama sake.

## 1. Choose, explore, undo

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: outfit box ek kapda choose karke aage dekhta hai, phir use hata kar agla try karta hai.
en: Swiggy chooses one clothing item, look ahead, then undo that choice. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Outfit choice
subtitle: Jaise Swiggy ek kapda try karke wapas rakh de
nodes: Choose | Explore | Undo
captions: shirt | look | back
pill: ok | ready
step: 1. Kapda lo | Ek shirt is outfit path mein aa gayi | focus: 0
step: 2. Wapas rakho | Agli choice saaf state se shuru hoti hai | focus: 1
step: 3. Undo | "Outfit choice" mein Undo aakhri stop hai, Explore ke baad. Neeche likha "back" batata hai ki is stop pe kya dekhna hai: Undo ka matlab yahan back hai. | focus: 2
:::

### 1.1 Three steps

:::steps
title: Three steps
subtitle: Jaise Three steps ko chhote example se trace karo
nodes: i == a.length | path.length() == a.length | StringBuilder | return
captions: shuru | check | result | edge
pill: ok | trace
step: 1. i == a.length | Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai. | focus: 0
step: 2. path.length() == a.length | Har step ek sentence mein bola ja sakta hai. | focus: 1
step: 3. StringBuilder | Subset mein decision yeh hai: is index ka number path mein aayega, ya is number ko chhod denge. | focus: 2
step: 4. return | Permutation mein decision yeh hai: is letter ko abhi path ke end pe lagana hai, aur kya yeh letter pehle use ho chuka hai. | focus: 3
:::

Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai. Har step ek sentence mein bola ja sakta hai.

Choose. Aap ek decision lete ho. Subset mein decision yeh hai: is index ka number path mein aayega, ya is number ko chhod denge. Permutation mein decision yeh hai: is letter ko abhi path ke end pe lagana hai, aur kya yeh letter pehle use ho chuka hai.

Explore. Decision ke baad aap wahi method dobara call karte ho. Call ke andar index aage badhta hai, ya path lamba hota hai. Yeh recursion hai. Method tab tak call hoti rehti hai jab tak base case na aa jaye. SubsetDemo mein base case `i == a.length` hai. PermDemo mein base case `path.length() == a.length` hai. Base case pe answer `StringBuilder` mein likha jaata hai, phir `return`. Return ka matlab hai call stack se ek level upar aana.

Undo. Return ke baad woh change hatao jo is branch ne kiya tha. Agli branch ko pichli branch ka kachra nahi milna chahiye. PermDemo mein yeh line seedhi likhi hai: `used[i] = false`. SubsetDemo mein path ek naya `String` hai. Caller ka `path` badalta hi nahi, isliye kaatne ki alag line nahi hai. Idea dono jagah ek hai. State kahan rakhi hai, usse undo ki likhai badalti hai.

Ek chhota picture socho. Aap ek darwaze se andar gaye, kamra dekha, aur bahar aaye. Bahar aate waqt darwaza wapas band karna undo hai. Agar darwaza khula chhoot jaye, to agli baar aap galat kamre ko "already open" samajh loge. Backtracking ka poora kaam yahi band karna hai.

### 1.2 Why undo

Socho do kameezein hain, `A` aur `B`, aur ek jhola hai jisme likha hai kaun si kameez pehni hui hai. Aap `A` pehnte ho, phir `B`, photo lete ho. Jhole mein dono true ho jaati hain. Agar aap `A` ko wapas na utaaro, to `B` se shuru hone wali photo ka mauka hi nahi milta. Jhola abhi bhi kehta hai ki `A` pehni hai. Undo ka matlab jhole ko us letter ke liye false karna hai, taaki doosri photo alag order ki ho.

Shared array isliye dhyaan maangta hai kyunki har call wahi array dekhti hai. Naya `String` isliye alag hai kyunki purana path alag object pe pada rehta hai. Jab code `path + a[i]` likhta hai, Java naya `String` banati hai. Purana `path` apni jagah rehta hai. `used[i] = true` purane array ke andar hi likhta hai. Isliye usi array pe wapas `false` likhna padta hai.

Agar PermDemo se `used[i] = false` hata do, to pehli branch `AB` likhkar khatam hogi aur dono flags true reh jaayenge. Bahar wala loop `i = 1` pe `B` ko skip kar dega, kyunki `used[1]` abhi true hai. `BA` ki call shuru hi nahi hogi. Output sirf `AB` reh jaayega. Undo line wahi hai jo doosra order wapas laati hai.

> Yaad rakho: choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.

Subset wale program mein bhi wahi teen steps hain, bas skip aur take do calls hain, aur path copy ki tarah aage jaata hai. Agle section mein un do calls ka order dekhte hain. Order yaad rakhna, kyunki print usi order mein banta hai.

## 2. Subsets

:::company
name: Netflix
hi: Netflix ka outfit box kuch kapde chhod kar kuch rakhta hai. Khali choice bhi ek subset hai. Yeh khule mein dikhta hai: viewer play dabata hai aur woh title stream hona shuru hota hai.
en: Netflix skips some clothes and keep others. An empty choice is still a subset. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Skip or take
subtitle: Jaise Netflix outfit ke hisse chune
nodes: Skip | Take | Set
captions: drop | keep | group
pill: ok | ready
step: 1. Pehle skip | Is kapde ko is outfit se bahar rakho | focus: 0
step: 2. Phir take | Wahi kapda agli branch mein andar aata hai | focus: 1
step: 3. Set | "Skip or take" mein Set aakhri stop hai, Take ke baad. Neeche likha "group" batata hai ki is stop pe kya dekhna hai: Set ka matlab yahan group hai. | focus: 2
:::

### 2.1 Skip then take

:::steps
title: Skip then take
subtitle: Jaise Skip then take ko chhote example se trace karo
nodes: 1 | 2 | n | n = 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Subset ka matlab hai array ke kuch numbers ka group. | focus: 0
step: 2. 2 | Order group ke andar matter nahi karta. | focus: 1
step: 3. n | Khali group bhi ek subset hai. | focus: 2
step: 4. n = 2 | Do numbers 1 aur 2 ke chaar subsets hain: kuch nahi, sirf 2, sirf 1, aur dono. | focus: 3
:::

Subset ka matlab hai array ke kuch numbers ka group. Order group ke andar matter nahi karta. Khali group bhi ek subset hai. Do numbers `1` aur `2` ke chaar subsets hain: kuch nahi, sirf `2`, sirf `1`, aur dono. `2` ki power `n` yahi count hai. `n = 2` pe `4`.

`go` method chaar cheezein leti hai. `a` woh array hai. `i` woh index hai jiske baare mein abhi decision lena hai. `path` ab tak chune hue numbers ka text hai. `out` saare subsets ko ek string mein jodta hai. Shuru mein `i` zero hai aur `path` khali string hai.

Base case tab chalta hai jab `i` array ke end ke barabar ho. Ab koi decision bacha nahi. Agar `out` pehle se khali nahi hai, to pehle `|` lagta hai. Phir path likha jaata hai. Path khali ho to `-` likha jaata hai. Khali string seedha print karoge to screen pe kuch dikhega nahi, isliye dash ek nishaan hai.

Base case ke neeche do calls hain, aur order likhai ka order hai. Pehli call skip hai: `go(a, i + 1, path, out)`. Index aage badhta hai, path wahi rehta hai. Matlab `a[i]` is subset mein nahi aaya. Doosri call take hai. Pehle `next` banta hai. Path khali ho to `next` sirf `a[i]` ka text hai. Path mein pehle se kuch ho to beech mein comma aata hai: `path + "," + a[i]`. Phir `go(a, i + 1, next, out)`.

Array `{1, 2}` pe yeh tree banta hai. Shuru `i = 0`, path khali.

Pehli call `1` ko skip karti hai. Ab `i = 1`, path abhi bhi khali. Uske andar pehli call `2` ko bhi skip karti hai. `i = 2`, base case, path khali, print `-`. Wapas aakar `2` ko liya jaata hai. `next` ban ke `"2"` hota hai. Base case `2` print karta hai.

Jab yeh poori skip-`1` wali branch khatam hoti hai, tab take-`1` chalti hai. Caller ka path abhi bhi khali hai, kyunki skip ne use badla nahi. `next` ban ke `"1"` hota hai. `i = 1` pe phir do calls. `2` skip: path `"1"` print hota hai. `2` take: `next` ban ke `"1,2"` hota hai, woh print hota hai.

Isi order ko code neeche chalata hai. `main` ek `StringBuilder` banata hai, `go` ko `{1, 2}` deta hai, aur poora `out` ek line pe print karta hai.

```java SubsetDemo.java run
public class SubsetDemo {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

`main` ke upar `go` static hai, isliye object banane ki zaroorat nahi. Aap methods wale chapter mein `static` dekh chuke ho. Yahan `static` isliye hai taaki `main` seedha `go` ko call kar sake.

### 2.2 How to read the print

Print ek hi line hai: `-|2|1|1,2`. Char hisse hain, beech mein pipe. Pipe subset ka hissa nahi hai. Pipe sirf alag karne ke liye hai. Pehla hissa tab likha gaya jab `out` khali tha, isliye uske aage pipe nahi hai. Baaki har naye subset se pehle code `out.length() > 0` dekh kar pipe lagata hai.

`-` khali subset hai. Dono numbers skip hue. Yeh valid subset hai. Use bhoolna common galti hai, kyunki khali group sochne mein ajeeb lagta hai. Code use dash se dikha kar bachata hai.

`2` woh subset hai jisme `1` skip hua aur `2` liya gaya. `1` baad mein isliye aata hai kyunki `1` wali take call skip wali call ke return ke baad chalti hai. `1,2` last hai: dono take hue, aur comma tab laga jab path pehle se `"1"` tha.

Agar aap socho ki output `1,2` se shuru hona chahiye, to aap take-first soch rahe ho. Is file mein skip ki call upar likhi hai, take ki call neeche. Jo call upar hai, woh pehle poori hoti hai, uske andar ki base cases pehle print hote hain. Isliye khali subset sabse pehle hai, aur dono numbers wala subset sabse baad mein.

Ek naya number aane pe subsets ki ginti double hoti hai. `{1}` ke do subsets hote: `-` aur `1`. `{1, 2}` ke chaar. `{1, 2, 3}` ke aath. Assignment mein teesra number aap khud paper pe jodoge. Code ko abhi mat badalna. Pehle is line ko un chaar calls se match kar lo.

`StringBuilder` yahan ek hi dabba hai jisme saare subsets judte hain. Har base case usi dabbe mein append karti hai. Isliye output ek `println` se ek line hai, chaar alag lines nahi. Agar har subset pe alag `println` hota, to pipe ki zaroorat nahi padti. Is demo ne ek line chuni hai taaki order ek nazar mein dikhe.

## 3. Permutations

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: outfit box kapdon ka order badal kar dekhta hai, aur pehna hua kapda dubara na le.
en: IRCTC tries clothing in different orders and mark a piece already used. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Order and undo
subtitle: Jaise IRCTC pehne hue kapde ko wapas kare
nodes: Used | Order | Free
captions: flag | path | undo
pill: ok | ready
step: 1. Flag on | Yeh kapda is order mein le liya gaya | focus: 0
step: 2. Flag off | Return ke baad wahi kapda agli order ke liye free hai | focus: 1
step: 3. Free | "Order and undo" mein Free aakhri stop hai, Order ke baad. Neeche likha "undo" batata hai ki is stop pe kya dekhna hai: Free ka matlab yahan undo hai. | focus: 2
:::

### 3.1 A used slot

:::steps
title: A used slot
subtitle: Jaise A used slot ko chhote example se trace karo
nodes: A | B | AB | BA
captions: shuru | check | result | edge
pill: ok | trace
step: 1. A | Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai. | focus: 0
step: 2. B | Subset mein kuch chhod sakte ho. | focus: 1
step: 3. AB | Permutation mein chhodna allowed nahi. | focus: 2
step: 4. BA | A aur B ke do permutations hain: AB aur BA. | focus: 3
:::

Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai. Subset mein kuch chhod sakte ho. Permutation mein chhodna allowed nahi. `A` aur `B` ke do permutations hain: `AB` aur `BA`. Teen letters hon to `3 * 2 * 1`, yaani chhe. Ginti factorial se badhti hai. Do letters pe sirf do line ke tukde hain, isliye trace poora dikhta hai.

`go` yahan `char[] a`, `boolean[] used`, `String path`, aur `StringBuilder out` leti hai. `main` letters `A` aur `B` deti hai. `new boolean[2]` dono slots ko `false` se shuru karta hai. Java mein boolean array ka default `false` hota hai. `false` ka matlab hai yeh letter abhi path mein nahi hai.

Base case tab hai jab path ki length array ki length ke barabar ho. Do letters ho to path mein do characters hone chahiye. Tab ek permutation taiyaar hai. `out` khali na ho to pehle ek space append hota hai, phir path. Isliye dono answers ek hi line pe hain, beech mein space: `AB BA`.

Base case ke neeche ek `for` loop hai. Loop har index ko ek baar choice ki tarah dekhta hai. `if (used[i]) continue` ka matlab hai yeh letter is path mein pehle se hai, agli index pe jao. Warna `used[i] = true` karke letter path ke end pe jod do, aur `go` ko call karo. Call ke baad wali line agle subsection ka undo hai.

`path + a[i]` naya `String` banata hai. `A` ke baad `B` judne pe path `"AB"` hota hai, aur purana `"A"` caller ke paas rehta hai. Letter wapas kaatne ki line path pe nahi hai. Jo cheez shared hai, woh `used` array hai. Wahi undo maangta hai.

### 3.2 Put the choice back

:::steps
title: Put the choice back
subtitle: Jaise Put the choice back ko chhote example se trace karo
nodes: used[i] = false | A | B | i = 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. used[i] = false | Call se wapas aate hi chalta hai. | focus: 0
step: 2. A | Yahi "put the choice back" hai. | focus: 1
step: 3. B | Letter path se isliye gayab hai kyunki path naya string tha aur caller ke paas purana path pada hai. | focus: 2
step: 4. i = 0 | Slot ko false isliye karna hai kyunki array share hai. | focus: 3
:::

Call se wapas aate hi `used[i] = false` chalta hai. Yahi "put the choice back" hai. Letter path se isliye gayab hai kyunki path naya string tha aur caller ke paas purana path pada hai. Slot ko false isliye karna hai kyunki array share hai. Dono ko ek saath samjho: path apne aap purana ho jaata hai, flag ko haath se purana karna padta hai.

`A` aur `B` ka trace yeh hai. Shuru mein dono flags false hain, path khali hai.

Loop `i = 0` pe `A` ko leta hai. Flag zero true hota hai. Call path `"A"` ke saath jaati hai. Andar loop pehle `i = 0` ko skip karta hai, kyunki `A` use ho chuka hai. `i = 1` pe `B` free hai. Flag one true hota hai. Path `"AB"` base case pe pahunchta hai. `out` mein `AB` likha jaata hai. Wapas aate hi `B` ka flag false hota hai. `"A"` wali call ke loop mein aur koi letter nahi. Woh call bhi return karti hai, aur `A` ka flag false ho jaata hai.

Bahar wala loop ab `i = 1` pe `B` ko pehla letter banata hai. Flag one true, path `"B"`. Andar `i = 0` pe `A` free hai. Path `"BA"` base case pe likha jaata hai, usse pehle ek space. Wapas aate hi `A` ka flag false, phir `B` ka flag false. Dono slots phir se khali hain. Loop khatam. `main` poora `out` print karti hai.

Space sirf doosre permutation se pehle aata hai, kyunki pehli baar `out.length()` zero hota hai. Yeh wahi idea hai jo subset mein pipe ka tha. Separator tab lagta hai jab dabbe mein pehle se koi answer ho.

Agar teesra letter `C` hota, to har pehle letter ke baad do bache hue letters ke do order aate. Paper pe order yeh hota: `ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`. Loop hamesha chhote index se bada index try karta hai, isliye `A` se shuru hone wale answers pehle aate hain. Yeh sort nahi hai. Yeh loop ka daayana order hai.

```java PermDemo.java run
public class PermDemo {
    static void go(char[] a, boolean[] used, String path, StringBuilder out) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out);
            used[i] = false;
        }
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
AB BA
```

`continue` us index ko chhodta hai, method ko khatam nahi karta. Yeh operators wale chapter ka loop-control hai. Yahan uska kaam saaf hai: jo letter used hai, uspe explore mat karo. Agle index pe jao, shayad woh free ho.

Dono programs ko ab saath rakh kar dekho. Subset har index pe do calls karta hai, skip phir take, aur index hamesha `i + 1` hota hai. Permutation ek loop se koi bhi bacha hua index chun sakta hai, isliye `used` chahiye. Subset mein index aage badh chuka hota hai, pichla number dobara aane ka sawal hi nahi. Permutation mein pichla letter dobara aa sakta tha, isliye flag usse rokta hai.

Practice mein inhi do files ke numbers se sawal hain. Nayi file likhne se pehle in traces ko bina code dekhe bol kar dekho. Agar `BA` ka undo atak jaye, to section 3.2 ka trace phir se do flags ke saath chalao.

## Complexity

Subsets take-or-skip hain. `n` elements pe `2^n` subsets hain. Har subset ko likhna `O(n)` tak kaam hai, isliye time `O(n * 2^n)` hai. Recursion depth `O(n)` hai. Output khud itna bada hai, isliye `O(2^n)` se behtar algorithm nahi jo saare subsets print kare.

Permutations `n!` hain. Har ek ko likhna `O(n)` hai, time `O(n * n!)`. Used array `O(n)` space, stack `O(n)`. Undo ke bina used slot true reh jaata hai aur agle branch galat ho jaate hain. `n = 0` pe ek khali subset ya ek khali permutation hota hai. Duplicates input pe same permutation baar baar aayegi jab tak aap sorted skip na karo. Is file ke samples mein duplicate nahi hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Subsets | `O(n * 2^n)` | `O(n)` | Take ya skip. Output ka size yahi hai. |
| Permutations | `O(n * n!)` | `O(n)` | Used flag. Undo zaroori. `n = 0` ek khali jawab. |
| Choose k of n | `O(k * C(n, k))` | `O(k)` | Subsets ka hissa. `k` lambai ki combinations. |
| No undo | `wrong` | `O(n)` | Branch ke baad state dirty rehti hai. Bill kam nahi hota, jawab galat hota hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Subsets](https://leetcode.com/problems/subsets/). `O(n * 2^n)`. Khali input ek khali subset. Duplicates hon to Subsets II.

:::answer
**Jawab:** `{1, 2}` ke subsets `-|2|1|1,2` hain. Khali input ek dash hai.

Skip pehle chalti hai, isliye dono numbers chhodne wala subset sabse pehle aata hai aur screen pe `-` dikhta hai. Phir sirf `2`, phir sirf `1`, phir `1,2`. Khali array pe index turant length ke barabar hai, ek hi dash.

```java Dsa19I1.java run
public class Dsa19I1 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    static String subsets(int[] a) {
        StringBuilder out = new StringBuilder();
        go(a, 0, "", out);
        return out.toString();
    }
    public static void main(String[] args) {
        // skip first, then take; an empty input is one dash
        System.out.println(subsets(new int[]{1, 2}));
        System.out.println(subsets(new int[]{}));
    }
}
```

**Expected output**

```output
-|2|1|1,2
-
```

**Time and space:** `n` elements pe `O(n * 2^n)` time hai. Recursion depth `O(n)` space hai.

**Edges:** Khali input ek khali subset. Ek element `1` pe `-|1`. Duplicates hon to yahi code same subset do baar likhega, Subsets II chahiye. Negative numbers text mein waise hi judte hain.
:::

2. [Permutations](https://leetcode.com/problems/permutations/). `O(n * n!)`. Swap wala in-place bhi chalta hai. Undo ya swap back zaroori.

:::answer
**Jawab:** `1` aur `2` ke permutations `12 21` hain. Teen alag numbers pe ginti `6` hai.

Pehle `1` phir free `2` se `12`. Undo `used[1]` aur `used[0]` ke baad `2` pehle aata hai aur `21` banta hai. Teen letters pe `3 * 2 * 1 = 6`. Undo na ho to doosri branch ke flags true reh jaate hain.

```java Dsa19I2.java run
public class Dsa19I2 {
    static void go(int[] a, boolean[] used, String path, StringBuilder out) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out);
            used[i] = false;
        }
    }
    static int count(int n) {
        int c = 1;
        for (int i = 2; i <= n; i++) c *= i;
        return c;
    }
    public static void main(String[] args) {
        // undo the used flag or the next branch cannot reuse the letter
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, new boolean[2], "", out);
        System.out.println(out);
        System.out.println(count(3));
    }
}
```

**Expected output**

```output
12 21
6
```

**Time and space:** Saare permutations `O(n * n!)` time hain. Used array aur stack `O(n)` space hain.

**Edges:** Khali input ek khali permutation. Ek number pe sirf wahi number. Duplicates same line baar baar likhenge jab tak sorted skip na ho. Swap-back wala in-place version bhi undo maangta hai.
:::

3. [Combination Sum](https://leetcode.com/problems/combination-sum/). Same number dobara allowed hai is problem mein. Unlimited branch ko sort aur start index se kaato.

:::answer
**Jawab:** target `6` pe do combinations hain: `3,3` aur `2,2,2`.

Skip pehle `3` ko akela try karti hai. `3` dobara allowed hai, `3+3 = 6`. Phir `2` rehta hai: `2+2+2 = 6`. Start index aage hi badhta hai skip pe, isliye `3,2,2` alag order ban kar duplicate nahi hota. Same index pe rehna reuse hai.

```java Dsa19I3.java run
public class Dsa19I3 {
    static void go(int[] a, int i, int left, String path, StringBuilder out) {
        if (left == 0) {
            if (out.length() > 0) out.append('|');
            out.append(path);
            return;
        }
        if (i == a.length || left < 0) return;
        go(a, i + 1, left, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i, left - a[i], next, out);
    }
    public static void main(String[] args) {
        // stay on the same index so 2 can be chosen again
        StringBuilder out = new StringBuilder();
        go(new int[]{2, 3}, 0, 6, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
3,3|2,2,2
```

**Time and space:** Branch target aur candidates pe depend karti hai. Is chhote input pe do answers hain. Stack depth amount jitni ho sakti hai, space `O(target)`.

**Edges:** Target `0` pe ek khali combination. Koi coin target se bada na ho aur target bacha reh jaaye to koi print nahi. Negative candidate infinite branch bana sakta hai. Duplicate candidates sorted skip maangte hain.
:::

4. [Word Search](https://leetcode.com/problems/word-search/). Board `O(rows * cols * 4^L)`. Visited cell undo karo.

:::answer
**Jawab:** `ab` milta hai, true. `ad` diagonal hai, false.

Board `a b / c d`. `a` se right `b` seedha padosi hai, `ab` ban jaata hai. `d` diagonal hai, chaar direction mein `a` ka neighbour nahi. Visit pe cell `#` ho jaata hai aur return pe purana letter wapas aa jaata hai, warna doosra word toot-ta board padhta.

```java Dsa19I4.java run
public class Dsa19I4 {
    static boolean exist(char[][] b, String w) {
        for (int r = 0; r < b.length; r++) {
            for (int c = 0; c < b[0].length; c++) {
                if (dfs(b, w, r, c, 0)) return true;
            }
        }
        return false;
    }
    static boolean dfs(char[][] b, String w, int r, int c, int k) {
        if (k == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(k)) return false;
        char save = b[r][c];
        b[r][c] = '#';
        boolean ok = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1)
            || dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
        b[r][c] = save;
        return ok;
    }
    public static void main(String[] args) {
        // mark the cell, then put the letter back for the next branch
        char[][] b = {{'a', 'b'}, {'c', 'd'}};
        System.out.println(exist(b, "ab"));
        System.out.println(exist(b, "ad"));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Har cell se `4^L` jaisi branch. Time `O(rows * cols * 4^L)` hai. Stack `O(L)` space hai.

**Edges:** Khali word true hai, length `0` turant mil jaati hai. Ek cell aur wahi letter true. Word board se lamba ho to false. Duplicate letter wahi cell do baar use nahi kar sakta jab tak undo ke baad naya path na ho.
:::

5. [N-Queens](https://leetcode.com/problems/n-queens/). Row by row. Columns aur diagonals `O(n)` space. `n = 1` ek solution.

:::answer
**Jawab:** `n = 1` pe `1` solution hai. `n = 4` pe `2` solutions hain.

Ek row mein ek queen. `n = 1` pe ek hi column hai, koi clash nahi. `n = 4` pe columns aur dono diagonals `4` queens ko do alag tarikon se baithate hain. Undo na ho to pehli queen agle row ke columns ko galat lock kar deti hai.

```java Dsa19I5.java run
public class Dsa19I5 {
    static int count(int n) {
        boolean[] col = new boolean[n];
        boolean[] d1 = new boolean[2 * n];
        boolean[] d2 = new boolean[2 * n];
        return place(0, n, col, d1, d2);
    }
    static int place(int r, int n, boolean[] col, boolean[] d1, boolean[] d2) {
        if (r == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            int a = r - c + n, b = r + c;
            if (col[c] || d1[a] || d2[b]) continue;
            col[c] = d1[a] = d2[b] = true;
            ways += place(r + 1, n, col, d1, d2);
            col[c] = d1[a] = d2[b] = false;
        }
        return ways;
    }
    public static void main(String[] args) {
        // one queen per row, undo the column and both diagonals
        System.out.println(count(1));
        System.out.println(count(4));
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Row by row branch. Columns aur diagonals `O(n)` space hain. Time solutions jitni branches, roughly exponential.

**Edges:** `n = 1` ek solution. `n = 2` aur `n = 3` pe `0`, do queens same chhoti board pe clash karti hain. `n = 0` ek khali placement, count `1`, lekin board nahi hai. Duplicate column flag true reh jaaye to doosra solution mar jaata hai.
:::

6. [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/). Cuts `O(n * 2^n)` ke aas-paas. Beech ka substring palindrome check `O(n)` ho sakta hai.

:::answer
**Jawab:** `aab` ke `2` partitions hain: `a|a|b` aur `aa|b`.

Index `0` se `a` palindrome hai, phir `a`, phir `b`. Doosra cut `aa` palindrome hai, bacha `b`. `aab` poora palindrome nahi, kyunki pehla `a` aur aakhri `b` alag hain. Count `2`.

```java Dsa19I6.java run
public class Dsa19I6 {
    static int count(String s) {
        return cut(s, 0);
    }
    static int cut(String s, int i) {
        if (i == s.length()) return 1;
        int ways = 0;
        for (int j = i; j < s.length(); j++) {
            if (pal(s, i, j)) ways += cut(s, j + 1);
        }
        return ways;
    }
    static boolean pal(String s, int i, int j) {
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // a|a|b and aa|b are the two cuts of aab
        System.out.println(count("aab"));
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Cuts `O(n * 2^n)` ke aas-paas hain. Har palindrome check `O(n)` ho sakta hai. Stack `O(n)` space hai.

**Edges:** Khali string ek khali partition, count `1`. Ek letter hamesha `1`. Saare same letters zyada cuts dete hain. Duplicate characters palindrome bana sakte hain, alag letters beech mein false.
:::

7. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). Catalan calls. Open count close se kam na ho. `n = 0` ek khali string.

:::answer
**Jawab:** `n = 2` pe `(())` aur `()()` hain. `n = 0` pe ek khali string hai, count `1`.

Pehle do open, phir do close: `(())`. Wapas aakar ek open ke baad close, phir open, phir close: `()()`. Close tabhi lagta hai jab `close < open`. `n = 0` pe length `0` turant poori hai, ek khali jawab.

```java Dsa19I7.java run
public class Dsa19I7 {
    static void go(int n, int open, int close, String path, StringBuilder out) {
        if (path.length() == 2 * n) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        if (open < n) go(n, open + 1, close, path + "(", out);
        if (close < open) go(n, open, close + 1, path + ")", out);
    }
    static int emptyCount(int n) {
        return n == 0 ? 1 : 0;
    }
    public static void main(String[] args) {
        // an open may be added while opens remain; a close only after an open
        StringBuilder out = new StringBuilder();
        go(2, 0, 0, "", out);
        System.out.println(out);
        System.out.println(emptyCount(0));
    }
}
```

**Expected output**

```output
(()) ()()
1
```

**Time and space:** Calls Catalan shape ki hain, `n = 2` pe do strings. Stack `O(n)` space hai.

**Edges:** `n = 0` ek khali string. `n = 1` sirf `()`. Close pehle likhna galat hai, guard use rokta hai. Duplicate generation tab hoti hai jab open/close ka order check hat jaaye.
:::

## Summary

- **1. Choose, explore, undo.** Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai.
- **2. Subsets.** Subset ka matlab hai array ke kuch numbers ka group.
- **3. Permutations.** Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai.
- choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `{1, 2}` pe skip-first order mein chaar subsets kaun se hain, aur khali subset screen pe kaise dikhta hai?

:::answer
**Jawab:** char subsets `-`, `2`, `1`, aur `1,2` hain. Khali subset screen pe `-` hai.

Skip `1`, skip `2`: path khali, dash. Skip `1`, take `2`: `2`. Take `1`, skip `2`: `1`. Take `1`, take `2`: `1,2`. Khali string seedha print karoge to dikhegi nahi, isliye dash.

```java Dsa19Q1.java run
public class Dsa19Q1 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // empty path prints as a dash so the blank subset is visible
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

**Time and space:** `n = 2` pe `4` subsets, time `O(n * 2^n)`. Stack `O(n)`.

**Edges:** Khali array ek dash. Ek number `1` pe `-|1`. Duplicate `1, 1` same shape do baar likhega. Negative number path mein minus ke saath judega.
:::

2. SubsetDemo mein take wali call skip wali call ke baad kyun chalti hai?

:::answer
**Jawab:** take baad mein chalti hai kyunki skip wali call code mein upar hai aur poori return hone ke baad hi take shuru hoti hai.

Isi wajah se print `-` aur `2` pehle aate hain. `1` aur `1,2` tab aate hain jab skip-`1` wali branch khatam ho chuki ho. Take ko upar likhoge to order ulta ho jaayega.

```java Dsa19Q2.java run
public class Dsa19Q2 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // the skip call is written above the take call, so it finishes first
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

**Time and space:** Dono calls milkar `O(n * 2^n)` time hain. Stack `O(n)` hai.

**Edges:** Khali array pe koi take ya skip call nahi, seedha base case. Ek element pe skip dash pehle, take number baad mein. Duplicate element order nahi badalta, sirf text dohraata hai.
:::

3. `path + "," + a[i]` tab hi comma kyun lagata hai jab path pehle se khali nahi hai?

:::answer
**Jawab:** comma tab lagta hai jab path pehle se khali nahi hai. Khali path pe sirf `1`. Path `1` pe `1,2`.

Pehla number akele hai, uske aage comma lagoge to `,1` ban jaayega, jo subset nahi dikhta. Doosra number judte waqt beech ka comma separator hai.

```java Dsa19Q3.java run
public class Dsa19Q3 {
    static String next(String path, int value) {
        return path.isEmpty() ? Integer.toString(value) : path + "," + value;
    }
    public static void main(String[] args) {
        // a comma is only a separator between two numbers already chosen
        System.out.println(next("", 1));
        System.out.println(next("1", 2));
    }
}
```

**Expected output**

```output
1
1,2
```

**Time and space:** Ek string jodna `O(L)` time hai, `L` path ki lambai. Space naya string `O(L)`.

**Edges:** Khali path aur koi value na ho to dash alag se likha jaata hai, comma nahi. Ek number pe comma nahi. Do same numbers `1,1` pe comma phir bhi lagta hai. Negative value `-1` path ke end pe judega, comma usse pehle.
:::

4. PermDemo mein `new boolean[2]` ke dono slots shuru mein true hain ya false?

:::answer
**Jawab:** dono slots `false` hain. `true` nahi.

`new boolean[2]` Java ka default `false` bharta hai. `false` ka matlab yeh letter abhi path mein nahi hai. `true` se shuru karte to pehla letter bhi `continue` se chhoot jaata aur `AB` banta hi nahi.

```java Dsa19Q4.java run
public class Dsa19Q4 {
    public static void main(String[] args) {
        // a new boolean array starts false, which means not used yet
        boolean[] used = new boolean[2];
        System.out.println(used[0]);
        System.out.println(used[1]);
    }
}
```

**Expected output**

```output
false
false
```

**Time and space:** Do slots `O(1)` time aur `O(n)` space hain, yahan `n = 2`.

**Edges:** `new boolean[0]` pe koi slot nahi, khali permutation turant base case. `new boolean[1]` ek `false`. Slots ko haath se `true` kar doge to saare letters used dikhenge. Duplicate letters ke liye bhi shuru `false` hi rehta hai.
:::

5. `AB` print hone ke baad `used[1] = false` na likho to `BA` kyun nahi banta?

:::answer
**Jawab:** undo ke saath `AB BA` banta hai. `used[1] = false` na likho to sirf `AB` bachta hai.

`AB` print hote waqt `B` ka flag true hai. Use false na karo to bahar wala loop `i = 1` pe `B` ko pehla letter nahi bana sakta, `continue` ho jaata hai. `A` ka flag bhi true reh jaata hai, isliye `BA` ke andar `A` bhi free nahi milta.

```java Dsa19Q5.java run
public class Dsa19Q5 {
    static void go(char[] a, boolean[] used, String path, StringBuilder out, boolean undo) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out, undo);
            if (undo) used[i] = false;
        }
    }
    public static void main(String[] args) {
        // without clearing used[1], B stays taken and BA never starts
        StringBuilder yes = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", yes, true);
        StringBuilder no = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", no, false);
        System.out.println(yes);
        System.out.println(no);
    }
}
```

**Expected output**

```output
AB BA
AB
```

**Time and space:** Do letters `O(n * n!)` chhote case mein do lines. Used array `O(n)`.

**Edges:** Ek letter pe undo ke bina bhi wahi ek permutation, doosri branch hai hi nahi. Khali array pe flag ka khel nahi. Duplicate `A, A` pe bina undo dono slots true reh jaate hain. Teesra letter ho to saari `B` aur `C` se shuru hone wali lines gir jaati hain.
:::

6. Base case subset mein `i == a.length` hai aur permutation mein `path.length() == a.length` hai. Dono rukne ki shartein apne shabdon mein bolo.

:::answer
**Jawab:** subset rukta hai jab index array ke end `2` pe pahunch jaaye, har number ke skip ya take ka faisla ho chuka ho. Permutation rukta hai jab path ki lambai `2` ho, har slot bhar chuka ho.

Dono numbers `2` hain, matlab alag hai. Subset mein `i == a.length` kuch numbers ko chhodne ke baad bhi true ho sakta hai. Permutation mein path tabhi poora hota hai jab koi letter bacha na ho.

```java Dsa19Q6.java run
public class Dsa19Q6 {
    public static void main(String[] args) {
        // subset stops when every index is decided; perm stops when the path is full
        int[] a = {1, 2};
        int i = 2;
        String path = "AB";
        System.out.println(i);
        System.out.println(path.length());
    }
}
```

**Expected output**

```output
2
2
```

**Time and space:** Dono checks `O(1)` hain. Subset time `O(n * 2^n)`, permutation `O(n * n!)`. Stack dono pe `O(n)`.

**Edges:** Khali array pe subset ka `i` pehle se `0` hai aur length `0` hai, ek khali subset. Permutation ka path pehle se length `0` hai, ek khali line. Ek element pe dono ek faisle ke baad rukte hain. Duplicate se rukne ki shart nahi badalti.
:::

7. Do letters ke do permutations hain. Teesra letter aane pe ginti chhe kyun ho jaati hai?

:::answer
**Jawab:** do letters ke `2` permutations hain. Teesra letter ginti ko `6` kar deta hai.

`A` aur `B` se `AB` aur `BA`. Teesra letter `C` pehle, beech, ya aakhir mein baith sakta hai. Har purane permutation ke `3` jagah hain, `2 * 3 = 6`. Wahi `3 * 2 * 1` hai. Order `ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA` hota.

```java Dsa19Q7.java run
public class Dsa19Q7 {
    static int fact(int n) {
        int c = 1;
        for (int i = 2; i <= n; i++) c *= i;
        return c;
    }
    public static void main(String[] args) {
        // 2! is 2, and 3! is 6 because the new letter can sit in any of three places
        System.out.println(fact(2));
        System.out.println(fact(3));
    }
}
```

**Expected output**

```output
2
6
```

**Time and space:** Ginti `O(n)` mein nikal jaati hai. Saare permutations likhna `O(n * n!)` time aur output space hai.

**Edges:** Zero letters pe `1` khali permutation. Ek letter pe `1`. Duplicate letters factorial se zyada print karenge agar used index ko same letter maane. `n` bada ho to `int` overflow ho sakta hai, ginti ka shape phir bhi `n!` hai.
:::

## Assignment

Paper pe `{1, 2, 3}` ke subsets usi skip-then-take order mein likho jo `go` use karti hai. Khali subset ko `-` likho. Beech mein pipe lagao, jaise SubsetDemo ek line banata hai. Har subset ke saath ek chhota note likho: kaun sa number skip hua aur kaun sa take hua. Aath subsets aane chahiye, kyunki har naya number ginti double karta hai.

Uske baad permutations ka trace likho, code chalaye bina. Letters `A`, `B`, `C` hon to chhe permutations us order mein likho jo `for` loop degi: pehle `A` se shuru, phir `B` se, phir `C` se. Har permutation ke neeche teen flags ka haal likho jab base case chalta hai, aur likho ki return ke baad kaun sa index `false` hota hai. `used[i] = false` hatane pe sirf `ABC` kyun bachega, yeh do-teen sentences mein apne shabdon mein likho. Nayi Java file is assignment ka hissa nahi. Paper ka trace hi jawab hai.

## Q&A

:::qa
Backtracking aur recursion ka farak aap interview mein kaise bataoge?
---
Recursion ka matlab hai method khud ko call karti hai, aur base case pe rukti hai. Call stack us kaam ko sambhalti hai. Factorial jaisa recursion ek hi raasta niche jaata hai aur ek number lekar upar aata hai. Wahan choice ki list nahi hoti.

Backtracking us recursion pe tab baithta hai jab har level pe kai choices hon. Aap ek choice karke explore karte ho, answer record karte ho, phir undo karke doosri choice try karte ho. Subsets aur permutations dono yahi karte hain. Interview mein ek line kaafi hai: recursion call hai, backtracking call ke baad state wapas laane ka qayda hai.
:::

:::qa
SubsetDemo khali subset ko dash kyun banata hai?
---
Khali path ek sahi subset hai. Dono numbers skip hue, aur base case phir bhi chalta hai. Agar code khali string ko seedha append kare, to print mein woh hissa dikhai nahi dega. Padhne wala sochega ki teen subsets hain.

Dash ek nishaan hai, number nahi. Pipe uske baad tab aata hai jab doosra subset judta hai. Isliye line `-` se shuru hoti hai. Agar aap dash ko "galat output" samajh kar hataoge, to khali subset gayab ho jaayega. Ginti `2` ki power `n` se match karna band ho jaayegi.
:::

:::qa
Skip pehle likhne se output ka order kya ban jaata hai?
---
Java method ko upar se neeche chalti hai. `go` ke andar pehli recursive call skip hai, doosri take hai. Skip wali call poori tarah return hone ke baad hi take wali call shuru hoti hai. Isliye `{1, 2}` pe pehle woh subsets aate hain jisme `1` nahi hai.

Pehle `-`, phir `2`. Uske baad `1` liya jaata hai, aur uske andar phir skip-then-take: `1`, phir `1,2`. Agar take ki line upar kar do, to order badal jaayega. Algorithm ka idea same rahega, print ka sequence nahi. Is file ko padhte waqt order ko code ki likhai se jodo, yaad kiye hue sorted order se nahi.
:::

:::qa
Permutation mein used array kyun chahiye, subset mein kyun nahi?
---
Subset har step pe index `i + 1` karta hai. Pichla index wapas decision mein aata hi nahi. Ek number ek subset mein do baar aa hi nahi sakta, kyunki array ke us index pe dobara call nahi hoti.

Permutation agla letter kahin se bhi le sakta hai, aage se ya peeche se. Loop har baar zero se end tak chalti hai. Bina flag ke `A` phir se `A` ke baad lag sakta hai. `used[i]` yeh yaad rakhta hai ki yeh index is path mein le liya gaya hai. `continue` us index ko chhod deta hai. Flag hataoge to repeat letters wale galat strings banne lagenge.
:::

:::qa
used[i] = false call ke baad kyun aata hai, call se pehle kyun nahi?
---
Call se pehle flag true hota hai, taaki andar ki calls is letter ko dobara na lein. Explore us true ke saath hota hai. Jab andar ki saari choices return ho jaayen, tab yeh letter agli bahar wali choice ke liye free chahiye.

Agar false call se pehle likh do, to letter kabhi used dikhega hi nahi. Agar false likhna bhool jao, to letter used hi reh jaata hai. `AB` ke baad `A` aur `B` dono ke slots true reh jaate hain. Bahar wala loop `B` ko pehla letter bana hi nahi pata. Yeh line call ke turant baad aati hai. Yahi backtracking ka undo step hai.
:::

:::qa
String path aur boolean array ki state ek jaise kaise nahi hoti?
---
`String` badalta nahi. `path + a[i]` naya object banata hai aur use agle call ko de deta hai. Caller ke variable `path` mein purana text pada rehta hai. Return hote hi purana text hi maujood hota hai. Alag se kaatne ki line likhne ki zaroorat nahi.

`boolean[]` ek object hai jise saari calls share karti hain. `used[i] = true` usi object ke andar likhta hai. Return hone se array purana nahi ho jaata. Isliye `used[i] = false` haath se likhna padta hai. Interview mein yeh farak bolna kaafi hota hai: jo cheez nayi ban kar pass hoti hai, woh apne aap undo ho jaati hai. Jo cheez shared array mein likhi jaati hai, use wapas mitao.
:::

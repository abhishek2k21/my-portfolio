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
name: Flipkart
hi: Ek system jaise Flipkart ka outfit box ek kapda choose karke aage dekh sakta hai, phir use hata kar agla try kar sakta hai. Yeh Flipkart ka private code nahi hai.
en: A system like Flipkart's could choose one clothing item, look ahead, then undo that choice. This is an analogy, not Flipkart's source code.
:::

:::steps
title: Outfit choice
subtitle: Jaise Flipkart ek kapda try karke wapas rakh de
nodes: Choose | Explore | Undo
captions: shirt | look | back
pill: ok | ready
step: 1. Kapda lo | Ek shirt is outfit path mein aa gayi | focus: 0
step: 2. Wapas rakho | Agli choice saaf state se shuru hoti hai | focus: 1
step: 3. Undo | Yeh node Undo hai. Picture mein iska kaam back hai. | focus: 2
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
name: Flipkart
hi: Ek system jaise Flipkart ka outfit box kuch kapde chhod kar kuch rakh sakta hai. Khali choice bhi ek subset hai. Yeh Flipkart ka private code nahi hai.
en: A system like Flipkart's could skip some clothes and keep others. An empty choice is still a subset. This is an analogy, not Flipkart's source code.
:::

:::steps
title: Skip or take
subtitle: Jaise Flipkart outfit ke hisse chune
nodes: Skip | Take | Set
captions: drop | keep | group
pill: ok | ready
step: 1. Pehle skip | Is kapde ko is outfit se bahar rakho | focus: 0
step: 2. Phir take | Wahi kapda agli branch mein andar aata hai | focus: 1
step: 3. Set | Yeh node Set hai. Picture mein iska kaam group hai. | focus: 2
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
step: 4. n = 2 | Do numbers aur ke chaar subsets hain: kuch nahi, sirf , sirf , aur dono. | focus: 3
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
name: Flipkart
hi: Ek system jaise Flipkart ka outfit box kapdon ka order badal kar dekh sakta hai, aur pehna hua kapda dubara na le. Yeh Flipkart ka private code nahi hai.
en: A system like Flipkart's could try clothing in different orders and mark a piece already used. This is an analogy, not Flipkart's source code.
:::

:::steps
title: Order and undo
subtitle: Jaise Flipkart pehne hue kapde ko wapas kare
nodes: Used | Order | Free
captions: flag | path | undo
pill: ok | ready
step: 1. Flag on | Yeh kapda is order mein le liya gaya | focus: 0
step: 2. Flag off | Return ke baad wahi kapda agli order ke liye free hai | focus: 1
step: 3. Free | Yeh node Free hai. Picture mein iska kaam undo hai. | focus: 2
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
step: 4. BA | aur ke do permutations hain: aur . | focus: 3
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
2. [Permutations](https://leetcode.com/problems/permutations/). `O(n * n!)`. Swap wala in-place bhi chalta hai. Undo ya swap back zaroori.
3. [Combination Sum](https://leetcode.com/problems/combination-sum/). Same number dobara allowed hai is problem mein. Unlimited branch ko sort aur start index se kaato.
4. [Word Search](https://leetcode.com/problems/word-search/). Board `O(rows * cols * 4^L)`. Visited cell undo karo.
5. [N-Queens](https://leetcode.com/problems/n-queens/). Row by row. Columns aur diagonals `O(n)` space. `n = 1` ek solution.
6. [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/). Cuts `O(n * 2^n)` ke aas-paas. Beech ka substring palindrome check `O(n)` ho sakta hai.
7. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). Catalan calls. Open count close se kam na ho. `n = 0` ek khali string.
## Summary

- **1. Choose, explore, undo.** Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai.
- **2. Subsets.** Subset ka matlab hai array ke kuch numbers ka group.
- **3. Permutations.** Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai.
- choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `{1, 2}` pe skip-first order mein chaar subsets kaun se hain, aur khali subset screen pe kaise dikhta hai?

:::answer
`{1, 2}` se shuru karo. SubsetDemo array `1, 2` ke subsets print karta hai. PermDemo letters `A` aur `B` ke permutations print karta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. SubsetDemo mein take wali call skip wali call ke baad kyun chalti hai?

:::answer
Sawal ke sample se shuru karo. `2` woh subset hai jisme `1` skip hua aur `2` liya gaya. `1` baad mein isliye aata hai kyunki `1` wali take call skip wali call ke return ke baad chalti hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `path + "," + a[i]` tab hi comma kyun lagata hai jab path pehle se khali nahi hai?

:::answer
`path + "," + a[i]` se shuru karo. Base case ke neeche do calls hain, aur order likhai ka order hai. Pehli call skip hai: `go(a, i + 1, path, out)`. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. PermDemo mein `new boolean[2]` ke dono slots shuru mein true hain ya false?

:::answer
`new boolean[2]` se shuru karo. Socho do kameezein hain, `A` aur `B`, aur ek jhola hai jisme likha hai kaun si kameez pehni hui hai. Aap `A` pehnte ho, phir `B`, photo lete ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `AB` print hone ke baad `used[1] = false` na likho to `BA` kyun nahi banta?

:::answer
`AB`, `used[1] = false`, `BA` se shuru karo. Return ke baad woh change hatao jo is branch ne kiya tha. Agli branch ko pichli branch ka kachra nahi milna chahiye. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Base case subset mein `i == a.length` hai aur permutation mein `path.length() == a.length` hai. Dono rukne ki shartein apne shabdon mein bolo.

:::answer
`i == a.length`, `path.length() == a.length` se shuru karo. Base case tab hai jab path ki length array ki length ke barabar ho. Do letters ho to path mein do characters hone chahiye. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Do letters ke do permutations hain. Teesra letter aane pe ginti chhe kyun ho jaati hai?

:::answer
Sawal ke sample se shuru karo. Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai. `A` aur `B` ke do permutations hain: `AB` aur `BA`. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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

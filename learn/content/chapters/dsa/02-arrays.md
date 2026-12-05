---
title: Arrays
slug: arrays
section: dsa
description: Prefix sums se range sum, right rotate, aur Kadane ka best consecutive sum.
tags: [arrays, prefix-sum, rotation]
---

## Introduction

Array aap pehle bana chuke ho. Slot, index, aur `length` jaan liye hain. DSA mein array sirf storage nahi rehta. Usi line pe sawal pooche jaate hain. "Is range ka sum kya hai?" aur "poori line ko ek kadam right khiska do." Dono sawal naye array rules nahi maangte. Woh purane index ko tez aur surakshit banaate hain.

Is chapter mein teen sawal hain. Prefix sum ek baar jod ke baad range ko subtraction kyun bana deta hai? Right rotate mein last value pehle kyun bachani padti hai, aur index kis disha mein chalna chahiye? Fixed size aur off-by-one in dono programs ko kahan kaat sakte hain?

Examples chhote hain, taaki aap ungli pe gino. Pehla array `2, 1, 3, 4` hai. Prefix ka ant `10` hai. Indexes `1` se `3` tak ka sum `8` hai. Doosra array `1, 2, 3, 4` hai. Right by one ke baad woh `4, 1, 2, 3` banega. Program har slot print nahi karta. Jo lines aati hain, unhe poori line se milao. Beech ka number gayab nahi hota. Woh sirf print nahi hota.

Backend mein yeh ideas bill ki running total aur ek queue ke last item ko front pe laane jaisi cheezon mein dikhte hain. Pehle chaar slots pe saaf trace karo. Badi list usi rule se chalegi.

## 1. Prefix sums

:::company
name: Flipkart
hi: Ek system jaise Flipkart cart ki running total pehle se rakh sakta hai, taaki ek price range ek subtraction se nikal aaye. Yeh Flipkart ka checkout code nahi hai.
en: A system like Flipkart could store a cart's running total so one price range comes out with a subtraction. This is not Flipkart's checkout code.
:::

:::steps
title: Cart prefix
subtitle: Jaise Flipkart cart ke prefix total se range bill nikale
nodes: [2] | [3] | [6] | [10]
captions: start | so far | so far | all
pill: ok | one subtract
step: 1. Pehla item | Prefix seedha us item ki price | focus: 0
step: 2. Aage jodo | Left ka total plus apni price | focus: 1
step: 3. Range bill | Ant minus shuru se pehle wala slot | focus: 2
step: 4. [10] | Yeh node [10] hai. Picture mein iska kaam all hai. | focus: 3
:::

Har baar range ko shuru se jodna mehnga ho jaata hai. Prefix us jod ko pehle se rakh leta hai. Ek slot yeh yaad rakhta hai ki yahan tak ka total kya hai.

### 1.1 Build the prefix

:::steps
title: Build the prefix
subtitle: Jaise Build the prefix ko chhote example se trace karo
nodes: pre[i] | a[0] | a[i] | 2, 1, 3, 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. pre[i] | ka matlab hai se tak ka sum, dono ends samet. | focus: 0
step: 2. a[0] | Yeh wahan tak ka jama hua hisaab hai. | focus: 1
step: 3. a[i] | Jaise cricket mein har over ke baad scoreboard total dikhati hai, over ka alag run nahi. | focus: 2
step: 4. 2, 1, 3, 4 | Agla sawal total se nikalta hai, shuru se ginti dobara nahi. | focus: 3
:::

`pre[i]` ka matlab hai `a[0]` se `a[i]` tak ka sum, dono ends samet. Yeh sirf `a[i]` nahi hai. Yeh wahan tak ka jama hua hisaab hai. Jaise cricket mein har over ke baad scoreboard total dikhati hai, over ka alag run nahi. Agla sawal total se nikalta hai, shuru se ginti dobara nahi.

Array `2, 1, 3, 4` hai. `pre[0]` seedha `a[0]` hai, yaani `2`. Iske left mein kuch nahi, isliye jodne ke liye koi purana total nahi. Loop `i = 1` se chalta hai. `pre[1] = pre[0] + a[1] = 2 + 1 = 3`. `pre[2] = 3 + 3 = 6`. `pre[3] = 6 + 4 = 10`. Ant wala `10` poore array ka sum hai. Program yahi `pre[3]` print karta hai.

Loop `1` se kyun? `i = 0` pe `pre[i - 1]` likhoge to `pre[-1]` maangoge. Woh slot hai hi nahi. Program crash karega. Pehla slot haath se bharna padta hai. Baaki slots apne left neighbor ka total lete hain aur apni value jodte hain. Yeh ek hi formula hai, bas pehli jagah formula ko kinaara chahiye.

```text
pre[0] = a[0];
pre[i] = pre[i - 1] + a[i];
```

Naya array `pre` utna hi lamba hai jitna `a`. Yeh extra space `O(n)` hai. Time bhi ek loop hai, `O(n)`. Hum yeh kiraya isliye dete hain kyunki baad ke range sawal loop nahi chalayenge. Ek baar banao, kai baar ghatao. Is sample mein sawal ek hi hai. Habit phir bhi wahi rakho. Interview mein sawal kai hote hain.

### 1.2 A range sum

Indexes `1, 2, 3` ki values `1, 3, 4` hain. Unka sum `8` hai. `pre[3]` mein yeh teen bhi hain, aur index `0` ki value `2` bhi hai. `pre[3]` hai `10`. `pre[0]` hai `2`. `10 - 2 = 8`. Subtraction ne woh hissa hata diya jo range se pehle pada tha.

Rule yaad rakho. Sum from index `L` to index `R` tab `pre[R] - pre[L - 1]` hai jab `L` zero nahi hai. `L - 1` range ke shuru se ek pehle wala slot hai. Yahan `L` hai `1` aur `R` hai `3`, isliye `pre[3] - pre[0]`. Log kabhi `pre[3] - pre[1]` likh dete hain, kyunki range `1` se shuru hoti dikhti hai. `pre[1]` khud `3` hai, jisme `a[1]` shaamil hai. Use ghataoge to `a[1]` bhi hat jayega. Bachega `7`, jo galat hai. Hataane wala index start nahi hai. Start se ek kadam pehle hai.

Agar range index `0` se shuru ho, to left mein kuch hatane ko nahi hai. Tab poora `pre[R]` hi jawab hai. Is program ne woh case nahi liya. Isne beech ki range li, taaki subtraction dikhe. Dono cases ek hi idea hain. "Range se pehle ka total hatao." Zero se shuru pe pehle ka total `0` hai.

Kyun yeh ek step hai? Bina prefix ke `1 + 3 + 4` ke liye teen jod chahiye. Range lambi ho to utne hi jod chahiye. Prefix ke baad lambi range bhi ek subtraction hai. Build ka loop pehle hi kharch ho chuka hai. Yeh tab jeetta hai jab same array pe kai ranges poochi jaayein. Ek hi range pe bhi samajh lo, kyunki yahi line baad mein baar baar aayegi.

```java PrefixSum.java run
public class PrefixSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        int sum = pre[3] - pre[0];
        System.out.println(pre[3]);
        System.out.println(sum);
    }
}
```

**Expected output**

```output
10
8
```

Pehli line `pre[3]` hai. `2 + 1 + 3 + 4 = 10`. Doosri line `pre[3] - pre[0]` hai, yaani `10 - 2 = 8`. Woh indexes `1` se `3` ka sum hai: `1 + 3 + 4`. Index `0` ki value `2` is range mein nahi hai. Isliye woh ghatai gayi.

## 2. Rotate

:::company
name: Flipkart
hi: Ek system jaise Flipkart cart ki aakhri item ko front pe la sakta hai aur baaki items ko ek kadam right khiska sakta hai. Yeh Flipkart ka cart engine nahi hai.
en: A system like Flipkart could move the last cart item to the front and shift every other item one step to the right. This is not Flipkart's cart engine.
:::

:::steps
title: Right by one
subtitle: Jaise Flipkart cart ka last item front pe aaye
nodes: 4 | 1 | 2 | 3
captions: front | shifted | shifted | end
pill: ok | in place
step: 1. Last bachaao | 4 ek variable mein, overwrite se pehle | focus: 0
step: 2. End se likho | Har slot apne left neighbour ko le | focus: 1
step: 3. Front pe | Saved 4 index 0 pe | focus: 0
step: 4. 2 | Yeh node 2 hai. Picture mein iska kaam shifted hai. | focus: 2
step: 5. 3 | Yeh node 3 hai. Picture mein iska kaam end hai. | focus: 3
:::

Right rotate by one ka matlab hai har value ek index aage chali jaaye. Jo value aakhri slot pe thi, woh front pe aa jaaye. Array ki length nahi badalti. Sirf values ghoomti hain.

### 2.1 Right by one

:::steps
title: Right by one
subtitle: Jaise Right by one ko chhote example se trace karo
nodes: 1, 2, 3, 4 | 4, 1, 2, 3 | 4 | 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 2, 3, 4 | Right by one ke baad hum chahte hain. | focus: 0
step: 2. 4, 1, 2, 3 | jo index pe tha, woh index pe hai. | focus: 1
step: 3. 4 | jo index pe tha, woh index pe hai. | focus: 2
step: 4. 3 | Koi number naya nahi bana. | focus: 3
:::

Array `1, 2, 3, 4` hai. Right by one ke baad hum `4, 1, 2, 3` chahte hain. `4` jo index `3` pe tha, woh index `0` pe hai. `1` jo index `0` pe tha, woh index `1` pe hai. `2` ek kadam right. `3` ek kadam right. Koi number naya nahi bana. Koi number delete nahi hua. Sab wahi chaar hain, bas unki jagah badli hai.

Last value pehle `last` mein bachao. Yahan `last` hai `4`. Agar aap use pehle na bachao, to shift us slot ko overwrite kar dega. `4` mitt jayega. Baad mein front pe rakhne ke liye kuch nahi bachega. `last` ek hi variable hai. Poora doosra array nahi. Extra space `O(1)` hai. Yeh pichhle chapter wala in-place idea hai.

Phir loop peeche se chalta hai. `i` ki shuruaat `length - 1` hai, yaani `3`. `a[3] = a[2]` se array `1, 2, 3, 3` ban jaata hai. `i = 2` pe `a[2] = a[1]`, array `1, 2, 2, 3`. `i = 1` pe `a[1] = a[0]`, array `1, 1, 2, 3`. Loop rukta hai. Ab `a[0] = last`, array `4, 1, 2, 3`. Yahi maang tha.

Program `a[0]`, `a[1]`, aur `a[3]` print karta hai. Woh `4`, `1`, aur `3` hain. Index `2` ki value `2` print nahi hoti. Poori line phir bhi `4, 1, 2, 3` hai. Output ki teen lines ko adhoori line mat samajhna. Teen indexes choose kiye gaye hain.

### 2.2 Index movement

Har slot apne left neighbor ko apne andar le leta hai. `a[i] = a[i - 1]` ka yahi matlab hai. Value ek kadam right chali. Left slot abhi purana pada hai, jab tak loop us tak na pahunche. Isliye disha right se left hai. Pehle right wala slot likho. Uske baad left wala.

Agar ulta chalo, left se right, to pehli hi likhai nuqsan karti hai. `a[1] = a[0]` original `2` ko mita deta hai. Index `2` ko original `2` chahiye tha. Woh gayab ho chuka hota hai. Aage ki saari values ek hi number se bhar jaati. Peeche se chalna isliye suraksha hai. Jis slot ko aap overwrite karte ho, uski purani value pehle hi right mein copy ho chuki hoti hai. Aakhri slot ki purani value `last` mein hai. Usse right mein rakhne ki jagah nahi thi. Isliye woh alag variable mein hai.

Loop `i > 0` pe rukta hai. `i = 0` chaloge to `a[0] = a[-1]` likhoge. Negative index crash karta hai. Index `0` ko neighbor se nahi bhara jaata. Use `last` se bhara jaata hai. Do alag kadam hain. Unhe ek loop mein mat ghusa dena.

```text
last = a[length - 1]
a[i] = a[i - 1]    // i end se 1 tak
a[0] = last
```

Ek se zyada kadam right ghumana isi idea ka bada bhai hai. Naya index `(purana index + k) mod length` hota hai. `k = 1` pe yahi program seedha dikhta hai. `mod` isliye kyunki aakhri se aage front hai. Is chapter mein `k` sirf `1` hai, taaki aap shift ko line pe dekh sako. Bada `k` tab likhna jab yeh ek kadam aankh se clear ho.

```java RotateRight.java run
public class RotateRight {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3, 4};
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];
        a[0] = last;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
4
1
3
```

Shuru ki line `1, 2, 3, 4` thi. Right by one ke baad line `4, 1, 2, 3` hai. `a[0]` hai `4`. `a[1]` hai `1`. `a[3]` hai `3`. Beech ka `a[2]` hai `2`. Woh print nahi hua. Teen lines teen indexes hain, poori chhupi hui value nahi.

## 3. Habits

:::company
name: Flipkart
hi: Ek system jaise Flipkart fixed cart mein sirf index 0 se length minus one tak likhe, kyunki ek aage wala slot hai hi nahi. Yeh Flipkart ki memory limit nahi hai.
en: A system like Flipkart could write a fixed cart only from index 0 through length minus one, because the next slot does not exist. This is not a Flipkart memory limit.
:::

:::steps
title: Safe slots
subtitle: Jaise Flipkart cart ke index 0 se aakhri slot tak hi chalain
nodes: [0] | [1] | [2] | [3]
captions: ok | ok | ok | last
pill: bad | no [4]
step: 1. Length 4 | Valid indexes 0, 1, 2, aur 3 | focus: 3
step: 2. Ek aage | Slot 4 crash karta hai | focus: 1
step: 3. Range | Hataane wala index start se ek pehle hai | focus: 2
step: 4. [0] | Yeh node [0] hai. Picture mein iska kaam ok hai. | focus: 0
:::

Yeh dono programs naye syntax nahi sikhate. Woh purani do galtiyan pakadte hain. Size fixed hai. Index ek se ulajh jaata hai.

### 3.1 Fixed size

:::steps
title: Fixed size
subtitle: Jaise Fixed size ko chhote example se trace karo
nodes: new int[a.length] | a[4] | 4 | 0, 1, 2, 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. new int[a.length] | utne hi slots banata hai jitne abhi hain. | focus: 0
step: 2. a[4] | Chaar numbers pe chaar slots. | focus: 1
step: 3. 4 | Aap nahi likh sakte jab length hai. | focus: 2
step: 4. 0, 1, 2, 3 | Rotate paanchva slot nahi kholta. | focus: 3
:::

`new int[a.length]` utne hi slots banata hai jitne abhi hain. Chaar numbers pe chaar slots. Aap `a[4]` nahi likh sakte jab length `4` hai. Valid indexes `0, 1, 2, 3` hain. Rotate paanchva slot nahi kholta. Woh chaar slots ke andar values ghumata hai. Prefix bhi doosri tray mein utni hi length maangta hai. Lambi tray khud nahi badhti.

Java core mein yeh rule aa chuka hai. DSA mein yeh rule aur zaroori hai, kyunki algorithm "ek jagah aur chahiye" jaisa sochne lagti hai. Extra jagah chahiye to naya array bolo, size ke saath. Purane array ko lambi mat samajhna. `length` final hai. Use assign nahi kar sakte.

Agar rotation ko aap naye array mein likho, to woh bhi sahi ho sakta hai. Har nayi jagah `(i + 1) mod length` se bhar do, aur last ko front pe. Space `O(n)` ho jayegi. Is chapter ka rotate `O(1)` extra space rakhta hai, kyunki interview mein yeh sawal aksar yahi maangta hai. Dono sahi hain. Unka bill alag hai. Bill pehle se soch ke chuno.

### 3.2 Off-by-one

Off-by-one ka matlab hai range ek slot se aage ya peeche. Array mein yeh crash hai, ya chup chaap galat sum. Dono programs mein yeh khatra alag jagah baitha hai.

Prefix mein loop `i = 1` se `i < a.length` tak hai. `i <= a.length` aakhri chakkar mein `a[4]` padhega. Woh slot nahi hai. Range sum mein `pre[L - 1]` tab hi likho jab `L > 0`. `L` ko khud mat ghatao. Upar `pre[3] - pre[1]` wala `7` isi off-by-one ka hisaab hai. Code chalta rahega. Jawab galat hoga. Crash nahi, jhoot. Yeh zyada khatarnak hai, kyunki test na ho to aap maan loge.

Rotate mein do kinare hain. `i` ko `length - 1` se shuru karo, `length` se nahi. `a[length]` slot nahi hai. Loop ko `i > 0` pe rokna, `i >= 0` pe nahi. Zero pe left neighbor nahi hota. Aur `last` ko shift se pehle padhna. Baad mein padhoge to slot badal chuka hoga. `4` ki jagah koi aur number front pe chala jayega.

> Yaad rakho: index `0` se shuru hota hai. Range se pehle ka total `pre[L - 1]` hai, `pre[L]` nahi. Rotate mein last value pehle bachaao, aur shift ko end se shuru karo.

In galtiyon ko ek baar paper pe likh ke chalao. `2, 1, 3, 4` ka prefix khud banao. Phir `1, 2, 3, 4` ko ek kadam right ghuma ke chaar slots likho. Jo number program print nahi karta, use bhi likho. Aankh ka trace compiler se tez pakadta hai.

## 4. Kadane's algorithm

:::company
name: Uber
hi: Ek system jaise Uber roz ke trip profit ki line se sabse bada lagatar hissa nikal sakta hai. Kadane wahi running sum rakhta hai. Yeh Uber ka private profit number nahi hai.
en: A system like Uber could scan a line of daily trip profit and keep the best consecutive stretch. Kadane keeps that running sum. This is not a private Uber profit figure.
:::

:::steps
title: Best consecutive profit
subtitle: Jaise Uber roz ke profit ka sabse bada hissa chune
nodes: -2 | 1 | 6 | -1
captions: start | restart | best window | all negative
pill: ok | O(n)
step: 1. Shuru | Pehla din -2 hai, abhi yahi best hai | focus: 0
step: 2. Restart | 1, purane -2 mein judne se behtar hai | focus: 0
step: 3. Best window | 4, -1, 2, 1 milkar 6 banate hain | focus: 3
step: 4. All negative | -3, -1, -2 mein sabse kam bura -1 hai | focus: 3
step: 5. 1 | Yeh node 1 hai. Picture mein iska kaam restart hai. | focus: 1
step: 6. 6 | Yeh node 6 hai. Picture mein iska kaam best window hai. | focus: 2
:::

Kadane ek array ke andar woh lagatar hissa dhoondhta hai jiska sum sabse bada ho. Lagatar ka matlab beech mein koi index chhoot nahi sakta. Poori array ka sum alag sawal hai. Yahan aap koi bhi shuru aur koi bhi ant chun sakte ho, bas beech ka hissa poora aana chahiye.

### 4.1 The running sum

:::steps
title: The running sum
subtitle: Jaise The running sum ko chhote example se trace karo
nodes: -2, 1, -3, 4, -1, 2, 1, -5,  | cur | best | -2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. -2, 1, -3, 4, -1, 2, 1, -5, | abhi wale hisse ka sum hai. | focus: 0
step: 2. cur | ab tak ka sabse bada sum hai. | focus: 1
step: 3. best | Dono pehle element se shuru hote hain, yahan . | focus: 2
step: 4. -2 | Har agle index pe ek faisla hai. | focus: 3
:::

Sample yeh hai: `-2, 1, -3, 4, -1, 2, 1, -5, 4`. Do numbers yaad rakho. `cur` abhi wale hisse ka sum hai. `best` ab tak ka sabse bada sum hai. Dono pehle element se shuru hote hain, yahan `-2`.

Har agle index pe ek faisla hai. Purane `cur` mein yeh element jodna behtar hai, ya yeh element akela naya hissa shuru kare? Jo bada ho, wahi naya `cur` hai. Phir `best` ko `cur` se update karo agar `cur` bada ho.

Ungli se chalo.

`1` aata hai. `-2 + 1` hai `-1`. Akela `1` bada hai. `cur` ban ke `1`. `best` bhi `1`. Purana negative hissa chhoot gaya.

`-3` aata hai. `1 + -3` hai `-2`. Akela `-3` usse chhota hai. `cur` ban ke `-2`. `best` `1` pe rukta hai.

`4` aata hai. `-2 + 4` hai `2`. Akela `4` bada hai. `cur` ban ke `4`. `best` ban ke `4`. Naya hissa yahin se shuru hua.

`-1` aata hai. `4 + -1` hai `3`. Akela `-1` chhota hai, isliye hissa toota nahi. `cur` hai `3`. `best` abhi `4` hai.

`2` aata hai. `3 + 2` hai `5`. `cur` aur `best` dono `5`.

`1` aata hai. `5 + 1` hai `6`. `cur` aur `best` dono `6`. Yeh window `4, -1, 2, 1` hai.

`-5` aata hai. `6 + -5` hai `1`. Akela `-5` chhota hai, isliye `cur` `1` rehta hai. `best` `6` pe rukta hai. Window khatam nahi hui ek negative se, kyunki jod abhi positive hai. `best` pehle se bada hai, isliye woh nahi girta.

`4` aata hai. `1 + 4` hai `5`. `cur` hai `5`. `best` `6` se chhota hai, isliye `6` hi rehta hai.

Har index ek baar dikhta hai. Nested loop har shuru aur har ant ki jodi dekhta, woh `O(n^2)` hai. Kadane ek hi walk hai, isliye time `O(n)` hai. Extra memory do variables hain, `cur` aur `best`. Space `O(1)` hai. Input array alag se gina nahi jaata.

Khali array is method ke liye allowed nahi hai. `a[0]` padhte hi program gir jaayega. Caller ko pehle length check karni chahiye. Ek element pe loop chalti hi nahi. Woh element hi best hai, chahe woh negative ho.

### 4.2 All negative, and a zero

:::steps
title: All negative, and a zero
subtitle: Jaise All negative, and a zero ko chhote example se trace karo
nodes: -3, -1, -2 | cur | best | -3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. -3, -1, -2 | hai , jo akela se chhota hai. | focus: 0
step: 2. cur | bhi , kyunki bada hai se. | focus: 1
step: 3. best | Akela usse chhota hai, ho jaata hai. | focus: 2
step: 4. -3 | Yahan "sum zero se neeche gira to hissa chhod do" wala rule adhoora hai. | focus: 3
:::

Doosra sample `-3, -1, -2` hai. Pehla `cur` aur `best` `-3` hain. `-1` aata hai. `-3 + -1` hai `-4`, jo akela `-1` se chhota hai. `cur` ban ke `-1`. `best` bhi `-1`, kyunki `-1` bada hai `-3` se. `-2` aata hai. `-1 + -2` hai `-3`. Akela `-2` usse chhota hai, `cur` `-2` ho jaata hai. `best` `-1` pe rukta hai.

Yahan "sum zero se neeche gira to hissa chhod do" wala rule adhoora hai. Sab negative hon to khaali hissa zero nahi milta. Sawal kam se kam ek element maangta hai. Sabse kam bura element hi jawab hai. Is sample mein `-1`.

Teesra sample `{0}` hai. Loop nahi chalti. Print `0` hai. Zero ek valid subarray hai. Woh na to positive window ko har baar beat karta hai, na all-negative rule ko todta hai.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is this stretch, best is the winner so far
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
        System.out.println(maxSum(new int[]{0}));
    }
}
```

**Expected output**

```output
6
-1
0
```

Pehli line classic window hai. Doosri line all-negative case hai. Teesri line ek zero hai. Index print nahi hote. Agar interviewer start aur end index bhi maange, to jab `best` update ho tab `i` ko end bana ke rakho, aur jab `cur` akela element se restart ho tab start ko `i` bana do. Is file ka sawal sirf sum hai.

> Yaad rakho: har index pe ya to purana sum jodo, ya yahin se naya hissa shuru karo. `best` kabhi chhote `cur` ki wajah se neeche nahi aata. Khali array pe `a[0]` mat padhna.

## Complexity

Prefix `pre` utna hi lamba hai jitna `a`. Sample ke sums ek loop mein bante hain, time `O(n)`, space `O(n)`. Uske baad ek range `pre[right] - pre[left - 1]` hai. Woh ek subtraction hai, `O(1)`, chahe range lambi ho. Bina prefix ke har range apna loop chalaati hai. Sau ranges `O(n)` ko sau se guna kar deti hain.

Right rotate ek `last` variable se `O(n)` time aur `O(1)` extra space hai. Nayi array mein likhna bhi `O(n)` time hai, lekin space `O(n)` ho jaati hai. Fixed size ka matlab `a[length] = x` crash hai. Naya element nayi array maangta hai, copy `O(n)`.

Kadane `-2, 1, -3, 4, -1, 2, 1, -5, 4` pe ek walk mein `6` deta hai. Time `O(n)`, space `O(1)`. Har shuru-ant ki jodi `O(n^2)` hoti. Khali array pe `a[0]` mat padhna. Sab negative pe jawab sabse kam bura element hai, zero nahi.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Build the prefix | `O(n)` | `O(n)` | Ek loop, naya array. `pre[0]` pehle element ke barabar shuru hota hai. |
| One range sum | `O(1)` | `O(1)` | Build ke baad sirf ek subtraction. Left `0` pe koi `left - 1` nahi hota. |
| Rotate with `last` | `O(n)` | `O(1)` | Har slot ek baar shift. Ek variable aakhri value bachata hai. |
| Rotate into a new array | `O(n)` | `O(n)` | Result same ho sakta hai. Bill mein poori doosri tray judti hai. |
| Kadane | `O(n)` | `O(1)` | Har index ek choice. `best` peeche nahi girta. Khali input crash hai. |
| Append on a fixed array | `O(n)` | `O(n)` | Purani length nahi badalti. Copy nayi length pe hoti hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Kadane `O(n)`. All-negative aur ek element alag se trace karo.
2. [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/). Build `O(n)`, har query `O(1)`. Bina prefix ke har query `O(n)` hai.
3. [Rotate Array](https://leetcode.com/problems/rotate-array/). `k` bada ho to `k % n` lo. Extra array `O(n)` space hai. Reverse teen baar `O(1)` space hai.
4. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). Ek min aur ek best `O(n)` time `O(1)` space. Har jodi `O(n^2)` hai.
5. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/). Do prefix walks `O(n)`. Zero ko division se mat kaato.
6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/). In place `O(n)` time `O(1)` space. Order of non-zero values mat todo.
7. [Plus One](https://leetcode.com/problems/plus-one/). Aakhri se pehla walk `O(n)`. `999` nayi length maangta hai.
8. [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/). Total ek baar `O(n)`, phir left sum `O(n)`. Na mile to `-1`.
## Summary

- **1. Prefix sums.** Har baar range ko shuru se jodna mehnga ho jaata hai.
- **2. Rotate.** Right rotate by one ka matlab hai har value ek index aage chali jaaye.
- **3. Habits.** Yeh dono programs naye syntax nahi sikhate.
- **4. Kadane's algorithm.** Kadane ek array ke andar woh lagatar hissa dhoondhta hai jiska sum sabse bada ho.
- index `0` se shuru hota hai. Range se pehle ka total `pre[L - 1]` hai, `pre[L]` nahi. Rotate mein last value pehle bachaao, aur shift ko end se shuru karo.
- har index pe ya to purana sum jodo, ya yahin se naya hissa shuru karo. `best` kabhi chhote `cur` ki wajah se neeche nahi aata. Khali array pe `a[0]` mat padhna.
## Practice Questions

1. Array `2, 1, 3, 4` pe `pre[2]` kitna hai, aur woh kaun se indexes ka sum hai?

:::answer
`2, 1, 3, 4`, `pre[2]` se shuru karo. Examples chhote hain, taaki aap ungli pe gino. Right by one ke baad woh `4, 1, 2, 3` banega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Indexes `1` se `3` ka sum `pre[3] - pre[0]` kyun hai? `pre[3] - pre[1]` galat kyun hai?

:::answer
`1`, `3`, `pre[3] - pre[0]`, `pre[3] - pre[1]` se shuru karo. Prefix sum ek baar jod ke baad range ko subtraction kyun bana deta hai? Right rotate mein last value pehle kyun bachani padti hai, aur index kis disha mein chalna chahiye? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Prefix ka loop `i = 0` se kyun nahi chalna chahiye?

:::answer
`i = 0` se shuru karo. Prefix sum ek baar jod ke baad range ko subtraction kyun bana deta hai? Right rotate mein last value pehle kyun bachani padti hai, aur index kis disha mein chalna chahiye? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `1, 2, 3, 4` ko right by one karo to poori line kya banegi? Output mein `2` kyun nahi dikhta?

:::answer
`1, 2, 3, 4`, `2` se shuru karo. Slot, index, aur `length` jaan liye hain. "Is range ka sum kya hai?" aur "poori line ko ek kadam right khiska do." Dono sawal naye array rules nahi maangte. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Rotate ka loop left se right chale to kaun si value pehle mit-ti hai?

:::answer
Sawal ke sample se shuru karo. Har slot apne left neighbor ko apne andar le leta hai. Left slot abhi purana pada hai, jab tak loop us tak na pahunche. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Length `4` wale array pe last valid index kya hai? `a[4]` kya karta hai?

:::answer
`4`, `a[4]` se shuru karo. | Kaam | Time | Space | Kyun | | --- | --- | --- | --- | | Build the prefix | `O(n)` | `O(n)` | Ek loop, naya array. `pre[0]` pehle element ke barabar shuru hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`RangeAndRotate.java` likho. Array `{5, 1, 2, 3}` se prefix banao. Pehla slot haath se bharna. Baaki loop se. Aakhri prefix print karo. Woh `11` hona chahiye, kyunki `5 + 1 + 2 + 3 = 11`.

Phir indexes `1` se `2` ka sum nikaalo. Values `1` aur `2` hain, sum `3`. Use prefix se subtraction se nikaalna, naye loop se jod ke nahi. Doosri line `3` honi chahiye. Dhyan se dekhna: start index `1` hai, isliye ghataane wala prefix index `0` hai.

Uske baad isi array ko, ya ek nayi copy `{5, 1, 2, 3}` ko, right by one ghumao. Last value pehle bachaao. Shift end se karo. Poori nayi line char alag lines pe print karo: `3`, phir `5`, phir `1`, phir `2`. File ka naam aur public class same rakho. Solution yahan mat dhundhna. Trace paper pe karo, phir code likho.

```text
11
3
3
5
1
2
```

## Q&A

:::qa
Prefix sum simple loop se behtar kab hai?
---
Jab same array pe kai ranges poochi jaayein. Build ek baar `O(n)` mein ho jaati hai. Har range uske baad ek subtraction hai. Bina prefix ke har range apna loop chalati hai. Sau lambi ranges poori list ko sau baar padh sakti hain.

Ek hi chhoti range pe jeet chhoti hai. Is chapter ka sample ek hi sawal poochta hai, taaki number saaf dikhe. Habit phir bhi prefix ki rakho jab sawal ka text "kai baar sum" bole. Extra array us speed ka kiraya hai.
:::

:::qa
pre[R] - pre[L] kab sahi hota hai, aur kab nahi?
---
Is chapter ka `pre[i]` index `0` se `i` tak ka sum hai, `i` samet. Range `L` se `R` chahiye to left ka extra hissa `0` se `L - 1` tak hai. Use `pre[L - 1]` se hatao. `pre[L]` khud `a[L]` ko rakh chuka hota hai. Use hatane se range ki shuru ki value bhi chali jaati hai.

`L` agar `0` hai to `L - 1` slot nahi hai. Tab jawab seedha `pre[R]` hai. Code mein yeh alag line honi chahiye, ya prefix ke aage ek zero ka sentinel. Is program ne `L = 1` choose kiya, isliye `pre[0]` maujood tha aur subtraction seedhi thi.
:::

:::qa
Right rotate mein loop ko end se kyun chalana chahiye?
---
Har step left ki value ko right slot mein likhta hai. Right slot ki purani value pehle safe honi chahiye. End se chalne pe woh value ya to aur right ja chuki hoti hai, ya `last` mein padi hoti hai. Left se chalne pe pehli likhai agle slot ka original mita deti hai. Aage ka shift galat number ko aage phenkta hai.

`last` ko loop se pehle padhna isi wajah se hai. Aakhri slot ke right mein koi slot nahi jahan woh value pehle se copy ho. Ek variable us kinare ko sambhalta hai. Phir `a[0]` ko loop ke baad `last` se bhara jaata hai.
:::

:::qa
Rotate ke liye doosra array kab theek hai?
---
Jab extra space allowed ho aur code seedha chahiye ho. Naye array mein index `(i + 1) % length` likh sakte ho. Purana array safe rehta hai. Padhna aasaan hota hai, kyunki aap overwrite ka darr nahi rakhte.

Jab interviewer `O(1)` extra space bole, tab wahi ek `last` wala tareeka chahiye. Dono ka result same ho sakta hai. Bill alag hai. Sawal ki space limit pehle padho, phir tray maango ya na maango.
:::

:::qa
Output mein kuch indexes hi kyun print hote hain?
---
Taaki aap poori line khud banao, sirf aankh se output na utha lo. Prefix wala program ant ka total aur ek range dikhata hai, beech ke `pre[1]` aur `pre[2]` nahi. Rotate wala program `a[0]`, `a[1]`, aur `a[3]` dikhata hai. `a[2]` chhupa rehta hai.

Aapko pata hona chahiye ki chhupa hua slot bhi sahi hai. Prefix mein `pre[2]` hai `6`. Rotate ke baad `a[2]` hai `2`. Agar yeh do numbers aapke trace mein nahi hain, to output milne ke baad bhi samajh adhoori hai.
:::

:::qa
Fixed size wali array mein "ek aur element" kaise add karte hain?
---
Usi object mein nahi. Naya array banao, size ek zyada, purani values copy karo, nayi value ant mein rakho. Purani length badal nahi sakti. Yeh `O(n)` copy hai. Isliye roz ke code mein `ArrayList` aati hai, jo yeh copy andar chhupa leti hai jab uski capacity khatam hoti hai.

DSA ke in-place sawal mein yeh raasta aksar mana hota hai. Rotate ne naya element add nahi kiya. Usne purane char ko ghumaya. "Jagah kam hai" aur "naya number aaya hai" alag problems hain. Unhe ek `a[length] = x` se mat jod dena. Woh crash hai.
:::

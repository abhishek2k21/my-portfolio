---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, aur next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Introduction

Stack ek line nahi hai jisme aap kahin se bhi nikaal lo. Yeh plates ka dher hai. Jo plate aapne sabse baad mein rakhi, woh sabse pehle uthegi. Is rule ka naam last in, first out hai. `push` plate rakhta hai. `pop` upar wali plate hataata hai. `peek` upar wali plate dekhta hai, use hataye bina. Beech ki plate seedha nahi nikalta, jab tak upar ki plates na hatt jaayein.

Is chapter mein teen sawal hain. Parentheses mein `(` push kyun hota hai aur `)` pop kyun hota hai? Next greater element right se scan kyun hota hai, aur chhote candidates stack se kyun girte hain? Khali stack do programs mein do alag matlab kyun rakhta hai, aur `-1` kab likha jaata hai?

Pehli string `(())` hai. Har open ka close milta hai, aur end pe stack khali hai, isliye `true`. Doosri string `(()` hai. Ek `(` bina close ke reh jaata hai, isliye `false`. Array `2, 1, 3` hai. `2` ke right mein usse bada pehla number `3` hai. `1` ke right mein bhi `3` hai. `3` ke right mein kuch nahi hai, isliye `-1`. Program teen lines deta hai: `3`, `3`, `-1`.

Java mein stack ke liye yeh files `ArrayDeque` use karti hain. Purani `Stack` class yahan nahi hai. `ArrayDeque` ek deque hai, lekin `push` aur `pop` use ek side se stack bana dete hain. `push` upar rakhta hai. `pop` upar se hataata hai. Agla chapter isi class ko queue ki tarah chalayega, doosre method names se. Yahan method names last in first out pakadte hain. Khali deque pe `pop` karna crash hai. Dono programs pehle yeh dekhte hain ki stack khali to nahi.

## 1. Last in first out

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: last action pehle undo kare, aur nested offers ko parentheses ki tarah stack pe rakhe.
en: IRCTC undoes the last action first, the same way nested offers close the latest open offer before the outer one. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Undo the latest nested offer
subtitle: Jaise IRCTC last action pehle undo kare
nodes: push ( | push ( | pop
captions: first open | latest open | close one
pill: ok | empty at end
step: 1. Do open | (()) ke do ( stack pe hain, upar wala naya hai | focus: 0
step: 2. Do close | har ) upar wala ( hatata hai, end pe stack khali, true | focus: 1
step: 3. pop | "Undo the latest nested offer" mein pop aakhri stop hai, push ( ke baad. Neeche likha "close one" batata hai ki is stop pe kya dekhna hai: pop ka matlab yahan close one hai. | focus: 2
:::

Upar wali cheez pehle nikalti hai. Parentheses is rule pe baithe hain, kyunki sabse baad wala open sabse pehle close hona chahiye.

### 1.1 Push and pop

:::steps
title: Push and pop
subtitle: Jaise Push and pop ko chhote example se trace karo
nodes: Deque<Character> | stack.push(c) | ( | stack.pop()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Deque<Character> | parentheses wale program mein characters rakhta hai. | focus: 0
step: 2. stack.push(c) | current ko upar rakh deta hai. | focus: 1
step: 3. ( | upar wala character hata deta hai aur use return bhi karta hai. | focus: 2
step: 4. stack.pop() | Is file mein return value use nahi hoti, kyunki sample mein sirf ek type ka close hai, ). | focus: 3
:::

`Deque<Character>` parentheses wale program mein characters rakhta hai. `stack.push(c)` current `(` ko upar rakh deta hai. `stack.pop()` upar wala character hata deta hai aur use return bhi karta hai. Is file mein return value use nahi hoti, kyunki sample mein sirf ek type ka close hai, `)`. Pop ka matlab hai "ek open ka hisaab chukta ho gaya". `peek` is program mein nahi hai. Next greater wala program `peek` use karega, kyunki use upar wala number dekhna hai bina hataye, jab tak woh number kaam ka ho.

Socho do plates. Pehle `(` rakha, phir ek aur `(`. Upar wali doosri plate hai. Pehla `)` upar wali plate hatata hai. Ab neeche wali pehli plate upar aa gayi. Doosra `)` use hatata hai. Dher khali hai. Yahi `(())` ki kahani hai. Agar aap queue ki tarah pehli plate pehle nikalte, to andar wala open pehle close ho jaata, jo parentheses ka order nahi hai. Last in first out yahan isliye fit hai.

`(()` mein do push hote hain aur ek hi pop. End pe ek plate reh jaati hai. Khali nahi hua, isliye string galat hai. `)` se shuru hone wali string, jaise `)(`, pehle hi pop maangti hai jab dher khali hai. Code pop se pehle `isEmpty` dekhta hai. Khali ho to `false` return kar deta hai. Bina check ke `pop` exception deta hai. Sample strings `)(` nahi hain. Check phir bhi code mein hai, kyunki pehla character close ho sakta hai.

Yeh method har character ko ya to open maanta hai ya close. `c == '('` ho to push. Koi aur character ho to pop. Sample mein woh "koi aur" sirf `)` hai. Letter aa jaye to code use bhi close ki tarah padhega. Is chapter ki dono strings sirf parentheses hain, isliye do cases hain: push, ya safe pop. Alag alag brackets, jaise `[]` aur `{}`, is file mein nahi hain. Ek hi jodi hai, isliye stack pe character match karne ki extra jaanch nahi hai. Pop hua, to ek `(` chukta ho gaya.

### 1.2 Parentheses

`(())` ki walk character se chalti hai. Pehla `(` push. Stack mein ek `(`. Doosra `(` push. Stack mein do `(`, upar wala naya hai. Pehla `)` stack khali nahi hai, pop. Ab ek `(` bacha. Doosra `)` phir pop. Stack khali. Loop khatam. `return stack.isEmpty()` `true` deta hai. Har open ka close mil gaya, aur koi close aisa nahi tha jo bina open ke aa gaya ho.

`(()` ki walk do push se shuru hoti hai. Phir ek `)` ek pop karta hai. Ek `(` reh jaata hai. String khatam. `isEmpty` false hai, method `false` return karta hai. Galti end pe bachi hui plate hai. Beech mein crash nahi hua. Close mila, open bhi tha. Open zyada the.

Do tarah se string galat hoti hai. Ek, close us waqt aaye jab stack khali ho. Do, string khatam ho aur stack pe ab bhi `(` pada ho. Pehli galti jaldi `false` hai. Doosri galti end ka `isEmpty` hai. `(())` dono tests paas karti hai. `(()` doosra test fail karti hai. `)` akela pehla test fail karta hai. `()` push aur pop karke khali ho jaata hai, woh `true` hota, lekin woh string is file ka print nahi hai.

End pe khali stack hi success hai. Beech mein khali hona success nahi, agar agla character `)` ho. `()()` pehle push pop se khali hota hai, phir doosra `(` push hota hai, phir `)` pop karke phir khali karta hai. Beech ka khali theek hai kyunki agla character naya open hai, close nahi. Code har close pe khali check karta hai, aur poori string ke baad ek baar aur. Dono jagah ka matlab alag hai.

```java ValidParens.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class ValidParens {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                stack.pop();
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ok("(())"));
        System.out.println(ok("(()"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line `(())` hai, `true`. Doosri line `(()` hai, `false`. `(())` valid hai kyunki do open aur do close sahi order mein hain, aur end pe stack khali hai. `(()` valid nahi hai kyunki ek `(` bina close ke reh jaata hai. `true` aur `false` quotes ke bina print hote hain.

## 2. Next greater

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: amounts ko right se scan kare aur agla bada amount stack pe rakhe, chhota candidate hata de.
en: Uber scans amounts from the right and keep the next greater amount on a stack while smaller candidates drop. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Next greater amount
subtitle: Jaise Uber right se agla bada amount
nodes: 3 | 1 | 2
captions: ans -1 | ans 3 | pop 1 keep 3
pill: ok | right to left
step: 1. Rightmost | 3 ke right mein kuch nahi, answer -1, phir 3 push | focus: 0
step: 1. Chhota girta hai | 2 aate hi upar ka 1 pop hota hai, 3 reh kar answer banta hai | focus: 0
step: 2. 1 | "Next greater amount" mein 1 3 aur 2 ke beech hai. Neeche likha "ans 3" batata hai ki is stop pe kya dekhna hai: 1 ka matlab yahan ans 3 hai. | focus: 1
step: 3. 2 | "Next greater amount" mein 2 aakhri stop hai, 1 ke baad. Neeche likha "pop 1 keep 3" batata hai ki is stop pe kya dekhna hai: 2 ka matlab yahan pop 1 keep 3 hai. | focus: 2
:::

Agle sawal mein stack characters nahi, numbers rakhta hai. Har index ke liye right side pe pehla strictly bada number chahiye. Na mile to `-1`.

### 2.1 Scan from the right

:::steps
title: Scan from the right
subtitle: Jaise Scan from the right ko chhote example se trace karo
nodes: 2, 1, 3 | 2 | 3 | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 2, 1, 3 | Left se dekho to ka next greater hai, chahe beech mein pada ho, kyunki se bada nahi hai. | focus: 0
step: 2. 2 | 3 ke right mein koi index nahi, isliye -1. | focus: 1
step: 3. 3 | Yeh teen jawab array mein likhe jaate hain, phir teen unhe order mein dikhate hain. | focus: 2
step: 4. 1 | Right se isliye, kyunki "next" ka matlab right side hai. | focus: 3
:::

Array `2, 1, 3` hai. Left se dekho to `2` ka next greater `3` hai, chahe beech mein `1` pada ho, kyunki `1` `2` se bada nahi hai. `1` ka next greater bhi `3` hai. `3` ke right mein koi index nahi, isliye `-1`. Yeh teen jawab `ans` array mein likhe jaate hain, phir teen `println` unhe order mein dikhate hain.

Scan right se left hai. `i` `a.length - 1` se `0` tak ghatta hai. Right se isliye, kyunki "next" ka matlab right side hai. Jab aap index `i` pe khade ho, tab `i` ke right wale numbers pehle hi dekh chuke ho. Stack un candidates ko rakhta hai jo abhi bhi kisi left wale number ke kaam aa sakte hain. Khali stack se shuru karte hain, kyunki sabse right index ke right mein kuch nahi hai.

`i = 2`, value `3`. Stack khali hai. Koi bada candidate nahi. `ans[2] = -1`. Phir `3` push hota hai. Stack upar `3`. `i = 1`, value `1`. Upar `3` hai. `3 <= 1` false hai, isliye `3` nahi hatta. `1` se bada candidate `3` hai. `ans[1] = 3`. Phir `1` push hota hai. Upar `1` hai, uske neeche `3`. `i = 0`, value `2`. Upar `1` hai. `1 <= 2` sach hai, isliye `1` pop ho jaata hai. Ab upar `3` hai. `3 <= 2` false hai. `ans[0] = 3`. Phir `2` push hota hai. Loop khatam.

`1` beech mein tha aur `2` se chhota tha, isliye woh `2` ka next greater nahi ban saka. `3` uske peeche pada tha aur bada tha. Scan right se hone ki wajah se `3` stack mein pehle se maujood tha jab `2` aur `1` usse left mein the. Left se scan karte to right ka number abhi dekha hi nahi hota. Right se scan un numbers ko pehle stack pe rakh deta hai.

### 2.2 Drop smaller candidates

`while` tab tak pop karta hai jab tak stack khali na ho aur upar wala number `a[i]` se chhota ya barabar ho. `peek` hatata nahi. Woh sirf upar dikhata hai. `<=` ka matlab hai yeh candidate strictly bada nahi hai. Next greater strictly bada maangta hai. Barabar bhi kaam nahi aata. Is array mein barabar numbers hain hi nahi. Rule phir bhi `<=` hai, taaki do barabar numbers mein right wala left wale ka greater na ban jaye.

`1` ko `2` ke chakkar mein hata diya. `1` `2` ke right mein hai aur `2` se chhota hai. `2` ke left mein koi index is array mein nahi, lekin rule aam hai. Jo number left mein hai, use right ki taraf next greater chahiye. `2` uske `1` se pehle milega, kyunki `2` beech mein hai. `1` us `2` se aage next greater nahi ban sakta. Agar left wala number `2` se chhota hai, to uska next greater `2` khud ho sakta hai, `1` nahi. Agar left wala `2` se bada ya barabar hai, to `1` uske liye bhi chhota hai. Dono cases mein `1` bekaar hai. Use stack se hata do.

Jo candidates bachte hain, unka upar wala current number se bada hota hai, aur woh current ke right mein sabse paas wala aisa number hota hai. Doosre bade numbers neeche pade reh sakte hain, aur bhi right mein. `peek` wahi paas wala bada number deta hai. Phir current number khud push ho jaata hai, taaki uske left wale use candidate ki tarah dekh saken. Chhote jo pop ho chuke, woh wapas nahi aate.

Is sample mein pop sirf ek baar hota hai, jab `2` `1` ko hatata hai. `3` kabhi pop nahi hota, kyunki `3` `1` se bhi bada hai aur `2` se bhi. Isliye `ans[0]` aur `ans[1]` dono `3` hain. Agar array `5, 4, 3` hoti, to har naya number upar wale chhote ko hatata jaata, stack baar baar khali hota, aur har answer `-1` hota. Koi number apne right mein khud se bada nahi hai. Woh array is file mein nahi hai. Sample mein sirf aakhri index `-1` hai.

```java NextGreater.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class NextGreater {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        System.out.println(ans[0]);
        System.out.println(ans[1]);
        System.out.println(ans[2]);
    }
}
```

**Expected output**

```output
3
3
-1
```

`2` ka next greater `3` hai. `1` ka next greater `3` hai. `3` ka next greater nahi hai, isliye `-1`. Teen lines `ans[0]`, `ans[1]`, aur `ans[2]` hain. Beech ka `1` `2` ka answer nahi banta, kyunki `1` chhota hai.

## 3. Empty stack

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: khali undo stack ko end pe success maane, aur next greater mein use -1 samjhe.
en: Google Maps treats an empty undo stack as success at the end of nested offers, and as -1 when no greater amount remains. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Empty stack, two meanings
subtitle: Jaise Google Maps ki khali undo stack
nodes: empty | true | -1
captions: no plate | offers done | no greater
pill: warn | check before pop
step: 2. Nested offers | string khatam aur stack khali ho to har open close ho chuka, true | focus: 1
step: 3. Amounts | chhote hatne ke baad stack khali ho to us index ka answer -1 hai | focus: 2
step: 1. empty | "Empty stack, two meanings" mein empty pehla stop hai, true se pehle. Neeche likha "no plate" batata hai ki is stop pe kya dekhna hai: empty ka matlab yahan no plate hai. | focus: 0
:::

Khali stack dono programs mein aata hai. Matlab same shabd se mat jod dena. Pehle dekho sawal kya poochh raha hai.

### 3.1 No match

:::steps
title: No match
subtitle: Jaise No match ko chhote example se trace karo
nodes: false | true | isEmpty | stack.isEmpty() ? -1 : stack
captions: shuru | check | result | edge
pill: ok | trace
step: 1. false | Parentheses mein khali stack do jagah dikhta hai. | focus: 0
step: 2. true | Close aaya aur stack khali hai, to us close ka open nahi mila. | focus: 1
step: 3. isEmpty | String khatam hui aur stack khali hai, to koi open bacha nahi. | focus: 2
step: 4. stack.isEmpty() ? -1 : stack | Waqt bataata hai ki khali hona achha hai ya bura. | focus: 3
:::

Parentheses mein khali stack do jagah dikhta hai. Close aaya aur stack khali hai, to us close ka open nahi mila. Yeh failure hai. Method turant `false` deta hai. String khatam hui aur stack khali hai, to koi open bacha nahi. Yeh success hai. Method `true` deta hai. Ek hi `isEmpty`, do waqt. Waqt bataata hai ki khali hona achha hai ya bura.

Next greater mein khali stack ka matlab hai current number ke right mein koi bacha hua candidate nahi hai jo usse bada ho. Chhote candidates pehle hi pop ho chuke hote hain. Jo bache hi nahi, unme se bada chunna mumkin nahi. Yeh crash nahi hai. Yeh jawab hai. Code `stack.isEmpty() ? -1 : stack.peek()` likhta hai. Khali ho to `-1`. Khali na ho to upar wala number answer hai, use hataye bina.

Dono mein khali pe `pop` ya andha `peek` nahi karte. Parentheses `pop` se pehle `isEmpty` dekhte hain. Next greater `while` bhi pehle `isEmpty` dekhta hai, `&&` ki wajah se, aur answer choose karte waqt phir dekhta hai. `peek` khali deque pe theek nahi hota. Check us crash ko jawab mein badal deta hai.

`(())` end pe khali hai, isliye match poora hai. `(()` end pe khali nahi hai, isliye ek open ka match bacha hai. `2, 1, 3` mein index `2` pe stack shuru se khali hai, isliye `3` ka match nahi hai. Index `0` aur `1` pe stack khali nahi rehta, `3` wahan pada milta hai. Khali hona kabhi poori string ka faisla hai, kabhi ek index ka faisla. Program alag hain, isliye dono ko ek `if` mein mat mila dena.

### 3.2 -1 means none

:::steps
title: -1 means none
subtitle: Jaise -1 means none ko chhote example se trace karo
nodes: -1 | 2 | 1 | 3
captions: shuru | check | result | edge
pill: ok | trace
step: 1. -1 | Iska matlab hai is index ka next greater maujood nahi. | focus: 0
step: 2. 2 | Yeh array ki value ki tarah mat padhna. | focus: 1
step: 3. 1 | Agar array mein khud hota, to sentinel aur value ulajh sakte the. | focus: 2
step: 4. 3 | Is sample ki values 2, 1, aur 3 hain. | focus: 3
:::

`-1` ek sentinel hai. Iska matlab hai is index ka next greater maujood nahi. Yeh array ki value ki tarah mat padhna. Agar array mein khud `-1` hota, to sentinel aur value ulajh sakte the. Is sample ki values `2`, `1`, aur `3` hain. `-1` unme se koi nahi hai. Woh sirf `ans` mein aata hai, aur sirf us index pe jiske right mein bada number nahi mila. Yahan woh index `2` hai.

Rightmost index hamesha is scan ki shuruaat mein khali stack dekhta hai. Isliye `ans[2]` `-1` hai, phir `3` push hota hai taaki left use dekh sake. `-1` ka matlab yeh nahi ki poora array bekaar hai. Doosre indexes ka answer `3` hai. Teen lines alag alag indexes ki hain. Pehli line ko dekh kar yeh mat kehna ki sab ka answer `3` hai. Teesri line `-1` hai.

Parentheses wala program `-1` print nahi karta. Woh `boolean` print karta hai. Wahan "koi match nahi" `false` hai, number nahi. Next greater mein har index ka jawab chahiye, chahe woh number ho ya "nahi mila". "Nahi mila" ko `-1` likh dete hain taaki `ans` ek `int` array reh sake. `int` mein `null` nahi jaata. Sentinel wahi kaam karta hai.

Agar aap `-1` ki jagah `0` likh do, to sample phir bhi alag dikhega, lekin `0` kabhi asli array value ho sakta hai aur "nahi mila" se ulajh jaayega. `-1` is sample se door hai. Print `3`, `3`, `-1` isi sentinel ke saath padho. Upar wala plate bada candidate hai. Khali dher ka matlab koi plate nahi, isliye `-1`.

> Yaad rakho: parentheses mein end pe khali stack success hai, aur close aate waqt khali stack failure hai. Next greater mein khali stack ka matlab `-1` hai. `2, 1, 3` ke jawab `3`, `3`, aur `-1` hain.

## Complexity

Push, pop, aur peek ek array ke ant pe `O(1)` hain jab capacity bachi ho. `ArrayDeque` bhi amortized `O(1)` deta hai. Poori copy tab hoti hai jab andar ki array grow kare, woh har call nahi.

Parentheses ki string lambai `n` hai. Har character ek push ya ek pop. Time `O(n)`. Stack pe khule brackets baithte hain, worst space `O(n)` jab saare open hon, jaise `(((` . Khali stack pe close aaye to turant false, `O(1)` kaam us character pe. Ant mein khali stack true hai. Ek bacha hua open false hai.

Next greater `2, 1, 3` pe har index ek baar push hota hai aur ek baar pop. Time `O(n)`, space `O(n)` worst jab sequence decreasing ho. Andar wala loop total `n` se zyada pop nahi karta, isliye woh `O(n^2)` nahi hai. Khali array pe koi answer nahi. Ek element ka next greater nahi hota, `-1`.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Push, pop, peek | `O(1) amortized` | `O(n)` | Ant pe kaam. Grow kabhi-kabhi `O(n)` copy karta hai. |
| Valid parentheses | `O(n)` | `O(n)` | Har char ek baar. Khali stack pe close false hai. |
| Next greater | `O(n)` | `O(n)` | Har index ek push, ek pop. Decreasing pe stack `n` tak bharti hai. |
| Empty check | `O(1)` | `O(1)` | Wahi check do matlab rakhta hai: beech mein failure, ant mein success. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/). Teen types of brackets. Galat order `([)]` false hai. Khali string true hai.

:::answer
**Jawab:** `([)]` `false` hai. `()[]{}` `true` hai.

`([)]` pe `(` push, `[` push. `)` upar `[` dekhta hai, `(` nahi. Order galat, `false`. `()[]{}` har close apna open pop karta hai. End pe stack khali, `true`. Teen types `()`, `[]`, `{}` hain. Khali string pe loop nahi chalti, stack khali rehta hai, `true`.

```java Dsa11I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I1 {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if (c == ')' && open != '(') return false;
                if (c == ']' && open != '[') return false;
                if (c == '}' && open != '{') return false;
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // a close must match the latest open, then the stack must be empty
        System.out.println(ok("([)]"));
        System.out.println(ok("()[]{}"));
    }
}
```

**Expected output**

```output
false
true
```

**Time and space:** Har character ek baar, `O(n)` time. Stack worst `O(n)` space hai.

**Edges:** Khali string `true`. Ek `)` `false`, pop se pehle. Ek bacha `(` `false`. `([)]` type match ke bagair bhi `false` hai.
:::

2. [Min Stack](https://leetcode.com/problems/min-stack/). Get-min bhi `O(1)`. Doosri stack minimum rakhti hai. Khali pe pop illegal hai.

:::answer
**Jawab:** `getMin` pehle `-3`, `top` `0`, phir `getMin` `-2`.

Push `-2`, `0`, `-3`. Min stack har push pe ab tak ka minimum rakhti hai: `-2`, `-2`, `-3`. `getMin` upar se `-3` padhti hai, `O(1)`. Pop `-3` hatata hai, min bhi `-3` hatata hai. `top` `0` hai. `getMin` ab `-2` hai. Khali stack pe pop illegal hai.

```java Dsa11I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I2 {
    public static void main(String[] args) {
        // the second stack stores the minimum after every push
        Deque<Integer> vals = new ArrayDeque<>();
        Deque<Integer> mins = new ArrayDeque<>();
        int[] pushes = {-2, 0, -3};
        for (int x : pushes) {
            vals.push(x);
            if (mins.isEmpty() || x < mins.peek()) mins.push(x);
            else mins.push(mins.peek());
        }
        System.out.println(mins.peek());
        vals.pop();
        mins.pop();
        System.out.println(vals.peek());
        System.out.println(mins.peek());
    }
}
```

**Expected output**

```output
-3
0
-2
```

**Time and space:** Push, pop, top, aur getMin `O(1)` hain. Do stacks `O(n)` space hain.

**Edges:** Khali pe pop ya top illegal hai. Ek value pe min wahi value hai. Barabar minimum pe `<=` se naya min push karo, warna pop purana min jaldi hata deta hai. Yahan `<` ke saath purana min dobara push hota hai, barabar bhi safe hai.
:::

3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/). Next greater wahi `O(n)`. Koi garam din na ho to `0`.

:::answer
**Jawab:** `1 1 4 2 1 1 0 0`.

`73, 74, 75, 71, 69, 72, 76, 73`. Stack indexes rakhti hai, thande din. `74` `73` ko `1` din mein haraata hai. `75` `74` ko `1` din mein. `72` `69` ko `1` din aur `71` ko `2` din mein. `76` `72` ko `1` din aur `75` ko `4` din mein. `76` aur aakhri `73` ke baad koi garam din nahi, `0`. Har index ek baar push aur ek baar pop, `O(n)`.

```java Dsa11I3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I3 {
    public static void main(String[] args) {
        // pop colder days when a warmer day arrives, else leave 0
        int[] a = {73, 74, 75, 71, 69, 72, 76, 73};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < a.length; i++) {
            while (!stack.isEmpty() && a[stack.peek()] < a[i]) {
                int j = stack.pop();
                ans[j] = i - j;
            }
            stack.push(i);
        }
        StringBuilder sb = new StringBuilder();
        for (int v : ans) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 4 2 1 1 0 0
```

**Time and space:** Monotonic stack `O(n)` time aur `O(n)` space hai.

**Edges:** Khali array pe koi din nahi. Ek din `0`. Decreasing run sab `0`. Barabar temperature warmer nahi hai, `0` wait badhta nahi.
:::

4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/). Pehle nums2 ka map `O(n)`, phir nums1 ke sawal `O(m)`.

:::answer
**Jawab:** `-1 3 -1`.

`nums2` `1, 3, 4, 2` right se. `2` ka next nahi, `-1`. `4` us `2` se bada hai, `2` hatta hai, `4` ka next `-1`. `3` ke upar `4` hai, next `4`. `1` ke upar `3` hai, next `3`. Map: `1→3`, `3→4`, `4→-1`, `2→-1`. `nums1` `4, 1, 2` inhi se `-1`, `3`, `-1` padhta hai. Map `O(n)`, sawal `O(m)`.

```java Dsa11I4.java run
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;
public class Dsa11I4 {
    public static void main(String[] args) {
        // build the next-greater map of nums2, then answer nums1
        int[] nums1 = {4, 1, 2};
        int[] nums2 = {1, 3, 4, 2};
        Map<Integer, Integer> next = new HashMap<>();
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums2.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= nums2[i]) stack.pop();
            next.put(nums2[i], stack.isEmpty() ? -1 : stack.peek());
            stack.push(nums2[i]);
        }
        StringBuilder sb = new StringBuilder();
        for (int v : nums1) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(next.get(v));
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
-1 3 -1
```

**Time and space:** `nums2` ka map `O(n)` time hai, `nums1` `O(m)` time hai, space `O(n)`.

**Edges:** `nums1` khali ho to koi line nahi. Ek element ka next `-1`. Barabar value strictly greater nahi, `<=` use hataata hai. Missing key is sample mein nahi aati.
:::

5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/). Ek stack `O(n)`. Operator do pop maangta hai. Divide zero alag se.

:::answer
**Jawab:** `9`.

`2, 1, +, 3, *`. Push `2`, push `1`. `+` pehle `1` pop karta hai, phir `2`. Left `2`, right `1`, sum `3`, push. Push `3`. `*` dono `3` pop karke `9` push karta hai. Stack pe ek number rehta hai. Operator do pop maangta hai. Divide by zero alag se illegal hai.

```java Dsa11I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I5 {
    public static void main(String[] args) {
        // an operator pops the right value first, then the left value
        String[] tokens = {"2", "1", "+", "3", "*"};
        Deque<Integer> stack = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int right = stack.pop();
                int left = stack.pop();
                int value = 0;
                if (t.equals("+")) value = left + right;
                if (t.equals("-")) value = left - right;
                if (t.equals("*")) value = left * right;
                if (t.equals("/")) value = left / right;
                stack.push(value);
            } else stack.push(Integer.parseInt(t));
        }
        System.out.println(stack.pop());
    }
}
```

**Expected output**

```output
9
```

**Time and space:** Ek stack `O(n)` time aur `O(n)` space hai.

**Edges:** Ek number pe operator nahi, wahi jawab. Khali tokens pe pop illegal hai. `/` pe right `0` alag se rokna hai. Java ka integer divide zero ki taraf kat-ta hai, `5/2` `2` hai.
:::

6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/). Monotonic stack `O(n)`. Sentinel `0` ant mein bache bars nikalta hai.

:::answer
**Jawab:** area `10` hai.

`2, 1, 5, 6, 2, 3`, ant mein sentinel `0`. Jab chhota bar aata hai, usse lambi bars pop hoti hain. `6` aur `5` mil kar height `5` width `2` se area `10` banate hain. Sentinel `0` bachi hui bars nikalta hai, warna ant ki bar area mein aati hi nahi. Monotonic stack `O(n)`.

```java Dsa11I6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I6 {
    public static void main(String[] args) {
        // a final 0 flushes every bar that is still on the stack
        int[] h = {2, 1, 5, 6, 2, 3};
        int[] a = new int[h.length + 1];
        for (int i = 0; i < h.length; i++) a[i] = h[i];
        Deque<Integer> stack = new ArrayDeque<>();
        int best = 0;
        for (int i = 0; i < a.length; i++) {
            while (!stack.isEmpty() && a[stack.peek()] > a[i]) {
                int height = a[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                int area = height * width;
                if (area > best) best = area;
            }
            stack.push(i);
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
10
```

**Time and space:** Monotonic stack `O(n)` time aur `O(n)` space hai.

**Edges:** Khali histogram `0`. Ek bar ka area uski height hai. Height `0` width ko kaat-ti hai. Sentinel na ho to aakhri bar stack pe reh jaati hai.
:::

7. [Decode String](https://leetcode.com/problems/decode-string/). Stack `O(n)`. Nested `3[a2[c]]` andar se bahar khulta hai.

:::answer
**Jawab:** `accaccacc`.

`3[a2[c]]`. `3` count hai, `[` naya hissa kholta hai, `a` usme jaata hai. `2[c]` andar pehle khulta hai: `c` do baar, `cc`. Woh `a` se jud kar `acc` banta hai. Bahar wala `]` `acc` ko teen baar jodta hai. Nested string andar se bahar khulti hai. Stack `O(n)`.

```java Dsa11I7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I7 {
    public static void main(String[] args) {
        // a closing bracket repeats the inner piece, then joins it outside
        String s = "3[a2[c]]";
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> parts = new ArrayDeque<>();
        parts.push(new StringBuilder());
        int num = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') num = num * 10 + (c - '0');
            else if (c == '[') {
                counts.push(num);
                parts.push(new StringBuilder());
                num = 0;
            } else if (c == ']') {
                StringBuilder inner = parts.pop();
                int times = counts.pop();
                StringBuilder outer = parts.peek();
                for (int t = 0; t < times; t++) outer.append(inner);
            } else parts.peek().append(c);
        }
        System.out.println(parts.peek());
    }
}
```

**Expected output**

```output
accaccacc
```

**Time and space:** Stack `O(n)` time aur `O(n)` space hai output ki lambai ke saath.

**Edges:** Khali string khali rehti hai. Bracket ke bina `abc` waisa hi rehta hai. `10[a]` count ko ek digit mat samajhna, `num * 10` chahiye. Count `0` khali hissa jodta hai.
:::
## Summary

- **1. Last in first out.** Parentheses is rule pe baithe hain, kyunki sabse baad wala open sabse pehle close hona chahiye.
- **2. Next greater.** Agle sawal mein stack characters nahi, numbers rakhta hai.
- **3. Empty stack.**
- parentheses mein end pe khali stack success hai, aur close aate waqt khali stack failure hai. Next greater mein khali stack ka matlab `-1` hai. `2, 1, 3` ke jawab `3`, `3`, aur `-1` hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `(())` mein push aur pop kis order mein hote hain, aur end pe stack khali kyun hai?

:::answer
**Jawab:** order push, push, pop, pop hai. End pe stack khali hai, isliye `true`.

`(())`. Index `0` `(` push. Index `1` `(` push. Stack pe do open. Index `2` `)` pop, andar wala open hat-ta hai. Index `3` `)` pop, bahar wala open hat-ta hai. Size `0`. Koi `(` nahi bacha.

```java Dsa11Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q1 {
    public static void main(String[] args) {
        // two pushes then two pops leave the stack empty
        String s = "(())";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
true
0
```

**Time and space:** Char walk `O(n)` time hai aur stack `O(n)` space worst hai.

**Edges:** Khali string size `0`, `true`. Ek `(` size `1`, `false`. `)` khali stack pe `pop` crash karta hai, pehle `isEmpty` dekho.
:::

2. `(()` end pe `false` kyun hai, jabki ek `)` ne pop kar liya?

:::answer
**Jawab:** `false`, kyunki ek `(` reh jaata hai. Ek pop hua, do push hue the.

`(()`. Push, push, pop. Size `1`. Beech mein close ka open maujood tha, isliye crash nahi. Galti end ki bachi hui plate hai. `isEmpty` `false` hai.

```java Dsa11Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q2 {
    public static void main(String[] args) {
        // one open remains after a single pop
        String s = "(()";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
false
1
```

**Time and space:** Walk `O(n)` time hai aur bacha hua open `O(1)` space hai is string pe.

**Edges:** Khali string `true`. `())` pe doosra `)` khali stack pe aata hai, pop se pehle `false`. Ek `(` `false`, size `1`.
:::

3. Khali stack pe `)` aaye to `pop` se pehle `isEmpty` kyun dekhte hain?

:::answer
**Jawab:** `isEmpty` pehle isliye hai kyunki khali `ArrayDeque` pe `pop` exception deta hai. `)` ka jawab `false` hai, crash nahi.

`)` aata hai, stack khali hai, method turant `false` return karta hai. `pop` chalta hi nahi. Bina check ke `NoSuchElementException` aata hai.

```java Dsa11Q3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q3 {
    public static void main(String[] args) {
        // empty close returns false and never pops
        Deque<Character> stack = new ArrayDeque<>();
        String s = ")";
        boolean ok = true;
        for (int i = 0; i < s.length() && ok; i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else if (stack.isEmpty()) ok = false;
            else stack.pop();
        }
        if (ok) ok = stack.isEmpty();
        System.out.println(ok);
    }
}
```

**Expected output**

```output
false
```

**Time and space:** Check `O(1)` time aur `O(1)` space hai.

**Edges:** Khali string pop nahi karti, `true`. Ek `(` end pe `false`, pop hua hi nahi. `()` pe pop tabhi hota hai jab stack khali na ho.
:::

4. `2, 1, 3` ko right se scan karo. `3` ka answer `-1` kyun hai, aur woh stack pe kab push hota hai?

:::answer
**Jawab:** `3` ka answer `-1` hai, kyunki uske right mein kuch nahi. Push uske baad hota hai, stack pe `3` baithta hai.

`i = 2`, value `3`. Stack khali hai, chhota candidate hatane ko kuch nahi. `ans[2] = -1`. Phir `push(3)`. Agle left indexes isi `3` ko candidate ki tarah dekhte hain.

```java Dsa11Q4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q4 {
    public static void main(String[] args) {
        // 3 has nothing to its right, then it becomes the candidate
        int[] a = {2, 1, 3};
        Deque<Integer> stack = new ArrayDeque<>();
        int i = 2;
        while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
        int ans = stack.isEmpty() ? -1 : stack.peek();
        stack.push(a[i]);
        System.out.println(ans);
        System.out.println(stack.peek());
    }
}
```

**Expected output**

```output
-1
3
```

**Time and space:** Ek index `O(1)` time hai. Poora scan `O(n)` time aur `O(n)` space hai.

**Edges:** Khali array pe koi index nahi. Ek element hamesha `-1`, phir wahi push. `0` sentinel mat banao, `0` array ki value ho sakti hai.
:::

5. Index `0` pe value `2` aati hai to `1` stack se kyun nikalta hai, aur `3` kyun reh jaata hai?

:::answer
**Jawab:** `1` nikalta hai kyunki `1 <= 2`. `3` reh jaata hai kyunki `3 <= 2` false hai. Answer `3` hai.

Right se pehle `3` push ho chuka hai, answer `-1`. Phir `1` aaya, `3` usse bada hai, `1` bhi push hua. Index `0` pe upar `1` hai. `1` strictly bada nahi, pop. Upar ab `3` hai. `3` bada hai, peek answer ban jaata hai. `1` left ke liye bhi bekaar ho chuka hai.

```java Dsa11Q5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q5 {
    public static void main(String[] args) {
        // 1 is not greater than 2, so it pops, and 3 stays
        int[] a = {2, 1, 3};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        int popped = -1;
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= a[i]) {
                int gone = stack.pop();
                if (i == 0) popped = gone;
            }
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        System.out.println(popped);
        System.out.println(ans[0]);
    }
}
```

**Expected output**

```output
1
3
```

**Time and space:** Scan `O(n)` time aur stack `O(n)` space hai.

**Edges:** Khali array pe koi pop nahi. Ek element pe pop nahi, answer `-1`. Barabar number bhi `<=` se nikalta hai, strictly greater nahi banta.
:::

6. `<=` barabar candidate ko bhi kyun hataata hai, jabki sample mein barabar numbers hain hi nahi?

:::answer
**Jawab:** `<=` barabar ko hatata hai kyunki next greater strictly bada maangta hai. `2, 2` pe dono answers `-1` hain. Sirf `<` left wale ko galat `2` de deta.

Sample `2, 1, 3` mein barabar value nahi, isliye farak chhupta hai. `2, 2` pe right wala `-1`, push. Left wala upar wale `2` ko dekhta hai. `2 <= 2` true, pop, stack khali, answer `-1`. Agar sirf chhota pop ho to barabar `2` peek pe reh jaata hai aur answer `2` ban jaata hai, jo bada nahi hai.

```java Dsa11Q6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q6 {
    static int[] nextGreater(int[] a, boolean dropEqual) {
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && (dropEqual ? stack.peek() <= a[i] : stack.peek() < a[i])) stack.pop();
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        return ans;
    }
    public static void main(String[] args) {
        // equals are not strictly greater, so both answers stay -1
        int[] strict = nextGreater(new int[]{2, 2}, true);
        int[] keepEqual = nextGreater(new int[]{2, 2}, false);
        System.out.println(strict[0]);
        System.out.println(strict[1]);
        System.out.println(keepEqual[0]);
    }
}
```

**Expected output**

```output
-1
-1
2
```

**Time and space:** Scan `O(n)` time aur stack `O(n)` space hai.

**Edges:** Khali array pe koi candidate nahi. Ek `2` `-1`. Teen barabar `2, 2, 2` bhi sab `-1`. `2, 3` pe left `3` hai, `<=` use nahi hatata.
:::

7. Parentheses ka khali stack aur next greater ka khali stack same shabd hokar bhi alag faisla kyun dete hain?

:::answer
**Jawab:** parentheses ke end pe khali stack `true` hai. Close aate waqt khali stack `false` hai. Next greater mein khali stack `-1` hai.

`(())` end pe koi open nahi bacha, success. `)` shuru mein hi khali stack pe aaya, failure, pop nahi. `3` ke right mein koi bada number nahi, sentinel `-1`. Shabd `empty` same hai. Uske baad wali line sawal decide karti hai.

```java Dsa11Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q7 {
    public static void main(String[] args) {
        // empty is success at the end, failure on a close, and -1 for next greater
        Deque<Character> parens = new ArrayDeque<>();
        String s = "(())";
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') parens.push('(');
            else parens.pop();
        }
        Deque<Character> bad = new ArrayDeque<>();
        boolean closeOnEmpty = bad.isEmpty();
        int[] a = {3};
        int next = -1;
        Deque<Integer> nums = new ArrayDeque<>();
        if (!nums.isEmpty()) next = nums.peek();
        System.out.println(parens.isEmpty());
        System.out.println(!closeOnEmpty);
        System.out.println(next);
    }
}
```

**Expected output**

```output
true
false
-1
```

**Time and space:** Teen checks `O(n)` time worst parentheses pe, aur `O(1)` extra space in chhote samples pe.

**Edges:** Khali string parentheses `true`. Khali array next greater pe koi `-1` line nahi. Ek `)` `false`. Ek number `-1`. Dono mein khali pe `pop` ya `peek` mat karna.
:::

## Assignment

`StackPractice.java` likho. Public class file se milao, aur stack ke liye `ArrayDeque` use karo. Pehla method parentheses check kare, isi chapter ki tarah: `(` push, baaki character pe khali ho to `false`, warna pop, end pe khali ho to `true`. `main` `()()` pe `true` print kare. Woh do baar push aur pop karke khali hota hai. Phir `())` pe `false` print kare. Doosra `(` ke baad do `)` hain, doosra `)` khali stack pe aata hai.

Doosra hissa next greater ka hai. Array `4, 5, 2` rakho. Right se chalo. `2` ke right mein kuch nahi, answer `-1`, phir `2` push. `5` us `2` se bada hai, `2` hatt jaata hai, stack khali, answer `-1`, phir `5` push. `4` ke upar `5` hai, `5` bada hai, answer `5`. Teen lines `5`, `-1`, `-1` hon. Chhote ya barabar candidates `peek` se pehchaan kar `pop` karo. Khali stack pe `-1` likho, `peek` mat karo. `main` pehle do boolean lines print kare, phir yeh teen numbers.

## Q&A

:::qa
Stack last in first out kaise rakhta hai?
---
`push` nayi cheez upar rakhta hai. `pop` upar se hataata hai. Jo sabse baad aayi, woh sabse pehle jaati hai. Beech ki cheez tab tak nahi nikalta jab tak upar ki na hatt jaaye. Parentheses mein yahi chahiye, kyunki sabse naya `(` sabse pehle `)` se milna chahiye.

Yeh files `ArrayDeque` use karti hain. `push` aur `pop` use stack bana dete hain. Agla chapter `addLast` aur `removeFirst` se isi class ko queue banayega. Class same ho sakti hai. Method names rule choose karte hain. Khali deque pe `pop` se pehle `isEmpty` dekho.
:::

:::qa
(()) valid kyun hai aur (() kyun nahi?
---
`(())` do baar push karta hai, phir do baar pop. Har close ke waqt stack pe ek `(` pada hota hai. End pe koi `(` nahi bachta. `isEmpty` true hai. Andar wala open pehle close hota hai, kyunki woh upar tha. Bahar wala baad mein close hota hai. Yahi last in first out hai.

`(()` do push aur ek pop karta hai. Ek `(` reh jaata hai. Beech mein crash nahi hota, kyunki jo ek close aaya uska open maujood tha. Galti end pe bachi hui plate hai. Method `false` deta hai. `)` akela hota to pehle hi khali stack pe close aa jaata, aur method bina `pop` kiye `false` de deta.
:::

:::qa
Next greater right se kyun scan hota hai?
---
Next ka matlab us index ke right mein pehla bada number hai. Right se chalne pe woh right numbers pehle dekh liye jaate hain aur stack pe candidates ban kar rehte hain. Jab left wala number aata hai, tab uske right ka hisaab pehle se pada hota hai.

`3` sabse pehle dekha jaata hai. Uske right mein kuch nahi, isliye `-1`, phir woh khud push hota hai. `1` usse left mein hai aur `3` usse bada hai, isliye answer `3`. `2` bhi `3` tak pahunchta hai, `1` ko hata kar. Left se scan karte to right ka number abhi aaya hi nahi hota.
:::

:::qa
Chhote candidates stack se kyun hatate hain?
---
Upar wala number current se chhota ya barabar hai to woh current ka next greater nahi ban sakta. `2` ke saamne `1` pada tha. `1` chhota hai, pop. `3` bada hai, ruk jaata hai. `peek` use hataye bina answer bana deta hai.

Woh chhota number left ke indexes ke liye bhi bekaar ho jaata hai. Current number unke aur us chhote number ke beech mein hai, aur current usse bada ya barabar hai. Left wale ko jo bada chahiye, woh current pe ruk sakta hai, ya current se bhi aage dekhega. Beech ka chhota candidate usse pehle next greater nahi banega. Isliye use wapas stack pe nahi chhodte.
:::

:::qa
-1 kab likhte hain?
---
Jab chhote candidates hatane ke baad stack khali ho, tab current ke right mein koi strictly bada number nahi bacha. Code `-1` likhta hai. `3` pe yahi hota hai, kyunki woh scan ki shuruaat hai aur stack khali hai. `int` mein `null` nahi jaata, isliye "nahi mila" ek number se likha jaata hai.

Sample ki asli values `2`, `1`, aur `3` hain. `-1` unme nahi hai. Woh sirf answer hai. `0` ko sentinel banana risky hai, kyunki `0` array mein aa sakta hai. Parentheses wala program `-1` use nahi karta. Wahan failure `false` hai. Dono sentinel alag sawal ke hain.
:::

:::qa
Khali stack parentheses mein aur next greater mein alag kyun hai?
---
Parentheses mein end pe khali stack ka matlab har open ka close mil gaya. Woh `true` hai. Close aate waqt khali stack ka matlab bina open ke close aa gaya. Woh `false` hai. `isEmpty` dono jagah hai. Waqt faisla badal deta hai.

Next greater mein khali stack failure ka exception nahi hai. Woh us index ka jawab hai: koi bada number nahi mila. Tab `-1` likhte hain. `2` aur `1` pe stack khali nahi rehta, isliye unka jawab `3` hai. Same method `isEmpty` hai. Uske baad jo likhte ho, woh sawal decide karta hai.
:::

---
title: Assertions
slug: assertions
section: test-frameworks
description: "assertEquals ka model expected aur actual print karta hai. assertThrows catch se pass threw qty kehta hai."
tags: [assert, equals, throws]
---

## Introduction

Assertion woh line hai jo expected aur actual ko milati hai. AssertModel 100 aur 100 pe pass total kehta hai, aur 90 aur 100 pe fail total expected 100 actual 90. AssertThrow bad pe exception pakad kar pass threw qty kehta hai, aur 3 pe pass qty 3. Dono concept-model hain kyunki assertEquals aur assertThrows annotations ya methods yahan nahi hain. Swiggy jaisa total 25 guna 4 hai, classroom. Jar nahi hai. Message mein dono numbers hain. Sirf fail nahi.

Fresher System.out aur assert ko ek samajhta hai. Print hamesha chalta hai. Assert tab fail karta hai jab match na ho. Yahan hum print ko message bana dete hain taaki bina jar ke wahi farq dikhe. Swiggy ke tests mein yeh message hi pehli madad hoti hogi. Aap unka suite nahi dekhte. Aap line padhte ho. expected 100 actual 90 seedha hai. fail akela nahi. Throw ka message bhi seedha hai: pass threw qty. Agar throw na aaye to fail expected throw. Dono branches code mein hain.

## 1. Equals

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Equals
subtitle: Jaise Swiggy 100 aur 90 dikhaye
nodes: Pass | Fail | Name | Nums
captions: 100 | 90 | total | both
pill: ok | focus
step: 1. Pass | 100 expected pass total hai. | focus: 0
step: 2. Fail | 90 fail line hai. | focus: 1
step: 3. Name | total behaviour hai. | focus: 2
step: 4. Nums | Dono numbers fail mein hain. | focus: 3
:::

### 1.1 Do calls

:::steps
title: Do calls
subtitle: Jaise Swiggy aur Do calls
nodes: Pass | Fail | Name | Nums
captions: 100 | 90 | total | both
pill: ok | focus
step: 1. Pass | 100 expected pass total hai. | focus: 0
step: 2. Fail | 90 fail line hai. | focus: 1
step: 3. Name | total behaviour hai. | focus: 2
step: 4. Nums | Dono numbers fail mein hain. | focus: 3
:::

eq method actual, expected, aur name leta hai. Barabar hon to pass aur naam. Na hon to fail, naam, expected, actual. Swiggy total 100 classroom hai, 25 guna 4. 90 galat multiply hai. Aap sirf red nahi dekhte. Aap 10 ka farq dekhte ho. Google structure chapter ne method alag rakha. Yahan message alag hai. Dono milkar assert hain. Name total isliye hai taaki do totals hon to pata chale kaun. Ek hi total ho tab bhi naam rakho. Kal doosra aa jayega.

Expected pehle likho, actual baad. Log padhte waqt pehle yeh dekhte hain kya chahiye tha. Swiggy ke bug reports mein bhi yahi order theek rahega. Aap claim nahi karte. Aap line ka order lock karte ho. Agar aap actual pehle likhoge to koi expected samajh baithta hai. Sample expected 100 actual 90 hai. Use mat ulta karo. Nayi class mein naya pair, naya output. Purani file pass aur fail dono dikhati hai. Dono rakhna zaroori hai. Sirf pass wala assert adhoora padhta hai.

assertEquals ka model hai. 100 pass hai. 90 fail hai, expected aur actual ke saath.

```java AssertModel.java run
public class AssertModel {
    static String eq(int actual, int expected, String name) {
        if (actual == expected) {
            return "pass " + name;
        }
        return "fail " + name + " expected " + expected + " actual " + actual;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(eq(100, 100, "total"));
        System.out.println(eq(90, 100, "total"));
    }
}
```

**Expected output**

```output
pass total
fail total expected 100 actual 90
```

### 1.2 Throw

:::steps
title: Throw
subtitle: Jaise Swiggy aur Throw
nodes: Bad | Catch | Good | No
captions: qty | pass | 3 | crash
pill: ok | focus
step: 1. Bad | bad throw karta hai. | focus: 0
step: 2. Catch | Catch pass threw qty kehta hai. | focus: 1
step: 3. Good | 3 pass qty 3 hai. | focus: 2
step: 4. No | Bina throw ke fail expected throw. | focus: 3
:::

parseQty bad pe IllegalArgumentException qty throw karta hai. main use pakad kar pass kehta hai. 3 parse hota hai aur pass qty 3. AssertThrows yahi chahta hai: exception aaye, aur galat type na aaye. Swiggy qty negative ho to throw theek hai. Classroom mein bad string hai, negative number nahi, taaki parse se pehle throw dikhe. Integer.parseInt bad pe NumberFormatException deta, hum use pehle rok dete hain taaki message qty ho. Message matter karta hai. Khaali catch sab kuch pass kar dega. Hum type check karte hain, catch (Exception) nahi.

Agar bad throw na kare to pehli line fail expected throw hoti. Woh branch code mein hai. Sample use nahi chhodta kyunki bad throw karta hai. Aap nayi class mein throw hata kar woh line dikha sakte ho. Swiggy ke tests mein missing exception ek bug hai, extra exception bhi. 3 pe unexpected throw fail hai, sample mein nahi. Dono taraf check karo. Sirf throw expect karke happy path bhoolna adhoora hai. Sirf happy path chala kar throw bhoolna bhi. AssertThrow dono dikhata hai.

assertThrows ka model catch hai. bad pe pass threw qty. 3 pe pass qty 3.

```java AssertThrow.java run
public class AssertThrow {
    static int parseQty(String raw) {
        if (raw.equals("bad")) {
            throw new IllegalArgumentException("qty");
        }
        return Integer.parseInt(raw);
    }

    public static void main(String[] args) {
        // concept-model
        try {
            parseQty("bad");
            System.out.println("fail expected throw");
        } catch (IllegalArgumentException ex) {
            System.out.println("pass threw qty");
        }
        try {
            int n = parseQty("3");
            System.out.println("pass qty " + n);
        } catch (IllegalArgumentException ex) {
            System.out.println("fail unexpected throw");
        }
    }
}
```

**Expected output**

```output
pass threw qty
pass qty 3
```

## 2. Message

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Message
subtitle: Jaise Swiggy kyun fail hua dikhaye
nodes: Want | Got | Gap | Fix
captions: 100 | 90 | 10 | sign
pill: ok | focus
step: 1. Want | Expected 100 hai. | focus: 0
step: 2. Got | Actual 90 hai. | focus: 1
step: 3. Gap | Farq 10 hai. | focus: 2
step: 4. Fix | Multiply ka sign ya number. | focus: 3
:::

### 2.1 Numbers

:::steps
title: Numbers
subtitle: Jaise Swiggy aur Numbers
nodes: Want | Got | Gap | Fix
captions: 100 | 90 | 10 | sign
pill: ok | focus
step: 1. Want | Expected 100 hai. | focus: 0
step: 2. Got | Actual 90 hai. | focus: 1
step: 3. Gap | Farq 10 hai. | focus: 2
step: 4. Fix | Multiply ka sign ya number. | focus: 3
:::

10 ka farq aapko bug ki taraf le jata hai. 90 aksar 100 minus 10 ya 25 guna 3.6 jaisa kuch nahi, seedha galat factor. Swiggy total mein qty kam ho sakti hai. Aap message se shuru karte ho, code se nahi. Message na ho to aap poori method padhte ho. Message ho to aap ek line padhte ho. Isliye assert ka text mehnga hai. Use chhota aur poora rakho. total expected 100 actual 90 poora hai. total failed chhota hai aur adhoora. Google structure ne naam diya. Yahan numbers aaye.

String compare mein expected aur actual quote karke dikhao jab space matter kare. Lesson abhi int hai, space nahi. Swiggy coupon code string hoga. Aap int se seekh kar wahi format string pe lagaoge. fail expected SAVE10 actual SAVE11. Same order. Boolean pe pass ya fail kaafi nahi jab do booleans hon. Naam do: pass open, fail open expected true actual false. Naam ke bina do boolean tests ek jaise dikhte hain. AssertModel naam isliye leta hai.

### 2.2 Galat assert

:::steps
title: Galat assert
subtitle: Jaise Swiggy aur Galat assert
nodes: Bare | True | Catch | Fix
captions: fail | weak | wide | type
pill: ok | focus
step: 1. Bare | Sirf fail kamzor hai. | focus: 0
step: 2. True | assert true chhupa sakta hai. | focus: 1
step: 3. Catch | catch Exception bahut chauda hai. | focus: 2
step: 4. Fix | Type aur numbers likho. | focus: 3
:::

assertTrue(actual == 100) fail pe sirf false deta hai. Aapko 90 nahi dikhta. Swiggy ke purane tests mein yeh pattern hota hoga. Aap use mat seekho. eq better hai. assertTrue tab theek hai jab sawal sach mein boolean ho, jaise cart empty. Numbers pe equals. Throw pe type. Teen tools, teen jagah. Ek tool sab jagah use karna message kharab karta hai. AssertThrow IllegalArgumentException pakadta hai, Exception nahi. Agar RuntimeException bhi pass ho jaye to aap galat bug chhupa doge.

Message mein secret mat likho. expected token actual token nahi. Swiggy session id assert mein nahi aani chahiye. Classroom 100 aur 90 safe hain. qty bhi safe hai. Agar aap user ka phone assert karo to log mein chhap jayega. Mat karo. Id lesson-1 theek hai. Real phone nahi. Yahi reporting wala rule hai. Assert bhi report hai. Woh CI mein save hota hai. Saaf rakho.

## 3. Kitne asserts

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kitne asserts
subtitle: Jaise Swiggy ek sawal dikhaye
nodes: One | Two | Ask | Split
captions: clear | maybe | same | methods
pill: ok | focus
step: 1. One | Ek sawal ek assert. | focus: 0
step: 2. Two | Do hisse ek behaviour ke ho sakte hain. | focus: 1
step: 3. Ask | Poocho kya ek sawal hai. | focus: 2
step: 4. Split | Nahi to do methods. | focus: 3
:::

### 3.1 Smell

:::steps
title: Smell
subtitle: Jaise Swiggy aur Smell
nodes: One | Two | Ask | Split
captions: clear | maybe | same | methods
pill: ok | focus
step: 1. One | Ek sawal ek assert. | focus: 0
step: 2. Two | Do hisse ek behaviour ke ho sakte hain. | focus: 1
step: 3. Ask | Poocho kya ek sawal hai. | focus: 2
step: 4. Split | Nahi to do methods. | focus: 3
:::

total 100 aur qty throw ek sawal nahi. Do methods. Swiggy checkout mein total aur coupon alag asserts hain. Aap unhe ek test mein daaloge to pehla fail doosre ko chhupa dega. JUnit pehla assert pe ruk sakta hai. Hamara model dono print karta hai kyunki woh do calls hain, ek method ke do asserts nahi. Farq jaan lo. Data loop agle chapter mein teen cases print karega aur rukega nahi. Woh alag design hai: ek rule, kai rows. Yahan do rules hain.

Ek behaviour ke do hisse: total 100 aur currency INR. Dono milkar ek price line hain. Ek method mein do asserts theek ho sakte hain. Swiggy price line ek hi cheez hai. Aap phir bhi poocho. Agar currency alag rule hai to split. Smell yeh hai ki doosra assert pehle ke fail ke bina bhi meaningful hai. Meaningful hai to alag test. Nahi hai to saath reh sakta hai. Yahan total apna aap mein meaningful hai. Isliye akela hai.

### 3.2 Soft

:::steps
title: Soft
subtitle: Jaise Swiggy aur Soft
nodes: Hard | Soft | Lesson | Later
captions: stop | collect | hard | tool
pill: ok | focus
step: 1. Hard | Pehla fail ruk jata hai. | focus: 0
step: 2. Soft | Soft sab collect karta hai. | focus: 1
step: 3. Lesson | Lesson hard hai. | focus: 2
step: 4. Later | Soft tab jab ek screen ke kai fields hon. | focus: 3
:::

Hard assert pehla fail pe rukta hai. Soft sab likh kar aakhir mein fail karta hai. Swiggy form pe kai fields hon to soft useful hai. Aap abhi hard seekhte ho kyunki message seedha rehta hai. DataFail agle chapter mein loop ke saath hard jaisa har row print karega, rukega nahi. Woh soft nahi hai. Woh kai tests hain ek loop mein. Naam alag rakho. Soft ek test ke andar hai. Loop kai cases hain. Google structure ne ek method ek test kaha. Yahan bhi.

Assignment: nayi class jo 80 expected 100 pe fail line de aur ok string pe koi throw na kare to fail expected throw. concept-model. AssertModel.java mat badalna. Swiggy ka real total mat likhna. 100 classroom hai. Do ya teen lines. Message mein expected aur actual hon. Bare fail nahi. Import mat likhna aur network mat kholna.

## 4. Teen cases aage

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Teen cases aage
subtitle: Jaise Swiggy ek loop dikhaye
nodes: One | Two | Three | Mid
captions: 100 | 0 | 10 | fail
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Mid | Doosra program beech mein fail karega. | focus: 3
:::

### 4.1 Kya dikhega

:::steps
title: Kya dikhega
subtitle: Jaise Swiggy aur Kya dikhega
nodes: One | Two | Three | Mid
captions: 100 | 0 | 10 | fail
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Mid | Doosra program beech mein fail karega. | focus: 3
:::

Agle chapter ka loop teen cases print karega. 25 guna 4, 10 guna 0, 5 guna 2. Swiggy totals ke teen rows. Ek method, kai data. Assertion yahi eq hai, loop ke andar. Aap pehle ek assert samajh chuke ho. Phir use teen baar chalaoge. Beech wala fail bhi dikhega, loop ruke bina. Yahi data-driven ka assert hai. Structure same. Rows badalti hain.

Interview mein abhi bolo: I write expected and actual in the fail line, I catch the exact exception type, and I do not use the JUnit jar on this page. Swiggy is the story. 100 and 90 are classroom. Phir AssertModel ki do lines aur AssertThrow ki do lines. Itna kaafi hai. assertTrue ka pattern mat sikhao. Woh gap chhupata hai.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Swiggy aur Yaad
nodes: Nums | Type | Name | Clean
captions: both | exact | total | no secret
pill: ok | focus
step: 1. Nums | Dono numbers likho. | focus: 0
step: 2. Type | Exception ka type likho. | focus: 1
step: 3. Name | Behaviour ka naam rakho. | focus: 2
step: 4. Clean | Secret message mein nahi. | focus: 3
:::

Char lines yaad rakho. Numbers dono. Type exact. Naam behaviour. Secret nahi. Swiggy story hai. Jar nahi. Yahi assertions hain. Agla chapter inhe loop mein daalega teen cases ke saath. Aap ek assert ko teen rows tak le ja sakte ho bina naye shabd ke. Wahi pass aur fail. Classroom numbers 100 aur 90 hain.

Agar message lamba ho jaye to aap zyada bol rahe ho. Chhota karo. expected aur actual kaafi hain. Swiggy ke tester ko novel nahi chahiye. Use number chahiye. Aapka println number deta hai. Usse zyada mat likho. Assignment mein bhi itna hi. Bare fail wapas mat laana. Naam total rakho taaki do checks mix na hon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The fail line has expected and actual. | Fail line mein expected aur actual hote hain.
line: I catch the exact exception type. | Main exact exception type pakadta hoon.
line: A bare fail hides the gap. | Sirf fail gap chhupa deta hai.
line: One question gets one assert. | Ek sawal ko ek assert milta hai.
line: I do not put a session id in the message. | Message mein session id nahi rakhta.
line: There is no JUnit jar on this page. | Is page pe JUnit jar nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Equals.** eq method actual, expected, aur name leta hai. Barabar hon to pass aur naam. Na hon to fail, naam, expected, actual. Swiggy total 100 classroom hai, 25 guna 4. 90 galat multiply hai. Aap sirf red nahi dekhte. Aap 10 ka farq dekhte ho. Google structure chapter ne method alag rakha. Yahan message alag hai. Dono milkar assert hain. Name total isliye hai taaki do totals hon to pata chale kaun. Ek hi total ho tab bhi naam rakho. Kal doosra aa jayega.
- **2. Message.** 10 ka farq aapko bug ki taraf le jata hai. 90 aksar 100 minus 10 ya 25 guna 3.6 jaisa kuch nahi, seedha galat factor. Swiggy total mein qty kam ho sakti hai. Aap message se shuru karte ho, code se nahi. Message na ho to aap poori method padhte ho. Message ho to aap ek line padhte ho. Isliye assert ka text mehnga hai. Use chhota aur poora rakho. total expected 100 actual 90 poora hai. total failed chhota hai aur adhoora. Google structure ne naam diya. Yahan numbers aaye.
- **3. Kitne asserts.** total 100 aur qty throw ek sawal nahi. Do methods. Swiggy checkout mein total aur coupon alag asserts hain. Aap unhe ek test mein daaloge to pehla fail doosre ko chhupa dega. JUnit pehla assert pe ruk sakta hai. Hamara model dono print karta hai kyunki woh do calls hain, ek method ke do asserts nahi. Farq jaan lo. Data loop agle chapter mein teen cases print karega aur rukega nahi. Woh alag design hai: ek rule, kai rows. Yahan do rules hain.
- **4. Teen cases aage.** Agle chapter ka loop teen cases print karega. 25 guna 4, 10 guna 0, 5 guna 2. Swiggy totals ke teen rows. Ek method, kai data. Assertion yahi eq hai, loop ke andar. Aap pehle ek assert samajh chuke ho. Phir use teen baar chalaoge. Beech wala fail bhi dikhega, loop ruke bina. Yahi data-driven ka assert hai. Structure same. Rows badalti hain.

## Practice Questions

1. AssertModel 90 pe kya print karta hai?

:::answer
**Jawab:** fail total expected 100 actual 90.

1. 100 pe pass total.
2. Dono numbers line mein hain.
3. Order expected pehle.
4. Bare fail nahi.

**Edges:** Swiggy ka real total nahi hai.
:::

2. AssertThrow bad aur 3 pe kya karta hai?

:::answer
**Jawab:** pass threw qty aur pass qty 3.

1. Type IllegalArgumentException hai.
2. catch Exception nahi hai.
3. Throw na aaye to fail expected throw.
4. Happy path bhi hai.

**Edges:** Dono taraf check karo.
:::

3. assertTrue numbers pe kyun kamzor hai?

:::answer
**Jawab:** Fail pe sirf false milta hai. 90 dikhta nahi.

1. equals numbers ke liye hai.
2. boolean sawal pe assertTrue theek hai.
3. Throw pe type chahiye.
4. Teen tools teen jagah.

**Edges:** Gap chhupna bug ko lamba karta hai.
:::

4. Do asserts ek test mein kab alag karte ho?

:::answer
**Jawab:** Jab doosra pehle ke fail ke bina bhi meaningful ho.

1. total aur coupon alag hain.
2. Pehla fail doosre ko chhupa sakta hai.
3. Loop kai cases hain, soft nahi.
4. Ek sawal ek assert.

**Edges:** Currency aur total ek line ho sakte hain.
:::

5. Message mein secret kyun nahi?

:::answer
**Jawab:** Assert CI mein save hota hai. Phone aur session id mat likho.

1. 100 aur 90 safe hain.
2. lesson-1 theek hai.
3. Coupon code classroom ho to theek.
4. Real token nahi.

**Edges:** Assert bhi report hai.
:::

6. Expected pehle kyun likhte ho?

:::answer
**Jawab:** Reader pehle yeh dekhta hai kya chahiye tha. Ulta order bhram hai.

1. Sample expected 100 actual 90 hai.
2. Nayi class mein naya pair.
3. Sirf pass adhoora lagta hai.
4. Dono lines rakho.

**Edges:** String pe bhi yahi order.
:::

## Assignment

Nayi class: 80 expected 100 pe fail line, aur ek string jo throw na kare uspe fail expected throw. Jo throw kare uspe pass. concept-model. AssertModel.java mat badalna. Swiggy ka real number nahi. Message mein expected aur actual hon.

## Q&A

:::qa
assertEquals yahan kya hai?
---
Ek if jo pass ya fail expected actual print kare. 100 pass hai. 90 fail total expected 100 actual 90 hai.

Jar nahi hai. Swiggy total classroom hai. Bare fail nahi likhte.
:::

:::qa
assertThrows ko catch se kaise dikhate ho?
---
Sahi type pakdo. bad pe pass threw qty. 3 pe pass qty 3. Galat type ya missing throw fail hai.

catch Exception bahut chauda hai. Message qty matter karta hai.
:::

:::qa
assertTrue numbers pe kyun nahi?
---
Fail pe 90 dikhta nahi, sirf false. equals gap dikhata hai.

Boolean sawal pe assertTrue theek hai. Throw pe type. Teen jagah teen tools.
:::

:::qa
Ek test mein do asserts kab theek hain?
---
Jab woh ek behaviour ke hisse hon. Alag meaningful sawal ho to split. Pehla fail doosre ko chhupa sakta hai.

Loop kai cases hai, soft assert nahi. Naam alag rakho.
:::

:::qa
Message mein kya nahi likhte?
---
Session id, phone, real token. 100 aur 90 theek hain. Assert CI mein save hota hai.

Expected pehle, actual baad. Order mat ulta karo.
:::

:::qa
Hard aur soft assert mein farq kya hai?
---
Hard pehla fail pe rukta hai. Soft sab collect karke aakhir mein fail karta hai. Lesson hard hai.

Kai rows wala loop soft nahi hai. Woh kai cases hain.
:::


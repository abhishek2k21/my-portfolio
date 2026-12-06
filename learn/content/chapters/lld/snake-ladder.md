---
title: "Saanp token ko wapas bhejta hai"
slug: snake-ladder
section: lld
description: "Square 14 se token 7 pe laut-ta hai, square 8 pe koi jump nahi, aur 20 ke baad wala roll token ko wahin rokta hai."
tags: [snake-ladder, board, lld]
---

## Introduction

Board game ka version one ek token aur ek board hai jiska last square 20 hai. Saanp square 14 se 7 pe bhejta hai, token aage nahi badhta. Seedhi square 3 se 11 pe le jati hai. Bina jump wala square 8 wahi rehta hai. Roll ke baad agar raw 20 se bada ho to token nahi hilta, jaise 18 + 5. Yeh WhatsApp ke kisi game server ka live board nahi hai. Numbers lesson ke hain. Do players aur dice animation version two hain. Abhi ek token, ek map of jumps.

Class board ek map rakhti hai, from square to next square. land sirf us square ko dekhti hai jahan token already khada hai. step pehle roll jodta hai, 20 ka check karta hai, phir map dekhta hai. Edge last square ke bahar nikalna hai. Edge doosra ek square pe do jumps hai, saanp aur seedhi dono. Version one ek square ek jump maanta hai, baad wala put pehle wale ko hata deta hai. Dice ka random yahan nahi hai. Rolls fixed hain taaki output same rahe.

## 1. Board

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Board
subtitle: Jaise WhatsApp last square 20 dikhaye
nodes: From | To | Only
captions: 14 | 7 | one map
pill: ok | focus
step: 1. From | Head 14 hai. | focus: 0
step: 2. To | Tail 7 hai. | focus: 1
step: 3. Only | Us square pe ek hi next hai. | focus: 2
:::

Requirement: a token moves by a roll, a snake sends it back, and it cannot pass the last square. Class board, methods snake ya link, aur land ya step. Last square 20 lesson ka hai. Yeh WhatsApp ka level design nahi hai. 100 square wala classic board yahan nahi hai, taaki trace chhota rahe. Rule same reh sakta hai agar last square baad mein badle.

### 1.1 Ek jump

:::steps
title: Ek jump
subtitle: Jaise WhatsApp aur Ek jump
nodes: From | To | Only
captions: 14 | 7 | one map
pill: ok | focus
step: 1. From | Head 14 hai. | focus: 0
step: 2. To | Tail 7 hai. | focus: 1
step: 3. Only | Us square pe ek hi next hai. | focus: 2
:::

Map ka dry run: key 14, value 7. land(14) 7 deta hai. land(8) key nahi milti, 8 return karta hai. Edge doosra put 14 se 20. Phir saanp hat jayega aur 14 seedhi ban jayegi. Version one last write jeetata hai, dono ko chain nahi karta. Interview mein bolo one square, one destination. WhatsApp jaisi chat game rules badal sakti hai. Lesson ek destination lock karta hai jab tak aap dobara put na karo.

Chain alag rule hota. Dry run 14 se 7 jata hai aur 7 pe rukta hai, 7 se aage nahi. Edge 7 pe bhi ek jump ho aur aap use automatic chala do. Version one ek hi lookup karta hai. Bolo extra jumps are version two. Warna ek roll mein token poora board ghoom sakta hai aur trace samajh nahi aayega. WhatsApp ka real board yahan nahi hai. Ek lookup kaafi hai.

### 1.2 Token ek hai

:::steps
title: Token ek hai
subtitle: Jaise WhatsApp aur Token ek hai
nodes: One | Two | Later
captions: single | not yet | version two
pill: ok | focus
step: 1. One | Ek token ka square hai. | focus: 0
step: 2. Two | Doosra player version two hai. | focus: 1
step: 3. Later | Turn order abhi nahi. | focus: 2
:::

Do players ka dry run abhi nahi. Ek token 10 pe hai, roll 4, snake. Edge doosra token same square pe rakhna aur dono ko ek saath 7 bhej dena. Ho sakta hai version two mein rule ho ki same square allowed hai ya nahi. Version one poochta hi nahi, kyunki token ek hai. WhatsApp jaisi group game kai log rakh sakti hai. Lesson ek token se jump saaf rakhta hai.

Dice animation version two hai. Dry run roll number seedha method ko milta hai, random nahi. Edge Math.random se 1 se 6 nikalna. Output har run badlega aur expected match nahi karega. Bolo the roll is an argument. Animation baad mein. Fixed 4, 2, aur 5 is chapter ke rolls hain.

## 2. Saanp

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Saanp
subtitle: Jaise WhatsApp 14 se 7 dikhaye
nodes: Head | Tail | Plain
captions: 14 | 7 | 8 stays
pill: ok | focus
step: 1. Head | 14 pe saanp hai. | focus: 0
step: 2. Tail | Woh 7 return karta hai. | focus: 1
step: 3. Plain | 8 pe kuch nahi, 8 rehta hai. | focus: 2
:::

SnakeSlide do lines print karta hai: 14 arrow 7, aur 8 arrow 8. Sirf ek saanp map mein hai. Yeh WhatsApp ka sticker board nahi hai, kyunki numbers lesson ke hain. Do lines yeh prove karti hain ki jump tabhi hota hai jab key ho, warna square apna hi number rehta hai. Bina key ke crash nahi hona chahiye.

### 2.1 14 aur 8

:::steps
title: 14 aur 8
subtitle: Jaise WhatsApp aur 14 aur 8
nodes: Head | Tail | Plain
captions: 14 | 7 | 8 stays
pill: ok | focus
step: 1. Head | 14 pe saanp hai. | focus: 0
step: 2. Tail | Woh 7 return karta hai. | focus: 1
step: 3. Plain | 8 pe kuch nahi, 8 rehta hai. | focus: 2
:::

Dry run: snake(14, 7) map mein put karta hai. land(14) 7 print karta hai, line 14 arrow 7. land(8) null next dekhta hai aur 8 print karta hai. Edge 14 ko 14 hi rehne dena, matlab put bhoolna. Phir dono lines same-square dikhengi aur saanp gayab hai. Program put karta hai. Interview mein pehli line ko back move kaho, kyunki 7, 14 se chhota hai. WhatsApp jaisi game animation se direction dikha sakti hai. Lesson number se direction dikhata hai.

Arrow text 14 -> 7 hai. Dry run us string ko exact rakhta hai. Edge spaces badal dena. Expected match nahi karega. Numbers matter, arrow bhi matter karta hai kyunki woh output ka hissa hai. 8 -> 8 yeh batata hai ki method crash nahi karti jab key na ho. Null return karke caller pe chhodna version two ho sakta hai. Version one square ka apna number dete hai, jo token ke liye safe hai.

Yeh program saanp 14 se token ko 7 bhejta hai aur square 8 ko wahin rakhta hai.

```java SnakeSlide.java run
class SnakeBoard {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void snake(int head, int tail) {
        jump.put(head, tail);
    }

    int land(int square) {
        Integer next = jump.get(square);
        if (next == null) {
            return square;
        }
        return next;
    }
}

public class SnakeSlide {
    public static void main(String[] args) {
        // Snake head 14 sends the token back to 7. Square 8 has no snake.
        SnakeBoard board = new SnakeBoard();
        board.snake(14, 7);
        System.out.println("14 -> " + board.land(14));
        System.out.println("8 -> " + board.land(8));
    }
}
```

**Expected output**

```output
14 -> 7
8 -> 8
```

### 2.2 Peeche

:::steps
title: Peeche
subtitle: Jaise WhatsApp aur Peeche
nodes: Big | Small | Name
captions: 14 | 7 | snake
pill: ok | focus
step: 1. Big | Head bada number hai. | focus: 0
step: 2. Small | Tail chhota number hai. | focus: 1
step: 3. Name | Isliye isko saanp kehte hain. | focus: 2
:::

Naam direction se aata hai, class ke naam se nahi. Dry run 14 se 7 peeche hai, saanp. Agar 3 se 11 ho to aage, seedhi. Same map dono ko rakh sakta hai. Edge galat naam: 14 se 20 ko saanp bol dena. Woh aage hai. Interview mein number compare karo, phir naam bolo. WhatsApp ka icon yahan nahi hai. Chhote number pe wapas jana hi saanp hai is lesson mein.

Tail head se aage nahi hona chahiye saanp ke liye. Dry run 7 < 14. Edge tail 14 aur head 7 likh dena, phir token 7 se 14 chala jaye jab aap ulta put karo. Program head se tail put karta hai, snake(14, 7). Bolo the first argument is where the token stands, the second is where it goes. Ulta argument seedhi bana dega. Check version two mein ho sakta hai: if to >= from, refuse a snake.

## 3. Roll

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Roll
subtitle: Jaise WhatsApp roll ke baad jump dikhaye
nodes: Snake | Ladder | Stop
captions: to 7 | to 11 | stay 18
pill: ok | focus
step: 1. Snake | 10+4=14, phir 7. | focus: 0
step: 2. Ladder | 1+2=3, phir 11. | focus: 1
step: 3. Stop | 18+5=23, token 18 rehta hai. | focus: 2
:::

TokenMove teen lines print karta hai: token 7, token 11, token 18. Pehla roll 10+4=14, saanp 7. Doosra 1+2=3, seedhi 11. Teesra 18+5=23, 20 se bada, token 18 pe rehta hai. Yeh WhatsApp ka dice service nahi hai. Teen lines teen rules hain: snake, ladder, aur last square. Inhe ek line mein mat jodna.

### 3.1 Teen rolls

:::steps
title: Teen rolls
subtitle: Jaise WhatsApp aur Teen rolls
nodes: Snake | Ladder | Stop
captions: to 7 | to 11 | stay 18
pill: ok | focus
step: 1. Snake | 10+4=14, phir 7. | focus: 0
step: 2. Ladder | 1+2=3, phir 11. | focus: 1
step: 3. Stop | 18+5=23, token 18 rehta hai. | focus: 2
:::

Dry run order se. step(10, 4): raw 14, map 14 to 7, return 7. step(1, 2): raw 3, map 3 to 11, return 11. step(18, 5): raw 23, 23 > 20, return 18, map dekha hi nahi. Edge 23 pe bhi map dekhna. Agar koi 23 ko 2 se link kare to token board ke bahar se jump kar jayega. Program range check pehle karta hai. Interview mein bolo overshoot stays, it does not wrap. WhatsApp jaisi game wrap rule rakh sakti hai. Lesson wrap nahi karta.

Exact 20 allowed hai. Dry run 20 pe khatam nahi hota, 18 pe rukta hai. Edge 20 ko bhi reject kar dena, jaise raw > 19. Last square jeet hai, reject nahi. Paper pe token 16 roll 4: raw 20, 20 > 20 false, map mein 20 na ho to 20. Program yeh call nahi karta. Bolo 20 is in, 21 is not. Off-by-one yahin baithta hai.

Yeh program roll ke baad jump lagata hai, aur 20 se aage ka roll token ko rok deta hai.

```java TokenMove.java run
class JumpPath {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void link(int from, int to) {
        jump.put(from, to);
    }

    int step(int token, int roll) {
        int raw = token + roll;
        if (raw > 20) {
            return token;
        }
        Integer next = jump.get(raw);
        if (next == null) {
            return raw;
        }
        return next;
    }
}

public class TokenMove {
    public static void main(String[] args) {
        // Roll 4 from 10 hits snake 14 and goes to 7. A roll past 20 stays put.
        JumpPath path = new JumpPath();
        path.link(14, 7);
        path.link(3, 11);
        System.out.println("token " + path.step(10, 4));
        System.out.println("token " + path.step(1, 2));
        System.out.println("token " + path.step(18, 5));
    }
}
```

**Expected output**

```output
token 7
token 11
token 18
```

### 3.2 Seedhi

:::steps
title: Seedhi
subtitle: Jaise WhatsApp aur Seedhi
nodes: Low | High | Land
captions: 3 | 11 | forward
pill: ok | focus
step: 1. Low | Token 1 se roll 2 karta hai. | focus: 0
step: 2. High | 3 se 11 ki seedhi hai. | focus: 1
step: 3. Land | Result 11 hai, 3 nahi. | focus: 2
:::

Seedhi ka dry run token 11 hai. Raw 3 map mein hai, isliye 3 print nahi hota. Edge seedhi ko ignore karke 3 chhod dena. Phir line token 3 hogi aur rule adhoora hai. Program link(3, 11) karta hai. 11 > 3, isliye naam ladder hai. WhatsApp jaisi game dono icons rakh sakti hai. Lesson ek map rakhta hai aur naam compare se nikalta hai.

Roll 0 paper pe same square hai, jump nahi, kyunki raw token hi hai aur hum sirf raw pe map dekhte hain. Dry run roll 0 nahi karta. Edge roll 0 ko bhi previous square ka jump chala dena. Galat. Jump us square ka hai jahan aap land karte ho, jahan se chhode ho uska nahi. Interview mein bolo the jump is on the destination of the roll. Start square ka saanp tab chalta hai jab roll 0 ho aur rule explicitly kahe. Version one roll 0 ko destination maanta hai, jo wahi square hai.

## 4. Jeet

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Jeet
subtitle: Jaise WhatsApp 20 ke baad nahi dikhaye
nodes: Raw | Past | Same
captions: 23 | greater than 20 | 18
pill: ok | focus
step: 1. Raw | 18+5=23. | focus: 0
step: 2. Past | 23 last square se bada hai. | focus: 1
step: 3. Same | Token 18 pe rehta hai. | focus: 2
:::

Jeet exact last square hai, bounce nahi. Dry run 18 + 5 token ko 18 pe rokta hai, 20 pe nahi le jata, aur 15 pe bhi nahi ghatata. Yeh WhatsApp ka win screen nahi hai. Overshoot stay hai. Kuch boards bounce karte hain. Lesson bounce nahi karta, token wahin rehta hai.

### 4.1 Stay, bounce nahi

:::steps
title: Stay, bounce nahi
subtitle: Jaise WhatsApp aur Stay, bounce nahi
nodes: Raw | Past | Same
captions: 23 | greater than 20 | 18
pill: ok | focus
step: 1. Raw | 18+5=23. | focus: 0
step: 2. Past | 23 last square se bada hai. | focus: 1
step: 3. Same | Token 18 pe rehta hai. | focus: 2
:::

Bounce hota to 23 - 20 = 3, token 20 - 3 = 17. Dry run yeh nahi karta. Woh 18 return karta hai. Edge bounce chup chap laga dena. Output token 17 ban jayega aur expected toot jayega. Bolo version one stays. Bounce version two hai aur use alag se likhna padega. WhatsApp jaisi game rule card dikha sakti hai. Lesson rule card yeh line hai: if raw > 20, return token.

Exact 20 jeet hai, extra turn nahi. Dry run 20 pe pahunchta nahi, isliye jeet ki line print nahi hoti. Edge 20 ke baad bhi roll allow karna. Phir jeet ka matlab nahi. Bolo the game stops at 20. Version one method sirf next square deta hai, winner flag nahi. Flag version two hai jab aap loop chalaoge. Abhi teen calls kaafi hain.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise WhatsApp aur Close
nodes: Back | Forward | Stop
captions: 7 | 11 | 18
pill: ok | focus
step: 1. Back | 14 se 7 saanp hai. | focus: 0
step: 2. Forward | 3 se 11 seedhi hai. | focus: 1
step: 3. Stop | 23 pe token 18 rehta hai. | focus: 2
:::

Close script. 14 arrow 7. 8 arrow 8. token 7. token 11. token 18. Dry run yahi hai, kyunki yahi paanch lines proof hain. Edge last write on one square, bounce, aur random dice. WhatsApp ka board mat describe karo. Ek map, ek token, fixed rolls. Do players baad mein.

Agla chapter machine hai, board nahi. Square 14 ko coin mat bana dena, kyunki yahan 14 ek board square hai. Jump ka matlab refund nahi hai. Har problem apna move rakhti hai. Expected lines roughly same nahi hoti. 7 ko refund mat kehna. Naya machine, naya trace, purani token lines yahan khatam.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Square 14 sends the token back to 7. Square 8 stays 8. | 14 se 7. 8 wahi rehta hai.
line: From 10, a roll of 4 lands on 14 and the snake returns 7. | 10 se roll 4, phir saanp 7.
line: From 1, a roll of 2 lands on 3 and the ladder returns 11. | 1 se roll 2, seedhi 11.
line: 18 plus 5 is 23, so the token stays at 18. | 18+5=23, token 18 pe rehta hai.
line: Exactly 20 is allowed. 21 is not. | 20 allowed hai. 21 nahi.
line: The roll is an argument. I will not call a random dice. | Roll argument hai. Random nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Board.** Map ka dry run: key 14, value 7. land(14) 7 deta hai. land(8) key nahi milti, 8 return karta hai. Edge doosra put 14 se 20. Phir saanp hat jayega aur 14 seedhi ban jayegi. Version one last write jeetata hai, dono ko chain nahi karta. Interview mein bolo one square, one destination. WhatsApp jaisi chat game rules badal sakti hai. Lesson ek destination lock karta hai jab tak aap dobara put na karo.
- **2. Saanp.** Dry run: snake(14, 7) map mein put karta hai. land(14) 7 print karta hai, line 14 arrow 7. land(8) null next dekhta hai aur 8 print karta hai. Edge 14 ko 14 hi rehne dena, matlab put bhoolna. Phir dono lines same-square dikhengi aur saanp gayab hai. Program put karta hai. Interview mein pehli line ko back move kaho, kyunki 7, 14 se chhota hai. WhatsApp jaisi game animation se direction dikha sakti hai. Lesson number se direction dikhata hai.
- **3. Roll.** Dry run order se. step(10, 4): raw 14, map 14 to 7, return 7. step(1, 2): raw 3, map 3 to 11, return 11. step(18, 5): raw 23, 23 > 20, return 18, map dekha hi nahi. Edge 23 pe bhi map dekhna. Agar koi 23 ko 2 se link kare to token board ke bahar se jump kar jayega. Program range check pehle karta hai. Interview mein bolo overshoot stays, it does not wrap. WhatsApp jaisi game wrap rule rakh sakti hai. Lesson wrap nahi karta.
- **4. Jeet.** Bounce hota to 23 - 20 = 3, token 20 - 3 = 17. Dry run yeh nahi karta. Woh 18 return karta hai. Edge bounce chup chap laga dena. Output token 17 ban jayega aur expected toot jayega. Bolo version one stays. Bounce version two hai aur use alag se likhna padega. WhatsApp jaisi game rule card dikha sakti hai. Lesson rule card yeh line hai: if raw > 20, return token.

## Practice Questions

1. Square 14 aur 8 pe token kya karta hai?

:::answer
**Jawab:** 14 se 7. 8 pe 8 hi rehta hai.

1. 14 ko 7 se link karo.
2. land 14 se 7 lo.
3. land 8 se 8 lo.
4. Missing key pe crash mat karo.

**Edges:** Put bhoologe to 14 bhi 14 reh jayega.
:::

2. 10 pe roll 4 kahan le jata hai?

:::answer
**Jawab:** Raw 14, phir saanp, token 7.

1. 10+4=14 likho.
2. Map 14 se 7 lo.
3. token 7 likho.
4. 7 se aage automatic mat jao.

**Edges:** Doosra jump ek roll mein trace ko ghumaa deta hai.
:::

3. 1 pe roll 2 kahan le jata hai?

:::answer
**Jawab:** Raw 3, seedhi 11. token 11.

1. 1+2=3 likho.
2. 3 se 11 link hai.
3. 11 > 3, isliye seedhi.
4. token 3 mat chhodo.

**Edges:** Seedhi ignore karoge to rule adhoora hai.
:::

4. 18 pe roll 5 kyun nahi hilta?

:::answer
**Jawab:** 18+5=23, 23 > 20, token 18 rehta hai.

1. Raw 23 likho.
2. 20 se compare karo.
3. Map mat dekho.
4. token 18 likho.

**Edges:** Bounce 17 banayega. Lesson stay karta hai.
:::

5. Exact 20 allowed hai?

:::answer
**Jawab:** Haan. 21 nahi. 20 last square hai, reject nahi.

1. 16+4=20 socho.
2. 20 > 20 false hai.
3. Map na ho to 20 rakho.
4. 21 ko bahar rakho.

**Edges:** raw > 19 last square ko reject kar dega.
:::

6. Random dice is trace mein kyun nahi?

:::answer
**Jawab:** Output har run badlega. Roll argument hai: 4, 2, aur 5.

1. Roll method ko do.
2. Math.random mat bulao.
3. Teen lines match karo.
4. Animation version two hai.

**Edges:** Random expected string ko tod dega.
:::

## Assignment

Board likho jisme 14 se 7 ki saanp ho aur 8 pe koi jump na ho. Phir roll wala method likho: 10 se roll 4 token 7 de, 1 se roll 2 token 11 de, aur 18 se roll 5 token 18 pe rok de. 20 ke baad bounce mat karna. Random dice mat use karna. Keyboard se mat padho. Public class file jaisi ho. Yeh WhatsApp ka board nahi hai.

## Q&A

:::qa
Saanp ka trace kya hai?
---
14 se 7. 8 se 8, kyunki key nahi hai. Method crash nahi karti. Put bhoolne pe 14 bhi 8 jaisa same-square ban jayega.

7, 14 se chhota hai, isliye naam saanp hai. Yeh WhatsApp ka icon nahi hai.
:::

:::qa
Roll ke baad jump kab lagta hai?
---
Raw square nikalne ke baad, aur sirf tab jab raw 20 se bada na ho. 10+4=14, phir 7. 1+2=3, phir 11. 18+5=23 map nahi dekhta.

Jump destination ka hai, chhode hue square ka nahi. Ek hi lookup, chain nahi.
:::

:::qa
20 ke baad token kyun wahin rehta hai?
---
23 last square se bahar hai. Version one bounce nahi karta. 18 return hota hai, 17 nahi. Bounce 23-20=3 aur 20-3=17 hota.

Exact 20 allowed hai. 21 nahi. Off-by-one raw > 19 se aata hai.
:::

:::qa
Ek square pe do jumps kyun nahi?
---
Map ek key ek value rakhti hai. Doosra put pehle wale ko hata deta hai. 14 saanp bhi ho aur seedhi bhi, yeh version one mein nahi.

Chain bhi nahi. 14 se 7, phir 7 se aage automatic nahi. Trace ek roll mein ek jump hai.
:::

:::qa
Random dice trace ko kaise todta hai?
---
Har run alag square degi. Expected token 7, token 11, token 18 match nahi karega. Roll argument hai.

Animation version two hai. Fixed 4, 2, aur 5 is chapter ke rolls hain. Math.random yahan nahi.
:::

:::qa
Do players is version mein kyun nahi?
---
Ek token se jump saaf dikhta hai. Doosra token same square ka rule maangta hai, jo abhi likha nahi.

WhatsApp jaisi group game kai log rakh sakti hai. Lesson pehle 14 se 7 prove karta hai. Turn order version two hai.
:::


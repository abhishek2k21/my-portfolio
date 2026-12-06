---
title: "Ek seat book karna"
slug: bookmyshow
section: lld
description: "Seat A1 Neha ke naam book hoti hai, doosri booking taken hai, aur padosi seat A2 free rehti hai."
tags: [booking, seat, lld]
---

## Introduction

Booking ka version one ek screen aur do seats hai, A1 aur A2. Pehli booking Neha ko A1 deti hai: A1 booked for Neha. Doosri booking Ravi ko A1 taken deti hai. Hall wale dry run mein A1 Neha ke paas hai, A2 free hai, aur B9 no seat hai. Yeh Paytm ka live ticket system nahi hai. Naam lesson ke hain. Payment, food, aur aisle map version two hain. Abhi seat ka state free ya booked hai, beech ka lock is program mein nahi.

Classes: MovieSeat ek code aur ek booked flag rakhti hai. SmallHall do codes ki map rakhti hai, value free ya user ka naam. book method pehle existence check karta hai, phir free check, phir naam likhta hai. Edge double book hai aur edge unknown code hai. Agar aap existence check bhool jao to B9 nayi seat ban jayegi. Map mein put se pehle contains hona chahiye. Payment success ke bina bhi yeh trace seat rule dikhata hai.

## 1. Ek screen

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Ek screen
subtitle: Jaise Paytm do seats A1 aur A2 dikhaye
nodes: Free | Name | Taken
captions: flag | Neha | second call
pill: ok | focus
step: 1. Free | Seat shuru mein booked false hai. | focus: 0
step: 2. Name | Neha ke baad booked true hai. | focus: 1
step: 3. Taken | Ravi ko taken milta hai. | focus: 2
:::

Requirement: a user books one free seat, and a second user cannot take the same seat. Class seat hai, method book. Screen ka naam show-1 ho sakta hai, lekin version one mein ek hi screen hai isliye naam optional hai. Yeh Paytm ka event catalog nahi hai. Do seats isliye hain taaki neighbour free dikhe. Ek seat se double book dikhta hai, neighbour nahi dikhta.

### 1.1 Free ya booked

:::steps
title: Free ya booked
subtitle: Jaise Paytm aur Free ya booked
nodes: Free | Name | Taken
captions: flag | Neha | second call
pill: ok | focus
step: 1. Free | Seat shuru mein booked false hai. | focus: 0
step: 2. Name | Neha ke baad booked true hai. | focus: 1
step: 3. Taken | Ravi ko taken milta hai. | focus: 2
:::

State do value hai, teen nahi. Dry run: booked false, book Neha, booked true, book Ravi, flag same true. Edge hold naam ki teesri state hai jise log lock kehte hain. Version one mein hold nahi hai. Agar aap hold jodte ho bina timeout ke to seat hamesha ke liye atak sakti hai. Paytm jaisi app timer rakhti hai. Lesson timer nahi rakhta. Bolo: version one is free or booked. Hold is version two with a clock.

User ka naam string hai. Dry run Neha aur Ravi. Edge khali string. book("") is simple flag wale code mein booked true kar dega aur naam khali hoga. Hall wale code mein value "" free nahi hai, kyunki free sirf shabd free hai. Dono programs ka empty rule alag ho sakta hai. Interview mein bolo reject a blank name before you flip the flag. Version one ke happy names non-empty hain. Blank ko trace mein mat chhupao.

### 1.2 Jo baad mein hai

:::steps
title: Jo baad mein hai
subtitle: Jaise Paytm aur Jo baad mein hai
nodes: Pay | Food | Map
captions: version two | version two | version two
pill: ok | focus
step: 1. Pay | Payment is trace mein nahi. | focus: 0
step: 2. Food | Food combo is trace mein nahi. | focus: 1
step: 3. Map | Aisle map is trace mein nahi. | focus: 2
:::

Version two ki list: payment, food, aisle, refund of a ticket. Dry run inke bina A1 booked for Neha dikhata hai. Edge payment class pehle likh dena aur seat trace chhod dena hai. Paytm jaisi app payment karti hai. Aap amount guess mat karo. Seat rule amount ke bina bhi sach hai. Pehle taken prove karo, phir paisa.

Refund version two mein seat ko free karega. Dry run mein koi cancel nahi. Edge book ke turant baad free kar dena bina method ke, flag ko bahar se false karke. Encapsulation tootegi. cancel method version two mein flag aur naam dono reset kare. Abhi doosri booking taken hai, cancel nahi. Interview mein gap bolo.

## 2. Ek seat

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Ek seat
subtitle: Jaise Paytm Neha book, Ravi taken dikhaye
nodes: Open | Book | Stop
captions: false | Neha | taken
pill: ok | focus
step: 1. Open | A1 free hai. | focus: 0
step: 2. Book | Neha ka naam lagta hai. | focus: 1
step: 3. Stop | Ravi ko taken milta hai. | focus: 2
:::

BookSeat program do lines print karta hai: A1 booked for Neha, phir A1 taken. Flag pehle false hai, pehli call true karti hai, doosri call flag dekhti hai aur naam nahi badalti. Yeh Paytm ka booking id nahi hai, kyunki yeh lesson ka seat hai. User naam hi proof hai is lesson mein.

### 2.1 Neha phir Ravi

:::steps
title: Neha phir Ravi
subtitle: Jaise Paytm aur Neha phir Ravi
nodes: Open | Book | Stop
captions: false | Neha | taken
pill: ok | focus
step: 1. Open | A1 free hai. | focus: 0
step: 2. Book | Neha ka naam lagta hai. | focus: 1
step: 3. Stop | Ravi ko taken milta hai. | focus: 2
:::

Dry run output se padho. A1 booked for Neha ka matlab flag true ho gaya aur naam Neha hai. A1 taken ka matlab doosri call ne flag nahi badla. Edge yeh hai ki taken pe bhi naam Ravi se replace ho jaye. Phir pehli user gayab hai aur screen pe Ravi hai. Program replace nahi karta. Interview mein dono lines bolo: success stores the name, failure leaves the name. Paytm jaisi app isi rule ko bade hall pe lagati hai. Yahan ek seat hai.

Idempotent same user: Neha dobara book kare to version one taken hi dega, booked for Neha dobara nahi. Dry run doosra user Ravi hai, same user nahi. Edge same user ko success dikhana hai taaki retry safe lage. Woh version two ka shabd already ho sakta hai. Version one taken hai, chahe naam same ho. Retry ko alag se bolo. Warna caller do tickets count kar lega.

Yeh program A1 Neha ke naam book karta hai aur Ravi ko taken deta hai.

```java BookSeat.java run
class MovieSeat {
    final String code;
    boolean booked;

    MovieSeat(String code) {
        this.code = code;
    }

    String book(String user) {
        if (booked) {
            return code + " taken";
        }
        booked = true;
        return code + " booked for " + user;
    }
}

public class BookSeat {
    public static void main(String[] args) {
        // Book seat A1 for Neha. A second book on A1 is refused.
        MovieSeat seat = new MovieSeat("A1");
        System.out.println(seat.book("Neha"));
        System.out.println(seat.book("Ravi"));
    }
}
```

**Expected output**

```output
A1 booked for Neha
A1 taken
```

### 2.2 Flag aur naam

:::steps
title: Flag aur naam
subtitle: Jaise Paytm aur Flag aur naam
nodes: Flag | Name | Agree
captions: boolean | string | one truth
pill: ok | focus
step: 1. Flag | booked true ya false hai. | focus: 0
step: 2. Name | Naam alag field ho sakta hai. | focus: 1
step: 3. Agree | Dono agree hone chahiye. | focus: 2
:::

Simple seat mein naam return string mein hai, field mein stored naam program print nahi karta dubara. Dry run lines hi storage ka proof hain. Edge flag true aur naam null ka mismatch hai agar aap fields alag rakho aur ek ko update karna bhool jao. Hall program ek hi value rakhta hai: free ya naam. Ek value mein mismatch nahi ho sakta. Interview mein bolo one field, one truth, like the parking plate. Do fields tab jab booked time alag se chahiye.

Code A1 fixed hai. Dry run doosra code nahi bhejta is program mein. Edge A2 ko is class se book karna. MovieSeat ek hi code jaanti hai. Doosri seat doosra object hai. Hall program wahi do objects map mein rakhta hai. Simple class se poora hall mat banwana. Ek seat ka trace pehle, phir map.

## 3. Hall

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Hall
subtitle: Jaise Paytm A2 free aur B9 missing dikhaye
nodes: A1 | A2 | Row
captions: Neha | free | both visible
pill: ok | focus
step: 1. A1 | A1 Neha ko milta hai. | focus: 0
step: 2. A2 | A2 free rehta hai. | focus: 1
step: 3. Row | Ek line dono ko dikhati hai. | focus: 2
:::

OneSeat teen lines print karta hai: A1 Neha, phir A1=Neha A2=free, phir no seat B9. Map mein sirf A1 aur A2 hain, shuru mein value free. B9 put nahi hota. Yeh Paytm ka seat map nahi hai, kyunki layout lesson ka hai. Do seats neighbour rule dikhane ke liye kaafi hain, teesri seat ki zarurat nahi.

### 3.1 Neighbour free

:::steps
title: Neighbour free
subtitle: Jaise Paytm aur Neighbour free
nodes: A1 | A2 | Row
captions: Neha | free | both visible
pill: ok | focus
step: 1. A1 | A1 Neha ko milta hai. | focus: 0
step: 2. A2 | A2 free rehta hai. | focus: 1
step: 3. Row | Ek line dono ko dikhati hai. | focus: 2
:::

Dry run: book A1 Neha success, row A1=Neha A2=free. A2 ko chheda hi nahi gaya. Edge yeh hai ki book A1 galti se A2 ko bhi Neha likh de. Phir neighbour gayab hai aur do seats ek user ki ho jayengi. Program sirf ek key put karta hai. Row line is bug ko pakadne ke liye hai. Agar sirf A1 Neha print karo to A2 ka state andekha reh jata hai. Paytm jaisi app row dikhati hai. Lesson ek string mein row dikhata hai.

free shabd null nahi hai. Dry run A2=free print karta hai, A2=null nahi. Edge null print kar dena. Caller ko null programming word lagega, seat state nahi. Isliye map shuru mein string free rakhti hai. Jab user aaye to value naam ban jati hai. Wapas free karna version two mein value ko free string par set karega, null par nahi. Ek hi vocabulary rakho.

Yeh program ek seat book karta hai, padosi ko free rakhta hai, aur B9 ko no seat kehta hai.

```java OneSeat.java run
class SmallHall {
    private final java.util.Map<String, String> seats = new java.util.LinkedHashMap<>();

    SmallHall() {
        seats.put("A1", "free");
        seats.put("A2", "free");
    }

    String book(String code, String user) {
        if (!seats.containsKey(code)) {
            return "no seat " + code;
        }
        if (!"free".equals(seats.get(code))) {
            return code + " taken";
        }
        seats.put(code, user);
        return code + " " + user;
    }

    String row() {
        return "A1=" + seats.get("A1") + " A2=" + seats.get("A2");
    }
}

public class OneSeat {
    public static void main(String[] args) {
        // One seat is booked. The neighbour stays free. An unknown code is refused.
        SmallHall hall = new SmallHall();
        System.out.println(hall.book("A1", "Neha"));
        System.out.println(hall.row());
        System.out.println(hall.book("B9", "Ravi"));
    }
}
```

**Expected output**

```output
A1 Neha
A1=Neha A2=free
no seat B9
```

### 3.2 Unknown code

:::steps
title: Unknown code
subtitle: Jaise Paytm aur Unknown code
nodes: Ask | Miss | Keep
captions: B9 | no seat | map same
pill: ok | focus
step: 1. Ask | Ravi B9 maangta hai. | focus: 0
step: 2. Miss | Map mein B9 nahi hai. | focus: 1
step: 3. Keep | A1 aur A2 same rehte hain. | focus: 2
:::

Teesri line no seat B9 hai. containsKey false hai, put nahi hota. Dry run ke baad map ka size 2 hai, 3 nahi. Edge put-if-absent jaisa behaviour hai jo unknown code ko free seat bana de. Phir user galat row bana sakta hai. Version one refuse karta hai. Interview mein bolo the hall does not grow on a typo. Paytm jaisi app fixed layout rakhti hai. Lesson do codes pe fixed hai.

Taken aur no seat alag shabd hain. Dry run A1 pe doosri book is program mein nahi, woh BookSeat mein hai. Yahan B9 no seat hai. Edge dono ko taken bol dena. Phir caller retry karega B9 pe, jo kabhi free nahi hogi kyunki exist hi nahi karti. Alag shabd alag action. taken means wait or pick another existing seat. no seat means fix the code.

## 4. Do log ek seat

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Do log ek seat
subtitle: Jaise Paytm race ko version two dikhaye
nodes: First | Second | Proof
captions: Neha | Ravi | taken
pill: ok | focus
step: 1. First | Neha pehle complete hoti hai. | focus: 0
step: 2. Second | Ravi baad mein aata hai. | focus: 1
step: 3. Proof | Taken sequence ka proof hai. | focus: 2
:::

Do threads ek saath A1 book karein to version one ka flag kaafi nahi. Yeh chapter single thread hai. Dry run Neha phir Ravi sequence hai, race nahi. Paytm jaisi app lock rakhegi. Lesson synchronized ka code nahi dikhata. Aap bolo race is version two, trace is version one. Sequence ke bina race ki baat adhoori hai.

### 4.1 Sequence pehle

:::steps
title: Sequence pehle
subtitle: Jaise Paytm aur Sequence pehle
nodes: First | Second | Proof
captions: Neha | Ravi | taken
pill: ok | focus
step: 1. First | Neha pehle complete hoti hai. | focus: 0
step: 2. Second | Ravi baad mein aata hai. | focus: 1
step: 3. Proof | Taken sequence ka proof hai. | focus: 2
:::

Sequence dry run: call 1 Neha, call 2 Ravi, output booked phir taken. Koi overlap nahi. Edge yeh hai ki aap race ka diagram pehle banao jab tak yeh do lines na dikhao. Interviewer sequence poochega. Lines dikhao, phir bolo do threads would both see free if the check and the write are separate. Version one mein check aur write ek method mein hain, phir bhi ek thread hai. Lock ka naam baad mein.

Atomic ka matlab is lesson mein ek method ke andar dono steps. Dry run ke taken ne prove kiya doosri call ne pehli ko dekha. Edge check alag method aur write alag method, beech mein doosra thread. Woh version two ka bug hai. Abhi ek method rakho. Paytm jaisi app database row lock use kar sakti hai. Lesson memory map hai. Bolo where the check and the write sit, then stop.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise Paytm aur Close
nodes: Lines | Edge | Later
captions: trace | B9 | payment
pill: ok | focus
step: 1. Lines | Neha, taken, free neighbour bolo. | focus: 0
step: 2. Edge | B9 no seat hai. | focus: 1
step: 3. Later | Payment aur lock version two hain. | focus: 2
:::

Close script. A1 booked for Neha. A1 taken. A1=Neha A2=free. no seat B9. Dry run yahi hai, kyunki yahi char lines proof hain. Edge blank name aur double book replace hai. Payment amount mat bolo. Paytm ka private inventory mat describe karo. Aapne ek seat ka state aur ek hall ka map dikhaya.

Agla chapter lift hai, seat nahi. Is hall ka map wahan copy mat karna, kyunki problem alag hai. Dry run ke names Neha aur Ravi parking plates nahi hain. Har problem apna trace rakhti hai. Expected lines change karoge to contract badlega. Unhe roughly same mat kehna. Nayi line likho, purani ko mat moda.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Neha books A1, and Ravi gets A1 taken. | Neha book, Ravi taken.
line: A2 stays free when only A1 is booked. | Sirf A1 book ho to A2 free.
line: B9 is no seat. The hall does not grow on a typo. | B9 no seat. Typo se seat nahi badhti.
line: taken and no seat ask for different actions. | taken aur no seat alag action hain.
line: Version one is free or booked. A hold needs a clock. | Abhi free ya booked. Hold ke liye clock chahiye.
line: I will show the sequence before I talk about two threads. | Pehle sequence, phir threads.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ek screen.** State do value hai, teen nahi. Dry run: booked false, book Neha, booked true, book Ravi, flag same true. Edge hold naam ki teesri state hai jise log lock kehte hain. Version one mein hold nahi hai. Agar aap hold jodte ho bina timeout ke to seat hamesha ke liye atak sakti hai. Paytm jaisi app timer rakhti hai. Lesson timer nahi rakhta. Bolo: version one is free or booked. Hold is version two with a clock.
- **2. Ek seat.** Dry run output se padho. A1 booked for Neha ka matlab flag true ho gaya aur naam Neha hai. A1 taken ka matlab doosri call ne flag nahi badla. Edge yeh hai ki taken pe bhi naam Ravi se replace ho jaye. Phir pehli user gayab hai aur screen pe Ravi hai. Program replace nahi karta. Interview mein dono lines bolo: success stores the name, failure leaves the name. Paytm jaisi app isi rule ko bade hall pe lagati hai. Yahan ek seat hai.
- **3. Hall.** Dry run: book A1 Neha success, row A1=Neha A2=free. A2 ko chheda hi nahi gaya. Edge yeh hai ki book A1 galti se A2 ko bhi Neha likh de. Phir neighbour gayab hai aur do seats ek user ki ho jayengi. Program sirf ek key put karta hai. Row line is bug ko pakadne ke liye hai. Agar sirf A1 Neha print karo to A2 ka state andekha reh jata hai. Paytm jaisi app row dikhati hai. Lesson ek string mein row dikhata hai.
- **4. Do log ek seat.** Sequence dry run: call 1 Neha, call 2 Ravi, output booked phir taken. Koi overlap nahi. Edge yeh hai ki aap race ka diagram pehle banao jab tak yeh do lines na dikhao. Interviewer sequence poochega. Lines dikhao, phir bolo do threads would both see free if the check and the write are separate. Version one mein check aur write ek method mein hain, phir bhi ek thread hai. Lock ka naam baad mein.

## Practice Questions

1. Neha aur Ravi A1 pe kya dete hain?

:::answer
**Jawab:** Neha ko A1 booked for Neha. Ravi ko A1 taken.

1. Flag false se shuru karo.
2. Neha ka naam likho.
3. Flag true karo.
4. Ravi pe taken likho, naam mat badlo.

**Edges:** Taken pe naam replace ho to pehli user gayab hai.
:::

2. A2 book A1 ke baad kya rehti hai?

:::answer
**Jawab:** free. Row A1=Neha A2=free hai.

1. Sirf A1 put karo.
2. A2 ko free chhodo.
3. Row print karo.
4. Dono seats ko Neha mat do.

**Edges:** A2 ka state bina row ke andekha reh jata hai.
:::

3. B9 kyun no seat hai?

:::answer
**Jawab:** Map mein B9 hai hi nahi. Put nahi hota.

1. containsKey check karo.
2. False pe put mat karo.
3. no seat B9 likho.
4. Size 2 rakho.

**Edges:** Unknown code ko free seat bana dena typo se row badha deta hai.
:::

4. taken aur no seat mein farq kya hai?

:::answer
**Jawab:** taken maujood seat hai jo busy hai. no seat code exist nahi karta.

1. A1 doosri book ko taken kaho.
2. B9 ko no seat kaho.
3. Retry sirf taken pe socho.
4. B9 pe retry mat karo.

**Edges:** Dono ko taken bolne se caller B9 pe atka rahega.
:::

5. Hold state abhi kyun nahi hai?

:::answer
**Jawab:** Timeout nahi hai. Hold bina clock ke seat atka sakta hai.

1. States free aur booked rakho.
2. Hold ko version two likho.
3. Timer ka naam lo, code mat likho.
4. Trace do lines pe rakho.

**Edges:** Hold bina timeout ke hamesha ke liye busy ho sakta hai.
:::

6. Race is chapter mein kahan hai?

:::answer
**Jawab:** Kahin nahi. Neha phir Ravi sequence hai. Race version two hai.

1. Pehle booked line dikhao.
2. Phir taken dikhao.
3. Do threads ko baad mein bolo.
4. Lock ka code mat likho abhi.

**Edges:** Check aur write alag methods mein hon to race ka door khulta hai.
:::

## Assignment

MovieSeat A1 likho. Neha ko A1 booked for Neha do aur Ravi ko A1 taken. Naam replace mat karo. Phir hall mein A1 aur A2 rakho, A1 Neha ko do, row mein A2 free dikhao, aur B9 pe no seat print karo. Payment class mat banao. Keyboard se mat padho. Public class file jaisi ho. Yeh Paytm ka inventory nahi hai.

## Q&A

:::qa
Ek seat ka trace kya hai?
---
A1 khali hai. Neha book karti hai: A1 booked for Neha. Ravi book karta hai: A1 taken. Naam Neha rehta hai.

Same user dubara bhi version one mein taken hai. already version two ka shabd ho sakta hai. Yeh Paytm ka booking id nahi hai.
:::

:::qa
Neighbour seat kyun dikhate ho?
---
Taaki book A1 galti se A2 ko na likhe. Row A1=Neha A2=free yeh bug pakadti hai. Sirf A1 print karoge to A2 andekha rahega.

free shabd null nahi hai. Map ki shuruat free string se hoti hai.
:::

:::qa
B9 pe kya hota hai?
---
no seat B9. Map mein key nahi hai, put nahi hota, size 2 rehta hai. Typo se nayi seat nahi banti.

taken aur no seat alag hain. taken pe doosri maujood seat chuno. no seat pe code theek karo.
:::

:::qa
Hold aur payment is version mein kyun nahi?
---
Hold bina timeout ke seat atka sakta hai. Payment ka amount guess hai. Trace seat rule hai: booked ya taken.

Dono ko version two ki list mein naam do. Pehle Neha aur Ravi ki lines match karo.
:::

:::qa
Do threads ki baat kab karte ho?
---
Sequence dikhane ke baad. Pehle booked phir taken. Phir bolo check aur write ek method mein hain, phir bhi abhi ek thread hai.

Alag methods race ka door kholte hain. Lock ka code is chapter mein nahi. Paytm jaisi app lock rakhegi. Lesson memory map hai.
:::

:::qa
Ek field wala seat rule kya hai?
---
Hall mein value ya to free hai ya user ka naam. Do fields flag aur naam alag ho sakti hain. Ek value ek sach hai.

Blank name ko book se pehle reject karna version two ka guard hai. Happy names Neha aur Ravi hain.
:::


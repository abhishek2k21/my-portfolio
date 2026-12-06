---
title: "Class box, association, multiplicity"
slug: uml-basics
section: lld
description: "Class box words mein hai, association lambi link hai, aur multiplicity 1, 0..1, ya 1..* hoti hai. Steps diagram hi picture hai."
tags: [uml, association, multiplicity]
---

## Introduction

UML ek drawing language hai, lekin is chapter mein koi alag image file nahi hai. Steps diagram hi picture hai: nodes boxes hain, aur neeche ki lines un boxes ko padhne ka order hain. Class box ka naam upar hota hai, field beech mein, method neeche. Association ek lasting link hai: ek object doosre object ka reference method khatam hone ke baad bhi rakhta hai. Multiplicity us link ke dono taraf kitne objects baith sakte hain, yeh number hai. 1 ka matlab exactly one. 0..1 ka matlab zero ya one. 1..* ka matlab one ya zyada. Yeh Flipkart ka private diagram nahi hai.

Dry run do programs mein hai. ClassCard teen lines print karta hai: class Cart, field itemCount, method addItem. OrderLink Asha ko ticket 12 aur ticket 13 se jodta hai, output Asha orders 2 ids 12,13. Multiplicity yahan 1 shopper se 1..* tickets hai. Edge yeh hai ki method ka parameter jo store nahi hota, association nahi, dependency hai. Doosra edge: 1..* ka matlab kam se kam ek ticket. Zero tickets pe completed order mat bolo. Arrow ka direction bhi bolo: is lesson mein list shopper ke paas hai, ticket ke paas shopper ki list nahi.

## 1. Class box words mein

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Class box words mein
subtitle: Jaise Flipkart teen lines ka class box dikhaye
nodes: Name | Field | Method
captions: Cart | itemCount | addItem
pill: ok | focus
step: 1. Name | Pehli line class Cart hai. | focus: 0
step: 2. Field | Beech ki line field itemCount hai. | focus: 1
step: 3. Method | Aakhri line method addItem hai. | focus: 2
:::

Class box code ka nasha nahi hai. Woh teen sawal hai: naam kya hai, kaun sa data rehta hai, kaun sa kaam hota hai. Cart, itemCount, addItem in teen sawalon ka chhota jawab hai. Steps diagram is page ki picture hai, isliye aap boxes ko left se right padhte ho. Yeh Flipkart ke catalogue class ka asli diagram nahi hai. Agar aap box mein SQL ya private URL likhoge to woh map nahi, leak hai. Naam kaafi hai.

### 1.1 Teen lines

:::steps
title: Teen lines
subtitle: Jaise Flipkart aur Teen lines
nodes: Name | Field | Method
captions: Cart | itemCount | addItem
pill: ok | focus
step: 1. Name | Pehli line class Cart hai. | focus: 0
step: 2. Field | Beech ki line field itemCount hai. | focus: 1
step: 3. Method | Aakhri line method addItem hai. | focus: 2
:::

ClassCard ka dry run teen print hai. box method naam Cart, field itemCount, aur method addItem leta hai. Output exactly yeh hai: class Cart, phir field itemCount, phir method addItem. Koi GIF nahi banti. Steps diagram un teen lines ko nodes ki tarah dikha sakta hai, aur wahi picture hai. Edge yeh hai ki log getter ko field likh dete hain. itemCount() agar method hai to use method line pe rakho, field line pe nahi. Galat line se reader solega ki count stored hai jab woh calculate ho raha ho.

Box mein visibility ka chhota nishaan optional hai. Minus private ke liye aur plus public ke liye bola jata hai, lekin is lesson ka program shabd field aur method print karta hai taaki beginner symbol na bhule. Dry run ke teeno lines symbol ke bina bhi box hain. Edge yeh hai ki poora method body box mein chipka do. addItem ka loop diagram ko code bana deta hai, aur baat karna band ho jata hai. Interview mein teen lines bolo, phir ruk jao. Agar interviewer body maange tab code kholo.

Yeh program class box ki teen lines print karta hai: naam, field, method.

```java ClassCard.java run
public class ClassCard {
    static void box(String name, String field, String method) {
        System.out.println("class " + name);
        System.out.println("field " + field);
        System.out.println("method " + method);
    }

    public static void main(String[] args) {
        // A class box in words: name, one field, one method.
        box("Cart", "itemCount", "addItem");
    }
}
```

**Expected output**

```output
class Cart
field itemCount
method addItem
```

### 1.2 Kya box mein nahi

:::steps
title: Kya box mein nahi
subtitle: Jaise Flipkart aur Kya box mein nahi
nodes: Keep | Drop | Talk
captions: name | no SQL | then code
pill: ok | focus
step: 1. Keep | Naam, ek field, ek method rakho. | focus: 0
step: 2. Drop | SQL, URL, aur framework annotation hatao. | focus: 1
step: 3. Talk | Pehle box se baat karo, phir code. | focus: 2
:::

Box ka maksad baat hai, compile nahi. Cart, itemCount, addItem se aap yeh keh sakte ho ki item add hone pe count badlega. Dry run ki teeno lines wahi baat hai. Edge framework ka hai. Agar box mein @Entity ya table name likh doge to design database se chipak jayega, aur kal table badalne pe diagram jhoot ho jayega. Flipkart jaisi catalogue app mein tables hoti hain, yahan aap unka naam guess nahi karte. Lesson box mein sirf domain ka naam rakho.

Ek box ek class hai. Do boxes tab banao jab do reasons hon, jaise Cart aur Payment. Dry run abhi ek hi box hai, teen lines. Edge yeh hai ki ek box mein payment aur cart dono ke methods daal do. Phir multiplicity bolne ki jagah nahi rehti, kyunki doosra box hi nahi hai. SOLID ka S yahan diagram pe dikhta hai: ek box, ek reason. Agar aap teen lines se zyada likh rahe ho to shayad doosra box chahiye. Pehle alag karo, phir link ka number likho.

## 2. Association

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Association
subtitle: Jaise Flipkart shopper jo tickets yaad rakhe dikhaye
nodes: Shopper | Link | Tickets
captions: Asha | list | 12 and 13
pill: ok | focus
step: 1. Shopper | Asha ek object hai. | focus: 0
step: 2. Link | List usi object pe rehti hai. | focus: 1
step: 3. Tickets | Ids 12 aur 13 print hote hain. | focus: 2
:::

Association ko pehli baar yahan repeat karta hoon taaki link clear ho: yeh lasting link hai, ek object doosre ka reference rakhta hai jab method return ho chuka ho. Asha ke paas ticket 12 aur 13 list mein rehte hain. Woh parameter nahi jo print karke gayab ho jaye. Yeh Flipkart ke order table ka private foreign key nahi hai. Lesson mein list memory ke andar hai. Agar reference method ke end pe drop ho jaye to woh dependency thi, association nahi.

### 2.1 Asha aur do tickets

:::steps
title: Asha aur do tickets
subtitle: Jaise Flipkart aur Asha aur do tickets
nodes: Shopper | Link | Tickets
captions: Asha | list | 12 and 13
pill: ok | focus
step: 1. Shopper | Asha ek object hai. | focus: 0
step: 2. Link | List usi object pe rehti hai. | focus: 1
step: 3. Tickets | Ids 12 aur 13 print hote hain. | focus: 2
:::

OrderLink ka dry run association hai. Shopper Asha banta hai. ShopTicket 12 aur ShopTicket 13 list mein add hote hain. summary() string banata hai: Asha orders 2 ids 12,13. Method return ke baad bhi list object ke andar hai, isliye yeh association hai. Edge dependency ka hai. Socho ek method printTicket(ShopTicket t) jo t ko print karke field mein na rakhe. Call khatam, link khatam. Use association ki line mat do. Interview mein pucho: kya reference field hai? Haan, to association. Nahi, to dependency.

Direction bolo. Is code mein Shopper ke paas list hai. Ticket ke paas shopper ka field nahi hai. Arrow shopper se tickets ki taraf socho, kyunki owner shopper hai. Dry run ka output ids ko shopper ke naam ke saath print karta hai, ulta nahi. Edge do-tarfa link hai. Agar ticket bhi shopper ko rakhe to dono taraf association hai, aur ek side update bhoolne pe 12 Asha ko dikhe aur Asha ki list mein 12 na ho. Is lesson mein ek hi taraf rakho taaki dry run ek string mein sama jaye.

Yeh program Asha ko ticket 12 aur 13 se jodta hai aur count print karta hai.

```java OrderLink.java run
class ShopTicket {
    final int id;

    ShopTicket(int id) {
        this.id = id;
    }
}

class Shopper {
    final String name;
    private final java.util.List<ShopTicket> tickets = new java.util.ArrayList<>();

    Shopper(String name) {
        this.name = name;
    }

    void add(ShopTicket ticket) {
        tickets.add(ticket);
    }

    String summary() {
        StringBuilder text = new StringBuilder();
        text.append(name).append(" orders ").append(tickets.size()).append(" ids ");
        for (int i = 0; i < tickets.size(); i++) {
            if (i > 0) {
                text.append(",");
            }
            text.append(tickets.get(i).id);
        }
        return text.toString();
    }
}

public class OrderLink {
    public static void main(String[] args) {
        // Association: one shopper links to many tickets. Multiplicity 1 to many.
        Shopper shopper = new Shopper("Asha");
        shopper.add(new ShopTicket(12));
        shopper.add(new ShopTicket(13));
        System.out.println(shopper.summary());
    }
}
```

**Expected output**

```output
Asha orders 2 ids 12,13
```

### 2.2 Dependency alag hai

:::steps
title: Dependency alag hai
subtitle: Jaise Flipkart aur Dependency alag hai
nodes: Param | Use | Drop
captions: argument | one call | no field
pill: ok | focus
step: 1. Param | Ticket method ke argument mein aata hai. | focus: 0
step: 2. Use | Method use karke print karta hai. | focus: 1
step: 3. Drop | Return ke baad reference nahi bachta. | focus: 2
:::

Dependency ka dry run association wale output se alag hai. Method format(ShopTicket t) sirf t.id print kare aur this.tickets mein add na kare. Call format(12) line 12 de sakti hai, lekin Asha orders 2 kabhi nahi banega kyunki list badli hi nahi. Edge yeh hai ki beginner har parameter ko box ke beech ki line bana deta hai. Diagram mein lines ki bheed ho jati hai. Rule: field ho to association. Sirf parameter ho to dependency, aur use chhota dashed soch sakte ho, chahe is page pe steps diagram hi picture hai.

Lifetime se bhi check karo. Association tab tak rehti hai jab tak owner object zinda hai. Asha ke tickets tab tak hain jab tak Asha hai. Dependency ek call ki hai. Dry run Asha orders 2 ids 12,13 tabhi sahi hai jab list field ho. Edge static list hai. Agar tickets static hon to doosra shopper Rohan bhi 12 aur 13 dekh lega. Woh association nahi, shared global hai. Interview mein bolo: link kis object ki field hai, aur woh object marne pe link jaati hai ya nahi.

## 3. Multiplicity

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Multiplicity
subtitle: Jaise Flipkart 1 se 1..* tak ka number dikhaye
nodes: One | Many | Zero
captions: shopper | tickets 2 | not done
pill: ok | focus
step: 1. One | Shopper ki taraf 1 hai. Asha ek hai. | focus: 0
step: 2. Many | Tickets ki taraf 1..* hai. Abhi 2 hain. | focus: 1
step: 3. Zero | Zero tickets completed order nahi. | focus: 2
:::

Multiplicity association ke dono siron ka number hai. 1 exactly one. 0..1 zero ya one, yahan optional parent ya null aata hai. 1..* one ya zyada, zero allowed nahi. Is lesson mein shopper 1 hai aur tickets 1..* hain, kyunki Asha ke 2 tickets hain aur 2, one-or-more mein aata hai. Yeh Flipkart ka order limit nahi hai. Agar aap sirf star likhoge aur zero ko allow kar doge to 1..* aur * ulajh jayenge. Number bolo, symbol akela nahi.

### 3.1 1 aur 1..*

:::steps
title: 1 aur 1..*
subtitle: Jaise Flipkart aur 1 aur 1..*
nodes: One | Many | Zero
captions: shopper | tickets 2 | not done
pill: ok | focus
step: 1. One | Shopper ki taraf 1 hai. Asha ek hai. | focus: 0
step: 2. Many | Tickets ki taraf 1..* hai. Abhi 2 hain. | focus: 1
step: 3. Zero | Zero tickets completed order nahi. | focus: 2
:::

Dry run multiplicity check karta hai. Asha 1 shopper hai. Tickets 2 hain, ids 12 aur 13, jo 1..* ke andar hai. Output Asha orders 2 ids 12,13 us number ko dikhata hai. Edge zero ka hai. Agar list khali ho aur aap phir bhi orders 0 print karke use completed bolo, to 1..* toot gaya. 1..* kam se kam ek maanta hai. Khali cart ho sakta hai agar multiplicity 0..* ho. Shabd badlo to rule badalta hai. Is lesson ka completed order 1..* hai, isliye kam se kam ek ticket chahiye.

0..1 ko null se jodo. Socho ticket ka optional coupon. Coupon na ho to reference null hai, multiplicity 0..1. Dry run mein Asha ke tickets pe coupon nahi dikhaya, kyunki woh is program ka hissa nahi. Edge yeh hai ki 0..1 ko 1 likh doge aur phir null pe crash karoge. Interview mein bolo: 1 means the code may assume the object exists. 0..1 means the code must handle null. 1..* means a loop that should not see an empty list for a completed order. Teen sentences, teen numbers.

### 3.2 Number code mein

:::steps
title: Number code mein
subtitle: Jaise Flipkart aur Number code mein
nodes: Field | Check | Print
captions: list | size | ids
pill: ok | focus
step: 1. Field | List 1..* ka code hai. | focus: 0
step: 2. Check | Size 0 ho to completed mat kaho. | focus: 1
step: 3. Print | 2 ids tabhi print karo jab size 2 ho. | focus: 2
:::

Code multiplicity ko field ke type se dikhata hai. Ek Shopper field 1 ya 0..1 hai. List ya array 1..* ya 0..* hai. Dry run mein List hai aur size 2 hai, isliye output 2 ids dikhata hai. Edge galat type hai. Agar aap tickets ko ek hi ShopTicket field bana doge to doosra id 13 store hi nahi hoga, aur multiplicity 1 ban jayegi bina aapke bole. Diagram ka number aur field ka type ek dusre se match karna chahiye. Match na ho to pehle diagram theek karo, phir code.

Upper bound bhi multiplicity hai, chahe is lesson mein * open hai. Socho max 3 tickets. 2 allowed hai, 4 reject. Dry run 2 hai, isliye pass. Edge 4 ka hai, jo program nahi chalata, lekin aap bol sakte ho: size > 3 ho to add mat karo. Flipkart jaisi app ka real cart limit yahan guess mat karo. Lesson max tab likho jab requirement likhe. Warna * rakho aur zero wale edge ko 1..* se alag rakho. Number jo code enforce na kare, woh diagram pe jhoot hai.

## 4. Diagram padhna

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Diagram padhna
subtitle: Jaise Flipkart steps diagram ko picture ki tarah dikhaye
nodes: Box | Owner | Count
captions: Cart or Asha | who holds | 1..*
pill: ok | focus
step: 1. Box | Pehle class ka naam bolo. | focus: 0
step: 2. Owner | Phir bolo list kis object pe hai. | focus: 1
step: 3. Count | Phir multiplicity ka number bolo. | focus: 2
:::

Is page ki picture steps diagram hai. Aap node ka naam padhte ho, phir caption, phir neeche ki line. Class box, association, aur multiplicity teeno is picture mein aa sakte hain bina image file ke. Flipkart ka koi secret board yahan nahi hai. Padhne ka order fix rakho: pehle box ka naam, phir link ka owner, phir number. Ulta padhoge to ticket shopper lagne lagega. Dry run Asha orders 2 ids 12,13 us order ka check hai.

### 4.1 Left se right

:::steps
title: Left se right
subtitle: Jaise Flipkart aur Left se right
nodes: Box | Owner | Count
captions: Cart or Asha | who holds | 1..*
pill: ok | focus
step: 1. Box | Pehle class ka naam bolo. | focus: 0
step: 2. Owner | Phir bolo list kis object pe hai. | focus: 1
step: 3. Count | Phir multiplicity ka number bolo. | focus: 2
:::

Ek reading ka dry run yeh hai. Box: Shopper aur ShopTicket. Owner: Shopper holds the list. Count: 1 to 1..*, aur abhi size 2, ids 12,13. Teen sentences poora diagram hain. Steps diagram inhi teen nodes ko focus karta hai, isliye wahi picture hai. Edge ulta arrow hai. Agar aap bolo ticket holds shoppers, to code se jhoot ho jayega, kyunki field ticket pe nahi hai. Interview mein diagram khud se pehle sentence bolo. Sentence code se match kare to arrow sahi hai.

Do boxes ke beech sirf ek link rakho jab tak doosri zarurat na ho. Dry run mein sirf shopper-tickets hai. Payment ka link is picture mein nahi, kyunki program use store nahi karta. Edge extra link hai jo code mein field nahi. Log coupon, address, aur audit ko ek saath khinch dete hain. Phir multiplicity har link pe alag honi chahiye aur beginner ek star sab pe laga deta hai. Jo field nahi hai, uski line mat khincho. Picture chhoti rakho, phir ClassCard ki teen lines se box confirm karo.

### 4.2 Interview walk

:::steps
title: Interview walk
subtitle: Jaise Flipkart aur Interview walk
nodes: Say | Match | Stop
captions: three lines | output | no extra
pill: ok | focus
step: 1. Say | Class, association, multiplicity teeno bolo. | focus: 0
step: 2. Match | Output Asha orders 2 ids 12,13 se milao. | focus: 1
step: 3. Stop | SQL aur image file mat jodo. | focus: 2
:::

Interview walk ka dry run script hai. Bolo: class box Cart has field itemCount and method addItem. Bolo: association means Asha keeps tickets 12 and 13 after the method returns. Bolo: multiplicity is 1 shopper to 1..* tickets, and the run shows 2. Phir output line padho. Edge yeh hai ki aap diamond, arrowhead, aur colour pe baat le jao jab output match nahi kar raha. Symbol baad mein. Pehle sentence aur string. Yeh Flipkart ka internal review script nahi hai. Yeh lesson ka order hai.

Agar interviewer pooche diagram software ka naam, to bolo is page pe steps diagram picture hai. Aap wahi nodes padh sakte ho. Dry run ClassCard aur OrderLink ke output se prove hota hai, kisi PNG se nahi. Edge yeh hai ki tool na hone ko design na hone ka bahana bana lo. Paper pe teen lines aur ek number kaafi hain. 1, 0..1, aur 1..* yaad rakho. Association ko field se prove karo. Bas. Uske baad agla chapter objects banana sikhata hai, boxes nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A class box has a name, a field, and a method. | Box mein naam, field, aur method.
line: The steps diagram on this page is the picture. | Steps diagram hi picture hai.
line: An association is a reference that stays after the method returns. | Association method ke baad bhi rehti hai.
line: Asha keeps tickets 12 and 13, so the multiplicity is 1 to 1..*. | Asha ke 2 tickets hain, 1 se 1..*.
line: Zero tickets is not a completed order when the number is 1..*. | 1..* pe zero completed nahi.
line: 0..1 means the code must handle null. | 0..1 ka matlab null sambhalna hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Class box words mein.** ClassCard ka dry run teen print hai. box method naam Cart, field itemCount, aur method addItem leta hai. Output exactly yeh hai: class Cart, phir field itemCount, phir method addItem. Koi GIF nahi banti. Steps diagram un teen lines ko nodes ki tarah dikha sakta hai, aur wahi picture hai. Edge yeh hai ki log getter ko field likh dete hain. itemCount() agar method hai to use method line pe rakho, field line pe nahi. Galat line se reader solega ki count stored hai jab woh calculate ho raha ho.
- **2. Association.** OrderLink ka dry run association hai. Shopper Asha banta hai. ShopTicket 12 aur ShopTicket 13 list mein add hote hain. summary() string banata hai: Asha orders 2 ids 12,13. Method return ke baad bhi list object ke andar hai, isliye yeh association hai. Edge dependency ka hai. Socho ek method printTicket(ShopTicket t) jo t ko print karke field mein na rakhe. Call khatam, link khatam. Use association ki line mat do. Interview mein pucho: kya reference field hai? Haan, to association. Nahi, to dependency.
- **3. Multiplicity.** Dry run multiplicity check karta hai. Asha 1 shopper hai. Tickets 2 hain, ids 12 aur 13, jo 1..* ke andar hai. Output Asha orders 2 ids 12,13 us number ko dikhata hai. Edge zero ka hai. Agar list khali ho aur aap phir bhi orders 0 print karke use completed bolo, to 1..* toot gaya. 1..* kam se kam ek maanta hai. Khali cart ho sakta hai agar multiplicity 0..* ho. Shabd badlo to rule badalta hai. Is lesson ka completed order 1..* hai, isliye kam se kam ek ticket chahiye.
- **4. Diagram padhna.** Ek reading ka dry run yeh hai. Box: Shopper aur ShopTicket. Owner: Shopper holds the list. Count: 1 to 1..*, aur abhi size 2, ids 12,13. Teen sentences poora diagram hain. Steps diagram inhi teen nodes ko focus karta hai, isliye wahi picture hai. Edge ulta arrow hai. Agar aap bolo ticket holds shoppers, to code se jhoot ho jayega, kyunki field ticket pe nahi hai. Interview mein diagram khud se pehle sentence bolo. Sentence code se match kare to arrow sahi hai.

## Practice Questions

1. Class box ki teen lines kya hain?

:::answer
**Jawab:** class Cart, field itemCount, method addItem.

1. Naam upar likho.
2. Field beech mein likho.
3. Method neeche likho.
4. Getter ko field mat banao.

**Edges:** Method body box mein chipkane se diagram code ban jata hai.
:::

2. Association aur dependency mein farq kya hai?

:::answer
**Jawab:** Association field mein rehti hai. Dependency sirf parameter hai aur return pe gir jati hai.

1. Asha ki list ko field maan ke padho.
2. Output 12,13 dekho.
3. Jo argument store na ho use dependency kaho.
4. Static list ko association mat kaho.

**Edges:** Doosra shopper static list se 12 aur 13 dekh lega.
:::

3. 1, 0..1, aur 1..* ka matlab kya hai?

:::answer
**Jawab:** 1 exactly one. 0..1 zero ya one. 1..* one ya zyada.

1. Shopper side 1 likho.
2. Ticket side 1..* likho.
3. Size 2 ko pass kaho.
4. Size 0 ko completed mat kaho.

**Edges:** 0..1 ko 1 likhoge to null pe crash hoga.
:::

4. Arrow kis taraf hai is lesson mein?

:::answer
**Jawab:** Shopper tickets ki list rakhta hai. Ticket shopper ki list nahi rakhta.

1. Field dhundo.
2. Owner ka naam bolo: Asha.
3. Ids 12 aur 13 usi owner se bolo.
4. Ulta sentence mat bolo.

**Edges:** Dono taraf link ho to ek update bhoolne pe 12 gayab ho sakta hai.
:::

5. Steps diagram ko picture kyun keh rahe hain?

:::answer
**Jawab:** Is chapter mein alag image file nahi hai. Nodes hi boxes hain.

1. Node ka naam padho.
2. Caption padho.
3. Line se order pakdo.
4. PNG ka intezaar mat karo.

**Edges:** Tool na hone ko design na hone ka bahana mat banao.
:::

6. List ki jagah single field multiplicity ko kaise badalti hai?

:::answer
**Jawab:** Single field 1 ban jata hai aur id 13 store nahi hota. List 1..* rehti hai.

1. Diagram ka number likho.
2. Field ka type likho.
3. Size 2 wali list se milao.
4. Type alag ho to diagram pehle theek karo.

**Edges:** Max 3 requirement ke bina diagram pe jhoot ho sakta hai.
:::

## Assignment

Paper pe do boxes likho: Shopper aur ShopTicket. Shopper ke neeche ek field tickets likho. Link pe 1 aur 1..* likho. Phir Java mein Asha, ticket 12, aur ticket 13 se wahi string banao jo lesson mein hai: Asha orders 2 ids 12,13. Khali list ko completed mat likhna. Keyboard se mat padho. Public class ka naam file jaisa rakho. Yeh Flipkart ka diagram nahi hai.

## Q&A

:::qa
Class box mein kya likhte ho?
---
Teen lines: naam, field, method. Lesson mein class Cart, field itemCount, method addItem. Steps diagram un lines ki picture hai. Body, SQL, aur table name box mein nahi aate.

Getter ko field mat likho. Ek box mein do reasons mat daalo. Yeh Flipkart ka internal diagram nahi hai.
:::

:::qa
Association kya hai?
---
Association ek lasting link hai. Ek object doosre ka reference method return ke baad bhi rakhta hai. Asha ki list mein ticket 12 aur 13 rehte hain, isliye output Asha orders 2 ids 12,13 association dikhata hai.

Jo cheez sirf parameter hai aur store nahi hoti, woh dependency hai. Static list association nahi, shared global hai.
:::

:::qa
Multiplicity ke teen number kaun se hain?
---
1 exactly one hai. 0..1 zero ya one hai, aur null yahin se aata hai. 1..* one ya zyada hai, zero completed order ke liye allowed nahi. Asha ke 2 tickets 1..* mein fit hain.

Single field 1 bana deta hai aur id 13 gir jata hai. Diagram ka number aur field ka type match karna chahiye.
:::

:::qa
Arrow ki direction kaise decide karte ho?
---
Jis object ke paas field hai, wahi owner hai. Is lesson mein field Shopper pe hai, ticket pe nahi. Isliye list shopper se tickets ki taraf hai.

Ulta sentence code se jhoot hoga. Dono taraf ki link mein ek update bhoolne se 12 ek side pe reh sakta hai aur doosri side pe nahi.
:::

:::qa
Diagram ki picture kahan hai?
---
Is chapter mein alag image nahi hai. Steps diagram picture hai. Aap node, caption, aur line padhte ho. ClassCard ki teen lines box hain. OrderLink ki string association aur multiplicity ka proof hai.

Tool na ho to paper pe wahi teen lines likho. PNG ka wait design ko rokta nahi hai.
:::

:::qa
0..* aur 1..* interview mein kaise alag karoge?
---
0..* khali list ko allow karta hai, jaise ek cart jisme abhi item nahi. 1..* khali list ko completed nahi maanta. Asha ka dry run size 2 hai, isliye dono mein pass hai. Farq zero pe dikhta hai.

Requirement na ho to upper bound mat likho. Jo number code check nahi karta, use diagram pe mat rakho.
:::


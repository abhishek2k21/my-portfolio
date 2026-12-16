---
title: "Class box aur multiplicity"
slug: uml-basics
section: lld
description: "Cart box class, field, aur method ka naam likhta hai. Asha ke link mein do ticket ids hain, 12 aur 13."
tags: ["uml", "association", "multiplicity"]
code: java
template: concept
---

## Why it matters

Class diagram woh lines hain jinhe aap board pe point kar sako. Box ke upar class ka naam hota hai, beech mein field, neeche method, aur do boxes ke beech ki line decoration nahi hoti. Woh line kehti hai ek object doosre ko jaanta hai, aur kinare ka number kehta hai kitne. Interviewer multiplicity isliye poochta hai kyunki galat number doosra `add` jhoot bana deta hai. Asli job mein design review pe log box ke naam se aage field aur link ka number pakadte hain.

## Definition

Class box teen lines hain: class ka naam, uska field, aur uska method. English mein is drawing ko class diagram kehte hain. Association woh field hai jo doosre object ki taraf point karti hai. Kinare ka number, multiplicity, batata hai kitne objects us link mein aa sakte hain.

Chhota example: box `Cart`, field `itemCount`, method `addItem` print karta hai. Doosra program Asha ko tickets `12` aur `13` se jodta hai. Print `Asha orders 2 ids 12,13` hai.

## How it works

### Box upar se neeche padho

`ClassCard` ek method `box` hai jo teen lines print karta hai. Pehli line `class` aur naam hai. Doosri `field` aur field ka naam hai. Teesri `method` aur method ka naam hai. Sample `Cart`, `itemCount`, `addItem` hai. Yahi ek class box ka text form hai. Upar noun hai, jo class hai. Beech woh data hai jo object yaad rakhta hai. Neeche woh verb hai jo data badal sakta hai.

Sirf naam wala box design nahi hai. `Cart` bolne se yeh nahi pata ki object kya store karta hai aur kaun sa call use badalta hai. `itemCount` batata hai ki count ek number hai. `addItem` batata hai ki count badhane ka method kaun sa hai. Agar method missing ho, aap yeh nahi keh sakte ki count kaun badalta hai. Agar field missing ho, method ke paas likhne ko kuch nahi. Interview mein box ko isi order mein padho: naam, field, method. Teen mein se ek gayab ho to box abhi adhoora hai.

### Association number nahi, doosra object hai

`OrderLink` mein `Shopper` ke paas `name` hai aur `List<ShopTicket>` hai. `ShopTicket` ke paas `id` hai. List association hai. Woh `int count` nahi hai. `add` list mein ticket daalta hai. `summary` naam, size, aur har id ko jodta hai. Asha pe do `add` hote hain, id `12` aur id `13`. Size `2` hai. Ids `12,13` hain, beech mein comma, pehle id se pehle comma nahi. Print `Asha orders 2 ids 12,13` hai.

Agar aap sirf `int orderCount` rakhte, print ids nahi nikaal sakta. Count `2` ho sakta hai jab asal tickets `12` aur `99` hon, ya count `1` ho jab list mein do hon. Do fields ek fact ko do jagah rakhte hain, aur woh alag ho sakte hain. Isliye link khud objects ki list hai. Size list se aata hai. Id ticket se aata hai. Koi alag counter assign nahi hota.

`StringBuilder` yahan sirf line jodne ke liye hai. Woh diagram ka hissa nahi. Loop `i > 0` pe comma lagata hai, isliye pehli id se pehle comma nahi aata. Order list ke insertion order pe hai, kyunki `ArrayList` wahi order rakhti hai jis order mein `add` hua.

### Kinare ka number code se match karo

Customer wale kinare `1` ka matlab hai yeh list ek shopper ki hai. Program mein `name` ek string hai, list usi object pe hai. Doosra kinara orders ka hai. List khaali shuru hoti hai, phir `add` use badhata hai. Khaali list `0` hai. Do adds ke baad `2` hai. Jo number zero ko bhi maane aur kai ko bhi, use `0..*` ya `*` likhte hain. `1..*` ka matlab kam se kam ek hai. Yeh program khaali list ko reject nahi karta, isliye neeche ki hadd `0` hai. Sample ke baad size `2` hai, jo `0..*` ke andar aata hai.

`1` orders ke kinare pe jhoot hoga. Doosra `add` exactly-one tod deta hai. `1..*` do ko allow karta hai, lekin zero ko allow nahi karta. Sample do ids dikhata hai, iska matlab diagram ko "exactly 2" nahi likhna. Do is run ka result hai, rule ki hadd nahi. Hadd woh hai jo `add` kar sakta hai: zero se shuru, phir jitne add hon.

Agar rule yeh ho ki shopper tab tak valid nahi jab tak kam se kam ek ticket na ho, tab diagram `1..*` kehta hai aur code ko khaali list pe refusal chahiye. Yeh file woh refusal nahi karti. Diagram ko code se sakht mat banao, aur code ko diagram se dhila mat chhodo. Jo number aap likho, usi ko `add` follow kare.

| | Number field | Association |
| --- | --- | --- |
| Kya hai | Count ek `int` mein pada hai | List doosre objects ko pakadti hai |
| Syntax | `int itemCount` | `List<ShopTicket> tickets` |
| Kab use karo | Sirf itna pata ho ki kitne hain | Har id print karni ho |
| Speed ya memory | Ek integer | Har ticket ek object |
| Common pitfall | Count aur asli tickets alag ho jaayein | Kinare pe `1` likhna jab list badhti ho |

Ids chahiye hon to association chuno, kyunki `int` id `12` aur `13` nahi rakh sakta. Number field tab chuno jab sawal sirf count ka ho aur id ki zaroorat na ho.

## Example

Cart ka box teen lines mein kya bolega? Naam, field, aur method output se pehle guess karo.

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

Pehli line class ka naam `Cart` hai. Doosri line field `itemCount` hai. Teesri line method `addItem` hai. Teen lines mil kar ek box hain. Sirf `class Cart` hota to aap na data jaante, na verb.

Asha do tickets add karti hai, `12` aur `13`. Size aur ids ki line kya hogi? Output se pehle guess karo.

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

`name` `Asha` hai. Do `add` ke baad `size` `2` hai. Loop pehle `12` likhta hai, phir comma, phir `13`. Pehle id se pehle comma nahi hai, kyunki `i > 0` pehli baar false hai. Yeh list association hai. Ek `int` yahi ids nahi deta.

Khud try karo. Asha ke paas sirf ek `add` ho, id `12`. `summary` kya return karega?

:::answer
`Asha orders 1 ids 12`. Size `1` hai. Loop ek baar chalta hai, `i` `0` hai, isliye comma nahi lagta. `1..*` is print ko allow karta hai. Exactly `2` wala diagram is run ko galat keh dega, kyunki code ek ticket ko bhi maan leta hai.
:::

## Common mistakes

- Sirf class ka naam likh kar use poora box keh dena.
- Ticket ki jagah `int` count rakhna, phir ids print na kar paana.
- Orders ke kinare `1` likhna jab doosra `add` list badha deta hai.
- `1..*` ko "sample jitne, matlab do" padhna. `1..*` ek ko bhi allow karta hai, zero ko nahi.
- Khaali list ko `1..*` kehna, jab yeh code zero tickets pe koi refusal nahi karta.

## Summary

- **Class box.** Upar naam, beech field, neeche method. Sample `Cart`, `itemCount`, `addItem` hai.
- **Association.** `Shopper` tickets ki list rakhta hai. Count alag `int` nahi hai.
- **Do ids.** Asha `12` aur `13` add karti hai. Print `Asha orders 2 ids 12,13` hai.
- **Kinara.** Customer side `1` hai. Order side `0..*` hai, kyunki list khaali shuru hoti hai.
- **Sample do nahi rule.** Do is run ka size hai. Diagram "exactly 2" nahi kehta.

Agla chapter Factory aur builder hai, jahan naam se object banta hai aur optional part alag call se set hota hai.

## Practice

1. Diagram orders ke kinare `1` kehta hai, aur code doosri baar `shopper.add` karta hai. Kaun jhoot hai?

:::answer
Diagram jhoot hai agar code do tickets rakhta hai. `1` ka matlab exactly ek object hai. Doosra `add` size `2` kar deta hai, jo `Asha orders 2 ids 12,13` print karta hai. Kinare ko `0..*` hona chahiye, kyunki list zero se shuru ho kar badhti hai. Code ko ek add pe rokna tab sahi hota jab rule sach mein exactly ek ho.
:::

2. `itemCount` field `2` hai aur list mein id `12` aur `13` ke alawa koi link nahi. Ids print kyun nahi ho sakti?

:::answer
`int` sirf number rakhta hai. Uske paas ticket object nahi hota, isliye `12` aur `13` kahin se nahi aate. Association list un objects ko pakadti hai, aur `summary` `tickets.get(i).id` se id nikalta hai. Count list ke `size` se aana chahiye, alag field se nahi, warna dono alag ho sakte hain.
:::

## Interview Q&A

:::qa
Class box mein teen lines kyun hain?
---
Upar class ka naam hota hai, jaise `Cart`. Beech woh field hota hai jo object yaad rakhta hai, jaise `itemCount`. Neeche woh method hota hai jo field badal sakta hai, jaise `addItem`. Sirf naam se yeh nahi pata ki data kya hai aur kaun sa call use badalta hai. Teen lines ke bina box ek label hai, design nahi.
:::

:::qa
Association aur integer count mein kya farak hai?
---
Association doosre object ki list hai. `Shopper` `ShopTicket` rakhta hai, aur har ticket ka `id` hai. Integer sirf ek number hai. Woh `12` aur `13` alag-alag nahi rakh sakta. `summary` size aur ids dono list se nikalta hai. Alag count field list se disagree kar sakti hai, isliye yeh program counter assign nahi karta.
:::

:::qa
1..* aur 0..* mein farak kya hai, aur is program pe kaun sa lagta hai?
---
`1..*` kam se kam ek maanta hai aur usse zyada bhi. `0..*` zero ko bhi maanta hai. `Shopper` ki list khaali ban ti hai, aur pehla `add` se pehle size `0` hai. Code us state ko reject nahi karta. Isliye order wala kinara `0..*` hai. Sample ke baad size `2` hai, jo us range mein aata hai. `1` galat hota, kyunki doosra add exactly-one tod deta hai.
:::

:::qa
Asha ki line comma kahan lagati hai?
---
`summary` naam, phir ` orders `, phir size, phir ` ids ` jodta hai. Loop har id likhta hai. Comma tab lagta hai jab index `0` se bada ho. Isliye pehli id `12` se pehle comma nahi hai, aur `12` aur `13` ke beech ek comma hai. Print `Asha orders 2 ids 12,13` hai. `ArrayList` wohi order rakhti hai jis order mein `add` hua.
:::

---
title: "Class box, association, multiplicity"
slug: uml-basics
section: lld
description: "The class box is in words, an association is a lasting link, and multiplicity is 1, 0..1, or 1..*. The steps diagram is the picture."
tags: [uml, association, multiplicity]
---

## Introduction

UML is a drawing language, and this chapter has no separate image file. The steps diagram is the picture: the nodes are the boxes, and the lines under them are the order for reading those boxes. A class box has the name on top, fields in the middle, and methods at the bottom. An association is a lasting link: one object keeps a reference to another object after the method that created the link has returned. Multiplicity is how many objects can sit on each end of that link. 1 means exactly one. 0..1 means zero or one. 1..* means one or more. This is not a private diagram from Flipkart.

The dry run is in two programs. ClassCard prints three lines: class Cart, field itemCount, method addItem. OrderLink joins Asha to ticket 12 and ticket 13, and the output is Asha orders 2 ids 12,13. The multiplicity here is 1 shopper to 1..* tickets. The edge is that a method parameter which is not stored is a dependency, not an association. A second edge: 1..* means at least one ticket. Do not call zero tickets a completed order. Also say the arrow direction: in this lesson the list lives on the shopper, and the ticket does not keep a list of shoppers.

## 1. The class box in words

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The class box in words
subtitle: Like Flipkart showing a class box in three lines
nodes: Name | Field | Method
captions: Cart | itemCount | addItem
pill: ok | focus
step: 1. Name | The first line is class Cart. | focus: 0
step: 2. Field | The middle line is field itemCount. | focus: 1
step: 3. Method | The last line is method addItem. | focus: 2
:::

A class box is not a copy of the code. It answers three questions: what is the name, what data stays, and what work exists. Cart, itemCount, and addItem are the short answers. The steps diagram is the picture on this page, so you read the boxes from left to right. This is not a real diagram of a catalogue class at Flipkart. If you write SQL or a private URL inside the box, that is a leak, not a map. The name is enough.

### 1.1 Three lines

:::steps
title: Three lines
subtitle: Like Flipkart and Three lines
nodes: Name | Field | Method
captions: Cart | itemCount | addItem
pill: ok | focus
step: 1. Name | The first line is class Cart. | focus: 0
step: 2. Field | The middle line is field itemCount. | focus: 1
step: 3. Method | The last line is method addItem. | focus: 2
:::

The ClassCard dry run is three prints. The box method takes the name Cart, the field itemCount, and the method addItem. The output is exactly class Cart, then field itemCount, then method addItem. No GIF is created. The steps diagram can show those three lines as nodes, and that is the picture. The edge is people writing a getter as a field. If itemCount() is a method, put it on the method line, not the field line. The wrong line makes a reader think the count is stored when it is calculated.

A small visibility mark on the box is optional. People say minus for private and plus for public, and this lesson's program prints the words field and method so a beginner does not have to memorise the symbol. The three dry-run lines are still a box without symbols. The edge is pasting a whole method body into the box. The loop inside addItem turns the diagram into code, and the conversation stops. In an interview, say the three lines, then stop. Open the code when the interviewer asks for the body.

This program prints the three lines of a class box: name, field, and method.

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

### 1.2 What stays out of the box

:::steps
title: What stays out of the box
subtitle: Like Flipkart and What stays out of the box
nodes: Keep | Drop | Talk
captions: name | no SQL | then code
pill: ok | focus
step: 1. Keep | Keep the name, one field, and one method. | focus: 0
step: 2. Drop | Drop SQL, URLs, and framework annotations. | focus: 1
step: 3. Talk | Talk from the box first, then the code. | focus: 2
:::

The point of the box is the conversation, not the compile. From Cart, itemCount, and addItem you can say that the count changes when an item is added. The three dry-run lines are that conversation. The edge is the framework. If you write @Entity or a table name in the box, the design sticks to the database, and tomorrow a renamed table makes the diagram a lie. A catalogue app like Flipkart has tables, and you do not guess their names here. Keep only the domain name in the lesson box.

One box is one class. Make two boxes when there are two reasons, such as Cart and Payment. The dry run so far is one box and three lines. The edge is stuffing payment methods and cart methods into that one box. Then there is no place to say multiplicity, because the second box does not exist. The S from SOLID shows up on the diagram here: one box, one reason. If you are writing more than the three lines, you may need a second box. Separate first, then write the number on the link.

## 2. Association

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Association
subtitle: Like Flipkart showing a shopper that keeps tickets
nodes: Shopper | Link | Tickets
captions: Asha | list | 12 and 13
pill: ok | focus
step: 1. Shopper | Asha is one object. | focus: 0
step: 2. Link | The list stays on that object. | focus: 1
step: 3. Tickets | Ids 12 and 13 print. | focus: 2
:::

Association, stated again so the link stays clear, is a lasting link: one object keeps a reference to another after the method has returned. Asha keeps ticket 12 and ticket 13 in a list. That is not a parameter which is printed and then dropped. This is not a private foreign key from an order table at Flipkart. In the lesson the list lives in memory. If the reference is dropped at the end of the method, that was a dependency, not an association.

### 2.1 Asha and two tickets

:::steps
title: Asha and two tickets
subtitle: Like Flipkart and Asha and two tickets
nodes: Shopper | Link | Tickets
captions: Asha | list | 12 and 13
pill: ok | focus
step: 1. Shopper | Asha is one object. | focus: 0
step: 2. Link | The list stays on that object. | focus: 1
step: 3. Tickets | Ids 12 and 13 print. | focus: 2
:::

The OrderLink dry run is an association. A Shopper named Asha is created. ShopTicket 12 and ShopTicket 13 are added to the list. summary() builds the string Asha orders 2 ids 12,13. After the method returns, the list is still inside the object, so this is an association. The edge is a dependency. Picture a method printTicket(ShopTicket t) that prints t and does not store it in a field. The call ends and the link ends. Do not give that a association line. In an interview, ask: is the reference a field? If yes, association. If no, dependency.

Say the direction. In this code the Shopper has the list. The ticket does not have a shopper field. Think of the arrow from the shopper toward the tickets, because the shopper is the owner. The dry-run output prints the ids with the shopper's name, not the other way around. The edge is a two-way link. If the ticket also keeps the shopper, the association exists on both sides, and a forgotten update shows 12 on Asha while Asha's list has no 12. This lesson keeps one direction so the dry run fits in one string.

This program links Asha to tickets 12 and 13 and prints the count.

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

### 2.2 A dependency is different

:::steps
title: A dependency is different
subtitle: Like Flipkart and A dependency is different
nodes: Param | Use | Drop
captions: argument | one call | no field
pill: ok | focus
step: 1. Param | The ticket arrives as a method argument. | focus: 0
step: 2. Use | The method uses it and prints. | focus: 1
step: 3. Drop | After return the reference is gone. | focus: 2
:::

A dependency dry run is different from the association output. A method format(ShopTicket t) that only prints t.id and does not add to this.tickets can return a line 12, and it will never build Asha orders 2, because the list never changed. The edge is a beginner turning every parameter into a line between boxes. The diagram becomes a crowd of lines. The rule: a field is an association. A parameter alone is a dependency, and you can think of it as a small dashed mark, while on this page the steps diagram is still the picture.

Check with lifetime too. An association lasts as long as the owner object lives. Asha's tickets exist while Asha exists. A dependency lasts one call. The dry run Asha orders 2 ids 12,13 is honest only when the list is a field. The edge is a static list. If tickets were static, a second shopper Rohan would also see 12 and 13. That is not an association. It is a shared global. In an interview, say which object's field holds the link, and whether the link dies with that object.

## 3. Multiplicity

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Multiplicity
subtitle: Like Flipkart showing the number from 1 to 1..*
nodes: One | Many | Zero
captions: shopper | tickets 2 | not done
pill: ok | focus
step: 1. One | The shopper side is 1. Asha is one. | focus: 0
step: 2. Many | The ticket side is 1..*. There are 2 now. | focus: 1
step: 3. Zero | Zero tickets is not a completed order. | focus: 2
:::

Multiplicity is the number on each end of an association. 1 is exactly one. 0..1 is zero or one, which is where an optional parent or a null shows up. 1..* is one or more, and zero is not allowed. In this lesson the shopper is 1 and the tickets are 1..*, because Asha has 2 tickets and 2 fits one-or-more. This is not an order limit from Flipkart. If you write only a star and also allow zero, 1..* and * get mixed up. Say the number, not the symbol alone.

### 3.1 1 and 1..*

:::steps
title: 1 and 1..*
subtitle: Like Flipkart and 1 and 1..*
nodes: One | Many | Zero
captions: shopper | tickets 2 | not done
pill: ok | focus
step: 1. One | The shopper side is 1. Asha is one. | focus: 0
step: 2. Many | The ticket side is 1..*. There are 2 now. | focus: 1
step: 3. Zero | Zero tickets is not a completed order. | focus: 2
:::

The dry run checks multiplicity. Asha is 1 shopper. There are 2 tickets, ids 12 and 13, which sits inside 1..*. The output Asha orders 2 ids 12,13 shows that number. The edge is zero. If the list is empty and you still print orders 0 and call it completed, 1..* broke. 1..* means at least one. An empty cart can exist when the multiplicity is 0..*. Change the words and the rule changes. A completed order in this lesson is 1..*, so at least one ticket is required.

Tie 0..1 to null. Picture an optional coupon on a ticket. When there is no coupon the reference is null, and the multiplicity is 0..1. The dry run does not show a coupon on Asha's tickets, because that is not part of this program. The edge is writing 1 where you meant 0..1 and then crashing on null. In an interview, say: 1 means the code may assume the object exists. 0..1 means the code must handle null. 1..* means a loop that should not see an empty list for a completed order. Three sentences, three numbers.

### 3.2 The number in code

:::steps
title: The number in code
subtitle: Like Flipkart and The number in code
nodes: Field | Check | Print
captions: list | size | ids
pill: ok | focus
step: 1. Field | A list is the code for 1..*. | focus: 0
step: 2. Check | If size is 0, do not say completed. | focus: 1
step: 3. Print | Print 2 ids only when the size is 2. | focus: 2
:::

Code shows multiplicity through the field type. One Shopper field is 1 or 0..1. A list or an array is 1..* or 0..*. In the dry run the field is a List and the size is 2, so the output shows 2 ids. The edge is the wrong type. If you make tickets a single ShopTicket field, the second id 13 is never stored, and the multiplicity becomes 1 without you saying so. The number on the diagram and the type of the field should match. If they do not, fix the diagram first, then the code.

An upper bound is multiplicity too, even though * is open in this lesson. Picture a max of 3 tickets. 2 is allowed and 4 is rejected. The dry run is 2, so it passes. The edge is 4, which the program does not run, and you can still say: if size > 3, do not add. Do not guess a real cart limit from an app like Flipkart. Write a lesson max only when the requirement writes it. Otherwise keep * and keep the zero edge apart from 1..*. A number the code does not enforce is a lie on the diagram.

## 4. Reading the diagram

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Reading the diagram
subtitle: Like Flipkart showing the steps diagram used as the picture
nodes: Box | Owner | Count
captions: Cart or Asha | who holds | 1..*
pill: ok | focus
step: 1. Box | Say the class name first. | focus: 0
step: 2. Owner | Then say which object holds the list. | focus: 1
step: 3. Count | Then say the multiplicity number. | focus: 2
:::

The picture on this page is the steps diagram. You read the node name, then the caption, then the line underneath. A class box, an association, and a multiplicity can all appear in that picture without an image file. There is no secret board from Flipkart here. Keep the reading order fixed: the box name first, then the owner of the link, then the number. Read it backwards and the ticket starts to look like the shopper. The dry run Asha orders 2 ids 12,13 is the check for that order.

### 4.1 Left to right

:::steps
title: Left to right
subtitle: Like Flipkart and Left to right
nodes: Box | Owner | Count
captions: Cart or Asha | who holds | 1..*
pill: ok | focus
step: 1. Box | Say the class name first. | focus: 0
step: 2. Owner | Then say which object holds the list. | focus: 1
step: 3. Count | Then say the multiplicity number. | focus: 2
:::

One reading dry run is this. Box: Shopper and ShopTicket. Owner: the Shopper holds the list. Count: 1 to 1..*, and the size now is 2, ids 12,13. Three sentences are the whole diagram. The steps diagram focuses those three nodes, so it is the picture. The edge is a reversed arrow. If you say the ticket holds shoppers, you are lying about the code, because the field is not on the ticket. In an interview, say the sentence before you draw. If the sentence matches the code, the arrow is right.

Keep a single link between two boxes until a second one is required. The dry run has only shopper-to-tickets. A payment link is not in this picture, because the program does not store it. The edge is an extra link with no field in the code. People draw coupon, address, and audit at once. Then every link needs its own multiplicity, and a beginner stamps one star on all of them. Do not draw a line for a field that does not exist. Keep the picture small, then confirm the box with the three lines from ClassCard.

### 4.2 An interview walk

:::steps
title: An interview walk
subtitle: Like Flipkart and An interview walk
nodes: Say | Match | Stop
captions: three lines | output | no extra
pill: ok | focus
step: 1. Say | Say class, association, and multiplicity. | focus: 0
step: 2. Match | Match it with Asha orders 2 ids 12,13. | focus: 1
step: 3. Stop | Do not add SQL or an image file. | focus: 2
:::

The interview walk is a script for the dry run. Say: the class box Cart has field itemCount and method addItem. Say: association means Asha keeps tickets 12 and 13 after the method returns. Say: multiplicity is 1 shopper to 1..* tickets, and the run shows 2. Then read the output line. The edge is drifting into diamonds, arrowheads, and colour while the output does not match. Symbols come later. The sentence and the string come first. This is not an internal review script from Flipkart. It is the lesson order.

If an interviewer asks for the name of a diagram tool, say that on this page the steps diagram is the picture. You can read those nodes. The dry run is proved by the output of ClassCard and OrderLink, not by a PNG. The edge is using a missing tool as an excuse for a missing design. Three lines and one number on paper are enough. Keep 1, 0..1, and 1..* ready. Prove the association from the field. Then stop. The next chapter teaches how objects are built, not how boxes are drawn.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A class box has a name, a field, and a method. | Three lines, then stop.
line: The steps diagram on this page is the picture. | No separate image file.
line: An association is a reference that stays after the method returns. | A field, not a parameter.
line: Asha keeps tickets 12 and 13, so the multiplicity is 1 to 1..*. | One shopper, one or more tickets.
line: Zero tickets is not a completed order when the number is 1..*. | At least one.
line: 0..1 means the code must handle null. | Optional one, so check null.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The class box in words.** The ClassCard dry run is three prints. The box method takes the name Cart, the field itemCount, and the method addItem. The output is exactly class Cart, then field itemCount, then method addItem. No GIF is created. The steps diagram can show those three lines as nodes, and that is the picture. The edge is people writing a getter as a field. If itemCount() is a method, put it on the method line, not the field line. The wrong line makes a reader think the count is stored when it is calculated.
- **2. Association.** The OrderLink dry run is an association. A Shopper named Asha is created. ShopTicket 12 and ShopTicket 13 are added to the list. summary() builds the string Asha orders 2 ids 12,13. After the method returns, the list is still inside the object, so this is an association. The edge is a dependency. Picture a method printTicket(ShopTicket t) that prints t and does not store it in a field. The call ends and the link ends. Do not give that a association line. In an interview, ask: is the reference a field? If yes, association. If no, dependency.
- **3. Multiplicity.** The dry run checks multiplicity. Asha is 1 shopper. There are 2 tickets, ids 12 and 13, which sits inside 1..*. The output Asha orders 2 ids 12,13 shows that number. The edge is zero. If the list is empty and you still print orders 0 and call it completed, 1..* broke. 1..* means at least one. An empty cart can exist when the multiplicity is 0..*. Change the words and the rule changes. A completed order in this lesson is 1..*, so at least one ticket is required.
- **4. Reading the diagram.** One reading dry run is this. Box: Shopper and ShopTicket. Owner: the Shopper holds the list. Count: 1 to 1..*, and the size now is 2, ids 12,13. Three sentences are the whole diagram. The steps diagram focuses those three nodes, so it is the picture. The edge is a reversed arrow. If you say the ticket holds shoppers, you are lying about the code, because the field is not on the ticket. In an interview, say the sentence before you draw. If the sentence matches the code, the arrow is right.

## Practice Questions

1. What are the three lines of the class box?

:::answer
**Answer:** class Cart, field itemCount, method addItem.

1. Write the name on top.
2. Write the field in the middle.
3. Write the method at the bottom.
4. Do not turn a getter into a field.

**Edges:** Pasting a method body into the box turns the diagram into code.
:::

2. What is the difference between an association and a dependency?

:::answer
**Answer:** An association stays in a field. A dependency is only a parameter and dies on return.

1. Read Asha's list as a field.
2. Look at the output 12,13.
3. Call an unstored argument a dependency.
4. Do not call a static list an association.

**Edges:** A second shopper would see 12 and 13 through a static list.
:::

3. What do 1, 0..1, and 1..* mean?

:::answer
**Answer:** 1 is exactly one. 0..1 is zero or one. 1..* is one or more.

1. Write 1 on the shopper side.
2. Write 1..* on the ticket side.
3. Call size 2 a pass.
4. Do not call size 0 completed.

**Edges:** Writing 1 where you meant 0..1 crashes on null.
:::

4. Which way does the arrow go in this lesson?

:::answer
**Answer:** The shopper holds the list of tickets. The ticket does not hold a list of shoppers.

1. Find the field.
2. Say the owner: Asha.
3. Say ids 12 and 13 from that owner.
4. Do not say the reversed sentence.

**Edges:** With a link on both sides, a forgotten update can lose 12.
:::

5. Why is the steps diagram called the picture?

:::answer
**Answer:** This chapter has no separate image file. The nodes are the boxes.

1. Read the node name.
2. Read the caption.
3. Take the order from the line.
4. Do not wait for a PNG.

**Edges:** Do not use a missing tool as an excuse for a missing design.
:::

6. How does a single field change multiplicity compared with a list?

:::answer
**Answer:** A single field becomes 1 and id 13 is not stored. A list stays 1..*.

1. Write the number from the diagram.
2. Write the field type.
3. Match it with the list of size 2.
4. If the type differs, fix the diagram first.

**Edges:** A max of 3 without a requirement can be a lie on the diagram.
:::

## Assignment

On paper, write two boxes: Shopper and ShopTicket. Under Shopper write a field named tickets. On the link write 1 and 1..*. Then in Java, build the same string as the lesson from Asha, ticket 12, and ticket 13: Asha orders 2 ids 12,13. Do not call an empty list completed. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a diagram from Flipkart.

## Q&A

:::qa
What do you write in a class box?
---
Three lines: name, field, method. In the lesson they are class Cart, field itemCount, and method addItem. The steps diagram is the picture of those lines. The body, SQL, and a table name do not go in the box.

Do not write a getter as a field. Do not put two reasons in one box. This is not an internal diagram from Flipkart.
:::

:::qa
What is an association?
---
An association is a lasting link. One object keeps a reference to another after the method returns. Asha's list keeps ticket 12 and ticket 13, so the output Asha orders 2 ids 12,13 shows the association.

Something that is only a parameter and is not stored is a dependency. A static list is not an association. It is a shared global.
:::

:::qa
Which three multiplicity numbers should you know?
---
1 is exactly one. 0..1 is zero or one, and that is where null comes from. 1..* is one or more, and zero is not allowed for a completed order. Asha's 2 tickets fit 1..*.

A single field becomes 1 and id 13 is dropped. The number on the diagram and the field type should match.
:::

:::qa
How do you decide the arrow direction?
---
The object that has the field is the owner. In this lesson the field is on the Shopper, not on the ticket. So the list points from the shopper toward the tickets.

The reversed sentence would lie about the code. On a two-way link, one forgotten update can leave 12 on one side and not on the other.
:::

:::qa
Where is the picture of the diagram?
---
This chapter has no separate image. The steps diagram is the picture. You read the node, the caption, and the line. The three lines from ClassCard are the box. The string from OrderLink is the proof of the association and the multiplicity.

If there is no tool, write those three lines on paper. Waiting for a PNG does not block the design.
:::

:::qa
How would you separate 0..* and 1..* in an interview?
---
0..* allows an empty list, such as a cart with no item yet. 1..* does not treat an empty list as completed. Asha's dry run has size 2, so it passes both. The difference shows up at zero.

Do not write an upper bound without a requirement. Do not put a number on the diagram if the code never checks it.
:::


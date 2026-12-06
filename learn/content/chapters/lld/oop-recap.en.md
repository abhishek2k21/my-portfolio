---
title: "Class, object, and three ideas"
slug: oop-recap
section: lld
description: "A class is the plan, an object is one real thing, and a private field, inheritance, and polymorphism are walked with small lesson numbers."
tags: [oop, encapsulation, polymorphism]
---

## Introduction

Object oriented design means keeping data and the work on that data together in one class. A class is the plan. An object is one real thing made from that plan. In this chapter a wallet starts at 100, a spend of 40 leaves 60, and a second spend of 80 is blocked. Two rides, a bike and a cab, quote a 4 kilometre trip as 30 and 88. Amazon is only the classroom picture of a large catalogue. These figures are lesson numbers. You should be able to point at a class, an object, a private field, inheritance, and polymorphism as separate ideas. There is no drawing to memorise. There is a trace to recompute.

Keep this order. First separate the class from the object with two carts, cart-12 holding 2 items and cart-13 holding 5. Then look at the private balance rule, because outside code is not allowed to assign the field. Then inheritance: a child can take a parent method, and a mismatched name does not override. At the end, polymorphism: one reference, two real classes. Every stop has an edge. A static field glues two carts onto one count. A public field can let the balance go negative. A mismatched method signature leaves the parent start method in place. An answer that names only the happy path is unfinished.

## 1. Class and object

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Class and object
subtitle: Like Amazon showing two carts with separate item counts
nodes: Class | Object | Field
captions: plan | cart-12 | count 2
pill: ok | focus
step: 1. Class | Class Cart is only the plan. No cart exists yet. | focus: 0
step: 2. Object | cart-12 is one object. It holds 2 items. | focus: 1
step: 3. Field | itemCount is that object's field, not a shared class copy. | focus: 2
:::

A class is something you read. An object is something you run. In this lesson the class is named Cart and the field is itemCount. When cart-12 is created it holds 2 items. When cart-13 is created it holds 5 items. Two uses of new make two objects even though the class is one. This is not a live size of an Amazon catalogue. The useful sentence ties the number 2 to cart-12. If you treat the class itself as the object, you are left with one count and the second cart disappears from the story.

### 1.1 A blueprint and two carts

:::steps
title: A blueprint and two carts
subtitle: Like Amazon and A blueprint and two carts
nodes: Class | Object | Field
captions: plan | cart-12 | count 2
pill: ok | focus
step: 1. Class | Class Cart is only the plan. No cart exists yet. | focus: 0
step: 2. Object | cart-12 is one object. It holds 2 items. | focus: 1
step: 3. Field | itemCount is that object's field, not a shared class copy. | focus: 2
:::

The dry run is direct. Write class Cart, keep a field named itemCount, then call new twice. The first cart is cart-12 and itemCount is 2. The second cart is cart-13 and itemCount is 5. Reading cart-12 returns 2. Reading cart-13 returns 5. That happens because each object keeps its own field. The edge is a static itemCount, which would show the same number on both carts. In that case cart-13 would also show 2, and a separate order would no longer have its own count.

In an interview, say the object result first and the mistake second. The happy line is that cart-12 is 2 and cart-13 is 5. The edge line is that a static field would make both carts share one count. The class itself is not a cart sitting in memory. The class only says that a field named itemCount must exist and a method named addItem must exist. Until new runs, no customer can fill that cart. Say those two numbers before any diagram, because a blueprint without numbers turns into a slogan.

### 1.2 Separate state

:::steps
title: Separate state
subtitle: Like Amazon and Separate state
nodes: First | Second | Share
captions: cart-12 | cart-13 | not static
pill: ok | focus
step: 1. First | Call addItem once on cart-12. The count moves from 2 to 3. | focus: 0
step: 2. Second | Do not touch cart-13. It stays at 5. | focus: 1
step: 3. Share | If the count is static, cart-13 changes too. | focus: 2
:::

Now add behaviour. addItem runs once on cart-12, so itemCount moves from 2 to 3. No call touches cart-13, so it stays at 5. This dry run shows state and behaviour together. The method reads the field of the object it was called on. The edge arrives when a developer marks the field static so that every cart's count appears in one place. Static can move cart-13 to 3 or 6 as well, which is wrong, because that order received no new item.

Do not treat a local variable as state. Inside addItem a temporary number can exist and then vanish when the method ends. itemCount remains, because it belongs to the object. The dry run again: start at 2, add one, stay at 3 on cart-12, and cart-13 stays at 5. A second edge is that a method changes another object's field only when it holds a reference. Without that reference, cart-12's method cannot touch cart-13. A lasting link between objects is a later chapter. For now, remember that state lives inside the object.

## 2. Encapsulation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Encapsulation
subtitle: Like Amazon showing a private balance that does not go negative
nodes: Start | Spend | Block
captions: 100 | paid 60 | blocked 60
pill: ok | focus
step: 1. Start | The wallet is created with 100. | focus: 0
step: 2. Spend | Spending 40 prints paid 60. | focus: 1
step: 3. Block | 80 is not allowed, so blocked 60 prints. | focus: 2
:::

Encapsulation means keeping the field private and changing it through a method. The wallet starts at 100. spend(40) returns paid 60. spend(80) returns blocked 60, because 80 is greater than 60. The balance does not go negative. This is not a live rule from a wallet at Amazon. It is a lesson assumption. If the field were public, any line could write balance = -20. A private field stops that line from compiling, so the rule stays inside the method.

### 2.1 A private balance

:::steps
title: A private balance
subtitle: Like Amazon and A private balance
nodes: Start | Spend | Block
captions: 100 | paid 60 | blocked 60
pill: ok | focus
step: 1. Start | The wallet is created with 100. | focus: 0
step: 2. Spend | Spending 40 prints paid 60. | focus: 1
step: 3. Block | 80 is not allowed, so blocked 60 prints. | focus: 2
:::

The AccountBox program runs that dry run. Inside WalletBox the balance is private and starts at 100. The first call is spend(40). 40 is less than 100, so the balance becomes 60 and the line paid 60 prints. The second call is spend(80). 80 is greater than 60, so the balance is not reduced and the line blocked 60 prints. The edge is this: the failing call still shows the old balance. If the method set the balance to 0 on failure, the customer's money would vanish, and that is not the rule.

Read the output for both the number and the word. paid 60 means the transaction happened and 60 remains. blocked 60 means the transaction did not happen and 60 is still there. Keep both lines of the dry run together. A second shape of the edge is a zero spend. spend(0) in this code still returns a paid line, because 0 is not greater than 60, and no money is removed either. In an interview, say that rejecting zero can be a version-two rule. Version one only stops an overspend.

This program runs a private balance. After 40 the line is paid 60, and 80 returns blocked 60.

```java AccountBox.java run
class WalletBox {
    private int paise;

    WalletBox(int paise) {
        this.paise = paise;
    }

    String spend(int cost) {
        if (cost > paise) {
            return "blocked " + paise;
        }
        paise -= cost;
        return "paid " + paise;
    }
}

public class AccountBox {
    public static void main(String[] args) {
        // Private balance. Callers use spend, not the field.
        WalletBox wallet = new WalletBox(100);
        System.out.println(wallet.spend(40));
        System.out.println(wallet.spend(80));
    }
}
```

**Expected output**

```output
paid 60
blocked 60
```

### 2.2 The rule stays in the method

:::steps
title: The rule stays in the method
subtitle: Like Amazon and The rule stays in the method
nodes: Caller | Method | Field
captions: outside | spend | private
pill: ok | focus
step: 1. Caller | The caller only calls spend. | focus: 0
step: 2. Method | The method compares, then changes the field. | focus: 1
step: 3. Field | The private field is not assigned from outside. | focus: 2
:::

The caller should not keep a private copy of the comparison. It calls spend(40) and reads paid 60. Inside the method the comparison asks whether cost is greater than the balance. A smaller cost reduces the field. A larger cost leaves the field alone. The dry run is again 100, then 60, then blocked 60. The edge is that a caller with field access can skip the comparison. Encapsulation turns that skip into a compile error. The rule stays in one place and is not copied onto every screen.

A getter is a separate question. balance() may read and must not write. In the dry run we print from the method return, not from the field itself. The edge arrives when someone writes a setter with no check, such as setBalance(n), which would store a negative value too. That has the name of encapsulation and not the effect. A real setter would run the same comparison spend already runs. In an interview say: private field, checked method, readable result. If one of the three is missing, the wallet rule leaks onto the screen.

## 3. Inheritance

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Inheritance
subtitle: Like Amazon showing a child that keeps a parent method
nodes: Parent | Child | Call
captions: Vehicle | Bike | start on
pill: ok | focus
step: 1. Parent | Vehicle.start returns on. | focus: 0
step: 2. Child | Bike extends Vehicle and writes no start of its own. | focus: 1
step: 3. Call | bike.start() still returns on. | focus: 2
:::

Inheritance means a child class takes a parent method when the behaviour really is the same. Vehicle start() returns on. Bike extends Vehicle, so a Bike can also return on from start() until it overrides. The fare is different: base 30, helmet 20, total 50. This is not a live model of an Amazon delivery vehicle. The edge is that an override needs the same name and parameters as the parent. Start() with a capital S becomes a new method, and the old start() still says on.

### 3.1 The parent method

:::steps
title: The parent method
subtitle: Like Amazon and The parent method
nodes: Parent | Child | Call
captions: Vehicle | Bike | start on
pill: ok | focus
step: 1. Parent | Vehicle.start returns on. | focus: 0
step: 2. Child | Bike extends Vehicle and writes no start of its own. | focus: 1
step: 3. Call | bike.start() still returns on. | focus: 2
:::

The dry run works without an override. The parent class is Vehicle and start() returns the string on. The child class is Bike and the code says extends Vehicle. Bike does not write start() again. The call is bike.start(). The result is on, because the method came from the parent. The helmet fee is not part of this call, because start only reports the on state. The edge is that a child does not receive the parent's private field directly. If odometer is private, Bike reads it through a method, not by touching the field. Otherwise encapsulation breaks inside the parent.

Keep has-a apart from is-a. A bike is a vehicle, so inheritance fits when every bike can start. A helmet can be a separate object the bike has, and that is not inheritance. In the dry run, start still returns on. The edge is that writing Helmet extends Vehicle would make helmet.start() return on too, which is nonsense. A helmet is not a vehicle. Make it a field inside Bike. One interview line is enough: use extends for the same behaviour, and use a field for a part.

### 3.2 The override signature

:::steps
title: The override signature
subtitle: Like Amazon and The override signature
nodes: Base | Name | Result
captions: fare 30 | same name | 50 or 30
pill: ok | focus
step: 1. Base | The parent fare returns 30. | focus: 0
step: 2. Name | The child fare() adds 20 under the same name. | focus: 1
step: 3. Result | A true override returns 50. A wrong name leaves 30. | focus: 2
:::

Now the override dry run. The parent fare() returns 30. Bike overrides fare() with the same name and the same parameters and adds a helmet fee of 20. The call result is 50. If the reference type is Vehicle and the object is a Bike, the result should still be 50, because the call uses the object's method. The edge is the signature. If the child writes Fare() with a capital F, Java treats it as a new method. A call through a Vehicle reference still returns the parent's 30. 50 appears only when the name and the parameters match.

An override annotation can stop a bad signature at compile time, and here we learn the same idea from the result. The happy result is 50. The broken result is 30, when the name does not match. Write the dry run in two columns: same signature, 50; different name, 30. Another shape of the edge is an extra parameter. fare(int zone) does not override the parent's fare(). It is an overload, a new method. When an interviewer says a child should pass the parent's tests, show the line that returns 50. The line that returns 30 is a preview of Liskov, which opens in the next chapter.

## 4. Polymorphism

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Polymorphism
subtitle: Like Amazon showing one reference and two fares
nodes: Reference | Bike | Cab
captions: RideKind | 30 | 88
pill: ok | focus
step: 1. Reference | The variable type is RideKind. | focus: 0
step: 2. Bike | The bike object returns 30 for 4 km. | focus: 1
step: 3. Cab | The cab object returns 88 for 4 km. | focus: 2
:::

Polymorphism means one method name, different classes, different results. A RideKind reference can hold a bike and can hold a cab. For 4 kilometres the bike fare is 10 + 5*4 = 30. The cab fare is 40 + 12*4 = 88. The caller does not need to write the BikeRide or CabRide name once the object already exists. This is not a live Amazon shipping table. The edge is that a class which skips an interface method does not compile. An unfinished class does not enter the store.

### 4.1 Two fares, one name

:::steps
title: Two fares, one name
subtitle: Like Amazon and Two fares, one name
nodes: Reference | Bike | Cab
captions: RideKind | 30 | 88
pill: ok | focus
step: 1. Reference | The variable type is RideKind. | focus: 0
step: 2. Bike | The bike object returns 30 for 4 km. | focus: 1
step: 3. Cab | The cab object returns 88 for 4 km. | focus: 2
:::

The RideFare program prints this dry run. BikeRide.fare returns 10 plus 5 times the kilometres, so 4 km yields 30. CabRide.fare returns 40 plus 12 times the kilometres, so 4 km yields 88. Both objects sit in a RideKind variable and are called through the same method name, fare. The first output line is bike 30 and the second is cab 88. The edge is a formula copied into the wrong class. If the cab also used 10 + 5*km, both lines would be 30, and polymorphism would not be visible.

The caller does not write if (bike). It calls fare(4), and the object behind the reference returns the number. The dry-run numbers 30 and 88 stay fixed because the kilometres stay fixed at 4. The edge is a null reference. If the variable type is RideKind and no object was assigned, the fare call crashes. The lesson program does not make that call. In an interview, say that null must be checked, or the program falls over before polymorphism can do any work. Create the object first, then call through the reference.

This program returns bike 30 and cab 88 through one reference, for 4 kilometres.

```java RideFare.java run
interface RideKind {
    int fare(int km);
}

class BikeRide implements RideKind {
    public int fare(int km) {
        return 10 + 5 * km;
    }
}

class CabRide implements RideKind {
    public int fare(int km) {
        return 40 + 12 * km;
    }
}

public class RideFare {
    public static void main(String[] args) {
        // One RideKind reference, two classes, both quoted for 4 km.
        RideKind bike = new BikeRide();
        RideKind cab = new CabRide();
        System.out.println("bike " + bike.fare(4));
        System.out.println("cab " + cab.fare(4));
    }
}
```

**Expected output**

```output
bike 30
cab 88
```

### 4.2 The interface promise

:::steps
title: The interface promise
subtitle: Like Amazon and The interface promise
nodes: Promise | Class | Missing
captions: fare method | bike and cab | will not compile
pill: ok | focus
step: 1. Promise | The interface only keeps the name fare(int). | focus: 0
step: 2. Class | The bike and the cab both provide that method. | focus: 1
step: 3. Missing | A class without the method does not compile. | focus: 2
:::

An interface is not a store of state. RideKind is only the promise that a method named fare(int km) will exist and return an int. BikeRide and CabRide keep that promise with different arithmetic. The dry run is the same: 4 km, bike 30, cab 88. The interface itself does not know 30 or 88. The edge is a class that says implements RideKind and then omits fare. That class will not compile. That is the useful part of abstraction: an unfinished object cannot enter the list, so the caller does not fear a missing method.

An abstract class is a middle path, and this chapter's program uses an interface because there is no shared field. In the dry run both classes keep a full formula of their own. The edge arrives when a shared base fee of 10 is copied into every class and tomorrow the base becomes 12. One class gets the update, the other stays at 10, and the bike's 30 becomes wrong. If the base fee really is common, keep it in one place, in a parent method, and let the child add only the extra. Copy and paste is not polymorphism.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A class is the plan, and an object is one cart built from it. | Class is the plan. Object is one cart.
line: cart-12 holds 2 items and cart-13 holds 5. | Two carts, two counts.
line: Spending 40 from 100 leaves 60, and spending 80 is blocked. | 40 leaves 60. 80 is blocked.
line: The field stays private so a caller cannot skip the check. | Private keeps the check in one place.
line: A real override of fare returns 50, and a wrong name still returns 30. | Match the name or the parent result stays.
line: One RideKind reference can return 30 for a bike and 88 for a cab. | Same call, two results.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Class and object.** The dry run is direct. Write class Cart, keep a field named itemCount, then call new twice. The first cart is cart-12 and itemCount is 2. The second cart is cart-13 and itemCount is 5. Reading cart-12 returns 2. Reading cart-13 returns 5. That happens because each object keeps its own field. The edge is a static itemCount, which would show the same number on both carts. In that case cart-13 would also show 2, and a separate order would no longer have its own count.
- **2. Encapsulation.** The AccountBox program runs that dry run. Inside WalletBox the balance is private and starts at 100. The first call is spend(40). 40 is less than 100, so the balance becomes 60 and the line paid 60 prints. The second call is spend(80). 80 is greater than 60, so the balance is not reduced and the line blocked 60 prints. The edge is this: the failing call still shows the old balance. If the method set the balance to 0 on failure, the customer's money would vanish, and that is not the rule.
- **3. Inheritance.** The dry run works without an override. The parent class is Vehicle and start() returns the string on. The child class is Bike and the code says extends Vehicle. Bike does not write start() again. The call is bike.start(). The result is on, because the method came from the parent. The helmet fee is not part of this call, because start only reports the on state. The edge is that a child does not receive the parent's private field directly. If odometer is private, Bike reads it through a method, not by touching the field. Otherwise encapsulation breaks inside the parent.
- **4. Polymorphism.** The RideFare program prints this dry run. BikeRide.fare returns 10 plus 5 times the kilometres, so 4 km yields 30. CabRide.fare returns 40 plus 12 times the kilometres, so 4 km yields 88. Both objects sit in a RideKind variable and are called through the same method name, fare. The first output line is bike 30 and the second is cab 88. The edge is a formula copied into the wrong class. If the cab also used 10 + 5*km, both lines would be 30, and polymorphism would not be visible.

## Practice Questions

1. Why do cart-12 and cart-13 keep different item counts?

:::answer
**Answer:** Because they are different objects. The class is one, and each object has its own field.

1. Write class Cart and keep the field itemCount.
2. Give cart-12 the value 2 and cart-13 the value 5.
3. Read them separately.
4. Say the edge: a static field would merge the two numbers.

**Edges:** A static field turns two carts into one count.
:::

2. What do spend(40) and spend(80) return on a wallet of 100?

:::answer
**Answer:** The first call returns paid 60. The second call returns blocked 60.

1. Start the balance at 100.
2. Subtract 40 and write 60.
3. Compare 80 with 60.
4. Do not change the balance, and write blocked 60.

**Edges:** Do not set the balance to 0 when the spend fails.
:::

3. How does a public setter break a private field?

:::answer
**Answer:** A setter with no comparison can store a negative balance. The rule leaves the method.

1. Keep the field private.
2. Keep the comparison inside spend.
3. Remove a setBalance that writes the field directly.
4. Check the rule with paid 60 and blocked 60.

**Edges:** The name encapsulation without the comparison lets the rule leak.
:::

4. How does a bike fare move from the parent's 30 to 50?

:::answer
**Answer:** An override with the same name adds a helmet fee of 20. The result is 50.

1. Write the parent fare as 30.
2. Write the child fare with the same signature.
3. Add 20 and write 50.
4. A name with a capital F leaves the result at 30.

**Edges:** A different name is a new method, not an override.
:::

5. What are the bike and cab fares for 4 kilometres?

:::answer
**Answer:** The bike is 30 and the cab is 88. Both are called through RideKind.

1. Apply the bike formula 10 + 5*km.
2. Use 4 and write 30.
3. Apply the cab formula 40 + 12*km.
4. Write 88 and do not call through null.

**Edges:** The same formula in both classes makes both lines 30.
:::

6. What happens when an interface method is missing?

:::answer
**Answer:** The class does not compile. An unfinished object never enters the list.

1. Write fare(int) on RideKind.
2. Give both the bike and the cab that method.
3. Remove a class that skips the method.
4. Check with the dry run of 30 and 88.

**Edges:** Copying the base fee leaves one class on the old fee.
:::

## Assignment

Write a class named Parcel. Keep weight private and start it at 10. After add(4), print 14. For add(0), print refused and leave the weight at 14. Make a second object that stays at 10, so the first parcel's add does not change it. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a live parcel rule from Amazon.

## Q&A

:::qa
What is the difference between a class and an object?
---
A class is the plan and an object is one thing made from that plan. Cart is the class. cart-12 is an object with 2 items, and cart-13 is an object with 5 items. The two uses of new keep separate memory.

If itemCount is static, both carts share one count. Say that edge, because beginners often treat the class as if it were already an object. This is not a live count from Amazon.
:::

:::qa
How would you show encapsulation in an interview?
---
Take a private balance that starts at 100. spend(40) returns paid 60. spend(80) returns blocked 60 and does not reduce the balance. The rule is a comparison inside the method, and the field is not assigned from outside.

If a public setter has no check, anyone can write a negative value. Say that case, not only the word private. The numbers belong to the lesson.
:::

:::qa
When would you use inheritance, and when would you avoid it?
---
Use it when the child really is the parent and the parent's method is honest for the child. A bike is a vehicle, so start() can return on. A helmet is not a vehicle, so make it a field and do not write extends.

Override only when the result must change, such as a fare moving from 30 to 50. A wrong name creates a new method and leaves the old 30 in place. Separate is-a and has-a in one sentence.
:::

:::qa
What is the difference between polymorphism and an if-else chain?
---
With polymorphism the caller calls fare(4). A bike object returns 30 and a cab object returns 88. When a new ride type arrives, the caller's if does not change. The new class implements the interface.

An if-else chain asks for an edit on every new type. The edge is null: an empty reference crashes the call. Create the object first, then call. The numbers belong to the lesson.
:::

:::qa
When is a static field acceptable?
---
When the value really belongs to the class and not to one object. A counter of how many carts were created can be static. itemCount should not be static, because it is data for one cart.

Remember the dry run: cart-12 stays at 2 and cart-13 stays at 5 only when the field is not static. A wrong static joins two orders into one.
:::

:::qa
Why is this chapter's program not a concept model?
---
AccountBox and RideFare are real Java classes. The private field, the interface, and the method bodies are in front of the compiler. The output paid 60, blocked 60, bike 30, and cab 88 comes from those methods.

There is no fake print that hard-codes a number without a rule. spend compares. fare multiplies. You can see the same lines from javac.
:::


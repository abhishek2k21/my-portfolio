---
title: "Booking one seat"
slug: bookmyshow
section: lld
description: "Seat A1 is booked for Neha, a second booking is taken, and the neighbour seat A2 stays free."
tags: [booking, seat, lld]
---

## Introduction

Version one of booking is one screen and two seats, A1 and A2. The first booking gives A1 to Neha: A1 booked for Neha. The second booking gives Ravi A1 taken. In the hall dry run A1 belongs to Neha, A2 is free, and B9 is no seat. This is not a live ticket system from Paytm. The names belong to the lesson. Payment, food, and an aisle map are version two. Right now a seat is free or booked. A lock in the middle is not in this program.

The classes: MovieSeat keeps a code and a booked flag. SmallHall keeps a map of two codes, and the value is free or a user name. book checks existence first, then free, then writes the name. The edges are a double book and an unknown code. If you skip the existence check, B9 becomes a new seat. contains must come before put on the map. This trace shows the seat rule even without a payment success.

## 1. One screen

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: One screen
subtitle: Like Paytm showing two seats A1 and A2
nodes: Free | Name | Taken
captions: flag | Neha | second call
pill: ok | focus
step: 1. Free | The seat starts with booked false. | focus: 0
step: 2. Name | After Neha, booked is true. | focus: 1
step: 3. Taken | Ravi gets taken. | focus: 2
:::

The requirement: a user books one free seat, and a second user cannot take the same seat. The class is seat and the method is book. A screen name such as show-1 is possible, and version one has only one screen so the name is optional. This is not an event catalog from Paytm. Two seats exist so the neighbour can stay free. One seat shows a double book. It does not show the neighbour.

### 1.1 Free or booked

:::steps
title: Free or booked
subtitle: Like Paytm and Free or booked
nodes: Free | Name | Taken
captions: flag | Neha | second call
pill: ok | focus
step: 1. Free | The seat starts with booked false. | focus: 0
step: 2. Name | After Neha, booked is true. | focus: 1
step: 3. Taken | Ravi gets taken. | focus: 2
:::

The state has two values, not three. Dry run: booked is false, book Neha, booked is true, book Ravi, the flag stays true. The edge is a third state named hold, which people call a lock. Version one has no hold. If you add hold with no timeout, the seat can stick forever. An app like Paytm keeps a timer. The lesson does not. Say: version one is free or booked. Hold is version two with a clock.

The user name is a string. The dry run uses Neha and Ravi. The edge is an empty string. book("") in the simple flag code would set booked true and keep a blank name. In the hall code the value "" is not free, because free is only the word free. The empty rule can differ between the two programs. In an interview, say reject a blank name before you flip the flag. Version one's happy names are non-empty. Do not hide blank in the trace.

### 1.2 What comes later

:::steps
title: What comes later
subtitle: Like Paytm and What comes later
nodes: Pay | Food | Map
captions: version two | version two | version two
pill: ok | focus
step: 1. Pay | Payment is not in this trace. | focus: 0
step: 2. Food | A food combo is not in this trace. | focus: 1
step: 3. Map | An aisle map is not in this trace. | focus: 2
:::

The version-two list: payment, food, aisle, refund of a ticket. The dry run shows A1 booked for Neha without them. The edge is writing a payment class first and dropping the seat trace. An app like Paytm takes payment. Do not guess an amount. The seat rule is true without an amount. Prove taken first, then money.

A refund in version two would free the seat. The dry run has no cancel. The edge is freeing the seat right after book with no method, by setting the flag false from outside. Encapsulation would break. A cancel method in version two would reset both the flag and the name. Right now the second booking is taken, not cancel. Say the gap in the interview.

## 2. One seat

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: One seat
subtitle: Like Paytm showing Neha books and Ravi is taken
nodes: Open | Book | Stop
captions: false | Neha | taken
pill: ok | focus
step: 1. Open | A1 is free. | focus: 0
step: 2. Book | Neha's name is stored. | focus: 1
step: 3. Stop | Ravi gets taken. | focus: 2
:::

The BookSeat program prints two lines: A1 booked for Neha, then A1 taken. The flag starts false, the first call sets it true, and the second call sees the flag and does not change the name. This is not a booking id from Paytm. The user name is the proof in this lesson.

### 2.1 Neha then Ravi

:::steps
title: Neha then Ravi
subtitle: Like Paytm and Neha then Ravi
nodes: Open | Book | Stop
captions: false | Neha | taken
pill: ok | focus
step: 1. Open | A1 is free. | focus: 0
step: 2. Book | Neha's name is stored. | focus: 1
step: 3. Stop | Ravi gets taken. | focus: 2
:::

Read the dry run from the output. A1 booked for Neha means the flag became true and the name is Neha. A1 taken means the second call did not change the flag. The edge is replacing the name with Ravi even on taken. Then the first user is gone and the screen shows Ravi. The program does not replace. In an interview, say both lines: success stores the name, failure leaves the name. An app like Paytm applies this rule on a large hall. Here there is one seat.

The idempotent same user: if Neha books again, version one still returns taken, not booked for Neha a second time. The dry run's second user is Ravi, not the same user. The edge is showing success to the same user so a retry looks safe. That can be the version-two word already. Version one is taken, even if the name matches. Say retry separately. Otherwise the caller will count two tickets.

This program books A1 for Neha and returns taken for Ravi.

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

### 2.2 Flag and name

:::steps
title: Flag and name
subtitle: Like Paytm and Flag and name
nodes: Flag | Name | Agree
captions: boolean | string | one truth
pill: ok | focus
step: 1. Flag | booked is true or false. | focus: 0
step: 2. Name | The name can be a separate field. | focus: 1
step: 3. Agree | The two must agree. | focus: 2
:::

In the simple seat the name lives in the return string, and the program does not print a stored name again. The dry-run lines are the proof of storage. The edge is flag true and name null if you keep two fields and forget to update one. The hall program keeps one value: free or a name. One value cannot disagree with itself. In an interview, say one field, one truth, like the parking plate. Two fields belong when you also need a booked time.

The code A1 is fixed. This program's dry run does not send a second code. The edge is booking A2 through this one class. MovieSeat knows one code. A second seat is a second object. The hall program keeps those two objects in a map. Do not ask the simple class to be the whole hall. The one-seat trace comes first, then the map.

## 3. The hall

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: The hall
subtitle: Like Paytm showing A2 free and B9 missing
nodes: A1 | A2 | Row
captions: Neha | free | both visible
pill: ok | focus
step: 1. A1 | A1 goes to Neha. | focus: 0
step: 2. A2 | A2 stays free. | focus: 1
step: 3. Row | One line shows both. | focus: 2
:::

OneSeat prints three lines: A1 Neha, then A1=Neha A2=free, then no seat B9. The map has only A1 and A2, and the value starts as free. B9 is not put into the map. This is not a seat map from Paytm, because the layout belongs to the lesson. Two seats are enough to show the neighbour rule, and a third seat is not required.

### 3.1 The neighbour stays free

:::steps
title: The neighbour stays free
subtitle: Like Paytm and The neighbour stays free
nodes: A1 | A2 | Row
captions: Neha | free | both visible
pill: ok | focus
step: 1. A1 | A1 goes to Neha. | focus: 0
step: 2. A2 | A2 stays free. | focus: 1
step: 3. Row | One line shows both. | focus: 2
:::

Dry run: book A1 for Neha succeeds, and the row is A1=Neha A2=free. A2 was never touched. The edge is book A1 also writing Neha into A2 by mistake. Then the neighbour is gone and two seats belong to one user. The program puts only one key. The row line exists to catch that bug. If you print only A1 Neha, the state of A2 stays unseen. An app like Paytm shows a row. The lesson shows the row in one string.

The word free is not null. The dry run prints A2=free, not A2=null. The edge is printing null. The caller will see a programming word, not a seat state. That is why the map starts with the string free. When a user arrives the value becomes a name. Freeing the seat in version two will set the value back to the string free, not to null. Keep one vocabulary.

This program books one seat, leaves the neighbour free, and reports no seat for B9.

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

### 3.2 An unknown code

:::steps
title: An unknown code
subtitle: Like Paytm and An unknown code
nodes: Ask | Miss | Keep
captions: B9 | no seat | map same
pill: ok | focus
step: 1. Ask | Ravi asks for B9. | focus: 0
step: 2. Miss | B9 is not in the map. | focus: 1
step: 3. Keep | A1 and A2 stay the same. | focus: 2
:::

The third line is no seat B9. containsKey is false, and put does not run. After the dry run the map size is 2, not 3. The edge is put-if-absent behaviour that turns an unknown code into a free seat. Then a user can invent a row. Version one refuses. In an interview, say the hall does not grow on a typo. An app like Paytm keeps a fixed layout. The lesson is fixed at two codes.

Taken and no seat are different words. A second book on A1 is not in this dry run. That lives in BookSeat. Here B9 is no seat. The edge is calling both taken. Then the caller will retry B9, which will never become free because it does not exist. Different words, different actions. taken means wait or pick another existing seat. no seat means fix the code.

## 4. Two people, one seat

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Two people, one seat
subtitle: Like Paytm showing a race left for version two
nodes: First | Second | Proof
captions: Neha | Ravi | taken
pill: ok | focus
step: 1. First | Neha completes first. | focus: 0
step: 2. Second | Ravi arrives after that. | focus: 1
step: 3. Proof | Taken is the proof of the sequence. | focus: 2
:::

Two threads booking A1 at the same time are more than version one's flag. This chapter is a single thread. The dry run is Neha then Ravi in sequence, not a race. An app like Paytm would keep a lock. The lesson does not show synchronized code. Say the race is version two and the trace is version one. Talk of a race without the sequence is unfinished.

### 4.1 Sequence first

:::steps
title: Sequence first
subtitle: Like Paytm and Sequence first
nodes: First | Second | Proof
captions: Neha | Ravi | taken
pill: ok | focus
step: 1. First | Neha completes first. | focus: 0
step: 2. Second | Ravi arrives after that. | focus: 1
step: 3. Proof | Taken is the proof of the sequence. | focus: 2
:::

Sequence dry run: call 1 is Neha, call 2 is Ravi, output is booked then taken. There is no overlap. The edge is drawing a race diagram before you show these two lines. An interviewer will ask for the sequence. Show the lines, then say two threads would both see free if the check and the write are separate. In version one the check and the write are in one method, and there is still one thread. The word lock comes later.

Atomic in this lesson means both steps inside one method. The taken line in the dry run proves the second call saw the first. The edge is a check in one method and a write in another, with a second thread in between. That bug belongs to version two. Keep one method for now. An app like Paytm might use a database row lock. The lesson is an in-memory map. Say where the check and the write sit, then stop.

### 4.2 Close

:::steps
title: Close
subtitle: Like Paytm and Close
nodes: Lines | Edge | Later
captions: trace | B9 | payment
pill: ok | focus
step: 1. Lines | Say Neha, taken, and the free neighbour. | focus: 0
step: 2. Edge | B9 is no seat. | focus: 1
step: 3. Later | Payment and a lock are version two. | focus: 2
:::

Close with this script. A1 booked for Neha. A1 taken. A1=Neha A2=free. no seat B9. That is the dry run. The edges are a blank name and a double book that replaces the name. Do not say a payment amount. Do not describe private inventory from Paytm. You showed one seat's state and one hall's map.

The next chapter is a lift, not a seat. Do not copy this hall's map into that chapter, because the problem is different. The dry-run names Neha and Ravi are not parking plates. Each problem keeps its own trace. If you change the expected lines, the contract changes. Do not call them roughly the same. Write a new line instead of bending an old one.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Neha books A1, and Ravi gets A1 taken. | The name stays Neha.
line: A2 stays free when only A1 is booked. | Show the row.
line: B9 is no seat. The hall does not grow on a typo. | contains before put.
line: taken and no seat ask for different actions. | Retry only an existing seat.
line: Version one is free or booked. A hold needs a clock. | No timeout, no hold.
line: I will show the sequence before I talk about two threads. | Booked, then taken, then the race.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One screen.** The state has two values, not three. Dry run: booked is false, book Neha, booked is true, book Ravi, the flag stays true. The edge is a third state named hold, which people call a lock. Version one has no hold. If you add hold with no timeout, the seat can stick forever. An app like Paytm keeps a timer. The lesson does not. Say: version one is free or booked. Hold is version two with a clock.
- **2. One seat.** Read the dry run from the output. A1 booked for Neha means the flag became true and the name is Neha. A1 taken means the second call did not change the flag. The edge is replacing the name with Ravi even on taken. Then the first user is gone and the screen shows Ravi. The program does not replace. In an interview, say both lines: success stores the name, failure leaves the name. An app like Paytm applies this rule on a large hall. Here there is one seat.
- **3. The hall.** Dry run: book A1 for Neha succeeds, and the row is A1=Neha A2=free. A2 was never touched. The edge is book A1 also writing Neha into A2 by mistake. Then the neighbour is gone and two seats belong to one user. The program puts only one key. The row line exists to catch that bug. If you print only A1 Neha, the state of A2 stays unseen. An app like Paytm shows a row. The lesson shows the row in one string.
- **4. Two people, one seat.** Sequence dry run: call 1 is Neha, call 2 is Ravi, output is booked then taken. There is no overlap. The edge is drawing a race diagram before you show these two lines. An interviewer will ask for the sequence. Show the lines, then say two threads would both see free if the check and the write are separate. In version one the check and the write are in one method, and there is still one thread. The word lock comes later.

## Practice Questions

1. What do Neha and Ravi get on A1?

:::answer
**Answer:** Neha gets A1 booked for Neha. Ravi gets A1 taken.

1. Start with the flag false.
2. Write Neha's name.
3. Set the flag true.
4. Write taken for Ravi and do not change the name.

**Edges:** If taken replaces the name, the first user is gone.
:::

2. What does A2 stay after A1 is booked?

:::answer
**Answer:** free. The row is A1=Neha A2=free.

1. Put only A1.
2. Leave A2 as free.
3. Print the row.
4. Do not give both seats to Neha.

**Edges:** Without the row, the state of A2 stays unseen.
:::

3. Why is B9 no seat?

:::answer
**Answer:** B9 is not in the map. Put does not run.

1. Check containsKey.
2. Do not put when it is false.
3. Write no seat B9.
4. Keep the size at 2.

**Edges:** Turning an unknown code into a free seat grows a row from a typo.
:::

4. What is the difference between taken and no seat?

:::answer
**Answer:** taken is an existing seat that is busy. no seat means the code does not exist.

1. Call a second book on A1 taken.
2. Call B9 no seat.
3. Think about retry only for taken.
4. Do not retry B9.

**Edges:** Calling both taken leaves the caller stuck on B9.
:::

5. Why is there no hold state yet?

:::answer
**Answer:** There is no timeout. A hold with no clock can stick the seat.

1. Keep the states free and booked.
2. Write hold as version two.
3. Name a timer. Do not write the code.
4. Keep the trace on two lines.

**Edges:** A hold with no timeout can stay busy forever.
:::

6. Where is the race in this chapter?

:::answer
**Answer:** Nowhere. Neha then Ravi is a sequence. The race is version two.

1. Show the booked line first.
2. Then show taken.
3. Mention two threads later.
4. Do not write lock code yet.

**Edges:** Separate methods for the check and the write open the door to a race.
:::

## Assignment

Write a MovieSeat A1. Give Neha A1 booked for Neha and give Ravi A1 taken. Do not replace the name. Then keep A1 and A2 in a hall, give A1 to Neha, show A2 free in the row, and print no seat for B9. Do not create a Payment class. Do not read from the keyboard. Keep the public class name the same as the file name. This is not Paytm inventory.

## Q&A

:::qa
What is the trace for one seat?
---
A1 starts free. Neha books: A1 booked for Neha. Ravi books: A1 taken. The name stays Neha.

The same user again is still taken in version one. already can be a version-two word. This is not a booking id from Paytm.
:::

:::qa
Why do you show the neighbour seat?
---
So that book A1 does not write A2 by mistake. The row A1=Neha A2=free catches that bug. If you print only A1, A2 stays unseen.

The word free is not null. The map starts with the string free.
:::

:::qa
What happens on B9?
---
no seat B9. The key is not in the map, put does not run, and the size stays 2. A typo does not create a seat.

taken and no seat differ. On taken, pick another existing seat. On no seat, fix the code.
:::

:::qa
Why are hold and payment absent from this version?
---
A hold with no timeout can stick a seat. A payment amount is a guess. The trace is the seat rule: booked or taken.

Name both on the version-two list. Match the Neha and Ravi lines first.
:::

:::qa
When do you talk about two threads?
---
After you show the sequence. First booked, then taken. Then say the check and the write are in one method, and there is still one thread.

Separate methods open the door to a race. Lock code is not in this chapter. An app like Paytm would keep a lock. The lesson is an in-memory map.
:::

:::qa
What is the one-field seat rule?
---
In the hall the value is either free or a user name. Two fields, a flag and a name, can disagree. One value is one truth.

Rejecting a blank name before book is a version-two guard. The happy names are Neha and Ravi.
:::


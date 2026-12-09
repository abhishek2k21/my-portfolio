---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, aur find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

Array mein `a[2]` teesre slot pe seedha le jaata hai. Linked list mein yeh index nahi hota.

Har node ek value rakhta hai. Wahi node agle node ka address bhi rakhta hai. Us address ka naam `next` hai. Jab `next` `null` ho, list khatam hoti hai.

Beech ki node chahiye ho to aap pehli node se `next` follow karte ho. Phir dubara follow karte ho. Shortcut nahi hota.

Teen sawal yeh hain. `value` aur `next` kya rakhte hain? Reverse mein teen addresses kyun hain, aur naya head purana head kyun nahi rehta? Slow ek kadam aur fast do kadam se middle kaise milta hai?

## Definition

Linked list nodes ki chain hai. Har node ek value rakhta hai aur agle node ka address rakhta hai. Ant pe address `null` hota hai.

Index nahi hota. `head[2]` likh nahi sakte. Teesri node `head.next.next` hoti hai.

Reverse har `next` ko peeche mod deta hai. Naya head `prev` hota hai.

Middle pe slow ek node badhta hai. Fast do nodes badhta hai. Fast rukte hi slow middle pe hota hai.

Chhota example `1`, `2`, `3` hai. Head `1` hai. `1` ka next `2` hai. `3` ka next `null` hai.

:::diagram
title: Teen nodes, aakhir mein null
caption: head pehle node ko naam deta hai, jisme 10 hai. Har next agle node ko naam deta hai. Aakhri next null hai, isliye walk wahin rukti hai.
lane: head | 10 | 20 | 30 | null
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Reverse ka brute values ko array mein copy karta hai, array ulta karta hai, aur nayi list banata hai. Yeh sahi hai. Extra space O(n) hai.

Better aur optimal reverse `prev`, `cur`, aur `nxt` use karta hai. Time O(n) hai. Extra space O(1) hai.

Middle ka brute pehle length ginta hai. Woh sahi extra pass hai. Optimal slow aur fast ek pass mein middle nikalte hain.

### 1. Nodes

Node ek chhota object hai. Array ki tarah uske slots ka number pehle se fixed nahi hota.

Nayi node `new` se banti hai. Purani node ke `next` mein us nayi node ka address daala jaata hai.

#### 1.1 value and next

Helper class `public` nahi hai. File ki public class `ReverseList` ya `MiddleNode` hai, isliye file ka naam usi se milta hai. Helper same file mein rehti hai. Har program akela compile hota hai.

### 2. Reverse

Reverse ka matlab naye array mein ulta likhna nahi hai. Har node ka `next` pichhli node ki taraf mudta hai.

Aage wala address pehle `nxt` mein bacha lo. Warna baaki chain ka address kho jaata hai.

#### 2.1 Three references

`prev` shuru mein `null` hai. Yeh palta hua hissa hai. Shuru mein woh khali hai.

`cur` shuru mein `head` hai. Yeh node is chakkar mein palat rahi hai.

`nxt` agla node hai. `cur.next` badalne se pehle yeh address bacha lo.

Doosre chakkar mein `cur` node `2` hai. `nxt` node `3` ko pakadta hai. `cur.next = prev` node `2` ko node `1` ki taraf mod deta hai. `prev` node `2` ban jaata hai. `cur` node `3` ban jaata hai. Chain `2 -> 1 -> null` hai. Node `3` ka next abhi `null` hai.

Teesre chakkar mein `cur` node `3` hai. `nxt` `null` hai. Node `3` node `2` ki taraf mudta hai. `prev` node `3` ban jaata hai. `cur` `null` ban jaata hai. Loop rukta hai. Chain `3 -> 2 -> 1 -> null` hai.

#### 2.2 The new head

`main` `rev` se teen values padhta hai. `rev.value` `3` hai. `rev.next.value` `2` hai. `rev.next.next.value` `1` hai. Agla `next` `null` hai. Us pe `value` maangoge to program gir jaayega. Naye nodes nahi bane. Wahi teen objects ke `next` palte.

```java ReverseList.java run
class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
}
public class ReverseList {
    static Node reverse(Node head) {
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        return prev;
    }
    public static void main(String[] args) {
        // lesson sample
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node rev = reverse(head);
        System.out.println(rev.value);
        System.out.println(rev.next.value);
        System.out.println(rev.next.next.value);
    }
}
```

**Expected output**

```output
3
2
1
```

List `1-2-3` reverse hokar `3`, phir `2`, phir `1` hoti hai. Teen lines teen nodes hain. Naya head `3` hai. Purana head `1` ab aakhri hai. Program `rev` se padhta hai. Woh purane `head` se nahi padhta.

### 3. Slow and fast

Beech nikalne ke liye do pointers hain. Dono ek hi node se chalte hain. Ek slow hai. Ek fast hai.

Fast do kadam leta hai. Jab fast aage nahi badh sakta, slow beech mein hota hai.

#### 3.2 Fast takes two steps

```java MiddleNode.java run
class ListNode {
    int value;
    ListNode next;
    ListNode(int value) { this.value = value; }
}
public class MiddleNode {
    public static void main(String[] args) {
        // lesson sample
        ListNode head = new ListNode(1);
        ListNode cur = head;
        for (int v = 2; v <= 5; v++) {
            cur.next = new ListNode(v);
            cur = cur.next;
        }
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        System.out.println(slow.value);
    }
}
```

**Expected output**

```output
3
```

List `1-2-3-4-5` hai. `slow` node `3` pe rukta hai jab `fast` node `5` pe pahunch kar aage nahi badh pata. Ek line hai, kyunki middle ek node hai.

> Yaad rakho: reverse se pehle agla node `nxt` mein bacha lo. Naya head `prev` hai, purana head nahi. Middle pe slow ek kadam leta hai aur fast do. `fast.next` tabhi padho jab `fast` null na ho.

## Dry run

Reverse `1-2-3` pe chalta hai. Pehle node `1` `null` ki taraf mudta hai, aur `nxt` node `2` ko pakde rehta hai. Phir node `2` node `1` ki taraf mudta hai. Phir node `3` node `2` ki taraf mudta hai.

Pehli printed value `3` hai. Yeh naya head hai. Phir `2` aata hai. Phir `1` aata hai. Teen lines naye order hain.

Middle `1-2-3-4-5` pe chalta hai. Pehle slow `2` aur fast `3` hote hain. Phir slow `3` aur fast `5` hote hain. Fast ka next `null` hai, isliye loop rukta hai. Print `3` hai. Null head `null` rehta hai. Ek node wahi node rehti hai.

## Common mistakes

- Baaki chain ka address khona. `node.next` ko overwrite karne se pehle `nxt` mein save karo.
- Purana head return karna. Reverse ke baad purana head tail hai. Naya head `prev` hai.
- `fast` aur `fast.next` check kiye bina fast ko do step badhana. Null pe agla step nahi hota.
- Index use karna. Node ke paas `next` hai. Node ke paas `a[i]` nahi hai.

## Summary

- **Node.** Har node ek value rakhta hai aur agle node ka address rakhta hai. Ant pe woh address `null` hota hai.
- **Reverse.** `prev`, `cur`, aur `nxt` teen addresses hain. Naya head `prev` hai, purana head nahi.
- **Middle.** Slow ek kadam leta hai aur fast do kadam leta hai. Fast rukte hi slow middle pe hota hai.
- **Null check.** `fast.next` tabhi padho jab `fast` null na ho. `&&` pehli false pe aage nahi padhta.
- **Chhote cases.** Khali list ka head `null` rehta hai. Ek node reverse ke baad wahi node rehti hai.

Agla chapter stack hai. Wahan add aur remove ek hi end se hote hain.

## Practice

1. Node ke `value` aur `next` mein kya rehta hai, aur nayi node ka `next` shuru mein null kyun hota hai?

:::answer
**Jawab:** `value` number rakhta hai. `next` agle node ka address rakhta hai. Nayi node ka `next` `null` hota hai, kyunki constructor sirf number set karta hai. `new Node(1)` pe value `1` hai. Next abhi kisi node ko nahi dikhata. Baad mein `next = new Node(2)` se chain banti hai.

```java Dsa10Q1.java run
public class Dsa10Q1 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // a new node stores the number and leaves next empty
        Node n = new Node(1);
        System.out.println(n.value);
        System.out.println(n.next == null);
    }
}
```

**Expected output**

```output
1
true
```
:::

2. `head[2]` linked list pe kyun nahi likh sakte? Teesri node tak aap kaise pahunchte ho?

:::answer
**Jawab:** `head[2]` likhne ki jagah nahi hai. Teesri node `head.next.next` hai. Uski value `3` hai. List `1 → 2 → 3` hai. Head node `1` hai. Ek `next` node `2` hai. Doosra `next` node `3` hai. Index slot nahi hota. Isliye seedha teesre node pe jump nahi hota. Do addresses follow karne padte hain.

```java Dsa10Q2.java run
public class Dsa10Q2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // two next hops reach the third node
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        System.out.println(head.next.next.value);
    }
}
```

**Expected output**

```output
3
```
:::

3. Reverse mein `nxt` bachaye bina `cur.next = prev` karne se baaki list kyun kho jaati hai?

:::answer
**Jawab:** `nxt` node `2` ka address bacha leta hai. Bina uske `cur.next = prev` node `1` se node `2` ka rasta mita deta hai. List `1 → 2 → 3` hai. `prev` `null` hai. `cur` node `1` hai. Pehle `nxt = cur.next` karo. Yeh node `2` hai. Phir node `1` ka next `null` ho jaata hai. Node `2` ab bhi node `3` ko dikhata hai.

```java Dsa10Q3.java run
public class Dsa10Q3 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // nxt still points at 2 after node 1 turns toward null
        Node cur = new Node(1);
        cur.next = new Node(2);
        cur.next.next = new Node(3);
        Node prev = null;
        Node nxt = cur.next;
        cur.next = prev;
        System.out.println(nxt.value);
        System.out.println(cur.next == null);
        System.out.println(nxt.next.value);
    }
}
```

**Expected output**

```output
2
true
3
```
:::

## Interview Q&A

:::qa
Linked list mein array jaisa index kyun nahi hota?
---
Har node sirf apna number aur agle node ka address jaanta hai. Slots ki line nahi hoti, isliye `head[2]` likhne ki jagah nahi hai. Teesri node ke liye head se `next` do baar follow karo.
:::

:::qa
Reverse mein teen references kyun hain?
---
`prev` palta hua hissa hai, aur shuru mein `null` hota hai. `cur` is chakkar ki node hai. `nxt` agle node ka address hai, aur `cur.next` badalne se pehle use pakadna chahiye.
:::

:::qa
Naya head purana head kyun nahi rehta?
---
Purana head node `1` ko dikhata rehta hai. Reverse ke baad node `1` tail hai, aur uska `next` `null` hai. Baaki nodes `3` se `2` aur `2` se `1` judi hain. Method `prev` return karta hai, purana head nahi.
:::

:::qa
Slow aur fast middle kaise nikalte hain?
---
Dono head se saath chalte hain. Har chakkar mein slow ek `next` leta hai aur fast do `next` leta hai. Fast jab aage nahi badh pata, tab tak slow ne lagbhag aadhe kadam liye hote hain. `1-2-3-4-5` mein fast pehle `3` pe jaata hai, phir `5` pe. Slow pehle `2` pe jaata hai, phir `3` pe. Print `3` hai.
:::

:::qa
fast.next.next crash se kaise bachta hai?
---
Do kadam tabhi lete hain jab `fast` khud null na ho aur `fast.next` bhi null na ho. `&&` pehli condition false hone pe doosri condition padhta hi nahi. Isliye null pe `.next` nahi chalta. Node `5` pe `fast` null nahi hai, lekin uska next null hai. Loop rukta hai. `fast.next.next` likha nahi jaata.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy

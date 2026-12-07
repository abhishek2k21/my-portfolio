---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, aur find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

Array mein slots ek line mein saste hain, aur aap `a[2]` se teesre slot pe seedha pahunch jaate ho. Linked list aisa dabba nahi deti. Har node apna number rakhti hai, aur agle node ka reference rakhti hai. Agla reference `null` ho to list khatam. Beech ki node tak jaane ka koi shortcut index nahi hota. Aap pehli node se chalte ho, `next` follow karte ho, phir phir follow karte ho.

Is chapter mein teen sawal hain. Node mein `value` aur `next` kya rakhte hain, aur random index kyun nahi milta? Reverse karte waqt teen references kyun chahiye, aur naya head purana head kyun nahi rehta? Slow pointer ek kadam aur fast pointer do kadam chale, to beech ki node kaise milti hai?

## Definition

Linked list nodes ki chain hai. Har node ek value aur next node ka reference rakhta hai, ya ant pe null. Yahan index math nahi hai. Reverse chain pe ek baar chalta hai aur har next pointer ko peeche modta hai. Slow aur fast middle dhoondhte hain: slow ek node badhta hai, fast do, aur jab fast nahi badh pata tab slow middle pe hota hai.

:::diagram
title: Teen nodes, aakhir mein null
caption: head pehle node ko naam deta hai, jisme 10 hai. Har next agle node ko naam deta hai. Aakhri next null hai, isliye walk wahin rukti hai.
lane: head | 10 | 20 | 30 | null
:::

## Example

Brute force har value ko array mein copy karta hai, array reverse karta hai, aur nayi list banata hai. Yeh sahi hai aur O(n) extra space leta hai. Better aur optimal reverse teen references use karta hai, previous, current, aur next, aur O(n) time aur O(1) extra space mein khatam hota hai. Middle search ka ladder wahi hai: pehle length ginna sahi extra pass hai; slow aur fast ek pass mein kaam karte hain.

### 1. Nodes

Node ek chhota object hai. Array ki tarah uske slots ka number pehle se fixed nahi hota. Nayi node `new` se banti hai, aur purani node ke `next` mein uska reference daal diya jaata hai.

#### 1.1 value and next

Helper class `public` nahi hai. File ki public class `ReverseList` ya `MiddleNode` hai, isliye file ka naam usi se milta hai. Helper same file mein reh sakti hai. Doosri file use nahi dekh paati, aur is chapter mein dekhne ki zaroorat bhi nahi, kyunki har program akela compile hota hai.

### 2. Reverse

Reverse ka matlab values ko naye array mein ulta likhna nahi hai. Matlab har node ka `next` pichhli node ki taraf mod dena hai. Purani aage wali kadi todne se pehle use yaad rakhna padta hai, warna baaki train kho jaati hai.

#### 2.1 Three references

Method teen local variables rakhta hai. `prev` shuru mein `null` hai. Yeh woh hissa hai jo palat chuka hai. Shuru mein palta hua hissa khali hai, isliye `null`. `cur` shuru mein `head` hai, yaani jo node abhi palatni hai. `nxt` loop ke andar banta hai. Yeh agla node hai, jise `cur.next` badalne se pehle bachana hai.

Doosre chakkar mein `cur` node `2` hai. `nxt` node `3` ko bacha leta hai. `cur.next = prev` node `2` ko node `1` ki taraf mod deta hai. `prev` node `2` ban jaata hai. `cur` node `3` ban jaata hai. Ab chain `2 -> 1 -> null` hai, aur node `3` abhi akeli hai, uska `next` abhi bhi `null` hai.

#### 2.2 The new head

`main` teen lines `rev` se padhta hai. `rev.value` `3` hai. `rev.next.value` `2` hai. `rev.next.next.value` `1` hai. Chauthi line nahi hai, kyunki `rev.next.next.next` `null` hai aur uska `value` crash karega. Print `3`, phir `2`, phir `1` isi wajah se hai. Reverse ne naye nodes nahi banaye. Usne wahi teen objects ke `next` palat diye.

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

List `1-2-3` reverse hokar `3`, phir `2`, phir `1` hoti hai. Teen lines teen nodes hain. Naya head `3` hai. Purana head `1` ab aakhri hai. Program `rev` se padhta hai, purane `head` se nahi.

### 3. Slow and fast

Beech nikalne ke liye do pointers hain. Dono ek hi node se chalte hain. Ek dheema hai, ek tez. Tez wala do kadam leta hai. Jab tez wala aage nahi badh sakta, dheema wala beech mein hota hai.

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

List `1-2-3-4-5` hai. Beech ki node `3` hai. `slow` wahan rukta hai jab `fast` node `5` pe pahunch kar aage nahi badh pata. Ek line hai, kyunki middle ek node hai. Reverse wala program teen lines deta hai. Yeh program sirf beech ki value deta hai.

> Yaad rakho: reverse se pehle agla node `nxt` mein bacha lo, aur naya head `prev` hai, purana head nahi. Middle pe slow ek kadam leta hai aur fast do, aur `fast.next` tabhi padho jab `fast` null na ho.

## Dry run

Reverse ke baad pehli printed value 3 hai, naye head ki value, phir agla node, phir uske baad wala. Teen printed values ko naye head se naye order ki tarah padho. Middle program 3 print karta hai, woh node jahan slow khada hai jab fast khatam ho jaata hai. Chain khinchoge to us ek number pe bharosa karne se pehle slow aur fast ko paper pe mark karo. Null head reverse hoke null rehta hai. Ek node ki list khud hi rehti hai.

## Common mistakes

- Chain ka baaki hissa khona. node.next ko overwrite karne se pehle save karo.
- Purana head return karna. Reverse ke baad purana head tail hai, aur previous naya head hai.
- fast aur fast.next check kiye bina fast ko do step badhana. Null next agla step nahi le sakta.
- Indexes use karna. Node ke paas next hai, a[i] nahi.

## Summary

- **1. Nodes.** Array ki tarah uske slots ka number pehle se fixed nahi hota.
- **2. Reverse.** Reverse ka matlab values ko naye array mein ulta likhna nahi hai.
- **3. Slow and fast.** Jab tez wala aage nahi badh sakta, dheema wala beech mein hota hai.
- reverse se pehle agla node `nxt` mein bacha lo, aur naya head `prev` hai, purana head nahi. Middle pe slow ek kadam leta hai aur fast do, aur `fast.next` tabhi padho jab `fast` null na ho.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Node ke `value` aur `next` mein kya rehta hai, aur nayi node ka `next` shuru mein null kyun hota hai?

:::answer
**Jawab:** `value` number rakhta hai, `next` agle node ka reference. Nayi node ka `next` `null` hai kyunki constructor sirf number set karta hai. `new Node(1)` pe value `1` hai aur next abhi kisi node ko nahi dikhata. Baad mein `next = new Node(2)` se chain banti hai.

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
**Jawab:** `head[2]` likhne ki jagah nahi hai. Teesri node `head.next.next` hai, value `3`. `1 → 2 → 3`. Head node `1` hai. Ek `next` node `2`. Doosra `next` node `3`. Index slot nahi hai, isliye seedha teesre dabbe pe jump nahi hota. Do references follow karne padte hain.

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
**Jawab:** `nxt` node `2` ko bachata hai. Bina uske `cur.next = prev` node `1` se node `2` ka rasta mita deta hai. `1 → 2 → 3`, `prev` `null`, `cur` node `1`. Pehle `nxt = cur.next`, yeh node `2` hai. Phir node `1` ka next `null`.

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
Har node sirf apna number aur agle node ka reference jaanti hai. Uske paas slots ki line nahi hoti, isliye `head[2]` likhne ki jagah hi nahi hai. Teesri node chahiye ho to head se `next` do baar follow karo. Jab tak wahan chal kar na pahuncho, us node ka reference aapke paas nahi hota.
:::

:::qa
Reverse mein teen references kyun hain?
---
`prev` woh hissa hai jo palat chuka hai. Shuru mein woh `null` hai. `cur` woh node hai jo is chakkar mein palat rahi hai. `nxt` agla node hai, jise `cur.next` badalne se pehle pakadna hai.
:::

:::qa
Naya head purana head kyun nahi rehta?
---
Purana head node `1` ko dikhata rehta hai. Reverse ke baad node `1` tail hai, uska `next` `null` hai. Wahan se print karoge to sirf `1` dikhega. Baaki nodes gayi nahi hain. Woh `3` se `2` aur `2` se `1` judi hain. Shuru ki jagah badal gayi hai. Method `prev` return karta hai.
:::

:::qa
Slow aur fast middle kaise nikalte hain?
---
Dono head se saath chalte hain. Har chakkar mein slow ek `next` leta hai aur fast do `next` leta hai. Fast jab aage nahi badh pata, tab tak slow ne lagbhag aadhe kadam liye hote hain. `1-2-3-4-5` mein fast pehle `3` pe jaata hai, phir `5` pe. Slow pehle `2` pe jaata hai, phir `3` pe.
:::

:::qa
fast.next.next crash se kaise bachta hai?
---
Do kadam tabhi lete hain jab `fast` khud null na ho aur `fast.next` bhi null na ho. `&&` pehli condition false hone pe doosri condition padhta hi nahi. Isliye null pe `.next` nahi chalta. Node `5` pe `fast` null nahi hai, lekin uska next null hai, isliye loop rukta hai aur `fast.next.next` likha nahi jaata.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy

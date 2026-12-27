---
title: Linked List
slug: linked-list
section: dsa
description: Reverse, insert/delete with dummy node, middle and cycle with slow/fast, aur merge two sorted lists.
tags: [linked-list, reverse, two-pointers]
---

## Why it matters

Array mein `a[2]` seedha teesre slot par le jaata hai, par linked list mein aisa koi index nahi hota. Har node ek value aur agle node ka address (`next`) rakhta hai, aur jab `next` `null` ho to list khatam ho jaati hai.

Beech ke node tak pahunchne ke liye aapko pehle node se shuru karke ek-ek `next` follow karna padta hai—koi shortcut nahi hota.

Is chapter mein teen sawal hain: `value` aur `next` kya rakhte hain, reverse mein teen references kyun lagte hain aur naya head purana head kyun nahi rehta, aur slow ke ek kadam aur fast ke do kadam se middle kaise milta hai.

## Definition

Linked list nodes ki ek chain hai jahan har node apni value aur agle node ka address rakhta hai, aur ant mein address `null` hota hai. Index na hone ke kaaran `head[2]` nahi likh sakte—teesra node `head.next.next` hota hai.

Reverse har `next` ko peeche mod deta hai jisse naya head `prev` banta hai, jabki middle ke liye `slow` ek node aur `fast` do nodes badhta hai—fast ke rukte hi `slow` middle par hota hai.

Chhota example: `1 -> 2 -> 3` mein head `1` hai, `1` ka next `2` hai, aur `3` ka next `null` hai.

:::diagram
title: Teen nodes, aakhir mein null
caption: head pehle node ko naam deta hai, jisme 10 hai. Har next agle node ko naam deta hai. Aakhri next null hai, isliye walk wahin rukti hai.
lane: head | 10 | 20 | 30 | null
:::

## Example

Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le—reverse ka brute values ko array mein copy karke ulta karta hai aur `O(n)` extra space mein nayi list banata hai. Better aur optimal reverse `prev`, `cur`, aur `nxt` se in-place `O(n)` time aur `O(1)` extra space mein chalta hai. Isi tarah middle ka brute pehle length ginta hai, jabki optimal slow aur fast ek hi pass mein middle nikalte hain.

### 1. Nodes, insert, and delete

Node ek chhota object hai. Array ki tarah uske slots ka number pehle se fixed nahi hota.

Nayi node `new` se banti hai. Purani node ke `next` mein us nayi node ka address daala jaata hai.

#### 1.1 value and next

Helper class `public` nahi hai. File ki public class `ReverseList` ya `MiddleNode` hai, isliye file ka naam usi se milta hai. Helper same file mein rehti hai. Har program akela compile hota hai.

#### 1.2 Insert, delete, and dummy node

Linked list ko train ke dibbon ki tarah samjho: `cur` ke baad naya dibba jodne ke liye pehle `newNode.next = cur.next` aur phir `cur.next = newNode` karo; `cur.next` delete karne ke liye `cur.next = cur.next.next` se bypass kar do.

**Dummy node** `head` se pehle ek nakli anchor (`dummy.next = head`) hota hai. Isse head par insert ya delete bhi bilkul beech ke node jaisa ho jaata hai, aur ant mein bas `dummy.next` return kar dete hain.

```java InsertDeleteDemo.java run
class DNode {
    int value;
    DNode next;
    DNode(int value) { this.value = value; }
}
public class InsertDeleteDemo {
    static DNode deleteValue(DNode head, int target) {
        DNode dummy = new DNode(0);
        dummy.next = head;
        DNode cur = dummy;
        while (cur.next != null) {
            if (cur.next.value == target) {
                cur.next = cur.next.next;
                break;
            }
            cur = cur.next;
        }
        return dummy.next;
    }
    public static void main(String[] args) {
        // insert 15 after 10, then delete head 10 using a dummy node
        DNode head = new DNode(10);
        head.next = new DNode(20);
        DNode inserted = new DNode(15);
        inserted.next = head.next;
        head.next = inserted;
        head = deleteValue(head, 10);
        System.out.println(head.value + " " + head.next.value);
    }
}
```

**Expected output**

```output
15 20
```

### 2. Reverse

Reverse ka matlab naye array mein ulta likhna nahi hai. Har node ka `next` pichhli node ki taraf mudta hai.

Aage wala address pehle `nxt` mein bacha lo. Warna baaki chain ka address kho jaata hai.

#### 2.1 Three references

`prev` shuru mein `null` hota hai (palta hua hissa, jo shuru mein khali hai), `cur` `head` par hota hai (jo node is chakkar mein palat raha hai), aur `nxt` `cur.next` ko badalne se pehle uska address bacha leta hai.

Doosre chakkar mein `cur` node `2` hai: `nxt` node `3` ko pakadta hai, `cur.next = prev` node `2` ko node `1` ki taraf mod deta hai, `prev` node `2` aur `cur` node `3` ban jaata hai (`2 -> 1 -> null`, jabki node `3` ka next abhi `null` hai).

Teesre chakkar mein `cur` node `3` aur `nxt` `null` hai: node `3` node `2` ki taraf mudta hai, `prev` node `3` aur `cur` `null` ban jaata hai, aur loop `3 -> 2 -> 1 -> null` ke saath ruk jaata hai.

#### 2.2 The new head

`main` `rev` se teen values padhta hai: `rev.value` (`3`), `rev.next.value` (`2`), aur `rev.next.next.value` (`1`), jiske baad `null` hai (aur `null` par `value` maangne par program crash ho jaayega). Koi naye nodes nahi bane—unhi teen objects ke `next` palat diye gaye.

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

#### 3.1 Middle node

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

#### 3.2 Cycle detection

Do runners ko track par daudte hue socho: agar track seedhi line hai, to tez runner (`2` steps) ant (`null`) par ruk jaayega. Agar track gol ghoom kar cycle banata hai, to tez runner aakhirkar slow runner (`1` step) ko pakad kar usi node par mil jaayega.

```java CycleDemo.java run
class CNode {
    int value;
    CNode next;
    CNode(int value) { this.value = value; }
}
public class CycleDemo {
    static boolean hasCycle(CNode head) {
        CNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
    public static void main(String[] args) {
        // 1 -> 2 -> 3 -> 2 forms a cycle
        CNode head = new CNode(1);
        head.next = new CNode(2);
        head.next.next = new CNode(3);
        head.next.next.next = head.next;
        System.out.println(hasCycle(head));
    }
}
```

**Expected output**

```output
true
```

### 4. Merge two sorted lists

Do sorted ticket lines ko zip karne jaisa socho: aage ek `dummy` node aur `tail` pointer rakho, `a` aur `b` mein se jo chhota front node hai use `tail.next` par jodo, aur us list ko aage badhao jab tak ek khatam na ho jaaye, phir bachi hui chain jod do.

#### 4.1 Zipping with a dummy node

```java MergeSortedLists.java run
class MNode {
    int value;
    MNode next;
    MNode(int value) { this.value = value; }
}
public class MergeSortedLists {
    static MNode merge(MNode a, MNode b) {
        MNode dummy = new MNode(0);
        MNode tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }
    public static void main(String[] args) {
        // merge 1 -> 3 and 2 -> 4
        MNode a = new MNode(1);
        a.next = new MNode(3);
        MNode b = new MNode(2);
        b.next = new MNode(4);
        MNode m = merge(a, b);
        StringBuilder sb = new StringBuilder();
        while (m != null) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(m.value);
            m = m.next;
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4
```

## Dry run

Reverse `1-2-3` par `prev`, `cur`, aur `nxt` se `3, 2, 1` print karta hai. Middle `1-2-3-4-5` par `slow` (`1` step) aur `fast` (`2` steps) se `3` par rukta hai. Cycle `slow == fast` check karta hai, aur `merge` `1->3` aur `2->4` ko `1 2 3 4` banata hai.

## Common mistakes

- Baaki chain ka address khona; pehle `node.next` ko `nxt` mein save karo.
- Reverse ke baad `prev` ki jagah purana `head` return karna.
- `fast != null && fast.next != null` check kiye bina `fast` ko do step badhana.
- Node par `next` ke bajaye `a[i]` index use karna.

## Summary

- **Node aur dummy.** `dummy` node se head insert/delete aur merge ek jaise ho jaate hain.
- **Reverse.** `prev`, `cur`, `nxt` se reverse karo; naya head `prev` hai.
- **Slow aur fast.** Slow `1` aur fast `2` step chalta hai—middle aur cycle (`slow == fast`) dono nikalta hai.
- **Merge sorted.** `dummy` tail se chhota front node jodo aur bachi hui chain laga do.
- **Null check.** `fast.next` tabhi padho jab `fast` null na ho.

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

2. Do nayi sorted lists `1 -> 4` aur `2 -> 3 -> 5` ko merge karne par kya order milta hai?

:::answer
**Jawab:** `1 2 3 4 5` milta hai. Har step par chhota front node `tail.next` par judta hai, aur `1 -> 4` khatam hone par bacha hua `5` aakhir mein jud jaata hai.

```java Dsa10Q2.java run
public class Dsa10Q2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // zip 1->4 and 2->3->5 using a dummy node
        Node a = new Node(1);
        a.next = new Node(4);
        Node b = new Node(2);
        b.next = new Node(3);
        b.next.next = new Node(5);
        Node dummy = new Node(0), tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        StringBuilder sb = new StringBuilder();
        for (Node cur = dummy.next; cur != null; cur = cur.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(cur.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4 5
```
:::

3. Cycle `1 -> 2 -> 3 -> 2` mein `slow == fast` aakhirkar kyun milta hai?

:::answer
**Jawab:** Loop ke andar `fast` har step par `1` node ka gap kam karta hai, isliye woh `slow` par zaroor milta hai.

```java Dsa10Q3.java run
public class Dsa10Q3 {
    static class Node { int v; Node next; Node(int v) { this.v = v; } }
    public static void main(String[] args) {
        // fast catches slow inside the cycle
        Node a = new Node(1); a.next = new Node(2); a.next.next = new Node(3); a.next.next.next = a.next;
        Node s = a, f = a;
        while (f != null && f.next != null) { s = s.next; f = f.next.next; if (s == f) { System.out.println(s.v); break; } }
    }
}
```

**Expected output**

```output
3
```
:::

## Interview Q&A

:::qa
Linked list mein array jaisa index kyun nahi hota?
---
Har node sirf apna number aur `next` rakhta hai, koi contiguous slot nahi, isliye `head` se `next` follow karna padta hai (`head.next.next` teesra node hai).
:::

:::qa
Reverse mein teen references kyun hain?
---
`prev` palta hua hissa hai (`null` se shuru), `cur` current node hai, aur `nxt` `cur.next` badalne se pehle agla address bachata hai.
:::

:::qa
Naya head purana head kyun nahi rehta?
---
Reverse ke baad purana head tail bankar `null` ko point karta hai, jabki `prev` naye front (`1-2-3` mein `3`) ko point karta hai.
:::

:::qa
Slow aur fast middle kaise nikalte hain?
---
Slow ek `next` aur fast do `next` leta hai; fast rukne par slow middle (`3`) par hota hai.
:::

:::qa
fast.next.next crash se kaise bachta hai?
---
`fast != null && fast.next != null` check se `null` par `.next` kabhi nahi chalta.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) — Easy
3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) — Easy
4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) — Easy
5. [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) — Medium
6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — Easy

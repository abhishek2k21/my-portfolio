---
title: Linked List
slug: linked-list
section: dsa
description: Reverse a singly linked list, aur find the middle with slow and fast.
tags: [linked-list, reverse, two-pointers]
---

## Introduction

Array mein slots ek line mein saste hain, aur aap `a[2]` se teesre slot pe seedha pahunch jaate ho. Linked list aisa dabba nahi deti. Har node apna number rakhti hai, aur agle node ka reference rakhti hai. Agla reference `null` ho to list khatam. Beech ki node tak jaane ka koi shortcut index nahi hota. Aap pehli node se chalte ho, `next` follow karte ho, phir phir follow karte ho.

Is chapter mein teen sawal hain. Node mein `value` aur `next` kya rakhte hain, aur random index kyun nahi milta? Reverse karte waqt teen references kyun chahiye, aur naya head purana head kyun nahi rehta? Slow pointer ek kadam aur fast pointer do kadam chale, to beech ki node kaise milti hai?

Pehli list `1`, phir `2`, phir `3` hai. Reverse ke baad wahi nodes `3`, phir `2`, phir `1` ho jaati hain. Program teen lines print karta hai: `3`, `2`, `1`. Doosri list `1` se `5` tak hai. Slow aur fast uski beech ki node pe rukte hain, jiski value `3` hai. Program ek line `3` print karta hai. Dono files alag hain. Pehli file helper class ko `Node` kehti hai. Doosri file use `ListNode` kehti hai. Kaam dono ka same hai: ek number, aur agle node ka reference.

Main list ko train ke coaches ki tarah padhunga. Har coach pe number likha hai. Coupling sirf agle coach ki taraf hai, pichhle ki taraf nahi. Yeh singly linked list hai. Reverse ka matlab coupling palatna hai, coaches ko tod kar naye array mein copy karna nahi. Middle ka matlab yeh hai ki ek coach ek kadam chale aur doosra do kadam, jab tak tez wala end na chhu le. Dheema wala us waqt aadhe raaste pe hota hai.

## 1. Nodes

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: recently viewed items ki chain rakhe, har item sirf agle item ko yaad rakhe.
en: Swiggy keeps recently viewed items as a chain where each item only knows the next item. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Recently viewed chain
subtitle: Jaise Swiggy ke recently viewed items ki chain
nodes: 1 | 2 | 3
captions: head | next | next is null
pill: ok | no index
step: 1. Pehli node | value 1 hai, next shuru mein null hai | focus: 0
step: 3. Chain judti hai | 1 ka next 2 hai, 2 ka next 3 hai, 3 ka next null hai | focus: 2
step: 2. 2 | "Recently viewed chain" mein 2 1 aur 3 ke beech hai. Neeche likha "next" batata hai ki is stop pe kya dekhna hai: 2 ka matlab yahan next hai. | focus: 1
:::

Node ek chhota object hai. Array ki tarah uske slots ka number pehle se fixed nahi hota. Nayi node `new` se banti hai, aur purani node ke `next` mein uska reference daal diya jaata hai.

### 1.1 value and next

:::steps
title: value and next
subtitle: Jaise value and next ko chhote example se trace karo
nodes: ReverseList | Node | value | int
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ReverseList | ek hai, yahi coach ka number hai. | focus: 0
step: 2. Node | ek hai, yahi agle coach ka reference hai. | focus: 1
step: 3. value | Constructor sirf set karta hai. | focus: 2
step: 4. int | us waqt rehta hai, kyunki aapne use diya nahi. | focus: 3
:::

`ReverseList` ki helper class `Node` hai. Uske do fields hain. `value` ek `int` hai, yahi coach ka number hai. `next` ek `Node` hai, yahi agle coach ka reference hai. Constructor sirf `value` set karta hai. `next` us waqt `null` rehta hai, kyunki aapne use diya nahi. `null` ka matlab hai agla coach abhi nahi hai. List ka end yahi dikhta hai.

`main` teen nodes aise jodta hai. `head` ek node hai jiski value `1` hai. `head.next = new Node(2)` doosri node latka deta hai. `head.next.next = new Node(3)` teesri node latka deta hai. Ab chain `1` se `2`, `2` se `3`, aur `3` ka `next` `null` hai. Teen objects hain. Ek array nahi hai. Length naam ka field bhi nahi hai. Aapko ginna ho to aap khud chalo aur `null` tak count karo.

`MiddleNode` mein class ka naam `ListNode` hai. Fields wahi hain: `value` aur `next`. Naam alag isliye hai kyunki woh doosri file hai aur usne apna naam chuna hai. Padhte waqt dono ko ek hi idea samjho. `main` pehle value `1` ki node banata hai, phir `cur` ko usi pe rakhta hai. Loop `v = 2` se `v = 5` tak har baar `cur.next` pe nayi node latkata hai aur `cur` ko us nayi node pe sarka deta hai. Loop ke baad chain `1-2-3-4-5` hai, aur `cur` aakhri node pe khada hai. `head` ab bhi pehli node pe hai. `cur` building ke dauran aage badha, `head` nahi badha.

Helper class `public` nahi hai. File ki public class `ReverseList` ya `MiddleNode` hai, isliye file ka naam usi se milta hai. Helper same file mein reh sakti hai. Doosri file use nahi dekh paati, aur is chapter mein dekhne ki zaroorat bhi nahi, kyunki har program akela compile hota hai.

### 1.2 No random index

Array pe `a[4]` ek jump hai. Linked list pe `head[4]` likhoge to compile nahi hoga. Node ke paas bracket wala index hai hi nahi. Paanchvi node chahiye ho to `head` se shuru karo, `next` ek baar, do baar, teen baar, chaar baar. Har kadam ek reference follow karta hai. Beech ki node ka address aapke paas tab tak nahi hai jab tak aap wahan chal kar na pahunch jao.

Isliye list ke beech mein insert karna array ke beech mein insert karne se alag soch maangta hai. Array mein beech ka slot dalne pe right ke slots shift hote hain. List mein aap jis node ke baad dalna hai, us tak chalo, phir `next` ko nayi node ki taraf mod do, aur nayi node ka `next` purane agle ki taraf kar do. Is chapter ke programs insert practice nahi karte. Woh yeh dikhate hain ki bina index ke bhi reverse aur middle nikal sakte hain, sirf `next` badal kar ya `next` follow kar ke.

`null` pe `.value` ya `.next` padhna crash hai. `NullPointerException` aayega. Isliye loop aksar `cur != null` tak chalta hai. Aakhri node ka `next` `null` hai. Us `null` ko node samajh kar uska `value` mat maango. Reverse wala program teesri line ke baad ek aur `next` nahi padhta, kyunki teesri node ka `next` `null` hai. Middle wala program `fast.next` tab padhta hai jab `fast` khud `null` nahi hai. Woh check agle section mein khulega.

Length na hone ka ek aur asar hai. Aap "beech" nikaalne ke liye pehle poori list gin kar `length / 2` nahi karte, is program mein. Ginna bhi ek walk hai, phir beech tak doosri walk. Slow aur fast woh beech ek hi walk mein nikalte hain. Reverse bhi ek hi walk hai. Dono programs list ko array mein copy nahi karte.

## 2. Reverse

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: recently viewed chain ke links palat de, naya head purana aakhri item ho.
en: Netflix reverses the links in a recently viewed chain so the old last item becomes the new head. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Reverse the viewed chain
subtitle: Jaise Netflix ki viewed chain palat jaaye
nodes: nxt | prev | head 3
captions: save next | turned link | returned
pill: ok | 3 then 2 then 1
step: 1. Agla bacha lo | cur 1 hai to nxt 2 hai, phir 1 ka next null ho jaata hai | focus: 0
step: 2. Naya head | teesre chakkar ke baad prev node 3 hai, purana head tail hai | focus: 1
step: 3. head 3 | "Reverse the viewed chain" mein head 3 aakhri stop hai, prev ke baad. Neeche likha "returned" batata hai ki is stop pe kya dekhna hai: head 3 ka matlab yahan returned hai. | focus: 2
:::

Reverse ka matlab values ko naye array mein ulta likhna nahi hai. Matlab har node ka `next` pichhli node ki taraf mod dena hai. Purani aage wali kadi todne se pehle use yaad rakhna padta hai, warna baaki train kho jaati hai.

### 2.1 Three references

:::steps
title: Three references
subtitle: Jaise Three references ko chhote example se trace karo
nodes: prev | null | cur | head
captions: shuru | check | result | edge
pill: ok | trace
step: 1. prev | Method teen local variables rakhta hai. | focus: 0
step: 2. null | Yeh woh hissa hai jo palat chuka hai. | focus: 1
step: 3. cur | Shuru mein palta hua hissa khali hai, isliye null. | focus: 2
step: 4. head | shuru mein hai, yaani jo node abhi palatni hai. | focus: 3
:::

Method teen local variables rakhta hai. `prev` shuru mein `null` hai. Yeh woh hissa hai jo palat chuka hai. Shuru mein palta hua hissa khali hai, isliye `null`. `cur` shuru mein `head` hai, yaani jo node abhi palatni hai. `nxt` loop ke andar banta hai. Yeh agla node hai, jise `cur.next` badalne se pehle bachana hai.

Pehli list `1 -> 2 -> 3 -> null` hai. Pehle chakkar mein `cur` node `1` hai. `nxt` node `2` ko pakad leta hai. Phir `cur.next = prev` node `1` ko `null` ki taraf mod deta hai. Phir `prev` node `1` ban jaata hai. Phir `cur` node `2` ban jaata hai. Ab palta hua hissa `1 -> null` hai, aur baaki chain `2 -> 3 -> null` abhi seedhi hai.

Doosre chakkar mein `cur` node `2` hai. `nxt` node `3` ko bacha leta hai. `cur.next = prev` node `2` ko node `1` ki taraf mod deta hai. `prev` node `2` ban jaata hai. `cur` node `3` ban jaata hai. Ab chain `2 -> 1 -> null` hai, aur node `3` abhi akeli hai, uska `next` abhi bhi `null` hai.

Teesre chakkar mein `cur` node `3` hai. `nxt` `null` hai, kyunki `3` ke aage kuch nahi. `cur.next = prev` node `3` ko node `2` ki taraf mod deta hai. `prev` node `3` ban jaata hai. `cur` `null` ban jaata hai. Loop ki condition `cur != null` toot jaati hai. Poori chain ab `3 -> 2 -> 1 -> null` hai.

Teen references mein se `nxt` sabse aasaan bhool hai. Agar aap seedha `cur.next = prev` likh do aur pehle `nxt` na bachao, to node `2` ka reference mit jaata hai. `cur` ko aage badhane ki jagah hi nahi rehti. Baaki list memory mein kisi ke paas nahi rehti. `nxt` us ek line ka insurance hai. Naam `next` field se alag rakha hai, `nxt`, taaki field aur local variable ek doosre pe na chadh jaayein.

### 2.2 The new head

Method `prev` return karta hai, `head` nahi. Loop ke baad `prev` node `3` pe hai. Wahi naya head hai. Purana `head` variable, jo `main` ke paas hai, ab bhi node `1` ko dikhata hai. Node `1` ab tail hai, uska `next` `null` hai. Aap `head.value` print karoge to `1` aayega, aur `head.next` `null` hoga. Lagega list ek node ki reh gayi. Nodes gayi nahi hain. Aap tail se padh rahe ho. Naya head `rev` mein hai, jo method ne return kiya.

`main` teen lines `rev` se padhta hai. `rev.value` `3` hai. `rev.next.value` `2` hai. `rev.next.next.value` `1` hai. Chauthi line nahi hai, kyunki `rev.next.next.next` `null` hai aur uska `value` crash karega. Print `3`, phir `2`, phir `1` isi wajah se hai. Reverse ne naye nodes nahi banaye. Usne wahi teen objects ke `next` palat diye.

Agar method purana `head` return karta, to `main` ka `rev` node `1` hota, chahe links palat chuke hon. Pehli line `1` hoti, aur agla `next` `null` hota. Test ko lagta reverse hua hi nahi. Links hue the. Shuru ki jagah galat thi. Isliye return value hisaab ka hissa hai, sirf loop ka side effect nahi. Naya head woh node hai jise aakhri chakkar ne `prev` banaya, yaani purani list ki aakhri node.

Khali list pe `head` `null` hota. `cur` `null` hai, loop nahi chalta, `prev` `null` rehta hai, method `null` return karta hai. Is file mein list khali nahi hai. Ek node ki list pe loop ek baar chalta hai, `next` `null` ho jaata hai, aur `prev` wahi akeli node hai. Reverse ke baad bhi wohi node head hai. Sample teen nodes ka hai, isliye teeno lines alag hain.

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

## 3. Slow and fast

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: viewed chain pe slow ek kadam aur fast do kadam chala kar beech ka item dhoondhe.
en: IRCTC finds the middle of a viewed chain with one slow step and two fast steps. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Middle of the viewed chain
subtitle: Jaise IRCTC ki chain ka beech slow aur fast se
nodes: slow 2 | fast 3 | slow 3
captions: lap 1 | fast at 3 | lap 2 middle
pill: ok | value 3
step: 1. Pehla lap | slow 1 se 2, fast 1 se 3, dono head se saath chale | focus: 0
step: 3. Doosra lap | slow 3 pe, fast 5 pe, fast.next null hai, print 3 | focus: 2
step: 2. fast 3 | "Middle of the viewed chain" mein fast 3 slow 2 aur slow 3 ke beech hai. Neeche likha "fast at 3" batata hai ki is stop pe kya dekhna hai: fast 3 ka matlab yahan fast at 3 hai. | focus: 1
:::

Beech nikalne ke liye do pointers hain. Dono ek hi node se chalte hain. Ek dheema hai, ek tez. Tez wala do kadam leta hai. Jab tez wala aage nahi badh sakta, dheema wala beech mein hota hai.

### 3.1 Middle

:::steps
title: Middle
subtitle: Jaise Middle ko chhote example se trace karo
nodes: 1-2-3-4-5 | slow | fast | head
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1-2-3-4-5 | aur dono shuru mein pe hain, yaani node pe. | focus: 0
step: 2. slow | Pehle chakkar mein ek kadam chal kar pe jaata hai. | focus: 1
step: 3. fast | do kadam chal kar pe jaata hai. | focus: 2
step: 4. head | Doosre chakkar mein pe jaata hai. | focus: 3
:::

List `1-2-3-4-5` hai. `slow` aur `fast` dono shuru mein `head` pe hain, yaani node `1` pe. Pehle chakkar mein `slow` ek kadam chal kar `2` pe jaata hai. `fast` do kadam chal kar `3` pe jaata hai. Doosre chakkar mein `slow` `3` pe jaata hai. `fast` do kadam chal kar `5` pe jaata hai. Ab `fast.next` `null` hai. Loop rukta hai. `slow.value` `3` hai. Wahi print hota hai.

Odd length mein ek hi beech hota hai. Paanch nodes mein teesri node beech hai. Slow ne do kadam liye, fast ne char kadam liye aur paanchvi node pe ruk gaya. Fast list ke end tak pahunch chuka hai. Slow ne usse aadhe kadam liye hain, kyunki har chakkar mein slow ek leta hai aur fast do. Dono saath shuru hue the, isliye slow aadhe raaste pe hai.

Even length is file mein print nahi hoti. Sochne ke liye list `1-2-3-4` lo, wahi loop. Pehle chakkar: `slow` `2`, `fast` `3`. Doosra chakkar: `slow` `3`, `fast` `4` ke aage `null` pe chala jaata hai. Loop rukta hai. `slow` `3` pe hai. Chaar nodes mein do beech hote hain, `2` aur `3`. Yeh loop baad wale beech pe rukta hai. Sample paanch nodes ka hai, isliye yeh sawal print mein nahi aata. `3` wahan asli ek beech hai. Even list pe "kaun sa beech" sawal alag se poochha jaata hai. Is code ka jawab doosra beech hai.

`main` middle nikalne se pehle list loop se banata hai. `head` value `1` hai. `cur` usi se start hokar `2`, `3`, `4`, `5` latkata hai. Phir `slow` aur `fast` ko `head` pe wapas rakha jaata hai. `cur` us waqt aakhri node pe hai. Use middle ke liye use nahi karte. Naye pointers isliye hain taaki walk shuru se ho, beech se nahi.

### 3.2 Fast takes two steps

:::steps
title: Fast takes two steps
subtitle: Jaise Fast takes two steps ko chhote example se trace karo
nodes: fast = fast.next.next | next | fast | null
captions: shuru | check | result | edge
pill: ok | trace
step: 1. fast = fast.next.next | Doosra uske baad wala node hai. | focus: 0
step: 2. next | Yeh tabhi safe hai jab na ho aur bhi na ho. | focus: 1
step: 3. fast | Warna doosra ek pe method call hai, aur program crash karta hai. | focus: 2
step: 4. null | Loop ki condition yahi do checks hai: fast != null && fast.next != null. | focus: 3
:::

Do kadam ki line `fast = fast.next.next` hai. Pehla `next` agla node hai. Doosra `next` uske baad wala node hai. Yeh tabhi safe hai jab `fast` `null` na ho aur `fast.next` bhi `null` na ho. Warna doosra `next` ek `null` pe method call hai, aur program crash karta hai. Loop ki condition yahi do checks hai: `fast != null && fast.next != null`.

`&&` short-circuit karta hai. Pehli condition false ho to doosri check nahi hoti. `fast` agar `null` hai to `fast.next` padha hi nahi jaata. `fast` node `5` pe ho to woh `null` nahi hai, lekin `fast.next` `null` hai, isliye doosri condition false hai aur `fast.next.next` chalta hi nahi. Loop rukta hai. `slow` jahan hai wahi answer hai. Condition ke bina do kadam lena end pe crash hai. Check isliye algorithm ka hissa hai, extra caution nahi.

Ek node ki list pe `fast.next` turant `null` hai. Loop ek baar nahi chalta. `slow` usi akeli node pe rehta hai. Akeli node ka middle wahi node hai. Khali list is program mein hai hi nahi. `head` `null` hota to `slow` bhi `null` hota, loop nahi chalta, aur `slow.value` crash karta. Sample `1` se `5` tak hai, isliye `slow` ek asli node hai aur `3` print hota hai.

Slow ek kadam isliye hai taaki woh fast ki aadhi raftaar pe ho. Fast ko teen kadam de doge to slow beech pe nahi rukega. Fast ko ek hi kadam de doge to dono saath rahenge aur slow end pe pahunch jaayega, beech pe nahi. Do aur ek ka ratio hi aadha raasta hai. Dono ko har chakkar mein ek saath update karo. Fast ko poori list akele chala kar baad mein slow ko mat chalana. Is loop mein dono ek hi `while` mein badhte hain.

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

## Complexity

Array mein index seedha slot deta hai, time `O(1)`. Linked list mein index `k` tak pahunchne ko `k` next pointers chahiye. Lambai `n` ho to beech ya ant `O(n)` hai. Head pe insert ya delete `O(1)` hai, kyunki sirf ek link badalta hai. Beech mein insert bhi `O(1)` hai jab node ka reference pehle se ho. Reference dhoondhna alag se `O(n)` hai.

Reverse teen references se ek walk hai. Har node ek baar. Time `O(n)`, extra space `O(1)`. Recursion wala reverse stack `O(n)` leta hai. Slow aur fast middle bhi ek walk hai, time `O(n)`, space `O(1)`. Fast do kadam, slow ek. Khali list pe dono null hain, middle nahi. Ek node pe wahi node middle hai. Do nodes pe slow pehle pe rukta hai. Cycle ho to fast slow se mil sakta hai. Is chapter ka reverse cycle nahi maanta. Cycle pe bina `seen` ke reverse kabhi khatam nahi hota.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Read by index | `O(n)` | `O(1)` | Head se `k` steps. Random slot nahi hota. |
| Insert or delete at head | `O(1)` | `O(1)` | Ek link badalta hai. Ant pe karna `O(n)` hai jab tail na ho. |
| Reverse, three references | `O(n)` | `O(1)` | Har node ek baar. Khali list null head rehti hai. |
| Recursive reverse | `O(n)` | `O(n)` | Wahi links, stack frames `n` tak. |
| Slow and fast middle | `O(n)` | `O(1)` | Fast do kadam. Ek node pe wahi middle hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/). Iterative `O(n)` time `O(1)` space. Khali aur ek node same head dete hain.

:::answer
**Jawab:** naya head `3` hai. Lines `3`, `2`, `1` hain.

`1 → 2 → 3`. Pehle `nxt` node `2` ko pakadta hai, node `1` ka next `null` hota hai, `prev` node `1` ban jaata hai. Phir node `2` node `1` ki taraf mudta hai. Phir node `3` node `2` ki taraf mudta hai. `cur` `null` pe loop rukta hai. `prev` node `3` hai. Khali list `null` rehti hai. Ek node ka next `null` rehta hai, wahi head.

```java Dsa10I1.java run
public class Dsa10I1 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // three references: save next, turn the link, then step forward
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        System.out.println(prev.value);
        System.out.println(prev.next.value);
        System.out.println(prev.next.next.value);
    }
}
```

**Expected output**

```output
3
2
1
```

**Time and space:** Ek walk `O(n)` time aur `O(1)` extra space hai.

**Edges:** Khali list ka head `null` rehta hai. Ek node wahi head rehti hai. Cycle pe yeh loop rukta nahi, `seen` alag se chahiye.
:::

2. [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/). Slow-fast `O(n)`. Do beech hon to doosra middle, even length ka rule padhna.

:::answer
**Jawab:** middle `3` hai.

`1 → 2 → 3 → 4 → 5`. Dono `1` se shuru. Pehla kadam slow `2`, fast `3`. Doosra kadam slow `3`, fast `5`. `5` ka next `null` hai, loop rukta hai. Slow `3` pe hai. Even `1 → 2 → 3 → 4` pe slow `3` pe rukta hai, pehle beech `2` pe nahi. Do beech hon to yeh doosra middle hai. Slow-fast `O(n)`.

```java Dsa10I2.java run
public class Dsa10I2 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // slow takes one step, fast takes two, stop on the second middle
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) {
            cur.next = new Node(v);
            cur = cur.next;
        }
        Node slow = head;
        Node fast = head;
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

**Time and space:** Slow-fast `O(n)` time aur `O(1)` space hai.

**Edges:** Khali list pe slow `null` hai, value mat padhna. Ek node wahi middle hai. Even length doosra middle chunti hai. Cycle pe fast slow se mil sakta hai aur loop nahi rukta.
:::

3. [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/). Floyd `O(n)` time `O(1)` space. Set `O(n)` space se bhi chalega.

:::answer
**Jawab:** `true`.

`1 → 2 → 3 → 2`. Slow ek kadam, fast do. Pehle slow `2`, fast `3`. Phir slow `3`, fast `3.next.next`. `3` ka next `2` hai, `2` ka next `3` hai, fast bhi `3` pe aa jaata hai. Dono same node hain, cycle hai. Set bhi yahi `true` dega, par har node store karke `O(n)` space lega. Floyd extra node nahi rakhta.

```java Dsa10I3.java run
public class Dsa10I3 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // slow and fast meet inside the cycle 2 -> 3 -> 2
        Node a = new Node(1);
        Node b = new Node(2);
        Node c = new Node(3);
        a.next = b;
        b.next = c;
        c.next = b;
        Node slow = a;
        Node fast = a;
        boolean cycle = false;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) { cycle = true; break; }
        }
        System.out.println(cycle);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Floyd `O(n)` time aur `O(1)` space hai. Set `O(n)` space hai.

**Edges:** Khali list `false`. Ek node bina loop `false`. Ek node ka next khud ho to `true`. Seedhi list `1 → 2 → 3` pe fast `null` tak jaata hai aur `false` rehta hai.
:::

4. [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/). Ek walk `O(n + m)` time `O(1)` extra links. Ek list khali ho to doosri seedha judti hai.

:::answer
**Jawab:** `1 1 2 3 4 4`.

`1 → 2 → 4` aur `1 → 3 → 4`. Dummy tail se judo. Pehle dono `1` hain, pehli list ka `1` chhota-ya-barabar hai, woh lagta hai. Phir doosri list ka `1`. Phir `2`, phir `3`, phir pehli `4`, phir bachi hui `4` seedha judti hai. Naye value nodes nahi bane. Sirf links bane. Ek list khali ho to doosri poori tail ban jaati hai.

```java Dsa10I4.java run
public class Dsa10I4 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // reuse the existing nodes, attach the smaller head each time
        Node a = new Node(1);
        a.next = new Node(2);
        a.next.next = new Node(4);
        Node b = new Node(1);
        b.next = new Node(3);
        b.next.next = new Node(4);
        Node dummy = new Node(0);
        Node tail = dummy;
        while (a != null && b != null) {
            if (a.value <= b.value) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        StringBuilder sb = new StringBuilder();
        for (Node n = dummy.next; n != null; n = n.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 2 3 4 4
```

**Time and space:** Ek walk `O(n + m)` time hai aur extra links `O(1)` hain.

**Edges:** Dono khali hon to result `null`. Ek khali ho to doosri list waisi judti hai. Barabar values pe `<=` pehli list ko pehle rakhta hai.
:::

5. [Remove Nth Node From End](https://leetcode.com/problems/remove-nth-node-from-end-of-list/). Do pointers `O(n)` ek hi walk. `n` length ke barabar ho to head hat-ta hai.

:::answer
**Jawab:** `1 2 3 5`. Node `4` hat-ti hai.

`1 → 2 → 3 → 4 → 5`, `n = 2`. Dummy se fast do kadam aage, node `2` pe. Phir dono chalte hain jab tak fast ka next `null` na ho. Fast `5` pe rukta hai, slow `3` pe. `3` ka next `4` ko chhod kar `5` se judta hai. `n` length `5` ke barabar ho to slow dummy pe rehta hai aur head `1` hat-ta hai. Ek hi walk `O(n)`.

```java Dsa10I5.java run
public class Dsa10I5 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // fast is n steps ahead, slow.next is the node to drop
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) { cur.next = new Node(v); cur = cur.next; }
        int n = 2;
        Node dummy = new Node(0);
        dummy.next = head;
        Node fast = dummy;
        Node slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        StringBuilder sb = new StringBuilder();
        for (Node p = dummy.next; p != null; p = p.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(p.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 5
```

**Time and space:** Do pointers `O(n)` time aur `O(1)` space hain.

**Edges:** Ek node aur `n = 1` pe result `null`. `n` length ke barabar ho to head hat-ta hai. `n` length se bada ho to fast `null` pe gir sakta hai, input galat hai.
:::

6. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/). Middle, reverse half, compare. Extra array `O(n)` space se aasaan hai. In place `O(1)` space hai.

:::answer
**Jawab:** `true`.

`1 → 2 → 2 → 1`. Slow-fast doosre `2` pe rukta hai. Uske aage ka hissa reverse hota hai: `1 → 2`. Left `1, 2` right `1, 2` se milta hai. Values barabar hain. Extra array values copy karke bhi `true` dega, space `O(n)`. Yeh in-place reverse `O(1)` extra space hai.

```java Dsa10I6.java run
public class Dsa10I6 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // middle, reverse the right half, then compare from both ends
        int[] vals = {1, 2, 2, 1};
        Node head = new Node(vals[0]);
        Node cur = head;
        for (int i = 1; i < vals.length; i++) { cur.next = new Node(vals[i]); cur = cur.next; }
        Node slow = head;
        Node fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node prev = null;
        while (slow != null) {
            Node nxt = slow.next;
            slow.next = prev;
            prev = slow;
            slow = nxt;
        }
        boolean ok = true;
        Node left = head;
        Node right = prev;
        while (right != null) {
            if (left.value != right.value) ok = false;
            left = left.next;
            right = right.next;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Middle, reverse, aur compare `O(n)` time hain. In place `O(1)` extra space hai. Array copy `O(n)` space hai.

**Edges:** Khali list `true`. Ek node `true`. `1 → 2` `false`. Reverse list ko badal deta hai. Cycle pe middle loop nahi rukta.
:::

7. [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/). Dono lists ek saath `O(n)`. Carry ant mein naya node bana sakta hai.

:::answer
**Jawab:** `7 0 8`. Yeh `342 + 465 = 807` hai, digits ulta stored hain.

`2 → 4 → 3` aur `5 → 6 → 4`. `2 + 5 = 7`, carry `0`, node `7`. `4 + 6 = 10`, digit `0`, carry `1`. `3 + 4 + 1 = 8`, node `8`. Carry `0`, naya node nahi. Agar ant mein carry `1` bache to ek aur node `1` banta hai. Dono lists ek saath `O(n)`.

```java Dsa10I7.java run
public class Dsa10I7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // add digits from the head, carry the tens into the next node
        Node a = new Node(2);
        a.next = new Node(4);
        a.next.next = new Node(3);
        Node b = new Node(5);
        b.next = new Node(6);
        b.next.next = new Node(4);
        Node dummy = new Node(0);
        Node tail = dummy;
        int carry = 0;
        while (a != null || b != null || carry != 0) {
            int sum = carry;
            if (a != null) { sum += a.value; a = a.next; }
            if (b != null) { sum += b.value; b = b.next; }
            tail.next = new Node(sum % 10);
            tail = tail.next;
            carry = sum / 10;
        }
        StringBuilder sb = new StringBuilder();
        for (Node n = dummy.next; n != null; n = n.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
7 0 8
```

**Time and space:** Dono lists `O(n)` time hain aur naya result `O(n)` space hai.

**Edges:** Ek list khali ho to doosri plus carry. Dono khali aur carry `0` pe result khali. Ant ka carry `1` ek naya node banata hai, jaise `5` aur `5` se `0 → 1`.
:::
## Summary

- **1. Nodes.** Array ki tarah uske slots ka number pehle se fixed nahi hota.
- **2. Reverse.** Reverse ka matlab values ko naye array mein ulta likhna nahi hai.
- **3. Slow and fast.** Jab tez wala aage nahi badh sakta, dheema wala beech mein hota hai.
- reverse se pehle agla node `nxt` mein bacha lo, aur naya head `prev` hai, purana head nahi. Middle pe slow ek kadam leta hai aur fast do, aur `fast.next` tabhi padho jab `fast` null na ho.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Node ke `value` aur `next` mein kya rehta hai, aur nayi node ka `next` shuru mein null kyun hota hai?

:::answer
**Jawab:** `value` number rakhta hai, `next` agle node ka reference. Nayi node ka `next` `null` hai kyunki constructor sirf number set karta hai.

`new Node(1)` pe value `1` hai aur next abhi kisi node ko nahi dikhata. Baad mein `next = new Node(2)` se chain banti hai. Shuru ka `null` list ka ant hai, jab tak koi link na jode.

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

**Time and space:** Ek node `O(1)` time aur `O(1)` space hai.

**Edges:** Value `0` bhi asli number hai, next phir bhi `null` se shuru hota hai. Khali list ka matlab head hi `null` hai, node hai hi nahi. Next baad mein jodoge to `null` hat jaata hai.
:::

2. `head[2]` linked list pe kyun nahi likh sakte? Teesri node tak aap kaise pahunchte ho?

:::answer
**Jawab:** `head[2]` likhne ki jagah nahi hai. Teesri node `head.next.next` hai, value `3`.

`1 → 2 → 3`. Head node `1` hai. Ek `next` node `2`. Doosra `next` node `3`. Index slot nahi hai, isliye seedha teesre dabbe pe jump nahi hota. Do references follow karne padte hain.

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

**Time and space:** Index `k` tak `O(k)` time aur `O(1)` space hai.

**Edges:** Khali head pe `next` padhna crash hai. Ek node pe doosra `next` `null` hai, teesri node hai hi nahi. `0` value wala node bhi hop se hi milta hai.
:::

3. Reverse mein `nxt` bachaye bina `cur.next = prev` karne se baaki list kyun kho jaati hai?

:::answer
**Jawab:** `nxt` node `2` ko bachata hai. Bina uske `cur.next = prev` node `1` se node `2` ka rasta mita deta hai.

`1 → 2 → 3`, `prev` `null`, `cur` node `1`. Pehle `nxt = cur.next`, yeh node `2` hai. Phir node `1` ka next `null`. `nxt` ab bhi `2` dikhata hai, isliye baaki list zinda hai. `nxt` na ho to `2` tak wapas aane ka reference nahi rehta.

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

**Time and space:** Ek kadam `O(1)` time aur teen references `O(1)` space hain.

**Edges:** Ek node pe `nxt` `null` hai, khone ko koi baaki list nahi. Khali list pe `cur` hi `null` hai, `next` mat padhna. Cycle ho to `nxt` bachaane ke baad bhi walk kabhi `null` nahi milta.
:::

4. `1-2-3` ke teesre chakkar ke baad `prev` kaun si node hai, aur `main` purane `head` se print kyun nahi karta?

:::answer
**Jawab:** teesre chakkar ke baad `prev` node `3` hai. Purana `head` node `1` pe hai aur uska next `null` hai, isliye wahan se sirf `1` dikhta.

Chakkar 1: `prev` node `1`, `cur` node `2`. Chakkar 2: `prev` node `2`, `cur` node `3`. Chakkar 3: `prev` node `3`, `cur` `null`. Return `prev`. Purana head ab tail hai. `rev` se `3`, `2`, `1` padhte hain.

```java Dsa10Q4.java run
public class Dsa10Q4 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // prev is 3, the old head is the tail and its next is null
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node nxt = cur.next;
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        System.out.println(prev.value);
        System.out.println(prev.next.value);
        System.out.println(prev.next.next.value);
        System.out.println(head.value);
        System.out.println(head.next == null);
    }
}
```

**Expected output**

```output
3
2
1
1
true
```

**Time and space:** Reverse `O(n)` time aur `O(1)` extra space hai.

**Edges:** Khali list pe `prev` `null` rehta hai, print mat karna. Ek node pe `prev` wahi node hai aur next `null` hai. Cycle pe teesra chakkar ant nahi hai.
:::

5. `1-2-3-4-5` pe slow aur fast ke do chakkar kaun si nodes pe khatam hote hain?

:::answer
**Jawab:** pehla chakkar slow `2` aur fast `3` pe khatam hota hai. Doosra chakkar slow `3` aur fast `5` pe khatam hota hai.

Shuru dono `1`. Pehla kadam slow ek next, fast do next. Doosra kadam phir wahi. Fast `5` pe hai, uska next `null`, teesra chakkar shuru nahi hota. Slow `3` beech hai.

```java Dsa10Q5.java run
public class Dsa10Q5 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // lap 1 ends at 2 and 3, lap 2 ends at 3 and 5
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 5; v++) { cur.next = new Node(v); cur = cur.next; }
        Node slow = head;
        Node fast = head;
        slow = slow.next;
        fast = fast.next.next;
        System.out.println(slow.value);
        System.out.println(fast.value);
        slow = slow.next;
        fast = fast.next.next;
        System.out.println(slow.value);
        System.out.println(fast.value);
    }
}
```

**Expected output**

```output
2
3
3
5
```

**Time and space:** Do chakkar `O(1)` hain is fixed list pe. Poori list `O(n)` time aur `O(1)` space hai.

**Edges:** Ek node pe pehla chakkar shuru hi nahi hota, fast ka next `null` hai. Khali list pe dono `null`. Even `1-2-3-4` pe doosra chakkar fast ko `null` pe le jaata hai.
:::

6. `fast != null && fast.next != null` mein pehli condition false ho to doosri kyun nahi dekhi jaati?

:::answer
**Jawab:** `&&` pehli condition false pe doosri condition padhta hi nahi. `fast` `null` ho to `fast.next` crash hota, isliye woh line chalti hi nahi.

`looked` `false` rehta hai. Matlab doosra hissa assign hua hi nahi. Node `5` pe `fast` `null` nahi hai, lekin `fast.next` `null` hai, isliye `fast.next.next` likha nahi jaata.

```java Dsa10Q6.java run
public class Dsa10Q6 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // a null fast skips the second check, so next is never read
        boolean looked = false;
        Node fast = null;
        boolean go = fast != null && (looked = true);
        Node end = new Node(5);
        boolean endGo = end != null && end.next != null;
        System.out.println(go);
        System.out.println(looked);
        System.out.println(endGo);
    }
}
```

**Expected output**

```output
false
false
false
```

**Time and space:** Condition `O(1)` time aur `O(1)` space hai.

**Edges:** Khali list pe fast `null` hai, doosri check nahi hoti. Ek node pe fast maujood hai aur next `null` hai, do kadam nahi lete. Dono non-null hon tabhi `next.next` safe hai.
:::

7. Chaar nodes `1-2-3-4` pe yahi loop `slow` ko `2` pe kyun nahi, `3` pe kyun rokta hai?

:::answer
**Jawab:** slow `3` pe rukta hai, `2` pe nahi. Doosra chakkar tab bhi chalta hai jab fast node `3` pe hai, kyunki `3` ka next node `4` hai.

Pehla chakkar: slow `2`, fast `3`. Fast `null` nahi aur next `null` nahi, isliye loop andar jaata hai. Doosra chakkar: slow `3`, fast `4.next` yaani `null`. Ab condition fail. `2` beech ka pehla number hai, yeh code doosra beech rakhta hai.

```java Dsa10Q7.java run
public class Dsa10Q7 {
    static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // the second lap still runs, so slow leaves 2 and stops on 3
        Node head = new Node(1);
        Node cur = head;
        for (int v = 2; v <= 4; v++) { cur.next = new Node(v); cur = cur.next; }
        Node slow = head;
        Node fast = head;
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

**Time and space:** Loop `O(n)` time aur `O(1)` space hai.

**Edges:** Teen nodes `1-2-3` pe slow `2` pe rukta hai, ek hi beech. Ek node pe loop nahi chalta, slow usi pe rehta hai. Khali list pe slow `null` hai. Cycle pe yeh stop `3` tak nahi pahunchta, ghumta rehta hai.
:::

## Assignment

`ListPractice.java` likho. Public class file ke naam se milao. Helper class same file mein rakhna, `public` kiye bina, fields `int value` aur agla reference. `main` pehle list `5-6-7` banao. Reverse method teen references se links palte: pehle agla bachao, phir current ko pichhle ki taraf modo, phir dono pointers aage badhao. Naya head return karo. `main` teen lines print kare: `7`, phir `6`, phir `5`. Purane head se print mat karna. Chauthi line mat likhna, kyunki tail ka `next` null hai.

Uske baad ek aur list `10-20-30-40-50` banao. Slow aur fast dono head se shuru hon. Jab tak fast aur uska next dono maujood hon, slow ek kadam le aur fast do. Jo value slow pe bachi ho use print karo. Woh `30` hona chahiye. Loop ki condition mein `fast.next.next` se pehle yeh dekho ki fast null to nahi aur fast.next null to nahi. Poori file ek `main` mein dono walks chala sakti hai. Pehle reverse ki teen lines, phir middle ki ek line.

## Q&A

:::qa
Linked list mein array jaisa index kyun nahi hota?
---
Har node sirf apna number aur agle node ka reference jaanti hai. Uske paas slots ki line nahi hoti, isliye `head[2]` likhne ki jagah hi nahi hai. Teesri node chahiye ho to head se `next` do baar follow karo. Jab tak wahan chal kar na pahuncho, us node ka reference aapke paas nahi hota.

Isliye length bhi field ki tarah is chapter mein nahi milti. Aap `null` tak khud ginte ho, ya slow aur fast se beech nikalte ho bina pehle gine. Array ka jump sasta hota hai kyunki memory ek block hoti hai. List ka jump ek ek reference ka safar hai.
:::

:::qa
Reverse mein teen references kyun hain?
---
`prev` woh hissa hai jo palat chuka hai. Shuru mein woh `null` hai. `cur` woh node hai jo is chakkar mein palat rahi hai. `nxt` agla node hai, jise `cur.next` badalne se pehle pakadna hai. `1-2-3` mein pehle `nxt` node `2` ko bachata hai, phir node `1` ka next `null` ho jaata hai, phir `prev` node `1` ban jaata hai aur `cur` node `2` pe chala jaata hai.

`nxt` na ho to node `1` ko modte hi node `2` ka rasta mit jaata hai. `cur` aage nahi badh sakta. Baaki list us reference ke bina kho jaati hai. Teesre chakkar ke baad `prev` node `3` hota hai aur `cur` `null` ho kar loop rok deta hai. Teen naam teen alag jagah hain. Ek variable se kaam nahi chalta.
:::

:::qa
Naya head purana head kyun nahi rehta?
---
Purana head node `1` ko dikhata rehta hai. Reverse ke baad node `1` tail hai, uska `next` `null` hai. Wahan se print karoge to sirf `1` dikhega. Baaki nodes gayi nahi hain. Woh `3` se `2` aur `2` se `1` judi hain. Shuru ki jagah badal gayi hai.

Method `prev` return karta hai. Loop ke baad `prev` purani aakhri node pe hota hai, sample mein `3`. `main` us return ko `rev` mein rakhta hai aur teen lines wahin se padhta hai: `3`, `2`, `1`. Agar method purana head return kare, to links palat chuke hon tab bhi pehli line `1` ho aur agla next `null` ho. Return value galat ho to test ko reverse dikhta hi nahi.
:::

:::qa
Slow aur fast middle kaise nikalte hain?
---
Dono head se saath chalte hain. Har chakkar mein slow ek `next` leta hai aur fast do `next` leta hai. Fast jab aage nahi badh pata, tab tak slow ne lagbhag aadhe kadam liye hote hain. `1-2-3-4-5` mein fast pehle `3` pe jaata hai, phir `5` pe. Slow pehle `2` pe jaata hai, phir `3` pe. `3` beech hai, wahi print hota hai.

Fast ko bhi ek kadam de doge to slow uske saath end tak chala jaayega. Fast ko teen kadam de doge to ratio aadha nahi rahega. Ek aur do ka farq hi is trick ka hai. Dono ek hi loop mein update hote hain. Pehle poori list gin kar `length / 2` karna bhi sahi ho sakta hai, lekin woh do walk hai. Yeh ek walk hai.
:::

:::qa
fast.next.next crash se kaise bachta hai?
---
Do kadam tabhi lete hain jab `fast` khud null na ho aur `fast.next` bhi null na ho. `&&` pehli condition false hone pe doosri condition padhta hi nahi. Isliye null pe `.next` nahi chalta. Node `5` pe `fast` null nahi hai, lekin uska next null hai, isliye loop rukta hai aur `fast.next.next` likha nahi jaata.

Bina is check ke end ke paas doosra next crash karega. Sample mein fast `5` pe ruk kar bahar aa jaata hai, aur slow `3` pe bachta hai. Ek node ki list pe next turant null hota hai, loop nahi chalta, aur slow usi node pe rehta hai. Khali list is file mein hai hi nahi. `slow.value` tabhi safe hai jab slow ek asli node ho.
:::

:::qa
Even length ki list pe yahi middle code kya chunta hai?
---
`1-2-3-4` pe pehle chakkar slow ko `2` aur fast ko `3` pe le jaata hai. Doosra chakkar slow ko `3` pe le jaata hai aur fast ko end ke baad null pe. Loop rukta hai. Chaar nodes mein `2` aur `3` dono beech ke qareeb hain. Yeh code baad wala, `3`, chunta hai.

Is chapter ka program woh list print nahi karta. Woh `1-2-3-4-5` print karta hai, jisme ek hi beech `3` hai. Even list pe interview kabhi pehla beech maangta hai aur kabhi doosra. Jo code aapke saamne hai, woh doosra chunta hai, kyunki slow tab tak badhta rehta hai jab tak fast do kadam le sakta hai. Sample ka `3` is sawal se ulajhta nahi, kyunki paanch nodes mein teesri node hi beech hai.
:::

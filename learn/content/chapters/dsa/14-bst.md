---
title: BST
slug: bst
section: dsa
description: Insert, search, inorder, minimum, aur delete in a binary search tree.
tags: [bst, insert, search]
---

## Introduction

Pichhle chapter ka tree ek shape tha. 2, 1 se bada hote hue bhi 1 ke left pe latka tha. Walk chal gayi, lekin numbers ki line sorted nahi thi. BST us shape pe ek order rule lagata hai. Chhota key left mein jaata hai. Jo chhota nahi, woh right mein jaata hai. Is wade ke baad search poore tree ko har baar nahi ghumti. Woh ek raasta choose karti hai.

Is chapter mein do chhote trees hain, dono insert se bante hain. Pehla tree keys `5, 2, 8, 1` se banta hai. Inorder `1 2 5 8` hai. Search `8` true deta hai. Search `3` false deta hai. Doosra tree keys `7, 3, 9, 1` se banta hai. Sabse chhota key `1` hai. Root `7` hi rehta hai.

Is chapter mein teen sawal hain. Order rule left aur right ko kaise baantta hai? Insert aur search us rule pe neeche kaise chalte hain, aur missing key pe false kahan se aata hai? Inorder sorted kyun dikhta hai, aur minimum leftmost node pe kyun milta hai?

Do poori files hain. `BstDemo` insert, inorder, aur do search dikhata hai. `BstMin` doosre numbers pe minimum aur root ki value dikhata hai. Pehle kagaz pe nodes banao, phir output se milao. Helper class ka naam dono files mein alag hai, `BstNode` aur `BNode`, taaki ek folder mein dono compile ho saken.

Backend mein yahi idea index ka cousin hai. Chhota id left partition mein, bada id right partition mein. Interview mein BST ka pehla sawal bhi yahi hota hai: insert ke baad shape kya bani, aur search ne kaun sa raasta chhoda. Yahan ki `else` line barabar key ko right mein bhejti hai. Is chapter ke numbers sab alag hain, phir bhi woh line padhni hai.

## 1. The order rule

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: prices is tarah rakhta hai ki chhoti price left mein ho aur jo chhoti nahi woh right mein.
en: IRCTC stores prices so a smaller price sits to the left and a price that is not smaller sits to the right. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Price on the correct side
subtitle: Jaise IRCTC chhoti price ko left rakhe
nodes: Smaller | Price | Larger
captions: left tree | this node | right tree
pill: ok | rule
step: 1. Compare | Nayi price current price se chhoti hai ya nahi | focus: 0
step: 2. Place | Chhoti left jaati hai, jo chhoti nahi woh right | focus: 1
step: 3. Larger | "Price on the correct side" mein Larger aakhri stop hai, Price ke baad. Neeche likha "right tree" batata hai ki is stop pe kya dekhna hai: Larger ka matlab yahan right tree hai. | focus: 2
:::

### 1.1 Smaller goes left

:::steps
title: Smaller goes left
subtitle: Jaise Smaller goes left ko chhote example se trace karo
nodes: Smaller | goes | left
captions: shuru | check | result
pill: ok | trace
step: 1. Smaller | Har node pe wahi rule hota hai, sirf root pe nahi. | focus: 0
step: 2. goes | Jo key node ki value se chhota hai, woh left child ke tree mein jaayega. | focus: 1
step: 3. left | Jo left ke andar hai, uske apne children pe bhi yahi rule lagega. | focus: 2
:::

Har node pe wahi rule hota hai, sirf root pe nahi. Jo key node ki value se chhota hai, woh left child ke tree mein jaayega. Jo left ke andar hai, uske apne children pe bhi yahi rule lagega. Matlab left ka poora hissa current value se chhota rehta hai. Yeh wada toot jaaye to search ka raasta jhoot bolne lagta hai.

Pehli file ka pehla number 5 hai. Woh root ban jaata hai, kyunki tree khaali tha. Agle number 2 hai. 2, 5 se chhota hai, isliye 5 ka left banta hai. Ant ka number 1 hai. 1, 5 se chhota hai, isliye walk left mein 2 tak aati hai. 1, 2 se bhi chhota hai, isliye 2 ka left banta hai. Drawing yeh hai.

```text
      5
     / \
    2   8
   /
  1
```

8 abhi right mein hai. Uske baare mein agla subsection hai. Yahan left ka hissa dekho: 2 aur 1, dono 5 se chhote hain. 1, 2 se chhota hai, isliye woh 2 ke left mein hai. Koi bada number left mein chhup kar nahi baitha. Pichhle chapter ka 2-left-of-1 wala shape is rule ko todta hai. Us shape pe aap "chhota hai to left" keh kar search nahi chala sakte.

Socho ek reception. Desk pe 5 likha hai. Jo token 5 se chhota hai, use left corridor bhej dete hain. Corridor ke andar ek aur desk ho sakta hai. 2 wali desk 1 ko aur left bhejti hai. Aap har desk pe sirf ek comparison karte ho. Poori building ki list nahi padhte.

### 1.2 Bigger goes right

Jo key current value se chhota nahi hai, woh right mein jaata hai. `insert` aur `search` dono mein condition `v < n.value` hai. True ho to left. `else` ho to right. Barabar key bhi `else` mein padti hai, kyunki barabar chhota nahi hota. Is chapter ke samples mein do keys barabar hain hi nahi. Phir bhi code padhte waqt yeh jaan lo: duplicate aaye to woh right ki taraf jayega.

8, 5 se bada hai, isliye 5 ka right banta hai. 8 ka koi child nahi. Doosri file mein 9, 7 se bada hai, isliye 7 ka right banta hai. 3, 7 se chhota hai, isliye left. 1, 3 se bhi chhota hai, isliye 3 ka left. Doosri drawing yeh hai.

```text
      7
     / \
    3   9
   /
  1
```

Root pehle insert se banta hai aur baad ke insert use hataate nahi. Pehli file mein pehla number 5 hai, isliye root 5 rehta hai. Doosri file mein pehla number 7 hai, isliye root 7 rehta hai. Agar aap wahi keys ulta order mein daalo, `1` phir `2` phir `5` phir `8`, to root 1 ban jayega aur baaki sab right ki ek lambi lagi ban jayegi. Inorder phir bhi `1 2 5 8` rahega. Shape order pe depend karti hai. Sorted line keys ke set pe depend karti hai.

> Yaad rakho: chhota key left jaata hai. Jo chhota nahi, woh right jaata hai. Rule har node pe hai, sirf root pe nahi. Pehla insert root ban kar rehta hai.

Yeh rule heap ka rule nahi hai. Heap agle chapter mein aayega. Wahan parent children se chhota hota hai, lekin left aur right aapas mein sorted hone zaroori nahi hote. BST mein left ka poora hissa chhota hota hai aur right ka poora hissa usse bada, is code mein barabar right ki taraf. Dono trees ko ek naam se mat bulao.

## 2. Insert and search

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek price dhoondhte waqt poori list na ghum kar left ya right raasta chun hai.
en: Uber searches for a price by choosing the left path or the right path instead of scanning every stored price. That is a public search idea, not a private Uber number. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Find one price
subtitle: Jaise Uber ek price left ya right se dhoondhe
nodes: Price | Left | Right
captions: compare | smaller | not smaller
pill: ok | search
step: 1. Insert | Null mile to wahan naya price node banta hai | focus: 0
step: 1. Search | Price mil jaaye to true, raasta khatam ho to false | focus: 0
step: 2. Left | "Find one price" mein Left Price aur Right ke beech hai. Neeche likha "smaller" batata hai ki is stop pe kya dekhna hai: Left ka matlab yahan smaller hai. | focus: 1
step: 3. Right | "Find one price" mein Right aakhri stop hai, Left ke baad. Neeche likha "not smaller" batata hai ki is stop pe kya dekhna hai: Right ka matlab yahan not smaller hai. | focus: 2
:::

### 2.1 Walk down

:::steps
title: Walk down
subtitle: Jaise Walk down ko chhote example se trace karo
nodes: insert | n | return new BstNode(v) | n.left = insert(n.left, v)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. insert | Insert ek walk hai jo null tak jaati hai, aur null ki jagah naya node bana deti hai. | focus: 0
step: 2. n | insert pehli line: agar n null hai to return new BstNode(v). | focus: 1
step: 3. return new BstNode(v) | Yahi naya key ka ghar hai. | focus: 2
step: 4. n.left = insert(n.left, v) | Agar node maujood hai aur value chhoti hai, to n.left = insert(n.left, v). | focus: 3
:::

Insert ek walk hai jo null tak jaati hai, aur null ki jagah naya node bana deti hai. `insert` pehli line: agar `n` null hai to `return new BstNode(v)`. Yahi naya key ka ghar hai. Agar node maujood hai aur value chhoti hai, to `n.left = insert(n.left, v)`. Badi ya barabar ho to `n.right = insert(n.right, v)`. Ant mein method `n` return karti hai, wahi node jis pe woh call aayi thi.

Return isliye zaroori hai kyunki parent ko link chahiye. Jab left null tha, recursive call ne naya node return kiya, aur `n.left = ...` ne use pakad liya. Jab left pehle se bhara tha, recursive call ne wahi purana child return kiya, aur assignment ne wahi link dubara likh di. Root ka koi parent method ke andar nahi hai. `main` khud likhta hai `root = insert(root, v)`. Pehli call mein root null hota hai, isliye naya node root ban jaata hai. Baaki calls wahi root object return karti hain, kyunki walk root se neeche jaati hai aur `return n` root ko upar bhej deta hai.

`5, 2, 8, 1` ka walk alag se likho. `insert(null, 5)` naya node 5 deta hai. `insert(5, 2)` left null dekhta hai aur 2 ko left bana deta hai. `insert(5, 8)` right null dekhta hai aur 8 ko right bana deta hai. `insert(5, 1)` left pe 2 tak jaata hai, phir 2 ka left null dekh kar 1 bana deta hai. Char calls, char nodes. Koi array shift nahi. Koi poori list scan nahi.

Search bhi neeche chalti hai, lekin naya node nahi banati. Null mile to false. Value mil jaaye to true. Chhoti ho to left ka result return. Warna right ka result return. `search(root, 8)` root 5 pe 8 ko chhota nahi paati, right jaati hai, 8 milta hai, true. Woh 2 aur 1 ko dekhti hi nahi. Order rule ke bina yeh shortcut galat hota, kyunki bada number left mein chhupa ho sakta tha. Yahan rule hai, isliye shortcut sahi hai.

### 2.2 A missing key

`search(root, 3)` bhi root 5 se shuru hoti hai. 3, 5 se chhota hai, isliye left, node 2. 3, 2 se chhota nahi, isliye right. 2 ka right null hai. Method false return karti hai. 1 is walk mein aaya hi nahi, kyunki 1, 2 ke left mein hai aur 3 left ki taraf nahi gaya. 8 bhi nahi aaya. Missing key poore tree ka failure nahi hai. Woh ek raaste ka ant hai.

False ek normal jawab hai. Exception nahi. Key gayab hai, program girta nahi. `BstDemo` teesri line yahi false print karta hai. Agar aap null pe `n.value` padhoge to wahan gir jaayega. Search ki pehli line null ko false bana kar return kar deti hai, isliye value padhi hi nahi jaati.

Jo key mil gayi, uske neeche search nahi jaati. `v == n.value` pe true turant return hota hai. Is sample mein 8 leaf hai, isliye "neeche" waala sawal dikhta nahi. Socho 5 ko search karo. Root pe hi true mil jayega. Left ka 2 aur right ka 8 dekhe hi nahi jaayenge. Woh sahi hai, kyunki value mil chuki.

Neeche pehli file hai. Loop `5, 2, 8, 1` insert karta hai. Phir inorder ek line mein. Phir do search.

```java BstDemo.java run
class BstNode {
    int value;
    BstNode left, right;
    BstNode(int value) { this.value = value; }
}
public class BstDemo {
    static BstNode insert(BstNode n, int v) {
        if (n == null) return new BstNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static boolean search(BstNode n, int v) {
        if (n == null) return false;
        if (n.value == v) return true;
        if (v < n.value) return search(n.left, v);
        return search(n.right, v);
    }
    static void inorder(BstNode n, StringBuilder sb) {
        if (n == null) return;
        inorder(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        inorder(n.right, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        BstNode root = null;
        int[] values = {5, 2, 8, 1};
        for (int v : values) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        inorder(root, sb);
        System.out.println(sb);
        System.out.println(search(root, 8));
        System.out.println(search(root, 3));
    }
}
```

**Expected output**

```output
1 2 5 8
true
false
```

Pehli line inorder hai. Doosri line search 8 hai. Teesri line search 3 hai. `true` aur `false` `boolean` ka print hai, String nahi. Inorder ko agle section mein kholenge. Yahan itna dekho ki insert ke baad tree mein wahi char keys hain, aur search unmein se ek ko haan kehti hai aur ek bahar wale ko na.

## 3. Inorder and minimum

:::company
name: Google Maps
hi: Google Maps inorder walk se prices ko chhote se bade order mein padh hai. Sabse chhoti price leftmost node pe milti hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps reads stored prices from small to large with an inorder walk, and the smallest price would be the leftmost node. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Sorted prices
subtitle: Jaise Google Maps inorder se sorted prices dikhaye
nodes: Leftmost | Inorder | Root
captions: minimum | small to large | first insert
pill: ok | sorted
step: 2. Inorder | Pehle left, phir price, phir right | focus: 1
step: 2. Minimum | Left chalte raho jab tak aur left na bache | focus: 1
step: 1. Leftmost | "Sorted prices" mein Leftmost pehla stop hai, Inorder se pehle. Neeche likha "minimum" batata hai ki is stop pe kya dekhna hai: Leftmost ka matlab yahan minimum hai. | focus: 0
step: 3. Root | "Sorted prices" mein Root aakhri stop hai, Inorder ke baad. Neeche likha "first insert" batata hai ki is stop pe kya dekhna hai: Root ka matlab yahan first insert hai. | focus: 2
:::

### 3.1 Inorder is sorted

:::steps
title: Inorder is sorted
subtitle: Jaise Inorder is sorted ko chhote example se trace karo
nodes: 5 | inorder(5) | inorder(2) | inorder(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 5 | Inorder wahi walk hai jo pichhle chapter mein thi: pehle left, phir node, phir right. | focus: 0
step: 2. inorder(5) | BST pe yeh walk keys ko chhote se bade ki taraf likhti hai. | focus: 1
step: 3. inorder(2) | Left ka poora hissa pehle print hota hai, aur woh hissa current se chhota hai. | focus: 2
step: 4. inorder(1) | Phir right, jo current se bada hai. | focus: 3
:::

Inorder wahi walk hai jo pichhle chapter mein thi: pehle left, phir node, phir right. BST pe yeh walk keys ko chhote se bade ki taraf likhti hai. Wajah rule hai. Left ka poora hissa pehle print hota hai, aur woh hissa current se chhota hai. Phir current. Phir right, jo current se bada hai. Yahi baat har node pe lagti hai, isliye poori line sorted hoti hai.

`5` wale tree pe trace chhota hai. `inorder(5)` pehle left jaata hai. `inorder(2)` pehle left jaata hai. `inorder(1)` kuch left nahi dekhta, 1 likhta hai. Phir 2 likhta hai. 2 ka right null hai. Phir 5 likhta hai. Phir 8 likhta hai. Line `1 2 5 8`. Koi alag sort method nahi chali. Order insert ke rule se pehle hi tree mein pada hua tha. Walk ne use padh liya.

Agar tree BST na ho, yahi method sorted line nahi deti. Pichhle chapter mein `4 2 1 3` aaya tha. Method galat nahi thi. Tree ka wada alag tha. Interview mein jab koi kahe "inorder sorted hota hai", us sawal ka poora jawab yeh hai: BST pe hota hai, kyunki chhota left mein hai aur bada right mein.

`StringBuilder` ka space rule wahi hai. Pehli key se pehle space nahi. Keys ke beech ek space. Isliye output `1 2 5 8` hai, `1 2 5 8 ` nahi, aur na hi alag lines. Ek walk, ek line.

Shape badlo to bhi yahi keys yahi line dengi. `1, 2, 5, 8` insert order se tree ek right chain ban jayega: 1 ka right 2, 2 ka right 5, 5 ka right 8. Inorder phir bhi pehle left (null), phir node, phir right, isliye `1 2 5 8`. Search bhi sahi rahegi, lekin har search lambi chain pe neeche tak chalegi. BST hona sorted walk ka wada hai. Har search chhoti hogi, yeh alag wada hai, aur woh tab mazboot hota hai jab tree ek taraf ki chain na ban jaye. Is chapter ka sample root 5 ke saath thoda balanced dikhta hai. Woh ittefaq insert order ka hai. Code balance nahi karta.

### 3.2 Leftmost node

Minimum woh key hai jo sabse chhoti hai. Chhota hamesha left gaya, isliye sabse chhota key leftmost node pe hai. Right dekhne ki zaroorat nahi. `min` ek loop hai, recursion nahi. Jab tak `n.left` null na ho, `n = n.left`. Phir `n.value` return. Doosri file mein walk `7` se `3`, phir `3` se `1`, phir 1 ka left null. Return 1.

Loop ke andar `n` local variable hai. Use left pe shift karne se `main` ka `root` shift nahi hota. Java method ko reference ki copy deti hai. `n = n.left` us copy ko neeche le jaata hai. Root variable ab bhi 7 wale object ko pakde hai. Isliye doosri line `root.value` hai, aur woh 7 hai. Minimum 1 hai. Root 7 hai. Dono ek saath sach hain.

`min` khaali tree pe mat chalana. Agar `n` null ho to `n.left` padhte hi program gir jaayega. Is file ka `main` pehle `7, 3, 9, 1` insert karta hai, phir min bulata hai. Tree khaali nahi hota. Search khaali tree pe false de sakti hai, kyunki uski pehli line null handle karti hai. Min ki pehli line yeh maan ke chalti hai ki node maujood hai.

Sabse bada key rightmost node pe hoga, kyunki bada right jaata hai. Is file mein woh method nahi hai. Doosre tree pe woh 9 hota. Aap `while (n.right != null) n = n.right` soch sakte ho. Yahan print sirf minimum aur root ka hai.

```java BstMin.java run
class BNode {
    int value;
    BNode left, right;
    BNode(int value) { this.value = value; }
}
public class BstMin {
    static BNode insert(BNode n, int v) {
        if (n == null) return new BNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static int min(BNode n) {
        while (n.left != null) n = n.left;
        return n.value;
    }
    public static void main(String[] args) {
        // leftmost node is the smallest key
        BNode root = null;
        for (int v : new int[]{7, 3, 9, 1}) root = insert(root, v);
        System.out.println(min(root));
        System.out.println(root.value);
    }
}
```

**Expected output**

```output
1
7
```

Pehli line leftmost key hai. Doosri line root ki value hai. Insert order `7, 3, 9, 1` hai. 7 pehle aaya, isliye root 7 hai. 1 ant mein aaya, aur woh chhota tha, isliye woh left ke ant tak pahuncha. `min` ne use wahan se uthaya. Root ki line isliye hai taaki aap dekh sako: minimum dhoondhne se root badla nahi.

`BstDemo` ko `javac BstDemo.java` se compile karo, `BstMin` ko alag se. Dono `main` alag hain. Pehli file ki teesri line `false` missing key ka jawab hai. Doosri file ki pehli line maujood sabse chhote key ka jawab hai. False aur minimum ko ek sawal mat bana dena.

## 4. Delete

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: sorted price tree se ek band restaurant hata hai, aur baaki prices ka order na toote.
en: Zomato removes one closed restaurant from a price-sorted tree and keep the remaining prices in order. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Remove one key
subtitle: Jaise Zomato ek band restaurant ko sorted tree se hataye
nodes: Leaf 1 | Node 8 | Node 2 | Missing 4
captions: no child | successor 9 | successor 3 | still there
pill: ok | order holds
step: 1. Leaf | 1 ka koi child nahi, uski jagah null aa jaati hai | focus: 0
step: 2. Two children | 8 ki jagah right ka sabse chhota, 9, aa jaata hai | focus: 1
step: 3. One child | 2 ka left pehle hi hat chuka, isliye 3 upar aa jaata hai | focus: 2
step: 4. Missing | 4 tree mein hai hi nahi, line wahi rehti hai | focus: 3
:::

Insert aur search ke baad teesra kaam delete hai. Key hatani hai, aur jo nodes bachte hain unpe BST ka rule zinda rehna chahiye: chhota left, jo chhota nahi woh right. Teen shapes hain. Leaf, ek child, aur do children. Sample tree insert order `5, 2, 8, 1, 3, 7, 9` se banta hai.

```text
      5
   2     8
 1  3   7  9
```

Inorder shuru mein `1 2 3 5 7 8 9` hai. Delete ke baad bhi inorder sorted rehni chahiye. Wahi check hai ki rule toota nahi.

### 4.1 A leaf, and one child

:::steps
title: A leaf, and one child
subtitle: Jaise A leaf, and one child ko chhote example se trace karo
nodes: 1 | 2 | null | 2 3 5 7 8 9
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 | Leaf ka koi child nahi hota. | focus: 0
step: 2. 2 | Use hatane ka matlab uske parent ka left kar dena hai. | focus: 1
step: 3. null | Program pehle poori line print karta hai, phir delete karke doosri line. | focus: 2
step: 4. 2 3 5 7 8 9 | Ek child wale node pe bacha hua child upar aa jaata hai. | focus: 3
:::

Leaf ka koi child nahi hota. `1` leaf hai. Use hatane ka matlab uske parent `2` ka left `null` kar dena hai. Naya node nahi aata. Inorder `2 3 5 7 8 9` ho jaati hai. Program pehle poori line print karta hai, phir `1` delete karke doosri line.

Ek child wale node pe bacha hua child upar aa jaata hai. Is drawing mein `7` ka koi child nahi, woh leaf hai. Socho `7` ke right mein `9` hota aur left null hota, to `7` hatane pe `8` ka left seedha `9` ho jaata. Code yahi karta hai: left null ho to right return karo, right null ho to left return karo. Parent us return ko apni link mein rakh leta hai. Is sample ka pehla delete leaf hai, taaki line `2 3 5 7 8 9` seedhi dikhe.

`min` wali walk yahan kaam aati hai, lekin leaf case mein nahi. Leaf case sirf null return karta hai. Khaali tree pe delete null return karti hai. `main` us null ko root bana de to tree khatam. Is file ka root `5` ant tak zinda rehta hai, kyunki `5` delete nahi hota.

### 4.2 Two children, and a missing key

:::steps
title: Two children, and a missing key
subtitle: Jaise Two children, and a missing key ko chhote example se trace karo
nodes: 8 | 7 | 9 | 2 3 5 7 9
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 8 | Do children hon to node ko seedha null nahi kar sakte. | focus: 0
step: 2. 7 | Left aur right dono ko kahin lagana padega. | focus: 1
step: 3. 9 | Rule yeh hai: right subtree ka sabse chhota key, yaani inorder successor, is node ki value ki jagah aa jaata hai. | focus: 2
step: 4. 2 3 5 7 9 | Phir us successor ko right subtree se hata do. | focus: 3
:::

Do children hon to node ko seedha null nahi kar sakte. Left aur right dono ko kahin lagana padega. Rule yeh hai: right subtree ka sabse chhota key, yaani inorder successor, is node ki value ki jagah aa jaata hai. Phir us successor ko right subtree se hata do. Successor ka left hamesha null hota hai, kyunki woh leftmost hai. Isliye uski delete leaf wali ya ek-child wali hai. Do children wala case dobara nahi khulta.

`8` ke do children hain, `7` aur `9`. Right ka minimum `9` hai. `8` ki value `9` ban jaati hai, aur purana `9` leaf ki tarah hat jaata hai. `7` ab is naye `9` ka left rehta hai. Inorder `2 3 5 7 9` hai. `8` gayab hai. Program teesri line yahi hai.

Phir `2` hatao. `2` ke children `1` pehle hi hat chuka hai, isliye ab left null hai aur right `3` hai. Yeh ab ek-child case hai. Right `3` upar aa jaata hai. Inorder `3 5 7 9` hai. Agar `1` abhi hota, to `2` ke do children hote, successor `3` hota, `3` ki value `2` ki jagah aati, aur `3` ka node hat ta. Result ki line phir bhi `1 3 5 7 8 9` se `2` ke bina hoti. Successor hamesha agla sorted key hai, isliye inorder mein chhed nahi padta.

Akhri call `4` delete karti hai. `4` tree mein hai hi nahi. Walk `5` se left `3` pe jaati hai, `3` se right null pe girti hai, aur null return karti hai. Koi value nahi badalti. Chauthi aur paanchvi line same hain: `3 5 7 9`. Missing key exception nahi hai. Search ki tarah, na milna normal jawab hai.

Time tree ki height hai, `O(h)`. Balanced tree pe `h` lagbhag `log n` hai. Ek lambi chain pe `h` hai `n`, jaise insert order `1, 2, 3, 4`. Space recursion stack bhi `O(h)` hai. Yeh code tree ko balance nahi karta. Delete ke baad chain ban sakti hai. Interview mein `O(log n)` tabhi bolo jab balance ka wada ho, jaise ek balanced tree. Is file ka wada sirf BST order hai.

```java BstDelete.java run
class BNode {
    int value;
    BNode left, right;
    BNode(int value) { this.value = value; }
}
public class BstDelete {
    static BNode insert(BNode n, int v) {
        if (n == null) return new BNode(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static BNode minNode(BNode n) {
        while (n.left != null) n = n.left;
        return n;
    }
    static BNode delete(BNode n, int v) {
        if (n == null) return null;
        if (v < n.value) n.left = delete(n.left, v);
        else if (v > n.value) n.right = delete(n.right, v);
        else {
            if (n.left == null) return n.right;
            if (n.right == null) return n.left;
            BNode next = minNode(n.right);
            n.value = next.value;
            n.right = delete(n.right, next.value);
        }
        return n;
    }
    static void inorder(BNode n, StringBuilder sb) {
        if (n == null) return;
        inorder(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        inorder(n.right, sb);
    }
    static String line(BNode n) {
        StringBuilder sb = new StringBuilder();
        inorder(n, sb);
        return sb.toString();
    }
    public static void main(String[] args) {
        // delete a leaf, a two-child node, a one-child node, then a missing key
        BNode root = null;
        for (int v : new int[]{5, 2, 8, 1, 3, 7, 9}) root = insert(root, v);
        System.out.println(line(root));
        root = delete(root, 1);
        System.out.println(line(root));
        root = delete(root, 8);
        System.out.println(line(root));
        root = delete(root, 2);
        System.out.println(line(root));
        root = delete(root, 4);
        System.out.println(line(root));
    }
}
```

**Expected output**

```output
1 2 3 5 7 8 9
2 3 5 7 8 9
2 3 5 7 9
3 5 7 9
3 5 7 9
```

Barabar key is insert mein right jaati hai, kyunki `else` "chhota nahi" hai. Delete `v > n.value` se right jaati hai aur `v < n.value` se left. Barabar case hi node ko hatata hai. Is sample mein duplicate hai hi nahi. Do same keys hon to yeh code pehli milne wali ko hatayega, jo right wali chain mein ho sakti hai. Successor copy karte waqt value badalti hai, node ka object hamesha nahi. Parent ki link tab badalti hai jab leaf ya ek child return hota hai.

> Yaad rakho: leaf ki jagah null. Ek child upar aa jaata hai. Do children pe right ka minimum value copy hoti hai, phir woh successor delete hota hai. Missing key line nahi badalti. Time `O(h)`.

## Complexity

Search aur insert har step pe left ya right chunte hain. Steps height `h` hain. Time `O(h)`. Recursive space bhi `O(h)` hai. Balanced tree pe `h` lagbhag `log n` hai, isliye `O(log n)`. Insert order `1, 2, 3, 4` ek right chain banati hai, `h = n`, time `O(n)`. Yeh code balance nahi karta. Interview mein `O(log n)` tabhi bolo jab balance ka wada ho.

Inorder har node ek baar likhta hai, time `O(n)`, space `O(h)`. Minimum leftmost tak `O(h)` hai. Delete bhi `O(h)` hai: leaf null, ek child upar, do children pe successor copy. Missing key `4` line nahi badalti, walk phir bhi `O(h)`. Khali tree pe search false hai. Min khali tree pe crash hai, kyunki null ki value padhte ho. Duplicate is code mein right jaata hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Search | `O(h)` | `O(h)` | Balanced pe `O(log n)`, chain pe `O(n)`. Missing pe null, false. |
| Insert | `O(h)` | `O(h)` | Wahi walk, ant mein naya leaf. Pehla insert root hai. |
| Minimum | `O(h)` | `O(1)` | Leftmost. Khali tree pe mat chalana. |
| Inorder | `O(n)` | `O(h)` | Sorted line BST pe. Har node ek baar. |
| Delete | `O(h)` | `O(h)` | Teen cases. Successor right ka min hai. Missing key no-op. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/). Sirf parent se compare kam hai. Range chahiye. Equal keys is problem mein false hain.

:::answer
**Jawab:** `false`.

`5` ka left `1` hai aur right `4` hai. `4` ke left `3` aur right `6` hain. Parent-only check `3 < 4 < 6` dekh kar `4` ko theek maan sakta hai. Range `4` ko `5` se bada maangti hai, kyunki woh `5` ke right mein hai. `4 <= 5`, fail. Barabar key bhi `false` hai, strict range.

```java Dsa14I1.java run
public class Dsa14I1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static boolean ok(Node n, long lo, long hi) {
        if (n == null) return true;
        if (n.value <= lo || n.value >= hi) return false;
        return ok(n.left, lo, n.value) && ok(n.right, n.value, hi);
    }
    public static void main(String[] args) {
        // 4 sits in the right of 5 but 4 is not greater than 5
        Node root = new Node(5);
        root.left = new Node(1);
        root.right = new Node(4);
        root.right.left = new Node(3);
        root.right.right = new Node(6);
        System.out.println(ok(root, Long.MIN_VALUE, Long.MAX_VALUE));
    }
}
```

**Expected output**

```output
false
```

**Time and space:** Range walk `O(n)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree `true`. Ek node `true`. Barabar key `false`, `<=` aur `>=` use rokte hain. Sirf parent se compare `3` ko `5` ke right mein chhupa sakta hai.
:::

2. [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/). `O(h)`. Na mile to null. Khali tree null.

:::answer
**Jawab:** node `8` milta hai.

Insert `5, 2, 8, 1`. Root `5`. `8 > 5`, right. `8 == 8`, wahi node. Height jitne kadam, `O(h)`. `9` right of `8` pe `null` milta. Khali tree `null`.

```java Dsa14I2.java run
public class Dsa14I2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static Node search(Node n, int v) {
        if (n == null) return null;
        if (n.value == v) return n;
        if (v < n.value) return search(n.left, v);
        return search(n.right, v);
    }
    public static void main(String[] args) {
        // 8 is the right child of 5
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        Node found = search(root, 8);
        System.out.println(found == null ? "null" : found.value);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** Search `O(h)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree `null`. Missing key `null`, crash nahi. Ek node pe match usi pe, warna `null`. Chain pe `h = n`.
:::

3. [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/). `O(h)`. Duplicate ka rule problem padho. Yahan usually right ya ignore.

:::answer
**Jawab:** inorder `1 2 3 4 5 7`. `5` `7` ka left hai.

Tree `4`, left `2` (`1` aur `3`), right `7`. `5 > 4`, right. `5 < 7`, left `null` pe naya node. Inorder sorted rehti hai. `O(h)`. Barabar key is code mein right jaati hai, kyunki test `<` hai.

```java Dsa14I3.java run
public class Dsa14I3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // 5 is greater than 4 and smaller than 7, so it hangs left of 7
        Node root = null;
        for (int v : new int[]{4, 2, 7, 1, 3, 5}) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4 5 7
```

**Time and space:** Insert `O(h)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree pe naya node root ban jaata hai. Duplicate right jaata hai is `<` test se. Chain `1, 2, 3` pe `h = n`.
:::

4. [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/). Teen cases `O(h)`. Successor ya predecessor dono chalenge. Missing key root same rehta hai.

:::answer
**Jawab:** delete `3` ke baad inorder `2 4 5 6`.

Tree `5, 3, 6, 2, 4`. `3` ke do children hain, `2` aur `4`. Successor right ka minimum `4` hai. `3` ki value `4` ban jaati hai, purana leaf `4` hat-ta hai. Inorder `2 4 5 6`. Predecessor left ka max bhi chalega. Missing key root ko nahi chhed-ti. Teen cases `O(h)`.

```java Dsa14I4.java run
public class Dsa14I4 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static Node minNode(Node n) {
        while (n.left != null) n = n.left;
        return n;
    }
    static Node delete(Node n, int v) {
        if (n == null) return null;
        if (v < n.value) n.left = delete(n.left, v);
        else if (v > n.value) n.right = delete(n.right, v);
        else {
            if (n.left == null) return n.right;
            if (n.right == null) return n.left;
            Node next = minNode(n.right);
            n.value = next.value;
            n.right = delete(n.right, next.value);
        }
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // 3 has two children, so the successor 4 takes its place
        Node root = null;
        for (int v : new int[]{5, 3, 6, 2, 4}) root = insert(root, v);
        root = delete(root, 3);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
2 4 5 6
```

**Time and space:** Delete `O(h)` time hai aur stack `O(h)` space hai.

**Edges:** Leaf ki jagah `null`. Ek child upar aa jaata hai. Missing key line nahi badalti. Root delete ho to naya root return hota hai. Khali tree `null`.
:::

5. [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/). Inorder `O(h + k)` ruk sakta hai. Poora walk `O(n)`.

:::answer
**Jawab:** `k = 3` pe value `4` hai.

Tree `5, 3, 6, 2, 4`. Inorder `2, 3, 4, 5, 6`. Teesra `4` hai. Left khatam karke count badhao, `k` milte hi right mat jao. Rukna `O(h + k)` ho sakta hai. Poora walk `O(n)`.

```java Dsa14I5.java run
public class Dsa14I5 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static int seen;
    static int ans;
    static void walk(Node n, int k) {
        if (n == null || seen >= k) return;
        walk(n.left, k);
        if (seen >= k) return;
        seen++;
        if (seen == k) ans = n.value;
        if (seen < k) walk(n.right, k);
    }
    public static void main(String[] args) {
        // inorder is 2 3 4 5 6, so the third is 4
        Node root = null;
        for (int v : new int[]{5, 3, 6, 2, 4}) root = insert(root, v);
        walk(root, 3);
        System.out.println(ans);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Ruka hua inorder `O(h + k)` time ho sakta hai, stack `O(h)`. Poora walk `O(n)`.

**Edges:** `k = 1` leftmost hai. `k = n` rightmost hai. Khali tree pe koi answer nahi. Ek node `k = 1` wahi value hai.
:::

6. [Lowest Common Ancestor of a BST](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/). Split point `O(h)`. Dono left hon to left jao. Ek left ek right hon to yahi node.

:::answer
**Jawab:** `1` aur `8` ka ancestor `5` hai.

Tree `5`, left `2`, `2` ka left `1`, right `8`. `1 < 5` aur `8 > 5`. Split yahin hai. Dono left hote to left jaate. `O(h)`.

```java Dsa14I6.java run
public class Dsa14I6 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static int lca(Node n, int p, int q) {
        while (n != null) {
            if (p < n.value && q < n.value) n = n.left;
            else if (p > n.value && q > n.value) n = n.right;
            else return n.value;
        }
        return -1;
    }
    public static void main(String[] args) {
        // 1 and 8 split at the root 5
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        System.out.println(lca(root, 1, 8));
    }
}
```

**Expected output**

```output
5
```

**Time and space:** Split walk `O(h)` time aur `O(1)` extra space hai is loop mein.

**Edges:** Ek node khud ancestor ho sakta hai, jaise `1` aur `2` ka jawab `2`. Khali tree pe loop nahi chalti. Dono same node pe wahi node. Chain pe `h = n`.
:::

7. [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/). Beech ko root banao. Time `O(n)`, height `O(log n)`.

:::answer
**Jawab:** root `0` hai. Inorder `-10 -3 0 5 9`.

Array `-10, -3, 0, 5, 9`. Beech index `2`, value `0`, root. Left `-10, -3` ka beech `-3`, uska left `-10`. Right `5, 9` ka beech `9`, uska left `5`. Har element ek node, `O(n)`. Height `O(log n)`, kyunki har baar aadha array bachta hai.

```java Dsa14I7.java run
public class Dsa14I7 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node build(int[] a, int lo, int hi) {
        if (lo > hi) return null;
        int mid = (lo + hi) / 2;
        Node n = new Node(a[mid]);
        n.left = build(a, lo, mid - 1);
        n.right = build(a, mid + 1, hi);
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // the middle value 0 becomes the root
        int[] a = {-10, -3, 0, 5, 9};
        Node root = build(a, 0, a.length - 1);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(root.value);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
0
-10 -3 0 5 9
```

**Time and space:** Build `O(n)` time hai, stack `O(log n)`, height `O(log n)`.

**Edges:** Khali array `null`. Ek element wahi root, height `1` node. Do elements pe pehla left ya right mid ke hisaab se. Sorted na ho to yeh BST ka wada toot jaata hai.
:::
## Summary

- **1. The order rule.** Har node pe wahi rule hota hai, sirf root pe nahi.
- **2. Insert and search.** Insert ek walk hai jo null tak jaati hai, aur null ki jagah naya node bana deti hai.
- **3. Inorder and minimum.** Inorder wahi walk hai jo pichhle chapter mein thi: pehle left, phir node, phir right.
- **4. Delete.** Insert aur search ke baad teesra kaam delete hai.
- chhota key left jaata hai. Jo chhota nahi, woh right jaata hai. Rule har node pe hai, sirf root pe nahi. Pehla insert root ban kar rehta hai.
- leaf ki jagah null. Ek child upar aa jaata hai. Do children pe right ka minimum value copy hoti hai, phir woh successor delete hota hai. Missing key line nahi badalti. Time `O(h)`.
## Practice Questions

1. `5, 2, 8, 1` insert ke baad 8 kis node ka child hai, aur kyun?

:::answer
**Jawab:** `8` node `5` ka right child hai. `8 > 5`, aur `5` ka right khali tha.

Insert `5` root banata hai. `2 < 5`, left. `8 > 5`, right. `1 < 5`, left `2` pe, `1 < 2`, `2` ka left. `8` kisi aur ke neeche nahi jaata.

```java Dsa14Q1.java run
public class Dsa14Q1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 8 is greater than the root 5, so it becomes the right child
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        System.out.println(root.value);
        System.out.println(root.right.value);
    }
}
```

**Expected output**

```output
5
8
```

**Time and space:** Char inserts `O(h)` each hain. Is chhote tree pe space `O(1)` extra hai recursion ke ilawa nodes ke.

**Edges:** Khali tree pe pehla number root hai. Ek number ka koi child nahi. Duplicate `8` is code mein usi `8` ke right jaata hai.
:::

2. Search 3 false deta hai. Walk kaun se nodes ko dekhti hai, aur kahan rukti hai?

:::answer
**Jawab:** `false`. Walk `5` phir `2` dekhti hai, aur `2` ke right `null` pe rukti hai.

`3 < 5`, left `2`. `3 > 2`, right. `2` ka right `null` hai, search `false` return karti hai. `8` aur `1` is walk mein nahi aate.

```java Dsa14Q2.java run
public class Dsa14Q2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 3 goes left of 5, right of 2, then the child is null
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        Node n = root;
        StringBuilder seen = new StringBuilder();
        int target = 3;
        boolean found = false;
        while (n != null) {
            if (seen.length() > 0) seen.append(' ');
            seen.append(n.value);
            if (n.value == target) { found = true; break; }
            n = target < n.value ? n.left : n.right;
        }
        System.out.println(found);
        System.out.println(seen);
    }
}
```

**Expected output**

```output
false
5 2
```

**Time and space:** Search `O(h)` time aur `O(1)` extra space is loop mein.

**Edges:** Khali tree pe walk shuru nahi hoti, `false`. Ek node `5` pe `3` seedha `null` pe girta hai. `2` milta to `true` hota, yahan `3` missing hai.
:::

3. Search 5 true kis node pe milta hai? Kya walk 1 tak jaati hai?

:::answer
**Jawab:** `true` root `5` pe milta hai. Walk `1` tak nahi jaati.

Pehli line `n.value == 5` match hai. Left call hoti hi nahi. `1` left ke left mein pada rehta hai.

```java Dsa14Q3.java run
public class Dsa14Q3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // 5 matches the root, so the left child 1 is never visited
        Node root = null;
        for (int v : new int[]{5, 2, 8, 1}) root = insert(root, v);
        boolean reachedOne = false;
        Node n = root;
        boolean found = false;
        while (n != null) {
            if (n.value == 1) reachedOne = true;
            if (n.value == 5) { found = true; break; }
            n = 5 < n.value ? n.left : n.right;
        }
        System.out.println(found);
        System.out.println(reachedOne);
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Match root pe `O(1)` time hai. Worst search `O(h)` hai.

**Edges:** Khali tree `false`, `1` hai hi nahi. Sirf node `5` ho to bhi `true`, left `null`. `1` dhoondoge to walk `5` aur `2` se `1` tak jaati hai.
:::

4. Agar insert order `1, 2, 5, 8` ho, to root kaun hoga, aur inorder kya hoga?

:::answer
**Jawab:** root `1` hai. Inorder `1 2 5 8` hai.

Pehla insert root rehta hai. `2 > 1` right. `5 > 2` right. `8 > 5` right. Shape ek right chain hai. Inorder phir bhi chhote se bada hai, kyunki har left `null` hai aur node right se pehle likha jaata hai.

```java Dsa14Q4.java run
public class Dsa14Q4 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // first insert stays the root, inorder is still sorted
        Node root = null;
        for (int v : new int[]{1, 2, 5, 8}) root = insert(root, v);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(root.value);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1
1 2 5 8
```

**Time and space:** Chain pe har insert `O(h)` hai aur `h = n`. Inorder `O(n)` time, stack `O(n)`.

**Edges:** Ek insert pe root wahi hai, inorder wahi number. Ulta order `8, 5, 2, 1` root `8` banata hai, inorder phir bhi `1 2 5 8`. Khali array pe root `null`.
:::

5. `BstMin` ki pehli line 1 kyun hai jab root 7 hai?

:::answer
**Jawab:** pehli line `1` hai kyunki leftmost `1` hai. Root `7` rehta hai, min use badalta nahi.

Insert `7, 3, 9, 1`. `7` root. `3` left. `1` `3` ka left. `min` left chalta hai jab tak left `null` na ho. Return `1`. `n = n.left` local copy hai, `root.value` `7` rehta hai.

```java Dsa14Q5.java run
public class Dsa14Q5 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static int min(Node n) {
        while (n.left != null) n = n.left;
        return n.value;
    }
    public static void main(String[] args) {
        // leftmost key is 1, and the root variable stays 7
        Node root = null;
        for (int v : new int[]{7, 3, 9, 1}) root = insert(root, v);
        System.out.println(min(root));
        System.out.println(root.value);
    }
}
```

**Expected output**

```output
1
7
```

**Time and space:** Left walk `O(h)` time aur `O(1)` extra space hai.

**Edges:** Ek node pe min wahi root hai. Khali tree pe `n.left` crash hai, `min` null pe mat chalana. Right chain pe min root hi hai, left `null`.
:::

6. Is code mein barabar key left jayegi ya right? Kaun si line yeh faisla karti hai?

:::answer
**Jawab:** barabar key right jaati hai. Faisla `if (v < n.value)` hai. Barabar `<` nahi hai, isliye `else` right hai.

Pehla `5` root. Doosra `5` chhota nahi, right child `5`. Left `null` rehta hai.

```java Dsa14Q6.java run
public class Dsa14Q6 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    public static void main(String[] args) {
        // v < node goes left, so an equal key takes the else branch
        Node root = insert(null, 5);
        root = insert(root, 5);
        System.out.println(root.left == null);
        System.out.println(root.right.value);
    }
}
```

**Expected output**

```output
true
5
```

**Time and space:** Do inserts `O(h)` time aur `O(h)` stack hain.

**Edges:** Ek key pe left aur right dono `null`. `4` left jaata hai, `6` right. Validate BST barabar ko `false` maanti hai, yeh insert use right mein rakh deta hai.
:::

7. Inorder BST pe sorted kyun hota hai, jab pichhle chapter mein sorted nahi tha?

:::answer
**Jawab:** BST inorder `1 2 5 8` sorted hai. Pichhle chapter ka tree inorder `4 2 1 3` sorted nahi, kyunki chhota left ka wada nahi tha.

BST pe left hissa current se chhota pehle likha jaata hai, phir node, phir bada right. Wahi method bina BST ke `4` ko `1` se pehle likh deti hai. Method galat nahi thi. Tree ka rule alag tha.

```java Dsa14Q7.java run
public class Dsa14Q7 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.value) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // the same inorder walk is sorted only when smaller keys sit on the left
        Node bst = null;
        for (int v : new int[]{5, 2, 8, 1}) bst = insert(bst, v);
        Node plain = new Node(1);
        plain.left = new Node(2);
        plain.right = new Node(3);
        plain.left.left = new Node(4);
        StringBuilder a = new StringBuilder();
        StringBuilder b = new StringBuilder();
        in(bst, a);
        in(plain, b);
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1 2 5 8
4 2 1 3
```

**Time and space:** Dono walks `O(n)` time hain aur stack `O(h)` space hai.

**Edges:** Khali tree khali line, sorted kehne ko kuch nahi. Ek node dono trees mein sorted hai. BST chain bhi inorder sorted rakhti hai, height `n` ho sakti hai.
:::

## Assignment

Kagaz pe BST banao. Insert order `4, 2, 6, 5` rakho. Har number pe rule lagao: chhota left, jo chhota nahi woh right. Phir inorder likho, search 5 ka jawab likho, search 3 ka jawab likho, aur minimum likho. Root kaun rehta hai, woh alag se likho. Uske baad `BstDemo` ke array ko is order pe badal ke chalao aur apni kagaz se milao. Minimum ke liye wahi tree `BstMin` wale loop se bhi bana sakte ho.

Inorder `2 4 5 6` hona chahiye. Search 5 true hona chahiye, kyunki 5, 4 se bada hai aur 6 se chhota hai, isliye 6 ke left mein baithta hai. Search 3 false hona chahiye: 4 se chhota, isliye 2 pe jao, 3 wahan se bada hai, aur 2 ka right null hai. Minimum 2 hai, kyunki leftmost wahi hai. Root 4 rehta hai, kyunki 4 pehle insert hua tha. Agar koi link ulta ban gaya, to agli search poore tree ko scan karegi aur phir bhi yahi code galat raasta chun sakta hai. Rule har node pe check karo, sirf root pe nahi.

## Q&A

:::qa
BST ka order rule kya kehta hai?
---
Har node pe, usse chhota key left ke tree mein hota hai. Jo key chhoti nahi, woh right ke tree mein hoti hai. Yahi baat root pe bhi lagi hoti hai aur har child pe bhi. Sirf root ke left ko chhota rakh dena kaafi nahi, agar us left ke andar koi bada key galat seat pe baith jaye.

Is code mein comparison `v < n.value` hai. True left hai. `else` right hai. Barabar key right jaati hai. Is chapter ke dono samples mein duplicate hai hi nahi, isliye output duplicate se nahi banta. Rule padhoge to `else` ko "bada" mat keh dena. Woh "chhota nahi" hai.
:::

:::qa
Missing key pe search exception kyun nahi deti?
---
Search null tak pahunch kar false return karti hai. Null ka matlab us raaste pe aur node nahi. Key gayab hai, yeh ek normal jawab hai. `BstDemo` mein 3 isi tarah false banata hai: 5 se left, 2 se right, aur wahan null. Program `n.value` us null pe padhta hi nahi.

Exception tab aati agar null check na ho. Is method ki pehli line wahi check hai. Interview mein false ko "error" mat kehna. Caller ko haan ya na chahiye tha, aur na mil gaya. Alag baat hai agar tree khaali ho aur koi min jaise method null pe value padhne chali jaye. Search aur min ka null behaviour is chapter mein same nahi hai.
:::

:::qa
Inorder BST pe sorted kyun hota hai?
---
Inorder pehle left ka poora hissa likhta hai, phir node, phir right. BST mein left ka hissa current se chhota hota hai aur right ka hissa current se bada. Har node pe yahi order hai, isliye chhote keys pehle likhe jaate hain aur bade baad mein. `5, 2, 8, 1` ki line `1 2 5 8` isi wajah se hai. Koi `sort` call nahi hai.

Bina order rule ke yahi method sirf "left, node, right" likhti hai. Pichhle chapter ki line sorted nahi thi, kyunki wahan bada number left mein baith sakta tha. Sorted hona walk ka jaadu nahi hai. Sorted hona tree ke wade ka nateeja hai.
:::

:::qa
Minimum leftmost node pe kyun milta hai?
---
Chhota key hamesha left gaya. Isliye sabse chhota key us raaste ke ant pe hai jahan aur left possible nahi. `min` wahi karti hai: jab tak left null na ho, left pe jao, phir value return karo. Right child is loop mein aata hi nahi. Doosre sample mein walk 7 se 3, phir 1 pe rukti hai.

Root is walk se badalta nahi. Method ke andar `n = n.left` local reference ko neeche le jaata hai. `main` ka `root` 7 pe hi rehta hai. Isliye output ki doosri line 7 hai. Minimum dhoondhna aur root ko minimum bana dena, yeh do alag kaam hain. Yeh file sirf pehla kaam karti hai.
:::

:::qa
Pehla insert root kyun bana rehta hai?
---
Khaali tree pe insert null dekhta hai aur naya node return karta hai. `main` use root mein rakh leta hai. Agla insert usi node se walk shuru karta hai aur neeche kahin naya child lagata hai. Method ant mein wahi node return karti hai jis pe call aayi thi, isliye root wahi object rehta hai. `5` pehle aaya to root 5 hai. `7` pehle aaya to root 7 hai.

Keys ka set same ho aur order badle, to root badal sakta hai. `1, 2, 5, 8` ka root 1 hoga, aur tree ek right chain hogi. Inorder phir bhi `1 2 5 8` rahega, kyunki sorted line shape se nahi, order rule se aati hai. Search sahi rahegi, lekin chain pe lambi ho sakti hai. Yeh code tree ko balance nahi karta.
:::

:::qa
BST aur pichhle chapter ka binary tree ek hi cheez kyun nahi?
---
Binary tree har node ko do children tak ki ijazat deta hai. BST us ijazat ke upar order ka wada rakhta hai. Pichhla tree binary tha, BST nahi tha, kyunki 2 uske root 1 ke left mein tha jabki 2 bada tha. Us pe preorder aur level order chal sakte hain. "Chhota hai to left jao" wala search nahi chal sakta.

Is chapter ki dono files wahi left aur right fields rakhti hain. Naya hissa comparison hai, aur naya hissa yeh hai ki inorder ab sorted padhta hai. Jab koi drawing dikhe, pehle yeh poochho: kya har node ka left chhota hai aur right bada? Haan ho to BST wali baatein lagu karo. Na ho to use sirf tree ki tarah padho.
:::

---
title: Trees
slug: trees
section: dsa
description: Preorder, inorder, and level order on one small binary tree.
tags: [tree, traversal, bfs]
---

## Introduction

Abhishek, ab tak aapne numbers ko line mein rakha hoga. Array ek line hai. Queue bhi ek line hai. Tree ka shape alag hai. Ek node upar hota hai. Uske neeche children hote hain. Har child khud ek chhota tree ho sakta hai. Is chapter ka tree jaan boojh kar chhota hai, taaki aap chaaron nodes ko ungli se trace kar sako.

Shape yeh hai. Root ki value 1 hai. 1 ka left child 2 hai aur right child 3 hai. 2 ka left child 4 hai. 2 ke right mein koi child nahi. 3 ke neeche koi child nahi. 4 ke neeche bhi koi child nahi. Chaar nodes, teen links. Koi cycle nahi. Neeche se upar wapas aane wala edge is drawing mein nahi hai.

Is chapter mein teen sawal hain. Binary tree mein root aur children ka matlab kya hai, aur null ka matlab khaali seat kyun hai? Depth-first walk mein preorder aur inorder ka print order alag kyun hota hai? Level order ek queue se level ko left se right kaise padhta hai?

Do poori files hain. `TreeWalks` preorder aur inorder dono ek-ek line mein print karta hai. `LevelOrder` wahi tree queue se padhta hai. Dono ko compile karke chalao. Output neeche likha hai. Pehle kagaz pe tree banao, phir program se milao.

Backend mein folder ka tree, comment ka reply tree, aur office ka reporting tree isi idea ke cousin hain. Interview ka pehla tree sawal bhi yahi hota hai: is node pe kya karna hai, left kab jaana hai, right kab jaana hai. Yahan ki null check baad mein `NullPointerException` se bachati hai.

## 1. A binary tree

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: category tree ek root se left branch aur right branch mein ja hai.
en: Swiggy keeps a category tree with one root, a left branch, and a right branch. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Category tree
subtitle: Jaise Swiggy ek category ko root, left, aur right se rakhe
nodes: Root | Left | Right
captions: top category | one branch | other branch
pill: ok | tree
step: 1. Root | Sabse upar wali category, iska koi parent nahi | focus: 0
step: 2. Two children | Left aur right, ya khaali null | focus: 1
step: 3. Right | "Category tree" mein Right aakhri stop hai, Left ke baad. Neeche likha "other branch" batata hai ki is stop pe kya dekhna hai: Right ka matlab yahan other branch hai. | focus: 2
:::

### 1.1 Root and children

:::steps
title: Root and children
subtitle: Jaise Root and children ko chhote example se trace karo
nodes: TreeNode | value | left | right
captions: shuru | check | result | edge
pill: ok | trace
step: 1. TreeNode | Binary tree mein har node ke paas ek value hoti hai, aur zyada se zyada do children: left aur right. | focus: 0
step: 2. value | Teen children is shape mein allowed nahi. | focus: 1
step: 3. left | Zero children bhi allowed hain. | focus: 2
step: 4. right | Jiske zero children hain, use leaf keh sakte ho. | focus: 3
:::

Binary tree mein har node ke paas ek value hoti hai, aur zyada se zyada do children: left aur right. Binary yahin se aaya. Teen children is shape mein allowed nahi. Ek child allowed hai. Zero children bhi allowed hain. Jiske zero children hain, use leaf keh sakte ho. Is tree mein 4 leaf hai, aur 3 bhi leaf hai.

Root 1 hai. Root ka parent nahi hota. Baaki har node ka ek parent hota hai. 2 aur 3 dono ka parent 1 hai. 4 ka parent 2 hai. 4 tak jaane ka raasta seedha hai: 1 se 2, phir 2 se 4. 4 aur 3 ke beech koi seedha link nahi. 3 ke paas se 4 tak jaane ke liye wapas 1 pe aana padta, phir 2 pe. Walk methods parent ki taraf nahi jaati. Woh sirf left aur right follow karti hain. Wapas lautna call ke return se hota hai.

Socho ek chhoti team. 1 lead hai. 2 aur 3 seedha 1 ko report karte hain. 4 sirf 2 ko report karta hai. 3 ke neeche koi junior nahi. Yeh org chart hi is chapter ka tree hai. Meeting mein aap "poori left team" pooch sakte ho, ya "jo log lead se ek step door hain" pooch sakte ho. Dono sawal alag walks banenge. Pehla sawal depth-first hai. Doosra sawal level order hai.

`TreeNode` ek chhoti class hai. `value` number hai. `left` aur `right` doosre nodes ka reference hain. Constructor sirf value set karta hai. Left aur right shuru mein null rehte hain, kyunki Java object ke reference field ko null se shuru karti hai jab aap use assign na karo. `main` baad mein links lagata hai: `root.left = new TreeNode(2)`, phir `root.right = new TreeNode(3)`, phir `root.left.left = new TreeNode(4)`.

```text
      1
     / \
    2   3
   /
  4
```

Yeh drawing aankh ke liye hai. Program in slashes ko nahi padhta. Program objects ke references padhta hai. File ka naam `TreeWalks.java` hai, kyunki public class `TreeWalks` hai. `TreeNode` public nahi hai. Woh isi file mein helper class hai. Doosri file mein helper ka naam `TNode` hai, taaki ek hi folder mein dono files ek saath compile ho saken. Shape dono jagah same hai.

List se farak yahan pakdo. Linked list mein agla node ek hota hai, aksar `next` ke naam se. Tree mein agla ek nahi hota. Left ek raasta hai, right doosra raasta hai. Dono khali ho sakte hain. Dono bhare ho sakte hain. Is tree mein 1 ke dono bhare hain, 2 ka sirf left bhara hai, 3 aur 4 ke dono khali hain.

### 1.2 Null means no child

Null ka matlab hai reference kisi node ko point nahi karta. 2 ka right null hai. Iska matlab "right child ki value zero hai" mat lena. Zero ek asli node ho sakta hai, jiski value 0 ho. Null ka matlab hai woh seat khaali hai. Is tree mein zero value hai hi nahi. Khaali seats hain: 2 ka right, 3 ka left, 3 ka right, 4 ka left, 4 ka right.

Walk likhte waqt pehli line yahi hoti hai. Agar node null hai to return. Aap null ki value nahi padh sakte. Aap null ka left nahi padh sakte. Padhoge to program `NullPointerException` pe gir jayega. Dono depth-first methods `if (n == null) return;` se shuru hoti hain. Level order null ko queue mein daalta hi nahi, isliye queue se nikla hua node hamesha asli hota hai.

Socho building ka kamra. Room 2 ke right side pe koi darwaza nahi. Aap diwaar pe knock karke andar ka naam nahi poochte. Aap seedha wapas mud jaate ho. Null check wahi mudna hai. Print mein woh khaali darwaze dikhte nahi. Output mein sirf 1, 2, 3, aur 4 aate hain.

> Yaad rakho: null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khaali reference hai. Walk null pe return karti hai, null ko print nahi karti.

Is baat ko abhi chhota mat samajhna. Aage BST, heap, aur graph mein bhi "yahan koi node nahi" ka signal aayega. Kabhi null, kabhi `-1`, kabhi ek bahut bada number. Signal alag hoga. Matlab same family ka hai: abhi yahan koi asli cheez nahi. Is chapter mein signal null hai.

## 2. Depth-first walks

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: category tree ek branch ko poora padh kar phir doosri branch shuru karta hai.
en: Netflix finishes one category branch before it starts the next branch. That is a depth-first walk, not a private Netflix number. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Depth-first categories
subtitle: Jaise Netflix pehle ek poori branch khatam kare
nodes: Category | Left branch | Right branch
captions: current | finish this | then the other
pill: ok | order
step: 1. Preorder | Pehle category, phir left, phir right | focus: 0
step: 2. Inorder | Pehle left, phir category, phir right | focus: 1
step: 3. Right branch | "Depth-first categories" mein Right branch aakhri stop hai, Left branch ke baad. Neeche likha "then the other" batata hai ki is stop pe kya dekhna hai: Right branch ka matlab yahan then the other hai. | focus: 2
:::

### 2.1 Preorder

:::steps
title: Preorder
subtitle: Jaise Preorder ko chhote example se trace karo
nodes: pre | StringBuilder | pre(n.left, sb) | pre(n.right, sb)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. pre | Depth-first ka matlab hai ek raaste pe neeche tak jao, ant aane ke baad hi doosra raasta shuru karo. | focus: 0
step: 2. StringBuilder | Preorder ka order teen kadam ka hai. | focus: 1
step: 3. pre(n.left, sb) | Pehle current node ki value likho. | focus: 2
step: 4. pre(n.right, sb) | Phir left ka poora hissa. | focus: 3
:::

Depth-first ka matlab hai ek raaste pe neeche tak jao, ant aane ke baad hi doosra raasta shuru karo. Preorder ka order teen kadam ka hai. Pehle current node ki value likho. Phir left ka poora hissa. Phir right ka poora hissa. Left ka hissa tabhi khatam maana jaata hai jab uske andar ke left aur right bhi khatam ho chuke hon.

`pre` method yahi karti hai. Null pe return. Warna value ko `StringBuilder` mein daalti hai. Agar builder mein pehle se text hai to value se pehle ek space. Phir `pre(n.left, sb)`. Phir `pre(n.right, sb)`. Method khud ko call karti hai. Yeh recursion hai. Chhote tree pe darne wali baat nahi. Base case null hai. Null pe method aur aage call nahi karti.

Is tree pe ungli rakh kar chalo.

`pre(1)` value 1 likhta hai, phir left pe jaata hai. `pre(2)` value 2 likhta hai, phir left pe jaata hai. `pre(4)` value 4 likhta hai. 4 ka left null hai, woh call turant laut aati hai. 4 ka right bhi null hai, woh bhi turant laut aati hai. Ab 2 ka right null hai, woh call bhi laut aati hai. Phir `pre(3)` value 3 likhta hai. 3 ke dono children null hain. Line ban gayi: `1 2 4 3`.

Root pehle aaya, kyunki preorder node ko children se pehle likhta hai. 4, 3 se pehle aaya, kyunki 4 left ke raaste mein pada, aur left poora khatam hone se pehle right shuru nahi hota. 2, 4 se pehle aaya, kyunki 2, 4 ka parent hai aur preorder parent ko pehle likhta hai. Call stack yahan plate ki tarah hai. `pre(1)` ke upar `pre(2)`, uske upar `pre(4)`. 4 return hota hai to plate hatt ti hai, aur 2 apna right try karta hai.

Space ka rule output ko saaf rakhta hai. Pehli value se pehle space nahi, kyunki builder ki length tab zero hoti hai. Do values ke beech ek space. Aakhri value ke baad space nahi, kyunki space value se pehle lagta hai, baad mein nahi. Agar har value ka alag `println` hota to har number nayi line pe aata. Yahan ek walk ek line hai, isliye builder mein jod kar ek baar print hota hai. `StringBuilder` `java.lang` mein hai, isliye is file mein import nahi hai.

### 2.2 Inorder

Inorder ka order badla hua hai. Pehle left ka poora hissa. Phir current node. Phir right ka poora hissa. `in` method pehle `in(n.left, sb)` call karti hai. Value uske baad append hoti hai. Phir right. Null check wahi pehli line hai. Bina uske left ke ant pe program gir jaayega.

Wahi tree, doosra order.

`in(1)` pehle left pe jaata hai. 1 abhi print nahi hota. `in(2)` bhi pehle left pe jaata hai. `in(4)` ka left null hai, phir 4 print hota hai, phir right null. Ab control 2 pe laut ta hai aur 2 print hota hai. 2 ka right null hai. Ab control 1 pe laut ta hai aur 1 print hota hai. Phir `in(3)` 3 print karta hai. Line: `4 2 1 3`.

4 is baar sabse pehle hai, kyunki woh leftmost leaf hai aur inorder left ko node se pehle likhta hai. 1 beech mein hai, kyunki uska left hissa pehle khatam hua. 3 ant mein hai, kyunki woh right mein hai. Parent "beech" mein tab aata hai jab left khatam ho chuka ho aur right abhi baaki ho.

Yeh numbers sorted line nahi hain. `4 2 1 3` badhta hua order nahi hai. Is tree pe "chhota left mein rahega" wala rule hai hi nahi. 2, jo 1 se bada hai, phir bhi 1 ke left pe latka hai. Inorder yahan sirf walk ka naam hai: left, node, right. Agle chapter mein BST yeh walk sorted isliye banegi kyunki wahan insert ka rule hi aisa hoga. Is file ko sorted print mat samajhna.

Ek teesra depth-first order bhi hota hai, postorder: pehle left, phir right, phir node. Is file mein woh method nahi hai. Is tree pe woh line `4 2 3 1` hoti. Node tab likhta hai jab dono children khatam ho chuke hon. Yahan hum preorder aur inorder pe rukte hain, kyunki wahi do methods code mein hain.

Neeche poori file hai. `main` tree banata hai, do alag builders banata hai, `pre` chalaata hai, `in` chalaata hai, phir do lines print karta hai. Dono walks ek dusre ka builder nahi chhedte.

```java TreeWalks.java run
class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
}
public class TreeWalks {
    static void pre(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        pre(n.left, sb);
        pre(n.right, sb);
    }
    static void in(TreeNode n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // lesson sample
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        StringBuilder pre = new StringBuilder();
        StringBuilder in = new StringBuilder();
        pre(root, pre);
        in(root, in);
        System.out.println(pre);
        System.out.println(in);
    }
}
```

**Expected output**

```output
1 2 4 3
4 2 1 3
```

Pehli line preorder hai. Doosri line inorder hai. Terminal pe `javac TreeWalks.java` ke baad `java TreeWalks` chalao. Class ka naam likho, `.java` run ke time mat likho. Agar doosri line pehle aa jaye, to `main` mein call ka order dekhna: pehle `pre`, phir `in`.

## 3. Level order

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: category tree ek level ke saare groups pehle dikha hai, phir agla level.
en: IRCTC shows every category on one level before the next level. That uses a queue, and it is not a private IRCTC number. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: One level at a time
subtitle: Jaise IRCTC ek level ke groups saath dikhaye
nodes: Root | Near | Deeper
captions: first | children | next level
pill: ok | queue
step: 1. Queue | Jo pehle line mein aaya, woh pehle nikalta hai | focus: 0
step: 2. Left then right | 2 pehle, 3 uske baad, 4 aur baad mein | focus: 1
step: 3. Deeper | "One level at a time" mein Deeper aakhri stop hai, Near ke baad. Neeche likha "next level" batata hai ki is stop pe kya dekhna hai: Deeper ka matlab yahan next level hai. | focus: 2
:::

### 3.1 A queue

:::steps
title: A queue
subtitle: Jaise A queue ko chhote example se trace karo
nodes: ArrayDeque | add | addLast | removeFirst
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ArrayDeque | Level order depth-first nahi hai. | focus: 0
step: 2. add | Yeh level ke hisaab se chalta hai. | focus: 1
step: 3. addLast | Level un nodes ki line hai jo root se same steps door hain. | focus: 2
step: 4. removeFirst | Sawal yeh hai: pehle paas wale nodes, phir door wale, aur ek level ke andar left se right. | focus: 3
:::

Level order depth-first nahi hai. Yeh level ke hisaab se chalta hai. Level un nodes ki line hai jo root se same steps door hain. Level 0 pe sirf 1 hai. Level 1 pe 2 aur 3 hain. Level 2 pe sirf 4 hai. Sawal yeh hai: pehle paas wale nodes, phir door wale, aur ek level ke andar left se right.

Queue ek line hai. Jo pehle line mein aaya, woh pehle nikalta hai. `ArrayDeque` yahan queue ki tarah use ho raha hai. `add` peeche lagata hai. `addLast` bhi peeche lagata hai. `removeFirst` aage se nikalta hai. Stack ulta karta: jo baad mein aaya, woh pehle nikalta. Level order ko stack nahi chahiye, kyunki humein purane level ko naye level se pehle khatam karna hai. Jo node pehle mila, use pehle likhna hai.

`LevelOrder` shuru mein queue mein sirf root daalta hai. Loop tab tak chalta hai jab tak queue khaali na ho. Har baar aage se ek node nikalta hai, uski value likhta hai, phir uske left ko peeche lagata hai agar left null na ho, phir right ko. Null child queue mein jaata hi nahi. Isliye level order ke loop ke andar `n.value` safe hai. Node queue mein tabhi aaya tha jab woh asli node tha.

Import is file mein dikhai dega. `ArrayDeque` aur `Deque` `java.util` mein hain. `StringBuilder` phir se bina import ke milta hai. `Deque` type hai, `ArrayDeque` us type ka ek implementation hai. Aap queue ko `add` aur `removeFirst` se chala rahe ho. Andar array grow ho sakta hai. Char nodes ke liye woh detail matter nahi karti.

Depth-first methods ko alag queue ki zaroorat nahi thi, kyunki recursion ka call stack "abhi is gali mein hoon" yaad rakhta hai. Level order ko wahi yaad queue mein chahiye, kyunki hum ek gali mein ant tak nahi jaate. Hum ek level ko chhod kar agle pe tab jaate hain jab poora current level nikal chuka ho. Queue woh waiting line hai.

### 3.2 Left then right

:::steps
title: Left then right
subtitle: Jaise Left then right ko chhote example se trace karo
nodes: 1 2 3 4 | 1 3 2 4 | sb.length() > 0 | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1 2 3 4 | Left pehle, right baad mein. | focus: 0
step: 2. 1 3 2 4 | Yahi wajah hai ki 2, 3 se pehle print hota hai. | focus: 1
step: 3. sb.length() > 0 | 4 gehra hai, lekin woh queue mein 3 ke peeche lagta hai. | focus: 2
step: 4. 1 | Jab 2 process hota hai, 3 pehle se line mein khada hota hai. | focus: 3
:::

Left pehle, right baad mein. Yahi wajah hai ki 2, 3 se pehle print hota hai. 4 gehra hai, lekin woh queue mein 3 ke peeche lagta hai. Jab 2 process hota hai, 3 pehle se line mein khada hota hai. 4 uske peeche judta hai. Isliye 3, 4 se pehle print hota hai. Preorder mein ulta tha: 4, 3 se pehle, kyunki wahan poori left gali pehle khatam hoti hai. Dono walks sahi hain. Dono alag sawal poochte hain.

Shuru mein queue mein 1 hai. Uske baad yeh trace hai.

| Step | Jo nikla | Jo print hua | Jo peeche laga |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 2, phir 3 |
| 2 | 2 | 2 | 4 |
| 3 | 3 | 3 | koi child nahi |
| 4 | 4 | 4 | koi child nahi |

Step 3 pe 3 ke dono children null hain, isliye queue mein nayi entry nahi judti. Step 2 pe judi hui 4 tab tak peeche wait karti hai. Ant mein line `1 2 3 4` hai. Teen level ek hi line mein aa gaye, beech mein level ka alag marker nahi hai. Is chapter ko sirf visit order chahiye. Level ka number alag se print nahi hota.

Agar left aur right ka order ulat do, matlab pehle right queue mein jaaye, phir left, to line `1 3 2 4` banegi. 1 ke baad pehle 3 niklega, phir 2, aur 4 tab judega jab 2 niklega. Code aisa nahi karta. Code pehle left check karta hai, phir right. Interview mein yeh order bolna padta hai, kyunki "level order" akela left-to-right ka wada hai jab aap left pehle daalte ho.

`sb.length() > 0` wahi space rule hai jo preorder mein tha. Pehli value `1` bina space ke likhi jaati hai. Baaki values se pehle ek space. Output ki ek hi line hai.

```java LevelOrder.java run
import java.util.ArrayDeque;
import java.util.Deque;
class TNode {
    int value;
    TNode left, right;
    TNode(int value) { this.value = value; }
}
public class LevelOrder {
    public static void main(String[] args) {
        // lesson sample
        TNode root = new TNode(1);
        root.left = new TNode(2);
        root.right = new TNode(3);
        root.left.left = new TNode(4);
        Deque<TNode> q = new ArrayDeque<>();
        q.add(root);
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            TNode n = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.left != null) q.addLast(n.left);
            if (n.right != null) q.addLast(n.right);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4
```

`q.add(root)` pehli entry hai. `ArrayDeque` mein `add` tail pe lagta hai, `addLast` ki tarah. Loop ke andar children ke liye code `addLast` likhta hai. Dono is program mein peeche hi rakhte hain. `removeFirst` hamesha sabse purani entry nikalta hai. Is chhote tree mein queue kabhi do se zyada nodes nahi pakadti: kabhi `2` aur `3`, kabhi `3` aur `4`. Badi file mein queue ek poore level jitni badi ho sakti hai. Yahan level 1 ki lambai 2 hai.

Compile `javac LevelOrder.java` se hoga, run `java LevelOrder` se. Pehli file ka output do lines tha. Is file ka output ek line hai. Dono ko ek dusre ke upar mat rakh dena. `1 2 4 3` depth-first preorder hai. `1 2 3 4` level order hai. Farak sirf 4 aur 3 ki jagah ka hai, aur wahi farak is chapter ka sabak hai.

## Complexity

Chaar nodes wale tree pe preorder, inorder, aur level order har node ko ek baar likhte hain. Time `O(n)` hai. `n` nodes hain to `n` values chhupti nahi. Null child pe method turant return karti hai. Woh null calls nodes se zyada ho sakti hain, phir bhi `O(n)` hi rehti hain, kyunki har node ke do child links hain.

Space walk pe depend karta hai. Preorder aur inorder recursion stack tree ki height `h` hai. Balanced tree pe `h` lagbhag `log n` hai. Ek lambi chain pe `h = n`, stack `O(n)`. Level order queue us level ki width rakhti hai. Poora level bhara ho to width `O(n)` ho sakti hai. Khali tree pe teeno walks khali line deti hain. Ek root pe teeno ek hi number likhte hain.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Preorder / inorder | `O(n)` | `O(h)` | Har node ek baar. Stack height jitni. Chain pe `O(n)`. |
| Level order | `O(n)` | `O(w)` | Queue current level rakhti hai. `w` width hai, worst `O(n)`. |
| Null checks | `O(n)` | `O(1)` | Do links per node. Alag se nahi ginte as a bigger class. |
| Empty tree or one root | `O(1)` | `O(1)` | Khali line, ya ek number. Loop practically nahi chalti. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/). Recursive `O(n)` time `O(h)` space. Khali tree khali list.

:::answer
**Jawab:** `4 2 1 3`.

Tree `1` ke left `2`, right `3`, aur `2` ke left `4`. Inorder pehle left, phir node, phir right. `1` se left `2`. `2` se left `4`. `4` ka left `null`, return. `4` likho. `2` likho. `2` ka right `null`. `1` likho. Phir `3`. Khali tree khali line. Recursive `O(n)` time, stack height `O(h)`.

```java Dsa13I1.java run
public class Dsa13I1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // left, node, right on 1 with left 2 and right 3, and 4 under 2
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
4 2 1 3
```

**Time and space:** Walk `O(n)` time hai aur recursion stack `O(h)` space hai.

**Edges:** Khali tree khali line. Ek root sirf woh number. Skewed chain pe `h = n`, stack `O(n)`. Null child print nahi hota.
:::

2. [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/). DFS `O(n)`. Khali tree depth `0`. Ek node depth `1`.

:::answer
**Jawab:** depth `3` hai.

`null` ki depth `0`. `4` leaf hai, `1 + 0`. `2` ki depth `1 + 1 = 2`, kyunki left `4` gehra hai. `3` ki depth `1`. Root `1 + max(2, 1) = 3`. Raasta `1-2-4` teen nodes hai. DFS har node ek baar, `O(n)`.

```java Dsa13I2.java run
public class Dsa13I2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static int depth(Node n) {
        if (n == null) return 0;
        int left = depth(n.left);
        int right = depth(n.right);
        return 1 + Math.max(left, right);
    }
    public static void main(String[] args) {
        // the deepest path is 1-2-4, three nodes
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        System.out.println(depth(root));
    }
}
```

**Expected output**

```output
3
```

**Time and space:** DFS `O(n)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree `0`. Ek node `1`. Doosra child gehra ho to `max` wahi leta hai. Negative value depth nahi badalti, depth nodes gin-ti hai.
:::

3. [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/). BFS `O(n)` time `O(w)` space. Levels alag lists hon.

:::answer
**Jawab:** teen lines `1`, `2 3`, aur `4`.

Queue pehle `1`. Level ka size `1`, `1` nikalta hai, peeche `2` phir `3`. Agle level ka size `2`. `2` nikalta hai aur `4` peeche lagta hai. `3` ke bachche nahi. Aakhri level sirf `4`. Levels alag lists hain. BFS `O(n)` time, queue width `O(w)`.

```java Dsa13I3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa13I3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // each queue size is one level, printed on its own line
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        Deque<Node> q = new ArrayDeque<>();
        q.add(root);
        while (!q.isEmpty()) {
            int size = q.size();
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < size; i++) {
                Node n = q.removeFirst();
                if (sb.length() > 0) sb.append(' ');
                sb.append(n.value);
                if (n.left != null) q.addLast(n.left);
                if (n.right != null) q.addLast(n.right);
            }
            System.out.println(sb);
        }
    }
}
```

**Expected output**

```output
1
2 3
4
```

**Time and space:** BFS `O(n)` time hai aur queue `O(w)` space hai.

**Edges:** Khali tree pe queue shuru hi nahi hoti. Ek node ek line. Null child queue mein nahi jaata. Poora level bhara ho to `w` `O(n)` ho sakta hai.
:::

4. [Same Tree](https://leetcode.com/problems/same-tree/). Dono ek saath `O(n)`. Null aur value dono match hone chahiye.

:::answer
**Jawab:** `true`.

Dono trees `1`, left `2` with left `4`, right `3`. Dono null hon to match. Ek null ho to `false`. Values `1`, `2`, `4`, `3` dono taraf same hain. Walk dono ko saath le jaati hai, `O(n)`.

```java Dsa13I4.java run
public class Dsa13I4 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static Node sample() {
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        return root;
    }
    static boolean same(Node a, Node b) {
        if (a == null && b == null) return true;
        if (a == null || b == null) return false;
        return a.value == b.value && same(a.left, b.left) && same(a.right, b.right);
    }
    public static void main(String[] args) {
        // both null and the value have to match at every step
        System.out.println(same(sample(), sample()));
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Saath ki walk `O(n)` time hai aur stack `O(h)` space hai.

**Edges:** Dono khali `true`. Ek khali `false`. Value `1` vs `2` `false`, chahe shape same ho. Extra child ek taraf `false`.
:::

5. [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/). Har node ek baar `O(n)`. Khali tree null rehta hai.

:::answer
**Jawab:** preorder `1 3 2 4`.

`1` ke left aur right badal jaate hain: left `3`, right `2`. `2` ka left `4` right ban jaata hai. Preorder pehle `1`, phir naya left `3`, phir `2`, phir `4`. Har node ek baar, `O(n)`. Khali tree `null` rehta hai.

```java Dsa13I5.java run
public class Dsa13I5 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static void invert(Node n) {
        if (n == null) return;
        Node tmp = n.left;
        n.left = n.right;
        n.right = tmp;
        invert(n.left);
        invert(n.right);
    }
    static void pre(Node n, StringBuilder sb) {
        if (n == null) return;
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        pre(n.left, sb);
        pre(n.right, sb);
    }
    public static void main(String[] args) {
        // swap children, then read preorder
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        invert(root);
        StringBuilder sb = new StringBuilder();
        pre(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 3 2 4
```

**Time and space:** Har node ek baar, `O(n)` time, stack `O(h)` space.

**Edges:** Khali tree `null`. Ek node wahi rehti hai. Leaf ka swap kuch nahi badalta. Do baar invert purani shape wapas laata hai.
:::

6. [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/). Har node pe height `O(n)` total, agar height dobara se na nikalo. Edge count node count se alag hai.

:::answer
**Jawab:** diameter `3` edges hai.

`null` height `0`. `4` height `1`. `2` height `2`. `3` height `1`. Root pe left height `2` aur right height `1`, jod `3`. Wahi path `4-2-1-3` ki teen edges hain. Chaar nodes hain, edges teen. Height har node pe ek baar, total `O(n)`. Har node se height dobara nikaaloge to `O(n^2)` ho sakta hai.

```java Dsa13I6.java run
public class Dsa13I6 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static int best;
    static int height(Node n) {
        if (n == null) return 0;
        int left = height(n.left);
        int right = height(n.right);
        if (left + right > best) best = left + right;
        return 1 + Math.max(left, right);
    }
    public static void main(String[] args) {
        // edges through a node are left height plus right height
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        best = 0;
        height(root);
        System.out.println(best);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** Ek height walk `O(n)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree `0`. Ek node `0` edges. Ek lambi chain pe diameter edges `n - 1` hain, node count nahi. Height dobara se nikaalna bill badha deta hai.
:::

7. [Path Sum](https://leetcode.com/problems/path-sum/). DFS `O(n)`. Leaf pe hi target check karo. Negative values ho sakti hain.

:::answer
**Jawab:** `true`. Path `1-2-4` ka sum `7` hai.

Target `7`. Root `1` ke baad bacha `6`. `2` ke baad bacha `4`. `4` leaf hai aur bacha `0`, match. `3` leaf hai, `7 - 1 - 3 = 3`, match nahi. Beech ke node pe target mat maano, `1-2` sum `3` leaf nahi hai. DFS `O(n)`. Negative value bache hue sum ko badha sakti hai, isliye early stop sirf leaf pe hai.

```java Dsa13I7.java run
public class Dsa13I7 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static boolean path(Node n, int left) {
        if (n == null) return false;
        left -= n.value;
        if (n.left == null && n.right == null) return left == 0;
        return path(n.left, left) || path(n.right, left);
    }
    public static void main(String[] args) {
        // only a leaf may accept the remaining target
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        System.out.println(path(root, 7));
    }
}
```

**Expected output**

```output
true
```

**Time and space:** DFS `O(n)` time hai aur stack `O(h)` space hai.

**Edges:** Khali tree `false`. Ek node target ke barabar ho to `true`. Target `3` is tree pe `false` hai, `1+2` leaf nahi. Negative node sum ko upar le ja sakti hai, phir bhi leaf tak chalo.
:::
## Summary

- **1. A binary tree.** Binary tree mein har node ke paas ek value hoti hai, aur zyada se zyada do children: left aur right.
- **2. Depth-first walks.** Depth-first ka matlab hai ek raaste pe neeche tak jao, ant aane ke baad hi doosra raasta shuru karo.
- **3. Level order.** Level un nodes ki line hai jo root se same steps door hain.
- null ka matlab koi child nahi. Zero ek number ho sakta hai. Null ek khaali reference hai. Walk null pe return karti hai, null ko print nahi karti.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Is tree ka root kaun hai, aur 4 ka parent kaun hai?

:::answer
**Jawab:** root `1` hai. `4` ka parent `2` hai.

`1` ka left `2` hai aur right `3`. `2` ka left `4` hai. `4` ke upar seedha `2` hai. Root ka parent nahi hai.

```java Dsa13Q1.java run
public class Dsa13Q1 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // 1 is the root, and 4 hangs from 2
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        System.out.println(root.value);
        System.out.println(root.left.value);
        System.out.println(root.left.left.value);
    }
}
```

**Expected output**

```output
1
2
4
```

**Time and space:** Teen links `O(1)` time aur `O(1)` space hain.

**Edges:** Khali tree ka root `null` hai, parent nahi. Ek node khud root hai, uska child nahi. `4` ka child `null` hai, woh kisi ka parent nahi is drawing mein.
:::

2. 2 ka right child null hai. Null aur value 0 mein farak kya hai?

:::answer
**Jawab:** `2` ka right `null` hai, koi node nahi. Value `0` ek asli node hai, reference khali nahi.

`null` ka matlab seat khali hai. `new Node(0)` ka value `0` hai aur object maujood hai. Dono ko ek mat samjho. Walk `null` pe return karti hai. Value `0` print ho sakti hai.

```java Dsa13Q2.java run
public class Dsa13Q2 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // null is an empty seat, 0 is a real node value
        Node two = new Node(2);
        Node zero = new Node(0);
        System.out.println(two.right == null);
        System.out.println(zero.value);
        System.out.println(zero == null);
    }
}
```

**Expected output**

```output
true
0
false
```

**Time and space:** Do nodes `O(1)` time aur `O(1)` space hain.

**Edges:** Khali tree ka head `null` hai, value `0` nahi. Ek node value `0` depth `1` hai. `null.value` padhna crash hai, `0` padhna safe hai.
:::

3. Preorder `1 2 4 3` kyun hai? 4, 3 se pehle kyun aata hai?

:::answer
**Jawab:** preorder `1 2 4 3` hai. `4` `3` se pehle aata hai kyunki poori left gali pehle khatam hoti hai.

Pehle node `1`. Phir left `2`. Phir `2` ka left `4`. `4` ke bachche `null`. Tab right `3` shuru hota hai. `3` level pe `2` ke barabar hai, par preorder level nahi dekhta.

```java Dsa13Q3.java run
public class Dsa13Q3 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static void pre(Node n, StringBuilder sb) {
        if (n == null) return;
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        pre(n.left, sb);
        pre(n.right, sb);
    }
    public static void main(String[] args) {
        // finish the whole left path before the right child of the root
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        StringBuilder sb = new StringBuilder();
        pre(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 4 3
```

**Time and space:** Preorder `O(n)` time aur stack `O(h)` space hai.

**Edges:** Khali tree khali line. Ek node sirf woh number. `4` ka right `null` ho to walk return karti hai, `3` uske baad aata hai.
:::

4. Inorder mein 4 sabse pehle kyun print hota hai?

:::answer
**Jawab:** `4` pehle print hota hai kyunki woh leftmost node hai. Inorder left ko node se pehle likhta hai.

`1` se pehle left `2`. `2` se pehle left `4`. `4` ka left `null`, isliye pehli value `4` hai. Phir `2`, phir `1`, phir `3`. Line `4 2 1 3`.

```java Dsa13Q4.java run
public class Dsa13Q4 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    static void in(Node n, StringBuilder sb) {
        if (n == null) return;
        in(n.left, sb);
        if (sb.length() > 0) sb.append(' ');
        sb.append(n.value);
        in(n.right, sb);
    }
    public static void main(String[] args) {
        // the leftmost node is written before every ancestor
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        StringBuilder sb = new StringBuilder();
        in(root, sb);
        System.out.println(sb);
    }
}
```

**Expected output**

```output
4 2 1 3
```

**Time and space:** Inorder `O(n)` time aur stack `O(h)` space hai.

**Edges:** Khali tree pe pehli value nahi. Ek node pe wahi pehli value hai. Left `null` ho to node khud pehle aata hai, jaise `3`.
:::

5. Level order mein 3, 4 se pehle kyun aata hai?

:::answer
**Jawab:** `3` `4` se pehle aata hai kyunki `3` queue mein `4` se pehle hai. Line `1 2 3 4`.

`1` nikalta hai aur peeche `2`, phir `3` lagata hai. `2` nikalta hai aur `4` ko `3` ke peeche lagata hai. `3` pehle se line mein khada hai, isliye `4` se pehle nikalta hai. Preorder mein `4` pehle tha. Yahan level pehle khatam hota hai.

```java Dsa13Q5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa13Q5 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // 3 is queued before 4, so 3 is printed first
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        Deque<Node> q = new ArrayDeque<>();
        q.add(root);
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            Node n = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.left != null) q.addLast(n.left);
            if (n.right != null) q.addLast(n.right);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 2 3 4
```

**Time and space:** Level order `O(n)` time aur queue `O(w)` space hai.

**Edges:** Khali tree pe line khali. Ek node pe `3` aur `4` hain hi nahi. `3` ke bachche `null` hon to queue mein nayi entry nahi judti.
:::

6. `if (n == null) return;` hata den to `pre` kis jagah gir sakta hai?

:::answer
**Jawab:** `pre` `2` ke right `null` pe gir sakta hai. `n.value` `NullPointerException` deta hai.

Check hataoge to null child pe method rukti nahi. `2` ka right `null` hai. Us reference pe `.value` padhte hi crash. `4` ke left aur right, aur `3` ke dono bachche, wahi jagah hain. Khali tree pe root hi `null` hai, pehli line girti hai.

```java Dsa13Q6.java run
public class Dsa13Q6 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // the right of 2 is null, and reading value there throws
        Node two = new Node(2);
        two.left = new Node(4);
        Node missing = two.right;
        try {
            int ignored = missing.value;
            System.out.println(ignored);
        } catch (NullPointerException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

**Expected output**

```output
NullPointerException
```

**Time and space:** Ek null read `O(1)` time hai. Asli walk `O(n)` time hai jab null pe return ho.

**Edges:** Khali tree pe pehli call hi girti hai. Ek node ke dono bachche `null` hain, unpe bhi girti hai. Check wapas lagao to `null` print nahi hota aur crash nahi hota.
:::

7. Queue mein left se pehle right daaloge to level order ki line kya banegi?

:::answer
**Jawab:** line `1 3 2 4` banegi.

`1` pehle right `3` lagata hai, phir left `2`. `3` pehle nikalta hai, uske bachche nahi. `2` baad mein nikalta hai aur `4` peeche lagata hai. `4` aakhri hai. Left-pehle wala order `1 2 3 4` tha. Yahan ek level ke andar right pehle hai.

```java Dsa13Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa13Q7 {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }
    public static void main(String[] args) {
        // right child enters the queue before the left child
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        Deque<Node> q = new ArrayDeque<>();
        q.add(root);
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            Node n = q.removeFirst();
            if (sb.length() > 0) sb.append(' ');
            sb.append(n.value);
            if (n.right != null) q.addLast(n.right);
            if (n.left != null) q.addLast(n.left);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 3 2 4
```

**Time and space:** Walk `O(n)` time aur queue `O(w)` space hai.

**Edges:** Khali tree pe line khali. Ek node pe order badalne se line nahi badalti. `3` ka koi child nahi, isliye `2` ke baad seedha `4` aata hai.
:::

## Assignment

Kagaz pe ek naya binary tree banao. Root 10 ho. 10 ka left 20 ho aur right 30 ho. 30 ka left 40 ho. 20 ke koi child na ho. 40 ke koi child na ho. Is shape ka preorder, inorder, aur level order khud likho, program se pehle. Phir `TreeWalks` aur `LevelOrder` ki values ko is naye shape pe badal ke chalao. Teen outputs ko apni kagaz se milao.

Preorder mein pehle 10 aana chahiye, phir left ka 20, phir right side: 30 aur uske left ka 40. Matlab line `10 20 30 40`. Inorder left ko pehle likhta hai, isliye 20 pehle aayega, phir 10, phir 30 se pehle 40, phir 30. Matlab `20 10 40 30`. Level order `10 20 30 40` hona chahiye, kyunki 20 aur 30 ek hi level pe hain aur 40 agle level pe unke peeche wait karta hai. Agar koi line alag aaye, to us walk ka order wapas ungli se trace karo. Null child ko print mat hone dena, aur space sirf do numbers ke beech rakhna.

## Q&A

:::qa
Binary tree aur ek simple linked list mein farak kya hai?
---
Linked list mein har node ke aage ek hi agla node hota hai. Tree mein har node ke paas do seats hain, left aur right. Dono seats khali ho sakti hain. Is chapter mein 1 ke dono seats bhari hain, 2 ki sirf left seat bhari hai. Isliye walk ko har node pe do raaste dekhne padte hain, ek nahi.

List ko aage badhte jao to ek hi order milta hai. Tree mein order aapke rule se banta hai. Preorder pehle node likhta hai. Inorder left ke baad node likhta hai. Level order queue se paas wale nodes pehle likhta hai. Data same ho sakta hai. Print phir bhi alag hota hai.
:::

:::qa
Preorder aur inorder ka print order alag kyun hota hai?
---
Dono methods same tree pe chalti hain aur same null check rakhti hain. Farak sirf value likhne ki jagah ka hai. `pre` value pehle likhti hai, phir left, phir right. `in` pehle left ko poora chalaati hai, phir value likhti hai, phir right. Isliye 1 preorder ki shuruaat hai aur inorder ke beech mein aata hai.

4 preorder mein 2 ke baad aata hai, kyunki parent pehle likha jaata hai. Inorder mein 4, 2 se pehle aata hai, kyunki left pehle khatam hota hai. 3 dono mein ant ke paas hai, kyunki woh right mein hai aur right sabse baad shuru hota hai. Code ki do methods ko ek saath padho. Sirf output yaad mat karo.
:::

:::qa
Level order ke liye queue kyun use hoti hai?
---
Level order ko pehle woh nodes chahiye jo root ke paas hain, baad mein woh jo door hain. Queue wahi order rakhti hai. Root pehle line mein aata hai, isliye pehle nikalta hai. Uske children peeche lagte hain, isliye agle level mein aate hain. Jo child baad mein laga, woh apne parent ke siblings ke baad nikalta hai. 4 isliye 3 ke baad aata hai.

Recursion ka stack depth-first ke liye kaafi tha, kyunki wahan hum ek raaste mein neeche jaate hain. Level order ek raaste mein nahi atakta. Woh level ko side se complete karta hai. Stack se yahi kaam karoge to baad wala node pehle nikal aayega, aur level toot jayega. Is file mein `removeFirst` aur `addLast` wahi line sambhalte hain.
:::

:::qa
Null child ko print kyun nahi karte?
---
Null koi node nahi hai. Uske paas value nahi hai. `pre` aur `in` null pe turant return karti hain, isliye `n.value` us pe chalta hi nahi. Level order null ko `addLast` karta hi nahi. Dono tareeke output se khaali seat ko bahar rakhte hain. Is tree ki khaali seats paanch hain, aur output mein unka koi number nahi aata.

Agar null check hataoge to pehli khaali seat pe `n.value` program ko gira dega. `NullPointerException` aayegi. Zero se compare karke bhi yeh bug nahi pakda jaata, kyunki null zero nahi hota. Check reference pe hai: `n == null`.
:::

:::qa
Is tree ka inorder sorted kyun nahi hai?
---
Inorder ka matlab left, phir node, phir right hai. Woh tab sorted numbers deta hai jab tree ka banne ka rule hi yeh ho ki chhota left mein gaya aur bada right mein gaya. Is chapter ke tree ne woh rule follow nahi kiya. 2, 1 se bada hai, phir bhi 1 ke left pe hai. Walk sirf shape padhti hai. Woh numbers ko sort nahi karti.

Isliye doosri line `4 2 1 3` hai. Padhte waqt yeh line theek hai. Use "sorted tree" mat kehna. Agle chapter mein insert us rule ko banayega, aur wahan inorder `1 2 5 8` jaisi badhti hui line dega. Tool wahi rahega. Wada naya hoga.
:::

:::qa
Left aur right ka queue order badalne se level order kyun badalta hai?
---
Queue wohi order nikalti hai jis order mein aapne daala. Code pehle left daalta hai, phir right. 1 ke children isliye 2 phir 3 bante hain. Agar pehle right daaloge, to 1 ke baad 3 niklega, phir 2. 4 tab queue mein aayega jab 2 niklega, isliye woh 2 ke baad aayega. Line `1 3 2 4` ho jayegi.

Level order ka aam wada left-to-right hai. Woh wada code ki do `if` lines ka order hai. Drawing mein left aur right badal doge to tree hi badal jayega. Sirf `addLast` ka order badloge to tree same rahega aur print badlega. Dono changes ko alag rakhna.
:::

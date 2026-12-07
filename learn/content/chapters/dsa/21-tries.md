---
title: Tries
slug: tries
section: dsa
description: Insert words, tell a full word from a prefix, and count words under a prefix.
tags: [trie, prefix]
---

## Why it matters

Trie ek tree hai jisme har kadam ek letter hai. Jo words shuru mein same letters rakhte hain, woh tree mein wahi raasta share karte hain. `cat` aur `car` dono `c` se `a` tak saath chalte hain. Uske baad `t` ek taraf jaata hai aur `r` doosri taraf. Alag-alag poori strings rakhne se yeh hissa do baar likhta. Trie use ek baar rakhta hai.

Abhishek, aap trees dekh chuke ho. Wahan node ke left aur right hote the. Trie mein bachche `26` hain, kyunki is demo ki english letters `a` se `z` hain. Har node pe ek `end` mark hai. Mark true ho to us node pe ek poora word khatam hota hai. Mark false ho to wahan sirf prefix ka beech hai.

Is chapter mein do sawal alag hain. Pehla: kya yeh poora word store hai? Doosra: kya yeh prefix kisi store word ki shuruaat hai? `ca` prefix hai, `cat` aur `car` uske neeche hain, lekin `ca` khud store nahi hai. `dog` pehli file mein hai hi nahi. Doosri file `cat`, `car`, aur `dog` daalti hai, phir prefix ke neeche words ki ginti karti hai. `ca` pe `2`, `d` pe `1`, `z` pe `0`.

## Definition

Trie letters ka tree hai. Har node ke 26 children ho sakte hain, har lowercase letter ke liye ek, aur ek boolean jo kehta hai ki yahan word khatam hota hai. Insert word ka path chalta hai ya banata hai aur end mark set karta hai. Search path chalta hai aur end mark bhi maangta hai. Prefix walk wahi path hai bina end mark ke. Prefix ke neeche words ginna us path ke neeche har node pe chalta hai.

:::diagram
title: cat aur car ek prefix share karte hain
caption: Root pe koi letter nahi hai. cat aur car pehle c, phir a share karte hain. Split t aur r pe hota hai.
node: root | ·
node: c | c | root
node: a | a | c
node: t | t | a
node: r | r | a
:::

## Example

Brute force har query ke liye words ki list scan karta hai, har batch pe O(words * length). Better structure trie hai: insert word ki length ek baar deta hai, aur har baad ki search query ki length deti hai. Fixed dictionary pe kai prefix sawaalon ke liye yahi optimal shape hai. Poore words ka hash set exact search ka jawab deta hai aur 'ca se kya shuru hota hai' ka jawab bina scan ke nahi deta. Trie memory kharch karta hai, stored paths pe har character ka ek node, taaki prefix walk O(length) ho.

#### 1.2 The end mark

Tree ko words mein yahi socho.

Root ke neeche `c`. `c` ke neeche `a`. `a` ke `end` false hai. `a` ke neeche `t`, `end` true, yeh `cat` hai. `a` ke neeche `r`, `end` true, yeh `car` hai.

#### 2.2 A prefix can stop early

`starts(root, "dog")` `false` hai. `d` ka bachcha root pe hai hi nahi. Walk pehle letter pe ruk jaati hai. `dog` is file mein missing hai. `cat` aur `car` ke letters mein `d`, `o`, ya `g` ka raasta nahi bana.

```java TrieDemo.java run
class TrieNode {
    TrieNode[] next = new TrieNode[26];
    boolean end;
}
public class TrieDemo {
    static void insert(TrieNode root, String word) {
        TrieNode cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new TrieNode();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(TrieNode root, String word) {
        TrieNode cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return cur.end;
    }
    static boolean starts(TrieNode root, String prefix) {
        TrieNode cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        TrieNode root = new TrieNode();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(search(root, "cat"));
        System.out.println(search(root, "ca"));
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, "dog"));
    }
}
```

**Expected output**

```output
true
false
true
false
```

`TrieNode` public nahi hai. Public class `TrieDemo` hai, isliye file ka naam `TrieDemo.java` hai. Yeh wahi rule hai jo basics mein tha: file ka naam public class se milta hai. Helper class usi file mein reh sakti hai.

Insert do baar chalti hai, pehle `cat`, phir `car`. Search aur starts usi root pe chalte hain. Naya root banaoge to tree khali ho jaayega. Demo ek hi root rakhta hai aur usi mein dono words daalta hai.

#### 3.2 Count end marks below

`z` pe ginti hoti hi nahi. Walk `0` return kar chuki hoti hai. Teen prints isi order mein hain: `ca` ka `2`, `d` ka `1`, `z` ka `0`.

```java PrefixCount.java run
class TNode2 {
    TNode2[] next = new TNode2[26];
    boolean end;
}
public class PrefixCount {
    static void insert(TNode2 root, String word) {
        TNode2 cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new TNode2();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static int countEnds(TNode2 n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (TNode2 child : n.next) c += countEnds(child);
        return c;
    }
    static int withPrefix(TNode2 root, String prefix) {
        TNode2 cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return countEnds(cur);
    }
    public static void main(String[] args) {
        // count stored words that start with a prefix
        TNode2 root = new TNode2();
        insert(root, "cat");
        insert(root, "car");
        insert(root, "dog");
        System.out.println(withPrefix(root, "ca"));
        System.out.println(withPrefix(root, "d"));
        System.out.println(withPrefix(root, "z"));
    }
}
```

**Expected output**

```output
2
1
0
```

> Yaad rakho: end mark poora word batata hai. Prefix ke liye path kaafi hai. Count us node se neeche jitne end true hain, unki ginti hai, us node ka apna end bhi shamil karke.
## Dry run

cat insert karo. cat ki search true hai kyunki t node pe end mark hai. ca ki search false hai kyunki a node sirf cat ke raaste ka step tha, end nahi. startsWith ca true hai. startsWith dog false hai, yahi chaarvi printed line hai. Prefix counter sample words insert karta hai aur ca ke liye 2, d ke liye 1, aur z ke liye 0 print karta hai. c-a-t khincho aur sirf t ko end mark karo, phir woh booleans padho.

## Common mistakes

- Har node pe end mark set karna jahan se aap guzro. Phir har prefix stored word jaisa dikhega.
- Safal walk ko stored word maan lena. Search ko end bit phir bhi padhna hai.
- Lowercase a se z ke bahar char - 'a' use karna. Child array mein 26 slots hain.
- Bhoolna ki do words ek path share kar sakte hain. cat aur car c-a share karte hain, phir alag hote hain.

## Summary

- **1. A tree of letters.** `TrieNode[] next = new TrieNode[26]` aur `boolean end`.
- **2. Search versus prefix.** Walk insert jaisi hai, farq yeh hai ki missing child pe naya node nahi banta.
- **3. Count under a prefix.** Doosri file teen words daalti hai: `cat`, `car`, `dog`.
- end mark poora word batata hai. Prefix ke liye path kaafi hai. Count us node se neeche jitne end true hain, unki ginti hai, us node ka apna end bhi shamil karke.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `cat` aur `car` trie mein kaun sa hissa share karte hain, aur kaun se nodes pe `end` true hota hai?

:::answer
**Jawab:** `cat` aur `car` `c` aur `a` share karte hain. `end` true `t` pe aur `r` pe hai, `c` aur `a` pe false. Dono words same `c` node aur same `a` node se guzarte hain. `t` sirf `cat` ka aakhri letter hai.

```java Dsa21Q1.java run
public class Dsa21Q1 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static Node insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
        return cur;
    }
    public static void main(String[] args) {
        // c and a are shared; end is true only on t and on r
        Node root = new Node();
        insert(root, "cat");
        Node r = insert(root, "car");
        Node c = root.next['c' - 'a'];
        Node a = c.next['a' - 'a'];
        Node t = a.next['t' - 'a'];
        System.out.println(c.end);
        System.out.println(a.end);
        System.out.println(t.end);
        System.out.println(r.end);
    }
}
```

**Expected output**

```output
false
false
true
true
```
:::

2. `'c' - 'a'` index `2` kyun hai? `a` ka index kya hota hai?

:::answer
**Jawab:** `'c' - 'a'` index `2` hai. `'a' - 'a'` index `0` hai. `a` slot `0`, `b` slot `1`, `c` slot `2`. Array `26` lambi hai, `c` teesra slot hai zero se ginoge to index `2`. `a` khud pehla slot hai, farak `0`.

```java Dsa21Q2.java run
public class Dsa21Q2 {
    public static void main(String[] args) {
        // 'a' is slot 0, so 'c' is two steps later
        System.out.println('c' - 'a');
        System.out.println('a' - 'a');
    }
}
```

**Expected output**

```output
2
0
```
:::

3. `search("ca")` false kyun hai jab `c` aur `a` dono nodes maujood hain?

:::answer
**Jawab:** `search("ca")` false hai kyunki `a` ka `end` false hai. Nodes maujood hone se word nahi ban jaata. Walk `c` milta hai, `a` milta hai, loop khatam. Return `cur.end` hai, jo false hai. `ca` kabhi insert nahi hua.

```java Dsa21Q3.java run
public class Dsa21Q3 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return cur.end;
    }
    public static void main(String[] args) {
        // the path exists, but the node for a is not a stored word
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        Node a = root.next['c' - 'a'].next['a' - 'a'];
        System.out.println(search(root, "ca"));
        System.out.println(a.end);
    }
}
```

**Expected output**

```output
false
false
```
:::

## Interview Q&A

:::qa
Trie mein letter node ke andar store hota hai ya edge pe?
---
Is code mein node ke andar character ka field nahi hai. `next` array ka index hi letter hai. `0` ka matlab `a` hai, `2` ka matlab `c` hai. Root kisi letter pe nahi khada. Root se jo slot bhara hai, woh pehla letter hai.
:::

:::qa
End mark aur path mein farak kya hai?
---
Path ka matlab hai letters ke nodes ek ke baad ek mile. `ca` ka path `cat` aur `car` ki wajah se maujood hai. End mark ka matlab hai is node pe insert ne word khatam kiya tha. `a` pe mark false hai, kyunki `ca` insert nahi hua. `t` pe mark true hai, kyunki `cat` wahan khatam hua.
:::

:::qa
search("dog") aur starts("dog") pehli file mein dono false kyun honge?
---
Pehli file sirf `cat` aur `car` daalti hai. Root pe `d` ka slot null rehta hai. Dono methods pehle letter pe hi null dekhti hain. Null pe woh naya node nahi banati. Insert hi nodes banati hai. Dono ka return `false` hai, lekin yeh `ca` wala false nahi hai.
:::

:::qa
Prefix ke neeche count kaise nikalti hai?
---
Pehle `withPrefix` prefix ke letters pe chalti hai. Beech mein null mile to `0`, kyunki us prefix ka koi word hai hi nahi. `z` yahi karta hai. Letters mil jaayen to `cur` us aakhri prefix node pe hai. `countEnds` us node se recursion karti hai. Apna `end` true ho to `1`, warna `0`.
:::

:::qa
Agar prefix khud ek stored word ho to count mein aayega?
---
Haan. `countEnds` pehli line mein usi node ka `end` dekhti hai jispe walk ruki hai. `a.end` true hota to `ca` ka count `1` se shuru hota, phir `cat` aur `car` judte. Kul `3` hota. Is demo mein `ca` insert nahi hua, isliye shuruaat `0` hai aur neeche se `2` aata hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) — Medium
2. [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) — Medium
3. [Word Search II](https://leetcode.com/problems/word-search-ii/) — Hard
4. [Replace Words](https://leetcode.com/problems/replace-words/) — Medium
5. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) — Medium
6. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) — Easy

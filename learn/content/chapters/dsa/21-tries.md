---
title: Tries
slug: tries
section: dsa
description: Words insert karna, full word aur prefix alag pehchaanna, prefix count, delete, wildcard search, aur autocomplete.
tags: [trie, prefix]
---

## Why it matters

Trie prefixes ka tree hai jahan har kadam ek letter hota hai, isliye ek hi letters se shuru hone wale words wahi raasta share karte hain. `cat` aur `car` dono `c` se `a` tak saath chalte hain aur phir `t` aur `r` par alag ho jaate hain; poori strings alag rakhne ke bajaye trie us common shuruaat ko ek hi baar store karta hai.

Is trie mein har node ke `26` children (`a` se `z` tak) aur ek `end` mark hota hai. Mark true ho to us node par poora word khatam hota hai, aur false ho to woh sirf kisi prefix ka beech ka hissa hai.

Do sawal alag hain: kya yeh poora word store hai, aur kya yeh prefix kisi stored word ki shuruaat hai? Yahan `ca` ek prefix hai jiske neeche `cat` aur `car` hain, lekin `ca` khud store nahi hai aur pehli file mein `dog` maujood nahi hai. Doosri file `cat`, `car`, aur `dog` daalti hai, jisse `ca` par count `2`, `d` par `1`, aur `z` par `0` milta hai.

## Definition

Trie (ya prefix tree) prefixes ka tree hai jahan har node ke `26` tak children ho sakte hain—har lowercase letter ke liye ek—aur ek boolean batata hai ki yahan word khatam hota hai. Insert path chalta ya banata hai aur end mark set karta hai, search path ke saath end mark bhi maangta hai, aur prefix walk bina end mark check kiye sirf path dekhti hai. Chhota example `cat` aur `car` hai, jo `c` aur `a` share karte hain.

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

Brute force har query ke liye words ki list scan karta hai, jiski cost har batch par `O(words * length)` hoti hai. Better structure trie hai: insert mein word ki length ek baar lagti hai aur `search` tatha `starts` mein sirf `O(length)` lagta hai, jo fixed dictionary par prefix sawaalon ke liye optimal hai. Poore words ka hash set exact search to bata deta hai, lekin bina scan ke "ca se kya shuru hota hai" nahi bata sakta. Memory mein har node ek `TrieNode[26]` reference array aur ek `boolean` rakhta hai, isliye kul memory `O(nodes * 26)` pointers hoti hai.

#### 1.1 The end mark

Root ke neeche `c` hai aur `c` ke neeche `a` hai, jiska `end` false hai. `a` ke neeche `t` (`end` true, yani `cat`) aur `r` (`end` true, yani `car`) hain. Root kisi letter par nahi khada hota; array ka index hi letter batata hai, jahan `'a'` slot `0` aur `'c'` slot `2` (`'c' - 'a'`) hai.

#### 2.1 A prefix can stop early

`search("cat")` true hai kyunki `t` par end mark hai, jabki `search("ca")` false hai kyunki `a` ka end false hai—sirf nodes maujood hone se word nahi ban jaata. `starts("ca")` true hai kyunki prefix ke liye path kaafi hai, lekin `starts("dog")` pehle hi letter par false ho jaata hai kyunki root par `d` ka child nahi hai. Sirf `insert` hi naye nodes banata hai; `search` aur `starts` kabhi node nahi banate.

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

`TrieNode` public nahi hai; public class `TrieDemo` hai, isliye file ka naam `TrieDemo.java` hai. `insert` do baar (`cat`, phir `car`) ek hi `root` mein chalta hai, kyunki naya root banane se tree khali ho jaayega.

#### 3.1 Count end marks below

Doosri file `cat`, `car`, aur `dog` daalti hai, jahan `c` branch mein `cat` aur `car` hain aur `d` branch mein `dog`. `withPrefix` pehle prefix ke letters par `O(length)` mein chalta hai aur beech mein `null` milne par `0` return karta hai—`z` ke saath yahi hota hai. Agar letters mil jaayein to `countEnds` us node se poora subtree traverse karta hai, jiska time `O(26 * subtree nodes)` hota hai (`O(length)` nahi, jab tak har node par alag se `prefixCount` store na kiya jaaye). `countEnds` apna `end` true hone par `1` (warna `0`) jodta hai aur har child ka count mila kar `ca` ke liye `2`, `d` ke liye `1`, aur `z` ke liye `0` deta hai.

Agar `ca` khud stored word hota, to `a.end` true hota aur count `1` se shuru hokar `cat` aur `car` ke saath kul `3` banta; is demo mein `ca` insert nahi hua, isliye shuruaat `0` se hoti hai.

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

#### 4.1 Delete, wildcard, and autocomplete

Trie ko ek shared sadak ke signboard ki tarah samjhein: **delete** karne par hum word ke aakhri node par `end = false` karte hain aur sirf tab nodes hataate hain jab unke neeche koi aur word na bacha ho. **Wildcard** (`.` jaise joker card) milne par search ek slot ke bajaye sabhi non-null `26` children par branch karti hai, aur **autocomplete** prefix node par ruk kar uske subtree se words (ya top suggestions) ikattha karta hai.

```java TrieOpsDemo.java run
import java.util.*;

public class TrieOpsDemo {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String w) {
        Node cur = root;
        for (int i = 0; i < w.length(); i++) {
            int c = w.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean hasChildren(Node n) {
        for (Node ch : n.next) if (ch != null) return true;
        return false;
    }
    static boolean delete(Node cur, String w, int d) {
        if (cur == null) return false;
        if (d == w.length()) {
            cur.end = false;
            return !hasChildren(cur);
        }
        int c = w.charAt(d) - 'a';
        if (delete(cur.next[c], w, d + 1)) cur.next[c] = null;
        return !cur.end && !hasChildren(cur);
    }
    static boolean searchWildcard(Node cur, String pat, int d) {
        if (cur == null) return false;
        if (d == pat.length()) return cur.end;
        char ch = pat.charAt(d);
        if (ch == '.') {
            for (Node child : cur.next) {
                if (child != null && searchWildcard(child, pat, d + 1)) return true;
            }
            return false;
        }
        return searchWildcard(cur.next[ch - 'a'], pat, d + 1);
    }
    static void collect(Node n, StringBuilder sb, List<String> out) {
        if (n.end) out.add(sb.toString());
        for (int i = 0; i < 26; i++) {
            if (n.next[i] != null) {
                sb.append((char) ('a' + i));
                collect(n.next[i], sb, out);
                sb.deleteCharAt(sb.length() - 1);
            }
        }
    }
    static List<String> autocomplete(Node root, String prefix) {
        List<String> out = new ArrayList<>();
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return out;
            cur = cur.next[c];
        }
        collect(cur, new StringBuilder(prefix), out);
        return out;
    }
    public static void main(String[] args) {
        // wildcard '.', autocomplete, and delete without breaking shared prefixes
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        insert(root, "cart");
        System.out.println(searchWildcard(root, "c.t", 0));
        System.out.println(autocomplete(root, "ca"));
        delete(root, "car", 0);
        System.out.println(autocomplete(root, "ca"));
    }
}
```

**Expected output**

```output
true
[car, cart, cat]
[cart, cat]
```

## Dry run

`cat` insert karo.
`cat` ki search true hai, kyunki `t` node pe end mark hai.
`ca` ki search false hai, kyunki `a` node sirf raaste ka step tha.
`starts` of `ca` true hai.
`starts` of `dog` false hai.
Yahi chaar printed lines hain.
Prefix counter `ca` ke liye `2`, `d` ke liye `1`, aur `z` ke liye `0` print karta hai.
`c-a-t` pe sirf `t` ko end mark karo, phir woh booleans padho.
`TrieOpsDemo` mein `cat`, `car`, aur `cart` insert karne par `searchWildcard(root, "c.t", 0)` `true` print karta hai, `autocomplete(root, "ca")` `[car, cart, cat]` deta hai, aur `delete(root, "car", 0)` ke baad (jo shared nodes tode bina `r.end` clear karta hai) `autocomplete(root, "ca")` `[cart, cat]` print karta hai.

## Common mistakes

- Har node pe end mark set karna jahan se aap guzro. Phir har prefix stored word jaisa dikhega.
- Safal walk ko stored word maan lena. Search ko end bit phir bhi padhna hai.
- Lowercase `a` se `z` ke bahar `char - 'a'` use karna. Child array mein `26` slots hain.
- Bhoolna ki do words ek path share kar sakte hain. `cat` aur `car` `c-a` share karte hain, phir alag hote hain.

## Summary

- **Tree of prefixes.** Har kadam ek letter hai, aur `cat` aur `car` `c` aur `a` share karte hain.
- **End mark.** Search end mark maangta hai (`O(length)`). Prefix walk (`starts`) bhi `O(length)` hai, jabki `withPrefix` subtree traverse karke `O(26 * subtree nodes)` leta hai.
- **Memory.** Har node mein `TrieNode[26]` array aur ek boolean hota hai, isliye space `O(nodes * 26)` pointers hai.
- **Count.** `ca` ke neeche `2` words hain, `d` ke neeche `1`, aur `z` pe walk `0` return karti hai.
- **Shared path & ops.** Doosra word naya node tabhi banata hai jab letter na ho; `TrieOpsDemo` mein wildcard `"c.t"` `true`, `autocomplete("ca")` `[car, cart, cat]`, aur `"car"` delete karne ke baad `[cart, cat]` print hota hai.

Agla chapter bit manipulation hai.
Wahan number ki line `0` aur `1` se banti hai.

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
**Jawab:** `'c' - 'a'` index `2` hai. `'a' - 'a'` index `0` hai. `a` slot `0` hai, `b` slot `1` hai, aur `c` slot `2` hai. Array `26` lambi hai, zero se ginoge to `c` teesra slot hai.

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

3. Naye inputs `bat`, `ball`, aur `band` insert karne par `withPrefix(root, "ba")` aur `search(root, "ba")` kya return karenge?

:::answer
**Jawab:** `withPrefix(root, "ba")` `3` return karega kyunki teeno words `"ba"` prefix ke neeche hain, jabki `search(root, "ba")` `false` return karega kyunki `"ba"` khud word ke roop mein insert nahi hua (`end` false hai).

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
    static int countEnds(Node n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (Node child : n.next) c += countEnds(child);
        return c;
    }
    static int withPrefix(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return countEnds(cur);
    }
    public static void main(String[] args) {
        // new input: bat, ball, band under prefix "ba"
        Node root = new Node();
        insert(root, "bat");
        insert(root, "ball");
        insert(root, "band");
        System.out.println(withPrefix(root, "ba"));
        System.out.println(search(root, "ba"));
    }
}
```

**Expected output**

```output
3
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
Pehli file sirf `cat` aur `car` daalti hai. Root pe `d` ka slot null rehta hai. Dono methods pehle letter pe hi null dekhti hain. Null pe woh naya node nahi banati. Insert hi nodes banati hai. Dono ka return `false` hai, lekin yeh `ca` wala false nahi hai. `ca` ka path hai, end nahi.
:::

:::qa
Prefix ke neeche count kaise nikalti hai?
---
Pehle `withPrefix` prefix ke letters pe chalti hai. Beech mein null mile to `0`, kyunki us prefix ka koi word hai hi nahi. `z` yahi karta hai. Letters mil jaayen to `cur` us aakhri prefix node pe hai. `countEnds` us node se recursion karti hai. Apna `end` true ho to `1`, warna `0`, aur har child ka count judta hai.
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
3. [Word Search II](https://leetcode.com/problems/word-search-ii/) — Hard (baad mein, ch19 backtracking + ch21 tries ke baad)
4. [Replace Words](https://leetcode.com/problems/replace-words/) — Medium
5. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) — Medium
6. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) — Easy

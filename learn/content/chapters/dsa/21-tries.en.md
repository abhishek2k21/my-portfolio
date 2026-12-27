---
title: Tries
slug: tries
section: dsa
description: Insert words, tell a full word from a prefix, count words under a prefix, delete, wildcard search, and autocomplete.
tags: [trie, prefix]
---

## Why it matters

A trie is a tree of prefixes where each step is one letter, so words starting with the same letters share that path. `cat` and `car` walk together from `c` through `a`, then split at `t` and `r`, allowing the trie to store that shared start once.

In this trie, each node has `26` children (from `a` to `z`) and an `end` mark. When `end` is true, a whole word finishes at that node; when false, the node is only the middle of a prefix.

Two questions remain separate: whether a full word is stored, and whether a prefix starts some stored word. Here `ca` is a prefix with `cat` and `car` under it, though `ca` itself is not stored and `dog` is missing from the first file. The second file inserts `cat`, `car`, and `dog`, giving counts of `2` for `ca`, `1` for `d`, and `0` for `z`.

## Definition

A trie (or prefix tree) is a tree of prefixes where each node has up to `26` children—one per lowercase letter—and a boolean indicating whether a word ends there. Insert walks or creates the path and sets the end mark, search walks the path and requires the end mark, and a prefix walk checks the path without requiring the end mark. For example, `cat` and `car` share `c` and `a`.

:::diagram
title: cat and car share a prefix
caption: The root stores no letter. cat and car share c, then a. They split at t and r.
node: root | ·
node: c | c | root
node: a | a | c
node: t | t | a
node: r | r | a
:::

## Example

Brute force scans the word list for every query, costing `O(words * length)` per batch. A trie is better: insert pays the word length once, and both `search` and `starts` run in `O(length)` time, which is optimal for many prefix queries on a fixed dictionary. While a hash set of full words answers exact searches, it cannot answer "what starts with ca" without a full scan. For memory, each node allocates a `TrieNode[26]` reference array plus a `boolean`, so space is `O(nodes * 26)` pointers.

#### 1.1 The end mark

Under the root sits `c`, and under `c` sits `a` with `end = false`. Under `a` sit `t` (with `end = true` for `cat`) and `r` (with `end = true` for `car`). The root itself holds no letter; instead, the array index encodes the letter, where `'a'` is slot `0` and `'c'` is slot `2` (`'c' - 'a'`).

#### 2.1 A prefix can stop early

`search("cat")` returns `true` because `t` has the end mark, whereas `search("ca")` returns `false` because `end` on `a` is false—existing nodes alone do not make a word. `starts("ca")` returns `true` since a prefix only needs the path, while `starts("dog")` returns `false` at the very first letter because the root has no child for `d`. Only `insert` creates new nodes; `search` and `starts` never do.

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

`TrieNode` is package-private while `TrieDemo` is the public class, matching the file name `TrieDemo.java`. Calling `insert` twice for `cat` and `car` adds both words into the same `root`, whereas creating a new root would start with an empty tree.

#### 3.1 Count end marks below

The second file inserts `cat`, `car`, and `dog`, placing `cat` and `car` under the `c` branch and `dog` under `d`. `withPrefix` first walks the prefix letters in `O(length)` time and returns `0` if it hits `null`—which is what happens for `z`. Otherwise, `countEnds` traverses the entire subtree below that node, which costs `O(26 * subtree nodes)` (not `O(length)`, unless each node caches a `prefixCount` during `insert`). It adds `1` if its own `end` is true plus the counts of all its children, giving `2` for `ca`, `1` for `d`, and `0` for `z`.

If `ca` itself had been inserted, `a.end` would be `true`, so the count would start at `1` before adding `cat` and `car` for a total of `3`; here `ca` was not inserted, so it starts at `0`.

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

Think of a trie like a shared road sign: **delete** clears `end = false` at the last node and only prunes nodes upward when no other words use them. A **wildcard** (`.` like a joker card) branches across all non-null slots among the `26` children instead of one letter, and **autocomplete** walks to the prefix node and collects words (or top suggestions) from its subtree.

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

Insert `cat`.
Search for `cat` is true, because the `t` node has the end mark.
Search for `ca` is false, because the `a` node was only a step on the path.
`starts` of `ca` is true.
`starts` of `dog` is false.
Those are the four printed lines.
The prefix counter prints `2` for `ca`, `1` for `d`, and `0` for `z`.
Mark only `t` as an end on `c-a-t`, then read those booleans.
In `TrieOpsDemo`, inserting `cat`, `car`, and `cart` lets `searchWildcard(root, "c.t", 0)` branch across `a`'s children and print `true`, `autocomplete(root, "ca")` print `[car, cart, cat]`, and after `delete(root, "car", 0)` clears `r.end` without pruning shared nodes, `autocomplete(root, "ca")` prints `[cart, cat]`.

## Common mistakes

- Setting the end mark on every node you pass. Then every prefix would look like a stored word.
- Treating a successful walk as a stored word. Search still has to read the end bit.
- Using `char - 'a'` outside lowercase `a` to `z`. The child array has `26` slots.
- Forgetting that two words can share a path. `cat` and `car` share `c-a`, then they split.

## Summary

- **Tree of prefixes.** Each step is one letter, and `cat` and `car` share `c` and `a`.
- **End mark.** Search requires the end mark (`O(length)`). A prefix walk (`starts`) is also `O(length)`, whereas `withPrefix` traverses the subtree in `O(26 * subtree nodes)`.
- **Memory.** Each node holds a `TrieNode[26]` array and a boolean, so space is `O(nodes * 26)` pointers.
- **Count.** There are `2` words under `ca`, `1` under `d`, and the walk for `z` returns `0`.
- **Shared path & ops.** A second word adds a new node only when missing; in `TrieOpsDemo`, wildcard `"c.t"` prints `true`, `autocomplete("ca")` prints `[car, cart, cat]`, and deleting `"car"` leaves `[cart, cat]`.

The next chapter is bit manipulation.
There a number is a line of `0` and `1`.

## Practice

1. Which part do `cat` and `car` share in the trie, and on which nodes is `end` true?

:::answer
**Answer:** `cat` and `car` share `c` and `a`. `end` is true on `t` and on `r`, and false on `c` and on `a`. Both words pass through the same `c` node and the same `a` node. `t` is only the last letter of `cat`.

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

2. Why is the index of `'c' - 'a'` equal to `2`? What is the index of `a`?

:::answer
**Answer:** `'c' - 'a'` is index `2`. `'a' - 'a'` is index `0`. `a` is slot `0`, `b` is slot `1`, and `c` is slot `2`. The array is `26` long, so `c` is the third slot when you count from zero.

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

3. On new inputs `bat`, `ball`, and `band`, what do `withPrefix(root, "ba")` and `search(root, "ba")` return?

:::answer
**Answer:** `withPrefix(root, "ba")` returns `3` because all three words sit under prefix `"ba"`, while `search(root, "ba")` returns `false` because `"ba"` itself was never inserted (`end` is false).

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
In a trie, is the letter stored inside the node or on the edge?
---
In this code there is no character field inside the node. The index of the `next` array is the letter. `0` means `a`, and `2` means `c`. The root does not stand on a letter. The filled slot from the root is the first letter.
:::

:::qa
What is the difference between the end mark and the path?
---
A path means the nodes for the letters were found one after another. The path for `ca` exists because of `cat` and `car`. The end mark means insert finished a word on this node. The mark on `a` is false, because `ca` was not inserted. The mark on `t` is true, because `cat` ended there.
:::

:::qa
Why would search("dog") and starts("dog") both be false in the first file?
---
The first file inserts only `cat` and `car`. The slot for `d` on the root stays null. Both methods see null on the first letter. On null they do not build a new node. Only insert builds nodes. Both return false, but this is not the false of `ca`. The path for `ca` exists, and the end does not.
:::

:::qa
How is the count under a prefix computed?
---
First `withPrefix` walks the letters of the prefix. If it meets null in the middle, it returns `0`, because no word has that prefix. `z` does exactly that. If the letters are found, `cur` is on the last prefix node. `countEnds` recurses from that node. Its own end adds `1` when true, else `0`, and each child count is added.
:::

:::qa
If the prefix itself is a stored word, does it enter the count?
---
Yes. On the first line, `countEnds` looks at the `end` of the node where the walk stopped. If `a.end` were true, the count for `ca` would start at `1`, then `cat` and `car` would be added. The total would be `3`. In this demo `ca` was not inserted, so the start is `0` and the children add `2`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) — Medium
2. [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) — Medium
3. [Word Search II](https://leetcode.com/problems/word-search-ii/) — Hard (later, after ch19 backtracking + ch21 tries)
4. [Replace Words](https://leetcode.com/problems/replace-words/) — Medium
5. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) — Medium
6. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) — Easy

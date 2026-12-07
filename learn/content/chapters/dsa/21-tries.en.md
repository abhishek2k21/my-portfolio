---
title: Tries
slug: tries
section: dsa
description: Insert words, tell a full word from a prefix, and count words under a prefix.
tags: [trie, prefix]
---

## Why it matters

A trie is a tree in which every step is one letter. Words that start with the same letters share that path in the tree. `cat` and `car` walk together from `c` through `a`. After that, `t` goes one way and `r` goes the other. If you stored the full strings separately, that shared part would be written twice. A trie keeps it once.

Abhishek, you have already seen trees. There a node had a left child and a right child. In this trie a node has `26` children, because the English letters in this demo run from `a` to `z`. Each node has an `end` mark. If the mark is true, a whole word ends on that node. If the mark is false, that place is only the middle of a prefix.

## Definition

A trie is a tree of letters. Each node has up to 26 children, one per lowercase letter, and a boolean that says a word ends here. Insert walks or creates the path for the word and sets the end mark. Search walks the path and also requires the end mark. A prefix walk is the same path without the end mark. Counting words under a prefix walks every node below that path.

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

Brute force scans a list of words for every query, O(words * length) per batch of checks. The better structure is the trie: insert pays the word length once, and each later search pays the query length. That is the optimal shape for many prefix questions on a fixed dictionary. A hash set of whole words answers exact search and does not answer 'what starts with ca' without scanning. The trie spends memory, one node per character along the stored paths, to make the prefix walk O(length).

#### 1.2 The end mark

Think of the tree as words in this shape.

Under the root is `c`. Under `c` is `a`. The `end` of `a` is false. Under `a` is `t`, with `end` true, and that is `cat`. Under `a` is `r`, with `end` true, and that is `car`.

#### 2.2 A prefix can stop early

`starts(root, "dog")` is `false`. There is no child for `d` on the root. The walk stops on the first letter. `dog` is missing from this file. The letters of `cat` and `car` never built a path for `d`, `o`, or `g`.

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

`TrieNode` is not public. The public class is `TrieDemo`, so the file name is `TrieDemo.java`. This is the same rule from the basics chapter: the file name matches the public class. A helper class can stay in the same file.

Insert runs twice, first `cat`, then `car`. Search and starts run on that same root. If you build a new root, the tree becomes empty. The demo keeps one root and puts both words into it.

#### 3.1 Walk to the prefix

The second file inserts three words: `cat`, `car`, and `dog`. The tree now has two branches. The `c` branch holds `cat` and `car`. The `d` branch holds `dog`. The root has two children, `c` at index `2` and `d` at index `3`.

#### 3.2 Count end marks below

On `z` the count never happens. The walk has already returned `0`. The three prints are in this order: `2` for `ca`, `1` for `d`, and `0` for `z`.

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

> Remember this: the end mark says a whole word. For a prefix, the path is enough. The count is how many end marks are true from that node downward, including that node's own end.
## Dry run

Insert cat. Search for cat is true because the t node has the end mark. Search for ca is false because the a node was only a step on the way to cat, not an end. startsWith ca is true. startsWith dog is false, and that is the fourth printed line. The prefix counter inserts the sample words and prints 2 for ca, 1 for d, and 0 for z. Draw c-a-t and mark only t as an end before you read those booleans.

## Common mistakes

- Setting the end mark on every node you pass. Then every prefix would look like a stored word.
- Treating a successful walk as a stored word. Search still has to read the end bit.
- Using char - 'a' for anything outside lowercase a to z. The child array has 26 slots.
- Forgetting that two words can share a path. cat and car share c-a, then split.

## Summary

- **1. A tree of letters.** `TrieNode[] next = new TrieNode[26]` and `boolean end`.
- **2. Search versus prefix.** The walk is like insert, with this difference: a missing child does not build a new node.
- **3. Count under a prefix.** The second file inserts three words: `cat`, `car`, and `dog`.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** An empty trie has search false and startsWith of `""` true. A one-letter word sets `end` on that letter. A duplicate insert leaves `end` true. A missing letter returns false at once, with no crash.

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
**Answer:** `'c' - 'a'` is index `2`. `'a' - 'a'` is index `0`. `a` is slot `0`, `b` is slot `1`, and `c` is slot `2`. The array is `26` long, so `c` is the third slot and the index is `2` when you count from zero.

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

3. Why is `search("ca")` false when the nodes for both `c` and `a` exist?

:::answer
**Answer:** `search("ca")` is false because `end` on `a` is false. Existing nodes do not by themselves make a word. The walk finds `c`, finds `a`, and the loop ends. The return is `cur.end`, which is false. `ca` was never inserted. `cat` and `car` continue past that node.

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
The first file inserts only `cat` and `car`. The slot for `d` on the root stays null. Both methods see null on the first letter. On null they do not build a new node. Only insert builds nodes. Both return `false`, but this is not the false of `ca`.
:::

:::qa
How is the count under a prefix computed?
---
First `withPrefix` walks the letters of the prefix. If it meets null in the middle, it returns `0`, because there is no word of that prefix. `z` does exactly that. If the letters are found, `cur` is on the last prefix node. `countEnds` recurses from that node.
:::

:::qa
If the prefix itself is a stored word, does it enter the count?
---
Yes. On the first line, `countEnds` looks at the `end` of the same node where the walk stopped. If `a.end` were true, the count for `ca` would start from `1`, then `cat` and `car` would be added. The total would be `3`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) — Medium
2. [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) — Medium
3. [Word Search II](https://leetcode.com/problems/word-search-ii/) — Hard
4. [Replace Words](https://leetcode.com/problems/replace-words/) — Medium
5. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) — Medium
6. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) — Easy

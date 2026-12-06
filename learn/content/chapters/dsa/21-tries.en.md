---
title: Tries
slug: tries
section: dsa
description: Insert words, tell a full word from a prefix, and count words under a prefix.
tags: [trie, prefix]
---

## Introduction

A trie is a tree in which every step is one letter. Words that start with the same letters share that path in the tree. `cat` and `car` walk together from `c` through `a`. After that, `t` goes one way and `r` goes the other. If you stored the full strings separately, that shared part would be written twice. A trie keeps it once.

Abhishek, you have already seen trees. There a node had a left child and a right child. In this trie a node has `26` children, because the English letters in this demo run from `a` to `z`. Each node has an `end` mark. If the mark is true, a whole word ends on that node. If the mark is false, that place is only the middle of a prefix.

This chapter separates two questions. First: is this whole word stored? Second: is this prefix the start of some stored word? `ca` is a prefix. `cat` and `car` sit under it, but `ca` itself is not stored. `dog` is not in the first file at all. The second file inserts `cat`, `car`, and `dog`, then counts the words under a prefix. At `ca` the count is `2`, at `d` it is `1`, and at `z` it is `0`.

The code expects lowercase letters. The index is `word.charAt(i) - 'a'`. The index of `a` is `0`, the index of `b` is `1`, and the index of `c` is `2`. A capital letter does not land directly in this array. Every word in the demos is lowercase. Walk those words.

## 1. A tree of letters

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Google Maps suggests products from a prefix. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Shared prefix
subtitle: Like Google Maps sharing the start of a search
nodes: c | a | Split
captions: shared | shared | t or r
pill: ok | ready
step: 2. Walk together | cat and car share one path from c through a | focus: 1
step: 3. Split | t is one product and r is another product | focus: 2
step: 1. c | In "Shared prefix", c is the first stop, before a. The note "shared" is what you check on this stop: c means shared at this moment. | focus: 0
:::

### 1.1 One child per letter

:::steps
title: One child per letter
subtitle: Like a worked trace of One child per letter
nodes: TrieNode | TrieNode[] next = new TrieNo | boolean end | null
captions: start | check | result | edge
pill: ok | trace
step: 1. TrieNode | Every slot of the array starts as null. | focus: 0
step: 2. TrieNode[] next = new TrieNo | means the child for that letter has not been built yet. | focus: 1
step: 3. boolean end | The first time that letter arrives, the code builds and stores it in that slot. | focus: 2
step: 4. null | The root itself is not the node of any letter. | focus: 3
:::

A `TrieNode` has two things. `TrieNode[] next = new TrieNode[26]` and `boolean end`. Every slot of the array starts as `null`. `null` means the child for that letter has not been built yet. The first time that letter arrives, the code builds `new TrieNode()` and stores it in that slot.

The root itself is not the node of any letter. The root is only the start. The letter lives on the edge that goes from the root to a child. `c` means `next[2]`, because the value of `'c' - 'a'` is `2`. You will not see a character stored inside the node. The index is the letter.

Insert is a walk. `cur` starts at the root. For each character of the word, an index is computed. If `cur.next[c]` is null, build a new node. Then move `cur` onto that child. When the word ends, you are standing on the letter that is the last letter of the word. For `cat` the walk is `c`, then `a`, then `t`. Three new nodes are built when the tree is empty.

While inserting `car`, the node at `c` already exists, and the node at `a` already exists. The code does not build them again. Under `a`, the slot for `r` is null, so a new node is built only for `r`. The shared part is `c` and `a`. The split is at `t` and `r`. That is the benefit of a trie. A common prefix is one path.

In the second file the class name is `TNode2`. The fields are the same: `26` children and `end`. The name is different so that two demo files can compile in one folder without a clash of helper classes. The idea is one idea. While you read, treat `TNode2` as the same letter node.

### 1.2 The end mark

`end` says that some word finished on this node. After the insert loop there is one line: `cur.end = true`. This line does not run on the letters in the middle. It runs only on the node where the last letter of the word is.

After `cat`, the node for `t` is true. The node for `c` stays false. The node for `a` also stays false, because we did not insert the word `ca`. After `car`, the node for `r` becomes true. `a` is still false. Two words share a path, and their end marks sit on different nodes.

Think of the tree as words in this shape.

Under the root is `c`. Under `c` is `a`. The `end` of `a` is false. Under `a` is `t`, with `end` true, and that is `cat`. Under `a` is `r`, with `end` true, and that is `car`.

The false end mark in the middle is useful later. Search will ask "did a word end here?" A prefix question will ask "did the nodes exist up to here?" Both questions start with the same walk and split on the last line. The end mark is that last line.

If a word `ca` is inserted later, that same node for `a` becomes true. `cat` and `car` remain under it. An end mark of true on one node does not erase its children. A word and the longer words under it can live together. In this demo `ca` was not inserted, so `a.end` is false. That fact explains the output of the next section.

## 2. Search versus prefix

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Zomato suggests products from a prefix. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Word or prefix
subtitle: Like Zomato telling a full name from a prefix
nodes: Path | End | Suggest
captions: letters | mark | prefix
pill: ok | ready
step: 1. Full word | The end mark on cat is true, so search is true | focus: 0
step: 2. Prefix only | The path for ca exists but the end mark is false, and starts is still true | focus: 1
step: 3. Suggest | In "Word or prefix", Suggest is the last stop, after End. The note "prefix" is what you check on this stop: Suggest means prefix at this moment. | focus: 2
:::

### 2.1 The word must end

:::steps
title: The word must end
subtitle: Like a worked trace of The word must end
nodes: search | cur.next[c] | false | cur.end
captions: start | check | result | edge
pill: ok | trace
step: 1. search | The walk is like insert, with this difference: a missing child does not build a new node. | focus: 0
step: 2. cur.next[c] | If is null, the method returns at once. | focus: 1
step: 3. false | That letter of the word is not in the tree. | focus: 2
step: 4. cur.end | If every letter is found, the loop ends and the method returns cur.end. | focus: 3
:::

`search` asks for a whole word. The walk is like insert, with this difference: a missing child does not build a new node. If `cur.next[c]` is null, the method returns `false` at once. That letter of the word is not in the tree.

If every letter is found, the loop ends and the method returns `cur.end`. Finding the path is not enough. The end mark on the last node must be true. On `cat` the end of `t` is true, so the value of `search(root, "cat")` is `true`.

On `ca` the walk succeeds. `c` exists, and `a` exists. The loop ends. The end of `a` is false, because `ca` was never inserted. `search` returns `false`. The path exists and the word is not stored. Those two facts can sit together. The second line of the output is this `false`.

`dog` was not inserted in the first file. The slot for `d` on the root is null. `starts` will give `false` there. `search` would also give `false` on null, if it were called. The demo does not ask `search` about `dog`. It asks about `cat` and `ca`, so the difference of the end mark is visible.

### 2.2 A prefix can stop early

`starts` also looks for a child on each letter. If it finds null, it returns `false`. The difference is the last line. When every letter of the prefix has been found, the method returns `true`. It does not look at `cur.end`. For a prefix, the path is enough. The word does not have to end there.

That is why the value of `starts(root, "ca")` is `true`. The same node whose `search` returned `false` is `true` for the prefix question. `ca` is the start of some stored word. `cat` goes further from it, and `car` does too. A prefix does not have to be a whole word.

`starts(root, "dog")` is `false`. There is no child for `d` on the root. The walk stops on the first letter. `dog` is missing from this file. The letters of `cat` and `car` never built a path for `d`, `o`, or `g`.

`main` prints four lines, in this order. `search("cat")` is true. `search("ca")` is false. `starts("ca")` is true. `starts("dog")` is false. The first line and the third line talk about a path existing, from different questions. The second line is false because of the end mark. The fourth line is false because of a missing branch.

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

## 3. Count under a prefix

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Swiggy suggests products from a prefix. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Suggestions under a prefix
subtitle: Like Swiggy counting products under a prefix
nodes: ca | d | z
captions: two | one | none
pill: ok | ready
step: 1. Under ca | cat and car are found, and the count is 2 | focus: 0
step: 3. Missing letter | z has no product, and the count is 0 | focus: 2
step: 2. d | In "Suggestions under a prefix", d sits between ca and z. The note "one" is what you check on this stop: d means one at this moment. | focus: 1
:::

### 3.1 Walk to the prefix

:::steps
title: Walk to the prefix
subtitle: Like a worked trace of Walk to the prefix
nodes: cat | car | dog | c
captions: start | check | result | edge
pill: ok | trace
step: 1. cat | The second file inserts three words: cat, car, and dog. | focus: 0
step: 2. car | The tree now has two branches. | focus: 1
step: 3. dog | The root has two children, c at index 2 and d at index 3. | focus: 2
step: 4. c | first walks the letters of the prefix, before any count. | focus: 3
:::

The second file inserts three words: `cat`, `car`, and `dog`. The tree now has two branches. The `c` branch holds `cat` and `car`. The `d` branch holds `dog`. The root has two children, `c` at index `2` and `d` at index `3`.

`withPrefix` first walks the letters of the prefix, before any count. If a child is null on any letter, the method returns `0`. No word can exist below that point, because the path of the prefix has already broken. `z` returns `0` in that same way. The index of `'z' - 'a'` is `25`. The slot on the root is null. `countEnds` is never called.

On `ca` the walk takes two steps. `c` is found, and `a` is found. `cur` is now on the node for `a`. From here the method calls `countEnds(cur)`. Whether the prefix itself is a word or not, the count starts at the node where the walk ended.

On `d` the walk is one step. `cur` is on the node for `d`. `dog` is under it. Even without walking all the way through `do` or `dog`, the count under `d` can be found, because the count method looks at the children itself.

If the prefix were `cat`, the walk would go as far as `t`. The end of `t` is true and there is no other word under it. The count would be `1`. The demo does not print this prefix. It prints `ca`, `d`, and `z`. Their values are `2`, `1`, and `0`.

### 3.2 Count end marks below

:::steps
title: Count end marks below
subtitle: Like a worked trace of Count end marks below
nodes: countEnds | 0 | n.end | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. countEnds | If the argument is null, it returns 0. | focus: 0
step: 2. 0 | Otherwise it starts from n.end. | focus: 1
step: 3. n.end | If end is true, that is 1. | focus: 2
step: 4. 1 | If end is false, that is 0. | focus: 3
:::

`countEnds` is recursion. If the argument is null, it returns `0`. Otherwise it starts from `n.end`. If end is true, that is `1`. If end is false, that is `0`. Then `countEnds` is added for every child. `for (TNode2 child : n.next)` looks at all `26` slots. A null child returns `0` and comes back. Real nodes add their own end and their own children.

The node for `ca` is `a`. Its `end` is false, so the start is `0`. Among the children are `t` and `r`. The end of `t` is true, and its children are null, so `1` comes from `t`. `1` also comes from `r`. The sum is `2`. These are `cat` and `car`. `dog` is not under this node, so it is not in this count.

The end of the node for `d` is false. Under it is `o`, under `o` is `g`, and the end of `g` is true. The sum is `1`. Only `dog`. `d` itself is not a stored word. The count is still `1`, because there is an end mark below. If the prefix node itself were true, that `1` would be added in this same start. In this demo `d` is false, so that extra `1` is not added.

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

`countEnds` also counts the node you are standing on, if its `end` is true. It is not only the children below. That is why a whole word that equals the prefix is included in the count. If `ca` were inserted, `a.end` would be true and the count for `ca` would become `3`: `ca`, `cat`, and `car`. Right now `ca` is not stored, so the count is `2`.

> Remember this: the end mark says a whole word. For a prefix, the path is enough. The count is how many end marks are true from that node downward, including that node's own end.

Keep both files together. The first file shows `ca` as false in search and true in starts. The second file counts the two words under that same `ca`. The three questions are three methods: `search`, `starts`, and `withPrefix`. Insert is the shared first step of all of them.

## Complexity

`cat` and `car` are inserted. Each letter is one edge. When the word length is `L`, insert, search, and a prefix walk are `O(L)`. Search of `cat` is true because the end mark is set. Search of `ca` is false and starts-with is true, because a prefix may stop early and does not ask for the end mark. Starts-with of `dog` is false. It dies on the first letter, at null.

Space is the nodes times the alphabet size. For small English letters each node keeps `26` slots, child or null. The two words `cat` and `car` share the prefix `ca` once. The worst space, when no letters are shared, is `O(total letters)` nodes. A prefix count first walks `O(L)` to the prefix, then counts end marks below. That walk is the size of the subtree, worst `O(total letters)`. The empty string is a prefix of every word. Search on an empty trie is false.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Insert | `O(L)` | `O(L) new nodes` | A shared prefix does not build new nodes. `L` is the word length. |
| Search full word | `O(L)` | `O(1)` | The end mark is required. A true prefix does not make search true. |
| Starts with | `O(L)` | `O(1)` | The end mark is not required. The first missing letter is false. |
| Count under a prefix | `O(L + subtree)` | `O(1) extra` | Walk to the prefix, then the end marks. An empty prefix means every word. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Implement Trie](https://leetcode.com/problems/implement-trie-prefix-tree/). Insert, search, and startsWith are all `O(L)`. Write down the rule for the empty string.

:::answer
**Answer:** Search of `cat` is true, search of `ca` is false, and the prefix `ca` is true. The empty string is true for startsWith and false for search.

`cat` and `car` are inserted. `end` is true on `t` and on `r`. `end` is false on `a`, so `search("ca")` is false. startsWith does not read `end`. The path is enough. An empty walk stays on the root: startsWith returns true, and search reads the root `end`, which is false.

```java Dsa21I1.java run
public class Dsa21I1 {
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
    static boolean starts(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // empty word: search needs end, startsWith needs only the root
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(search(root, "cat"));
        System.out.println(search(root, "ca"));
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, ""));
        System.out.println(search(root, ""));
    }
}
```

**Expected output**

```output
true
false
true
true
false
```

**Time and space:** Insert, search, and startsWith are `O(L)` time. The nodes are `O(total letters)` space.

**Edges:** An empty trie has search false and startsWith of `""` true. A one-letter word sets `end` on that letter. A duplicate insert leaves `end` true. A missing letter returns false at once, with no crash.
:::

2. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/). Three words per prefix. A trie, or a sort plus two pointers.

:::answer
**Answer:** Prefixes `b`, `ba`, and `bag` list three words in sort order `bag baggage bags`. Prefix `bags` keeps only `bags`.

`baggage` comes before `bags` because `g` is smaller than `s` at the fourth letter. `bag` is a prefix of all three. `bag` does not start with `bags`, and `baggage` begins `bagg`, so the last line is one word.

```java Dsa21I2.java run
import java.util.Arrays;
public class Dsa21I2 {
    public static void main(String[] args) {
        // sorted products, then at most three words for each prefix
        String[] products = {"bag", "bags", "baggage"};
        String search = "bags";
        Arrays.sort(products);
        for (int len = 1; len <= search.length(); len++) {
            String prefix = search.substring(0, len);
            StringBuilder line = new StringBuilder();
            int shown = 0;
            for (String word : products) {
                if (word.startsWith(prefix)) {
                    if (shown == 3) break;
                    if (line.length() > 0) line.append(' ');
                    line.append(word);
                    shown++;
                }
            }
            System.out.println(line);
        }
    }
}
```

**Expected output**

```output
bag baggage bags
bag baggage bags
bag baggage bags
bags
```

**Time and space:** The sort is `O(n log n)`. Each prefix can scan in `O(n * L)`. The three-word output is `O(1)` extra on this small case.

**Edges:** An empty product list leaves every line empty. One product that misses the prefix leaves an empty line. More than three matches keep only the first three. A duplicate product can appear twice after the sort until it is made unique.
:::

3. [Word Search II](https://leetcode.com/problems/word-search-ii/). A trie together with DFS on the board. Undo visited cells. Report a duplicate word once.

:::answer
**Answer:** `ab` and `ac` are found. `ad` is not found. The second `ab` is kept once.

The board is `a b / c d`. From `a`, right is `b` and down is `c`. `d` is diagonal, not a direct neighbour in the four directions. The visit writes `#` and then undoes it, so `ac` still sees a clean board. The duplicate `ab` is already in the list.

```java Dsa21I3.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa21I3 {
    static boolean dfs(char[][] b, String w, int r, int c, int k) {
        if (k == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(k)) return false;
        char save = b[r][c];
        b[r][c] = '#';
        boolean ok = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1)
            || dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
        b[r][c] = save;
        return ok;
    }
    static boolean found(char[][] b, String w) {
        for (int r = 0; r < b.length; r++) {
            for (int c = 0; c < b[0].length; c++) {
                if (dfs(b, w, r, c, 0)) return true;
            }
        }
        return false;
    }
    public static void main(String[] args) {
        // undo the visited cell, and keep a duplicate word once
        char[][] b = {{'a', 'b'}, {'c', 'd'}};
        String[] words = {"ab", "ac", "ad", "ab"};
        List<String> got = new ArrayList<>();
        for (String w : words) {
            if (!got.contains(w) && found(b, w)) got.add(w);
        }
        System.out.println(String.join(" ", got));
    }
}
```

**Expected output**

```output
ab ac
```

**Time and space:** Each word can be `O(rows * cols * 4^L)`. A trie cuts all the words in one walk. The stack is `O(L)` space.

**Edges:** An empty word list prints a blank line. A one-cell board with that same word is true. A word longer than the board is false. A duplicate is stored once. Without the undo, the next word would read `#`.
:::

4. [Replace Words](https://leetcode.com/problems/replace-words/). A dictionary trie. The shortest root of each word is `O(L)`.

:::answer
**Answer:** The sentence becomes `the cat was rat by the bat`.

`cattle` stops when the walk sees the end of `cat` at `c-a-t`. `rattled` stops at `rat`. `battery` stops at `bat`. `the`, `was`, and `by` have no root, so they stay whole. The shortest root is the first end mark.

```java Dsa21I4.java run
public class Dsa21I4 {
    static class Node {
        Node[] next = new Node[26];
        String rootWord;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.rootWord = word;
    }
    static String replace(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            if (cur.rootWord != null) return cur.rootWord;
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return word;
            cur = cur.next[c];
        }
        return cur.rootWord != null ? cur.rootWord : word;
    }
    public static void main(String[] args) {
        // the first end mark on the walk is the shortest root
        Node root = new Node();
        insert(root, "cat");
        insert(root, "bat");
        insert(root, "rat");
        String[] parts = "the cattle was rattled by the battery".split(" ");
        StringBuilder out = new StringBuilder();
        for (String part : parts) {
            if (out.length() > 0) out.append(' ');
            out.append(replace(root, part));
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
the cat was rat by the bat
```

**Time and space:** Each word's walk is `O(L)` time. The dictionary nodes are `O(total letters)` space.

**Edges:** An empty sentence prints blank. A word that is itself a root stays that root. No root leaves the whole word. If one root is a prefix of another, the shorter one is found first. A duplicate root leaves the same end in place.
:::

5. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/). Every prefix must also be a word. On a tie, take the lexicographically smaller one.

:::answer
**Answer:** The longest word in the first dictionary is `world`. On the tie, `ab` is the smaller one, not `ac`.

`w`, `wo`, `wor`, `worl`, and `world` each have their prefix already stored, length `5`. In `a`, `ab`, `ac`, `ab` takes length `2` first. `ac` has the same length and does not replace it, so the lexicographically smaller `ab` stays.

```java Dsa21I5.java run
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
public class Dsa21I5 {
    static String longest(String[] words) {
        Arrays.sort(words);
        Set<String> built = new HashSet<>();
        String best = "";
        for (String w : words) {
            if (w.length() == 1 || built.contains(w.substring(0, w.length() - 1))) {
                built.add(w);
                if (w.length() > best.length()) best = w;
            }
        }
        return best;
    }
    public static void main(String[] args) {
        // every prefix must already be a word; equal length keeps the smaller one
        System.out.println(longest(new String[]{"w", "wo", "wor", "worl", "world"}));
        System.out.println(longest(new String[]{"a", "ab", "ac"}));
    }
}
```

**Expected output**

```output
world
ab
```

**Time and space:** The sort is `O(n log n * L)`. The set is `O(total letters)` space.

**Edges:** An empty list leaves the best as an empty string. One letter is itself the answer. A missing prefix rejects a longer word. A duplicate of the same word does not grow the length.
:::

6. [Map Sum Pairs](https://leetcode.com/problems/map-sum-pairs/). Insert of a value is `O(L)`. The prefix sum is a walk below, or a running sum on the node.

:::answer
**Answer:** The sum for prefix `ap` is `5`. The sum for `z` is `0`.

`apple` stores `3` on the final `e`. `app` stores `2` on the third `p`. The `ap` node itself is `0`, and below it `2 + 3 = 5`. `z` is missing at the root, so the walk returns `0`.

```java Dsa21I6.java run
public class Dsa21I6 {
    static class Node {
        Node[] next = new Node[26];
        int val;
    }
    static void insert(Node root, String word, int val) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.val = val;
    }
    static int sumBelow(Node n) {
        if (n == null) return 0;
        int s = n.val;
        for (Node child : n.next) s += sumBelow(child);
        return s;
    }
    static int sum(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return sumBelow(cur);
    }
    public static void main(String[] args) {
        // apple 3 plus app 2 is the sum under ap
        Node root = new Node();
        insert(root, "apple", 3);
        insert(root, "app", 2);
        System.out.println(sum(root, "ap"));
        System.out.println(sum(root, "z"));
    }
}
```

**Expected output**

```output
5
0
```

**Time and space:** Insert is `O(L)` time. The prefix sum can walk every node below. Space is `O(total letters)`.

**Edges:** An empty trie returns `0` for every prefix. If the prefix itself is a word, its value is included. Inserting the same word again should overwrite the old value, or the sum doubles. A negative value reduces the sum.
:::

7. [Design Add and Search Words](https://leetcode.com/problems/design-add-and-search-words-data-structure/). A dot can be any letter. The worst branch looks like `O(26^L)`. A normal word is `O(L)`.

:::answer
**Answer:** `pad` is false, `bad` is true, `.ad` is true, and `b..` is true.

`bad`, `dad`, and `mad` are inserted. `p` is not on the root. `bad` walks straight to an end and is true. The first dot of `.ad` tries `b`, `d`, or `m`, and `dad` or `bad` matches. `b..` takes `b` and then any two letters, and `bad` fits.

```java Dsa21I7.java run
public class Dsa21I7 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void add(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(Node n, String word, int i) {
        if (n == null) return false;
        if (i == word.length()) return n.end;
        char ch = word.charAt(i);
        if (ch == '.') {
            for (Node child : n.next) {
                if (search(child, word, i + 1)) return true;
            }
            return false;
        }
        return search(n.next[ch - 'a'], word, i + 1);
    }
    public static void main(String[] args) {
        // a dot tries every child; a normal letter is one step
        Node root = new Node();
        add(root, "bad");
        add(root, "dad");
        add(root, "mad");
        System.out.println(search(root, "pad", 0));
        System.out.println(search(root, "bad", 0));
        System.out.println(search(root, ".ad", 0));
        System.out.println(search(root, "b..", 0));
    }
}
```

**Expected output**

```output
false
true
true
true
```

**Time and space:** A normal word is `O(L)`. A dot branch is worst-case like `O(26^L)`. The nodes are `O(total letters)` space.

**Edges:** An empty search reads the root end, which is false here. One dot of length `1` is true if any one-letter word exists. A duplicate add leaves `end` true. A missing normal letter is false, with no crash.
:::

## Summary

- **1. A tree of letters.** `TrieNode[] next = new TrieNode[26]` and `boolean end`.
- **2. Search versus prefix.** The walk is like insert, with this difference: a missing child does not build a new node.
- **3. Count under a prefix.** The second file inserts three words: `cat`, `car`, and `dog`.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Which part do `cat` and `car` share in the trie, and on which nodes is `end` true?

:::answer
**Answer:** `cat` and `car` share `c` and `a`. `end` is true on `t` and on `r`, and false on `c` and on `a`.

Both words pass through the same `c` node and the same `a` node. `t` is only the last letter of `cat`. `r` is only the last letter of `car`. The shared nodes stay `end == false` because `c` and `ca` are not words.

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

**Time and space:** The two inserts are `O(L)` time. Shared prefix nodes are created once, space `O(total letters)`.

**Edges:** One word has nothing to share, and `end` is only on the last letter. An empty word would set `end` on the root. A duplicate `cat` does not create a second `t`. Another letter between `c` and `a` would break the share.
:::

2. Why is the index of `'c' - 'a'` equal to `2`? What is the index of `a`?

:::answer
**Answer:** `'c' - 'a'` is index `2`. `'a' - 'a'` is index `0`.

`a` is slot `0`, `b` is slot `1`, and `c` is slot `2`. The array is `26` long, so `c` is the third slot and the index is `2` when you count from zero. `a` is the first slot, so the difference is `0`.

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

**Time and space:** One subtraction is `O(1)` time and `O(1)` space. A node holds `26` slots.

**Edges:** `'a'` is always `0`. `'z'` is `25`. An uppercase letter or a digit can fall outside this `26` array. An empty string never computes an index. A duplicate `c` still goes to the same index `2`.
:::

3. Why is `search("ca")` false when the nodes for both `c` and `a` exist?

:::answer
**Answer:** `search("ca")` is false because `end` on `a` is false. Existing nodes do not by themselves make a word.

The walk finds `c`, finds `a`, and the loop ends. The return is `cur.end`, which is false. `ca` was never inserted. `cat` and `car` continue past that node. The middle node is a prefix, not a finished word.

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

**Time and space:** Search is `O(L)` time. The tree of two words is `O(L)` space with the shared prefix.

**Edges:** If `ca` is inserted, search becomes true. An empty string reads the root end, which is false here. A missing `z` has no node, so it is false and never reaches an end flag. A duplicate `cat` does not turn `ca` into a word.
:::

4. Why is `starts("ca")` true, and why is `starts("dog")` false in the first file?

:::answer
**Answer:** `starts("ca")` is true because the path `c` then `a` exists. `starts("dog")` is false because the first file has no `d` on the root.

startsWith does not read `end` on the last node. A complete path is true. The first letter of `dog` is `d`, index `3`, and that slot is null, so it is false on the first letter.

```java Dsa21Q4.java run
public class Dsa21Q4 {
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
    static boolean starts(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // startsWith ignores end; dog is missing at the first letter
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, "dog"));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** The prefix walk is `O(L)` time. The tree is `O(total letters)` space.

**Edges:** An empty prefix is true, a walk of zero steps. One letter `c` is true. `cat` is true too, because a whole word is also a prefix. A duplicate insert does not create `dog` unless `dog` itself is inserted.
:::

5. Which three words does PrefixCount insert? What are the counts for `ca`, `d`, and `z`?

:::answer
**Answer:** The three words are `cat`, `car`, and `dog`. The count for `ca` is `2`, for `d` is `1`, and for `z` is `0`.

Under `ca`, both `t` and `r` have `end` true. Under `d`, only the end of `dog` is true. The slot for `z` is null, so the count walk never starts.

```java Dsa21Q5.java run
public class Dsa21Q5 {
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
        // cat, car, and dog; ca has two ends, d has one, z has none
        Node root = new Node();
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

**Time and space:** Reaching the prefix is `O(L)`, then the count is the size of the subtree. Space is `O(total letters)`.

**Edges:** An empty prefix would count all three words, `3`. With only `cat`, the count for `ca` is `1`. A duplicate `cat` finds `end` already true, so the count does not become `2` twice. A missing prefix is `0`.
:::

6. What does `countEnds` do on a null node, and which number does a node with `end == false` start from?

:::answer
**Answer:** On a null node, `countEnds` returns `0`. A node with `end == false` starts its total at `0`.

A null node has no children, so the recursion stops. If `end` is false, its own share is `0`, then the `26` children are added. The `a` node under `ca` does exactly that: start at `0`, then `1` from `t` and `1` from `r`.

```java Dsa21Q6.java run
public class Dsa21Q6 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static int countEnds(Node n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (Node child : n.next) c += countEnds(child);
        return c;
    }
    public static void main(String[] args) {
        // null contributes nothing; a false end starts the total at 0
        Node n = new Node();
        System.out.println(countEnds(null));
        System.out.println(n.end ? 1 : 0);
    }
}
```

**Expected output**

```output
0
0
```

**Time and space:** The null check is `O(1)`. A full walk is the size of the subtree, worst `O(total letters)`. The stack depth is the height of the tree.

**Edges:** An empty node whose children are all null counts `0` when `end` is false, and `1` when `end` is true. One null child adds `0`. There are no duplicate children. One slot is one child. This method does not build a negative count.
:::

7. If the word `ca` is also inserted, what does the count for the prefix `ca` change from `2` into, and why?

:::answer
**Answer:** The count for prefix `ca` changes from `2` to `3`. The new word is `ca` itself.

Before the insert, `a.end` was false, with `cat` and `car` below, total `2`. Inserting `ca` sets that same `a` node to `end = true`. The starting `1` is now included, `1 + 1 + 1 = 3`: `ca`, `cat`, and `car`.

```java Dsa21Q7.java run
public class Dsa21Q7 {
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
        // inserting ca turns the shared node into a word, so 2 becomes 3
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(withPrefix(root, "ca"));
        insert(root, "ca");
        System.out.println(withPrefix(root, "ca"));
    }
}
```

**Expected output**

```output
2
3
```

**Time and space:** Insert is `O(L)`, and the count is the subtree. Space does not grow by a new node, because the path for `ca` already existed.

**Edges:** Inserting `ca` a second time leaves the count at `3`, because `end` is already true. An empty prefix would include `ca` in the total as well. Inserting `z` is a different branch and does not change the count for `ca`. `end` is a boolean, so it is not a negative number.
:::

## Assignment

On paper, draw a trie in which `cat`, `car`, and `dog` have been inserted. Write every letter from the root. Next to the nodes where `end` is true, write `end`. On `c`, `a`, `d`, and `o` the end is false. On `t`, `r`, and `g` the end is true. The drawing should show two children under `a`: `t` and `r`.

From that drawing, write four answers without running the code. What does `search("car")` return? What does `search("do")` return? What does `starts("do")` return? What does `withPrefix("c")` return, and what does `withPrefix("do")` return? With each answer, write one sentence: how far the path was found, and whether the end mark changed the decision. If a letter is missing, the way `z` is missing, write `0` or `false` at the first missing index, before any recursion. Do not build a new Java file. The drawing and five sentences are enough.

## Q&A

:::qa
In a trie, is the letter stored inside the node or on the edge?
---
In this code there is no character field inside the node. The index of the `next` array is the letter. `0` means `a`, and `2` means `c`. The root does not stand on a letter. The filled slot from the root is the first letter.

When insert sees null at that index, it builds a new node, then `cur` moves there. The common prefix of two words walks on the same nodes. When `car` arrives, `c` and `a` are not built again. Only `r` is new. In an interview, call an array of 26 "one child for each letter."
:::

:::qa
What is the difference between the end mark and the path?
---
A path means the nodes for the letters were found one after another. The path for `ca` exists because of `cat` and `car`. The end mark means insert finished a word on this node. The mark on `a` is false, because `ca` was not inserted. The mark on `t` is true, because `cat` ended there.

`search` returns the mark after the path. If both are present, the result is true. If the path exists and the mark does not, the result is false. `starts` does not look at the mark. If the whole path was found, the result is true. That is why the same `ca` is false in search and true in starts.
:::

:::qa
Why would search("dog") and starts("dog") both be false in the first file?
---
The first file inserts only `cat` and `car`. The slot for `d` on the root stays null. Both methods see null on the first letter. On null they do not build a new node. Only insert builds nodes.

Both return `false`, but this is not the false of `ca`. On `ca` the path is found and the end is false, and that is only the search case. On `dog` the path itself is not found. A missing branch and a missing end mark are different reasons. In the output, `starts("dog")` shows that missing branch.
:::

:::qa
How is the count under a prefix computed?
---
First `withPrefix` walks the letters of the prefix. If it meets null in the middle, it returns `0`, because there is no word of that prefix. `z` does exactly that. If the letters are found, `cur` is on the last prefix node.

`countEnds` recurses from that node. If its own `end` is true, it starts from `1`, otherwise from `0`. Then the count of each child is added. On `ca` the end of `a` is false, both `t` and `r` are true, and the sum is `2`. On `d` the `g` of `dog` is true, and the sum is `1`. Null children return `0` and finish.
:::

:::qa
If the prefix itself is a stored word, does it enter the count?
---
Yes. On the first line, `countEnds` looks at the `end` of the same node where the walk stopped. If `a.end` were true, the count for `ca` would start from `1`, then `cat` and `car` would be added. The total would be `3`.

In this demo `ca` was not inserted, so the start is `0` and `2` comes from below. Keep the rule: the prefix node is also a possible word. Do not count only as far as the children. The first line of the code, `n.end ? 1 : 0`, does that job.
:::

:::qa
Why does this trie not assume capital letters or Unicode?
---
The index `char - 'a'` is correct only when the character is between `a` and `z`. Subtract `a` from `c` and you get `2`, which is inside the array. The code of capital `C` is smaller. After the subtraction the index can be negative, and the array breaks on it.

The words in the demo are `cat`, `car`, and `dog`. On those words the index is safe. If a larger character set is needed, the array of `26` would have to change. That is not the job of this chapter. Here the job is to see the end mark, the prefix, and the count. Keep the letters lowercase, and then you can walk the tree by hand.
:::

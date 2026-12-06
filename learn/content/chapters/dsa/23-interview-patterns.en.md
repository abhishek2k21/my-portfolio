---
title: Interview Patterns
slug: interview-patterns
section: dsa
description: Pick two pointers or a window from the shape of the problem, and a small clue-to-tool map.
tags: [patterns, interviews]
---

## Introduction

A pattern is the name of a shape you have already solved. In an interview a new question often sits on an old shape. The first job is not to write a loop. The first job is to read the clue, then name the tool for that clue. The tool is the chapter where this shape first became code.

Abhishek, you have already read Two Pointers, Sliding Window, Binary Search, Stack, Graphs BFS/DFS, Shortest Path, Tries, and Dynamic Programming. Backtracking is in the previous chapter now. This chapter does not bring a new data structure. There are two solved sketches, both in one file. The third file is a small map: the clue string goes in, and the name of the tool comes out.

The first sketch is the sorted array `1, 2, 4, 7`. The target is `6`. Two pointers stop at indexes `1` and `2`. The values there are `2` and `4`. The print is `two-pointers 1+2`. The index is printed, not the value. The second sketch is a window of length `3` on the array `2, 1, 5, 1, 3`. The best sum is `9`. That window is `5, 1, 3`. The print is `sliding-window 9`.

The map takes three clues to three tools. The tool for `sorted-pair` is two pointers. The tool for `prefix-word` is a trie. The tool for `shortest-hops` is bfs. The code also has a fourth clue, `k-window`, which returns sliding window. `main` does not print it. The three lines are the ones `main` calls.

## 1. Name the shape first

:::company
name: IRCTC
hi: IRCTC ka restaurant id se menu dhoondh hai. Clue se tool ka naam bhi ek lookup hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC as system like IRCTC's can look up a restaurant by id. A clue-to-tool name is the same kind of lookup. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Clue lookup
subtitle: Like IRCTC finding a kitchen from an id
nodes: Clue | Map | Tool
captions: key | lookup | name
pill: ok | ready
step: 1. The clue arrives | A sorted pair is the clue for two pointers | focus: 0
step: 2. The name comes back | A prefix is the clue for a trie, and hops are the clue for bfs | focus: 1
step: 3. Tool | In "Clue lookup", Tool is the last stop, after Map. The note "name" is what you check on this stop: Tool means name at this moment. | focus: 2
:::

### 1.1 Clue then tool

:::steps
title: Clue then tool
subtitle: Like a worked trace of Clue then tool
nodes: k | ca | cat | car
captions: start | check | result | edge
pill: ok | trace
step: 1. k | A clue is the small piece hidden in the sentence of the question. | focus: 0
step: 2. ca | If there is a sorted array and a target sum of two numbers, the clue is a pair, and the tool is two pointers. | focus: 1
step: 3. cat | That is the shape from the Two Pointers chapter. | focus: 2
step: 4. car | If the sum is of continuous numbers, the clue is a window, and the tool is a sliding window. | focus: 3
:::

A clue is the small piece hidden in the sentence of the question. If there is a sorted array and a target sum of two numbers, the clue is a pair, and the tool is two pointers. That is the shape from the Two Pointers chapter. If the sum is of `k` continuous numbers, the clue is a window, and the tool is a sliding window. That is the shape from the Sliding Window chapter.

If the start of a word is asked, such as "which words start with `ca`", the clue is a prefix. The tool is a trie. In the Tries chapter, `cat` and `car` shared `ca`, and `ca` itself was not a stored word. That same difference is useful here. If every edge in a graph is the same and the question is "the fewest edges", the clue is shortest hops. The tool is BFS. In Graphs BFS/DFS and Shortest Path, a queue walked level by level.

Looking up a tool from a clue is the same kind of lookup as finding a restaurant from an id. A system like Swiggy's can do that restaurant lookup. The pattern list here is an analogy for that lookup. It is not a private hash table.

PatternMap writes this habit into code. The method `tool` takes a string. On `sorted-pair` it returns `two pointers`. On `k-window` it returns `sliding window`. On `prefix-word` it returns `trie`. On `shortest-hops` it returns `bfs`. For any other string it returns `restate the clue`. `main` makes three calls, so three lines arrive: `two pointers`, then `trie`, then `bfs`.

Do not make a list to memorize until there is a small example behind each name. The example of a sorted pair is `1, 2, 4, 7` in the next section. The example of a window is `2, 1, 5, 1, 3`. The example of a trie is `cat` and `car`. The example of BFS is a few cities where every road is one hop. Without an example, the name does not hold up in an interview.

### 1.2 Do not start coding blind

The first line of the notebook should be the clue, the second line the name of the tool, and the third line the loop from that chapter. PatternPick keeps that order in the print. First `two-pointers`, then the indexes. On the next line `sliding-window`, then the best sum. The name comes before the answer. This small habit saves you from a large nested loop.

Two nested loops can also find a pair on a sorted array. They add `1` with `2`, `4`, and `7`, then add `2` with the later values. The target `6` will be found. The work gets done and the shape stays hidden. The interviewer gave a sorted array so that you come inward from the two ends. The loop that comes inward is the loop from Two Pointers. Name it first, then write it.

On a window you can also add every block from zero. The sum of each window of length `3` can be computed separately. The correct best, `9`, can be found. The Sliding Window way keeps one running sum, adds the new number, and subtracts the number that fell out. That is the name of the pattern. Even if blind code gives the right answer, the next question, where `k` is large, will get stuck again.

That is why section 2 walks the numbers by hand first, and then the whole file arrives. Do not lift the loop the first time you see the file. First say: this is a sorted pair, and this is a fixed window. Then find those two parts in the code.

## 2. Two solved sketches

:::company
name: Uber
hi: Uber ka order line purana order hata kar naya order jod hai. Yeh queue jaisa slide hai. Yeh khule mein dikhta hai: rider trip maangta hai aur paas ka driver accept karta hai.
en: Uber drops the order that leaves a short line and add the order that arrives. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Order line
subtitle: Like Uber sliding a queue of orders forward
nodes: Leave | Line | Arrive
captions: old | window | new
pill: ok | ready
step: 1. First line | The sum of three orders is 8, in the window 2, 1, 5 | focus: 0
step: 2. Slide | 2 leaves and 3 arrives, and the best sum becomes 9 | focus: 1
step: 3. Arrive | In "Order line", Arrive is the last stop, after Line. The note "new" is what you check on this stop: Arrive means new at this moment. | focus: 2
:::

### 2.1 Sorted pair

:::steps
title: Sorted pair
subtitle: Like a worked trace of Sorted pair
nodes: 1, 2, 4, 7 | 6 | i | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Two indexes are needed whose values add up to 6. | focus: 0
step: 2. 6 | j starts on the right at a.length - 1, which is 3. | focus: 1
step: 3. i | When a match is found, this string is built from the indexes. | focus: 2
step: 4. 0 | is larger than the target. | focus: 3
:::

The array `1, 2, 4, 7` is sorted. The target is `6`. Two indexes are needed whose values add up to `6`. `i` starts on the left at `0`. `j` starts on the right at `a.length - 1`, which is `3`. `pair` starts as `"none"`. When a match is found, this string is built from the indexes.

The first sum is `a[0] + a[3] = 1 + 7 = 8`. `8` is larger than the target. The right value is large, so `j` comes one step left. Now `j = 2`, and the value is `4`.

The second sum is `1 + 4 = 5`. `5` is smaller than the target. The left value is small, so `i` goes one step right. Now `i = 1`, and the value is `2`.

The third sum is `2 + 4 = 6`. The target is found. `pair = i + "+" + j`, which is `"1+2"`. `break` stops the loop. `i < j` does not need to run further.

The print is `two-pointers 1+2`. `1` and `2` are indexes. The values are `a[1]` and `a[2]`, which are `2` and `4`. If you read those two values as the print, the match breaks. The code joins `i` and `j` into the string, not `a[i]`.

The reason for the move is that the array is sorted. If the sum is small, increase the left, because the left is the smaller value. If the sum is large, decrease the right, because the right is the larger value. The two pointers meet in the middle. This is the pair from the Two Pointers chapter. A palindrome there matched letters from the two ends. Here the sum of numbers is matched from the two ends. The shape is the same: one index on the left, one index on the right, and a decision at each step about which side moves.

If the target were `3`, then `1 + 2 = 3` would be found at indexes `0` and `1`. If the target were `100`, the pointers would meet in the middle and `pair` would stay `"none"`. The target in the demo is `6`, so `"none"` does not appear on the screen. The variable is still there, so the place for "not found" is not empty.

### 2.2 Fixed window

The second array is `2, 1, 5, 1, 3`. `k = 3`. The length of the window is fixed. The sum of three continuous numbers is needed, and the largest of those sums. This is a "fixed window." The size of the window does not change in the middle.

The sum of the first three numbers is built directly. At `t = 0, 1, 2`, `sum = 2 + 1 + 5 = 8`. `best` is also `8`. This window is indexes `0` through `2`.

Now the window slides one step to the right. The new number `b[3] = 1` comes in. The old number `b[0] = 2` goes out. The code writes `sum += b[t] - b[t - k]`. At `t = 3` and `k = 3`, so `t - k = 0`. `sum = 8 + 1 - 2 = 7`. `7` is smaller than best, so `best` stays `8`. This window is `1, 5, 1`.

At `t = 4` the new number is `b[4] = 3`. The number that leaves is `b[1] = 1`. `sum = 7 + 3 - 1 = 9`. `9` is larger than best, so `best = 9`. This window is `5, 1, 3`. The loop ends, because the length of the array is `5` and `t` has become equal to it.

The sums of the three windows are `8`, `7`, and `9`. The largest is `9`. The print is `sliding-window 9`. Here `9` is a value, not an index. The line above printed indexes. The line below prints a sum. Do not treat them as one format. The first word of each line is the name of the tool. After that is the answer from that tool.

A short line of orders behaves the same way. Zomato drops the order that leaves and add the order that arrives. The oldest value falls out of the window and the newest value enters. That is a queue-style slide. It is an analogy, not a private queue.

```java PatternPick.java run
public class PatternPick {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println("two-pointers " + pair);
        int[] b = {2, 1, 5, 1, 3};
        int k = 3, sum = 0;
        for (int t = 0; t < k; t++) sum += b[t];
        int best = sum;
        for (int t = k; t < b.length; t++) {
            sum += b[t] - b[t - k];
            if (sum > best) best = sum;
        }
        System.out.println("sliding-window " + best);
    }
}
```

**Expected output**

```output
two-pointers 1+2
sliding-window 9
```

The part at the top of the file is the sorted pair. The part below is the window. Both sit one after the other in `main`. There is no method split between them. While you read, match the `while` of `pair` with section 2.1, and match the `for` of `best` with section 2.2. The first print is the indexes `1+2`. The second print is the sum `9`.

`b[t] - b[t - k]` does two jobs in one expression. `b[t]` is the new right side. `b[t - k]` is the left side that has left the window. The length `k` is constant, so the index that leaves is `t - k`. If `k` changes, this same expression handles the new size. In the demo `k` is `3`.

## 3. A pocket list

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Google Maps suggests products from a prefix. In public, a person searches a place and the map draws a route.
:::

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: route har sadak ko ek hop maan kar kam se kam hops nikal hai.
en: Zomato counts each road as one hop and look for the fewest hops. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Prefix and hops
subtitle: Like Google Maps suggesting products from a typed prefix
nodes: Prefix | Trie | Hops
captions: ca | words | roads
pill: ok | ready
step: 1. Prefix word | cat and car share ca inside a trie | focus: 0
step: 2. Shortest hops | bfs gives the fewest edges when each road is one hop, the way a system like Ola's could count them | focus: 1
step: 3. Hops | In "Prefix and hops", Hops is the last stop, after Trie. The note "roads" is what you check on this stop: Hops means roads at this moment. | focus: 2
:::

### 3.1 Four clues

:::steps
title: Four clues
subtitle: Like a worked trace of Four clues
nodes: tool | sorted-pair | k-window | k
captions: start | check | result | edge
pill: ok | trace
step: 1. tool | The method of PatternMap knows four clues. | focus: 0
step: 2. sorted-pair | On a fifth string it says "restate the clue." These are the four clues. | focus: 1
step: 3. k-window | The array is sorted and the sum of two indexes must equal the target. | focus: 2
step: 4. k | The tool is two pointers. | focus: 3
:::

The `tool` method of PatternMap knows four clues. On a fifth string it says "restate the clue." These are the four clues.

`sorted-pair`. The array is sorted and the sum of two indexes must equal the target. The tool is two pointers. The upper part of PatternPick is this. The chapter is Two Pointers.

`k-window`. The sum of `k` continuous numbers, or a fixed block like that. The tool is a sliding window. The lower part of PatternPick is this. The chapter is Sliding Window. `main` does not print this clue. The method returns it if you call `tool("k-window")`. The returned text will be `sliding window`.

`prefix-word`. There are many words and the question is about their start. The tool is a trie. The chapter is Tries. The shared `ca` of `cat` and `car`, false from search, true from starts, and a prefix count of `2`. When the dictionary is large and a prefix is asked again and again, the trie is that tree. Flipkart suggests products from a prefix. That is an analogy for this clue, not a private trie.

`shortest-hops`. There is a graph, every edge is one hop, and the fewest hops are needed. The tool is bfs. The chapter is Graphs BFS/DFS, and the unweighted distance from Shortest Path. The queue first looks at neighbors at distance `1`, then at distance `2`. The node that is met for the first time is the fewest hops. Ola counts each road as one hop. That is an analogy for this clue, not a private graph.

`main` makes three calls: `sorted-pair`, `prefix-word`, and `shortest-hops`. The three lines are `two pointers`, `trie`, and `bfs`. `k-window` is in the code and not in the output. Read it. Do not search for it in the print.

Besides these four, three tools come from your earlier chapters. Keep them in this same pocket, without a new file.

Binary search is for when the array is sorted and one value, or one boundary, is needed. "Is `4` in this array?" That is not the pair from PatternPick. A pair is the sum of two numbers. Finding one number is the job of throwing away half the range. Look at the middle. If the target is smaller, keep the left half. If it is larger, keep the right half. The chapter is Binary Search. Being sorted is a shared clue. The second part decides: one value means binary search, and a sum from the two ends means two pointers.

A stack is for when the last thing that was opened must be closed first. The brackets `([])` are correct. `([)]` is wrong, because `[` is still open and `)` arrived first. Next greater element sat on this same shape of "the later one, come out first." The chapter is Stack. The order of a queue is the other way around. In a stack the latest item comes out first.

Dynamic programming is for when a larger answer is the sum or the best of smaller answers, and that same smaller answer repeats. On the stairs the value of `ways(4)` was `5`, from `ways(3)` and `ways(2)`. On the knapsack the best for capacity `5` was `7`, with two items taken once each. The chapter is Dynamic Programming. If it is a count of ways, or a best value, and the smaller question keeps coming back, store it. If there is no overlap, recursion can be enough. If there is overlap, open the chapter that stores.

BFS has already appeared in the clue above. The trie has too. Remember them a second time because the line in the map and the example in the chapter are not different things. `shortest-hops` is the same BFS that printed levels in the graph chapter. `prefix-word` is the same trie that did not treat `ca` as a word and did treat it as a prefix.

```java PatternMap.java run
public class PatternMap {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("prefix-word"));
        System.out.println(tool("shortest-hops"));
    }
}
```

**Expected output**

```output
two pointers
trie
bfs
```

`equals` matches the text of a string. Do not think of `==` here. The clue `"sorted-pair"` asks for exactly this spelling. If there is an extra space, no `if` runs, and the method reaches the last line. The meaning of the last line is in the next subsection.

### 3.2 What to do when the clue is new

:::steps
title: What to do when the clue is new
subtitle: Like a worked trace of What to do when the clue is new
nodes: return "restate the clue" | if | k | 1, 2, 4, 7
captions: start | check | result | edge
pill: ok | trace
step: 1. return "restate the clue" | It is an instruction to stop. | focus: 0
step: 2. if | A new sentence arrived and none of the four lines matched, so write the question again in one line. | focus: 1
step: 3. k | While you write, look for these words: sorted, two ends, continuous, prefix, brackets, hops, ways, best value, every arrangement. | focus: 2
step: 4. 1, 2, 4, 7 | After the restate, come back to the pocket list. | focus: 3
:::

`return "restate the clue"` is not a loss. It is an instruction to stop. A new sentence arrived and none of the four `if` lines matched, so write the question again in one line. While you write, look for these words: sorted, two ends, `k` continuous, prefix, brackets, hops, ways, best value, every arrangement.

After the restate, come back to the pocket list. "It is sorted and one place must be found" is binary search. "It is sorted and the sum of two numbers" is two pointers. "Every block has length `k`" is a sliding window. "The start of words" is a trie. "The fewest edges" is BFS. "Matching brackets" is a stack. "How many ways" or "a best value built from smaller answers" is dynamic programming. "Every subset or every order" is backtracking: choose, explore, undo.

If the name still does not form after one line, build an example of four items and solve it by hand. PatternPick already did this, only inside a file. On `1, 2, 4, 7` you yourself saw a large sum first and moved the right side inward. That move is the two-pointer move. Going from `2, 1, 5` to `1, 5, 1`, you subtracted `2` and added `1`. That move is the sliding-window move. The work your hand repeats is the tool.

Do not paste old code onto a new shape. Do not put a trie on the stairs. There is no path of letters in the stairs. Do not put BFS on a sorted pair. There is no graph there. The wrong tool often arrives because the previous chapter is still fresh in memory. Write the clue before the chapter. Then open the chapter.

> Remember this: first the name of the clue, then the tool. Two pointers on a sorted pair. A sliding window on a fixed `k`. A trie on a prefix. BFS on the shortest hops. Dynamic programming when a smaller answer keeps coming back. Binary search when one value is in a sorted array. A stack when the last open bracket must close first.

The pocket list will keep growing. The four lines of this file are its small version. The other tools join in the same way: one clue, one chapter, and one small number you already know. The `5` of `ways(4)`, the `7` of the knapsack, the `ca` of the trie. The bits chapter is separate. Think about bits when the question says `AND`, a set bit, or a power of two. Do not force it into this map.

## Complexity

The name of the pattern tells you the bill. The sorted pair `1, 2, 4, 7` is two pointers, time `O(n)`, space `O(1)`, and only when the array is sorted. A fixed window slides one sum, time `O(n)`, space `O(1)`. An exact partner on unsorted data is a map, average `O(n)` time and `O(n)` space. "Next greater" is a stack, `O(n)`. "Top k" is a heap, `O(n log k)`. "A sum of smaller answers" is DP: stairs `O(n)`, knapsack `O(nW)`.

The wrong pattern has a different bill and can also be a wrong answer. Two pointers on unsorted data can return a false negative in `O(n)` time. A map on a sorted two sum is correct, and the `O(n)` space is wasted. Clue first, then the tool, then the bill. Empty input is different for each pattern: pointers return false, a window returns `0`, a map stays empty, DP hits the base case. When the clue is new, do not paste `O(n^2)` into the list. Say the shape first.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Sorted pair, two pointers | `O(n)` | `O(1)` | The array must be sorted. Unsorted input makes it wrong. |
| Fixed or growing window | `O(n)` | `O(1) or O(k)` | When start only moves forward, the total is `O(n)`. |
| Exact key, hash map | `O(n) average` | `O(n)` | A worst chain is `O(n)`. You do not get order. |
| Next greater, stack | `O(n)` | `O(n)` | Each index is pushed once and popped once. |
| Top k, heap | `O(n log k)` | `O(k)` | Cheaper than a full sort `O(n log n)` when `k` is small. |
| Overlapping subproblems, DP | `O(n) or O(nW)` | `O(1) to O(nW)` | Stairs use two variables. Knapsack uses the capacity table. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Two Sum](https://leetcode.com/problems/two-sum/). An unsorted exact pair is a map. If it is sorted, use two pointers.

:::answer
**Answer:** The indexes are `0+1`. The values are `2` and `7`, and the sum is `9`.

The array is unsorted, so the tool is a map. Index `0` stores `2`. At index `1` the need `9 - 7 = 2` is already in the map. The pair is `0+1`. If it were sorted, two pointers would do it. Here the order is not trusted.

```java Dsa23I1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa23I1 {
    public static void main(String[] args) {
        // unsorted exact pair: remember the index of the complement
        int[] a = {2, 7, 11, 15};
        int target = 9;
        Map<Integer, Integer> seen = new HashMap<>();
        String pair = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                pair = seen.get(need) + "+" + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(pair);
    }
}
```

**Expected output**

```output
0+1
```

**Time and space:** One walk is `O(n)` time. The map is `O(n)` space.

**Edges:** An empty array stays `none`. One element cannot form a complement, so it stays `none`. Two equal values work when the target is their double, using the first index. A negative value stays in the map as itself. A sorted array can use two pointers and `O(1)` extra space.
:::

2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). A window, `O(n)`. The clue is contiguous and no repeat.

:::answer
**Answer:** `abcabcbb` has length `3`. An empty string is `0`.

`abc` reaches length `3`. The second `a` moves the start to just after the old `a`. Later repeats never push the length past `3`. The window is contiguous and has no repeat. An empty string never enters the loop, so the best stays `0`.

```java Dsa23I2.java run
import java.util.Arrays;
public class Dsa23I2 {
    static int length(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            best = Math.max(best, i - start + 1);
        }
        return best;
    }
    public static void main(String[] args) {
        // contiguous window, start jumps past the previous copy
        System.out.println(length("abcabcbb"));
        System.out.println(length(""));
    }
}
```

**Expected output**

```output
3
0
```

**Time and space:** The walk is `O(n)` time. The fixed `128` slots are `O(1)` space.

**Edges:** An empty string is `0`. One character is `1`. All equal characters are `1`. A fully unique string is `n`. A character outside `128` needs a map.
:::

3. [Number of Islands](https://leetcode.com/problems/number-of-islands/). A grid graph, `O(rows * cols)`. The clue is a connected component.

:::answer
**Answer:** There are `2` islands.

The grid is `1 1 0 / 0 1 0 / 0 0 1`. The top-left `1` connects to the `1` on its right and the `1` below that, one component. The bottom-right `1` is separate, with water between them. That second `1` is a new count.

```java Dsa23I3.java run
public class Dsa23I3 {
    static int islands(int[][] g) {
        int count = 0;
        for (int r = 0; r < g.length; r++) {
            for (int c = 0; c < g[0].length; c++) {
                if (g[r][c] == 1) {
                    count++;
                    clear(g, r, c);
                }
            }
        }
        return count;
    }
    static void clear(int[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return;
        g[r][c] = 0;
        clear(g, r + 1, c);
        clear(g, r - 1, c);
        clear(g, r, c + 1);
        clear(g, r, c - 1);
    }
    public static void main(String[] args) {
        // one flood fill per connected component of land
        int[][] g = {{1, 1, 0}, {0, 1, 0}, {0, 0, 1}};
        System.out.println(islands(g));
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Every cell is visited once, `O(rows * cols)` time. The recursion stack is worst-case `O(rows * cols)` space.

**Edges:** An empty grid is `0`, but do not read `g[0]` when the row count is `0`. All zeros are `0`. One `1` is `1`. A diagonal touch is a separate island in this code, because only four directions count.
:::

4. [Course Schedule](https://leetcode.com/problems/course-schedule/). A directed cycle, `O(V + E)`. The clue is prerequisites.

:::answer
**Answer:** `[[1,0]]` can finish, true. `[[1,0],[0,1]]` is a cycle, false.

The first graph is `0 → 1`. Course `0` has indegree `0`, then `1` opens, and both courses are seen. The second graph is `0 → 1` and `1 → 0`. Nobody keeps indegree zero, the queue stays empty, and `seen` never reaches `2`.

```java Dsa23I4.java run
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
public class Dsa23I4 {
    static boolean can(int n, int[][] pre) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : pre) {
            g.get(e[1]).add(e[0]);
            indeg[e[0]]++;
        }
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int seen = 0;
        while (!q.isEmpty()) {
            int u = q.removeFirst();
            seen++;
            for (int v : g.get(u)) {
                if (--indeg[v] == 0) q.add(v);
            }
        }
        return seen == n;
    }
    public static void main(String[] args) {
        // a course can be taken only after its prerequisites, unless a cycle remains
        System.out.println(can(2, new int[][]{{1, 0}}));
        System.out.println(can(2, new int[][]{{1, 0}, {0, 1}}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Kahn's walk is `O(V + E)` time. The indegree array and the lists are `O(V + E)` space.

**Edges:** No prerequisites means every indegree is `0`, true. One course is true. Two courses that depend on each other are false. A duplicate edge can raise indegree an extra time, so count it once.
:::

5. [Merge Intervals](https://leetcode.com/problems/merge-intervals/). Sort in `O(n log n)` then one walk. The clue is overlap.

:::answer
**Answer:** The merged intervals are `1-6`, `8-10`, and `15-18`.

After the sort, `[1,3]` and `[2,6]` overlap, so the end becomes `6`. `[8,10]` starts after `6`, a new piece. `[15,18]` is separate too. The clue is a start that lands inside the current end.

```java Dsa23I5.java run
import java.util.Arrays;
public class Dsa23I5 {
    public static void main(String[] args) {
        // sort by start, then extend the end while the next start overlaps
        int[][] a = {{1, 3}, {2, 6}, {8, 10}, {15, 18}};
        Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
        int start = a[0][0], end = a[0][1];
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < a.length; i++) {
            if (a[i][0] <= end) end = Math.max(end, a[i][1]);
            else {
                if (out.length() > 0) out.append(' ');
                out.append(start).append('-').append(end);
                start = a[i][0];
                end = a[i][1];
            }
        }
        if (out.length() > 0) out.append(' ');
        out.append(start).append('-').append(end);
        System.out.println(out);
    }
}
```

**Expected output**

```output
1-6 8-10 15-18
```

**Time and space:** The sort is `O(n log n)` time. The walk is `O(n)`. Extra space is `O(1)` aside from the output.

**Edges:** An empty list must not read `a[0]`. One interval stays itself. Touching `[1,3]` and `[3,4]` merge under this `<=`. A duplicate of the same interval stays one interval.
:::

6. [Binary Search](https://leetcode.com/problems/binary-search/). A sorted exact value is `O(log n)`. Do not use it on unsorted data.

:::answer
**Answer:** `9` is at index `4`. `2` is absent, so the result is `-1`.

The array is `-1, 0, 3, 5, 9, 12`. The first mid sits near `3` or `5`, `9` is larger, and the right half remains. `9` is found at index `4`. `2` is missing between `0` and `3`, the pointers cross, and the result is `-1`.

```java Dsa23I6.java run
public class Dsa23I6 {
    static int find(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // sorted exact value, half the range falls away each step
        int[] a = {-1, 0, 3, 5, 9, 12};
        System.out.println(find(a, 9));
        System.out.println(find(a, 2));
    }
}
```

**Expected output**

```output
4
-1
```

**Time and space:** A sorted exact value is `O(log n)` time. Extra space is `O(1)`.

**Edges:** An empty array has `hi = -1`, the loop does not run, and the result is `-1`. One element returns `0` on a match and `-1` otherwise. Unsorted data makes this half-range choice wrong. A duplicate `9` returns whichever mid hits it first, not a promise of the leftmost one.
:::

7. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). A count plus a heap is `O(n log k)`. The clue is top k.

:::answer
**Answer:** The top `2` frequent values are `1` and `2`.

`1` appears three times, `2` twice, and `3` once. When the min-heap grows past size `2`, the smallest frequency leaves, which is `3`. `1` and `2` remain. Sort by frequency and the print is `1 2`.

```java Dsa23I7.java run
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
public class Dsa23I7 {
    public static void main(String[] args) {
        // keep a min-heap of size k by frequency
        int[] a = {1, 1, 1, 2, 2, 3};
        int k = 2;
        Map<Integer, Integer> count = new HashMap<>();
        for (int v : a) count.merge(v, 1, Integer::sum);
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[1], y[1]));
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            pq.add(new int[]{e.getKey(), e.getValue()});
            if (pq.size() > k) pq.poll();
        }
        List<int[]> top = new ArrayList<>();
        while (!pq.isEmpty()) top.add(pq.poll());
        top.sort((x, y) -> y[1] == x[1] ? Integer.compare(x[0], y[0]) : Integer.compare(y[1], x[1]));
        System.out.println(top.get(0)[0] + " " + top.get(1)[0]);
    }
}
```

**Expected output**

```output
1 2
```

**Time and space:** The count is `O(n)`. The heap is `O(n log k)` time. The heap is `O(k)` space.

**Edges:** `k = 1` keeps only `1`. An empty array leaves the heap empty, so there are not `k` elements. Equal frequencies break the tie by value. Duplicate values add into the count. They do not stay as separate entries.
:::

8. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). DP is `O(n)` and `O(1)`. The clue is that previous answers add.

:::answer
**Answer:** `n = 3` has `3` paths. `n = 1` has `1` path.

`ways(1) = 1`, `ways(2) = 2`, and `ways(3) = 2 + 1 = 3`. The paths are `1+1+1`, `1+2`, and `2+1`. The clue is that the larger answer is the sum of the two previous smaller answers. Two variables are enough instead of a full table.

```java Dsa23I8.java run
public class Dsa23I8 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // previous answers add: ways(3) is ways(2) + ways(1)
        System.out.println(ways(3));
        System.out.println(ways(1));
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** The DP is `O(n)` time and `O(1)` space.

**Edges:** `n = 1` and `n = 2` are the bases. `n = 0` returns `0` in this code. A negative returns before the loop. If there were no overlap, the store would matter less. Here `ways(1)` is reused by two branches.
:::

## Summary

- **1. Name the shape first.** A clue is the small piece hidden in the sentence of the question.
- **2. Two solved sketches.** Two indexes are needed whose values add up to `6`.
- **3. A pocket list.** The `tool` method of PatternMap knows four clues.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On the array `1, 2, 4, 7` and target `6`, at which indexes do `i` and `j` stop? What are the values there? In the print, is `1+2` the indexes or the values?

:::answer
**Answer:** `i` and `j` stop at indexes `1` and `2`. The values there are `2` and `4`. In the print, `1+2` is the indexes, not the values.

First `1+7 = 8`, so `j` decreases. Then `1+4 = 5`, so `i` increases. Then `2+4 = 6`, indexes `1` and `2`. The code writes `i + "+" + j`, not `a[i]`.

```java Dsa23Q1.java run
public class Dsa23Q1 {
    public static void main(String[] args) {
        // the printed 1+2 is the indexes, while 2 and 4 are the values
        int[] a = {1, 2, 4, 7};
        int i = 0, j = a.length - 1, target = 6;
        String pair = "none";
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) { pair = i + "+" + j; break; }
            if (sum < target) i++;
            else j--;
        }
        System.out.println(i);
        System.out.println(j);
        System.out.println(a[i]);
        System.out.println(a[j]);
        System.out.println(pair);
    }
}
```

**Expected output**

```output
1
2
2
4
1+2
```

**Time and space:** A sorted pair is `O(n)` time and the two indexes are `O(1)` space.

**Edges:** Target `3` is found at indexes `0` and `1`, values `1` and `2`. Target `100` leaves the pair as `none`. One element makes `i < j` false, so the loop does not run. An empty array has `j = -1` and should not be run. Duplicate values stop at the first match.
:::

2. When the first sum is `8`, why does `j` decrease, and when the second sum is `5`, why does `i` increase?

:::answer
**Answer:** The first sum `8` is larger than target `6`, so `j` moves from `3` to `2`. The second sum `5` is smaller, so `i` moves from `0` to `1`.

`a[3]` is the value `7`, which is too big, so the right side decreases. `a[0]` is the value `1`, which is too small once it is paired with `4`, so the left side increases. The sorted order is what makes that direction safe.

```java Dsa23Q2.java run
public class Dsa23Q2 {
    public static void main(String[] args) {
        // too big moves j left; too small moves i right
        int[] a = {1, 2, 4, 7};
        int i = 0, j = 3, target = 6;
        int first = a[i] + a[j];
        j--;
        int second = a[i] + a[j];
        i++;
        System.out.println(first);
        System.out.println(j);
        System.out.println(second);
        System.out.println(i);
    }
}
```

**Expected output**

```output
8
2
5
1
```

**Time and space:** The two steps are `O(1)`. The full pair is `O(n)` time and `O(1)` space.

**Edges:** An equal sum moves no pointer. It breaks. One element does not have these two sums. An empty array has no index `3`. A negative target makes `j` decrease quickly when the values are positive.
:::

3. What are the sums of the windows `2, 1, 5`, then `1, 5, 1`, then `5, 1, 3`? Which window is the best `9`?

:::answer
**Answer:** The sums are `8`, `7`, and `9`. The best `9` is the window `5, 1, 3`.

`2+1+5 = 8`. The slide `8+1-2 = 7` is the window `1, 5, 1`. The slide `7+3-1 = 9` is the window `5, 1, 3`. `9` is the largest of the three.

```java Dsa23Q3.java run
public class Dsa23Q3 {
    public static void main(String[] args) {
        // the best 9 is the last window, 5 + 1 + 3
        int[] b = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = b[0] + b[1] + b[2];
        System.out.println(sum);
        sum += b[3] - b[0];
        System.out.println(sum);
        sum += b[4] - b[1];
        System.out.println(sum);
        System.out.println(b[2] + "," + b[3] + "," + b[4]);
    }
}
```

**Expected output**

```output
8
7
9
5,1,3
```

**Time and space:** The slides are `O(n)` time and `O(1)` space.

**Edges:** `k = 1` makes every element its own window. If `k` equals the length, there is one sum. An empty array cannot build the first window. On negative numbers, seed from the first window, not from zero.
:::

4. At `t = 4`, which number does the code add and which number does it subtract?

:::answer
**Answer:** At `t = 4` the code adds `3` and subtracts `1`.

`b[4] = 3` is the new right. `t - k = 1`, so `b[1] = 1` is the old left that leaves the window. `7 + 3 - 1 = 9`.

```java Dsa23Q4.java run
public class Dsa23Q4 {
    public static void main(String[] args) {
        // t - k is the index that leaves when t arrives
        int[] b = {2, 1, 5, 1, 3};
        int t = 4, k = 3;
        System.out.println(b[t]);
        System.out.println(b[t - k]);
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** One slide is `O(1)` time and `O(1)` space.

**Edges:** At `t = 3` the add is `1` and the subtract is `2`, because `t - k = 0`. With `k = 1` the subtract is `b[t - 1]`. An empty array has no index `4`. A negative `b[t]` is still added. The rule does not change.
:::

5. What do `tool("sorted-pair")`, `tool("prefix-word")`, and `tool("shortest-hops")` return?

:::answer
**Answer:** The returns are `two pointers`, `trie`, and `bfs`.

`sorted-pair` is a sum from the two ends, so two pointers. `prefix-word` is a question about the start of words, so a trie. `shortest-hops` treats every edge as one hop, so bfs. Those are the three lines from `main`.

```java Dsa23Q5.java run
public class Dsa23Q5 {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // three clues from main, three tool names
        System.out.println(tool("sorted-pair"));
        System.out.println(tool("prefix-word"));
        System.out.println(tool("shortest-hops"));
    }
}
```

**Expected output**

```output
two pointers
trie
bfs
```

**Time and space:** Three string checks are `O(1)` time and `O(1)` extra space.

**Edges:** An unknown clue returns `restate the clue`. An empty string does too. `k-window` is in the method and is not one of these three calls. A duplicate call returns the same string again.
:::

6. `k-window` is in the method. Why does `main` not print it, and what would the returned text be if it were called?

:::answer
**Answer:** `main` does not print `k-window` because its three calls are `sorted-pair`, `prefix-word`, and `shortest-hops`. If it were called, the text would be `sliding window`.

The `if` is in the method. `main` never calls it, so the three output lines do not contain that name. The return is a fixed string, not a window sum.

```java Dsa23Q6.java run
public class Dsa23Q6 {
    static String tool(String clue) {
        if (clue.equals("sorted-pair")) return "two pointers";
        if (clue.equals("k-window")) return "sliding window";
        if (clue.equals("prefix-word")) return "trie";
        if (clue.equals("shortest-hops")) return "bfs";
        return "restate the clue";
    }
    public static void main(String[] args) {
        // main prints three other clues, so k-window stays unprinted
        String[] printed = {"sorted-pair", "prefix-word", "shortest-hops"};
        boolean shown = false;
        for (String clue : printed) if (clue.equals("k-window")) shown = true;
        System.out.println(tool("k-window"));
        System.out.println(shown);
    }
}
```

**Expected output**

```output
sliding window
false
```

**Time and space:** One equals check is `O(1)` time and `O(1)` space.

**Edges:** A wrong spelling such as `k window` returns `restate the clue`. An empty clue does too. Calling `k-window` twice returns the same text both times. A different case, `K-window`, does not match.
:::

7. In a sorted array the only question is whether `4` is present. Which tool and which chapter replace two pointers?

:::answer
**Answer:** The tool is binary search, and the chapter is Binary Search. `4` is at index `2`.

The question asks for one value, not the sum of two numbers. The array is sorted. The mid lands near `2` or `4` and finds `4` equal. Two pointers were for a pair. Finding one number throws away half the range.

```java Dsa23Q7.java run
public class Dsa23Q7 {
    static int find(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // one sorted value is binary search, not a two-pointer pair
        int[] a = {1, 2, 4, 7};
        System.out.println(find(a, 4));
        System.out.println("binary search");
    }
}
```

**Expected output**

```output
2
binary search
```

**Time and space:** Binary search is `O(log n)` time and `O(1)` space.

**Edges:** If `4` is absent, the result is `-1`. One element `4` is index `0`. An empty array is `-1`. Do not run binary search on an unsorted array. A duplicate `4` returns whichever mid matches first.
:::

## Assignment

Write three interview sentences. Under each one, write the name of the tool, the name of the chapter, and one small number or word that comes from that chapter. The first sentence: a value must be found in a sorted array. The tool should be binary search, and as an example the index of `4` in the array `1, 2, 4, 7`. The second sentence: the brackets `([])` are correct and `([)]` are wrong. The tool should be a stack. The third sentence: among the words `cat`, `car`, and `dog`, how many start with `ca`. The tool should be a trie, and the count is `2`.

Then write two more sentences in your own words. One is stairs: how many ways are there at `n = 4`, the tool is dynamic programming, and the answer is `5`. One is a graph: every road is one hop, and the fewest hops from home to the office, the tool is BFS. In the last paragraph, write why the first line of PatternPick prints the indexes `1` and `2`, not the values `2` and `4`, and which three numbers add up to the `9` on the second line. Do not build a new Java file. Five sentences and that last paragraph are the assignment.

## Q&A

:::qa
What is the first step of choosing a pattern in an interview?
---
First write the name of the clue. A sorted pair, a fixed window, a prefix, shortest hops, brackets, or a repeated smaller answer. Do not start a loop without the name. The print of PatternPick also puts the tool name first: `two-pointers 1+2` and `sliding-window 9`.

Then open the chapter of that name. Two Pointers, Sliding Window, Tries, Graphs BFS/DFS, Stack, Binary Search, or Dynamic Programming. The small file in the chapter is that loop. A new question is a copy of that loop, not a new language. If the name does not form, follow the last line of PatternMap: write the clue again in one sentence.
:::

:::qa
On a sorted array, when is the tool two pointers and when is it binary search?
---
Both tools ask for a sorted array. The decision comes from the other part. If one value must be found, or the first place where a condition changes, it is binary search. You go to the middle and drop half the range. That is the Binary Search chapter.

If two indexes are needed whose sum is the target, it is two pointers. Start from the left and the right. If the sum is small, increase the left. If the sum is large, decrease the right. In PatternPick, `1 + 7` was large, `1 + 4` was small, and `2 + 4` was the target `6`. The indexes are `1` and `2`. This is the pair clue, not the clue "is `4` present."
:::

:::qa
Why does the running sum in a fixed window not build the whole sum again?
---
The length of the window, `k`, is constant. When it moves one step right, one new number comes in and one old number goes out. The other numbers stay. Adding them again from zero repeats the same work.

The code writes `sum += b[t] - b[t - k]`. The sum of `2, 1, 5` is `8`. The next window is `8 + 1 - 2 = 7`. After that, `7 + 3 - 1 = 9`. The best is `9`, the window `5, 1, 3`. `t - k` is the index that went out. Because `k = 3`, this index is three places back. This is the fixed form from the Sliding Window chapter.
:::

:::qa
On which sentence will you recognize a trie, BFS, and a stack?
---
A trie is the sentence that has many words and asks about their start. The prefix of `cat` and `car` is `ca`. Search does not treat `ca` as a word, starts treats it as a prefix, and the count gives `2`. The chapter is Tries. PatternMap returns `trie` for this clue. A product prefix, the way a search box could suggest items, is this same tool.

BFS is the sentence that has a graph and the fewest hops, with every edge the same. The queue walks level by level. The chapters are Graphs BFS/DFS and Shortest Path. The map returns `bfs` for this clue. Counting road segments as hops is this same tool. A stack is the sentence in which the last thing opened must close first. `([])` is correct, and `([)]` is wrong. The chapter is Stack. The stack is not in the three prints of the map. Recognize it from the sentence.
:::

:::qa
How will the dynamic programming clue be remembered from the stairs and the knapsack?
---
The clue is that a larger answer is built from smaller answers and that same smaller answer repeats. On the stairs the value of `ways(4)` is `5`, because `ways(3)` and `ways(2)` are added. `ways(2)` is used in two places. Two variables store it.

On the knapsack the best value at capacity `5` is `7`. The item of weight `2` and value `3`, and the item of weight `3` and value `4`, each come once. `dp[5]` is that store. When the sentence says "how many ways" or "best value", and the small pieces are the same, open the Dynamic Programming chapter. If overlap is not visible, first write a small case with recursion. Then see which number was asked for twice.
:::

:::qa
When the clue is not in the map, what should the first line say?
---
`restate the clue`. Write the question in one sentence, in your own words. In that sentence, look for sorted, window, prefix, hops, brackets, ways, or every arrangement. Take the tool of the word you find from the list above.

Then build a hand example of four items. The move you repeat is the pattern. Moving the right side inward is two pointers. Subtracting the number that left is a sliding window. Looking at the neighbors of a level is BFS. Looking at an end mark is a trie. Adding the previous answer is dynamic programming. The name comes from that move, not from the memory of the previous chapter.
:::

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
name: Swiggy
hi: Ek system jaise Swiggy ka restaurant id se menu dhoondh sakta hai. Clue se tool ka naam bhi ek lookup hai. Yeh Swiggy ka private hash nahi hai.
en: A system like Swiggy's can look up a restaurant by id. A clue-to-tool name is the same kind of lookup. This is not Swiggy's private hash table.
:::

:::steps
title: Clue lookup
subtitle: Like Swiggy finding a kitchen from an id
nodes: Clue | Map | Tool
captions: key | lookup | name
pill: ok | ready
step: 1. The clue arrives | A sorted pair is the clue for two pointers | focus: 0
step: 2. The name comes back | A prefix is the clue for a trie, and hops are the clue for bfs | focus: 1
step: 3. Tool | This node is Tool. Its role in the picture is name. | focus: 2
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
name: Zomato
hi: Ek system jaise Zomato ka order line purana order hata kar naya order jod sakta hai. Yeh queue jaisa slide hai. Yeh Zomato ka private queue nahi hai.
en: A system like Zomato's could drop the order that leaves a short line and add the order that arrives. This is a queue-style analogy, not Zomato's source code.
:::

:::steps
title: Order line
subtitle: Like Zomato sliding a queue of orders forward
nodes: Leave | Line | Arrive
captions: old | window | new
pill: ok | ready
step: 1. First line | The sum of three orders is 8, in the window 2, 1, 5 | focus: 0
step: 2. Slide | 2 leaves and 3 arrives, and the best sum becomes 9 | focus: 1
step: 3. Arrive | This node is Arrive. Its role in the picture is new. | focus: 2
:::

### 2.1 Sorted pair

:::steps
title: Sorted pair
subtitle: Like a worked trace of Sorted pair
nodes: 1, 2, 4, 7 | 6 | i | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Two indexes are needed whose values add up to . | focus: 0
step: 2. 6 | starts on the right at , which is . | focus: 1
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

A short line of orders behaves the same way. A system like Zomato's could drop the order that leaves and add the order that arrives. The oldest value falls out of the window and the newest value enters. That is a queue-style slide. It is an analogy, not a private queue.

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
name: Flipkart
hi: Ek system jaise Flipkart ka search box prefix se product suggest kar sakta hai. Yeh Flipkart ka private trie nahi hai.
en: A system like Flipkart's could suggest products from a prefix. This is an analogy, not Flipkart's source code.
:::

:::company
name: Ola
hi: Ek system jaise Ola ka route har sadak ko ek hop maan kar kam se kam hops nikal sakta hai. Yeh Ola ka private graph nahi hai.
en: A system like Ola's could count each road as one hop and look for the fewest hops. This is an analogy, not Ola's source code.
:::

:::steps
title: Prefix and hops
subtitle: Like Flipkart suggesting products from a typed prefix
nodes: Prefix | Trie | Hops
captions: ca | words | roads
pill: ok | ready
step: 1. Prefix word | cat and car share ca inside a trie | focus: 0
step: 2. Shortest hops | bfs gives the fewest edges when each road is one hop, the way a system like Ola's could count them | focus: 1
step: 3. Hops | This node is Hops. Its role in the picture is roads. | focus: 2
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

`prefix-word`. There are many words and the question is about their start. The tool is a trie. The chapter is Tries. The shared `ca` of `cat` and `car`, false from search, true from starts, and a prefix count of `2`. When the dictionary is large and a prefix is asked again and again, the trie is that tree. A system like Flipkart's could suggest products from a prefix. That is an analogy for this clue, not a private trie.

`shortest-hops`. There is a graph, every edge is one hop, and the fewest hops are needed. The tool is bfs. The chapter is Graphs BFS/DFS, and the unweighted distance from Shortest Path. The queue first looks at neighbors at distance `1`, then at distance `2`. The node that is met for the first time is the fewest hops. A system like Ola's could count each road as one hop. That is an analogy for this clue, not a private graph.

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
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). A window, `O(n)`. The clue is contiguous and no repeat.
3. [Number of Islands](https://leetcode.com/problems/number-of-islands/). A grid graph, `O(rows * cols)`. The clue is a connected component.
4. [Course Schedule](https://leetcode.com/problems/course-schedule/). A directed cycle, `O(V + E)`. The clue is prerequisites.
5. [Merge Intervals](https://leetcode.com/problems/merge-intervals/). Sort in `O(n log n)` then one walk. The clue is overlap.
6. [Binary Search](https://leetcode.com/problems/binary-search/). A sorted exact value is `O(log n)`. Do not use it on unsorted data.
7. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). A count plus a heap is `O(n log k)`. The clue is top k.
8. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). DP is `O(n)` and `O(1)`. The clue is that previous answers add.
## Summary

- **1. Name the shape first.** A clue is the small piece hidden in the sentence of the question.
- **2. Two solved sketches.** Two indexes are needed whose values add up to `6`.
- **3. A pocket list.** The `tool` method of PatternMap knows four clues.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On the array `1, 2, 4, 7` and target `6`, at which indexes do `i` and `j` stop? What are the values there? In the print, is `1+2` the indexes or the values?

:::answer
Start from `1, 2, 4, 7`, `6`, `i`, `j`. The first sketch is the sorted array `1, 2, 4, 7`. Two pointers stop at indexes `1` and `2`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. When the first sum is `8`, why does `j` decrease, and when the second sum is `5`, why does `i` increase?

:::answer
Start from `8`, `j`, `5`, `i`. The first sketch is the sorted array `1, 2, 4, 7`. Two pointers stop at indexes `1` and `2`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. What are the sums of the windows `2, 1, 5`, then `1, 5, 1`, then `5, 1, 3`? Which window is the best `9`?

:::answer
Start from `2, 1, 5`, `1, 5, 1`, `5, 1, 3`, `9`. The first line of the notebook should be the clue, the second line the name of the tool, and the third line the loop from that chapter. PatternPick keeps that order in the print. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. At `t = 4`, which number does the code add and which number does it subtract?

:::answer
Start from `t = 4`. The map takes three clues to three tools. The tool for `sorted-pair` is two pointers. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. What do `tool("sorted-pair")`, `tool("prefix-word")`, and `tool("shortest-hops")` return?

:::answer
Start from `tool("sorted-pair")`, `tool("prefix-word")`, `tool("shortest-hops")`. The map takes three clues to three tools. The tool for `sorted-pair` is two pointers. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. `k-window` is in the method. Why does `main` not print it, and what would the returned text be if it were called?

:::answer
Start from `k-window`, `main`. The sum of `k` continuous numbers, or a fixed block like that. The method returns it if you call `tool("k-window")`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. In a sorted array the only question is whether `4` is present. Which tool and which chapter replace two pointers?

:::answer
Start from `4`. A clue is the small piece hidden in the sentence of the question. If there is a sorted array and a target sum of two numbers, the clue is a pair, and the tool is two pointers. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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

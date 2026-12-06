---
title: Arrays
slug: arrays
section: javascript
code: js
description: "Index, length, push, map, and filter."
tags: [javascript, arrays, map, filter]
---

## Introduction

An array is an ordered list. The first item is at index 0, not 1. length is the count of items. The last index is length - 1. You add at the end with push. map runs a function on each item and builds a new array. filter keeps only the items that pass a test. The old array does not change from map or filter.

typeof [] is object. The array check is Array.isArray. Do not put for...in on an array. for...of gives values. Use a classic for when you need the index. The sample Stops.js prints cities. Prices.js prints tax and a filter. Both run in Node. Treating a list as a string is wrong. Characters of a string are not an array until you split.

## 1. Create and read

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: Create and read
subtitle: Like Flipkart showing three stops
nodes: 0 | length | last
captions: Pune | 3 | Goa
pill: ok | focus
step: 1. First | stops[0] is Pune. | focus: 0
step: 2. Count | length is 3 before push. | focus: 1
step: 3. Last | After push the last item is Goa. | focus: 2
:::

### 1.1 Index 0

:::steps
title: Index 0
subtitle: Like Flipkart and Index 0
nodes: 0 | length | last
captions: Pune | 3 | Goa
pill: ok | focus
step: 1. First | stops[0] is Pune. | focus: 0
step: 2. Count | length is 3 before push. | focus: 1
step: 3. Last | After push the last item is Goa. | focus: 2
:::

const stops = ["Pune", "Satara", "Kolhapur"] is an array of three strings. Square brackets are the literal. stops[0] is the first item. stops[1] is the second. stops[3] is undefined before push, because length is 3 and the valid indexes are 0, 1, and 2. The last item is stops[stops.length - 1]. Do not write a number index when the length can change. length is a property, not a method. stops.length() is an error. The sample prints Pune and 3 first.

push adds at the end and returns the new length. The sample ignores that return and prints the item. After push("Goa"), length is 4 and the last item is Goa. pop removes the last item and returns it. shift removes the first. unshift adds at the front. shift and unshift slide the other indexes, so they are expensive on a large list. Work from the end unless the order is already fixed. In the assignment, pop and show length back at 3.

Index 0 is the first city. push adds at the end. length goes from 3 to 4.

```js Stops.js run
// Index 0 is the first item
const stops = ["Pune", "Satara", "Kolhapur"];
console.log(stops[0]);
console.log(stops.length);
stops.push("Goa");
console.log(stops[stops.length - 1]);
console.log(stops.length);
```

**Expected output**

```output
Pune
3
Goa
4
```

### 1.2 Copy and the same array

:::steps
title: Copy and the same array
subtitle: Like Flipkart and Copy and the same array
nodes: Assign | Slice | Same
captions: name | copy | mutate
pill: ok | focus
step: 1. Two names | const b = a is two names for the same array. | focus: 0
step: 2. Slice | slice gives a new array. | focus: 1
step: 3. Mutate | push changes that same array. | focus: 2
:::

const copy = stops is not a copy. Both names see one array. copy.push("X") changes stops too. A new array comes from slice: stops.slice() is the whole copy, stops.slice(0, 2) is the first two items. slice does not touch the old one. The spread [...stops] is also a new array, one level deep. Objects inside are still shared. At the start the list is strings, so spread is enough. Nested objects come later. const does not stop push. It stops reassignment.

Array.isArray(stops) is true. Array.isArray("Pune") is false. typeof is string or object, but both an array and a plain object report object. That is why Array.isArray exists. An empty array [] is truthy, from the conditions chapter. Check empty with length 0. A sparse array, such as [1, , 3], keeps a hole and map skips that hole. Do not make holes. Keep a dense list. The delete operator makes a hole at an index. Use pop or splice.

## 2. map and filter

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: map and filter
subtitle: Like Flipkart showing a price list
nodes: Each | Return | Old
captions: price | plus 2 | same
pill: ok | focus
step: 1. Each item | map runs the function on every price. | focus: 0
step: 2. Return | The function's return is the new item. | focus: 1
step: 3. Old stays | prices stays the same. | focus: 2
:::

### 2.1 map builds a new array

:::steps
title: map builds a new array
subtitle: Like Flipkart and map builds a new array
nodes: Each | Return | Old
captions: price | plus 2 | same
pill: ok | focus
step: 1. Each item | map runs the function on every price. | focus: 0
step: 2. Return | The function's return is the new item. | focus: 1
step: 3. Old stays | prices stays the same. | focus: 2
:::

prices.map((price) => price + 2) builds a new array. 10, 25, 5, and 40 become 12, 27, 7, and 42. The arrow is the one from the functions chapter. map keeps the return value. If the arrow uses braces and you forget return, the new array fills with undefined. The expression form gives the value without writing return. The sample uses the expression form. map does not change the original. prices.join(",") at the end still shows 10,25,5,40. That is the proof.

map can also give the index: (price, index) => ... The second parameter is the index. Use it when position matters. Otherwise keep one parameter. map keeps one result for every item. The length stays the same. If you want to drop some items, do not use map. Use filter. You can chain them: prices.filter(...).map(...). Shrink first, then change, so map runs on fewer items. A chain builds a new array at each step.

### 2.2 filter tests

:::steps
title: filter tests
subtitle: Like Flipkart and filter tests
nodes: Test | Keep | Join
captions: >= 20 | 25 and 40 | comma
pill: ok | focus
step: 1. Test | If the test is true, the item stays. | focus: 0
step: 2. Keep | 25 and 40 pass. | focus: 1
step: 3. Join | join makes one string with commas. | focus: 2
:::

filter keeps, in a new array, the items for which the function returns true. price >= 20 keeps 25 and 40. 10 and 5 do not stay. The test should be a boolean. If you return price itself, the truthy rule applies: 0 would drop, because 0 is falsy. Always return a comparison. filter does not change the original either. The third line of the sample is the old array. find returns the first match, not an array. some gives true or false if any match. every is true when all match.

join(",") turns the array into a string. The default is a comma. join("") sticks items together. split is the reverse: "a,b".split(",") builds an array. The sample uses join so the list shows on one line. console.log(array) also works, and the spaces should stay stable across Node versions. join locks the format. Sorting numbers needs (a, b) => a - b, or 10 and 9 arrive in string order. The sample does not sort. The order is the order in the literal.

map builds a new array, adding 2 to each price. filter keeps prices that are at least 20. The old array stays the same.

```js Prices.js run
// map and filter return new arrays
const prices = [10, 25, 5, 40];
const withTax = prices.map((price) => price + 2);
const costly = prices.filter((price) => price >= 20);
console.log(withTax.join(","));
console.log(costly.join(","));
console.log(prices.join(","));
```

**Expected output**

```output
12,27,7,42
25,40
10,25,5,40
```

## 3. Loops and methods

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: Loops and methods
subtitle: Like Flipkart showing a total
nodes: of | Index | in
captions: value | for | avoid
pill: ok | focus
step: 1. Values | for...of gives each value. | focus: 0
step: 2. Index | Use a classic for when you need the index. | focus: 1
step: 3. Avoid in | for...in gives keys, not values. | focus: 2
:::

### 3.1 for...of

:::steps
title: for...of
subtitle: Like Flipkart and for...of
nodes: of | Index | in
captions: value | for | avoid
pill: ok | focus
step: 1. Values | for...of gives each value. | focus: 0
step: 2. Index | Use a classic for when you need the index. | focus: 1
step: 3. Avoid in | for...in gives keys, not values. | focus: 2
:::

for (const price of prices) gives each number, not the index. That is enough to build a total. let total = 0 outside the loop, total += price inside. const price because you do not reassign the loop variable. When you need the index, use for (let i = 0; i < prices.length; i += 1) and prices[i]. Do not use for...in. It gives "0", "1" as strings and sometimes extra keys. The conditions chapter gave this warning. Array methods hide the loop. When the total is one number, for...of is direct.

reduce accumulates one number or object. prices.reduce((sum, price) => sum + price, 0) gives the total. The second argument 0 is the starting sum. reduce is powerful and heavy to read. At the start, write the total with for...of until reduce looks straight. forEach is only for a side effect and does not build a new array. Do not write forEach in place of map. The sample shows map and filter, not forEach. When you want a list back, use map or filter. When you want one number, use a loop or reduce.

### 3.2 splice and slice

:::steps
title: splice and slice
subtitle: Like Flipkart and splice and slice
nodes: slice | splice | Copy
captions: safe | mutates | prefer slice
pill: ok | focus
step: 1. slice | slice gives a new array and leaves the old one. | focus: 0
step: 2. splice | splice cuts out of the same array. | focus: 1
step: 3. Prefer slice | Keep slice unless you mean to mutate. | focus: 2
:::

slice(start, end) does not include end. slice(1, 3) takes indexes 1 and 2. A negative index counts from the end. slice(-1) is a new array of the last item. splice(start, deleteCount) changes the same array and returns the removed items. splice(1, 1) removes index 1. That is dangerous when two names share one array. The sample does not use splice. In the assignment, use slice to build a new array of the first two prices and show the old join unchanged.

includes searches with ===. prices.includes(25) is true. indexOf gives the first index, or -1 when it is missing. find returns the item. findIndex returns the index. On a list of objects, includes looks at identity, not the data inside. Two different { id: 1 } objects do not match with includes. Then write find((item) => item.id === 1). That connects to the objects chapter. For now includes is enough on numbers and strings. Copy before sort, because sort changes the original.

## 4. A wrong index

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: A wrong index
subtitle: Like Flipkart showing an off-by-one
nodes: length | Last | Past
captions: count | minus 1 | undefined
pill: ok | focus
step: 1. Count | length is the count of items. | focus: 0
step: 2. Last index | The last index is length - 1. | focus: 1
step: 3. Past the end | stops[length] is undefined. | focus: 2
:::

### 4.1 length minus one

:::steps
title: length minus one
subtitle: Like Flipkart and length minus one
nodes: length | Last | Past
captions: count | minus 1 | undefined
pill: ok | focus
step: 1. Count | length is the count of items. | focus: 0
step: 2. Last index | The last index is length - 1. | focus: 1
step: 3. Past the end | stops[length] is undefined. | focus: 2
:::

Three items have length 3 and the last index is 2. stops[3] is undefined. That is why the loop test is i < length, not i <= length. i <= length reads undefined on one extra iteration, and a total can become NaN if you add it. The sample takes the last item with length - 1, not by writing the number 2. After push that index becomes 3. A hard-coded 2 stays stuck on the old length. Whenever the list changes, take the index from length.

A negative index in brackets is undefined. stops[-1] is undefined. slice(-1) is not. Brackets accept 0 and indexes above it, and treat other keys differently. slice understands negative. Do not mix the two. On an empty array, [0] is undefined and length is 0. The loop does not run, which is right. With one item, index 0 is both first and last. In tests, keep length 0, length 1, and many items. Off-by-one shows up on those three.

### 4.2 A list, not a string

:::steps
title: A list, not a string
subtitle: Like Flipkart and A list, not a string
nodes: Array | String | Split
captions: items | chars | when needed
pill: ok | focus
step: 1. Array | An array holds items. | focus: 0
step: 2. String | A string holds characters. | focus: 1
step: 3. Split | split is for when you build an array from a string. | focus: 2
:::

stops.push adds a city. stops + "Goa" turns the array into a string and sticks, because plus coerces. The result is a comma-separated string, not an array. Avoid that bug with push. Dropping an array into a template also makes a string. Use join when you want a string on purpose. The sample join is only for the print. The calculation stays on the array. String methods such as toUpperCase are not on the array. If the item is a string, call item.toUpperCase() on the item, not on the array.

The core of the arrays chapter: index 0, length - 1, push, map for a new array, filter for a selection, and the original stays safe. The next chapter is objects, where a list of objects arrives. Then map will read item.price. For now the items themselves are numbers and strings. Remember the sample outputs: Pune, 3, Goa, 4, and 12,27,7,42 then 25,40 then the old list. Predict them and run the file. If the third line changes, someone mutated the original. map and filter do not do that.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The first item is at index zero. | The first item is index zero.
line: The last index is length minus one. | The last index is length minus one.
line: push adds at the end of the same array. | push adds at the end of the same array.
line: map returns a new array and leaves the old one. | map returns a new array.
line: filter keeps items whose test is true. | filter keeps items with a true test.
line: Do not use for in on an array. | Do not use for in on an array.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Create and read.** const stops = ["Pune", "Satara", "Kolhapur"] is an array of three strings. Square brackets are the literal. stops[0] is the first item. stops[1] is the second. stops[3] is undefined before push, because length is 3 and the valid indexes are 0, 1, and 2. The last item is stops[stops.length - 1]. Do not write a number index when the length can change. length is a property, not a method. stops.length() is an error. The sample prints Pune and 3 first.
- **2. map and filter.** prices.map((price) => price + 2) builds a new array. 10, 25, 5, and 40 become 12, 27, 7, and 42. The arrow is the one from the functions chapter. map keeps the return value. If the arrow uses braces and you forget return, the new array fills with undefined. The expression form gives the value without writing return. The sample uses the expression form. map does not change the original. prices.join(",") at the end still shows 10,25,5,40. That is the proof.
- **3. Loops and methods.** for (const price of prices) gives each number, not the index. That is enough to build a total. let total = 0 outside the loop, total += price inside. const price because you do not reassign the loop variable. When you need the index, use for (let i = 0; i < prices.length; i += 1) and prices[i]. Do not use for...in. It gives "0", "1" as strings and sometimes extra keys. The conditions chapter gave this warning. Array methods hide the loop. When the total is one number, for...of is direct.
- **4. A wrong index.** Three items have length 3 and the last index is 2. stops[3] is undefined. That is why the loop test is i < length, not i <= length. i <= length reads undefined on one extra iteration, and a total can become NaN if you add it. The sample takes the last item with length - 1, not by writing the number 2. After push that index becomes 3. A hard-coded 2 stays stuck on the old length. Whenever the list changes, take the index from length.

## Practice Questions

1. What is the last index of three items?

:::answer
**Answer:** 2. length is 3 and the last index is length - 1.

1. The index starts at 0.
2. stops[3] is undefined before push.
3. A hard-coded 2 can be wrong after push.

**Edges:** stops[-1] is undefined. slice(-1) is not.
:::

2. Why is const copy = stops not a copy?

:::answer
**Answer:** Both names see one array. push shows up on both.

1. slice() gives a new array.
2. spread is also a new array, one level.
3. const does not stop push.

**Edges:** Objects inside are still shared after spread.
:::

3. Why does map not change the original?

:::answer
**Answer:** It returns a new array. prices.join at the end shows the old list.

1. Plus 2 on 10, 25, 5, 40 gives 12, 27, 7, 42.
2. Forgetting return inside braces fills undefined.
3. The length stays the same.

**Edges:** Dropping items is filter, not map.
:::

4. Why can filter drop a 0?

:::answer
**Answer:** If you return price, 0 is falsy. Return a comparison.

1. price >= 20 is a boolean.
2. 25 and 40 pass.
3. find gives the first item, not an array.

**Edges:** some and every give a boolean.
:::

5. Why not for...in on an array?

:::answer
**Answer:** It gives keys, sometimes extra ones, and the indexes are strings.

1. for...of for values.
2. A classic for for the index.
3. forEach is not a replacement for map.

**Edges:** reduce accumulates a total and is heavy to read.
:::

6. Why does sort change the original?

:::answer
**Answer:** sort mutates. Copy with slice first.

1. A number sort needs (a, b) => a - b.
2. The default sort is string order.
3. splice also mutates. slice does not.

**Edges:** includes looks at identity on objects.
:::

## Assignment

Run Stops.js and match Pune, 3, Goa, and 4. Then pop and show length 3. Make const copy = stops, push, and show both lengths stay equal. Build a separate copy with slice(). Run Prices.js. The third line should be 10,25,5,40. Run the map arrow with braces and no return, see undefined, then put the expression form back. Keep the filter test as price >= 20. In a note, write that the index starts at 0 and that map does not change the original.

## Q&A

:::qa
Why does an array index start at 0?
---
The first item is index 0. Three items use indexes 0, 1, and 2. length is 3. The last index is length - 1. stops[length] is undefined.

Keep the loop at i < length. A hard-coded index breaks after push. A negative bracket is undefined. slice understands negative.
:::

:::qa
What is the difference between push and plus?
---
push adds an item to the array and changes length. Plus turns the array into a string and sticks. For a calculation, use push or concat.

concat gives a new array. push changes the same one. const blocks reassignment, not push. pop removes the last item.
:::

:::qa
How do map and filter leave the original?
---
Both return a new array. map keeps a new value for every item, same length. filter keeps only true tests. The third line of the sample is the old prices.

An arrow with braces needs return. The test should be a boolean, or 0 drops because it is falsy. Chain filter first, then map.
:::

:::qa
Why is Array.isArray better than typeof?
---
typeof [] is object, and a plain object is also object. Array.isArray([]) is true and Array.isArray({}) is false. It is false for a string.

An empty array is truthy. Check empty with length === 0. for...in gives keys on an array. for...of gives values.
:::

:::qa
Which of slice and splice mutates?
---
splice cuts the same array. slice gives a new array and leaves the old one. The end index is not included in slice.

sort also changes the original. Copy with slice first. If two names share one array, splice hurts both.
:::

:::qa
Why does the default number sort look backwards?
---
The default sort uses character codes, like strings. In 10 and 9, 1 can come first. A number sort is (a, b) => a - b.

sort changes the original. For display, keep slice().sort(...). The sample does not sort. It keeps the literal order.
:::


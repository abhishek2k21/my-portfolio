---
title: Collections class
slug: collections-class
section: java-core
description: The Collections class sorts, reverses, and searches a list, and it is not a list itself.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

You can write a sort by hand. When the list is already there and the elements know their order, do not write it by hand. `Collections.sort` sorts a `List` of strings. `binarySearch` then finds Meera without a walk from the start. That search is right only while the list is still sorted. A search on a reversed list returns a negative number. People do not read that number as "missing". An interviewer wants the sort. They want the sorted-list rule. They want `min` and `max`. They want the difference between this class and `Arrays`. Where you'll see this in a real job: a fee list you sort once, before the names on the receipt.

## Definition

`Collections` is a class of static methods. Static means you call the method on the class name, with no object. These methods run on lists and on other collections. `Collections` is not itself a list. `sort`, `reverse`, `min`, `max`, `frequency`, and `binarySearch` are the methods a fresher is asked to use.

Tiny example: Rahul, Aman, and Meera become `[Aman, Meera, Rahul]` after the sort. `binarySearch` for Meera returns `1`.

## How it works

### Sort, then search

`Collections.sort(names)` sorts the list in the same place. The same list object changes. Strings sort by their letters. `TreeSet` used this same order. You do not write the comparisons. A custom card needs `Comparable` or `Comparator`. Those are the next chapters. This chapter sorts strings and `Integer`. They already compare.

`binarySearch` assumes the list is sorted in that same order. When the value is present, it returns the index. After Aman, Meera, Rahul, Meera is at index 1. When the value is missing, the result is negative. That negative number says where the value would be inserted. Do not treat a negative result as an index. Do not call `binarySearch` on a list you just reversed. The search is wrong even when nothing is thrown. Sort, then search. Do not break the order in between.

`reverse` flips the list in the same place. Aman, Meera, Rahul become Rahul, Meera, Aman. `min` and `max` do not need a sort first. They walk the list. `frequency` counts how many elements are `equals` to the sample. `shuffle` changes the order at random, so these programs do not run it. A test cannot expect one shuffled line.

### Not Arrays, and not a new list

`Arrays.sort` sorts an array. `Collections.sort` sorts a `List`. Call the method that matches the holder. `Arrays.asList` was the bridge between an array and a list. `Collections` does not grow the list. It does not choose between `ArrayList` and `LinkedList`. It edits or reads the list you pass.

`unmodifiableList` returns a view that refuses `add`. A view means the same list, through another door. The list underneath can still change if you keep the original reference and add there. The view is a lock on one door, not a copy. These programs do not need the view. The name is here so you do not think `Collections` only sorts.

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| What it is | Sorts a List in place | Sorts an array in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| When to use | The roll is an ArrayList | The shelf is still a String[] |
| Performance or memory | The list's own storage | The array's own storage |
| Common pitfall | binarySearch after reverse | Forgetting the list and the array are different holders |

Which one should you pick? When the variable is a `List`, use `Collections`. When it is an array, use `Arrays`. Do not copy into the other type only to sort, unless you already needed that type.

`min` on an empty list throws. Do not call it on a list you have not filled. When the list might be empty, check `isEmpty` first. The programs below are not empty.

## Example

Sort, search, reverse. Guess the lines.

```java SortNames.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortNames {
    public static void main(String[] args) {
        // binarySearch is valid only while the list stays sorted
        ArrayList<String> names = new ArrayList<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        Collections.sort(names);
        System.out.println(names);
        System.out.println(Collections.binarySearch(names, "Meera"));
        Collections.reverse(names);
        System.out.println(names);
        System.out.println(Collections.frequency(names, "Aman"));
        System.out.println(Collections.min(names));
        System.out.println(Collections.max(names));
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
1
[Rahul, Meera, Aman]
1
Aman
Rahul
```

The sort puts Aman first. Meera is at index 1. Rahul is last. `binarySearch` returns 1. Reverse flips that order. Aman's `frequency` is 1. `min` and `max` are Aman and Rahul by letter order. They do not care that the list was reversed. `binarySearch` after reverse is not in this program. The list is no longer sorted.

Marks, not names. Guess the four lines.

```java MarkStats.java run
import java.util.ArrayList;
import java.util.Collections;

public class MarkStats {
    public static void main(String[] args) {
        // min and max walk; they do not need a prior sort
        ArrayList<Integer> marks = new ArrayList<Integer>();
        marks.add(71);
        marks.add(90);
        marks.add(40);
        System.out.println(Collections.max(marks));
        System.out.println(Collections.min(marks));
        System.out.println(Collections.frequency(marks, 71));
        Collections.reverse(marks);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
90
40
1
[40, 90, 71]
```

`max` is 90 and `min` is 40, before any sort. The `frequency` of 71 is 1. Reverse writes 40, then 90, then 71. `Integer` values compare as numbers. That is the wrapper's `compareTo`, already written for you. You did not write it.

Try it yourself. The sorted list is Aman, Meera, Rahul. You run `binarySearch` for `"Zara"`. Is the result an index you can pass to `get`?

:::answer
No. Zara is missing, so the result is negative. A negative number is not a slot. Do not pass it to get. The list stays Aman, Meera, Rahul. Sort first, then search, and treat only a non-negative result as an index.
:::

## Common mistakes

- Trusting `binarySearch` on an unsorted or reversed list.
- Turning a negative search result into an index.
- Calling `min` on an empty list.
- Treating `Collections` as a list you `add` into. The methods are static. The list is the argument.
- Sorting with `Arrays.sort` when the holder is an `ArrayList`.
- Expecting one correct output from `shuffle`. There is none. These programs do not run it.

## Summary

- **In place.** `sort` and `reverse` edit the list you pass. `sort` returns void.
- **Search.** `binarySearch` needs that same sorted order. A present value returns an index. A missing value returns a negative number.
- **A walk.** `min`, `max`, and `frequency` do not need a sort.
- **Match the holder.** `Collections` for a `List`. `Arrays` for an array.
- **Not random.** `shuffle` is not test output. Keep it out of expected lines.

Next is a small gate register. Swipes sit in a list, unique names sit in a set, fees sit in a map, and one sort runs before the total.

## Practice

1. The list is Rahul, Aman, Meera. What prints after `Collections.sort`, and what does `binarySearch` return for Meera?

:::answer
[Aman, Meera, Rahul]. Meera is at index 1, so binarySearch returns 1. The sort changed that same list. A search before the sort is not an index you can trust. After reverse, do not search until you sort again.
:::

2. The marks are 71, 90, and 40. What are `max` and `min`, and what does the list show after `reverse`?

:::answer
max is 90 and min is 40. They do not need the list to be sorted. reverse prints [40, 90, 71]. The frequency of 71 is 1 because 71 appears once. Integer values compare as numbers.
:::

## Interview Q&A

:::qa
Why must the list be sorted before binarySearch?
---
binarySearch looks at the list in two parts from the middle. It assumes everything before the middle is smaller and everything after is larger. That is true only in sort order. On Rahul, Meera, Aman the halves lie, and a number you get must not be treated as an index. SortNames sorts first, finds Meera at 1, then reverses. It does not search after the reverse. A negative result means missing, or at least not a slot. Do not pass it to get.
:::

:::qa
Do min and max need a sort?
---
No. They walk every element. MarkStats prints 90 and 40 before any sort. The sort is for binarySearch and for a printout that must be in order. min on an empty list throws, so check isEmpty when there are no rows. frequency also walks, and it uses equals. One 71 in that list makes frequency 1.
:::

:::qa
How is Collections.sort different from Arrays.sort?
---
Collections.sort takes a List and sorts it in place. Arrays.sort takes an array. The earlier shelf was an array, so Arrays.sort was the tool then. A roll that is an ArrayList uses Collections.sort. A copy in the middle, only to call the other method, is wasted work. asList is the bridge when the array already exists and you want a list view, and that view keeps a fixed size.
:::

:::qa
What does reverse do to a later binarySearch?
---
reverse flips the order in place. Aman, Meera, Rahul become Rahul, Meera, Aman. The list is no longer sorted ascending. binarySearch assumes ascending order, so a search after reverse is not an index of the name. Sort again when you need the search. min and max still work after reverse, because they do not need order. SortNames prints min and max after reverse, and they are still Aman and Rahul.
:::

:::qa
Is Collections a collection?
---
No. It is a class of static methods. You do not write new Collections(). You pass the list you already built. sort returns void and edits that list. The name is plural, and the type is not List, Set, or Map. Those are the holders. Collections is the toolbox. unmodifiableList is a view that refuses add on that view. The original list can still change if you kept it. The programs in this chapter sort and search. They do not wrap the list.
:::

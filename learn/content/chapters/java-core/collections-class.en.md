---
title: The Collections Class
slug: collections-class
section: java-core
description: Collections sorts, reverses, and searches a list. It is a class of static methods, not the list itself. binarySearch needs a sorted list.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

You can write a sort by hand. You should not, once the list exists and the elements already know their order. `Collections.sort` sorts a `List` of strings. `binarySearch` then finds Meera without walking from the start, and only if the list is still sorted. A search on a reversed list returns a negative number that is not "missing" in the way people read it. Interviewers want sort, the sorted-list rule, `min` and `max`, and the difference between this class and `Arrays`. Where you'll see this in a real job: a fee list you sort once before you look up a name for the receipt.

## Definition

`Collections` is a class of static methods that operate on lists and other collections. It is not a list. `sort`, `reverse`, `min`, `max`, `frequency`, and `binarySearch` are the methods a fresher is asked to use.

Think of the clerk who already has the roll. Sorting is shuffling the rows into order. Searching is then opening the book in the middle. The roll is still your `ArrayList`. `Collections` does not replace it.

Tiny example: Rahul, Aman, Meera become `[Aman, Meera, Rahul]`, and `binarySearch` for Meera returns `1`.

## How it works

### Sort, then search

`Collections.sort(names)` sorts the list in place. The same list object changes. Strings sort by letters, which `TreeSet` also used. You do not write the comparisons. A custom card needs `Comparable` or a `Comparator`. Those are the next chapters. This chapter sorts strings and `Integer`, which already compare.

`binarySearch` assumes the list is sorted in that same order. It returns the index when the value is present. Meera is at index 1 after Aman, Meera, Rahul. When the value is absent, the result is negative. The exact negative number encodes where the value would be inserted. Do not treat a negative result as an index. Do not call `binarySearch` on a list you just reversed. The search is then wrong even if it does not throw. Sort, then search, and do not mutate the order in between.

`reverse` flips the list in place. Aman, Meera, Rahul becomes Rahul, Meera, Aman. `min` and `max` do not need a prior sort. They walk the list. `frequency` counts how many elements are `equals` to the sample. `shuffle` would change the order at random, so these programs do not call it. A test cannot expect one shuffled line.

### Not Arrays, and not a new list

`Arrays.sort` sorts an array. `Collections.sort` sorts a `List`. The library card's shelf was an array. The roll is now a list. Use the method that matches the holder. `Arrays.asList` was the bridge. `Collections` does not grow the list and does not choose `ArrayList` versus `LinkedList`. It edits or reads the list you pass.

`unmodifiableList` returns a view that refuses `add`. The underlying list can still change if you keep the original reference and add there. The view is a lock on one door, not a copy. These programs do not need the view. The name is here so you do not think `Collections` only sorts.

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| What it is | Sorts a List in place | Sorts an array in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| When to use | The roll is an ArrayList | The shelf is still a String[] |
| Performance or memory | The list's own storage | The array's own storage |
| Common pitfall | binarySearch after reverse | Forgetting the list and the array are different holders |

Which one should you pick? If the variable is a `List`, call `Collections`. If it is an array, call `Arrays`. Do not copy to the other type only to sort, unless you already needed that type.

`min` of an empty list throws. Do not call it on a list you have not filled. Check `isEmpty` first when the list might be empty. The programs below are not empty.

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

Sort puts Aman first, Meera at index 1, Rahul last. `binarySearch` returns 1. Reverse flips that order. `frequency` of Aman is 1. `min` and `max` are Aman and Rahul by letter order, and they do not care that the list was reversed. A `binarySearch` after the reverse is not in this program because the list is no longer sorted.

Marks, not names. Guess four lines.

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

`max` is 90 and `min` is 40 before any sort. `frequency` of 71 is 1. Reverse writes 40, then 90, then 71. The `Integer` values compare as numbers, which is the wrapper's `compareTo`, already defined for you. You did not write it.

Try it yourself. The sorted list is Aman, Meera, Rahul. You `binarySearch` for `"Zara"`. Is the result an index you can pass to `get`?

:::answer
No. Zara is absent, so the result is negative. A negative number is not a slot. Do not call get with it. The list stays Aman, Meera, Rahul. Sort first, then search, and treat only a non-negative result as an index.
:::

## Common mistakes

- Calling `binarySearch` on an unsorted or reversed list and trusting the number.
- Using a negative search result as an index.
- Calling `min` on an empty list.
- Thinking `Collections` is a list you `add` to. The methods are static. The list is the argument.
- Sorting with `Arrays.sort` when the holder is an `ArrayList`.
- Expecting `shuffle` to have one right output. It does not. These programs do not call it.

## Summary

- **In place.** `sort` and `reverse` edit the list you pass. They do not return a new one you must use. The return of `sort` is void.
- **Search.** `binarySearch` needs that sorted order. A present value returns an index. An absent value returns a negative number.
- **Walk.** `min`, `max`, and `frequency` do not need a sort.
- **Match the holder.** `Collections` for a `List`. `Arrays` for an array.
- **Not random.** `shuffle` is not a test output. Leave it out of expected lines.

Next is a short gate register: swipes in a list, unique names in a set, fees in a map, and one sort before the total.

## Practice

1. The list is Rahul, Aman, Meera. After `Collections.sort`, what is printed, and what does `binarySearch` for Meera return?

:::answer
[Aman, Meera, Rahul]. Meera is at index 1, so binarySearch returns 1. The sort changed the same list. A search before the sort would not be a reliable index. After reverse, do not search until you sort again.
:::

2. Marks are 71, 90, and 40. What do `max`, `min`, and the list after `reverse` show?

:::answer
max is 90 and min is 40. They do not need the list to be sorted. reverse prints [40, 90, 71]. frequency of 71 is 1 because 71 appears once. The Integer values compare as numbers.
:::

## Interview Q&A

:::qa
Why must the list be sorted before binarySearch?
---
binarySearch cuts the list in half and trusts that everything before the middle is smaller and everything after is larger. That is true only in sort order. On Rahul, Meera, Aman the halves are lies, and the number you get is not an index you should trust. SortNames sorts first, finds Meera at 1, then reverses. It does not search after the reverse. A negative result means absent, or at least not a slot. Do not pass it to get.
:::

:::qa
Do min and max require sort?
---
No. They walk every element. MarkStats prints 90 and 40 before any sort. Sort is for binarySearch and for a printout you want in order. min of an empty list throws, so check isEmpty when the list might have no rows. frequency also walks, and it uses equals. One 71 in that list makes frequency 1.
:::

:::qa
How is Collections.sort different from Arrays.sort?
---
Collections.sort takes a List and sorts it in place. Arrays.sort takes an array. The library card shelf was an array, so Arrays.sort was the tool then. A roll in an ArrayList uses Collections.sort. Copying between them only to call the other method is wasted work. asList is the bridge when you already have the array and need a list view, and that view's size stays fixed.
:::

:::qa
What does reverse do to a later binarySearch?
---
reverse flips the order in place. Aman, Meera, Rahul becomes Rahul, Meera, Aman. The list is no longer sorted ascending. binarySearch assumes ascending order, so a search after reverse is not the index of the name. Sort again if you need to search. min and max still work after reverse, because they do not use the order. SortNames prints min and max after the reverse and they are still Aman and Rahul.
:::

:::qa
Is Collections a collection?
---
No. It is a class of static methods. You do not write new Collections(). You pass the list you already built. sort returns void and edits that list. The name is plural and the type is not a List, a Set, or a Map. Those are the holders. Collections is the toolbox. unmodifiableList is a view that refuses add on that view. The original list can still change if you kept it. This chapter's programs sort and search. They do not wrap the list.
:::

---
title: The middle number was 5
date: 2026-12-07
tags: [dsa, binary-search]
description: In a sorted list the mid was 5, and the target 7 sat to its right.
---

Today's trace is from [Binary search](../../course/dsa/binary-search/). The list is `1, 3, 5, 7, 9`. The target is `7`.

The first mid is index 2, value `5`. `7` is larger, so the left part is dropped. The next mid is `7`. They match. That index is the answer.

I was putting my finger on the wrong node, on the step number. The step "mid is 5" stops on the value 5 in the list, not on the first box. The list has to be sorted. On a reversed list, throwing away half throws away the wrong half.

On an empty list the loop never runs. On one element that element is the mid. Tomorrow I will try a lower bound, where a missing target still names a seat.

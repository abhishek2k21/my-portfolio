---
title: Bloom filters
slug: bloom-filters
section: system-design
description: Bit 0 means the key is definitely not present, and bit 1 means only maybe.
tags: [bloom, bits, memory]
template: concept
code: java
---

## Why it matters

You ask for one key, and you do not want to open the full list every time. Without a small structure you cannot say absence quickly. Where you'll see this in a real job, ids you have already seen do not have to sit in a full set when you only need a no. An interviewer asks how sure the no is, and how sure the yes is. In this lesson the array is 16 bits. Key 5 is set. Key 6 is not. 5 and 21 land on one bit.

## Definition

A bloom filter is a small structure. It can say "definitely not present" or "maybe present". It never says a sure yes. That is a bloom filter.

Each insert sets some bits to 1. A lookup looks at those bits. If any bit is 0, the key is absent, and that is certain. If every bit is 1, the key may be present. There is no false negative in this lesson, because a set bit is not cleared.

Here is the tiny example. Key 5 sets bit 5 to 1, so the first line is 1. The bit for key 6 is 0, so the line is 0. 5 % 16 and 21 % 16 are both 5, so the shared bit prints 1.

## How it works

### Bit 0 and bit 1

`BloomMiss` builds 16 bits and sets only bit 5 to 1. The first line is `bits[5]`, which means 1. Key 5 is set, so the answer is "maybe present". The second line is `bits[6]`, which means 0. Key 6 is unset. 0 means absent, and absent is certain. You do not call 0 "maybe not". The filter never set that bit to 1, so the key was never inserted.

A false negative happens when a key was inserted and the lookup still says 0. In this lesson a set bit stays 1. No bit is cleared. The bit for key 5 is 1, so its lookup cannot be 0. This filter has no false negative. What is missing is known for sure from 0. What is present is only a maybe from 1.

Several hashes, called k, set several bits for one key. The lookup says absent when any bit is 0. The runnable code in this lesson has k = 1. One position is enough to show this collision. A larger k reduces collisions, and it sets more bits on the same array. Here you are reading a one-bit model.

### The shared bit

`BloomMaybe` computes 5 % 16 and 21 % 16. Both results are 5. The code prints 1 because the positions are equal. Suppose key 5 has already set bit 5. Key 21 lands on that same bit, so 21 looks present, even if you never inserted 21. That is a false positive. The filter allows it. It is not a false negative. A false negative would be 0 for key 5, and this lesson does not print that.

A hash set stores the key itself. In this lesson the set has key 5 as one member. If you ask for 21, the set says no for sure, because 21 was never stored. A bloom filter stays at 16 bits even if you keep one key. A set grows with every new key. That is the memory difference. 16 bits against one stored key is the lesson comparison, not a production size. When the array fills, the maybes grow. A set does not make maybes. A set spends more memory to be sure.

The bit for key 7 is 0 when only bit 5 is set. 7 does not share. 21 does share. Do not treat those two results of 1 as the same case. Only the shared one is a maybe that can be wrong.

| | bloom filter | hash set |
| --- | --- | --- |
| What it is | Bits, a maybe or a no | The keys stored themselves |
| Lesson memory | 16 bits in this array | One stored key per member |
| Absent | 0 is certain | 0 is certain |
| Present | 1 means maybe | 1 means the key is there |
| Common pitfall | Treating 1 as proof | Spending more memory to be sure |

Which one should you pick? When you need absence to be sure and presence can take one more check, take the bloom filter. When the yes must also be sure, take a hash set and pay the memory. Remember 16 and bit 5 as the inputs of this lesson. Change the size of the array and the collision changes.

Again. Key 5 is set, first line 1, a maybe. Key 6 is unset, line 0, absence is certain. 5 and 21 share bit 5, so 21 can also show 1. A false negative does not happen in this model. k = 1 is enough to show the collision.

## Example

First the miss. Then the shared bit. The guess is 1 then 0, and then 1.

```java BloomMiss.java run
public class BloomMiss {
    public static void main(String[] args) {
        // key 5 is set. key 6 is absent
        int[] bits = new int[16];
        bits[5] = 1;
        System.out.println(bits[5]);
        System.out.println(bits[6]);
    }
}
```

**Expected output**

```output
1
0
```

```java BloomMaybe.java run
public class BloomMaybe {
    public static void main(String[] args) {
        // 5 and 21 land on the same bit, so 21 can look present
        int a = 5 % 16;
        int b = 21 % 16;
        System.out.println(a == b ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

`BloomMiss` prints 1 on the first line because key 5 is set. That 1 is "maybe present", not a sure yes. The second line is 0 because key 6 is unset. 0 is absent, and absent is certain. The array is 16 long. Only index 5 holds 1.

`BloomMaybe` prints 1 because 5 and 21 both land on bit 5. 5 % 16 = 5. 21 % 16 = 5. 21 was not inserted, and it still looks present. You call that a maybe. A false negative would be a set key showing 0. Here the bit for key 5 stays 1, so that 0 does not appear. k = 1 means one position in this demo.

Try it yourself. Only bit 5 is set. What is the bit for key 7, and is that answer certain?

:::answer
0, and absence is certain. Bit 7 was never set to 1, so key 7 was not inserted. The 1 from 21 is a different case, because it shares bit 5. 7 does not share. That difference is clear inside 16 bits.
:::

## Common mistakes

- Calling line 1 a sure "the key is there." 1 is only a maybe.
- Calling line 0 "maybe not." Absence is certain.
- Calling the 1 from 21 a false negative. It is a false positive.
- Calling 16 bits a measured size from a product.
- Treating a hash set and a bloom filter as the same memory.
- Clearing a set bit and then being surprised by a false negative. k = 1 does not clear.

## Summary

- **Bit 1.** Key 5 is set, so the first line is 1, and that means maybe present.
- **Bit 0.** Key 6 is unset, the line is 0, and absence is certain. Key 7 is also 0.
- **Shared bit.** 5 % 16 and 21 % 16 are both 5, so 21 can also show 1.
- **False negative.** In this lesson a set bit is not cleared, and k = 1, so an inserted key does not return 0.
- **Memory.** The bloom filter stays at 16 bits. A hash set stores each key itself.

## Practice

1. What do the two lines of `BloomMiss` mean?

:::answer
The first line is 1 because bit 5 is set. Key 5 may be present. The second line is 0 because bit 6 is unset. Key 6 is absent, and that is certain. The array is 16 bits. Do not treat 1 as proof. Do not doubt 0.
:::

2. Why does 21 print 1, and why is that not a false negative?

:::answer
5 % 16 and 21 % 16 are both 5, so `BloomMaybe` prints 1. 21 was not inserted, and the shared bit still makes it look present. That is a false positive. A false negative is when an inserted key shows 0. The bit for key 5 stays 1, so it does not become 0. k = 1 is one position here.
:::

## Interview Q&A

:::qa
Why does a bloom filter call no certain?
---
The lookup looks at the bits the key would set. If any bit is 0, that key was never inserted, because an insert sets that bit to 1. In this lesson the bit for key 6 is 0, so line 0 is absent and certain. Key 7 is also 0 when only bit 5 is set. You do not call this 0 a maybe. The filter does not clear bits, so a 0 was never a 1. The array is 16 bits.
:::

:::qa
Why does yes stay a maybe?
---
Many keys can land on one bit. Key 5 sets bit 5. Key 21 also lands on bit 5 from 21 % 16. 5 % 16 is also 5. `BloomMaybe` prints 1. 21 was not inserted. The bit is 1, so the filter says maybe, not sure. More keys, or a smaller array, grow the maybes. 16 is the array in this lesson. k = 1 shows the collision.
:::

:::qa
Why is there no false negative in this lesson?
---
A false negative means the key was inserted and the lookup said 0. Here a bit that became 1 stays 1. Key 5 is set, so its line cannot be 0. The 1 from 21 is a wrong presence, not an absence. If you clear bits, that promise breaks. The code in this chapter does not clear. Even with k = 1, a set bit does not become 0.
:::

:::qa
What is the memory difference from a hash set?
---
The bloom filter in this lesson keeps 16 bits, not the keys. A hash set keeps each member as a key, so it can say no for sure about 21 when 21 was never stored. A set makes both yes and no certain, and it grows on every new key. A bloom filter leaves presence as a maybe and the array does not grow until you change it. 16 against one stored key is the lesson comparison, not a size from a product.
:::

---
title: Bloom filters
slug: bloom-filters
section: system-design
description: A 0 means the key is absent and that answer is certain, while a 1 means maybe because two keys can share a bit.
tags: [bloom, bits, memory]
template: concept
code: java
---

## Why it matters

You ask for a key, and you do not want the store to open the full list every time. An interviewer asks how sure a "no" is, and how sure a "yes" is. Where you will see this in a real job: a small list, such as slip ids you have already seen, does not have to live in a set when you only need absence. The lesson assumption is an array of 16 bits. Key 5 is set, key 6 is not, and 5 and 21 land on one bit. This is not a filter measured from a product.

## Definition

A bloom filter is an array of bits. Each insert sets some bits to 1. A lookup reads those bits. If any bit is 0, the key is absent, and that answer is certain. If every bit is 1, the key might be present.

Picture a tray of discarded slips. You do not keep the paper. You punch a hole. Later, a hole means the slip might have been here. No hole means the slip was never here. Two slips can land on the same hole, so the hole is not proof.

A tiny example: key 5 sets bit 5, so the first line is 1. Key 6 has bit 0, so the line is 0. A 0 is certain absence.

## How it works

### Bit 0 and bit 1

`BloomMiss` builds 16 bits and sets only bit 5 to 1. The first line is `bits[5]`, which is 1. Key 5 is set, so the answer is "maybe present." The second line is `bits[6]`, which is 0. Key 6 is unset. A 0 means absent, and absent is certain. You do not call 0 "maybe not." The filter never set that bit, so the key was never inserted.

A false negative is when the key was inserted and the lookup still says 0. In this lesson a set bit stays 1. No bit is cleared. Key 5 has its bit at 1, so a lookup of key 5 cannot return 0. This filter has no false negatives. What is missing is known for sure from a 0. What is present is only a maybe from a 1.

Several hashes, called k, set several bits for one key. A lookup says absent when any of those bits is 0. The runnable code in this lesson uses k = 1. One position is enough to show the collision. A larger k makes a collision harder, and it also sets more bits in the same array. You are reading the one-bit model here.

### The shared bit

`BloomMaybe` computes 5 % 16 and 21 % 16. Both results are 5. The code prints 1 because the positions are equal. Take key 5 as the insert that set bit 5. Key 21 lands on that same bit, so 21 looks present even though you never inserted 21. That is a false positive. The filter allows it. It is not a false negative. A false negative would be a 0 for key 5, and this lesson does not print that.

A hash set stores the key itself. In this lesson the set holds key 5 as one member. Ask for 21 and the set says no for certain, because 21 was never stored. The bloom filter stays on 16 bits even when you keep one key. The set grows with every new key. That is the memory gap. 16 bits against one stored key is the lesson comparison, not a production size. When the array fills up, maybes increase. The set does not create maybes. The set spends more memory to be sure.

| | bloom filter | hash set |
| --- | --- | --- |
| What it is | Bits, a maybe or a no | The keys stored themselves |
| Lesson memory | 16 bits in this array | One stored key per member |
| Absent | 0 is certain | 0 is certain |
| Present | 1 means maybe | 1 means the key is there |
| Common pitfall | Treating 1 as proof | Spending more memory to be sure |

Which one do you choose? Choose the bloom filter when you need absence to be certain and a later check can handle presence. Choose the hash set when "yes" must also be certain, and pay the memory. Keep 16 and bit 5 as the inputs of this lesson. Change the array size and the collision changes.

Say it again. Key 5 is set, the first line is 1, a maybe. Key 6 is unset, the line is 0, absence is certain. Keys 5 and 21 share bit 5, so 21 can also show 1. A false negative does not happen in this model.


## Example

The miss first. Then the shared bit. Guess: 1 then 0, and then 1.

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


`BloomMiss` prints 1 on the first line because key 5 is set. That 1 means maybe present, not a proven yes. The second line is 0 because key 6 is unset. The 0 means absent, and absent is certain. `BloomMaybe` prints 1 because 5 and 21 both land on bit 5. Key 21 was not inserted, and it still looks present. You call that a maybe. A false negative would show 0 for a key that was set. Here the bit for key 5 stays 1, so that 0 does not appear.

Try it yourself. Only bit 5 is set. What is the bit for key 7, and is that answer certain?

:::answer
0, and absence is certain. Bit 7 was never set to 1, so key 7 was not inserted. The 1 for 21 is a different case, because 21 shares bit 5. Key 7 does not share it.
:::


## Common mistakes

- Calling line 1 a proven "the key is here." A 1 is only a maybe.
- Calling line 0 "maybe not." Absence is certain.
- Calling the 1 for key 21 a false negative. It is a false positive.
- Calling 16 bits a size measured from a product.
- Treating a hash set and a bloom filter as the same memory.
- Clearing a set bit and then being surprised by a false negative.

## Summary

- **Bit 1.** Key 5 is set, so the first line is 1, and that means maybe present.
- **Bit 0.** Key 6 is unset, the line is 0, and absence is certain.
- **Shared bit.** Keys 5 and 21 share bit 5, so 21 can also show a 1.
- **No false negative.** This lesson never clears a set bit, so an inserted key does not return 0.
- **Memory.** The bloom filter stays on 16 bits. A hash set stores each key.

## Practice

1. What do the two lines from `BloomMiss` mean?

:::answer
The first line is 1 because bit 5 is set. Key 5 is maybe present. The second line is 0 because bit 6 is unset. Key 6 is absent, and that is certain. Do not treat 1 as proof. Do not doubt the 0.
:::


2. Why does 21 print 1, and why is that not a false negative?

:::answer
5 % 16 and 21 % 16 are both 5, so `BloomMaybe` prints 1. Key 21 was not inserted, and the shared bit still makes it look present. That is a false positive. A false negative would show 0 for a key that was inserted. The bit for key 5 stays 1, so that lookup does not return 0.
:::


## Interview Q&A

:::qa
Why does a bloom filter treat "no" as certain?
---
A lookup reads the bits the key would set. If any bit is 0, that key was never inserted, because an insert would have set the bit to 1. In this lesson the bit for key 6 is 0, so the line 0 means absent, and it is certain. You do not call this 0 a maybe. The filter does not clear bits, so a 0 was never a 1.
:::


:::qa
Why does "yes" stay a maybe?
---
Several keys can land on one bit. Key 5 sets bit 5. Key 21 also lands on bit 5, because 21 % 16 is 5. `BloomMaybe` prints 1. Key 21 was not inserted. The bit is 1, so the filter says "maybe," not "proven." More keys, or a smaller array, create more maybes. 16 is the array in this lesson.
:::


:::qa
Why is there no false negative in this lesson?
---
A false negative means the key was inserted and the lookup said 0. Here a bit that became 1 stays 1. Key 5 is set, so its line cannot be 0. The 1 for key 21 is a wrong presence, not a missed absence. If you clear bits, that promise breaks. The code in this chapter does not clear them.
:::


:::qa
What is the memory difference from a hash set?
---
The bloom filter in this lesson keeps 16 bits, not the keys. A hash set keeps each member as the key, so it can say no to 21 for certain. The set makes both "yes" and "no" certain, and it grows on every new key. The bloom filter leaves presence as a maybe, and the array size stays put until you change it. 16 against one stored key is the lesson comparison, not a size from a product.
:::

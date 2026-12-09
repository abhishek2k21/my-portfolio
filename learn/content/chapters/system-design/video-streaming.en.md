---
title: Video streaming
slug: video-streaming
section: system-design
description: At 2500 kbps the highest fitting rung is 1500. A 60 second video with a 4 second segment has 15 segments.
tags: [hls, bitrate, segment]
template: concept
code: java
---

## Why it matters

Send a long video as one file and a slow network stops the player, even though the screen only needs a few seconds of buffer. An interviewer asks for a video app. This lesson is our own model, and it is not the inside of a video company. Where you'll see this in a real job: the player measures bandwidth and changes rung, or it stays stuck on a quality it cannot download. In this lesson 2500 kbps picks rung 1500, not 3000. A 60 second video with a 4 second segment has 15 segments. This is not a ladder measured on an app.

## Definition

Video streaming means the player does not wait for the whole file. Upload stores the original. A transcode DAG builds several rungs from that original, in this lesson 800, 1500, 3000, and 6000 kbps. HLS and DASH cut one rendition into short segments and write a manifest, which is the list of those segments. The player measures bandwidth and picks the highest rung it can sustain. Adaptive bitrate can drop a rung in the middle of play if the buffer stalls.

Think of four thicknesses of the same story. Take the thickest copy your table can hold. If the table is small, take the thin copy. Do not freeze with the thick copy in your hands.

A tiny example: at 2500 kbps, 1500 fits and 3000 does not. Divide 60 by 4 and you get 15 segments.

## How it works

### Upload and the transcode DAG

Upload stores the original bytes. Transcode runs after that. A DAG means each rendition is a job that can run after the original is stored, and packaging waits until that rendition exists. Do not write a manifest for a rung that is not built yet. The list would name segments that are not in the store. The rungs in this lesson are 800, 1500, 3000, and 6000 kbps. This is not a ladder measured on a video app. Change a rung and the pick changes.

The original stays once. Each rung is one quality of the same timeline, not a different story. 800 is thin, and 6000 is thick. 1500 and 3000 sit between them as separate sizes. Packaging cuts each rung into its own segments. One rung's segments are not another rung's segments. At one moment the player asks for the segments of one rung.

### The ladder and the segments

`LadderPick` sets bandwidth to 2500 and the rungs to 800, 1500, 3000, and 6000. pick starts at 0. 800 is under the bandwidth, so pick becomes 800. 1500 is also under it, so pick becomes 1500. 3000 is over it, so pick stays. 6000 is over it too. The print is 1500. The array climbs, so the last value that fit is the highest that fit. If the array were reversed, this same loop would keep the last fitting value, which might not be the highest. The lesson array is sorted, small to large. At a bandwidth of 4000, 3000 would fit and 6000 would not, so pick would be 3000. Under 800, pick would stay 0, and 0 is not a rung. The file's bandwidth is 2500, so the print is 1500.

`SegmentCount` sets duration to 60 and the segment to 4. Integer division gives 15. 60 divides cleanly by 4, and the remainder is 0. The manifest is the list of those 15 segments for one rendition. Each rung has its own list. At 61 seconds this same formula still prints 15 and drops one second, because integer division throws the remainder away. The file prints 15 because 60 and 4 divide evenly. The segment length is a lesson assumption. Change 4 to 6 and the count changes.

### The CDN, the origin, and adaptive bitrate

The CDN caches hot segments, so every viewer does not hit the origin. A segment that many people ask for comes from a nearby copy. A cold video, which nobody has asked for yet, still comes from the origin. The origin is the first place the segments were stored. The CDN is a copy, not the original store. The copy can be old until the new segment arrives there. In an interview, say the hot segment comes from the CDN and the cold video comes from the origin.

Adaptive bitrate means the player may drop a rung in the middle of play if the buffer stalls, rather than freezing on a rung it cannot download. Starting at 1500 and falling to 800 is allowed. If the bandwidth is 2500 and the player asks for 3000, the download falls behind and the screen stops. The player picks the highest rung it can sustain, and it picks again when the measurement changes. That switch is not inside this lesson's program. The program prints one pick, 1500.

:::diagram
title: The path from the upload to the player
caption: Upload stores the original. Transcode builds the rungs. The origin holds the segments, the CDN caches a hot segment, and the player picks a rung from the bandwidth it measured.
lane: upload | transcode | origin | CDN | player
:::

| | one big file | HLS or DASH |
| --- | --- | --- |
| What it is | The whole video as one download | Segments plus a manifest list |
| How the player starts | It waits for the whole file | It plays from the first piece |
| How it reacts to a slow network | The download stalls | It drops to a lower rung |
| Cache | The whole file is one object | A hot segment sits on the CDN |
| Common pitfall | A long video freezes | A manifest for a rung that does not exist |

Which one should I pick? For a long video and viewers on different bandwidth, pick HLS or DASH, because the player can change rungs. For a short clip that everyone can take whole, one big file is enough, and a slow network stalls that entire download. 1500 and 15 are lesson numbers. Do not call them a product ladder.

## Example

The rung first. Then the segments. Guess: 1500, then 15.

```java LadderPick.java run
public class LadderPick {
    public static void main(String[] args) {
        // highest rung that does not exceed 2500 kbps
        int bandwidth = 2500;
        int[] rungs = {800, 1500, 3000, 6000};
        int pick = 0;
        for (int rung : rungs) if (rung <= bandwidth) pick = rung;
        System.out.println(pick);
    }
}
```

**Expected output**

```output
1500
```

```java SegmentCount.java run
public class SegmentCount {
    public static void main(String[] args) {
        // 60 seconds, each segment is 4 seconds
        int duration = 60;
        int segment = 4;
        System.out.println(duration / segment);
    }
}
```

**Expected output**

```output
15
```

`LadderPick` sets bandwidth to 2500 and starts pick at 0. 800 is under 2500, so pick is 800. 1500 is also under it, so pick is 1500. 3000 is over it, so there is no assignment. 6000 is not assigned either. The print is 1500. The array climbs, so the last fit is the highest fit. `SegmentCount` divides 60 by 4. Both are ints, the remainder is dropped, and here the remainder is 0, so the print is 15. The manifest is the list of these 15 segments, for one rendition. 3000 is not chosen at 2500 because it sits above the bandwidth.

Try it yourself. If the bandwidth is 4000, which rung does the ladder pick? The file prints 1500.

:::answer
3000. Among 800, 1500, 3000, and 6000, the first three are at or under 4000, and 6000 is over it, so the last assignment is 3000. The file sets bandwidth to 2500, so 3000 does not fit and the print is 1500.
:::

## Common mistakes

- Picking the 3000 rung at 2500 kbps. It sits above the bandwidth.
- Calling 60 divided by 4 something other than 15. In this file the division is exactly 15.
- Sending every viewer to the origin and skipping the hot segment on the CDN.
- Staying on a rung the player cannot download after the buffer stalls.
- Calling 1500 and 15 the inside ladder of a video app.

## Summary

- **Rungs.** 800, 1500, 3000, and 6000 kbps are this lesson's ladder. At 2500 the pick is 1500.
- **DAG.** A rendition is built after the original, and packaging waits for that rendition.
- **Segments.** A 60 second video and a 4 second segment give 15, because the division is exact.
- **CDN.** A hot segment is cached. A cold video still comes from the origin.
- **Adaptive.** If the buffer stalls, the player can drop a rung instead of freezing the screen.

Next comes search and a web crawler. A video is found by a query, and the next chapter builds the inverted index a search reads.

## Practice

1. Why does `LadderPick` print 1500, and not 3000?

:::answer
The bandwidth is 2500. 800 and 1500 are under it, so pick moves forward. 3000 and 6000 are over it, so the assignment stops. The array climbs, and the last fit is the highest. At 4000 the same loop picks 3000.
:::

2. Where does the 15 in `SegmentCount` come from?

:::answer
The duration is 60 and the segment is 4. Integer division gives 15, and the remainder is 0. Each rendition has its own list of 15 segments. At 61 the same formula drops one second. The file prints 15 for 60 because 4 divides it evenly.
:::

## Interview Q&A

:::qa
Which rung do you pick at 2500 kbps?
---
The ladder is 800, 1500, 3000, and 6000, a lesson assumption. The player picks the highest rung that is not above the bandwidth. `LadderPick` sets 800, then 1500, and stops at 3000. The print is 1500. 3000 cannot be sustained at this bandwidth. The array climbs, so the last fit is the highest fit. At a bandwidth of 4000 the pick would be 3000.
:::

:::qa
How do you get 15 segments?
---
The video is 60 seconds and each segment is 4 seconds. `SegmentCount` uses integer division and prints 15, because the remainder is 0. The manifest is the list of those segments. Each rung has its own list. At 61 seconds the same division still gives 15 and drops one second. The length is a lesson assumption, not a segment size from a video app.
:::

:::qa
Why are the CDN and the origin separate?
---
The origin is the place where the segments are stored first. The CDN keeps a copy of a hot segment, so every viewer does not go to the origin. A cold video, which people are not asking for yet, still comes from the origin. The copy is not the original store. Until a new segment reaches the CDN, the copy can be old. In an interview, give the hot one to the CDN and the cold one to the origin.
:::

:::qa
What does adaptive bitrate change during play?
---
The player keeps measuring bandwidth. If the buffer stalls, it can drop to a lower rung, instead of freezing on a rung it cannot download. Falling from 1500 to 800 is allowed. Asking for 3000 at 2500 is not, because the download falls behind. `LadderPick` prints a single pick, 1500. The switch is a decision after that print, and it is not inside the program.
:::

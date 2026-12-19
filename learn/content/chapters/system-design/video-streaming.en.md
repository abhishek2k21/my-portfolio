---
title: Video streaming
slug: video-streaming
section: system-design
description: "Adaptive bitrate picks the 1,500 kbps rung under 2,500 kbps bandwidth, and a 60s video with 4s segments splits into 15 cacheable CDN chunks."
tags: [hls, bitrate, segment]
code: none
---

## Why it matters

If you serve a 1-hour video as a single monolithic MP4 download, a viewer on spotty mobile data stalls for minutes waiting to buffer or freezes mid-stream when bandwidth drops. Modern streaming splits every video into short, independently cacheable **segments** across multiple **bitrate rungs** (HLS/DASH) so playback starts on the first chunk and adapts mid-stream. Under this lesson's baseline—a bitrate ladder of `{800, 1500, 3000, 6000}` kbps at `2,500` kbps measured bandwidth—the player picks the `1,500` kbps rung (never `3,000`), and a `60`-second video with `4`-second segments produces `60 / 4 = 15` segments per rung.

## Definition

Video streaming combines asynchronous transcoding, segmented manifests, and adaptive playback:

- **Transcode DAG:** After the raw upload lands in object storage, an asynchronous Directed Acyclic Graph (DAG) transcodes it into multiple quality rungs (`800, 1500, 3000, 6000` kbps) and packages each rung into `4`-second segments before publishing the manifest.
- **HLS / DASH Manifest:** A lightweight playlist file (`.m3u8` or `.mpd`) listing the available bitrate rungs and the `15` segment URLs per rung (`60 s / 4 s = 15`).
- **Adaptive Bitrate (ABR):** The client player continuously measures download throughput (`2,500` kbps) and requests the highest rung that fits (`1,500` kbps), stepping down to `800` kbps if the buffer drains instead of stalling playback.
- **Origin vs. CDN:** Hot segments are served directly from edge CDN PoPs (`90%+` offload), while cold/long-tail segments fall back to object-storage origin.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Serve the raw uploaded `.mp4` directly from the origin server as a single progressive download. Viewers on `2,500` kbps connections stall trying to pull a `6,000` kbps source file, seeking requires byte-range guesses, and the origin saturates egress bandwidth.
- **Better:** Transcode a single `1,500` kbps MP4 and put a CDN in front of it. Origin bandwidth drops, but viewers on `6,000` kbps fiber get blurry video while viewers on `900` kbps mobile data still buffer endlessly.
- **Optimal:** Run an async **transcode DAG** producing a multi-rung ABR ladder (`800, 1500, 3000, 6000` kbps), segment each rung into `4`-second `.ts`/`.m4s` chunks (`15` segments for `60 s`), publish **HLS/DASH manifests** only after packaging finishes, and cache segments at the **CDN edge** so players switch rungs seamlessly on every segment boundary.

:::diagram
title: Upload, transcode DAG, CDN edge, and adaptive player flow
caption: Raw upload lands in origin storage. The transcode DAG builds bitrate rungs and 4-second segments, the CDN caches hot segments, and the player picks the 1,500 kbps rung at 2,500 kbps bandwidth.
lane: creator upload | transcode dag | object origin | cdn edge | abr player
:::

Here is the HLS master playlist (`.m3u8`), media segment playlist, and transcode job YAML:

```http
GET /videos/vid_404/master.m3u8 HTTP/1.1
Host: cdn.example.com
Accept: application/vnd.apple.mpegurl
```

```yaml
#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360
rung_800/index.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=1500000,RESOLUTION=1280x720
rung_1500/index.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=3000000,RESOLUTION=1920x1080
rung_3000/index.m3u8
```

```json
{
  "video_id": "vid_404",
  "duration_sec": 60,
  "segment_sec": 4,
  "segments_per_rung": 15,
  "measured_bandwidth_kbps": 2500,
  "selected_rung_kbps": 1500
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| ABR rung at `2,500` kbps | Ladder `{800, 1500, 3000, 6000}` kbps | Picks `1,500` kbps (`3,000` exceeds `2,500`) |
| ABR rung at `4,000` kbps | Ladder `{800, 1500, 3000, 6000}` kbps | Picks `3,000` kbps (`6,000` exceeds `4,000`) |
| Segment count (`60 s` clip) | `duration = 60 s`, `segment = 4 s` | `60 / 4 = 15` segments per rung |
| Total segment objects | `4` rungs × `15` segments | `60` immutable CDN-cacheable files |
| `1,500` kbps segment size | `1,500 kbps × 4 s / 8` | `750 KB` per `4 s` chunk (`~11.25 MB`/min) |

## Dry run

Trace a `60`-second video upload and playback under `2,500` kbps bandwidth. First, the creator uploads the raw video to object storage. The transcode DAG fans out `4` parallel workers (`800, 1500, 3000, 6000` kbps), each slicing its `60`-second output into `60 / 4 = 15` segments (`seg_001.m4s` through `seg_015.m4s`). Only after all segments for a rung land in origin storage does the packager write `master.m3u8` (publishing a manifest early would cause `404`s). Next, a viewer opens the video with `2,500` kbps measured throughput. The player fetches `master.m3u8`, scans `{800, 1500, 3000, 6000}`, selects `1,500` kbps (highest rung `<= 2,500`), and downloads `rung_1500/seg_001.m4s` (`750 KB`) from the CDN edge. Playback begins in under `1` second. Halfway through, if bandwidth rises to `4,000` kbps, the player switches to `rung_3000/seg_008.m4s` at the next `4`-second boundary without restarting the video.

## Common mistakes

- Publishing the HLS/DASH `.m3u8` manifest before the transcode DAG finishes uploading all `15` segments, causing `404 Not Found` playback errors.
- Picking a rung above measured bandwidth (choosing `3,000` kbps on a `2,500` kbps link), guaranteeing buffer stalls.
- Serving a single unsegmented MP4 instead of `4`-second chunks, which prevents mid-stream quality switching and wastes CDN cache on partial seeks.
- Letting cold long-tail videos bypass CDN caching assumptions—always remember hot segments hit the CDN while cold videos still hit origin on the first view.
- Forgetting that `duration / segment` with a remainder (e.g., `61 s / 4 s`) leaves a short final trailing segment (`16` chunks total, not `15`) in real packagers.

## Summary

- **Segmented playback:** Splitting a `60`-second video into `4`-second chunks yields `15` segments per rung, letting playback start immediately on chunk `1`.
- **ABR selection:** Against `{800, 1500, 3000, 6000}` kbps at `2,500` kbps bandwidth, the player selects `1,500` kbps (`3,000` would stall; `4,000` kbps selects `3,000`).
- **Transcode DAG order:** Transcode and upload all segments before publishing the `.m3u8` / `.mpd` manifest so players never request missing chunks.
- **CDN offload:** Immutable `4`-second segments (`~750 KB` at `1,500` kbps) cache cleanly at CDN edge PoPs, protecting origin storage.
- **Seamless adaptation:** Standardized segment boundaries across rungs let the player step down (`1500 -> 800`) or up (`1500 -> 3000`) mid-stream.

## Practice

1. With the bitrate ladder `{800, 1500, 3000, 6000}` kbps, which rung does an ABR player pick at `4,000` kbps bandwidth, and what happens at `700` kbps?

:::answer
At `4,000` kbps, the player picks `3,000` kbps (highest rung `<= 4,000`). At `700` kbps, no rung fits below `700`, so the player falls back to the lowest rung (`800` kbps) and buffers slightly longer before starting.
:::

2. A `60`-second video is encoded into `4` bitrate rungs (`800, 1500, 3000, 6000` kbps) with `4`-second segments. How many total segment files exist across all rungs?

:::answer
Each rung has `60 / 4 = 15` segments. Across `4` rungs, there are `4 × 15 = 60` total segment files (plus `1` master playlist and `4` rung playlists).
:::

3. Why must the packager wait until transcoding completes before writing the HLS manifest?

:::answer
As soon as `master.m3u8` and `index.m3u8` are published, players immediately request `seg_001.m4s` through `seg_015.m4s` (or seek to the end). If those segment objects are not yet in origin storage, viewers hit `404` errors and playback crashes.
:::

## Interview Q&A

:::qa
Why split a video into 4-second segments instead of streaming one MP4 file?
---
Short segments let the player start playback after downloading just `1` chunk (`750 KB` instead of the whole video), allow seamless mid-stream bitrate switching at `4`-second boundaries, and let CDNs cache only the hot opening segments of a video.
:::

:::qa
How does Adaptive Bitrate (ABR) prevent buffering stalls on mobile networks?
---
The player measures recent segment download speed and buffer occupancy. If bandwidth drops from `2,500` kbps to `1,000` kbps, the player switches from `rung_1500` to `rung_800` for the next segment instead of freezing on a `1,500` kbps download it cannot sustain.
:::

:::qa
What is the difference between the hot path and cold path in video CDN delivery?
---
Viral/trending videos have their segments cached at regional CDN edge PoPs, serving viewers in milliseconds with high cache-hit ratios. Cold or newly uploaded videos miss the CDN edge on the first request and pull segments from object-storage origin.
:::

:::qa
Why does segment duration (`4 s` vs. `10 s` vs. `2 s`) involve a trade-off?
---
Shorter segments (`2 s`) allow faster ABR reaction and lower live-stream latency, but create `2x` more HTTP requests, larger manifests, and slightly lower compression efficiency (more keyframes). `4–6 s` is a common VOD sweet spot.
:::

:::qa
How do you speed up transcoding for a 2-hour movie?
---
Split the source video at keyframe/scene boundaries (GOP splitting) and transcode chunks in parallel across a worker fleet (a map-reduce transcode DAG), then concatenate/package the `4`-second segments per rung before publishing the manifest.
:::

## Problems

Read these official references on CDN video delivery, object storage, and HTTP range/cache semantics:

1. [Amazon CloudFront Streaming & Caching](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
2. [Amazon S3 Performance Guidelines](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)
3. [AWS Elemental MediaConvert](https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html)
4. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
5. [HTTP Range Requests (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-range-requests)
6. [Media Source Extensions (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Media_Source_Extensions_API)

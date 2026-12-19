---
title: Video streaming
slug: video-streaming
section: system-design
description: "Adaptive bitrate 2,500 kbps bandwidth par 1,500 kbps rung chunta hai, aur 4s segments ke saath 60s ka video 15 cacheable CDN chunks mein batta hai."
tags: [hls, bitrate, segment]
code: none
---

## Why it matters

Agar aap 1 ghante ka video ek single MP4 file ke roop mein bhejein, to dheeme mobile network par viewer minutes tak buffer dekhta rahega ya bandwidth girte hi video ruk jaayega. Modern streaming har video ko chhote, alag-alag cache hone wale **segments** aur kai **bitrate rungs** (HLS/DASH) mein baantti hai taaki playback pehle chunk se shuru ho aur beech mein adjust ho sake. Is lesson ke baseline mein—`{800, 1500, 3000, 6000}` kbps ki bitrate ladder par `2,500` kbps bandwidth hone par—player `1,500` kbps rung chunta hai (`3,000` kabhi nahi), aur `4`-second segments ke saath `60`-second video har rung ke liye `60 / 4 = 15` segments banata hai.

## Definition

Video streaming asynchronous transcoding, segmented manifests, aur adaptive playback ko milati hai:

- **Transcode DAG:** Raw upload object storage mein aane ke baad, ek asynchronous Directed Acyclic Graph (DAG) use kai quality rungs (`800, 1500, 3000, 6000` kbps) mein transcode karta hai aur manifest publish karne se pehle har rung ko `4`-second segments mein kaatata hai.
- **HLS / DASH Manifest:** Ek halki playlist file (`.m3u8` ya `.mpd`) jo available bitrate rungs aur har rung ki `15` segment URLs (`60 s / 4 s = 15`) ki list rakhti hai.
- **Adaptive Bitrate (ABR):** Client player lagataar download speed (`2,500` kbps) naapta hai aur sabse bada fit hone wala rung (`1,500` kbps) maangta hai, aur buffer kam hone par video rokne ke bajaye `800` kbps par neeche utar aata hai.
- **Origin vs. CDN:** Hot segments seedha edge CDN PoPs (`90%+` offload) se milte hain, jabki cold/kam dekhe jaane wale segments pehli baar object-storage origin se aate hain.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Raw uploaded `.mp4` ko seedha origin server se ek progressive download ki tarah bhejna. `2,500` kbps wale viewers `6,000` kbps ki file kheenchne mein atak jaate hain, seeking mein byte-range andaze lagane padte hain, aur origin ki egress bandwidth bhar jaati hai.
- **Better:** Ek single `1,500` kbps MP4 transcode karke uske aage CDN laga dena. Origin load ghatta hai, par `6,000` kbps fiber wale viewers ko dhundhla video dikhta hai aur `900` kbps mobile data wale phir bhi buffer karte hain.
- **Optimal:** Async **transcode DAG** chalao jo multi-rung ABR ladder (`800, 1500, 3000, 6000` kbps) banaye, har rung ko `4`-second `.ts`/`.m4s` chunks (`60 s` ke liye `15` segments) mein baante, packaging poori hone ke baad hi **HLS/DASH manifests** publish kare, aur segments ko **CDN edge** par cache kare taaki players har segment boundary par rung badal sakein.

:::diagram
title: Upload, transcode DAG, CDN edge, aur adaptive player flow
caption: Raw upload origin storage mein jaata hai. Transcode DAG bitrate rungs aur 4-second segments banata hai, CDN hot segments cache karta hai, aur player 2,500 kbps bandwidth par 1,500 kbps rung chunta hai.
lane: creator upload | transcode dag | object origin | cdn edge | abr player
:::

Yahan HLS master playlist (`.m3u8`), HTTP request, aur ABR telemetry payload hai:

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
| ABR rung at `2,500` kbps | Ladder `{800, 1500, 3000, 6000}` kbps | `1,500` kbps chunta hai (`3,000` > `2,500`) |
| ABR rung at `4,000` kbps | Ladder `{800, 1500, 3000, 6000}` kbps | `3,000` kbps chunta hai (`6,000` > `4,000`) |
| Segment count (`60 s` clip) | `duration = 60 s`, `segment = 4 s` | Har rung mein `60 / 4 = 15` segments |
| Total segment objects | `4` rungs × `15` segments | `60` immutable CDN-cacheable files |
| `1,500` kbps segment size | `1,500 kbps × 4 s / 8` | `750 KB` per `4 s` chunk (`~11.25 MB`/min) |

## Dry run

`2,500` kbps bandwidth ke neeche ek `60`-second video upload aur playback trace karo. Pehle creator raw video object storage par upload karta hai. Transcode DAG `4` parallel workers (`800, 1500, 3000, 6000` kbps) chalata hai, jinmein har ek `60`-second output ko `60 / 4 = 15` segments (`seg_001.m4s` se `seg_015.m4s`) mein kaatata hai. Jab kisi rung ke sabhi segments origin storage mein pahunch jaate hain, tabhi packager `master.m3u8` likhta hai (pehle manifest publish karne se `404` aayenge). Ab ek viewer `2,500` kbps throughput par video kholta hai. Player `master.m3u8` lata hai, `{800, 1500, 3000, 6000}` dekhta hai, `1,500` kbps (sabse bada rung `<= 2,500`) chunta hai, aur CDN edge se `rung_1500/seg_001.m4s` (`750 KB`) download karta hai. Playback `1` second se kam mein shuru ho jaata hai. Beech mein agar bandwidth `4,000` kbps ho jaaye, to player agli `4`-second boundary par bina video roke `rung_3000/seg_008.m4s` par switch kar leta hai.

## Common mistakes

- Transcode DAG ke sabhi `15` segments upload karne se pehle hi HLS/DASH `.m3u8` manifest publish kar dena, jisse `404 Not Found` errors aate hain.
- Naapi gayi bandwidth se upar ka rung chunna (`2,500` kbps link par `3,000` kbps maangna), jisse buffer pakka rukta hai.
- `4`-second chunks ke bajaye ek poora unsegmented MP4 bhejna, jisse beech mein quality badalna namumkin hota hai aur seek karne par CDN cache waste hota hai.
- Cold long-tail videos par CDN cache hit maan lena—hot segments CDN se aate hain jabki cold videos pehli baar origin se hi aate hain.
- Yeh bhool jaana ki remainder wale duration (jaise `61 s / 4 s`) par asli packagers mein ek chhota aakhri trailing segment (kul `16` chunks, `15` nahi) banta hai.

## Summary

- **Segmented playback:** `60`-second video ko `4`-second chunks mein kaatne se har rung mein `15` segments bante hain, jisse playback chunk `1` par turant shuru hota hai.
- **ABR selection:** `{800, 1500, 3000, 6000}` kbps par `2,500` kbps bandwidth hone par player `1,500` kbps chunta hai (`3,000` atak jaayega; `4,000` kbps par `3,000` chunta hai).
- **Transcode DAG order:** `.m3u8` / `.mpd` manifest publish karne se pehle sabhi segments transcode aur upload karo taaki players ko missing chunks na milein.
- **CDN offload:** Immutable `4`-second segments (`1,500` kbps par `~750 KB`) CDN edge PoPs par aasani se cache hote hain, jisse origin storage bachti hai.
- **Seamless adaptation:** Sabhi rungs mein ek jaisi segment boundaries player ko beech stream mein neeche (`1500 -> 800`) ya upar (`1500 -> 3000`) switch karne deti hain.

## Practice

1. Bitrate ladder `{800, 1500, 3000, 6000}` kbps ke saath, `4,000` kbps bandwidth par ABR player kaun sa rung chunega, aur `700` kbps par kya hoga?

:::answer
`4,000` kbps par player `3,000` kbps chunega (sabse bada rung `<= 4,000`). `700` kbps par koi bhi rung `700` se kam nahi hai, isliye player sabse neeche ke rung (`800` kbps) par jaata hai aur shuru hone se pehle thoda zyada buffer karta hai.
:::

2. Ek `60`-second video ko `4`-second segments ke saath `4` bitrate rungs (`800, 1500, 3000, 6000` kbps) mein encode kiya gaya hai. Sabhi rungs mein kul kitni segment files hongi?

:::answer
Har rung mein `60 / 4 = 15` segments hain. `4` rungs mein kul `4 × 15 = 60` segment files hongi (saath mein `1` master playlist aur `4` rung playlists).
:::

3. Packager ko HLS manifest likhne se pehle transcoding khatam hone ka wait kyun karna chahiye?

:::answer
Jaise hi `master.m3u8` aur `index.m3u8` publish hoti hain, players turant `seg_001.m4s` se `seg_015.m4s` maangte hain (ya aage seek karte hain). Agar woh segment objects abhi origin storage mein nahi hain, to viewers ko `404` errors milenge aur playback toot jaayega.
:::

## Interview Q&A

:::qa
Ek MP4 file stream karne ke bajaye video ko 4-second segments mein kyun baantte hain?
---
Chhote segments player ko sirf `1` chunk (`750 KB`, poori video nahi) download karke playback shuru karne dete hain, `4`-second boundaries par beech stream mein bitrate switch karne dete hain, aur CDNs ko kisi video ke sirf hot shuruati segments cache karne dete hain.
:::

:::qa
Adaptive Bitrate (ABR) mobile networks par buffering stalls kaise rokta hai?
---
Player haal ke segment download speed aur buffer bharav ko naapta hai. Agar bandwidth `2,500` kbps se gir kar `1,000` kbps ho jaaye, to player agli segment ke liye `rung_1500` se `rung_800` par switch kar leta hai, `1,500` kbps par atakne ke bajaye.
:::

:::qa
Video CDN delivery mein hot path aur cold path mein kya farq hai?
---
Viral/trending videos ke segments regional CDN edge PoPs par cached rehte hain, jo high cache-hit ratio ke saath milliseconds mein serve hote hain. Cold ya naye uploaded videos pehli request par CDN edge miss karte hain aur origin object storage se aate hain.
:::

:::qa
Segment duration (`4 s` vs. `10 s` vs. `2 s`) mein kya trade-off hota hai?
---
Chhote segments (`2 s`) tez ABR reaction aur kam live-stream latency dete hain, par `2x` zyada HTTP requests, badi manifests, aur thodi kam compression efficiency (zyada keyframes) laate hain. `4–6 s` VOD ke liye ek achha balance hai.
:::

:::qa
2-ghante ki movie ke liye transcoding tez kaise karte hain?
---
Source video ko keyframe/scene boundaries (GOP splitting) par kaat kar ek worker fleet par parallel mein chunks transcode karo (map-reduce transcode DAG), phir manifest publish karne se pehle har rung ke `4`-second segments jodo/package karo.
:::

## Problems

CDN video delivery, object storage, aur HTTP range/cache semantics par yeh official docs padho:

1. [Amazon CloudFront Streaming & Caching](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
2. [Amazon S3 Performance Guidelines](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)
3. [AWS Elemental MediaConvert](https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html)
4. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
5. [HTTP Range Requests (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-range-requests)
6. [Media Source Extensions (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Media_Source_Extensions_API)

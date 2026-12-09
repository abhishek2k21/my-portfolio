---
title: Video streaming
slug: video-streaming
section: system-design
description: 2500 kbps pe sabse uncha theek rung 1500 hai. 60 second aur 4 second segment se 15 segments bante hain.
tags: [hls, bitrate, segment]
template: concept
code: java
---

## Why it matters

Ek lambi video ek hi file bankar bhej doge to dheema network player ko rok deta hai, jabki screen pe abhi kuch second ka buffer chahiye. Interviewer ek video app ka design poochta hai. Yeh lesson hamara apna model hai, kisi video company ka andar nahi. Asli job mein player bandwidth naapta hai aur rung badalta hai, warna woh us quality pe atak jaata hai jo download nahi ho rahi. Is lesson mein 2500 kbps pe rung 1500 chunta hai, 3000 nahi. 60 second ki video, 4 second ka segment, 15 segments. Yeh kisi app ka naapa hua ladder nahi hai.

## Definition

Video streaming ka matlab hai player poori file ka intezaar nahi karta. Upload original rakhta hai. Transcode DAG us original se kai rungs banata hai, is lesson mein 800, 1500, 3000, aur 6000 kbps. HLS aur DASH ek rendition ko chhote segments mein kaatte hain aur ek manifest likhte hain, jo un segments ki list hoti hai. Player bandwidth naapta hai aur sabse unchi rung chunta hai jo woh bana kar rakh sake. Adaptive bitrate beech mein rung gira sakta hai agar buffer ruk jaye.

Ek hi kahani ki chaar motai socho. Sabse moti copy lo jo tumhari table utha sake. Table chhoti ho to patli copy lo. Moti copy haath mein pakad kar ruk mat jao.

Chhota example: 2500 kbps pe 1500 theek baithta hai aur 3000 nahi. 60 ko 4 se bhaago to 15 segments aate hain.

## How it works

### Upload aur transcode DAG

Upload original bytes store karta hai. Uske baad transcode chalta hai. DAG ka matlab hai har rendition ek job hai jo original store hone ke baad chal sakti hai, aur packaging tab tak wait karti hai jab tak woh rendition maujood na ho. Jo rung abhi bani nahi, uska manifest mat likho. List aisi segments ki hogi jo store mein hain hi nahi. Is lesson ki rungs 800, 1500, 3000, aur 6000 kbps hain. Yeh kisi video app ka naapa hua ladder nahi hai. Rung badloge to pick badlega.

Original ek baar rehta hai. Har rung usi timeline ki ek quality hai, alag kahani nahi. 800 patli hai, 6000 moti. Beech ki 1500 aur 3000 alag sizes hain. Packaging har rung ko alag segments mein kaatti hai. Ek rung ke segments doosri rung ke segments nahi hain. Player ek waqt pe ek rung ke segments maangta hai.

### Ladder aur segments

`LadderPick` bandwidth 2500 rakhta hai aur rungs 800, 1500, 3000, 6000. pick 0 se shuru hota hai. 800 bandwidth se chhota hai, pick 800 ho jaata hai. 1500 bhi chhota hai, pick 1500 ho jaata hai. 3000 bada hai, pick wahin rukta hai. 6000 bhi bada hai. Print 1500 hai. Array chadhata hua hai, isliye aakhri jo fit hua wahi sabse uncha fit hai. Agar array ulat hota, to yahi loop aakhri fit value rakhta, jo sabse unchi na bhi ho. Is lesson ka array sorted hai, chhota se bada. Bandwidth 4000 hoti to 3000 fit hota aur 6000 nahi, pick 3000 hota. Bandwidth 800 se bhi neeche hoti to pick 0 rehta, aur 0 koi rung nahi hai. File ki bandwidth 2500 hai, isliye print 1500 hai.

`SegmentCount` duration 60 aur segment 4 rakhta hai. Int ki bhaag 15 deti hai. 60, 4 se poora katta hai, remainder 0 hai. Manifest us ek rendition ke 15 segments ki list hai. Har rung ki apni list hoti hai. 61 second pe yahi formula phir bhi 15 print karti, aur ek second gira deti, kyunki int bhaag remainder phenkti hai. File 15 isliye print karti hai kyunki 60 aur 4 saaf bante hain. Segment ki lambai lesson assumption hai. 4 ko 6 karo to ginti badlegi.

### CDN, origin, aur adaptive bitrate

CDN garam segments cache karta hai, taaki har viewer origin tak na pahunche. Jo segment bahut log maang rahe hain, woh paas ki copy se aata hai. Thandi video, jise abhi kisi ne nahi maanga, origin se aati hai. Origin pehli jagah hai jahan segments rakhe gaye. CDN copy hai, asal store nahi. Copy purani ho sakti hai jab tak naya segment wahan pahunche. Interview mein yahi bolo: garam segment CDN se, thandi video origin se.

Adaptive bitrate ka matlab player beech play mein rung gira sakta hai agar buffer ruk jaye, us rung pe jam hone ki jagah jo download nahi ho rahi. 1500 se shuru karke 800 pe girna theek hai. Bandwidth 2500 ho aur player 3000 maange, to download peeche reh jaati hai aur screen rukti hai. Player sabse unchi rung chunta hai jo woh bana kar rakh sake, aur naap badle to phir se chunta hai. Yeh switch is lesson ke program mein nahi hai. Program ek baar ka pick print karta hai, 1500.

:::diagram
title: Original se player tak ka rasta
caption: Upload original rakhta hai. Transcode rungs banata hai. Origin segments rakhta hai, CDN garam segment cache karta hai, aur player bandwidth se rung chunta hai.
lane: upload | transcode | origin | CDN | player
:::

| | one big file | HLS or DASH |
| --- | --- | --- |
| Kya hai | Poori video ek download | Segments aur unki manifest list |
| Player kaise shuru karta hai | Poori file ka intezaar | Pehle tukde se play |
| Dheeme network pe kya karta hai | Download rukti hai | Neeche ki rung pe girta hai |
| Cache | Poori file ek object | Garam segment CDN pe |
| Common pitfall | Lambi video pe jam hona | Jo rung bani nahi uska manifest |

Kaun sa chunoon? Lambi video aur alag bandwidth wale viewers ke liye HLS ya DASH, kyunki player rung badal sakta hai. Chhoti clip jise har koi poori le sake, uske liye one big file kaafi hai, aur dheema network us poori download ko rok deta hai. 1500 aur 15 lesson numbers hain. Unhe product ladder mat kaho.

## Example

Pehle rung. Phir segments. Guess: 1500, phir 15.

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

`LadderPick` bandwidth 2500 set karti hai aur pick 0 se shuru karti hai. 800, 2500 se chhota hai, pick 800. 1500 bhi chhota hai, pick 1500. 3000 bada hai, assignment nahi hoti. 6000 bhi nahi. Print 1500 hai. Array badhta hua hai, isliye aakhri fit sabse uncha fit hai. `SegmentCount` 60 ko 4 se bhaagti hai. Dono int hain, remainder girta hai, aur yahan remainder 0 hai, isliye print 15 hai. Manifest in 15 segments ki list hai, ek rendition ke liye. 2500 pe 3000 isliye nahi chunta kyunki woh bandwidth se upar hai.

Khud try karo. Bandwidth 4000 ho to ladder kaun si rung chunega? File 1500 print karti hai.

:::answer
3000. 800, 1500, aur 3000 chaaron mein se 4000 se kam ya barabar hain, aur 6000 upar hai, isliye aakhri assignment 3000 hai. File bandwidth 2500 rakhti hai, isliye 3000 fit nahi hota aur print 1500 hai.
:::

## Common mistakes

- 2500 kbps pe 3000 wali rung chun lena. Woh bandwidth se upar hai.
- 60 aur 4 ko 15 se alag kuch kehna. Is file mein bhaag saaf 15 hai.
- Har viewer ko origin pe bhej dena aur CDN ka garam segment chhod dena.
- Buffer rukne pe bhi usi rung pe atke rehna jo download nahi ho rahi.
- 1500 aur 15 ko kisi video app ke andar ka ladder keh dena.

## Summary

- **Rungs.** 800, 1500, 3000, aur 6000 kbps is lesson ka ladder hai. 2500 pe pick 1500 hai.
- **DAG.** Rendition original ke baad banti hai, aur packaging us rendition ka wait karti hai.
- **Segments.** 60 second aur 4 second ka segment 15 deta hai, kyunki bhaag saaf kat ti hai.
- **CDN.** Garam segment cache hota hai. Thandi video origin se aati hai.
- **Adaptive.** Buffer ruke to player neeche ki rung pe gir sakta hai, screen jam karne ki jagah.

Agle chapter mein search aur web crawler hai. Video ek query se milti hai, aur agla chapter woh inverted index banata hai jise search padhti hai.

## Practice

1. `LadderPick` 1500 kyun print karta hai, 3000 kyun nahi?

:::answer
Bandwidth 2500 hai. 800 aur 1500 usse kam hain, isliye pick aage badhta hai. 3000 aur 6000 usse bade hain, isliye assignment ruk jaati hai. Array chadhata hai, aakhri fit sabse uncha hai. 4000 pe wahi loop 3000 chunta.
:::

2. `SegmentCount` ka 15 kahan se aata hai?

:::answer
Duration 60 hai aur segment 4 hai. Int ki bhaag 15 deti hai, remainder 0 hai. Har rendition ki apni 15 segment list hoti hai. 61 pe yahi formula ek second gira deti. File 60 isliye 15 print karti hai kyunki 4 se poora katta hai.
:::

## Interview Q&A

:::qa
2500 kbps pe kaun si rung chunte ho?
---
Ladder 800, 1500, 3000, aur 6000 hai, lesson assumption. Player sabse unchi rung chunta hai jo bandwidth se upar na ho. `LadderPick` 800 set karta hai, phir 1500, aur 3000 pe rukta hai. Print 1500 hai. 3000 is bandwidth pe sustain nahi hoti. Array chadhata hua hai, isliye aakhri fit sabse uncha fit hai. Bandwidth 4000 hoti to pick 3000 hota.
:::

:::qa
Segment 15 kaise banta hai?
---
Video 60 second ki hai aur har segment 4 second ka hai. `SegmentCount` int bhaag karta hai aur 15 print karta hai, kyunki remainder 0 hai. Manifest un segments ki list hai. Har rung ki alag list hoti hai. 61 second pe yahi bhaag 15 hi deti aur ek second gira deti. Lambai lesson assumption hai, kisi video app ka segment size nahi.
:::

:::qa
CDN aur origin alag kyun hain?
---
Origin woh jagah hai jahan segments pehli baar rakhe jaate hain. CDN garam segment ki copy rakhta hai, taaki har viewer origin tak na jaaye. Thandi video, jise abhi log nahi maang rahe, origin se aati hai. Copy asal store nahi hai. Naya segment CDN tak pahunchne se pehle copy purani reh sakti hai. Interview mein garam ko CDN do aur thandi ko origin.
:::

:::qa
Adaptive bitrate beech play mein kya badalta hai?
---
Player bandwidth naapta rehta hai. Buffer ruk jaye to woh neeche ki rung pe gir sakta hai, us rung pe jam hone ki jagah jo download nahi ho rahi. 1500 se 800 pe girna theek hai. 2500 pe 3000 maangna theek nahi, kyunki download peeche reh jaati hai. `LadderPick` sirf ek baar ka pick print karta hai, 1500. Switch us print ke baad ka faisla hai, program ke andar nahi.
:::

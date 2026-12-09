---
title: Bloom filters
slug: bloom-filters
section: system-design
description: Bit 0 ka matlab key pakka nahi hai, aur bit 1 ka matlab sirf shayad hai.
tags: [bloom, bits, memory]
template: concept
code: java
---

## Why it matters

Aap ek key poochte ho aur store ko har baar poori list nahi kholni. Bina chhoti structure ke aap absence jaldi nahi keh sakte. Asli job mein dekhe hue ids ko baar baar poore set mein nahi rakhna padta jab aapko sirf "nahi" chahiye. Interviewer poochta hai ki nahi kitna pakka hai, aur haan kitna pakka hai. Yeh lesson mein array 16 bits ka hai. Key 5 set hai. Key 6 nahi hai. 5 aur 21 ek hi bit pe girte hain.

## Definition

Bloom filter ek chhoti structure hai. Yeh "pakka nahi hai" bol sakti hai, ya "shayad hai". Pakka haan kabhi nahi. Isi ko bloom filter kehte hain.

Har insert kuch bits ko 1 karta hai. Lookup un bits ko dekhta hai. Koi bit 0 ho to key absent hai, aur yeh nishchit hai. Saare bits 1 hon to key shayad maujood hai. False negative is lesson mein nahi hota, kyunki set bit clear nahi hota.

Chhota example yeh hai. Key 5 bit 5 ko 1 karti hai, isliye pehli line 1 hai. Key 6 ka bit 0 hai, isliye line 0 hai. 5 % 16 aur 21 % 16 dono 5 hain, isliye shared bit 1 print karta hai.

## How it works

### Bit 0 aur bit 1

`BloomMiss` 16 bits banata hai aur sirf bit 5 ko 1 karta hai. Pehli line `bits[5]` hai, matlab 1. Key 5 set hai, isliye jawab "shayad maujood" hai. Doosri line `bits[6]` hai, matlab 0. Key 6 unset hai. 0 ka matlab absent hai, aur absent nishchit hai. Aap 0 ko "shayad nahi" nahi kehte. Filter ne woh bit kabhi 1 nahi kiya, isliye key insert hui hi nahi.

False negative tab hota jab key insert ho chuki ho aur lookup phir bhi 0 bole. Is lesson mein set bit 1 hi rehta hai. Koi bit clear nahi hota. Key 5 ka bit 1 hai, isliye uski lookup 0 nahi ho sakti. Is filter mein false negative nahi hota. Jo nahi hai woh 0 se pakka pata chalta hai. Jo hai woh 1 se sirf shayad pata chalta hai.

Kai hashes, jinhe k kehte hain, ek key ke kai bits set karte hain. Lookup tab absent kehti hai jab koi bhi bit 0 ho. Is lesson ka runnable code k = 1 hai. Ek position kaafi hai is collision ko dikhane ke liye. Zyada k collision ko kam karta hai, aur wahi array pe aur bits 1 kar deta hai. Yahan aap ek bit wala model padh rahe ho. Hum product ka size nahi naap rahe.

### Shared bit

`BloomMaybe` 5 % 16 aur 21 % 16 karta hai. Dono ka result 5 hai. Code 1 print karta hai kyunki positions barabar hain. Key 5 ne bit 5 set kiya hua maan lo. Key 21 usi bit pe girti hai, isliye 21 maujood dikhti hai, chahe aapne 21 insert na kiya ho. Yeh false positive hai. Filter ise allow karta hai. Yeh false negative nahi hai. False negative key 5 pe 0 hota, aur yeh lesson woh print nahi karta.

Hash set key khud rakhta hai. Is lesson mein set ke paas key 5 ek member ki tarah hai. 21 poochoge to set nishchit nahi kehta, kyunki 21 store hi nahi hua. Bloom 16 bits pe rehta hai chahe aap ek key rakho. Set har nayi key ke saath badhta hai. Yahi memory ka farq hai. 16 bits banam ek stored key, lesson ka comparison hai, production size nahi. Array bhar jaye to maybes badh jaate hain. Set maybes nahi banata. Set yakeen ke liye zyada memory leta hai.

Key 7 ka bit 0 hai jab sirf bit 5 set ho. 7 share nahi karta. 21 share karta hai. Dono 1 ko ek mat samajhna.

| | bloom filter | hash set |
| --- | --- | --- |
| Kya hai | Bits, shayad ya nahi | Keys khud store hoti hain |
| Lesson memory | Is array mein 16 bits | Har member ek stored key |
| Absent | 0 nishchit hai | 0 nishchit hai |
| Present | 1 ka matlab shayad | 1 ka matlab key maujood hai |
| Common pitfall | 1 ko saboot maan lena | Yakeen ke liye zyada memory |

Kaun sa chunoon? Jab aapko absence pakki chahiye aur presence pe ek aur check chal sakta ho, bloom lo. Jab haan bhi pakka chahiye, hash set lo aur memory do. 16 aur bit 5 ko yaad is lesson ke inputs ki tarah rakho. Array ka size badlo to collision badlega.

Dobara. Key 5 set hai, pehli line 1, shayad. Key 6 unset hai, line 0, absent nishchit. 5 aur 21 bit 5 share karte hain, isliye 21 bhi 1 dikha sakta hai. False negative is model mein nahi hota. k = 1 is collision ko dikhane ke liye kaafi hai.

## Example

Pehle miss. Phir shared bit. Guess yeh hai. Pehle 1 phir 0, aur phir 1.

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

`BloomMiss` pehli line 1 print karta hai kyunki key 5 set hai. Woh 1 "shayad maujood" hai, pakka haan nahi. Doosri line 0 hai kyunki key 6 unset hai. 0 absent hai, aur absent nishchit hai. Array 16 lambi hai. Sirf index 5 par 1 hai.

`BloomMaybe` 1 print karta hai kyunki 5 aur 21 dono bit 5 pe girte hain. 5 % 16 = 5. 21 % 16 = 5. 21 insert nahi hua, phir bhi maujood dikhta hai. Aap use maybe kehoge. False negative tab hota jab set key 0 dikhe. Yahan key 5 ka bit 1 rehta hai, isliye aisa 0 nahi aata. k = 1 is demo mein ek hi position hai.

Khud try karo. Sirf bit 5 set hai. Key 7 ka bit kya hai, aur kya woh jawab nishchit hai?

:::answer
0, aur absent nishchit hai. Bit 7 kabhi 1 nahi hua, isliye key 7 insert nahi hui. 21 wala 1 alag case hai, kyunki woh bit 5 share karta hai. 7 share nahi karta. 16 bits mein yeh farq saaf dikhta hai.
:::

## Common mistakes

- Line 1 ko pakka "key hai" kehna. 1 sirf shayad hai.
- Line 0 ko "shayad nahi" kehna. Absent nishchit hai.
- 21 wale 1 ko false negative kehna. Woh false positive hai.
- 16 bits ko kisi product ka measured size kehna.
- Hash set aur bloom ko ek hi memory maan lena.
- Set bit ko clear karke phir false negative pe hairaan hona. k = 1 clear nahi karta.

## Summary

- **Bit 1.** Key 5 set hai, isliye pehli line 1 hai, aur iska matlab shayad maujood hai.
- **Bit 0.** Key 6 unset hai, line 0 hai, aur absent nishchit hai. Key 7 bhi 0 hai.
- **Shared bit.** 5 % 16 aur 21 % 16 dono 5 hain, isliye 21 bhi 1 dikh sakta hai.
- **False negative.** Is lesson mein set bit clear nahi hota, aur k = 1 hai, isliye insert key 0 nahi deti.
- **Memory.** Bloom 16 bits pe rehta hai. Hash set har key khud rakhta hai.

## Practice

1. `BloomMiss` ki do lines ka kya matlab hai?

:::answer
Pehli line 1 hai kyunki bit 5 set hai. Key 5 shayad maujood hai. Doosri line 0 hai kyunki bit 6 unset hai. Key 6 absent hai, aur yeh nishchit hai. Array 16 bits ka hai. 1 ko saboot mat banana. 0 ko shak mat banana.
:::

2. 21 print 1 kyun karta hai, aur yeh false negative kyun nahi?

:::answer
5 % 16 aur 21 % 16 dono 5 hain, isliye `BloomMaybe` 1 print karta hai. 21 insert nahi hua, phir bhi shared bit use maujood dikhata hai. Yeh false positive hai. False negative tab hota jab insert ki hui key 0 dikhe. Key 5 ka bit 1 rehta hai, isliye woh 0 nahi hota. k = 1 yahan ek position hai.
:::

## Interview Q&A

:::qa
Bloom filter nahi ko nishchit kyun kehta hai?
---
Lookup un bits ko dekhta hai jo key set karti. Koi bit 0 ho to woh key insert hui hi nahi, kyunki insert us bit ko 1 kar deta. Is lesson mein key 6 ka bit 0 hai, isliye line 0 absent hai aur nishchit hai. Key 7 bhi 0 hai jab sirf bit 5 set ho. Aap is 0 ko maybe nahi kehte. Filter bit clear nahi karta, isliye jo 0 hai woh kabhi 1 tha hi nahi. Array 16 bits ka hai.
:::

:::qa
Haan shayad kyun rehta hai?
---
Kai keys ek hi bit pe aa sakti hain. Key 5 bit 5 set karti hai. Key 21 bhi 21 % 16 se bit 5 pe girti hai. 5 % 16 bhi 5 hai. `BloomMaybe` 1 print karta hai. 21 insert nahi hua. Bit 1 hai isliye filter shayad kehta hai, pakka nahi. Zyada keys, ya chhota array, maybes badha dete hain. 16 is lesson ka array hai. k = 1 is collision ko dikhata hai.
:::

:::qa
False negative is lesson mein kyun nahi hai?
---
False negative ka matlab hai key insert thi aur lookup ne 0 bola. Yahan jo bit 1 ho gaya woh 1 rehta hai. Key 5 set hai, isliye uski line 0 nahi ho sakti. 21 wala 1 galat presence hai, absence nahi. Agar aap bits clear karo to yeh vaada tootega. Is chapter ka code clear nahi karta. k = 1 hone se bhi set bit 0 nahi hota.
:::

:::qa
Hash set se memory ka farq kya hai?
---
Bloom is lesson mein 16 bits rakhta hai, keys nahi. Hash set har member ko key ki tarah rakhta hai, isliye 21 ke liye nishchit nahi bol sakta jab 21 store hi nahi hua. Set haan aur nahi dono pakke karta hai, aur har nayi key pe badhta hai. Bloom presence pe maybe chodta hai aur array ka size tab tak nahi badhta jab tak aap use badlo. 16 banam ek stored key lesson ka comparison hai, kisi product ka size nahi.
:::

---
title: Beech wala number 5 tha
date: 2026-12-07
tags: [dsa, binary-search]
description: Sorted list mein mid 5 tha, aur target 7 uske right mein pada.
---

Aaj [Binary search](../../course/dsa/binary-search/) ka trace. List `1, 3, 5, 7, 9` hai. Target `7` hai.

Pehla mid index 2 hai, value `5`. `7` usse bada hai, isliye left hissa chhoot jaata hai. Agle mid ki value `7` hai. Barabar. Wahi index jawab hai.

Main pehle galat node pe ungli rakh raha tha, step number pe. Step "mid is 5" list ke number 5 pe rukta hai, pehle dabbe pe nahi. Sorted hona zaroori hai. Ulti list pe aadha phenkna galat hissa phenk deta hai.

Khali list pe loop chalti hi nahi. Ek element pe wahi element mid hai. Kal main lower bound try karunga, jahan gayab target bhi ek seat batata hai.

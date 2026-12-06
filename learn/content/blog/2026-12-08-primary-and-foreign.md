---
title: Ek row ki pehchaan
date: 2026-12-08
tags: [sql, keys]
description: Ek row ki apni pehchaan, aur doosri table ka us pe haath.
---

Aaj [Keys and constraints](../../course/sql/keys-constraints/). Primary key ek row ko pakadti hai. Do rows ka id same nahi ho sakta, aur id NULL nahi hota.

Foreign key doosri table ki primary key ko point karti hai. Child row tab tak nahi ban sakti jab tak parent maujood na ho, jab constraint on ho. `ON DELETE CASCADE` parent ke saath child ko hata deta hai. `ON DELETE SET NULL` child ko rakhta hai aur link ko khali kar deta hai.

Maine H2 pe wahi delete chala kar dekha. Parent 1 hatne ke baad child `12|2|3` bacha. Yeh print ki hui line nahi thi. Query ne row wapas di.

Kal main join dubara karunga. Inner join unmatched row chhodta hai. Left join use NULL ke saath rakhta hai.

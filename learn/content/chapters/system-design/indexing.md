---
title: Indexing
slug: indexing
section: system-design
description: Poori scan 10000 fee rows chhuati hai, aur us span ko ek row tak aadha karte jaane mein 13 steps lagte hain.
tags: [index, scan]
template: concept
code: java
---

## Why it matters

Lookup tab dheemi lagti hai jab database ek row ke liye har row chale. Interviewer yeh sunna chahta hai ki scan kitni rows chhuati hai, aur index kitna chhota raasta hai. Asli job mein screen badi table ke andar ek row maangti hai. Is lesson mein table 10000 rows hai. Poori scan 10000 chhuati hai. Us span ko ek row tak aadha karte jaane mein 13 steps lagte hain. Yeh counts assumptions hain. Pichhle chapter ki 400 byte row is count mein nahi aati.

## Definition

Index ek extra structure hai jo rows tez dhundhta hai aur space aur write time leta hai. Poori scan har row ko chhuati hai. Is lesson ka index bachi hui span ko aadha karta rehta hai jab tak ek row na bache. Primary key pehle se index hai, isliye id se search ka raasta pehle se hai. Har extra index ek aur jagah hai jise write update kare.

Chhota example: `ScanRows` 10000 print karta hai. `IndexSteps` 10000 se shuru karta hai aur integer division se aadha karta hai jab tak span 1 na ho, aur 13 print karta hai.

## How it works

### Scan

Scan imandaar hai aur mehngi hai. Agar row kahin bhi ho sakti hai, aur chhota raasta nahi hai, to aap har row chhute ho. Is lesson ki table pe 10000 rows hain, isliye scan 10000 chhuati hai. Screen phir bhi ek row dikhati hai. Kaam mein baaki 9999 rows bhi thin. Log screen ko dheema kehte hain aur jo ek row dikhti hai usko blame karte hain. Row ek record hai. Scan poori table hai.

`ScanRows` walk ka time nahi nikalta. Yeh row count print karta hai, kyunki is model mein touches wahi hain. Table 500 rows ho to us table ki scan 500 chhuati hai. Program 10000 isliye print karta hai kyunki file 10000 set karti hai. Is number ko usi input ke saath le jao. 10000 rows ki ginti hai. Yeh milliseconds ki latency se alag hai.

### Aadha karna, phir write

`IndexSteps` narrowing ka model hai. Yeh database engine ke trace se alag hai. Span 10000 se shuru hoti hai. Jab tak woh 1 se badi hai, program span ko span / 2 karta hai, integer division se, aur ek step jodta hai. Cuts yeh hain: 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, aur phir 1. Cuts gino, shuru ka 10000 nahi. 13 hain. Integer division isliye 625 ko 312 banati hai, 312.5 nahi. Asli tree do se zyada fan out kar sakta hai, isliye asli engine kam looks le sakta hai. Yeh lesson halving print karta hai, taaki aap ise dubara chala sako.

Primary key pehle se index hai. Id se lookup usi index ko use karta hai. Aap doosra index nahi jodte jo id ko dohraye. Index tab jodte ho jab search doosre column pe ho, jaise month. Har extra index write pe update hota hai. Is lesson ki assumption hai ki ek insert row likhta hai aur har extra index bhi. Ek extra index matlab 2 writes. Do extra indexes matlab 3 writes. Yeh 2 aur 3 write ki assumptions hain, 13 steps se alag. Agar month search rare hai aur inserts common hain, extra index bachata kam hai aur lagta zyada hai.

:::diagram
title: Fee shelf ko aadha karna
caption: Poori scan das hazaar fee rows mein se har row ko chhuati hai. Index bachi span ko aadha karta hai jab tak ek row bache, terah steps mein.
lane: fee clerk | poori shelf | index box
:::

| | full scan | index lookup |
| --- | --- | --- |
| Kya hai | Har row ki walk | Bachi span ko aadha karna |
| Syntax | saari 10000 rows padho | index pe chalo, 13 steps |
| Kab use karo | Har row chahiye, ya shelf chhoti hai | Ek fee id se ya month se dhoondho |
| Performance ya memory | 10000 row touches | 13 steps, aur insert pe extra writes |
| Common pitfall | Scan ko free kehna kyunki screen pe ek row hai | Doosra index jodna aur write bhoolna |

Kaun sa raasta chunein? Scan jab sach mein har row chahiye, ya table itni chhoti ho ki 13 aur row count paas hon. Index jab lookup ek id ya ek month maange. Id ka raasta pehle se hai, kyunki primary key index hai. Month ka raasta extra structure hai, aur har insert pe uski keemat dete ho. 10000 aur 13 ko inputs ke saath bolo. Jo sirf 13 yaad rakhe aur table 500 rows kar de, woh galat hoga, kyunki scan aur step count dono input ke saath hilte hain.

## Example

Dono prints se pehle guess karo: 10000, phir 13.

```java ScanRows.java run
public class ScanRows {
    public static void main(String[] args) {
        // lesson assumption: a full scan touches every row
        int rows = 10000;
        System.out.println(rows);
    }
}
```

**Expected output**

```output
10000
```

```java IndexSteps.java run
public class IndexSteps {
    public static void main(String[] args) {
        // binary steps until one row remains
        int span = 10000;
        int steps = 0;
        while (span > 1) {
            span = span / 2;
            steps++;
        }
        System.out.println(steps);
    }
}
```

**Expected output**

```output
13
```

Scan table ka size print karti hai. Index program halvings ki ginti print karta hai. 10000 / 2 se 5000, phir 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, aur 1. Yeh 13 steps hain. Screen dono raaston pe ek row dikha sakti hai. Farq itna hai ki lookup ne kitni rows chhui. Baaki 9999 rows us scan ki keemat hain jab screen ko ek chahiye thi.

Month pe ek extra index insert ko is lesson mein 2 writes bana deta hai: row, aur month index. Primary key ka index row ke saath pehle se hai. Use dubara mat jodo. Do extra indexes 3 writes honge. `ScanRows` aur `IndexSteps` 2 ya 3 print nahi karte. Woh write ki assumption hai, programs ke bagal mein. 500 rows ki table scan ko 500 print karati agar file 500 set karti. Yeh file 10000 set karti hai.

Khud try karo. Span 16 se shuru ho to wahi loop kitne halving steps lega?

:::answer
4. Span 16, 8, 4, 2, 1 jaati hai. 16 row ki table ki scan 16 chhuati. File phir bhi 13 aur 10000 print karti hai, kyunki uski span aur row count 10000 hain. Integer division phir bhi lagti hai. 10000 wali walk pe 625 se 312 banta hai, 312.5 nahi.
:::

## Common mistakes

- Yeh kehna ki screen pe ek row hai, isliye scan ne ek row chhui. Scan ne 10000 chhui, baaki 9999 ke saath.
- 13 ko naapa hua lookup time kehna. Yeh 10000 ki halving count hai, aur 625 se 312 banta hai, 312.5 nahi.
- Id pe index jodna jab primary key pehle se wahi index hai.
- Yeh bhoolna ki har extra index insert pe ek aur write hai: ek extra index pe 2 writes, do pe 3.
- Integer halving ko asli engine ka trace samajhna. Yeh is lesson ka model hai. 500 rows ki table alag input hai.

## Summary

- **Scan.** Is table ki poori scan saari 10000 rows chhuati hai. Screen ek dikha sakti hai, aur baaki 9999 bhi khuli thin.
- **13 steps.** 10000 ko integer division se 1 tak aadha karne mein 13 cuts hain. 625 se 312 banta hai, 312.5 nahi.
- **Primary key.** Id pehle se index hai, isliye uske liye doosra index nahi jodte.
- **Extra writes.** Ek extra index insert pe 2 writes hai, aur do extra indexes pe 3. 500 row ki table alag scan hai.
- **Assumption.** 10000 badlo to scan aur step count dono badalte hain. 16 ki span 4 steps leti hai: 16, 8, 4, 2, 1. 400 byte wali row is count se bahar rehti hai.

Agla chapter replication hai: wahi data ek se zyada database pe likha jaata hai, taaki ek copy failure ke baad bhi bachi rahe.

## Practice

1. `ScanRows` aur `IndexSteps` kya print karte hain, aur numbers kya ginte hain?

:::answer
`ScanRows` 10000 print karta hai, jitni rows poori scan chhuati hai. `IndexSteps` 13 print karta hai, 10000 se 1 tak integer halvings. Cuts mein 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, aur 1 hain. Dono mein se koi naapi hui latency nahi hai. Screen ek row dikha sakti hai, jabki scan ne baaki 9999 bhi chhui.
:::

2. Insert month pe index jodta hai, aur primary key pehle se hai. Is lesson ki kitni writes hain?

:::answer
2. Row write aur month index. Primary key index row ka hissa pehle se hai, isliye id ke liye teesri write nahi jodte. Primary key ke alawa do extra indexes 3 writes honge. 13 steps 2 writes se alag count rehte hain. 500 row ki table scan badlegi, yeh write assumption nahi.
:::

## Interview Q&A

:::qa
Poori scan yahan mehngi kyun hai?
---
Kyunki yeh table ki har row chhuati hai. Is lesson ki table pe 10000 rows hain, aur `ScanRows` 10000 print karta hai. Screen ek row dikhati hai. Baaki 9999 rows phir bhi khuli. Table 500 rows hoti to scan 500 chhuati. 10000 file ki assumption hai. Yeh rows ki ginti hai, aur yeh milliseconds ki latency se alag hai. Pichhle chapter ki 400 byte row is count mein nahi aati.
:::

:::qa
13 kahan se aata hai?
---
`IndexSteps` integer span ko 10000 se aadha karta hai aur span 1 hone pe rukta hai. Cuts 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1 hain. Yeh 13 steps hain. Integer division 625 ko 312 banati hai, 312.5 nahi. Asli tree do se zyada branch kar sakta hai, isliye yeh print lesson ka model hai, jise aap dubara chala sakte ho. Jo span 16 se shuru ho woh 4 steps leti hai: 16, 8, 4, 2, 1.
:::

:::qa
Primary key pehle se index kyun hai?
---
Id se lookup ka raasta pehle se hai. Usi id pe doosra index us raaste ko dohrata hai aur write phir bhi lagti hai. Aap index doosre column ke liye jodte ho, jaise month. Is lesson mein row write aur woh extra index milkar 2 writes hain. Do extra indexes 3 writes hain. Programs scan aur steps print karte hain, 10000 aur 13. 2 alag write assumption hai.
:::

:::qa
Extra index kab chhodte ho?
---
Jab month search rare ho aur inserts common hon. Har insert row aur har extra index update karta hai. Do extra indexes is lesson mein 3 writes hain. 10000 ki scan woh keemat hai jo aap tab lete ho jab writes nahi chahte aur phir bhi month se dhoondte ho. Agar lookup din bhar month se dhoondhe, 13-step shape extra write ki keemat chukaati hai. Structure jodne se pehle bolo kaun si search common hai. 500 rows ki table alag scan hai, aur 16 ki span alag step count hai.
:::

---
title: "Consensus and quorum"
slug: consensus-quorum
section: system-design
description: "N 5, R 3, aur W 3 ka overlap 1 hai. Split 3 aur 2 pe elect 1 aur 0 hai."
tags: ["consensus","quorum"]
template: concept
code: java
---

## Why it matters

Paanch copies ek register rakhti hain. Kuch copies nayi likhai rakh lein aur baaki purani reh jaayein, to agla read purani value la sakta hai. Interviewer poochta hai ki read latest write se kaise mile, bina har copy ka wait kiye. Asli job mein order tab saved maana jaata hai jab kaafi copies entry apne log mein rakh lein, aur network kaat jaaye to do taraf leader na ban jaayein. Is lesson ki assumption yeh hai: N 5 hai, R 3 hai, W 3 hai, overlap 1 copy hai. Pehle chapter ne majority 3 print kar di thi. Woh alag fact hai. Yahan naya number overlap hai. Yeh kisi cluster ka naapa hua traffic nahi hai.

## Definition

Quorum woh sabse chhota set hai jise faisla karne ki ijazat hoti hai. N copies ki ginti hai. R batata hai ki read kitni copies ka wait karti hai. W batata hai ki write kitni copies ka wait karta hai. Jab R + W, N se bada ho, har read quorum har write quorum se milta hai, isliye read ko latest write ki kam se kam ek copy milti hai.

Paanch logon ki committee socho, ek hi slip pe. Likhai tab maan lo jab teen log apni copy rakh lein. Padhai teen logon se poochti hai. Teen aur teen, paanch se zyada hain, isliye jawab dene walon mein se kam se kam ek ke paas nayi slip hoti hai. Aap paanchon ka intezar nahi karte.

Chhota example: N 5 hai, R 3 hai, W 3 hai. Overlap 3 + 3 - 5 hai. `Overlap` 1 print karta hai. Woh 1 shared copy hai, majority 3 nahi.

## How it works

### Overlap

N copies ki ginti hai. R batata hai read kitni copies ka wait karti hai. W batata hai write kitni copies ka wait karta hai. Promise tabhi hai jab R + W, N se bada ho. Barabar kaafi nahi. Common copies R + W - N hoti hain. Is lesson mein 3 + 3 - 5 barabar 1 hai, aur `Overlap` 1 print karta hai. Majority 3 pehle chapter ka number hai. Overlap naya number hai: read set aur write set ki common copies.

Write 3 copies pe baith chuki hai, isliye sirf 2 copies khali reh sakti hain. Read 3 un 2 se banti nahi. Write 1, 2, 3 pe ho aur read 3, 4, 5 se aaye to common copy 3 hai. Sabse nayi value rakho, warna pehla purana jawab nayi copy ko chhupa sakta hai.

R 2 aur W 2, N 5 pe, 2 + 2 - 5 barabar -1 hai. Negative ka matlab hai ki sets ko milna zaroori nahi. Write 1 aur 2 pe ho, read 4 aur 5 se aaye, to koi common copy nahi. R 2 aur W 3 ka yog 5 hai, jo N se bada nahi, isliye overlap 0 hai aur miss phir ho sakta hai. File R 3 aur W 3 rakhti hai, aur 1 print karti hai. Yeh lesson assumption hai, kisi cluster ki ginti nahi.

### Raft aur chup side

Raft ek ordered log rakhta hai, entries ki list jo sirf aakhir mein badhti hai. Leader client ki likhai append karta hai, aur commit tab karta hai jab majority followers ne entry store kar li ho. Follower client ki likhai khud nahi leta. Do majority milti hain, isliye agla leader committed entry miss nahi karta. Paxos purana idea hai: acceptor proposed value accept kar sake, aur value tab choose hoti hai jab majority acceptors accept kar lein. Message ke naam nahi chahiye.

Split brain ka matlab hai ki do side dono apne aap ko leader maan lein. 5 nodes 3 aur 2 mein kat jaayein to majority `5 / 2 + 1` hai. Integer division se 2 banta hai, phir 1 jud kar 3. Yeh 3 pehle chapter ka print hai. 3 wali side elect karti hai, number 1. 2 wali side 3 se chhoti hai, isliye mana karti hai, number 0. Line `1 0` hai. 2 wali side bhi elect kar le to log do hisson mein bat jaata hai. 2 aur 2 pe koi side 3 tak nahi pahunchti, isliye koi elect nahi karta. Odd N isliye aam choice hai, taaki kaat ke baad bhi ek side majority rakh sake.

:::diagram
title: Shared copy aur chup side
caption: N 5, R 3, aur W 3 pe overlap 1 copy hai. Split mein 2 wali side elect nahi kar sakti, sirf 3 wali side elect karti hai.
lane: client | leader | follower | follower
:::

| | quorum overlap | Raft leader | two leaders |
| --- | --- | --- | --- |
| Kya hai | Read set aur write set ki common copies | Ek leader client ki likhai log mein append karta hai | Do side dono apne aap ko leader maante hain |
| Kya agree kare | R + W, N se bada ho | Commit se pehle majority followers entry store kar lein | Sirf majority wali side elect kare |
| Is lesson ka print | 1, jo 3 + 3 - 5 hai | Alag print nahi; commit majority ka wait karta hai | 1 0, side 3 elect karti hai aur side 2 mana karti hai |
| Kab use karo | Copies pe read aur write, jab har read mein ek nayi copy honi chahiye | Ek ordered log aur ek writer | Kabhi nahi; yeh woh split hai jise mana karna hai |
| Common pitfall | Overlap 1 ko majority 3 samajh lena | Entry store hue bina commit kar dena | 2 wali side ko elect karne dena |

Kaun sa chunoon? Har read latest write ki ek copy se mile, to quorum overlap lo. Ek ordered log aur ek writer chahiye, to Raft leader lo. Do leader mat chuno. 2 wali side chup rahe. `Overlap` 1 print karta hai aur `SplitSide` `1 0` print karta hai.


## Example

Pehle overlap. Phir split. Guess: 1, phir 1 0.

```java Overlap.java run
public class Overlap {
    public static void main(String[] args) {
        // R + W > N leaves R + W - N copies in both quorums
        int nodes = 5;
        int readers = 3;
        int writers = 3;
        int overlap = readers + writers - nodes;
        System.out.println(overlap);
    }
}
```

**Expected output**

```output
1
```

Har line pe, `nodes` 5 hai, `readers` 3 hai, `writers` 3 hai. `overlap` 3 + 3 - 5 hai, yani 1, aur `println` 1 print karta hai. Comment kehta hai ki yeh copies dono quorum mein baithti hain. Pehle chapter ne majority 3 print ki thi. Yeh print overlap hai.

```java SplitSide.java run
public class SplitSide {
    public static void main(String[] args) {
        // 5 nodes, majority 3; a side of 3 may elect and a side of 2 may not
        int majority = 5 / 2 + 1;
        int sideA = 3;
        int sideB = 2;
        int electA = sideA >= majority ? 1 : 0;
        int electB = sideB >= majority ? 1 : 0;
        System.out.println(electA + " " + electB);
    }
}
```

**Expected output**

```output
1 0
```

Har line pe, `majority` `5 / 2 + 1` hai. Integer division mein `5 / 2` barabar 2 hota hai, phir 1 jud kar 3. `sideA` 3 hai, isliye `electA` 1 hai. `sideB` 2 hai, isliye `electB` 0 hai. `println` dono ko space se jodta hai, aur line `1 0` hai. 1 ka matlab hai 3 wali side elect kar sakti hai. 0 ka matlab hai 2 wali side elect nahi kar sakti.

Khud try karo. R 2 aur W 2, N 5 pe overlap kya banta hai?

:::answer
-1. 2 + 2 - 5 hai. Negative ka matlab hai ki read quorum aur write quorum ko milna zaroori nahi, isliye read latest write ko miss kar sakti hai. File readers 3 aur writers 3 rakhti hai, isliye `Overlap` 1 print karta hai. Inputs badloge to print badlega.
:::


## Common mistakes

- Overlap 1 ko majority 3 samajh lena. Pehle chapter ne 3 print kiya tha. Is file ka naya number 1 hai.
- R 2 aur W 2 pe bhi latest write ki ummeed rakhna. Overlap -1 hai, aur sets ko milna zaroori nahi.
- Quorum ke pehle jawab ko hi sach maan lena, jabki nayi copy usi set mein baithi ho sakti hai.
- Split mein 2 wali side ko elect karne dena. `SplitSide` ka doosra number 0 hai, mana.
- Print 1 ko kisi cluster ka naapa hua overlap kehna. N, R, aur W lesson ke inputs hain.

## Summary

- **Overlap.** N 5, R 3, aur W 3 se 3 + 3 - 5 banta hai, aur `Overlap` 1 print karta hai.
- **Majority alag hai.** Pehle chapter ne 3 print kiya tha. Overlap common copies ka naya number hai.
- **Raft.** Leader log mein append karta hai, aur commit tab hota hai jab majority ne entry store kar li ho.
- **Paxos.** Value tab choose hoti hai jab majority acceptors use accept kar lein. Message ke naam nahi chahiye.
- **Split.** 3 wali side elect karti hai aur 2 wali side mana karti hai, isliye print `1 0` hai.

Consensus ek log decide karta hai, ek entry ke liye ek hi kahani. Agle chapter ka naam Queues hai. Queue ek worker ko kaam deti hai, bina har message pe leader elect kiye.

## Practice

1. `Overlap` kya print karta hai, aur woh number majority se alag kyun hai?

:::answer
1. Readers 3 hain, writers 3 hain, nodes 5 hain, aur 3 + 3 - 5 barabar 1 hai. Yeh common copies hain. Majority 3 pehle chapter ka print hai, jo `5 / 2 + 1` se aata hai. Dono ko ek fact mat kehna. Overlap tabhi 1 rehta hai jab R aur W yeh hi hon.
:::


2. 5 nodes 3 aur 2 mein kat jaayein to kaun si side elect kar sakti hai?

:::answer
Sirf 3 wali side. Majority 3 hai, aur 3, 3 se kam nahi, isliye `electA` 1 hai. 2 wali side 3 se chhoti hai, isliye `electB` 0 hai. Line `1 0` hai. 2 aur 2 hota to koi side majority tak nahi pahunchti, aur koi elect nahi karta. Odd N isliye aam choice hai.
:::


## Interview Q&A

:::qa
R + W > N read ko latest write kaise dikhata hai?
---
Write ke bahar sirf N - W copies bachti hain. Read unse zyada maange to use write wali set se ek copy leni padti hai. Yahan bahar 2 hain aur read 3 maangti hai, isliye overlap 1 hai. `Overlap` 1 print karta hai. R jawabon mein se sabse nayi value rakho, warna purana jawab nayi copy ko chhupa sakta hai.
:::


:::qa
Overlap 1 aur majority 3 ek fact kyun nahi hain?
---
Majority yeh ginti hai ki kitni copies agree karein tab side faisla kare. 5 nodes pe 5 / 2 + 1 se 3 banta hai, aur pehle chapter ne yahi print kiya tha. Overlap common copies ginta hai. R 3, W 3, N 5 pe woh 1 hai. `Overlap` 1 print karta hai, 3 nahi. R 2 aur W 2 pe overlap -1 ho jaata hai, majority phir bhi 3 rehti hai.
:::


:::qa
Raft leader commit kab karta hai?
---
Leader client ki likhai log ke aakhir mein append karta hai, aur commit tab karta hai jab majority followers ne entry store kar li ho. Do majority milti hain, isliye agla leader committed entry miss nahi karta. Paxos mein value tab choose hoti hai jab majority acceptors accept kar lein. Message ke naam nahi chahiye. File overlap 1 aur split `1 0` print karti hai.
:::


:::qa
5 nodes ka split 3 aur 2 ho to 2 wali side kyun chup rehti hai?
---
Majority 3 hai, kyunki `5 / 2 + 1` integer division se 3 banta hai. 3 wali side elect karti hai, number 1. 2 wali side 3 se chhoti hai, number 0. `SplitSide` `1 0` print karta hai. 2 wali side bhi leader ban jaaye to dono taraf likhai chalegi aur log kat jaayega. 2 aur 2 pe koi majority nahi milti, isliye odd N aam choice hai.
:::

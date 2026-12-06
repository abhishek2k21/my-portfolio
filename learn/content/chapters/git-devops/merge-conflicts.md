---
title: "Merge Conflicts"
slug: merge-conflicts
section: git-devops
code: none
description: "Conflict markers ka matlab, merge aur rebase mein ours aur theirs ka farq, aur file ko resolved kaise mark karte hain."
tags: [git, conflict, merge, rebase]
---

## Introduction

Conflict ka matlab Git toot gaya, yeh nahi hai. Matlab dono branches ne same region ko alag tarah badla, aur Git akela decide nahi karna chahta. Woh file mein markers chhod deta hai aur aapse kehta hai ki final text aap chuno. Markers teen hain. <<<<<<< se upar wala hissa shuru hota hai, ======= beech hai, aur >>>>>>> doosra hissa khatam karta hai. In teeno lines ko final file mein rehna nahi chahiye. Kabhi ek side sahi hoti hai, kabhi dono ke tukde milakar nayi line banani padti hai. Commit tab tak mat karo jab tak markers gayab na hon.

Merge aur rebase dono markers use karte hain, lekin ours aur theirs ke naam same nahi rehte. Jab aap main pe khade hokar feature merge karte ho, ours main hai aur theirs feature hai. Rebase mein Git pehle onto branch pe jaata hai aur aapki commit ko replay karta hai, isliye ours onto branch hai aur theirs aapki commit hai. Is ulat-pher ko yaad rakho, kyunki git checkout --ours galat side rakh sakta hai. Status unmerged paths dikhata hai. git add resolved file ko mark karta hai. Phir merge ho to commit ya merge --continue, rebase ho to rebase --continue. Samajh na aaye to --abort.

## 1. Markers

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Markers
subtitle: Jaise Zomato Markers dikhaye
nodes: Start | Mid | End
captions: ours | split | theirs
pill: ok | focus
step: 1. Start | <<<<<<< current side ka start hai. | focus: 0
step: 2. Mid | ======= dono sides ko alag karta hai. | focus: 1
step: 3. End | >>>>>>> incoming side ka end hai. | focus: 2
:::

### 1.1 Teen lines

:::steps
title: Teen lines
subtitle: Jaise Zomato aur Teen lines
nodes: Start | Mid | End
captions: ours | split | theirs
pill: ok | focus
step: 1. Start | <<<<<<< current side ka start hai. | focus: 0
step: 2. Mid | ======= dono sides ko alag karta hai. | focus: 1
step: 3. End | >>>>>>> incoming side ka end hai. | focus: 2
:::

Ek conflict block aise dikhta hai. Pehli line <<<<<<< HEAD ya koi branch naam. Uske baad woh text jo current side chahti hai. Phir =======. Phir doosri side ka text. Phir >>>>>>> feature/menu. HEAD ka matlab yahan operation ke hisaab se badalta hai, isliye label padho, assume mat karo. Kai blocks ek hi file mein ho sakte hain. Har block ko alag resolve karo. Editor ke buttons bhi yahi teen hisse dikhate hain: current, incoming, aur dono. Button dabane se pehle code padho, kyunki dono buttons galat ho sakte hain agar asal jawab mix hai.

Markers ko comment samajh kar chhod dena sabse common bug hai. Code compile ho bhi jaaye agar marker string ke andar aa jaaye, lekin logic toota rehta hai. git diff --check conflict markers aur kuch whitespace errors dikhata hai. Commit se pehle use chalao. Final file mein <<<<<<< jaisa text tabhi rehna chahiye jab aap sach mein woh characters store karna chahte ho, jo lagbhag kabhi nahi hota. Tests chalao. Menu file ho to dono dishes rehni chahiye ya ek, product rule se, Git ke rule se nahi. Git sirf text jodta hai. Meaning aap dete ho.

### 1.2 Index ki teen stages

:::steps
title: Index ki teen stages
subtitle: Jaise Zomato aur Index ki teen stages
nodes: Base | Ours | Theirs
captions: 1 | 2 | 3
pill: ok | focus
step: 1. Base | Stage 1 common ancestor hai. | focus: 0
step: 2. Ours | Stage 2 ours hai. | focus: 1
step: 3. Theirs | Stage 3 theirs hai. | focus: 2
:::

Conflict ke time index us path ko ek normal entry ki tarah nahi rakhta. Woh teen stages rakhta hai. Stage 1 base hai, stage 2 ours, stage 3 theirs. git ls-files -u yeh unmerged entries dikhata hai. Working tree mein markers wali file aapke padhne ke liye hai. Jab aap final text likh kar git add karte ho, Git us file ko stage 0 pe normal entry bana deta hai aur upar ki stages hata deta hai. Yahi resolved ka matlab hai. Sirf file save karna kaafi nahi. Add ke bina Git ab bhi path ko unmerged maanta hai.

git checkout --ours -- menu.txt working tree ko stage 2 se bhar deta hai. --theirs stage 3 se bharta hai. Uske baad bhi git add chahiye. Yeh tab theek hai jab poori file ek side ki honi chahiye, jaise generated file. Source code mein aksar mix chahiye, isliye checkout se poori file mat phenko. git show :1:menu.txt base dikhata hai, :2: ours, :3: theirs. Colon-number syntax stage choose karti hai. Yeh plumbing useful hai jab markers confuse karen. Aap base dekh kar decide kar sakte ho ki line add hui thi ya delete.

## 2. Ours aur theirs

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Ours aur theirs
subtitle: Jaise Zomato Ours aur theirs dikhaye
nodes: On | In | HEAD
captions: main | feature | label
pill: ok | focus
step: 1. On | Aap jis branch pe ho woh ours hai. | focus: 0
step: 2. In | Jo branch aap merge kar rahe ho woh theirs hai. | focus: 1
step: 3. HEAD | Marker mein HEAD aksar ours ka label hai. | focus: 2
:::

### 2.1 Merge pe naam seedhe hain

:::steps
title: Merge pe naam seedhe hain
subtitle: Jaise Zomato aur Merge pe naam seedhe hain
nodes: On | In | HEAD
captions: main | feature | label
pill: ok | focus
step: 1. On | Aap jis branch pe ho woh ours hai. | focus: 0
step: 2. In | Jo branch aap merge kar rahe ho woh theirs hai. | focus: 1
step: 3. HEAD | Marker mein HEAD aksar ours ka label hai. | focus: 2
:::

git switch main aur phir git merge feature/menu. Is merge mein HEAD main hai. Marker ka upar wala hissa main ka text hai. Neeche wala feature/menu ka text hai. --ours main rakhega. --theirs feature rakhega. Yeh tabhi sahi hai jab aap sach mein poori file ek branch se lena chahte ho. Menu example mein main pe rice hai aur feature pe dal add hai. Agar dono chahiye to aap rice aur dal dono rakho aur markers hatao. Git yeh product decision nahi karega. Aapke tests yeh decision check kar sakte hain.

Agar aap ulta karo, feature pe khade hokar main ko merge karo, to ours feature ban jaata hai. First parent bhi feature ban jaati hai. Isliye conflict ke dauran branch ka naam status mein padho. Log often yeh assume karte hain ki ours hamesha main hai. Woh galat hai. Ours hamesha current checkout hai, operation ke hisaab se. Team rule yeh rakho ki feature ko main mein merge karte hain, isliye conflict main pe hota hai aur ours main hota hai. Ulta merge conflict ko aur history ko dono ko confuse karta hai.

### 2.2 Rebase pe naam ulat jaate hain

:::steps
title: Rebase pe naam ulat jaate hain
subtitle: Jaise Zomato aur Rebase pe naam ulat jaate hain
nodes: Onto | Patch | Read
captions: ours | theirs | file
pill: ok | focus
step: 1. Onto | Jis branch pe aap rebase kar rahe ho woh ours hai. | focus: 0
step: 2. Patch | Aapki replay ho rahi commit theirs hai. | focus: 1
step: 3. Read | Naam se pehle file ka matlab padho. | focus: 2
:::

git rebase origin/main feature branch pe chalao. Git internally origin/main ko checkout karta hai aur aapki har commit ko cherry-pick karta hai. Cherry-pick mein current side woh hai jiske upar patch lag raha hai, yaani origin/main. Isliye --ours origin/main hai. Aapki commit, jo patch la rahi hai, --theirs hai. Yeh logon ko sabse zyada phasata hai. Agar aap soch kar --ours chala doge kyunki yeh meri branch hai, to aap apna kaam phenk doge aur main ka text rakh loge. Marker ke labels padho. feature/menu wala hissa aapka hai, chahe command use theirs kahe.

Isliye main advice yeh hai ki --ours aur --theirs ko shortcut mat banao jab tak file chhoti generated na ho. Source file kholo, dono blocks padho, base yaad karo, aur final text likho. Phir markers ki search karo. Phir git add. Phir sahi continue. Rebase mein agla commit phir conflict kar sakti hai. Har stop pe wahi discipline. Agar aap thak jao to --abort, branch chhoti karo, aur dubara shuru karo. Lambi rebase ko beech mein adhoora chhod kar naya merge shuru mat karo. Ek operation khatam karo.

## 3. Resolved mark karna

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Resolved mark karna
subtitle: Jaise Zomato Resolved mark karna dikhaye
nodes: Edit | Add | Next
captions: text | stage | op
pill: ok | focus
step: 1. Edit | Pehle final text likho, markers ke bina. | focus: 0
step: 2. Add | git add path ko stage 0 pe le aata hai. | focus: 1
step: 3. Next | Phir usi operation ka continue chalao. | focus: 2
:::

### 3.1 add aur continue

:::steps
title: add aur continue
subtitle: Jaise Zomato aur add aur continue
nodes: Edit | Add | Next
captions: text | stage | op
pill: ok | focus
step: 1. Edit | Pehle final text likho, markers ke bina. | focus: 0
step: 2. Add | git add path ko stage 0 pe le aata hai. | focus: 1
step: 3. Next | Phir usi operation ka continue chalao. | focus: 2
:::

git status clearly kehta hai ki operation kya hai. Agar merging likha hai to git commit ya git merge --continue. Dono merge ko khatam karte hain jab koi unmerged path na bache. Merge commit ke do parents rehte hain. Agar rebasing likha hai to git rebase --continue, jo agla patch lagata hai ya rebase khatam karta hai. Galat continue command fail hoti hai ya kuch nahi karti. Message ko padho. Khali git commit rebase ke beech extra commit bana sakta hai. Yeh wahi galti hai jo interactive rebase mein bhi hoti hai.

Agar resolution file ko delete karna hai, git rm path use karo. Add se aap file ko wapas laate ho. rm se aap deletion ko resolution maante ho. Modify/delete conflict yahi hota hai: ek side ne file badli, doosri ne hatayi. Aapko choose karna hai. Status both modified, deleted by us, ya deleted by them likh sakta hai. Us aur them wahi ours aur theirs hain. Phir se operation dekho. Binary file mein markers nahi aate, kyunki lines nahi hoti. Git poori file ko unmerged chhod deta hai. Aap ek side choose karke add karte ho.

### 3.2 Check aur test

:::steps
title: Check aur test
subtitle: Jaise Zomato aur Check aur test
nodes: Check | Test | Status
captions: markers | meaning | clean
pill: ok | focus
step: 1. Check | git diff --check bache markers dikhata hai. | focus: 0
step: 2. Test | Tests yeh dekhte hain ki meaning sahi hai. | focus: 1
step: 3. Status | Clean status ka matlab koi unmerged path nahi. | focus: 2
:::

Resolution ke baad teen cheezein karo. Pehli, git diff --check. Woh conflict markers report karta hai. Doosri, project ka test ya kam se kam file ko aankhon se padho. Teesri, git status. Koi unmerged path nahi honi chahiye. Phir continue. Agar aap markers ke saath commit kar doge, to woh commit valid Git commit hai. Git aapko nahi rokta. Baad mein woh markers production tak ja sakte hain. Isliye check aapki zimmedari hai. CI mein bhi yahi check daal sakte ho, lekin local pe pehle pakdo.

git merge --abort ya git rebase --abort operation ko shuru wali state pe le jaata hai, agar aapne beech mein alag commits na jodi hon. Abort se pehle apna resolved text copy kar lo agar usme mehnat lagi ho, kyunki working tree purani ho sakti hai. Do operations ek saath mat chalao. Agar status merging kehta hai to pehle use khatam karo, phir rebase socho. Tool jaise mergetool ek editor khol sakta hai. Woh bhi akhir mein wahi add expect karta hai. Tool resolution ko automatic mat samjho.

## 4. Jo line conflict nahi hai

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Jo line conflict nahi hai
subtitle: Jaise Zomato Jo line conflict nahi hai dikhaye
nodes: Rename | Delete | Choose
captions: both | one | you
pill: ok | focus
step: 1. Rename | Dono sides ne file ko alag naam de diya. | focus: 0
step: 2. Delete | Ek side ne file hatayi, doosri ne badli. | focus: 1
step: 3. Choose | Aap choose karte ho, Git nahi. | focus: 2
:::

### 4.1 Rename aur delete

:::steps
title: Rename aur delete
subtitle: Jaise Zomato aur Rename aur delete
nodes: Rename | Delete | Choose
captions: both | one | you
pill: ok | focus
step: 1. Rename | Dono sides ne file ko alag naam de diya. | focus: 0
step: 2. Delete | Ek side ne file hatayi, doosri ne badli. | focus: 1
step: 3. Choose | Aap choose karte ho, Git nahi. | focus: 2
:::

Git rename ko aksar delete plus add ki tarah detect karta hai jab content similar ho. Agar dono branches ne ek file ko alag naam de diya, to rename/rename conflict hota hai. Aap decide karte ho kaun sa naam rahega, ya dono files rakhenge ya nahi. Modify/delete mein ek taraf kaam hai aur doosri taraf file gayab hai. Kaam rakhna ho to add. Hataana ho to rm. In conflicts mein hamesha line markers nahi dikhte. Status ki unmerged list hi sach hai. Sirf file khol kar yeh mat socho ki conflict nahi hai kyunki <<<<<<< nahi dikha.

Directory conflict tab hota hai jab ek side ne folder banaya aur doosri ne usi naam ki file. Filesystem dono ko ek saath nahi rakh sakta. Aap ek naam badalte ho. Submodule ya mode change bhi conflict ho sakta hai, jaise ek side ne executable bit lagayi. Mode tree entry mein hota hai, sirf bytes mein nahi. ls-files -u mode bhi dikha sakta hai. Interview mein itna kaafi hai ki conflict sirf same line nahi hota. Path, mode, aur delete bhi conflict hain. Resolution hamesha index ko normal stage 0 pe laana hai.

### 4.2 Dobara hone se bachna

:::steps
title: Dobara hone se bachna
subtitle: Jaise Zomato aur Dobara hone se bachna
nodes: Small | Talk | Sync
captions: branch | files | often
pill: ok | focus
step: 1. Small | Chhoti branch kam conflicts karti hai. | focus: 0
step: 2. Talk | Same files pe do log baat karke kaam karein. | focus: 1
step: 3. Sync | Base ko aksar update karo, mahine baad nahi. | focus: 2
:::

Conflict tool ki kami nahi hoti, late integration ki hoti hai. Agar feature mahine tak main se alag rahe, to same files badalne ka chance badh jaata hai. Roz ya kuch din mein rebase ya merge se base update karo. Yeh chapter rebase ko force nahi kar raha. Woh team policy hai. Point yeh hai ki chhota farq resolve karna aasan hai. Ek hi file mein sab kuch rakhna, jaise ek giant menu file, conflicts ko invite karta hai. Alag files alag logon ko alag regions deti hain. Yeh design advice hai, Git ka flag nahi.

Jab conflict ho, message mein blame mat likho. Dono changes valid ho sakte hain. Final text woh hai jo product ko sahi rakhe. Apne resolution ko chhoti commit message mein kyun samjhao, khaas kar jab aapne dono sides ko mix kiya ho. Reviewer ko markers nahi, decision chahiye. Aur sample output ko company ka incident mat banao. Rice aur dal demo hain. Asli menu, asali prices, aur asali customer files is lesson mein nahi aati.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato merge conflict ko file mein dekh kar resolve kar sakti hai. Yeh Zomato ka private incident nahi hai, sirf conflict markers ka idea hai.
en: A team like Zomato can resolve a merge conflict by reading the file. This is not a private incident from Zomato. It is the ordinary conflict-marker idea.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh tab dikhta hai jab main pe merge adhoora ho. UU ka matlab unmerged, dono ne file badli. File ke markers example hain.

```bash see-conflict.sh
git status --short
git diff --check
```

Example output, CI mein nahi chalta:

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

Pehle file mein se markers hata chuke ho. add stage 0 likhta hai. continue tabhi chalta hai jab koi unmerged path na bache.

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

Example output, CI mein nahi chalta:

```output
[main 9f8e7d6] Merge branch 'feature/menu'
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A conflict means both sides changed the same region. Git will not guess. | Conflict ka matlab hai dono sides ne same region badla. Git guess nahi karega.
line: I remove the three marker lines before I commit. | Commit se pehle main teeno marker lines hata deta hoon.
line: git add marks the path resolved. Saving the file is not enough. | git add path ko resolved mark karta hai. File save karna kaafi nahi.
line: During a merge on main, ours is main and theirs is the feature. | main pe merge ke dauran ours main hai aur theirs feature hai.
line: During a rebase, ours is the branch I am rebasing onto. | Rebase ke dauran ours woh branch hai jiske upar main rebase kar raha hoon.
line: If I am unsure, I abort instead of committing the markers. | Agar main unsure hoon, to markers commit karne ki jagah abort karta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Markers.** Ek conflict block aise dikhta hai. Pehli line <<<<<<< HEAD ya koi branch naam. Uske baad woh text jo current side chahti hai. Phir =======. Phir doosri side ka text. Phir >>>>>>> feature/menu. HEAD ka matlab yahan operation ke hisaab se badalta hai, isliye label padho, assume mat karo. Kai blocks ek hi file mein ho sakte hain. Har block ko alag resolve karo. Editor ke buttons bhi yahi teen hisse dikhate hain: current, incoming, aur dono. Button dabane se pehle code padho, kyunki dono buttons galat ho sakte hain agar asal jawab mix hai.
- **2. Ours aur theirs.** git switch main aur phir git merge feature/menu. Is merge mein HEAD main hai. Marker ka upar wala hissa main ka text hai. Neeche wala feature/menu ka text hai. --ours main rakhega. --theirs feature rakhega. Yeh tabhi sahi hai jab aap sach mein poori file ek branch se lena chahte ho. Menu example mein main pe rice hai aur feature pe dal add hai. Agar dono chahiye to aap rice aur dal dono rakho aur markers hatao. Git yeh product decision nahi karega. Aapke tests yeh decision check kar sakte hain.
- **3. Resolved mark karna.** git status clearly kehta hai ki operation kya hai. Agar merging likha hai to git commit ya git merge --continue. Dono merge ko khatam karte hain jab koi unmerged path na bache. Merge commit ke do parents rehte hain. Agar rebasing likha hai to git rebase --continue, jo agla patch lagata hai ya rebase khatam karta hai. Galat continue command fail hoti hai ya kuch nahi karti. Message ko padho. Khali git commit rebase ke beech extra commit bana sakta hai. Yeh wahi galti hai jo interactive rebase mein bhi hoti hai.
- **4. Jo line conflict nahi hai.** Git rename ko aksar delete plus add ki tarah detect karta hai jab content similar ho. Agar dono branches ne ek file ko alag naam de diya, to rename/rename conflict hota hai. Aap decide karte ho kaun sa naam rahega, ya dono files rakhenge ya nahi. Modify/delete mein ek taraf kaam hai aur doosri taraf file gayab hai. Kaam rakhna ho to add. Hataana ho to rm. In conflicts mein hamesha line markers nahi dikhte. Status ki unmerged list hi sach hai. Sirf file khol kar yeh mat socho ki conflict nahi hai kyunki <<<<<<< nahi dikha.

## Practice Questions

1. Conflict markers ki teen lines kaun si hain?

:::answer
**Jawab:** <<<<<<< side start karta hai, ======= beech hai, >>>>>>> side khatam karta hai.

1. Upar wala text current side hai.
2. Neeche wala text incoming side hai.
3. Teeno lines final file se hatni chahiye.
4. Kai blocks ek file mein ho sakte hain.

**Edges:** Markers ko comment samajh kar mat chhodo. git diff --check unhe pakad sakta hai.
:::

2. git add conflict mein kya karta hai?

:::answer
**Jawab:** Woh final file ko stage 0 pe rakhta hai aur unmerged stages hata deta hai.

1. Stage 1 base, 2 ours, 3 theirs hota hai.
2. Sirf editor mein save karna resolved nahi hai.
3. git ls-files -u unmerged entries dikhata hai.
4. Uske baad hi continue kaam karta hai.

**Edges:** Delete resolution ke liye git add nahi, git rm use hota hai.
:::

3. Merge mein ours aur theirs kaun hain?

:::answer
**Jawab:** Ours current branch hai. Theirs woh branch hai jise aap merge kar rahe ho.

1. main pe khade ho to ours main hai.
2. feature/menu incoming hai to woh theirs hai.
3. Feature pe khade hokar main merge karo to ours feature ban jaata hai.
4. --ours poori file us stage se likhta hai.

**Edges:** Source code mein poori file ek side se lena aksar galat hota hai. Mix chahiye.
:::

4. Rebase conflict mein ours kyun ulat lagta hai?

:::answer
**Jawab:** Git onto branch pe khada hokar aapki commit cherry-pick karta hai, isliye ours onto hai.

1. Aapki patch theirs kehti hai.
2. --ours se aap apna feature kaam phenk sakte ho.
3. Marker ka branch naam padho.
4. Phir git rebase --continue.

**Edges:** Merge ka continue command rebase pe mat chalao. Status operation batata hai.
:::

5. Binary file ka conflict line markers kyun nahi dikhata?

:::answer
**Jawab:** Binary mein lines nahi hoti, isliye Git poori file ko unmerged chhod deta hai.

1. Aap ek side choose karte ho.
2. checkout --ours ya --theirs file bhar sakta hai.
3. Phir bhi git add zaroori hai.
4. Status unmerged list sach maano.

**Edges:** Modify/delete mein bhi markers nahi ho sakte. rm ya add se choose karo.
:::

6. Abort se pehle kya copy karna chahiye?

:::answer
**Jawab:** Woh resolved text jisme mehnat lagi ho, kyunki working tree purani state pe laut sakti hai.

1. merge --abort merge ko shuru pe le jaata hai.
2. rebase --abort rebase ko shuru pe le jaata hai.
3. Galat operation ka abort kaam nahi karta.
4. Doosre insaan ka adhoora rebase mat abort karo.

**Edges:** Abort ke baad status clean hona chahiye aur branch purani tip pe honi chahiye.
:::

## Assignment

Demo repo mein main aur feature/menu dono pe menu.txt ki same line ko alag text do. main pe merge chalao aur markers dekho. Final file mein rice aur dal dono rakho, teeno marker lines hatao, git diff --check chalao, git add karo, aur merge commit khatam karo. Phir doosra demo banao aur feature pe rebase karke dekho ki status rebasing kehta hai. Us baar --ours ko tab tak mat dabao jab tak aap marker ka label na padh lo. Kisi shared remote ya company repo pe conflict practice mat karna.

## Q&A

:::qa
Conflict markers ko kaise padhte hain?
---
<<<<<<< se ek side shuru hoti hai, ======= beech hai, aur >>>>>>> doosri side khatam karta hai. Upar ka text current side hai aur neeche ka incoming side. HEAD ka matlab operation pe depend karta hai. Kai blocks ek file mein ho sakte hain, har ek ko alag resolve karo. Teeno marker lines final file mein nahi rehni chahiye.

Editor ke current aur incoming buttons yahi sides hain. Dono galat ho sakte hain agar jawab mix hai. git diff --check bache markers pakad sakta hai. Markers ke saath commit Git ke liye valid hai, isliye aapko khud rokna padega. Tests meaning check karte hain, sirf syntax nahi.
:::

:::qa
Index ki stages conflict mein kya rakhti hain?
---
Unmerged path ki teen stages hoti hain. Stage 1 common ancestor hai, stage 2 ours hai, aur stage 3 theirs hai. git ls-files -u unhe dikhata hai. Working tree ki marked file aapke liye hai. git add final bytes ko stage 0 ki normal entry bana deta hai aur upar ki stages hata deta hai. Bina add ke path unmerged rehta hai.

git show :1:path base dikhata hai, :2: ours, :3: theirs. Yeh tab useful hai jab aap yeh samajhna chahte ho ki line add hui ya delete. checkout --ours stage 2 se file bharta hai, phir bhi add chahiye. Delete ko git rm se mark karo.
:::

:::qa
Merge aur rebase mein ours alag kyun hai?
---
Merge mein aap jis branch pe khade ho, wahi ours hai, aur jo branch aap andar la rahe ho, woh theirs hai. main pe feature merge karo to ours main hai. Rebase mein Git onto branch checkout karke aapki commit cherry-pick karta hai. Current side onto ban jaati hai, isliye ours origin/main ho sakta hai aur aapki apni patch theirs.

--ours ko meri branch mat samjho. Marker ka naam padho. Galat side poori file ko replace kar deti hai. Source mein aksar mix chahiye. Sirf generated ya binary file mein poori side choose karo.
:::

:::qa
File resolve hone ke baad kaun si command chalti hai?
---
Pehle git diff --check aur git status. Koi unmerged path nahi bachni chahiye, aur add ho chuka hona chahiye. Agar status merging kehta hai to git merge --continue ya git commit. Agar rebasing kehta hai to git rebase --continue. Galat command operation ko khatam nahi karti.

Rebase ki agali commit phir conflict kar sakti hai. Har baar wahi steps. Abort tab lo jab aap shuru wali tip pe wapas jaana chaho. Abort se pehle mehnat wala text copy kar lo. Do operations ek saath mat kholo.
:::

:::qa
Modify/delete conflict kya hota hai?
---
Ek branch ne file ko edit kiya aur doosri ne usi path ko delete kar diya. Git yeh decide nahi karta ki kaam zinda rahe ya file hate. Aksar line markers nahi dikhte. Status deleted by us ya deleted by them kehta hai. Kaam rakhna ho to file wapas lakar git add karo. Hataana ho to git rm karo.

Rename/rename mein dono sides ne alag naam chun liya. Directory conflict mein ek side pe folder hai aur doosri pe usi naam ki file. In sab ka resolution index ko normal banana hai. Sirf <<<<<<< dhoondhna poori list nahi hai.
:::

:::qa
Conflicts ko kam kaise rakhen, bina golden tool ke?
---
Conflict late integration se badhta hai. Chhoti branch ko aksar main ke saath sync karo, chahe team rebase use kare ya merge. Same giant file ko do logon ke beech mat baanto agar ho sake. Alag files alag regions deti hain. Yeh design hai.

Jab conflict ho, blame ki jagah product ka sahi text likho. Message mein kyun likho. Sample rice aur dal demo hain. Company ki asli file, price, ya customer data is exercise mein nahi aati. CI mein diff --check daal sakte ho, lekin pehli pakad local hai.
:::


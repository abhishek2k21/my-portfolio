---
title: "Branching and Merging"
slug: branching-merging
section: git-devops
code: none
description: "Branch sirf pointer hai, fast-forward aur three-way merge alag kyun hain, aur merge commit ke do parents kya kehte hain."
tags: [git, branch, merge, fast-forward]
---

## Introduction

Branch banana project ki copy nahi hai. git switch -c feature/menu ek naya ref likhta hai jo abhi wali commit ko point karta hai. Files wahi rehti hain. Isliye branch sasti hai aur aap kai features ko alag labels pe rakh sakte ho. Merge ka kaam un labels ko ek history mein jodna hai. Kabhi Git sirf label aage khiska deta hai. Use fast-forward kehte hain. Kabhi dono taraf naye commits hote hain, to Git merge-base se teen-way merge karta hai aur ek nayi merge commit likh sakta hai. Is chapter mein yahi do raaste hain.

Roz ke kaam mein pehle yeh dekho ki aap kis branch pe ho. HEAD branch ka naam hona chahiye, detached hash nahi, agar aap naya kaam save kar rahe ho. Phir feature branch banao, commit karo, aur main pe wapas aakar merge karo. --no-ff ek merge commit force karta hai jab aap history mein yeh dikhana chahte ho ki feature alag line thi. --ff-only merge ko tab rok deta hai jab fast-forward possible na ho. Yeh flags team policy hain, Git ka ek hi sahi jawab nahi. Conflict agle chapter mein hai. Yahan assume karo ki same lines dono taraf nahi badli.

## 1. Branch ek pointer hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Branch ek pointer hai
subtitle: Jaise Swiggy Branch ek pointer hai dikhaye
nodes: Now | Label | Files
captions: commit | ref | same
pill: ok | focus
step: 1. Now | Naya branch abhi wali commit pe banta hai. | focus: 0
step: 2. Label | Sirf refs/heads ke andar ek id likhi jaati hai. | focus: 1
step: 3. Files | Working tree ki files copy nahi hoti. | focus: 2
:::

### 1.1 Copy nahi, label

:::steps
title: Copy nahi, label
subtitle: Jaise Swiggy aur Copy nahi, label
nodes: Now | Label | Files
captions: commit | ref | same
pill: ok | focus
step: 1. Now | Naya branch abhi wali commit pe banta hai. | focus: 0
step: 2. Label | Sirf refs/heads ke andar ek id likhi jaati hai. | focus: 1
step: 3. Files | Working tree ki files copy nahi hoti. | focus: 2
:::

git branch feature/menu bhi ref bana deta hai, lekin aapko us branch pe switch nahi karta. git switch -c dono kaam ek saath karta hai: ref likhta hai aur HEAD ko us ref pe le jaata hai. Uske baad aapki nayi commits us label ko aage badhati hain. main wahi commit pe ruk jaata hai jab tak aap wapas switch na karo. Isliye do labels ek hi commit pe khade ho sakte hain. Disk pe do alag project folders nahi bante. .git/objects wahi objects share karta hai. Yahi wajah hai ki hazaron branches ek repo mein practical hain.

Branch ka naam team ki convention hai. feature/menu, fix/empty-cart, ya release/1.2 sab valid ho sakte hain. Slash sirf naam ka hissa hai, alag folder ka magic nahi, bhale hi Git refs ko folders ki tarah store kar sake. main special object nahi hai. Purana default master tha. Jo branch protected hai, woh host ki setting hai, Git object nahi. Local machine pe aap main ko bhi move kar sakte ho. Remote protection agle pull-request chapter mein aati hai. Yahan local pointer samjho.

### 1.2 switch aur restore

:::steps
title: switch aur restore
subtitle: Jaise Swiggy aur switch aur restore
nodes: Switch | Restore | Checkout
captions: branch | file | old
pill: ok | focus
step: 1. Switch | switch HEAD ko doosri branch pe le jaata hai. | focus: 0
step: 2. Restore | restore ek file ko index ya HEAD se wapas laata hai. | focus: 1
step: 3. Checkout | Purana checkout dono kaam karta tha. | focus: 2
:::

git switch main tab kaam karta hai jab working tree saaf ho, ya jab changes us branch pe bhi apply ho sakte hon. Agar local edit conflict karegi, Git switch rok deta hai. Pehle commit karo, ya git stash se edits side mein rakho. stash ek temporary commit jaisa stack hai. Baad mein git stash pop un edits ko wapas lata hai. Stash ko backup mat samjho. Woh bhi local hai aur galat pop se conflict ho sakta hai. Interview mein switch ko branch change bolo aur restore ko file change bolo.

git checkout ab bhi chalta hai, lekin woh branch switch aur file restore dono ke liye use hota tha. Isliye log galat argument se apni file overwrite kar dete the. Naya split is galti ko kam karta hai. git restore --source=HEAD -- menu.txt file ko last commit jaisa kar deta hai. Bina --source ke restore index se file likhta hai. Yeh uncommitted edit ko hata sakta hai. Command chalate waqt path ko -- ke baad likho, taaki Git use branch naam na samjhe. Purani aadat ho to checkout seekho, lekin naye naam prefer karo.

## 2. Fast-forward

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Fast-forward
subtitle: Jaise Swiggy Fast-forward dikhaye
nodes: Ancestor | Move | History
captions: behind | pointer | line
pill: ok | focus
step: 1. Ancestor | Target commit aapki branch ki ancestor hai. | focus: 0
step: 2. Move | Git naya merge object nahi likhta. | focus: 1
step: 3. History | History ek seedhi line ban kar rehti hai. | focus: 2
:::

### 2.1 Sirf label aage badhta hai

:::steps
title: Sirf label aage badhta hai
subtitle: Jaise Swiggy aur Sirf label aage badhta hai
nodes: Ancestor | Move | History
captions: behind | pointer | line
pill: ok | focus
step: 1. Ancestor | Target commit aapki branch ki ancestor hai. | focus: 0
step: 2. Move | Git naya merge object nahi likhta. | focus: 1
step: 3. History | History ek seedhi line ban kar rehti hai. | focus: 2
:::

Fast-forward tab hota hai jab main seedha feature ki history ke peeche ho. Matlab feature ne woh commits ki hain jo main ke baad aati hain, aur main pe koi nayi commit nahi hai. Git main ke pointer ko feature ki tip pe move kar deta hai. Koi merge commit nahi banti. Objects pehle se maujood hain. Sirf ref badalta hai. Yeh tab common hai jab aapne feature banaya, kisi aur ne main ko touch nahi kiya, aur aap wapas merge karte ho. Result wahi hota hai jaise aapne seedha main pe commit kiya ho, history ke shape mein.

git merge --ff-only yahi case allow karta hai. Agar fast-forward possible na ho to command fail ho jaati hai, silent merge commit nahi banati. Yeh tab useful hai jab aap rebase workflow use karte ho aur galat merge commit nahi chahte. Default merge fast-forward kar deta hai jab woh possible ho, aur three-way merge tab karta hai jab dono taraf commits hon. Apni team ka default jaan lo. Interview mein yeh mat bolo ki har merge ek merge commit banata hai. Woh sirf tab hai jab fast-forward nahi hota, ya jab aap --no-ff dete ho.

### 2.2 Merge commit force karna

:::steps
title: Merge commit force karna
subtitle: Jaise Swiggy aur Merge commit force karna
nodes: Flag | Join | Topic
captions: force | commit | group
pill: ok | focus
step: 1. Flag | --no-ff fast-forward ko mana kar deta hai. | focus: 0
step: 2. Join | Git phir bhi ek merge commit likhta hai. | focus: 1
step: 3. Topic | Us commit se feature ki commits ek group dikhti hain. | focus: 2
:::

git merge --no-ff feature/menu hamesha ek merge commit banata hai, chahe fast-forward possible ho. Pehli parent main ki purani tip hoti hai. Doosri parent feature ki tip hoti hai. Baad mein git log --first-parent sirf main line dikhata hai, aur aap dekh sakte ho ki ek feature ek commit ki tarah land hui. Yeh tab pasand kiya jaata hai jab release notes ko feature boundaries chahiye. Extra commit history ko thodi noisy banati hai. Dono choices valid hain. Policy ek honi chahiye, taaki kabhi ff aur kabhi no-ff mix na ho.

Merge commit ka message Git khud suggest karta hai, jaise Merge branch feature/menu. Aap use edit kar sakte ho. Message se id badalti hai, isliye baad mein casually reword mat karna agar commit push ho chuki ho. Merge ke time Git ort strategy use karta hai. Yeh purani recursive strategy ki jagah ka modern default hai. Aapko strategy ka code yaad nahi karna. Itna kaafi hai ki Git dono sides ke diffs ko merge-base se combine karta hai. Agar same lines change hui hon to command ruk jaati hai. Woh agla chapter hai.

## 3. Three-way merge

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Three-way merge
subtitle: Jaise Swiggy Three-way merge dikhaye
nodes: Base | Ours | Theirs
captions: ancestor | here | in
pill: ok | focus
step: 1. Base | Base dono branches ka common ancestor hai. | focus: 0
step: 2. Ours | Ours woh branch hai jispe aap khade ho. | focus: 1
step: 3. Theirs | Theirs woh branch hai jise aap merge kar rahe ho. | focus: 2
:::

### 3.1 Merge base

:::steps
title: Merge base
subtitle: Jaise Swiggy aur Merge base
nodes: Base | Ours | Theirs
captions: ancestor | here | in
pill: ok | focus
step: 1. Base | Base dono branches ka common ancestor hai. | focus: 0
step: 2. Ours | Ours woh branch hai jispe aap khade ho. | focus: 1
step: 3. Theirs | Theirs woh branch hai jise aap merge kar rahe ho. | focus: 2
:::

Three-way merge teen trees use karta hai, do nahi. Pehli tree merge-base hai. Doosri ours hai, yaani current branch. Teesri theirs hai, yaani jo branch aap merge kar rahe ho. Git base se ours tak ka diff nikalta hai aur base se theirs tak ka diff. Phir dono diffs ko combine karta hai. Agar alag jagah badli hain, dono changes lag jaate hain. Agar same lines badli hain, conflict hota hai. Sirf do latest files compare karna galat hota, kyunki phir yeh pata nahi chalta ki line kisne add ki aur kisne hatayi. Base woh missing information hai.

Merge-base usually woh commit hai jahan se feature alag hui thi. Agar beech mein aur merges hue hon, to base itni simple nahi rehti. git merge-base main feature/menu id print kar deta hai. Use tab dekho jab merge ajeeb lage. Recursive history mein kabhi ek se zyada base candidates hote hain. Git unhe handle karta hai. Aapko algorithm ka proof nahi dena. Aapko yeh batana hai ki base ke bina Git safely combine nahi kar sakta. Aur yeh batana hai ki conflict ka matlab Git toota nahi. Matlab dono insaanon ne same region chhua.

### 3.2 Dono taraf ka kaam

:::steps
title: Dono taraf ka kaam
subtitle: Jaise Swiggy aur Dono taraf ka kaam
nodes: Main | Feature | Result
captions: moved | moved | join
pill: ok | focus
step: 1. Main | Main pe bhi nayi commit aa chuki hai. | focus: 0
step: 2. Feature | Feature pe alag commits hain. | focus: 1
step: 3. Result | Result ek nayi commit hai jiske do parents hain. | focus: 2
:::

Jab fast-forward possible nahi hota, merge ek nayi commit banata hai. Uski tree combined result hai. Uski pehli parent current branch hai aur doosri parent incoming branch. Working tree us combined tree jaisa ho jaata hai agar conflict na ho. Index bhi update ho jaata hai. Aapko alag se commit command nahi deni padti, kyunki merge khud commit karta hai jab sab clean ho. Agar aap --no-commit doge to Git files jod dega aur commit aapke hawale chhod dega. Yeh tab useful hai jab aap result ko ek baar test karna chahte ho.

Merge ke baad feature branch delete karna safe hai agar uski commits merge se reachable hon. git branch -d feature/menu tabhi delete karta hai jab Git ko lage ki branch merge ho chuki hai. -D bina us check ke delete karta hai. Remote branch alag hai. git push origin --delete feature/menu remote label hatata hai. Objects tab tak rehte hain jab tak koi ref unhe pakde. Merge commit unhe pakad ke rakhti hai. Isliye branch delete karne se feature ka code gayab nahi hota, jab merge commit main pe maujood ho.

## 4. Merge ke baad

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Merge ke baad
subtitle: Jaise Swiggy Merge ke baad dikhaye
nodes: First | Second | Log
captions: ours | theirs | first-parent
pill: ok | focus
step: 1. First | Pehli parent woh line hai jispe aap the. | focus: 0
step: 2. Second | Doosri parent woh line hai jo aayi. | focus: 1
step: 3. Log | --first-parent side detail chhupa deta hai. | focus: 2
:::

### 4.1 Do parents ka matlab

:::steps
title: Do parents ka matlab
subtitle: Jaise Swiggy aur Do parents ka matlab
nodes: First | Second | Log
captions: ours | theirs | first-parent
pill: ok | focus
step: 1. First | Pehli parent woh line hai jispe aap the. | focus: 0
step: 2. Second | Doosri parent woh line hai jo aayi. | focus: 1
step: 3. Log | --first-parent side detail chhupa deta hai. | focus: 2
:::

Do parents isliye matter karte hain kyunki baad ka revert aur bisect unpe depend karta hai. git revert ek merge commit pe -m 1 maangta hai, yaani pehli parent ko mainline maan kar undo karo. Galat -m history ko ulta kar sakta hai. Bisect bhi parents ko follow karta hai jab woh bug dhundhta hai. Agar aap merge ki direction ulti rakhte ho, first parent woh nahi rehti jo release line hai. Isliye feature ko main mein merge karo, aur main ko feature mein baar baar merge karke phir fast-forward karne se bachna seekho. Team rule simple rakho.

git log --oneline --graph merge ke baad do lines ko ek node pe milta dikhata hai. Woh node merge commit hai. Uski tree already combined hai, isliye us node pe files ka ek hi version hai. Parents batate hain ki woh version kin do histories se aaya. Graph ko padhte waqt star ya line ko commit samjho aur label ko ref samjho. Demo output mein strategy ka naam ort aa sakta hai. Use yaad rakhna optional hai. Zaroori yeh hai ki merge ne naya commit object banaya ya sirf pointer move kiya.

### 4.2 Branch delete karna

:::steps
title: Branch delete karna
subtitle: Jaise Swiggy aur Branch delete karna
nodes: Merged | Force | Remote
captions: -d | -D | push
pill: ok | focus
step: 1. Merged | -d tab delete karta hai jab branch merge ho chuki ho. | focus: 0
step: 2. Force | -D woh check chhod deta hai. | focus: 1
step: 3. Remote | Remote label alag command se hat-ti hai. | focus: 2
:::

Local branch delete karne se commits tab tak nahi mit-ti jab tak woh kisi aur ref se reachable hon. Agar aapne merge nahi kiya aur -D use kiya, to commits reflog mein kuch time reh sakti hain aur phir unreachable ho sakti hain. Isliye -D se pehle git log us branch ka dekh lo. -d safer default hai. Git khud kehta hai ki branch fully merged nahi hai. Us warning ko ignore mat karo jab tak aap jaan boojh kar kaam na phenk rahe ho. Shared remote branch delete karna team ko affect karta hai. Pehle poochho.

git status aur git branch aapko yeh batate hain ki aap kahan ho. git branch -vv upstream tracking bhi dikhata hai, jaise origin/feature/menu. Tracking ka matlab hai pull aur push ka default remote branch. Tracking ref khud remote-tracking ref hai, jo fetch update karta hai. Use apni local branch se mat uljhao. Local feature/menu tab tak nahi hilti jab tak aap merge, rebase, ya pull na karo. Yeh chapter local merge pe rukta hai. Remote review pull request chapter mein hai. Conflict markers bhi agle chapter mein khulenge.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy alag feature ke liye alag branch rakh sakti hai. Yeh Swiggy ka andar ka workflow nahi hai, sirf branch aur merge ka idea hai.
en: A team like Swiggy can keep a separate branch for a separate feature. This is not an internal workflow from Swiggy. It is the ordinary branch and merge idea.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Pehle feature/menu pe commit hona chahiye aur working tree saaf honi chahiye. Output tab aata hai jab merge commit banti hai. Fast-forward pe ort wali line nahi aati.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

Example output, CI mein nahi chalta:

```output
Switched to branch 'main'
Merge made by the 'ort' strategy.
 menu.txt | 1 +
 1 file changed, 1 insertion(+)
*   e1f2a3b (HEAD -> main) Merge branch 'feature/menu'
|\
| * a1b2c3d (feature/menu) Add dal
|/ 
* c7d8e9f Start order service
```

--ff-only tab fail hota hai jab dono branches alag commits rakhte hon. Yahi safety hai agar aap merge commit nahi chahte.

```bash ff-only.sh
git merge --ff-only feature/menu
```

Example output, CI mein nahi chalta:

```output
fatal: Not possible to fast-forward, aborting.
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: A branch is a label on a commit, not a copy of the folder. | Branch commit pe label hai, folder ki copy nahi.
line: A fast-forward only moves the branch pointer. | Fast-forward sirf branch pointer ko move karta hai.
line: A three-way merge needs the base, ours, and theirs. | Three-way merge ko base, ours, aur theirs chahiye.
line: The first parent is the branch you were on. | Pehli parent woh branch hai jispe aap the.
line: --no-ff records a merge even when a fast-forward is possible. | --no-ff merge record karta hai jab fast-forward possible ho.
line: Deleting a merged branch removes the label, not the commits. | Merged branch delete karna label hatata hai, commits nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Branch ek pointer hai.** git branch feature/menu bhi ref bana deta hai, lekin aapko us branch pe switch nahi karta. git switch -c dono kaam ek saath karta hai: ref likhta hai aur HEAD ko us ref pe le jaata hai. Uske baad aapki nayi commits us label ko aage badhati hain. main wahi commit pe ruk jaata hai jab tak aap wapas switch na karo. Isliye do labels ek hi commit pe khade ho sakte hain. Disk pe do alag project folders nahi bante. .git/objects wahi objects share karta hai. Yahi wajah hai ki hazaron branches ek repo mein practical hain.
- **2. Fast-forward.** Fast-forward tab hota hai jab main seedha feature ki history ke peeche ho. Matlab feature ne woh commits ki hain jo main ke baad aati hain, aur main pe koi nayi commit nahi hai. Git main ke pointer ko feature ki tip pe move kar deta hai. Koi merge commit nahi banti. Objects pehle se maujood hain. Sirf ref badalta hai. Yeh tab common hai jab aapne feature banaya, kisi aur ne main ko touch nahi kiya, aur aap wapas merge karte ho. Result wahi hota hai jaise aapne seedha main pe commit kiya ho, history ke shape mein.
- **3. Three-way merge.** Three-way merge teen trees use karta hai, do nahi. Pehli tree merge-base hai. Doosri ours hai, yaani current branch. Teesri theirs hai, yaani jo branch aap merge kar rahe ho. Git base se ours tak ka diff nikalta hai aur base se theirs tak ka diff. Phir dono diffs ko combine karta hai. Agar alag jagah badli hain, dono changes lag jaate hain. Agar same lines badli hain, conflict hota hai. Sirf do latest files compare karna galat hota, kyunki phir yeh pata nahi chalta ki line kisne add ki aur kisne hatayi. Base woh missing information hai.
- **4. Merge ke baad.** Do parents isliye matter karte hain kyunki baad ka revert aur bisect unpe depend karta hai. git revert ek merge commit pe -m 1 maangta hai, yaani pehli parent ko mainline maan kar undo karo. Galat -m history ko ulta kar sakta hai. Bisect bhi parents ko follow karta hai jab woh bug dhundhta hai. Agar aap merge ki direction ulti rakhte ho, first parent woh nahi rehti jo release line hai. Isliye feature ko main mein merge karo, aur main ko feature mein baar baar merge karke phir fast-forward karne se bachna seekho. Team rule simple rakho.

## Practice Questions

1. Naya branch files kyun copy nahi karta?

:::answer
**Jawab:** Branch ek ref hai jo existing commit id store karta hai. Objects pehle se database mein hain.

1. git switch -c ref likhta hai aur HEAD ko uspe le jaata hai.
2. Working tree tab tak same rehti hai jab tak commits na hon.
3. Do branches ek hi commit pe khadi ho sakti hain.
4. Nayi commit sirf us branch ko move karti hai jo current hai.

**Edges:** git branch naam bana deta hai lekin switch nahi karta. -c dono karta hai.
:::

2. Fast-forward kab hota hai?

:::answer
**Jawab:** Jab current branch seedha target ki ancestor ho, Git sirf pointer move karta hai.

1. Koi naya merge object nahi banta.
2. History ek seedhi line rehti hai.
3. --ff-only isi case ko allow karta hai.
4. Agar dono taraf commits hon to fast-forward fail hota hai.

**Edges:** --no-ff fast-forward possible hone pe bhi merge commit banata hai.
:::

3. Three-way merge teen trees kaun si hain?

:::answer
**Jawab:** Merge-base, current branch, aur incoming branch.

1. Base woh common ancestor hai jahan histories mili thin.
2. Git base se ours aur base se theirs ke diffs nikalta hai.
3. Alag regions dono lag jaate hain.
4. Same lines pe conflict hota hai.

**Edges:** Sirf do latest files compare karna yeh nahi batata ki line add hui ya delete hui.
:::

4. Merge commit ki pehli parent kaun hoti hai?

:::answer
**Jawab:** Woh branch jispe aap khade the jab merge hua, aksar main.

1. Doosri parent incoming feature hoti hai.
2. git log --first-parent pehli line dikhata hai.
3. git revert -m 1 pehli parent ko mainline maanta hai.
4. Ulti direction first parent ka matlab badal deti hai.

**Edges:** Feature ke andar main ko merge karke phir fast-forward karna first-parent story ko ulta kar sakta hai.
:::

5. git branch -d aur -D mein kya farq hai?

:::answer
**Jawab:** -d tab delete karta hai jab branch merged ho. -D bina us check ke delete karta hai.

1. Merged commits merge commit se reachable rehti hain.
2. -D uncommitted-to-a-branch kaam ko reflog pe chhod sakta hai.
3. Remote branch local -d se nahi hatt-ti.
4. git push origin --delete remote label hatata hai.

**Edges:** Shared remote branch delete karne se pehle team se confirm karo. Local demo branch pe practice karo.
:::

6. switch aur restore ko alag kyun rakha gaya?

:::answer
**Jawab:** Purana checkout branch bhi badalta tha aur file bhi. Galat argument se file overwrite ho jaati thi.

1. switch sirf HEAD aur branch ke liye hai.
2. restore file ko HEAD ya index se likhta hai.
3. Path ko -- ke baad likho.
4. checkout ab bhi chalta hai, lekin mix hai.

**Edges:** Dirty working tree pe switch ruk sakta hai. Pehle commit ya stash karo.
:::

## Assignment

Demo repo mein main pe ek commit rakho. feature/menu banao, ek line add karke commit karo, phir main pe switch karke git merge feature/menu chalao. Dekho ki fast-forward hua ya nahi. Phir naya demo banao jisme main aur feature dono pe alag commits hon, aur merge ko dobara chalao. git log --oneline --graph --decorate se parents likho. --no-ff ek baar try karo. Branch ko -d se delete karo aur confirm karo ki merge commit se file ab bhi dikhti hai. Kisi shared remote pe yeh mat karna.

## Q&A

:::qa
Branch ko pointer kyun kehte hain?
---
Branch ek file ya packed-refs ki line hai jisme commit id hoti hai. Naya branch us id ko doosri jagah likh deta hai. Files aur blobs copy nahi hote. Jab aap commit karte ho, Git naya commit object banata hai aur current branch ki id update kar deta hai. Doosri branches wahi purani id pe reh jaati hain.

Isliye branch sasta hai. Hazaron labels ek object database share kar sakte hain. main koi alag type nahi hai. Protected branch host ki rule hai. Local Git ko pata hi nahi ki remote ne push rok rakha hai, jab tak push reject na ho.
:::

:::qa
Fast-forward aur real merge mein kya farq hai?
---
Fast-forward mein current branch target ki ancestor hoti hai. Git sirf pointer aage karta hai. Naya commit object nahi banta. History seedhi rehti hai. Real merge tab hota hai jab dono branches ne alag commits ki hon. Git teen trees ko combine karta hai aur ek merge commit likhta hai jiske do parents hote hain.

--ff-only fast-forward ke alawa kuch allow nahi karta. --no-ff fast-forward possible hone pe bhi merge commit banata hai. Default beech ka hai: ho sake to pointer move karo, warna merge commit banao. Team ko ek policy chahiye.
:::

:::qa
Merge-base kyun zaroori hai?
---
Agar Git sirf do latest files dekhe, to yeh nahi pata ki ek line base mein thi aur kisne hatayi, ya base mein nahi thi aur kisne add ki. Merge-base teesri tree hai. Git base se ours aur base se theirs ke diffs banata hai. Alag regions safely combine ho jaate hain. Same region pe conflict padta hai.

git merge-base main feature id print karta hai. Usually woh woh commit hai jahan feature bani thi. Beech ke merges se base mushkil ho sakti hai, lekin idea same rehta hai. Conflict ka matlab tool fail nahi hua. Matlab dono ne same hisse ko chhua.
:::

:::qa
Merge ke baad feature branch delete karna safe kab hai?
---
Jab feature ki commits merge commit se reachable hon, tab label hatane se code nahi mit-ta. git branch -d yahi check karta hai. git push origin --delete remote label hatata hai, local objects ko nahi, jab tak remote history unhe pakde. -D check chhod deta hai. Bina merge ke -D kaam ko sirf reflog mein chhod sakta hai.

Shared branch delete karne se pehle team se baat karo. Local demo pe -d practice karo. Delete ke baad git log main se file dekho. Woh merge ki tree mein honi chahiye.
:::

:::qa
ort strategy kya hai, kitna jaanna hai?
---
ort Git ka modern default merge strategy hai. Purana default recursive tha. Dono ka kaam three-way merge hai: base, ours, aur theirs ko combine karna. Aapko source code yaad nahi karna. Interview mein naam optional hai. Zaroori yeh hai ki Git line-level diffs ko base se jodta hai aur same region pe ruk jaata hai.

Strategy tab badalti hai jab aap -s do. Roz ke merge mein default chhod do. Agar output mein Merge made by the ort strategy dikhe, to samjho merge commit ban gayi aur fast-forward nahi hua.
:::

:::qa
Dirty tree pe switch kyun rukta hai?
---
Switch branch badalta hai aur working tree ko us branch ki files jaisa karta hai. Agar aapki unsaved ya uncommitted edits us change se takraati hain, Git unhe overwrite nahi karta. Woh ruk jaata hai. Aap commit kar sakte ho, ya git stash se edits side mein rakh sakte ho, phir switch kar sakte ho.

Stash temporary local stack hai, backup nahi. Pop conflict bhi kar sakta hai. Jo edits conflict nahi kartin, kabhi switch unhe saath le jaata hai. Phir bhi status dekho. Aur restore ko switch se alag rakho. restore file likhta hai, branch nahi badalta.
:::


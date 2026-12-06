---
title: Rebase
slug: rebase
section: git-devops
code: none
description: "Rebase commits ko naye base pe replay karta hai, hashes kyun badalta hai, aur shared branch pe force push kyun khatarnak hai."
tags: [git, rebase, history, force-with-lease]
---

## Introduction

Rebase ka matlab hai apni commits ko utha kar naye base pe dobara lagana. Agar aapki feature branch main ki purani tip se nikli thi, aur main aage badh gaya, to git rebase origin/main aapki unique commits ko origin/main ki nayi tip pe replay karta hai. Har replay nayi commit id banati hai, kyunki parent badal gaya aur commit object ka content badal gaya. Files ka end result aksar merge jaisa hota hai, lekin history ka shape seedha ho jaata hai. Merge commit nahi banti. Purani commits tab tak database mein rehti hain jab tak koi ref unhe pakde.

Rebase tab sahi hai jab commits sirf aapki local branch pe hon aur kisi ne unhe pull na kiya ho. Jis commit ko doosre log already use kar rahe hon, use rebase mat karo. Unki history aapki nayi ids se alag ho jaayegi. Push ke liye phir force chahiye. --force-with-lease --force se behtar hai, kyunki woh tab fail hota hai jab remote aapke last fetch ke baad aage badh gaya ho. Phir bhi yeh rewrite hai. main ya master pe force push mat karo. Conflict aaye to rebase rukta hai. Fix karke --continue karo, ya --abort se shuru ke state pe laut jao.

## 1. Replay kya karta hai

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Replay kya karta hai
subtitle: Jaise Flipkart Replay kya karta hai dikhaye
nodes: Base | Range | New
captions: onto | only | id
pill: ok | focus
step: 1. Base | Naya base woh tip hai jiske upar aap rehna chahte ho. | focus: 0
step: 2. Range | Sirf woh commits replay hoti hain jo base pe nahi hain. | focus: 1
step: 3. New | Har replay ki id nayi hoti hai. | focus: 2
:::

### 1.1 Unique commits

:::steps
title: Unique commits
subtitle: Jaise Flipkart aur Unique commits
nodes: Base | Range | New
captions: onto | only | id
pill: ok | focus
step: 1. Base | Naya base woh tip hai jiske upar aap rehna chahte ho. | focus: 0
step: 2. Range | Sirf woh commits replay hoti hain jo base pe nahi hain. | focus: 1
step: 3. New | Har replay ki id nayi hoti hai. | focus: 2
:::

git rebase origin/main yeh dhundhta hai ki aapki current branch pe kaun si commits origin/main se reachable nahi hain. Unhi ka patch woh naye base pe lagata hai, ek ek karke, purane order mein. Agar patch saaf lag jaaye to nayi commit ban jaati hai. Author name aksar purana rehta hai. Committer aap ban jaate ho, aur committer date ab ki ho sakti hai. Isliye log ka time order kabhi ajeeb lagta hai. Parent pointer ab origin/main ki tip hai, pehli nayi commit ke liye, phir aapas mein chain. Purani ids HEAD se nahi dikhti, lekin reflog unhe jaanta hai.

Rebase se pehle git fetch origin karo. Bina fetch ke origin/main aapki purani copy hai, aur aap purane base pe hi replay kar doge. fetch remote-tracking ref update karta hai. Woh aapki local main ko tab tak nahi hilata jab tak aap merge ya rebase na karo. Kai log feature branch pe rehte hue git rebase origin/main chalate hain, phir baad mein main ko fast-forward karte hain. Pull ka --rebase flag bhi yahi idea hai: pehle fetch, phir rebase. git pull --rebase origin main tab use karo jab aap current branch ko remote main ke upar seedha rakhna chahte ho.

### 1.2 Id kyun badalti hai

:::steps
title: Id kyun badalti hai
subtitle: Jaise Flipkart aur Id kyun badalti hai
nodes: Parent | Hash | Old
captions: field | content | reflog
pill: ok | focus
step: 1. Parent | Parent commit object ka field hai. | focus: 0
step: 2. Hash | Field badli to hash badla. | focus: 1
step: 3. Old | Purani id reflog mein reh sakti hai. | focus: 2
:::

Commit id tree, parents, author, committer, aur message se banti hai. Rebase parent badalta hai, isliye id badalni hi hai, chahe diff same dikhe. Tree bhi badal sakti hai agar base pe nayi lines hon aur patch unke saath combine ho. Isliye yeh mat kaho ki rebase sirf label ko slide karta hai. Fast-forward label slide karta hai. Rebase naye objects likhta hai. git range-diff purani aur nayi commits ko compare karne ka tool hai, lekin interview ke liye itna kaafi hai ki ids nayi hain aur purani objects tab tak hain jab tak unreachable na ho jaayen.

Agar aap rebase ke beech --abort karte ho, Git branch ko rebase se pehle wali tip pe wapas le jaata hai. Yeh tabhi reliable hai jab aapne rebase shuru karne se pehle working tree saaf chhodi ho. Beech mein manual commits mat ghusa dena. --continue tab chalta hai jab conflicts resolve ho kar index mein add ho chuke hon. --skip current commit ko chhod deta hai. Skip tab khatarnak hai jab aap socho ki patch useless hai, lekin asal mein usme zaroori line ho. Skip se pehle patch padho.

## 2. Rebase aur merge

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Rebase aur merge
subtitle: Jaise Flipkart Rebase aur merge dikhaye
nodes: Merge | Rebase | Truth
captions: join | line | both
pill: ok | focus
step: 1. Merge | Merge ek join commit rakhta hai. | focus: 0
step: 2. Rebase | Rebase seedhi line banata hai. | focus: 1
step: 3. Truth | Dono valid hain. Team ek choose karti hai. | focus: 2
:::

### 2.1 Shape alag, result aksar same

:::steps
title: Shape alag, result aksar same
subtitle: Jaise Flipkart aur Shape alag, result aksar same
nodes: Merge | Rebase | Truth
captions: join | line | both
pill: ok | focus
step: 1. Merge | Merge ek join commit rakhta hai. | focus: 0
step: 2. Rebase | Rebase seedhi line banata hai. | focus: 1
step: 3. Truth | Dono valid hain. Team ek choose karti hai. | focus: 2
:::

Merge published history ko rewrite nahi karta. Woh nayi commit add karta hai jiske do parents hote hain. Aap dekh sakte ho ki feature kab alag thi aur kab judi. Rebase us kahani ko seedha kar deta hai, jaise feature hamesha latest main se nikli ho. Review mein seedhi line padhna aasan hota hai. Baad mein yeh dekhna mushkil hota hai ki kaun si commits ek saath review hui thin, jab tak aapne merge commit ya pull request record na rakha ho. Host pull request ko alag store karta hai. Git khud PR object nahi hai.

Local commits ko push se pehle rebase karna common hai. Isse aap main ke latest changes ke upar apna kaam test kar lete ho. Shared branch jisme do log commit kar rahe hon, use rebase karke force push karna unke commits ko overwrite kar sakta hai. Golden rule yahi hai: sirf woh history rewrite karo jo sirf aapke paas hai. Agar branch sirf aapki hai aur aapne use backup ke taur pe push kiya hai, to lease ke saath update karna acceptable ho sakta hai. Agar doosra developer us branch se nikla hai, to merge use karo ya pehle unse baat karo.

### 2.2 Interactive rebase

:::steps
title: Interactive rebase
subtitle: Jaise Flipkart aur Interactive rebase
nodes: Squash | Reword | Drop
captions: one | message | remove
pill: ok | focus
step: 1. Squash | Squash kai commits ko ek commit mein jodta hai. | focus: 0
step: 2. Reword | Reword sirf message badalta hai, phir bhi id badalti hai. | focus: 1
step: 3. Drop | Drop ek commit ko nayi history se hata deta hai. | focus: 2
:::

git rebase -i origin/main editor mein todo list kholta hai. pick commit ko rakhta hai. reword message badalta hai. squash ya fixup pichhli commit mein jodte hain. fixup message ko phenk deta hai. drop commit ko hata deta hai. edit beech mein rokta hai taaki aap content badal sako. Har choice nayi ids banati hai. Yeh tab karo jab commits abhi review ke liye final na hon. Public branch pe interactive rebase wahi golden rule todta hai. Chhote local commits ko ek saaf commit mein squash karna review ko help karta hai, kyunki reviewer ko typo-fix commits nahi padhni padti.

Autosquash fixup! commits ko rebase -i --autosquash mein khud jod sakta hai. Yeh advanced habit hai. Pehle normal squash samajh lo. Rebase ke dauran agar aap git commit chala doge bina --continue ke, to aap extra commit bana sakte ho jo todo list ka hissa nahi thi. Status mein rebase in progress dikhta hai. Us message ko padho. .git/rebase-merge ya milti-julti directory batati hai ki operation adhoora hai. Use haath se delete mat karna. --abort use karo. Haath se directory hatane se repo beech mein atak sakta hai.

## 3. Shared commits

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Shared commits
subtitle: Jaise Flipkart Shared commits dikhaye
nodes: Force | Lease | Main
captions: overwrite | check | never
pill: ok | focus
step: 1. Force | --force remote ref ko aapki id pe likh deta hai. | focus: 0
step: 2. Lease | --force-with-lease pehle remote ki expected id check karta hai. | focus: 1
step: 3. Main | main pe yeh command mat chalao. | focus: 2
:::

### 3.1 Force aur lease

:::steps
title: Force aur lease
subtitle: Jaise Flipkart aur Force aur lease
nodes: Force | Lease | Main
captions: overwrite | check | never
pill: ok | focus
step: 1. Force | --force remote ref ko aapki id pe likh deta hai. | focus: 0
step: 2. Lease | --force-with-lease pehle remote ki expected id check karta hai. | focus: 1
step: 3. Main | main pe yeh command mat chalao. | focus: 2
:::

Normal git push tab reject hota hai jab remote pe aisi commits hon jo aapke pass nahi hain. Yahi fast-forward rule remote refs pe hai. Rebase ke baad aapki branch remote ki purani tip ki descendant nahi rehti, isliye normal push fail hota hai. --force us check ko hata deta hai aur remote label ko aapki nayi tip pe likh deta hai. Jo commits sirf remote pe thin, woh us branch se gayab ho jaati hain. --force-with-lease tab hi push karta hai jab remote abhi bhi us id pe ho jo aapne last fetch mein dekhi thi. Agar kisi aur ne push kar diya, command ruk jaati hai. Phir fetch karke dekho unka kaam kya tha.

Lease bhi magic safety nahi hai. Agar aapne fetch kar liya aur phir bina unki commits ko dekhe force-with-lease kiya, to aap unka kaam phir bhi overwrite kar sakte ho, kyunki expected id update ho chuki hai. Lease ka matlab hai expected value. Aap expected value ko consciously set karte ho jab aap fetch ke baad soch samajh kar push karte ho. Blind habit mat banao. Aur main, master, ya release branch pe force mat karo. Wahan protection honi chahiye jo force ko reject kare. Protection host pe hoti hai. Local Git use guarantee nahi karta.

### 3.2 Kab rebase na karo

:::steps
title: Kab rebase na karo
subtitle: Jaise Flipkart aur Kab rebase na karo
nodes: Pulled | Release | Talk
captions: shared | tag | team
pill: ok | focus
step: 1. Pulled | Jis commit ko doosron ne pull kar liya, use mat rewrite karo. | focus: 0
step: 2. Release | Tag lagi hui release ko rebase mat karo. | focus: 1
step: 3. Talk | Agar branch shared hai to pehle team se baat karo. | focus: 2
:::

Tag ek commit pe tikta hai. Agar aap us commit ko rebase kar do, tag purani id pe reh jaata hai jab tak aap tag ko bhi move na karo. Release tag ko move karna consumers ko tod sakta hai, kyunki woh us id ko download kar chuke hote hain. Isliye release ke baad fix nayi commit hai, purani commit ka rewrite nahi. Signed commits bhi rebase pe toot jaate hain, kyunki signature purani bytes ka hai. Nayi commit ko dubara sign karna padta hai. Yeh tab matter karta hai jab team signatures check karti hai.

Agar aapne galti se shared branch rebase kar di, to turant force mat karo. Apni team ko batao. Reflog se purani tip mil sakti hai. Remote abhi purani ho to normal push mat socho ki sab theek hai. Jo log purani ids pe hain, unhe nayi history ke saath dubara sync karna padega, aksar apni local commits ko bhi rebase karke. Yeh mehnga coordination hai. Isliye rule pehle se clear rakho: feature branch personal hai ya shared. Personal pe rebase theek hai. Shared pe merge theek hai.

## 4. Rukna ya aage badhna

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Rukna ya aage badhna
subtitle: Jaise Flipkart Rukna ya aage badhna dikhaye
nodes: Stop | Add | Continue
captions: patch | index | next
pill: ok | focus
step: 1. Stop | Rebase us patch pe rukta hai jo saaf nahi laga. | focus: 0
step: 2. Add | git add resolved file ko index mein rakhta hai. | focus: 1
step: 3. Continue | --continue agla patch lagata hai. | focus: 2
:::

### 4.1 Conflict ke baad continue

:::steps
title: Conflict ke baad continue
subtitle: Jaise Flipkart aur Conflict ke baad continue
nodes: Stop | Add | Continue
captions: patch | index | next
pill: ok | focus
step: 1. Stop | Rebase us patch pe rukta hai jo saaf nahi laga. | focus: 0
step: 2. Add | git add resolved file ko index mein rakhta hai. | focus: 1
step: 3. Continue | --continue agla patch lagata hai. | focus: 2
:::

Rebase ke conflict mein markers wahi hote hain jo merge mein hote hain. Farq yeh hai ki ours aur theirs ke naam intuition se ulte lagte hain. Rebase ke dauran Git pehle onto branch ko checkout karta hai aur aapki commit ko cherry-pick karta hai. Isliye --ours us branch ko kehta hai jiske upar aap rebase kar rahe ho, aur --theirs us commit ko kehta hai jo replay ho rahi hai. Apni feature ki line ko theirs sochna ajeeb hai, lekin command yahi karti hai. File padho. Blind --theirs mat chalao. Markers hatao, test karo, git add karo, phir git rebase --continue.

git status rebase in progress likhta hai aur unmerged paths dikhata hai. Jab tak koi unmerged path bache, --continue fail hoga. Khali resolve, jisme aap file ko bilkul hata dena chahte ho, git rm se mark hoti hai. --continue ke baad Git agla patch try karta hai. Kai conflicts ek rebase mein ho sakte hain, kyunki har commit alag patch hai. Merge mein aap ek baar combine karte ho. Rebase mein aap har commit pe combine karte ho. Lambi branch ko roz rebase karna isliye thakane wala ho sakta hai. Chhoti branch rakho.

### 4.2 Abort wapas le jaata hai

:::steps
title: Abort wapas le jaata hai
subtitle: Jaise Flipkart aur Abort wapas le jaata hai
nodes: Abort | Clean | Dir
captions: back | start | hands
pill: ok | focus
step: 1. Abort | --abort branch ko purani tip pe le jaata hai. | focus: 0
step: 2. Clean | Shuru karte waqt working tree saaf honi chahiye. | focus: 1
step: 3. Dir | Rebase directory ko haath se mat mitana. | focus: 2
:::

Agar conflict samajh na aaye, --abort sahi choice hai. Aap rebase se pehle wali branch tip pe laut aate ho. Phir aap merge choose kar sakte ho, ya base ko samajh kar rebase dubara shuru kar sakte ho. Abort un edits ko nahi bachata jo aapne conflict file mein likhe aur add nahi kiye, isliye pehle soch lo. Kisi shared machine pe doosre insaan ka rebase --abort mat karna. Status pehle padho. Agar message kisi aur operation ka hai, jaise merge ya cherry-pick, to usi operation ka abort use karo. git merge --abort rebase ko nahi roke ga.

Cherry-pick ek commit ko current branch pe copy karta hai. Rebase kai cherry-picks ki series hai. git cherry-pick ka conflict bhi --continue aur --abort se nikalta hai. Revert ek commit ka ulta patch lagata hai. Revert bhi conflict kar sakta hai agar baad ki commits ne wahi lines chhui hon. In teeno mein ids aur parents ka dhyaan rakho. Cherry-pick nayi id banata hai. Revert nayi id banata hai. Rebase kai nayi ids banata hai. Koi bhi purani object ko in-place edit nahi karta. Git hamesha naya object likhta hai.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart apni local commits ko rebase se seedhi kar sakti hai. Yeh Flipkart ka private rule nahi hai, sirf rebase ka idea hai.
en: A team like Flipkart can straighten local commits with rebase. This is not a private rule from Flipkart. It is the ordinary rebase idea.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Pehle git fetch karo taaki origin/main latest ho. Yeh output tab hai jab patches saaf lag jaayen. Conflict pe command yahin nahi rukegi, status alag hoga.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

Example output, CI mein nahi chalta:

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

Yeh sirf personal feature branch ke liye hai. main pe mat chalao. Lease tab fail hota hai jab remote aapki last fetch ke baad badal chuka ho.

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

Example output, CI mein nahi chalta:

```output
To origin
 + a1b2c3d...b2c3d4e feature/menu -> feature/menu (forced update)
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: Rebase replays my commits onto a new base and writes new ids. | Rebase meri commits ko naye base pe replay karke nayi ids likhta hai.
line: A fast-forward moves a label. A rebase writes new commits. | Fast-forward label hilata hai. Rebase nayi commits likhta hai.
line: I only rebase commits that nobody else has pulled. | Main sirf un commits ko rebase karta hoon jo kisi aur ne pull nahi ki.
line: Force-with-lease checks the remote id I last fetched. | Force-with-lease us remote id ko check karta hai jo maine last fetch mein dekhi.
line: During a rebase, ours is the branch I am rebasing onto. | Rebase ke dauran ours woh branch hai jiske upar main rebase kar raha hoon.
line: If the conflict is unclear, I abort and return to the old tip. | Agar conflict clear na ho, main abort karke purani tip pe laut jaata hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Replay kya karta hai.** git rebase origin/main yeh dhundhta hai ki aapki current branch pe kaun si commits origin/main se reachable nahi hain. Unhi ka patch woh naye base pe lagata hai, ek ek karke, purane order mein. Agar patch saaf lag jaaye to nayi commit ban jaati hai. Author name aksar purana rehta hai. Committer aap ban jaate ho, aur committer date ab ki ho sakti hai. Isliye log ka time order kabhi ajeeb lagta hai. Parent pointer ab origin/main ki tip hai, pehli nayi commit ke liye, phir aapas mein chain. Purani ids HEAD se nahi dikhti, lekin reflog unhe jaanta hai.
- **2. Rebase aur merge.** Merge published history ko rewrite nahi karta. Woh nayi commit add karta hai jiske do parents hote hain. Aap dekh sakte ho ki feature kab alag thi aur kab judi. Rebase us kahani ko seedha kar deta hai, jaise feature hamesha latest main se nikli ho. Review mein seedhi line padhna aasan hota hai. Baad mein yeh dekhna mushkil hota hai ki kaun si commits ek saath review hui thin, jab tak aapne merge commit ya pull request record na rakha ho. Host pull request ko alag store karta hai. Git khud PR object nahi hai.
- **3. Shared commits.** Normal git push tab reject hota hai jab remote pe aisi commits hon jo aapke pass nahi hain. Yahi fast-forward rule remote refs pe hai. Rebase ke baad aapki branch remote ki purani tip ki descendant nahi rehti, isliye normal push fail hota hai. --force us check ko hata deta hai aur remote label ko aapki nayi tip pe likh deta hai. Jo commits sirf remote pe thin, woh us branch se gayab ho jaati hain. --force-with-lease tab hi push karta hai jab remote abhi bhi us id pe ho jo aapne last fetch mein dekhi thi. Agar kisi aur ne push kar diya, command ruk jaati hai. Phir fetch karke dekho unka kaam kya tha.
- **4. Rukna ya aage badhna.** Rebase ke conflict mein markers wahi hote hain jo merge mein hote hain. Farq yeh hai ki ours aur theirs ke naam intuition se ulte lagte hain. Rebase ke dauran Git pehle onto branch ko checkout karta hai aur aapki commit ko cherry-pick karta hai. Isliye --ours us branch ko kehta hai jiske upar aap rebase kar rahe ho, aur --theirs us commit ko kehta hai jo replay ho rahi hai. Apni feature ki line ko theirs sochna ajeeb hai, lekin command yahi karti hai. File padho. Blind --theirs mat chalao. Markers hatao, test karo, git add karo, phir git rebase --continue.

## Practice Questions

1. Rebase commit id kyun badalta hai?

:::answer
**Jawab:** Parent commit object ka hissa hai. Naya parent naya hash banata hai.

1. Rebase unique commits ke patches naye base pe lagata hai.
2. Naya object likhta hai, purane ko edit nahi karta.
3. Author reh sakta hai aur committer badal sakta hai.
4. Purani id reflog mein mil sakti hai.

**Edges:** Tree bhi badal sakti hai agar base ki nayi lines patch ke saath milen.
:::

2. Rebase aur merge ka history shape kaise alag hai?

:::answer
**Jawab:** Merge do parents wali join commit rakhta hai. Rebase seedhi line banata hai.

1. Merge published commits ko rewrite nahi karta.
2. Rebase nayi ids banata hai.
3. Files ka end result aksar same ho sakta hai.
4. Team ko ek policy chahiye.

**Edges:** Seedhi line se yeh kam dikhta hai ki kaun si commits ek saath review hui thin.
:::

3. Golden rule kya hai?

:::answer
**Jawab:** Sirf woh history rewrite karo jo doosre log already use na kar rahe hon.

1. Local unpushed commits rebase ke liye theek hain.
2. Shared branch pe force push doosron ka kaam mita sakta hai.
3. Release tag ko rebase mat karo.
4. Agar branch shared hai to pehle baat karo.

**Edges:** Signed commit rebase ke baad invalid ho jaati hai, kyunki signature purani bytes ka hai.
:::

4. --force aur --force-with-lease mein kya farq hai?

:::answer
**Jawab:** Force hamesha remote label overwrite karta hai. Lease tabhi karta hai jab remote expected id pe ho.

1. Rebase ke baad normal push fast-forward nahi hota.
2. --force us check ko hata deta hai.
3. Lease last fetch wali id se compare karta hai.
4. main pe dono mein se koi bhi mat chalao.

**Edges:** Fetch ke turant baad bina padhe lease bhi doosre ka kaam overwrite kar sakta hai.
:::

5. Rebase conflict mein ours kaun hota hai?

:::answer
**Jawab:** Ours woh branch hai jiske upar aap rebase kar rahe ho, aapki feature nahi.

1. Git onto branch checkout karke aapki commit cherry-pick karta hai.
2. Theirs replay ho rahi commit hai.
3. File padho, blind flag mat chalao.
4. git add ke baad git rebase --continue chalao.

**Edges:** Merge mein ours current branch hota hai. Rebase mein yeh naam ulat jaate hain.
:::

6. --abort kab use karna chahiye?

:::answer
**Jawab:** Jab conflict samajh na aaye aur aap rebase se pehle wali tip pe wapas jaana chahte ho.

1. --abort branch pointer ko purani jagah le jaata hai.
2. Shuru ki working tree saaf honi chahiye thi.
3. Rebase directory ko haath se delete mat karo.
4. merge --abort rebase ko nahi rokta.

**Edges:** Status padho. Agar operation cherry-pick hai to cherry-pick --abort use karo.
:::

## Assignment

Do local branches banao. main pe ek extra commit add karo jab feature pehle se ek commit rakhti ho. Feature pe git fetch jaisa base use karke git rebase main chalao. git log --oneline --graph se dekho ki line seedhi hai aur ids badal gayi hain. Phir reflog mein purani tip dhoondo. Doosri baar jaan boojh kar same line dono taraf badal kar conflict banao, file theek karo, add karo, aur --continue chalao. --force-with-lease ko sirf apni demo remote pe padho, main pe mat chalao. Kisi company ke shared repo pe rebase mat karna.

## Q&A

:::qa
Rebase simple shabdon mein kya karta hai?
---
Rebase aapki branch ki woh commits nikalta hai jo naye base pe nahi hain, aur unke patches ko naye base pe ek ek karke lagata hai. Har safal patch nayi commit banata hai. Parent badalne se id badalti hai. History seedhi dikhti hai, merge commit ke bina. Purani commits reflog se mil sakti hain jab tak expire na hon.

Fetch pehle karo, warna aap purani origin/main pe replay kar doge. Author aksar same rehta hai aur committer aap ho jaate ho. End mein files merge jaisi ho sakti hain, lekin objects naye hote hain. Fast-forward sirf pointer hilata hai. Rebase pointer nahi, objects likhta hai.
:::

:::qa
Rebase kab theek hai aur kab nahi?
---
Rebase theek hai jab commits sirf aapki local ya personal backup branch pe hon. Aap unhe push se pehle seedha kar sakte ho. Rebase theek nahi jab doosre developers un commits se apna kaam shuru kar chuke hon, ya release tag us id pe ho. Force push unki history ko aapki nayi ids se alag kar deta hai.

Shared branch pe merge rakho ya pehle team se likhit rule lo. main pe force push kabhi practice mat karo. Galti ho jaye to team ko batao aur reflog se purani tip dikhao. Chup chap doosra force mat karna.
:::

:::qa
--force-with-lease kya protect karta hai?
---
Normal push remote pe tabhi chalta hai jab woh fast-forward ho. Rebase ke baad aapki tip remote ki purani tip ki descendant nahi hoti, isliye push reject hota hai. --force us check ko hata kar label overwrite kar deta hai. --force-with-lease tabhi overwrite karta hai jab remote us id pe ho jo aap expect kar rahe ho, aksar last fetch wali id.

Agar kisi ne beech mein push kiya aur aapne fetch nahi kiya, lease ruk jaata hai. Agar aap fetch karke bina padhe push kar do, lease nahi bachega. Lease expected value hai, sochne ka replacement nahi. main pe use mat karo.
:::

:::qa
Interactive rebase mein squash aur fixup kya hain?
---
git rebase -i todo list kholta hai. squash commit ko pichhli commit mein jodta hai aur message rakhne deta hai. fixup bhi jodta hai lekin us commit ka message phenk deta hai. reword sirf message badalta hai. drop commit ko nayi history se hata deta hai. Har action se id badalti hai.

Yeh personal commits ko review se pehle saaf karne ka tool hai. Public history pe mat chalao. Beech mein random git commit mat chalao. Status mein rebase in progress dikhe to --continue ya --abort use karo. Rebase directory ko haath se delete mat karo.
:::

:::qa
Rebase conflict ko merge conflict se kaise alag pehchanen?
---
Markers same dikhte hain. Status ka message alag hota hai: rebase in progress, ya merging. Rebase mein ours woh branch hai jiske upar aap rebase kar rahe ho, aur theirs aapki replay ho rahi commit hai. Merge mein, jab aap main pe khade ho, ours main hota hai aur theirs feature.

File ka content padho. --ours ya --theirs tabhi use karo jab aap poori file ek side rakhna chahte ho. Phir git add, phir git rebase --continue. Har commit alag patch hai, isliye agla conflict phir aa sakta hai. Samajh na aaye to --abort.
:::

:::qa
Cherry-pick aur rebase ka rishta kya hai?
---
Cherry-pick ek commit ka patch current branch pe nayi commit ki tarah lagata hai. Rebase wahi kaam un saari commits pe karta hai jo base pe nahi hain, order mein. Dono nayi ids banate hain. Dono conflict pe rukte hain aur --continue ya --abort lete hain.

Revert ulta patch hai, nayi commit ke saath. Revert bhi conflict kar sakta hai. Inmein se koi purane object ko edit nahi karta. Agar aap ek bug-fix ko release branch pe copy karna chahte ho bina poori feature line ke, cherry-pick sahi tool hai. Poori branch ko latest main pe seedha karna ho to rebase ya merge choose karo.
:::


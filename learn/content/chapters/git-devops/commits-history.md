---
title: "Commits and History"
slug: commits-history
section: git-devops
code: none
description: "Commit object kya rakhta hai, log graph kaise padhte hain, aur diff range aur reflog ka matlab kya hai."
tags: [git, log, diff, reflog]
---

## Introduction

History ek lambi notebook nahi hai jisme sirf last line matter karti ho. Git mein history commits ka directed graph hai. Har commit apni parent commits ko point karti hai, isliye aap hamesha present se past ki taraf chalte ho. git log us graph ko walk karta hai. Linear history mein har commit ka ek parent hota hai. Merge commit ke do parents hote hain, isliye graph wahan split dikhta hai. Is chapter mein hum commit ke fields, log ke useful flags, diff ke do dots aur teen dots, aur reflog ko dekhenge. Reflog clone ke saath nahi jaata. Yeh aapki machine ki local diary hai.

Interview mein log --oneline yaad hona kaafi nahi hai. Aapko batana chahiye ki author aur committer alag kyun ho sakte hain, HEAD~2 aur HEAD^2 alag kyun hain, aur git diff A...B merge-base se kyun compare karta hai. Yeh teen sawal roz ke review mein bhi aate hain. Jab koi kahe ki purana code gayab ho gaya, pehle reflog dekho, phir yeh mat socho ki Git ne commit mita di. Unreachable commit baad mein gc se hat sakti hai, lekin aksar woh abhi bhi local diary mein hoti hai. Numbers aur hashes yahan demo hain. Kisi company ka real changelog yahan nahi hai.

## 1. Commit ke fields

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Commit ke fields
subtitle: Jaise Netflix Commit ke fields dikhaye
nodes: Tree | Parent | Message
captions: root | back | why
pill: ok | focus
step: 1. Tree | Tree line root snapshot ki id hai. | focus: 0
step: 2. Parent | Parent line pichhli commit ki id hai. | focus: 1
step: 3. Message | Message batata hai badlaav kyun hua. | focus: 2
:::

### 1.1 Tree, parents, aur message

:::steps
title: Tree, parents, aur message
subtitle: Jaise Netflix aur Tree, parents, aur message
nodes: Tree | Parent | Message
captions: root | back | why
pill: ok | focus
step: 1. Tree | Tree line root snapshot ki id hai. | focus: 0
step: 2. Parent | Parent line pichhli commit ki id hai. | focus: 1
step: 3. Message | Message batata hai badlaav kyun hua. | focus: 2
:::

git cat-file -p HEAD commit ko text ki tarah dikhata hai. Pehli line tree hoti hai. Uske baad parent lines aati hain. Phir author aur committer aate hain, naam, email, aur timestamp ke saath. Ek khali line ke baad message hota hai. Yeh pretty view hai. Disk pe object compressed hota hai. Pehli commit mein parent line hoti hi nahi. Do parents ka matlab hai yeh merge commit hai. Teesra parent bhi possible hai, jaise octopus merge, lekin roz ki life mein do parents kaafi hain. Message ko subject aur body mein todna team ko review mein madad karta hai.

Achha message batata hai kyun, sirf kya file badli. Kya to diff khud dikha deta hai. Kyun baad mein yaad nahi rehta. Ek line ka subject 50 se 72 characters ke aas paas rakho, taaki log mein kata na dikhe. Body mein ticket id ho sakti hai agar team use karti hai, lekin fake metric ya private customer data mat likho. Commit message ko baad mein rebase -i se reword kiya ja sakta hai, lekin usse commit id badal jaati hai. Isliye shared commit ka message casually mat badlo.

### 1.2 Author aur committer

:::steps
title: Author aur committer
subtitle: Jaise Netflix aur Author aur committer
nodes: Author | Committer | Replay
captions: wrote | recorded | new
pill: ok | focus
step: 1. Author | Author woh hai jisne change originally likha. | focus: 0
step: 2. Committer | Committer woh hai jisne yeh object record kiya. | focus: 1
step: 3. Replay | Rebase aur cherry-pick committer badal sakte hain. | focus: 2
:::

Zyada tar commits mein author aur committer same insaan hote hain, kyunki aapne khud commit kiya. Cherry-pick ya rebase ke baad author purana reh sakta hai aur committer woh ban jaata hai jisne replay kiya. Timestamp bhi do hote hain. Author date original ho sakti hai. Committer date replay ka time ho sakta hai. Isliye git log default author date dikhata hai, aur kabhi kabhi order aapko ajeeb lagta hai. git log --pretty=fuller dono dates dikhata hai. Interview mein yeh farq bolo, kyunki log sirf ek naam dekhte hain.

Email user.name aur user.email se aata hai. Galat email se bani commit ko rewrite kiye bina theek nahi kar sakte, kyunki email commit object ka hissa hai. Local config repo ke andar rakho agar aap ek machine pe do identities use karte ho. Global config poore user ke liye hai. Yahan koi company email invent nahi karni. Apna example address use karo, jaise dev@example.com. example.com documentation ke liye reserved domain hai. Private mail ko sample output mein mat daalo.

## 2. Log padhna

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Log padhna
subtitle: Jaise Netflix Log padhna dikhaye
nodes: Walk | Graph | Decorate
captions: parents | lines | refs
pill: ok | focus
step: 1. Walk | Log parents ko peeche ki taraf walk karta hai. | focus: 0
step: 2. Graph | Graph merge aur branch ko lines se dikhata hai. | focus: 1
step: 3. Decorate | Decorate branch aur tag ke naam chipkaata hai. | focus: 2
:::

### 2.1 Graph aur decorate

:::steps
title: Graph aur decorate
subtitle: Jaise Netflix aur Graph aur decorate
nodes: Walk | Graph | Decorate
captions: parents | lines | refs
pill: ok | focus
step: 1. Walk | Log parents ko peeche ki taraf walk karta hai. | focus: 0
step: 2. Graph | Graph merge aur branch ko lines se dikhata hai. | focus: 1
step: 3. Decorate | Decorate branch aur tag ke naam chipkaata hai. | focus: 2
:::

git log --oneline --graph --decorate -5 last paanch commits ko chhota dikhata hai. --oneline ek line per commit hai. --graph ASCII lines se parent relation dikhata hai. --decorate HEAD, branch, aur tag ke naam commit ke saath chipkaata hai. -5 count hai, date nahi. Sirf itna dekhna kaafi nahi jab bug purana ho. git log -p patch dikhata hai, yaani poora diff. git log -- path/file sirf us path ko chhune wali commits dikhata hai. Yeh follow history hai, file ka poora biography nahi, kyunki rename ke liye --follow alag flag hai.

git show HEAD us commit ka message aur diff dikhata hai. git show HEAD:path file ka woh version nikalta hai jo us commit ki tree mein tha, working tree ko badle bina. Yeh tab kaam aata hai jab aap purana function dekhna chahte ho. git blame path har line ke saath last commit dikhata hai. Blame yeh nahi kehta ki idea pehli baar kisne socha. Woh sirf yeh kehta hai ki line last kis commit ne chhui. Move aur copy ke liye blame adhoora ho sakta hai. Use ek hint ki tarah lo, final judgment ki tarah nahi.

### 2.2 Ek commit ka patch

:::steps
title: Ek commit ka patch
subtitle: Jaise Netflix aur Ek commit ka patch
nodes: Show | Stat | Name
captions: one | files | paths
pill: ok | focus
step: 1. Show | git show ek commit ka patch dikhata hai. | focus: 0
step: 2. Stat | --stat sirf files aur line counts dikhata hai. | focus: 1
step: 3. Name | --name-only sirf paths dikhata hai. | focus: 2
:::

Poora patch kabhi bahut lamba hota hai. git show --stat --oneline -1 pehle yeh batata hai kaun si files chhui hain aur kitni lines badli hain. Phir aap decide karte ho ki poora diff dekhna hai ya nahi. --name-only review checklist ke liye kaafi hota hai. Yeh counts Git ke apne diff numbers hain, kisi product ke business numbers nahi. Unhe company metric mat banao. Agar commit merge hai, to git show default mein combined diff dikha sakta hai, jo normal patch se alag lagta hai. git show -m har parent ke against alag diff dikhata hai.

git log -S 'functionName' pickaxe search hai. Woh commits dikhata hai jinme us string ke occurrences ka count badla. Yeh text search se zyada precise ho sakta hai jab aap yeh dhundh rahe ho ki function add ya delete kab hua. -G regex se patch ko search karta hai. Dono flags yaad rakhne layak hain, lekin pehle simple log -- path seekh lo. History padhne ka order yeh rakho: oneline graph, phir stat, phir poora patch, phir blame agar line chahiye.

## 3. Diff ranges

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Diff ranges
subtitle: Jaise Netflix Diff ranges dikhaye
nodes: A..B | Base | B
captions: ends | common | branch
pill: ok | focus
step: 1. A..B | Do dots A se B tak ka farq hai. | focus: 0
step: 2. Base | Teen dots pehle merge-base nikalte hain. | focus: 1
step: 3. B | Phir base se B tak ka diff hota hai. | focus: 2
:::

### 3.1 Do dots aur teen dots

:::steps
title: Do dots aur teen dots
subtitle: Jaise Netflix aur Do dots aur teen dots
nodes: A..B | Base | B
captions: ends | common | branch
pill: ok | focus
step: 1. A..B | Do dots A se B tak ka farq hai. | focus: 0
step: 2. Base | Teen dots pehle merge-base nikalte hain. | focus: 1
step: 3. B | Phir base se B tak ka diff hota hai. | focus: 2
:::

git diff A B, ya git diff A..B, seedha A wali tree se B wali tree tak ka patch hai. Dono commits ke beech ki journey matter nahi karti. Sirf dono endpoints matter karte hain. git diff A...B teen dots use karta hai. Git pehle merge-base(A, B) nikalta hai, yaani woh sabse recent commit jo dono ki ancestor hai. Phir woh base se B tak diff karta hai. Pull request ka diff aksar yahi hota hai: target branch se feature branch ka kaam, target ki purani history ko dobara dikhaye bina. Yeh distinction interview mein bahut baar poochha jaata hai.

Agar dono branches ne ek doosre ke baad alag commits ki hain, to do-dot diff un dono taraf ke changes ko mix karke dikha sakta hai. Teen-dot diff sirf B side ka kaam dikhata hai. Isliye review ke time teen dots zyada useful hote hain. Command line pe dots ka count dekh lo. Ek extra dot matlab badal deta hai. git merge-base A B woh base commit print karta hai. Use khud chala kar dekho jab diff ajeeb lage. Yahan bhi hashes demo hain. Apne repo pe command chalao aur output compare karo.

### 3.2 Tilde aur caret

:::steps
title: Tilde aur caret
subtitle: Jaise Netflix aur Tilde aur caret
nodes: Tilde | Caret | First
captions: first | which | mainline
pill: ok | focus
step: 1. Tilde | HEAD~2 pehle parent ka pehla parent hai. | focus: 0
step: 2. Caret | HEAD^2 merge ki doosri parent hai. | focus: 1
step: 3. First | Pehli parent us branch ki line hai jispe merge hua. | focus: 2
:::

HEAD~1 current commit ki pehli parent hai. HEAD~2 us parent ki pehli parent hai. Tilde hamesha first-parent chain pe chalti hai. HEAD^1 bhi pehli parent hai, isliye HEAD~1 aur HEAD^1 same hain. HEAD^2 sirf tab exist karti hai jab commit ke do parents hon. Woh doosri parent hai, yaani jo branch merge hui. First parent woh branch hai jispe aap the jab merge hua, aksar main. git log --first-parent sirf wahi line dikhata hai aur side branch ki chhoti commits ko chhupa deta hai. Yeh release history padhne ka saaf tareeka hai.

Agar aap HEAD^2 ko ek normal commit pe use karo to Git error dega, kyunki doosri parent hai hi nahi. Yeh error yaad rakhne layak hai. Iska matlab syntax galat nahi, commit merge nahi hai. Range A..B log mein alag matlab rakhta hai diff se. git log A..B woh commits hain jo B se reachable hain aur A se nahi. Yeh set difference hai, tree diff nahi. Interview mein bolo ki log range commits choose karta hai aur diff range trees compare karta hai. Dono mein dots dikhte hain, kaam alag hai.

## 4. Reflog local hai

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Reflog local hai
subtitle: Jaise Netflix Reflog local hai dikhaye
nodes: Move | Local | Expire
captions: action | machine | days
pill: ok | focus
step: 1. Move | Har baar HEAD hile, reflog ek line likhta hai. | focus: 0
step: 2. Local | Yeh diary clone mein copy nahi hoti. | focus: 1
step: 3. Expire | Purani lines expire ho sakti hain. | focus: 2
:::

### 4.1 HEAD ki diary

:::steps
title: HEAD ki diary
subtitle: Jaise Netflix aur HEAD ki diary
nodes: Move | Local | Expire
captions: action | machine | days
pill: ok | focus
step: 1. Move | Har baar HEAD hile, reflog ek line likhta hai. | focus: 0
step: 2. Local | Yeh diary clone mein copy nahi hoti. | focus: 1
step: 3. Expire | Purani lines expire ho sakti hain. | focus: 2
:::

git reflog HEAD ke moves dikhata hai: commit, switch, rebase, reset. Har line ke paas ek short id hoti hai, jaise HEAD@{1}. Woh previous position hai. Agar aapne galat reset kiya, reflog se purani id mil sakti hai. Phir git switch -c rescue HEAD@{1} us point pe branch bana deta hai. Yeh recovery local hai. Doosre laptop pe wahi reflog nahi milega. git clone reflog ko copy nahi karta. Isliye team chat mein yeh mat kehna ki remote pe bhi wahi diary hai. Remote pe sirf woh refs hain jo push hue hain.

Reflog forever nahi rehta. Git purani entries expire karta hai, aksar 90 din ke order pe, aur unreachable commits uske baad gc se hat sakti hain. Exact days config pe depend karte hain, isliye number ko law mat banao. Idea yeh hai ki recovery window hoti hai, permanent archive nahi. Shared branch ko bigadne ke baad reflog sirf us machine pe madad karega jisne move kiya. Doosre logon ke paas woh commit tabhi hai jab unhone use fetch kiya tha. Isliye published history ko rewrite karna mehnga padta hai.

### 4.2 Reset aur recover

:::steps
title: Reset aur recover
subtitle: Jaise Netflix aur Reset aur recover
nodes: Soft | Mixed | Hard
captions: keep | default | discard
pill: ok | focus
step: 1. Soft | Soft reset HEAD hilata hai aur index rakhta hai. | focus: 0
step: 2. Mixed | Mixed reset index ko bhi us commit pe le jaata hai. | focus: 1
step: 3. Hard | Hard reset working tree ko bhi overwrite karta hai. | focus: 2
:::

git reset teen modes mein yaad rakho. --soft sirf branch pointer ko move karta hai. Index aur files waise hi rehte hain, isliye changes staged reh jaate hain. Default mixed hai. Woh pointer aur index ko us commit pe le jaata hai, lekin working tree ki files rehne deta hai. --hard teeno ko us commit jaisa bana deta hai. Jo uncommitted kaam HEAD aur index mein nahi tha, woh hard reset se ja sakta hai. Reflog commit moves ko bacha sakta hai. Woh un edits ko nahi bachata jo kabhi commit hi nahi hue, agar hard reset unhe overwrite kar de.

git restore aur git switch reset se safe hain jab aap sirf ek file ya branch badalna chahte ho. reset branch pointer ko move kar sakta hai, isliye galat argument se aap history ki current position badal dete ho. Naye git mein reset ko tab use karo jab aap sach mein pointer move karna chahte ho. Roz ki file undo ke liye git restore -- path better hai. Interview mein teen modes ka table bolo, phir yeh warning do ki hard reset uncommitted work ko discard karta hai. Demo repo pe try karo, kisi shared branch pe nahi.

## 5. Commands aur config

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix commit history se ek purana change dhoondh sakti hai. Yeh Netflix ka private number nahi hai, sirf Git ka normal flow hai.
en: A team like Netflix can look through commit history for an older change. This is not a private number from Netflix. It is a normal Git flow.
:::

:::steps
title: Config
subtitle: Jaise Netflix config file padhe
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
subtitle: Jaise Netflix config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh demo history hai. Aapke repo ke hashes aur messages alag honge. Graph tab dikhta hai jab merge ya branch ho.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

Example output, CI mein nahi chalta:

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Teen dots merge-base se feature tak diff karte hain. Do dots seedha main ki tree se feature ki tree tak jaate hain.

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

Example output, CI mein nahi chalta:

```output
c7d8e9f0123456789abcdef0123456789abcdef01
diff --git a/menu.txt b/menu.txt
index 1111111..2222222 100644
--- a/menu.txt
+++ b/menu.txt
@@ -1 +1,2 @@
 rice
+dal
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Netflix ek command chalaye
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
line: A commit stores one tree, its parents, and the message. | Commit ek tree, parents, aur message rakhta hai.
line: The log walks parent links from now back to the past. | Log parent links ko ab se past tak walk karta hai.
line: Two dots compare two trees. Three dots start at the merge base. | Do dots do trees compare karte hain. Teen dots merge base se start hote hain.
line: HEAD~2 follows the first parent twice. HEAD^2 is the second parent. | HEAD~2 pehli parent ko do baar follow karta hai. HEAD^2 doosri parent hai.
line: The reflog is local. A clone does not copy it. | Reflog local hai. Clone use copy nahi karta.
line: A hard reset can discard work that was never committed. | Hard reset woh kaam hata sakta hai jo kabhi commit nahi hua.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Commit ke fields.** git cat-file -p HEAD commit ko text ki tarah dikhata hai. Pehli line tree hoti hai. Uske baad parent lines aati hain. Phir author aur committer aate hain, naam, email, aur timestamp ke saath. Ek khali line ke baad message hota hai. Yeh pretty view hai. Disk pe object compressed hota hai. Pehli commit mein parent line hoti hi nahi. Do parents ka matlab hai yeh merge commit hai. Teesra parent bhi possible hai, jaise octopus merge, lekin roz ki life mein do parents kaafi hain. Message ko subject aur body mein todna team ko review mein madad karta hai.
- **2. Log padhna.** git log --oneline --graph --decorate -5 last paanch commits ko chhota dikhata hai. --oneline ek line per commit hai. --graph ASCII lines se parent relation dikhata hai. --decorate HEAD, branch, aur tag ke naam commit ke saath chipkaata hai. -5 count hai, date nahi. Sirf itna dekhna kaafi nahi jab bug purana ho. git log -p patch dikhata hai, yaani poora diff. git log -- path/file sirf us path ko chhune wali commits dikhata hai. Yeh follow history hai, file ka poora biography nahi, kyunki rename ke liye --follow alag flag hai.
- **3. Diff ranges.** git diff A B, ya git diff A..B, seedha A wali tree se B wali tree tak ka patch hai. Dono commits ke beech ki journey matter nahi karti. Sirf dono endpoints matter karte hain. git diff A...B teen dots use karta hai. Git pehle merge-base(A, B) nikalta hai, yaani woh sabse recent commit jo dono ki ancestor hai. Phir woh base se B tak diff karta hai. Pull request ka diff aksar yahi hota hai: target branch se feature branch ka kaam, target ki purani history ko dobara dikhaye bina. Yeh distinction interview mein bahut baar poochha jaata hai.
- **4. Reflog local hai.** git reflog HEAD ke moves dikhata hai: commit, switch, rebase, reset. Har line ke paas ek short id hoti hai, jaise HEAD@{1}. Woh previous position hai. Agar aapne galat reset kiya, reflog se purani id mil sakti hai. Phir git switch -c rescue HEAD@{1} us point pe branch bana deta hai. Yeh recovery local hai. Doosre laptop pe wahi reflog nahi milega. git clone reflog ko copy nahi karta. Isliye team chat mein yeh mat kehna ki remote pe bhi wahi diary hai. Remote pe sirf woh refs hain jo push hue hain.

## Practice Questions

1. Merge commit mein kitne parents hote hain?

:::answer
**Jawab:** Merge commit ke kam se kam do parents hote hain. Pehli commit ke zero hote hain.

1. Normal commit ek parent ko point karti hai.
2. Merge do lines of work ko jodti hai.
3. Pehli parent aksar woh branch hai jispe aap the.
4. Doosri parent woh branch hai jo merge hui.

**Edges:** Octopus merge ke do se zyada parents ho sakte hain. Roz ke kaam mein do kaafi hain.
:::

2. HEAD~2 aur HEAD^2 mein kya farq hai?

:::answer
**Jawab:** Tilde first-parent chain pe chalti hai. Caret doosri parent choose karti hai.

1. HEAD~1 aur HEAD^1 dono pehli parent hain.
2. HEAD~2 pehli parent ki pehli parent hai.
3. HEAD^2 sirf merge commit pe hoti hai.
4. Normal commit pe HEAD^2 error deta hai.

**Edges:** git log --first-parent side branch ki chhoti commits chhupa kar main line dikhata hai.
:::

3. git diff A..B aur git diff A...B alag kyun hain?

:::answer
**Jawab:** Do dots endpoints compare karte hain. Teen dots merge-base se B tak diff karte hain.

1. A..B seedha A ki tree se B ki tree tak hai.
2. Teen dots pehle git merge-base jaisa base nikalte hain.
3. Phir diff base se B tak hota hai.
4. Review mein teen dots feature ka kaam alag dikhate hain.

**Edges:** Agar dono branches aage badhi hon, do-dot diff dono taraf ke changes mix kar sakta hai.
:::

4. Author aur committer kab alag hote hain?

:::answer
**Jawab:** Rebase ya cherry-pick pe author purana reh sakta hai aur committer replay karne wala ban sakta hai.

1. Dono fields commit object ke andar hoti hain.
2. Normal local commit mein dono same hote hain.
3. Replay author date ko bhi alag rakh sakta hai.
4. git log --pretty=fuller dono dates dikhata hai.

**Edges:** Email commit ka hissa hai. Galat email theek karne ke liye rewrite chahiye, aur rewrite id badal deta hai.
:::

5. Reflog clone ke saath kyun nahi jaata?

:::answer
**Jawab:** Reflog local HEAD moves ki diary hai. Git use push ya clone nahi karta.

1. Har switch, commit, reset, aur rebase ek line likh sakte hain.
2. HEAD@{1} pichhli position ka naam hai.
3. Doosre laptop pe wahi file nahi hoti.
4. Remote pe sirf pushed refs hoti hain.

**Edges:** Entries expire hoti hain. Recovery window hai, permanent backup nahi.
:::

6. git reset --hard aur --soft mein kya farq hai?

:::answer
**Jawab:** Soft sirf branch pointer move karta hai. Hard pointer, index, aur working tree teeno ko badal deta hai.

1. Soft changes ko staged chhod deta hai.
2. Mixed, jo default hai, index ko bhi move karta hai.
3. Hard files ko us commit jaisa overwrite kar deta hai.
4. Uncommitted edits hard reset mein ja sakti hain.

**Edges:** Reflog committed moves ko bacha sakta hai. Woh un edits ko nahi bachata jo kabhi commit nahi hue aur hard reset ne overwrite kar diya.
:::

## Assignment

Ek demo repo banao jisme teen commits hon. git log --oneline --graph --decorate chalao aur har commit ka parent apne words mein likho. Phir git show --stat -1 aur git rev-parse HEAD~1 chalao. Ek merge banao taaki ek commit ke do parents hon, aur HEAD^2 ko sirf us merge pe try karo. Normal commit pe wahi command ka error bhi note karo. Reflog mein apni switch aur commit lines dhoondo. Kisi company ka repository use mat karna. Hashes apne demo ke likho.

## Q&A

:::qa
Commit object ke andar kya hota hai?
---
Commit object ek root tree ki id rakhta hai, zero ya zyada parent ids, author, committer, aur message. Author aur committer ke saath timestamp hota hai. Message khali line ke baad aata hai. Pehli commit ka parent nahi hota. Merge commit ke do ya zyada parents hote hain. Id in fields se banti hai, isliye message ya email badalne se id badal jaati hai.

Tree files ki list khud commit ke andar text ki tarah nahi hoti. Commit sirf root tree ko point karta hai, aur tree names ko blobs se jodti hai. git cat-file -p HEAD yeh structure pretty text mein dikhata hai. Disk pe wahi object compressed hota hai.
:::

:::qa
git log graph ko kaise walk karta hai?
---
Log current commit se start karta hai aur parent pointers ko peeche follow karta hai. Linear history ek seedhi chain hai. Merge pe do parents hote hain, isliye --graph wahan do lines dikhata hai. --oneline ek short line hai. --decorate branch aur tag ke naam chipkaata hai. -n count limit karta hai.

git log -- path sirf un commits ko dikhata hai jinme woh path badla. Rename ke liye --follow chahiye. git log -p patch dikhata hai. git log --first-parent side branch ki detail chhupa kar us line ko dikhata hai jispe merges hue. Yeh saare views ek hi graph ke hain.
:::

:::qa
Do-dot aur three-dot diff ko kaise yaad rakhen?
---
git diff A..B do trees ka seedha farq hai, A se B tak. Beech ki commits matter nahi karti. git diff A...B pehle merge-base nikalta hai, phir us base se B tak diff karta hai. Pull request aksar teen-dot shape dikhati hai, taaki target branch ki purani history review mein dobara na aaye.

Agar A aur B dono aage badhe hain, do-dot diff dono taraf ke changes ek patch mein mila sakta hai. Teen-dot sirf B ka naya kaam dikhata hai. git merge-base A B woh base print kar deta hai. Log ki range A..B alag cheez hai: woh commits ka set hai, tree diff nahi.
:::

:::qa
Reflog reset ke baad kaise madad karta hai?
---
Reflog HEAD ki purani positions rakhta hai. Galat git reset ke baad bhi HEAD@{1} ya koi purani line us commit ko point kar sakti hai jahan aap the. git switch -c rescue HEAD@{1} us point ko branch bana deta hai, isliye woh commit reachable reh jaati hai. Yeh tabhi kaam karta hai jab move isi machine pe hua ho.

Clone aur push reflog ko copy nahi karte. Entries baad mein expire hoti hain. Hard reset un edits ko nahi bachata jo kabhi commit hi nahi hue. Committed history ke liye reflog recovery window hai. Use permanent backup mat samjho, aur shared branch pe reset try mat karo.
:::

:::qa
git show aur git log -p mein kya farq hai?
---
git show ek commit dikhata hai, default mein HEAD, uska message aur patch. git log -p kai commits ke patches dikhata hai, parent chain walk karke. Jab aapko latest change dekhna ho to show kaafi hai. Jab aapko sequence dekhni ho to log -p use karo, aksar path limit ke saath.

Merge commit pe show combined diff dikha sakta hai. git show -m har parent ke against alag diff deta hai. --stat dono commands ke saath chal sakta hai aur sirf file counts dikhata hai. Woh counts business metrics nahi hain. Woh sirf is patch ke line counts hain.
:::

:::qa
Pehli parent kyun khaas hai?
---
Jab aap main pe khade hokar feature ko merge karte ho, merge commit ki pehli parent main ki purani tip hoti hai. Doosri parent feature ki tip hoti hai. git log --first-parent isi convention se sirf main line dikhata hai. Tilde bhi isi chain pe chalti hai, isliye HEAD~3 teen first parents peeche hai, teen arbitrary commits nahi.

Yeh tab toot ta hai jab log ulta merge karte hain, jaise feature ke andar main ko merge karke phir fast-forward. Tab first parent woh nahi jo aap soch rahe the. Isliye team ko merge direction fix rakhni chahiye. History ka matlab parents ke order pe depend karta hai.
:::


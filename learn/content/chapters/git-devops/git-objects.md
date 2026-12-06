---
title: "Git Objects"
slug: git-objects
section: git-devops
code: none
description: "Git blob, tree, aur commit ko alag objects mein kaise rakhta hai, aur branch sirf ek label kyun hai."
tags: [git, blob, tree, commit]
---

## Introduction

Git aapke project ko latest files ki ek badi zip ki tarah nahi rakhta. Woh chhote objects ko hidden .git directory mein rakhta hai. Whiteboard pe teen objects yaad rakhne chahiye. Blob ek file ke bytes rakhta hai aur file ka naam nahi rakhta. Tree ek directory listing hai jo blobs aur doosri trees ko unke id se point karti hai. Commit ek root tree ko point karta hai, author, committer, aur message rakhta hai, aur parent commits ko point karta hai. Har object ki id us object ka hash hoti hai. Same bytes hamesha same id dete hain, isliye Git object ko copy karne ki jagah reuse kar sakta hai.

Agar aap sirf git save yaad rakhte ho to interview mein jawab dhundhla lagta hai. Teen naam bolo aur batao har ek kis ko point karta hai. Branch object nahi hai. Branch ek chhota movable label hai jisme ek commit hash likha hota hai. HEAD bhi ek pointer hai. Aksar woh current branch ka naam rakhta hai, aur woh branch current commit ka naam rakhti hai. Jab aap file badal kar commit karte ho, Git naya blob, naya tree, aur naya commit likhta hai. Purane objects tab tak rehte hain jab tak koi ref un tak pahunch sake. Is chapter mein hum plumbing commands se in objects ko dekhenge, lekin Docker ya server yahan start nahi hota.

## 1. Teen objects

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Teen objects
subtitle: Jaise Google Teen objects dikhaye
nodes: Bytes | Name | Hash
captions: file | tree | id
pill: ok | focus
step: 1. Bytes | Blob ke andar sirf file ke bytes hain. | focus: 0
step: 2. Name | File ka naam tree mein hota hai, blob mein nahi. | focus: 1
step: 3. Hash | Same bytes ka matlab same blob id hai. | focus: 2
:::

### 1.1 Blob kya rakhta hai

:::steps
title: Blob kya rakhta hai
subtitle: Jaise Google aur Blob kya rakhta hai
nodes: Bytes | Name | Hash
captions: file | tree | id
pill: ok | focus
step: 1. Bytes | Blob ke andar sirf file ke bytes hain. | focus: 0
step: 2. Name | File ka naam tree mein hota hai, blob mein nahi. | focus: 1
step: 3. Hash | Same bytes ka matlab same blob id hai. | focus: 2
:::

Blob ek file ka content hai, uska naam nahi. Git blob ko compress karke .git/objects mein rakhta hai. Hash sirf raw file ka nahi hota. Git pehle ek header lagata hai, jaise blob, phir size, phir ek null byte, phir bytes, aur us pure object ka hash id banata hai. Isliye git hash-object ka result raw sha1sum se alag hota hai. Agar do files ke bytes same hain, chahe naam alag ho, dono ek hi blob share karti hain. Rename pe content nahi badla to naya blob nahi banta, sirf naya tree banta hai.

Interview mein yeh galat line mat bolo ki Git har commit pe poori file ki nayi copy rakhta hai. Woh tabhi naya blob likhta hai jab bytes badle hon. Chhoti formatting change bhi bytes badal deti hai, isliye naya blob banta hai. Empty file ka bhi blob hota hai, kyunki size zero wala content bhi ek object hai. Blob ko aap directly edit nahi karte. Aap working tree mein file edit karte ho, phir Git naya object likhta hai. Purana blob tab tak disk pe reh sakta hai jab tak koi commit use kare ya garbage collection use hata de.

### 1.2 Tree aur commit kisko point karte hain

:::steps
title: Tree aur commit kisko point karte hain
subtitle: Jaise Google aur Tree aur commit kisko point karte hain
nodes: Tree | Commit | Parent
captions: names | root | history
pill: ok | focus
step: 1. Tree | Tree naam ko blob ya doosri tree se jodti hai. | focus: 0
step: 2. Commit | Commit sirf root tree ko point karta hai. | focus: 1
step: 3. Parent | Parent pointer history ko peeche le jaata hai. | focus: 2
:::

Tree ek folder ka snapshot hai. Har entry mein mode, naam, aur object id hoti hai. Regular file ka mode 100644 hota hai, executable ka 100755, symlink ka 120000, aur folder ka 040000. Nested folder ek alag tree object hai. Root tree poore project ka top folder hai. Commit us root tree ki id rakhta hai, saari files ki list khud nahi rakhta. Jab aap git show chalate ho to Git commit se tree tak jaata hai, phir tree se blob tak, phir blob ke bytes dikhata hai. Yeh chain words mein yaad rakho.

Commit object mein tree line, zero ya zyada parent lines, author, committer, aur message hota hai. Pehli commit ka parent nahi hota. Merge commit ke do ya zyada parents hote hain. Author aur committer alag ho sakte hain, jaise rebase ke baad, kyunki replay pe committer badal sakta hai. Message blank line ke baad aata hai. Branch is commit ka naam nahi hai. Branch ek ref hai jo is commit ki id ko hold karti hai. Agli commit nayi id leti hai aur branch label aage khisak jaata hai. Purani commit id tab bhi valid rehti hai.

## 2. Object database

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Object database
subtitle: Jaise Google Object database dikhaye
nodes: Header | SHA | Reuse
captions: prefix | hash | same
pill: ok | focus
step: 1. Header | Header blob size aur null byte hai. | focus: 0
step: 2. SHA | Id header plus bytes ka hash hai. | focus: 1
step: 3. Reuse | Same object dubara store nahi hota. | focus: 2
:::

### 2.1 Content address

:::steps
title: Content address
subtitle: Jaise Google aur Content address
nodes: Header | SHA | Reuse
captions: prefix | hash | same
pill: ok | focus
step: 1. Header | Header blob size aur null byte hai. | focus: 0
step: 2. SHA | Id header plus bytes ka hash hai. | focus: 1
step: 3. Reuse | Same object dubara store nahi hota. | focus: 2
:::

Git content-addressed storage hai. Id content se aati hai, kisi central counter se nahi. Aap object ko uski id se hi dhoondhte ho. Id badalni ho to content badalna padta hai. Isliye koi silently file ko object ke andar nahi badal sakta, kyunki id match nahi karegi. Default repos SHA-1 use karte hain. Naye repos SHA-256 use kar sakte hain. Interview mein algorithm ka naam lo, lekin design ko hash function se mat uljhao. Design yeh hai ki naam content se banta hai. Folder .git/objects/ab/cdef... pehle do hex digits ko directory banata hai.

hash-object bina -w ke object ko database mein likhta nahi hai. Woh sirf id print karta hai. cat-file tabhi kaam karta hai jab object repo mein maujood ho. Isliye example command mein -w hai. Yeh command aap tab chalao jab aap ek git repository ke andar ho. Id famous tutorial value hai, kyunki hello aur newline ka blob header ke saath wahi hash deta hai. Aapki doosri file ka hash alag hoga. Yahan koi company ka real commit id nahi hai. Hum sirf mechanism dekh rahe hain.

### 2.2 Loose objects aur pack files

:::steps
title: Loose objects aur pack files
subtitle: Jaise Google aur Loose objects aur pack files
nodes: Loose | Pack | Gc
captions: file | bundle | clean
pill: ok | focus
step: 1. Loose | Naya object aksar ek alag file hota hai. | focus: 0
step: 2. Pack | Pack kai objects ko ek file mein rakhta hai. | focus: 1
step: 3. Gc | git gc unreachable objects hata sakta hai. | focus: 2
:::

Jab aap commit karte ho, Git aksar pehle loose object likhta hai. Loose object .git/objects ke andar ek chhoti compressed file hai. Bahut saare loose objects dheeme ho jaate hain, isliye Git unhe pack file mein jod deta hai. Pack deltas use kar sakta hai, matlab similar objects ko diff ki tarah store karna. git clone aur git fetch packfiles bhejte hain, har object ko alag file ki tarah nahi. Aapko pack ka binary format yaad karne ki zaroorat nahi. Itna yaad rakho ki id wahi rehti hai, storage ka shape badal sakta hai.

git gc garbage collection chalata hai. Jo object kisi ref se reachable nahi hai, woh pack se bahar reh sakta hai aur baad mein delete ho sakta hai. Reflog abhi bhi us object ko reachable rakh sakta hai, isliye galti se kiya hua commit turant gayab nahi hota. Reachable ka matlab hai branch, tag, ya HEAD se parent chain chalte hue us tak pahunchna. Force push ke baad purani commit remote se hat sakti hai, lekin local reflog mein kuch din reh sakti hai. gc ko roz haath se chalane ki aadat mat banao. Git khud chalata hai jab zaroorat hoti hai.

## 3. Refs aur HEAD

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Refs aur HEAD
subtitle: Jaise Google Refs aur HEAD dikhaye
nodes: Commit | Branch | HEAD
captions: object | ref | current
pill: ok | focus
step: 1. Commit | Commit object database mein rehta hai. | focus: 0
step: 2. Branch | Branch us commit ki id store karti hai. | focus: 1
step: 3. HEAD | HEAD batata hai aap kis branch pe ho. | focus: 2
:::

### 3.1 Branch ek label hai

:::steps
title: Branch ek label hai
subtitle: Jaise Google aur Branch ek label hai
nodes: Commit | Branch | HEAD
captions: object | ref | current
pill: ok | focus
step: 1. Commit | Commit object database mein rehta hai. | focus: 0
step: 2. Branch | Branch us commit ki id store karti hai. | focus: 1
step: 3. HEAD | HEAD batata hai aap kis branch pe ho. | focus: 2
:::

refs/heads/main ek file ho sakti hai jisme sirf commit hash ho, ya packed-refs mein ek line ho. Naya branch banana files ki copy nahi hai. git switch -c feature sirf ek naya ref likhta hai jo abhi wali commit ko point karta hai. main koi special object nahi hai. Yeh convention hai. Purana default naam master tha. Dono sirf refs hain. Tag bhi ek ref hai, lekin tag aksar ek commit pe tik kar rehta hai, jabki branch aage badhti hai. Annotated tag ek alag object bhi hota hai. Abhi branch aur HEAD ka farq kaafi hai.

HEAD normally ek symbolic ref hai, jaise ref: refs/heads/main. Jab aap commit karte ho, Git current branch ko nayi commit ki taraf move karta hai. HEAD phir bhi branch ko point karta rehta hai. Isliye log kehte hain ki aap main pe ho. Agar aap HEAD ko kisi purani commit ki raw id pe le jao, to aap detached HEAD pe ho. Tab commit branch ko move nahi karti, kyunki koi branch current nahi hai. Nayi commit sirf HEAD se judi hoti hai. Switch karte hi woh commit kho sakti hai, jab tak aapne branch na banayi ho.

### 3.2 Detached HEAD

:::steps
title: Detached HEAD
subtitle: Jaise Google aur Detached HEAD
nodes: Hash | HEAD | Branch
captions: raw | now | save
pill: ok | focus
step: 1. Hash | HEAD seedha commit hash hold kar sakta hai. | focus: 0
step: 2. HEAD | Tab koi branch current nahi hoti. | focus: 1
step: 3. Branch | git switch -c us commit ko bacha leta hai. | focus: 2
:::

Detached HEAD bura state nahi hai. Aap history dekhne ke liye purani commit pe jaate ho. Sirf nayi commit wahan karna risky hai agar aap branch nahi banate. git switch -c rescue us current commit pe branch bana deta hai, chahe HEAD detached ho. Uske baad woh commit reachable rehti hai. git checkout bhi yeh kaam karta tha. Aaj kal git switch aur git restore alag commands hain. switch branch badalta hai. restore files badalta hai. Interview mein purana checkout bhi accept hai, lekin naya split bolo taaki file restore aur branch switch mix na ho.

Remote-tracking ref, jaise refs/remotes/origin/main, bhi ek label hai. Woh aapki local branch nahi hai. git fetch us label ko update karta hai. Aapki local main tab tak nahi hilti jab tak aap merge ya rebase na karo. Isliye fetch aur pull alag hain. pull fetch karke phir merge ya rebase karta hai. Objects tab tak share hote hain jab tak unki id same hai. Do log same blob ko alag commits mein use kar sakte hain. Yahi wajah hai ki Git history ko cheap tarike se branch kar sakta hai. Copy poori directory ki nahi hoti.

## 4. Teen trees

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Teen trees
subtitle: Jaise Google Teen trees dikhaye
nodes: Work | Index | HEAD
captions: files | stage | last
pill: ok | focus
step: 1. Work | Working tree woh files hain jo aap editor mein dekhte ho. | focus: 0
step: 2. Index | Index woh snapshot hai jo agla commit record karega. | focus: 1
step: 3. HEAD | HEAD last commit ki tree hai. | focus: 2
:::

### 4.1 Working tree aur index

:::steps
title: Working tree aur index
subtitle: Jaise Google aur Working tree aur index
nodes: Work | Index | HEAD
captions: files | stage | last
pill: ok | focus
step: 1. Work | Working tree woh files hain jo aap editor mein dekhte ho. | focus: 0
step: 2. Index | Index woh snapshot hai jo agla commit record karega. | focus: 1
step: 3. HEAD | HEAD last commit ki tree hai. | focus: 2
:::

Git ke teen trees yaad rakho, bhale hi tree word object ke liye bhi use hota hai. Working tree disk pe aapki files hain. Index, jise staging area bhi kehte hain, agle commit ka planned snapshot hai. HEAD woh commit hai jo abhi current hai. git add index ko update karta hai. git commit index se tree banata hai, working tree se directly nahi. Isliye jo change add nahi hua, woh commit mein nahi jaata. git status in teen ko compare karta hai. Staged ka matlab index HEAD se alag hai. Unstaged ka matlab working tree index se alag hai.

git add -p hunks choose karne deta hai, poori file nahi. Yeh tab useful hai jab ek file mein do alag changes hon. Commit chhota aur ek topic ka hona chahiye, kyunki baad mein revert aur review easy hote hain. Yeh style rule hai, Git ka law nahi. Ek commit mein kai files ho sakti hain agar woh ek hi kaam karti hain. Empty commit bhi possible hai, lekin normally aapko uski zaroorat nahi. Agar status clean hai aur kuch staged nahi hai, to commit karne pe Git aapko rok deta hai, jab tak aap allow-empty na do.

### 4.2 Plumbing commands

:::steps
title: Plumbing commands
subtitle: Jaise Google aur Plumbing commands
nodes: hash-object | cat-file | rev-parse
captions: id | read | resolve
pill: ok | focus
step: 1. hash-object | hash-object bytes se blob id banata hai. | focus: 0
step: 2. cat-file | cat-file type ya pretty content dikhata hai. | focus: 1
step: 3. rev-parse | rev-parse ek naam ko commit id mein resolve karta hai. | focus: 2
:::

Porcelain commands woh hain jo log roz chalate hain: status, commit, log, switch. Plumbing commands objects ko directly padhte hain: hash-object, cat-file, rev-parse, update-ref. Interview mein aapko plumbing se kaam chalana zaroori nahi, lekin unka naam mechanism samjhata hai. cat-file -t type batata hai, jaise blob, tree, ya commit. cat-file -p pretty print karta hai. Tree ka pretty print mode, type, hash, aur naam dikhata hai. Commit ka pretty print tree, parent, author, aur message dikhata hai. Yeh text storage format ka human view hai, raw binary nahi.

rev-parse HEAD raw commit id deta hai. rev-parse --abbrev-ref HEAD branch ka naam deta hai, ya HEAD jab aap detached ho. HEAD^{tree} current commit ki root tree hai. Yeh syntax pehle commit resolve karta hai, phir uska tree nikalta hai. Example output mein hashes demo hain. Unhe kisi company ka real object mat samajhna. Jab aap khud command chalaoge, aapke repo ki ids alag hongi. Agar cat-file kehta hai ki object nahi mila, to ya to aap repo ke bahar ho, ya -w bhool gaye, ya id galat copy hui hai.

## 5. Commands aur config

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google apna source Git objects mein rakh sakti hai. Yeh Google ka private design nahi hai, sirf ordinary Git model hai.
en: A team like Google can keep source code in Git objects. This is not a private design from Google. It is the ordinary Git model.
:::

:::steps
title: Config
subtitle: Jaise Google config file padhe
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
subtitle: Jaise Google config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Pehle git init kiya hua repo chahiye. -w object ko save karta hai. Bina -w ke cat-file use nahi dhoondh paayega. Hash hello plus newline ka known blob id hai.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

Example output, CI mein nahi chalta:

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

HEAD^{tree} current commit ki root tree hai. Neeche ki hashes demo hain, kisi company ke real objects nahi.

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

Example output, CI mein nahi chalta:

```output
main
100644 blob a1b2c3d4e5f60718293a4b5c6d7e8f9012345678    README.md
040000 tree 89abcdef0123456789abcdef0123456789abcdef    src
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Google ek command chalaye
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
line: A blob stores file bytes, not the file name. | Blob bytes rakhta hai, naam nahi.
line: A tree maps names to blobs and to other trees. | Tree naam ko blob aur tree se jodti hai.
line: A commit points at one root tree and at its parents. | Commit root tree aur parents ko point karta hai.
line: A branch is a movable label on a commit. | Branch commit pe ek hilne wala label hai.
line: The index is the snapshot the next commit records. | Index agle commit ka snapshot hai.
line: Same bytes always produce the same object id. | Same bytes hamesha same object id dete hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen objects.** Blob ek file ka content hai, uska naam nahi. Git blob ko compress karke .git/objects mein rakhta hai. Hash sirf raw file ka nahi hota. Git pehle ek header lagata hai, jaise blob, phir size, phir ek null byte, phir bytes, aur us pure object ka hash id banata hai. Isliye git hash-object ka result raw sha1sum se alag hota hai. Agar do files ke bytes same hain, chahe naam alag ho, dono ek hi blob share karti hain. Rename pe content nahi badla to naya blob nahi banta, sirf naya tree banta hai.
- **2. Object database.** Git content-addressed storage hai. Id content se aati hai, kisi central counter se nahi. Aap object ko uski id se hi dhoondhte ho. Id badalni ho to content badalna padta hai. Isliye koi silently file ko object ke andar nahi badal sakta, kyunki id match nahi karegi. Default repos SHA-1 use karte hain. Naye repos SHA-256 use kar sakte hain. Interview mein algorithm ka naam lo, lekin design ko hash function se mat uljhao. Design yeh hai ki naam content se banta hai. Folder .git/objects/ab/cdef... pehle do hex digits ko directory banata hai.
- **3. Refs aur HEAD.** refs/heads/main ek file ho sakti hai jisme sirf commit hash ho, ya packed-refs mein ek line ho. Naya branch banana files ki copy nahi hai. git switch -c feature sirf ek naya ref likhta hai jo abhi wali commit ko point karta hai. main koi special object nahi hai. Yeh convention hai. Purana default naam master tha. Dono sirf refs hain. Tag bhi ek ref hai, lekin tag aksar ek commit pe tik kar rehta hai, jabki branch aage badhti hai. Annotated tag ek alag object bhi hota hai. Abhi branch aur HEAD ka farq kaafi hai.
- **4. Teen trees.** Git ke teen trees yaad rakho, bhale hi tree word object ke liye bhi use hota hai. Working tree disk pe aapki files hain. Index, jise staging area bhi kehte hain, agle commit ka planned snapshot hai. HEAD woh commit hai jo abhi current hai. git add index ko update karta hai. git commit index se tree banata hai, working tree se directly nahi. Isliye jo change add nahi hua, woh commit mein nahi jaata. git status in teen ko compare karta hai. Staged ka matlab index HEAD se alag hai. Unstaged ka matlab working tree index se alag hai.

## Practice Questions

1. File ka naam blob mein hota hai ya tree mein?

:::answer
**Jawab:** Naam tree mein hota hai. Blob sirf bytes rakhta hai.

1. Blob ko file content ke object ki tarah samjho.
2. Git header ke saath un bytes ka hash banata hai.
3. Tree entry mein mode, naam, aur blob id hoti hai.
4. Rename naya tree likhta hai aur blob reuse kar sakta hai.

**Edges:** Agar bytes ek character se bhi badle, to naya blob banta hai. Sirf naam badla ho to blob same reh sakta hai.
:::

2. Commit kis object ko point karta hai?

:::answer
**Jawab:** Commit root tree ko point karta hai, aur parents ko bhi.

1. Root tree project ke top folder ka snapshot hai.
2. Tree folders aur files ko unke ids se jodti hai.
3. Pehli commit ka koi parent nahi hota.
4. Merge commit ke do ya zyada parents hote hain.

**Edges:** Author aur committer alag ho sakte hain. Dono fields commit object mein hoti hain, tree mein nahi.
:::

3. Do alag files ek blob kaise share kar sakti hain?

:::answer
**Jawab:** Jab bytes same hon, id same hoti hai, isliye ek hi object store hota hai.

1. Dono files ka content byte-for-byte same hona chahiye.
2. Naam aur folder id ko change nahi karte.
3. Do tree entries same blob id rakh sakti hain.
4. Isliye duplicate content extra full copy nahi banata.

**Edges:** Newline bhi byte hai. hello aur hello-with-newline alag blobs hain.
:::

4. Branch object kyun nahi hai?

:::answer
**Jawab:** Branch ek ref hai, yaani ek label jisme commit id likhi hoti hai.

1. Object database mein blob, tree, aur commit rehte hain.
2. refs/heads/main sirf us commit ki id rakhta hai.
3. Naya branch files copy nahi karta.
4. Agli commit label ko nayi id pe move karti hai.

**Edges:** Tag bhi ref hai, lekin woh aksar ek hi commit pe rukta hai. Annotated tag alag object hota hai.
:::

5. HEAD, index, aur working tree mein kya farq hai?

:::answer
**Jawab:** HEAD last commit hai, index agla snapshot hai, working tree aapki files hain.

1. Editor mein jo dikhta hai woh working tree hai.
2. git add index ko update karta hai.
3. git commit index se tree banata hai.
4. Unstaged change working tree mein hai, index mein nahi.

**Edges:** Agar aap file save karo lekin add na karo, commit us change ko ignore karega.
:::

6. hash-object bina -w ke cat-file kyun fail ho sakta hai?

:::answer
**Jawab:** Bina -w ke Git id print karta hai aur object ko save nahi karta.

1. Id header plus bytes se compute hoti hai.
2. -w loose object ko .git/objects mein likhta hai.
3. cat-file sirf stored object padh sakta hai.
4. Isliye sample command -w use karti hai.

**Edges:** Aapko pehle se ek repository chahiye. Bilkul khali folder mein yeh commands tab tak fail hoti hain jab tak git init na ho.
:::

## Assignment

Ek temporary folder banao aur git init karo. Ek file mein hello likho, newline ke saath, aur git hash-object -w --stdin se uska blob id nikalo. Phir cat-file -t aur cat-file -p chalao. Alag file mein wahi bytes rakho aur dobara hash nikalo. Dono ids same honi chahiye. Phir ek character badal kar teesri id nikalo. Apne notes mein teen line likho: blob kya rakhta hai, tree naam kahan rakhti hai, aur branch object kyun nahi hai. Kisi company ka real repo clone karke uske private hashes yahan mat likho.

## Q&A

:::qa
Blob, tree, aur commit ko ek saath kaise samjhaoge?
---
Blob file ke bytes ka object hai. Naam uske andar nahi hota. Tree directory hai: har entry mode, naam, aur kisi blob ya doosri tree ki id rakhti hai. Root tree poore project ka top hai. Commit us root tree ko point karta hai, author aur message rakhta hai, aur parent commits ko point karta hai. Pehli commit ka parent nahi hota. Merge commit ke kai parents hote hain.

Jab content same rehta hai, id same rehti hai, isliye Git object ko dubara copy nahi karta. Naya commit aksar naye tree ke saath purane blobs ko reuse karta hai. Branch is chain ka object nahi hai. Branch ek label hai jo kisi commit id pe tikta hai aur agli commit pe move ho jaata hai.
:::

:::qa
Content addressing ka matlab kya hai?
---
Content addressing ka matlab hai ki object ka naam uske content se banta hai, kisi incrementing number se nahi. Git header aur bytes ko hash karta hai. Same input hamesha same id deta hai. Agar koi stored bytes badal de, id match nahi karegi, isliye corruption pakdi ja sakti hai. Folder layout .git/objects mein pehle do hex digits se banta hai.

Hash function detail hai. Purane repos SHA-1 use karte hain aur kuch naye SHA-256. Design dono mein same hai. hash-object bina -w ke sirf id batata hai. Object tab save hota hai jab -w ho ya koi commit use likhe. Pack files kai objects ko ek saath rakhte hain, lekin id nahi badalte.
:::

:::qa
Branch aur commit mein farq kya hai?
---
Commit ek object hai. Usme tree, parents, author, committer, aur message hota hai. Uski id content se banti hai aur badalti nahi. Branch ek ref hai, jaise refs/heads/main, jisme sirf current commit ki id likhi hoti hai. Naya branch us id ki copy hai, files ki copy nahi.

Jab aap commit karte ho, nayi commit object banti hai aur branch label us nayi id pe move hota hai. Purani commit tab bhi database mein rehti hai. HEAD aksar branch ka naam hota hai. Detached HEAD mein HEAD seedha commit id hold karta hai, isliye nayi commit kisi branch ko move nahi karti jab tak aap switch -c na karo.
:::

:::qa
Index kya store karta hai?
---
Index, ya staging area, agle commit ka snapshot hai. git add wahan blob ids aur paths update karta hai. git commit us index se tree banata hai. Working tree ki wo changes jo add nahi hui, commit mein nahi aati. Isliye status do hisse dikhata hai: staged aur unstaged.

Teen cheezein compare hoti hain. HEAD last commit hai. Index planned commit hai. Working tree editor wali files hain. git add -p ek file ke kuch hunks hi stage kar sakta hai. Yeh teen-tree picture batati hai ki save aur commit same step kyun nahi hain.
:::

:::qa
Pack file high level pe kya hai?
---
Loose object ek chhoti file hoti hai, ek object ke liye. Bahut saari loose files slow ho jaati hain. Pack file kai objects ko ek saath rakhti hai aur similar content ke liye deltas use kar sakti hai. git fetch aur git clone pack bhejte hain. Object ki id pack mein bhi wahi rehti hai.

git gc unreachable objects ko hata sakta hai, lekin reflog unhe kuch time tak reachable rakhta hai. Aapko pack ka binary format likhne ki zaroorat nahi. Interview mein itna kaafi hai ki storage shape badal sakta hai aur content address nahi badalta.
:::

:::qa
Detached HEAD pe commit karke switch karne se kya hota hai?
---
Detached HEAD ka matlab hai HEAD kisi branch ko point nahi kar raha, seedha ek commit ko kar raha hai. Wahan nayi commit ban sakti hai. Woh commit HEAD se to judi hai, lekin kisi branch ref se nahi. Jaise hi aap doosri branch pe switch karte ho, HEAD us branch pe chala jaata hai.

Nayi commit unreachable ho sakti hai. Reflog use abhi bhi dikha sakta hai, isliye turant delete nahi samajhna. git switch -c name us commit pe branch bana kar use bacha leta hai. History dekhne ke liye detached HEAD theek hai. Kaam save karna ho to pehle branch banao.
:::


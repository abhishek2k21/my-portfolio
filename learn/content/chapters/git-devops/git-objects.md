---
title: "Git Objects"
slug: git-objects
section: git-devops
description: "Git file ke bytes, folder ki listing, aur har save ko alag objects mein rakhta hai, aur id content se banti hai."
tags: ["git", "blob", "tree", "commit"]
code: none
template: concept
---

## Why it matters

`git commit` chalane se pehle yeh samajhna zaroori hai ki Git disk par kya likhta hai. Bina iske har save poori folder ki nayi copy lagti hai aur file rename karna mehnga lagta hai. Interviews mein teeno objects ke naam aur yeh poocha jaata hai ki branch khud ek object hai ya nahi. Asli kaam mein do log alag branches par ek hi file rakhte hain aur content match hone par Git un bytes ko dubara copy nahi karta—yeh chapter usi storage ko samjhata hai.

## Definition

Git ek content-addressed object store hai jahan har object ki ID kisi counter ke bajay uske andar ke bytes se banti hai. Ismein teen main objects hote hain: *blob* file ke raw bytes rakhta hai (naam nahi), *tree* folder ki listing hai jisme mode, naam, aur object ID hoti hai, aur *commit* ek root tree, parent commits, author, aur message ko jodta hai.

Kyunki ID poore object ka hash hoti hai, same bytes hamesha wahi ID dete hain—jaise `menu.txt` aur `notes.txt` dono mein `hello\n` ho to woh ek hi blob share karte hain.

## How it works

### Teen objects aur unka hash

Blob mein sirf file ka content hota hai, jo `.git/objects` mein compressed store hota hai. Yeh hash raw `sha1sum` nahi hota—Git hash nikalne se pehle `blob <size>\0` header jodta hai, isliye `git hash-object` aur raw checksum alag hote hain. Khali file ka bhi ek blob banta hai. Aap blob ko seedha edit nahi karte; working tree mein file badalne par Git naya blob tabhi likhta hai jab bytes badle hon.

Ek character badalne par naya blob banta hai, jabki sirf naam badalne par purana blob reuse hota hai aur sirf naya tree likha jaata hai. Kai tree entries ek hi blob ID rakh sakti hain, isliye duplicate content ki extra copy nahi banti.

Tree folder ka snapshot hai jo standard modes rakhta hai: regular file ke liye `100644`, executable ke liye `100755`, symlink ke liye `120000`, aur subfolder ke liye `040000` (jo ek nested tree ko point karta hai). Commit khud saari files ki list nahi rakhta, balki root tree ki ID rakhta hai, aur `git show` commit se tree aur phir blob tak pahunchta hai.

Har commit mein ek `tree` ID, zero ya zyada `parent` IDs (pehle commit mein koi parent nahi, merge commit mein do), author, committer, aur message hota hai. Jab koi aur change ko replay kare to author aur committer alag ho sakte hain, aur koi bhi field badalne par nayi commit ID banti hai kyunki Git objects immutable hote hain.

### Database aur reachability

Kyunki ID content se banti hai, Git objects ko hash se dhoondhta hai aur silent corruption turant pakad leta hai (default SHA-1, naye repos mein SHA-256). `.git/objects/ab/` pehle do hex digits ko folder banata hai. `git hash-object` bina `-w` ke sirf ID print karta hai, jabki `git cat-file -t` type aur `-p` content dikhata hai.

Naye commits pehle loose objects bante hain; zyada hone par Git unhein pack file mein daal kar similar bytes ko delta ke roop mein store karta hai (`clone` aur `fetch` packs bhejte hain aur IDs wahi rehti hain). `git gc` unreachable objects ko hata sakta hai jin tak koi ref nahi pahunch sakta, halanki reflog kuch waqt tak purani IDs ko bachaye rakhta hai.

### Ref, HEAD, aur index

Branch koi object nahi hai—`refs/heads/main` sirf ek chhoti file hai jisme commit hash likha hota hai. `git switch -c feature` files copy kiye bina naya ref likhta hai, aur tag bhi ek ref hai par woh ek commit par rukta hai jabki branch aage badhti hai. `HEAD` aam taur par `ref: refs/heads/main` par rehta hai taaki commit branch ko aage badhaye; `HEAD` ko seedha commit ID par le jaane se *detached HEAD* banta hai jahan naye commits kisi branch ko nahi hilate jab tak aap `git switch -c rescue` na chalayein. Naye `switch` aur `restore` commands ne purane `checkout` ki jagah li hai taaki galti se files overwrite na hon.

Working tree disk ki files hain, *index* agle commit ka snapshot hai, aur `HEAD` current commit hai. `git add` index ko update karta hai aur `git commit` working tree ke bajay index se tree banata hai, isliye unstaged changes commit mein nahi jaate. `refs/remotes/origin/main` `git fetch` se update hota hai, jabki local branch merge ya rebase par hi aage badhti hai. Same ID wale objects share hote hain, isliye nayi branch banana bilkul sasta hai.

| | Blob | Tree | Commit |
| --- | --- | --- | --- |
| Kya hai | File ke bytes, naam nahi | Folder ki listing | Ek save: tree, parents, author, message |
| Syntax | `git cat-file -t <id>` type blob | Mode, naam, aur id, jaise `100644` | `tree`, `parent`, phir message |
| Kab use karo | Content same hai ya nahi, yeh dekhna ho | Naam, rename, ya mode dekhna ho | History ka ek point dekhna ho |
| Speed ya memory | Same bytes ek hi object, pack delta se aur chhota | Chhoti listing, files khud nahi | Chhota metadata, files tree ke through |
| Common pitfall | Raw checksum ko Git id samajh lena | Naam blob ke andar dhundhna | Branch ko commit object samajh lena |

Content dekhna ho to blob choose karo, naam dekhna ho to tree, aur save ka point dekhna ho to commit, kyunki teeno alag sawal hain aur ek object teeno kaam nahi karta.

## Example

`~/demo` mein `git init` karo, taaki commands ek repo ke andar chalein. Pehli command `hello` aur newline ka blob likhti hai. `-w` object save karta hai. Bina `-w` ke `cat-file` object nahi dhoondhega.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

Doosri command current branch ka naam aur root tree dikhati hai. Hashes aapke repo mein alag honge. 

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

```output
main
100644 blob a1b2c3d4e5f60718293a4b5c6d7e8f9012345678    README.md
040000 tree 89abcdef0123456789abcdef0123456789abcdef    src
```

Pehli id wahi rehti hai jab bytes `hello` aur newline hon, kyunki hash content se banta hai. Doosri listing mode, type, id, aur naam dikhati hai. `README.md` blob hai. `src` tree hai. Branch ka naam `main` ref hai, object ki id nahi.

Khud try karo. Naam blob mein hai ya tree mein, aur `hash-object` bina `-w` ke `cat-file` kyun fail ho sakta hai?

:::answer
Naam tree entry mein hota hai. Blob sirf bytes rakhta hai. Bina `-w` ke Git id print karta hai aur object database mein likhta nahi, isliye `cat-file` use nahi dhoondhta. Pehle `git init` chahiye, phir `-w`.
:::

## Common mistakes

- Har commit pe poori file ki nayi copy maan lena. Naya blob tab banta hai jab bytes badle hon.
- `git hash-object` ko raw `sha1sum` samajhna. Git header aur null byte bhi hash karta hai.
- Branch ko object bolna. Branch ek ref hai jisme commit id likhi hoti hai.
- Working tree se seedha commit hona maan lena. Commit index ka snapshot likhta hai.
- Detached HEAD pe commit karke switch kar dena, aur rescue branch na banana.

## Summary

- **Blob.** File ke bytes ka object hai, naam nahi, aur same bytes ek hi id dete hain.
- **Tree.** Mode, naam, aur id ki listing hai, aur commit root tree ko point karta hai.
- **Id.** Header plus bytes ka hash hai, isliye silent edit id match nahi karne deti.
- **Ref.** Branch aur tag labels hain. HEAD aksar branch ko point karta hai, seedha commit ko nahi.
- **Index.** Agle commit ka snapshot hai. `git add` use bharta hai, aur commit wahi tree likhta hai.

Agle chapter Commits and History mein aap commit ke fields, log graph, diff range, aur local reflog padhoge.

## Practice

1. Do alag files ek blob kaise share kar sakti hain?

:::answer
Jab bytes byte-for-byte same hon, header ke saath hash same hota hai, isliye Git ek hi object store karta hai. Naam aur folder id ko change nahi karte. Newline bhi byte hai, isliye `hello` aur `hello` bina newline do blobs hain.
:::

2. HEAD, index, aur working tree mein kya farq hai?

:::answer
Working tree disk pe aapki files hain. Index agle commit ka planned snapshot hai, jise `git add` update karta hai. HEAD current commit hai, aksar current branch ke through. Jo change add nahi hua, woh commit mein nahi jaata.
:::

## Interview Q&A

:::qa
Blob, tree, aur commit ko ek saath kaise samjhaoge?
---
Blob file ke bytes ka object hai aur naam nahi rakhta. Tree directory listing hai: har entry mode, naam, aur kisi blob ya doosri tree ki id rakhti hai. Commit root tree ko point karta hai, author, committer, aur message rakhta hai, aur parent commits ko point karta hai. Pehli commit ka parent nahi hota. Same bytes same id dete hain, isliye naya commit purane blobs reuse kar sakta hai.
:::

:::qa
Content addressing ka matlab kya hai?
---
Object ka naam uske content se banta hai, kisi incrementing counter se nahi. Git header aur bytes ko hash karta hai, isliye same input hamesha same id deta hai. Stored bytes badle to id match nahi karegi. Default repos SHA-1 use karte hain aur kuch naye SHA-256. Pack files storage ka shape badalte hain, id nahi.
:::

:::qa
Branch aur commit mein farq kya hai?
---
Commit ek object hai. Uski id content se banti hai aur badalti nahi. Branch ek ref hai, jaise `refs/heads/main`, jisme sirf current commit ki id likhi hoti hai. Naya branch us id ka label hai, files ki copy nahi. Jab aap commit karte ho, naya commit object banta hai aur branch label nayi id pe move hota hai. Purana object database mein rehta hai.
:::

:::qa
Index kya store karta hai, aur commit use kaise padhta hai?
---
Index agle commit ka planned snapshot hai, jise staging area bhi kehte hain. `git add` index ko update karta hai. `git commit` working tree se seedha tree nahi banata. Woh index se tree likhta hai. Isliye unstaged change, jo sirf working tree mein hai, commit mein nahi jaata. `git status` HEAD, index, aur working tree ko compare karke staged aur unstaged dikhata hai.
:::

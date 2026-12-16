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

`git commit` dabane se pehle yeh pata hona chahiye ki Git disk pe kya likhta hai. Bina iske aap sochoge ki har save poori folder ki nayi copy hai, aur rename ya same file do jagah rakhna mehnga lagega. Interviewer teen objects ka naam aur yeh poochta hai ki branch object hai ya nahi. Asli job mein do log same file alag branches pe rakhte hain, aur Git un bytes ko dubara copy nahi karta jab content same ho. Yeh chapter wahi storage hai.

## Definition

Git content-addressed storage hai. Content-addressed ka matlab hai ki object ka naam uske andar ke bytes se banta hai, kisi badhte hue number se nahi. Teen objects is storage ke andar rehte hain. Blob file ke bytes hai, uska naam nahi. Tree ek folder ki listing hai: har entry mode, naam, aur kisi object ki id rakhti hai. Commit ek root tree ko point karta hai, author aur message rakhta hai, aur parent commits ko point karta hai.

Id us poore object ka hash hai. Same bytes hamesha same id dete hain. Chhota example: do files mein `hello` aur ek newline same ho, to dono ek hi blob share karti hain, chahe naam `menu.txt` ho ya `notes.txt`.

## How it works

### Teen objects aur unka hash

Blob sirf content hai. Git use `.git/objects` mein compress karke rakhta hai. Hash raw file ka `sha1sum` nahi hota. Git pehle header lagata hai: word `blob`, phir size, phir null byte, phir bytes. Us buffer ka hash id hai, isliye `git hash-object` aur raw checksum alag hain. Empty file ka bhi blob hota hai. Aap blob editor se nahi kholte. Working tree ki file badalti hai, aur naya object tab likhta hai jab bytes badle.

Ek character badla to naya blob banta hai. Sirf naam badla to blob reuse hota hai aur naya tree banta hai. Do tree entries ek hi blob id rakh sakti hain, isliye duplicate content poori extra copy nahi maangta.

Tree names ka snapshot hai. Regular file ka mode `100644` hai, executable ka `100755`, symlink ka `120000`, aur folder ka `040000`. Nested folder alag tree hai. Commit files ki list khud nahi rakhta. Woh root tree ki id rakhta hai. `git show` commit se tree, tree se blob, phir bytes tak jaata hai.

Commit mein `tree` line, zero ya zyada `parent` lines, author, committer, aur message hote hain. Pehli commit ka parent nahi hota. Do parents ka matlab merge commit hai. Author aur committer alag ho sakte hain, kyunki change likhne wala aur object record karne wala do log ho sakte hain. Koi field badli to id badli. Git purana object edit nahi karta.

### Database aur reachability

Id content se aati hai, isliye lookup usi id se hota hai. Bytes silently badle to id match nahi karti. Default repos SHA-1 use karte hain, kuch naye SHA-256. `.git/objects/ab/` pehle do hex digits ko directory banata hai. `hash-object` bina `-w` ke sirf id print karta hai. `cat-file -t` type batata hai aur `-p` pretty print. Yeh plumbing hai. status aur commit porcelain hain.

Nayi commit aksar pehle loose object hoti hai. Bahut loose objects dheeme hote hain, isliye Git pack banata hai aur similar bytes ko delta ki tarah rakh sakta hai. `clone` aur `fetch` pack bhejte hain. Id wahi rehti hai. `git gc` unreachable objects hata sakta hai. Reachable ka matlab kisi ref se parent chain chalte hue wahan pahunchna hai. Reflog kuch din tak purani id ko pakde rakhta hai. Exact din config pe depend karte hain.

### Ref, HEAD, aur index

Branch object nahi hai. `refs/heads/main` mein sirf commit hash hota hai. `git switch -c feature` naya ref likhta hai aur files copy nahi karta. `main` convention hai. Tag bhi ref hai, lekin aksar ek commit pe rukta hai, jabki branch aage badhti hai. HEAD normally `ref: refs/heads/main` hota hai. Commit branch ko nayi id pe move karti hai. Raw id pe HEAD detached hota hai, aur nayi commit kisi branch ko move nahi karti. `git switch -c rescue` us point pe branch bana deta hai. `switch` branch badalta hai aur `restore` files. Purana `checkout` dono karta tha, isliye log file overwrite kar dete the.

Working tree disk pe files hain. Index agle commit ka snapshot hai. HEAD current commit hai. `git add` index update karta hai. `git commit` index se tree banata hai, working tree se seedha nahi, isliye unstaged change commit mein nahi jaata. `refs/remotes/origin/main` local branch nahi hai. `git fetch` us label ko update karta hai. Local branch tab hilti hai jab aap merge ya rebase karo. Same id wale objects share hote hain, isliye naya branch sasta hai.

| | Blob | Tree | Commit |
| --- | --- | --- | --- |
| Kya hai | File ke bytes, naam nahi | Folder ki listing | Ek save: tree, parents, author, message |
| Syntax | `git cat-file -t <id>` type blob | Mode, naam, aur id, jaise `100644` | `tree`, `parent`, phir message |
| Kab use karo | Content same hai ya nahi, yeh dekhna ho | Naam, rename, ya mode dekhna ho | History ka ek point dekhna ho |
| Speed ya memory | Same bytes ek hi object, pack delta se aur chhota | Chhoti listing, files khud nahi | Chhota metadata, files tree ke through |
| Common pitfall | Raw checksum ko Git id samajh lena | Naam blob ke andar dhundhna | Branch ko commit object samajh lena |

Content dekhna ho to blob choose karo, naam dekhna ho to tree, aur save ka point dekhna ho to commit, kyunki teeno alag sawal hain aur ek object teeno kaam nahi karta.

## Example

`~/demo` mein `git init` karo, taaki commands ek repo ke andar chalein. Pehli command `hello` aur newline ka blob likhti hai. `-w` object save karta hai. Bina `-w` ke `cat-file` object nahi dhoondhega. Neeche ka text example output hai, live server nahi.

```bash blob-id.sh
printf 'hello\n' | git hash-object -w --stdin
git cat-file -t ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p ce013625030ba8dba906f756967f9e9ca394464a
```

Neeche ka text example output hai, live server nahi.

```output
ce013625030ba8dba906f756967f9e9ca394464a
blob
hello
```

Doosri command current branch ka naam aur root tree dikhati hai. Hashes aapke repo mein alag honge. Neeche ka text example output hai, live server nahi.

```bash show-tree.sh
git rev-parse --abbrev-ref HEAD
git cat-file -p 'HEAD^{tree}'
```

Neeche ka text example output hai, live server nahi.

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

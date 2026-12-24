---
title: "Commits and History"
slug: commits-history
section: git-devops
description: "Commit graph kaise padha jaata hai, do dots aur teen dots ka diff kya badalta hai, aur reflog local kyun rehta hai."
tags: ["git", "log", "diff", "reflog"]
code: none
template: concept
---

## Why it matters

Git history koi aam notebook nahi hai jahan sirf aakhri line matter karti hai—yeh commits ka ek directed graph hai jisme aap hamesha present se past ki taraf peeche chalte hain. Sirf `git log --oneline` yaad rakhne se author aur committer, do dots aur teen dots, aur reflog jaise sawal adhoore reh jaate hain. Asli kaam mein jab koi kahe ki purana code gayab ho gaya, to sabse pehla step us machine ka local reflog dekhna hota hai. Yeh chapter aapko wahi graph padhna sikhata hai.

## Definition

Commit history ek directed graph hai jahan har commit apne parent commits ko point karta hai, isliye `git log` hamesha present se past ki taraf chalta hai. Linear branch mein har commit ka ek parent hota hai, jabki merge commit ke do parents hote hain jahan do lines aapas mein judti hain.

Chhote example se samjhein: `HEAD~2` pehle parent ke pehle parent par jaata hai, jabki `HEAD^2` sirf merge commit par hota hai aur uske doosre parent ko dikhata hai—dono dikhne mein ek jaise lagte hain par kaam bilkul alag hai.

## How it works

### Commit ke andar kya likha hai

`git cat-file -p HEAD` commit ko text roop mein dikhata hai: sabse pehle `tree`, phir `parent` lines, phir author aur committer (naam, email, aur timestamp), ek khali line, aur phir commit message. Disk par yeh object compressed rehta hai. Pehle commit ka koi parent nahi hota, aur aam kaam mein ek ya do parents hi hote hain.

Message mein hamesha *kyun* likhein—diff pehle hi dikha deta hai ki *kya* badla, par *kyun* baad mein bhool jaata hai. Subject chhota rakhein taaki `git log` use kaate nahi, zaroorat ho to body mein ticket ID daalein, aur kabhi private customer data na likhein. Kyunki message commit hash ka hissa hota hai, reword karne par commit ID badal jaati hai.

Aksar author aur committer ek hi insaan hote hain, par jab koi commit ko replay ya cherry-pick karta hai to original author wahi rehta hai aur naya object record karne wala committer ban jaata hai—dono ki dates bhi alag ho sakti hain. `git log` default mein author date dikhata hai jabki `git log --pretty=fuller` dono dates dikhata hai; email `user.name` aur `user.email` (jaise `dev@example.com`) se aata hai aur galat email badalne ke liye history rewrite karni padti hai.

### Log, show, aur blame

`git log --oneline --graph --decorate -5` paanch commits ko chhote roop mein dikhata hai, jahan `--graph` parent relation ko ASCII mein draw karta hai aur `--decorate` `HEAD`, branch, aur tag labels chipkata hai. Full diff ke liye `git log -p`, kisi ek file ke liye `git log -- path`, aur renames ke paar purani history dekhne ke liye `--follow` lagayein.

`git show HEAD` message aur diff dikhata hai, jabki `git show HEAD:path` working tree ko chhue bina us commit ki tree se file padhta hai. Review checklist ke liye `git show --stat --oneline -1` aur `--name-only` badhiya hain; merge commit par har parent ke against alag diff dekhne ke liye `git show -m` chalayein.

`git blame path` har line ke saamne woh commit dikhata hai jisne us line ko aakhri baar chhua tha (yeh zaroori nahi ki idea usi ne socha ho, aur move/copy par blame adhoora ho sakta hai). Kisi string ka count kab badla yeh dhoondhne ke liye `git log -S 'functionName'` (pickaxe) ya regex ke liye `-G` use karein. Debugging mein pehle graph, phir stat, phir patch, aur aakhir mein ek line ke liye blame dekhein.

### Range, tilde, aur reflog

`git diff A B` aur `git diff A..B` dono `A` ki tree se `B` ki tree tak ka seedha diff nikalte hain. Wahin `git diff A...B` (teen dots) pehle `merge-base(A, B)`—yaani sabse recent common ancestor—dhundhta hai aur us base se `B` tak diff karta hai. Review diffs mein teen dots use hote hain taaki `main` ki purani history dikhaye bina sirf feature ka kaam dikhe; `git merge-base A B` us ancestor ki ID print karta hai.

`HEAD~1` aur `HEAD^1` dono pehle parent ko dikhate hain kyunki tilde first-parent chain par chalta hai, jabki `HEAD^2` doosre parent ko maangta hai aur normal commit par error deta hai. Isi tarah `git log --first-parent` side branch ke chhote commits chhupa kar sirf main release line dikhata hai, jabki `git log A..B` un commits ka set deta hai jo `B` se reachable hain par `A` se nahi.

`git reflog` aapke `HEAD` ke har move (`commit`, `switch`, `reset`) ki local diary hai. Galat reset ke baad `git switch -c rescue HEAD@{1}` se aap wapas us point par branch bana sakte hain—bas yaad rakhein ki reflog sirf usi machine par rehta hai (`git clone` ise copy nahi karta) aur purani entries kuch waqt baad expire ho kar `git gc` mein hat sakti hain.

`git reset --soft` sirf branch pointer hilata hai aur files staged rehti hain; default `--mixed` pointer aur index ko move kar ke working tree chhod deta hai; jabki `--hard` teeno ko reset kar deta hai aur uncommitted kaam ko overwrite kar sakta hai jise reflog bhi nahi bacha sakta. Sirf file undo karne ke liye `git restore -- path` chalayein.

| | Do dots `A..B` | Teen dots `A...B` |
| --- | --- | --- |
| Kya hai | A ki tree se B ki tree tak seedha patch | Merge-base se B tak ka patch |
| Syntax | `git diff A..B` | `git diff A...B` |
| Kab use karo | Do endpoints ka farq chahiye | Review mein sirf ek side ka kaam chahiye |
| Speed ya memory | Dono taraf ke changes ek patch mein aa sakte hain | Sirf B side, isliye patch chhota rehta hai |
| Common pitfall | Review mein target ki history bhi dikh jaati hai | Ek dot kam likh dena aur matlab badal jaana |

Review ke time teen dots choose karo, kyunki woh feature side dikhate hain aur target branch ki purani history ko dobara patch mein nahi laate.

## Example

`~/demo` ek local repo hai jisme `main` aur `feature/menu` hon. Hashes aapke repo mein alag honge.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Teen dots merge-base se feature tak diff karte hain. 

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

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

Graph parent lines dikhata hai. Stat ek file aur ek insertion batata hai. Teen-dot diff sirf `dal` wali line dikhata hai, `main` ki purani history nahi.

Khud try karo. `HEAD~1` aur `HEAD^2` same kab hote hain, aur reflog doosre laptop pe kyun nahi milta?

:::answer
`HEAD~1` aur `HEAD^1` pehli parent hain, isliye same hain. `HEAD^2` doosri parent hai, isliye woh same nahi. Reflog us machine ki diary hai. `git clone` use copy nahi karta.
:::

## Common mistakes

- `git log A..B` ko `git diff A..B` samajhna. Log commits choose karta hai, diff trees compare karta hai.
- Teen dots ko do dots ki tarah padhna. Ek extra dot merge-base se compare karta hai.
- Author date ko committer date samajhna. Replay pe dono alag ho sakte hain.
- Reflog ko remote pe maujood maan lena. Woh sirf us machine pe hai jisne HEAD move kiya.
- `git reset --hard` se uncommitted edit bhi gayab ho sakta hai, aur reflog use nahi bachata.

## Summary

- **Graph.** Har commit parents ko point karti hai, aur `git log` present se past ki taraf chalta hai.
- **Fields.** Tree, parents, author, committer, aur message id ka hissa hain, isliye email rewrite maangti hai.
- **Log.** `--graph` relation dikhata hai, `--stat` files, aur blame sirf last touch batata hai.
- **Dots.** Do dots endpoints compare karte hain. Teen dots merge-base se ek side tak jaate hain.
- **Reflog.** Local diary hai. `--soft` pointer hilata hai, `--hard` uncommitted kaam bhi overwrite kar sakta hai.

Agle chapter Branching and Merging mein aap branch label, fast-forward, aur three-way merge padhoge.

## Practice

1. `git diff main feature/menu` aur `git diff main...feature/menu` mein kya farq hai?

:::answer
Do dots, ya bina dots ke diff, `main` ki tree se feature ki tree tak seedha patch hai. Teen dots pehle merge-base nikalte hain aur base se feature tak diff karte hain. Review mein teen dots isliye chahiye kyunki target ki purani history patch mein nahi aati.
:::

2. Galat `git reset` ke baad purani commit kahan se milti hai?

:::answer
`git reflog` HEAD ki pichhli position `HEAD@{1}` dikhata hai. `git switch -c rescue HEAD@{1}` us point pe branch bana deta hai. Yeh sirf us machine pe hai. `--hard` se jo edit kabhi commit nahi hua, woh reflog mein nahi milta.
:::

## Interview Q&A

:::qa
Author aur committer alag kyun ho sakte hain?
---
Author woh hai jisne change likha, aur committer woh hai jisne commit object record kiya. Aap khud commit karo to dono same hote hain. Jab koi aur us change ko dubara record kare, author purana reh sakta hai aur committer naya ban jaata hai. Dates bhi do hoti hain. `git log` default author date dikhata hai, aur `--pretty=fuller` dono dikhata hai.
:::

:::qa
`HEAD~2` aur `HEAD^2` mein kya farq hai?
---
Tilde first-parent chain pe chalti hai, isliye `HEAD~2` pehli parent ki pehli parent hai. `HEAD^1` bhi pehli parent hai, isliye `HEAD~1` aur `HEAD^1` same hain. `HEAD^2` doosri parent hai, aur woh tabhi exist karti hai jab commit merge ho. Normal commit pe Git error deta hai kyunki doosri parent hai hi nahi. `git log --first-parent` sirf pehli parent ki line dikhata hai.
:::

:::qa
Reflog remote pe kyun nahi hota?
---
Reflog us machine ki diary hai jahan HEAD move hua: commit, switch, ya reset. `HEAD@{1}` pichhli position hai. `git clone` yeh diary copy nahi karta, isliye doosre laptop pe wahi lines nahi milti. Purani entries expire hoti hain, phir unreachable commit `gc` se hat sakti hai. Published history ko rewrite karna isliye mehnga hai, kyunki recovery sirf us machine pe hai jisne move kiya.
:::

:::qa
`git reset` ke teen modes kya karte hain?
---
`--soft` sirf branch pointer ko move karta hai. Index aur working tree waise hi rehte hain, isliye changes staged reh jaate hain. Mixed, jo default hai, pointer aur index ko us commit pe le jaata hai aur files rehne deta hai. `--hard` teeno ko us commit jaisa bana deta hai. Jo kaam commit nahi hua, hard reset use hata sakta hai. File wapas lane ke liye `git restore` pointer ko move nahi karta.
:::

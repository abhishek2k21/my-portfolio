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

History last line ki notebook nahi hai. Git commits ka directed graph hai, aur aap hamesha ab se peeche ki taraf chalte ho. Sirf `git log --oneline` yaad ho to author aur committer, do dots aur teen dots, aur reflog ka jawab adhoora rehta hai. Asli job mein koi kahega ki purana code gayab ho gaya, aur pehla step us machine ka reflog dekhna hai. Yeh chapter wahi graph padhna sikhata hai.

## Definition

Commit history ek directed graph hai. Har commit apni parent commits ko point karti hai, isliye walk hamesha present se past ki taraf jaata hai. `git log` us graph ko chalta hai. Linear line mein har commit ka ek parent hota hai. Merge commit ke do parents hote hain, isliye graph wahan do lines ko ek node pe milata hai.

Chhota example: `HEAD~2` pehli parent ki pehli parent hai. `HEAD^2` sirf tab maujood hai jab current commit merge ho, aur woh doosri parent hai. Dono likhne mein milte hain, kaam alag hai.

## How it works

### Commit ke andar kya likha hai

`git cat-file -p HEAD` commit ko text ki tarah dikhata hai. Pehli line `tree` hoti hai, phir `parent` lines, phir author aur committer naam, email, aur timestamp ke saath. Khali line ke baad message aata hai. Yeh pretty view hai. Disk pe object compressed rehta hai. Pehli commit mein parent line hoti hi nahi. Teesra parent bhi possible hai, jaise octopus merge, lekin roz ki life mein do parents kaafi hain.

Achha message batata hai kyun. Kya to diff khud dikha deta hai. Kyun baad mein yaad nahi rehta, isliye subject chhota rakho, taaki `log` mein kata na dikhe. Body mein ticket id ho sakti hai jab team use karti hai. Private customer data message mein mat likho. Message commit object ka hissa hai, isliye reword se id badal jaati hai.

Zyada tar commits mein author aur committer same insaan hote hain. Jab koi aur us object ko dubara record kare, author purana reh sakta hai aur committer naya ban jaata hai. Author date aur committer date bhi alag ho sakti hain. `git log` default author date dikhata hai, isliye order kabhi ajeeb lagta hai. `git log --pretty=fuller` dono dates dikhata hai. Email `user.name` aur `user.email` se aata hai. Galat email object ke andar hai, isliye rewrite ke bina theek nahi hoti. Sample mein `dev@example.com` use karo. `example.com` documentation domain hai.

### Log, show, aur blame

`git log --oneline --graph --decorate -5` paanch commits ko chhota dikhata hai. `--oneline` ek line hai. `--graph` parent relation ASCII se dikhata hai. `--decorate` HEAD, branch, aur tag ke naam chipkata hai. `-5` count hai, date nahi. `git log -p` poora diff dikhata hai. `git log -- path` sirf us path ko chhune wali commits dikhata hai. Rename ke liye `--follow` alag flag hai, warna purana naam us list se gir sakta hai.

`git show HEAD` message aur diff dikhata hai. `git show HEAD:path` us commit ki tree se file nikalta hai, working tree ko badle bina. `git show --stat --oneline -1` pehle yeh batata hai kaun si files chhui hain. `--name-only` review checklist ke liye kaafi hota hai. Yeh counts Git ke diff numbers hain, kisi product ka metric nahi. Merge commit pe `git show` combined diff dikha sakta hai. `git show -m` har parent ke against alag diff dikhata hai.

`git blame path` har line ke saath last commit dikhata hai. Woh yeh nahi kehta ki idea pehli baar kisne socha. Woh sirf yeh kehta hai ki line last kis commit ne chhui. Move aur copy pe blame adhoora ho sakta hai. `git log -S 'functionName'` pickaxe hai: woh commits jisme us string ke count badla. `-G` regex se patch search karta hai. Order yeh rakho: pehle graph, phir stat, phir patch, phir blame jab ek line chahiye.

### Range, tilde, aur reflog

`git diff A B` aur `git diff A..B` seedha A ki tree se B ki tree tak ka patch hain. Beech ki journey matter nahi karti. `git diff A...B` teen dots pehle `merge-base(A, B)` nikalta hai, woh sabse recent commit jo dono ki ancestor hai, phir base se B tak diff karta hai. Review ka diff aksar yahi hota hai: target ki purani history dobara dikhaye bina feature ka kaam. `git merge-base A B` woh base print karta hai. Ek extra dot matlab badal deta hai.

`HEAD~1` aur `HEAD^1` pehli parent hain, isliye same hain. Tilde first-parent chain pe chalti hai. `HEAD^2` doosri parent hai, aur normal commit pe Git error deta hai kyunki doosri parent hai hi nahi. `git log --first-parent` side branch ki chhoti commits chhupa kar release line dikhata hai. `git log A..B` woh commits hain jo B se reachable hain aur A se nahi. Yeh set hai, tree diff nahi. Dono commands mein dots dikhte hain, kaam alag hai.

`git reflog` HEAD ke moves dikhata hai: commit, switch, reset. `HEAD@{1}` pichhli position hai. Galat reset ke baad `git switch -c rescue HEAD@{1}` us point pe branch bana deta hai. Yeh diary local hai. `git clone` reflog copy nahi karta. Doosre laptop pe wahi lines nahi milengi. Purani entries expire hoti hain, aksar kuch hafte ya mahine, phir unreachable commit `gc` se hat sakti hai. Number ko law mat banao.

`git reset --soft` sirf branch pointer move karta hai, index aur files staged rehte hain. Default mixed pointer aur index ko us commit pe le jaata hai, working tree chhod deta hai. `--hard` teeno ko us commit jaisa bana deta hai. Jo kaam kabhi commit hi nahi hua, hard reset use overwrite kar sakta hai, aur reflog us unsaved edit ko nahi bachata. Roz ki file undo ke liye `git restore -- path` pointer ko move nahi karta.

| | Do dots `A..B` | Teen dots `A...B` |
| --- | --- | --- |
| Kya hai | A ki tree se B ki tree tak seedha patch | Merge-base se B tak ka patch |
| Syntax | `git diff A..B` | `git diff A...B` |
| Kab use karo | Do endpoints ka farq chahiye | Review mein sirf ek side ka kaam chahiye |
| Speed ya memory | Dono taraf ke changes ek patch mein aa sakte hain | Sirf B side, isliye patch chhota rehta hai |
| Common pitfall | Review mein target ki history bhi dikh jaati hai | Ek dot kam likh dena aur matlab badal jaana |

Review ke time teen dots choose karo, kyunki woh feature side dikhate hain aur target branch ki purani history ko dobara patch mein nahi laate.

## Example

`~/demo` ek local repo hai jisme `main` aur `feature/menu` hon. Hashes aapke repo mein alag honge. Neeche ka text example output hai, live server nahi.

```bash read-log.sh
git log --oneline --graph --decorate -5
git show --stat --oneline -1
```

Neeche ka text example output hai, live server nahi.

```output
* a1b2c3d (HEAD -> main) Add menu cache
* d4e5f6a Fix empty cart
* c7d8e9f Start order service
a1b2c3d Add menu cache
 menu.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Teen dots merge-base se feature tak diff karte hain. Neeche ka text example output hai, live server nahi.

```bash diff-range.sh
git merge-base main feature/menu
git diff main...feature/menu
```

Neeche ka text example output hai, live server nahi.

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

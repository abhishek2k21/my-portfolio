---
title: "Merge Conflicts"
slug: merge-conflicts
section: git-devops
description: "Conflict ka matlab Git ne guess karne se mana kar diya, markers teen hain, aur git add hi path ko resolved mark karta hai."
tags: ["git", "conflict", "merge", "rebase"]
code: none
template: concept
---

## Why it matters

Conflict ka matlab yeh nahi ki Git toot gaya—iska matlab hai ki dono branches ne ek hi hisse ko alag tareeke se badla aur Git khud guess kar ke final text nahi chunega. Agar aapne conflict markers commit mein chhod diye, to Git unhein normal text maan kar seedha production tak bhej sakta hai. Asli kaam mein jab do log ek hi file badalte hain, to review tabhi aage badhta hai jab resolved file dono changes ka sahi matlab rakhe—yeh chapter usi rukawat aur uske hal ko samjhata hai.

## Definition

*Merge conflict* tab hota hai jab Git bina guess kiye do diffs ko jod nahi paata, jisse woh file mein teen marker lines chhod deta hai aur index mein us path ko teen temporary stages par rakhta hai. `<<<<<<<` pehli side shuru karta hai, `=======` dono ko alag karta hai, aur `>>>>>>>` doosri side khatam karta hai; final file se teeno markers hata kar `git add` chalana zaroori hai (sirf file save karna kaafi nahi).

Chhote example se samjhein: `main` par `rice` hai aur `feature/menu` ne usi line ko `dal` kar diya, to Git dono dikhata hai taaki aap `rice`, `dal`, ya dono rakh kar markers hatayein aur `git add` karein.

## How it works

### Markers aur index ki stages

Har conflict block `<<<<<<< HEAD` (ya branch naam) se shuru hota hai, phir current side ka text, phir `=======`, phir doosri side ka text, aur aakhir mein `>>>>>>> feature/menu`. Kyunki operation ke hisaab se `HEAD` badalta hai, isliye labels dhyan se padhein. Ek file mein kai blocks ho sakte hain, aur editor ke Current/Incoming/Both buttons dabane se pehle code padh lein kyunki sahi jawab aksar dono ka mix hota hai.

Markers ko chhod dena ek common galti hai kyunki Git unhein valid file maan kar commit kar deta hai—commit karne se pehle `git diff --check` chalayein taaki koi bacha hua marker pakda jaaye.

Conflict ke dauran index us path ki teen stages rakhta hai: stage `1` common base hai, stage `2` *ours* hai, aur stage `3` *theirs* hai (jinhein `git ls-files -u` ya `git show :1:menu.txt`, `:2:`, `:3:` se dekh sakte hain). Final text likh kar `git add` karne par Git teeno stages ko hata kar normal stage `0` par le aata hai—yahi resolved hone ka matlab hai. Generated files ke liye `git checkout --ours -- menu.txt` ya `--theirs` poori file ek side se bhar sakta hai (baad mein `git add` zaroori hai), par source code ko blindly overwrite na karein.

### Ours merge pe seedha hai, rebase pe ulta

Jab aap `git switch main` ke baad `git merge feature/menu` chalate hain, to `HEAD` `main` hota hai: upar wala hissa `main` (`--ours`) hai aur neeche wala feature (`--theirs`). Yeh mat maanein ki `--ours` hamesha `main` hi hota hai—agar aap feature par khade ho kar `main` merge karein to `--ours` feature ban jaayega, isliye hamesha feature ko `main` mein merge karein.

Feature branch par `git rebase origin/main` chalate waqt yeh roles ulte ho jaate hain. Git andar se `origin/main` checkout kar ke aapki commits ko ek-ek kar ke us par cherry-pick karta hai, isliye `--ours` `origin/main` hota hai aur `--theirs` aapki apni commit. Aise mein `--ours` chalane se aapka apna kaam udd jaayega—isliye labels padh kar file ko manually edit karein.

### Continue, aur jo line conflict nahi

`git status` batata hai ki kaun sa operation ruka hai: merge mein koi unmerged path na bachne par `git merge --continue` (ya `git commit`) chalayein, jabki rebase mein agla patch lagane ke liye `git rebase --continue` chalayein (rebase ke beech mein seedha `git commit` na chalayein). File delete karni ho to `git rm path` use karein.

Har conflict mein `<<<<<<<` markers nahi hote: *modify/delete* conflict mein `deleted by us` ya `deleted by them` dikhta hai, binary files mein markers nahi aate aur aapko poori file chun-ni padti hai, aur rename/rename, directory, ya mode conflicts mein bhi index ko stage `0` par laana padta hai.

Resolve karne ke baad `git diff --check` aur tests chalayein, phir `git status` dekhein. Shuru ki state par lautne ke liye `git merge --abort` ya `git rebase --abort` chalayein (agar mehnat se edit kiya ho to pehle copy bacha lein), aur branches chhoti rakhein taaki conflicts kam aayein.

| | Merge on `main` | Rebase onto `origin/main` |
| --- | --- | --- |
| Kya hai | Dono branches ka ek combine | Har commit ka alag replay |
| Syntax | `git merge --continue` ya `git commit` | `git rebase --continue` |
| Kab use karo | Ours `main` hai, theirs feature | Ours onto branch hai, theirs aapki commit |
| Speed ya memory | Ek stop, ek combined tree | Har commit pe alag stop ho sakta hai |
| Common pitfall | Ours ko hamesha `main` maan lena | `--ours` se apna kaam phenk dena |

Source file mein markers padh kar final text likho, `--ours` tabhi choose karo jab poori file ek side ki ho, kyunki rebase pe ours aapki feature nahi hoti.

## Example

`~/demo` mein `main` pe merge adhoora hai aur `menu.txt` unmerged hai. `UU` ka matlab dono ne file badli.

```bash see-conflict.sh
git status --short
git diff --check
```

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

Markers hata chuke ho. `add` stage 0 likhta hai. 

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

```output
[main 9f8e7d6] Merge branch 'feature/menu'
```

Pehla output unmerged path aur leftover marker dikhata hai. Doosra tab aata hai jab koi unmerged path na bache aur merge commit ban jaaye. Rebase ho to continue command alag hai.

Khud try karo. File save karne ke baad bhi status unmerged kyun rehta hai, aur rebase pe theirs kaun hai?

:::answer
Save working tree badalta hai. Index ki stages tab hat-ti hain jab `git add` stage 0 likhe. Rebase pe theirs aapki commit hai, kyunki Git onto branch ko current maan kar patch lagata hai.
:::

## Common mistakes

- Teen marker lines commit mein chhod dena. Git unhe valid text maan leta hai.
- Sirf save karke continue karna. Bina `git add` ke path unmerged rehti hai.
- Ours ko hamesha `main` maan lena. Rebase pe ours onto branch hai.
- `--ours` se poori source file replace kar dena jab jawab dono sides ka mix ho.
- `<<<<<<<` na dikhe to conflict nahi maan lena. Delete, rename, aur binary bhi unmerged hote hain.

## Summary

- **Markers.** `<<<<<<<`, `=======`, aur `>>>>>>>` final file mein nahi rehne chahiye.
- **Stages.** Stage 1 base hai, 2 ours, 3 theirs. `git add` stage 0 likh kar unhe hatata hai.
- **Merge.** `main` pe merge ho to ours `main` hai aur theirs feature.
- **Rebase.** Ours onto branch hai aur theirs aapki commit. Labels padho, assume mat karo.
- **Check.** `git diff --check` markers dikhata hai. Abort shuru wali tip pe lautata hai.

Agle chapter Pull Requests mein aap host pe review, checks, aur teen merge styles padhoge.

## Practice

1. `git add` conflict mein kya badalta hai jo file save nahi badalta?

:::answer
Save working tree ki file likhta hai. Index ab bhi stage 1, 2, aur 3 rakh sakta hai, isliye status unmerged dikhata hai. `git add` final text ko stage 0 ki normal entry bana deta hai aur un stages ko hata deta hai. Continue tabhi chalti hai jab koi unmerged path na bache.
:::

2. Modify/delete conflict mein markers kyun nahi dikhte?

:::answer
Ek side ne file badli aur doosri ne naam hata diya. Lines ka overlap nahi, path ka conflict hai. Status `deleted by us` ya `deleted by them` likhta hai. Kaam rakhna ho to `git add`, hataana ho to `git rm`. Binary file pe bhi markers nahi aate, kyunki Git lines tod nahi sakta.
:::

## Interview Q&A

:::qa
Conflict ka matlab kya hai, aur markers kaun se hain?
---
Conflict ka matlab hai dono sides ne same region alag tarike se badla, aur Git final text guess nahi karta. `<<<<<<<` pehli side shuru karta hai, `=======` beech hai, aur `>>>>>>>` doosri side khatam karta hai. In teeno lines ko commit se pehle hatao. `git diff --check` leftover markers dikhata hai. Git markers ke saath bhi commit bana leta hai, isliye check aapki zimmedari hai.
:::

:::qa
Index ki teen stages kya rakhti hain?
---
Stage 1 merge-base hai, stage 2 ours, aur stage 3 theirs. `git ls-files -u` unhe dikhata hai. `git show :1:menu.txt` base dikhata hai. Working tree markers wali file padhne ke liye hai. `git add` final bytes ko stage 0 pe likhta hai aur upar ki stages hata deta hai. Bina add ke Git path ko unmerged maanta hai, chahe aapne file save kar li ho.
:::

:::qa
Merge aur rebase mein ours aur theirs kyun ulat jaate hain?
---
`main` pe `git merge feature/menu` chalao to ours `main` hai aur theirs feature. Rebase pe Git pehle onto branch checkout karta hai aur aapki commit ko cherry-pick karta hai. Current side onto branch hai, isliye `--ours` `origin/main` hai aur `--theirs` aapki commit. Apni line ko ours maan kar checkout karoge to apna kaam phenk doge. Labels padho, aur source file mein mix khud likho.
:::

:::qa
Line markers ke bina conflict kaise hota hai?
---
Modify/delete mein ek side ne file badli aur doosri ne hatayi. Rename/rename mein dono ne alag naam de diya. Binary file mein lines nahi hoti, isliye markers nahi bante. Directory conflict tab hota hai jab ek naam file bhi ho aur folder bhi. Status ki unmerged list sach hai. Resolution `git add` ya `git rm` se index ko stage 0 pe laana hai, phir sahi continue.
:::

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

Conflict ka matlab Git toot gaya, yeh nahi hai. Matlab dono branches ne same region alag tarike se badla, aur Git akela final text nahi chunna chahta. Markers commit mein reh jaayen to woh text production tak ja sakta hai, kyunki Git un characters ko valid file maan leta hai. Asli job mein do log ek hi file chhu te hain, aur review tabhi aage badhti hai jab final text dono changes ka matlab rakhe. Yeh chapter wahi rukna aur aage badhna hai.

## Definition

Conflict tab hota hai jab Git do diffs ko bina guess ke jod nahi sakta. Woh file mein teen markers chhod deta hai aur index mein us path ko teen stages pe rakhata hai. `<<<<<<<` pehli side shuru karta hai, `=======` beech hai, aur `>>>>>>>` doosri side khatam karta hai. In teeno lines ko final file mein rehna nahi chahiye. `git add` resolved file ko normal stage pe laata hai. Sirf save karna kaafi nahi.

Chhota example: `main` pe `rice` hai aur `feature/menu` ne usi line ko `dal` kar diya. Git dono text dikhata hai. Aap `rice`, `dal`, ya dono rakhte ho, markers hataate ho, phir add karte ho.

## How it works

### Markers aur index ki stages

Ek block pehli line `<<<<<<< HEAD` ya branch naam se shuru hota hai. Uske baad current side ka text, phir `=======`, phir doosri side, phir `>>>>>>> feature/menu`. HEAD ka matlab operation pe badalta hai, isliye label padho. Kai blocks ek file mein ho sakte hain. Har block alag resolve hota hai. Editor ke buttons current, incoming, aur both dikhate hain. Button se pehle code padho, kyunki mix hi sahi jawab ho sakta hai.

Markers ko comment samajh kar chhod dena common bug hai. `git diff --check` leftover markers dikhata hai. Commit se pehle use chalao. Git aapko markers ke saath commit karne se nahi rokta. Woh commit valid object hai. Tests aur aankhen markers pakadte hain, Git ka commit command nahi. Product rule batata hai ki `rice` aur `dal` dono rehne chahiye ya ek. Git sirf text jodta hai.

Conflict ke time index us path ko ek normal entry ki tarah nahi rakhta. Stage 1 base hai, stage 2 ours, stage 3 theirs. `git ls-files -u` unmerged entries dikhata hai. Working tree mein markers wali file padhne ke liye hai. Final text likh kar `git add` karo. Git use stage 0 pe normal entry bana deta hai aur upar ki stages hata deta hai. Yahi resolved ka matlab hai. `git show :1:menu.txt` base hai, `:2:` ours, `:3:` theirs. Base dekh kar pata chalta hai ki line add hui thi ya delete.

`git checkout --ours -- menu.txt` working tree ko stage 2 se bharta hai. `--theirs` stage 3 se. Uske baad bhi `git add` chahiye. Yeh tab theek hai jab poori file ek side ki honi chahiye, jaise generated file. Source mein aksar mix chahiye, isliye poori file mat phenko.

### Ours merge pe seedha hai, rebase pe ulta

`git switch main` ke baad `git merge feature/menu`. Is merge mein HEAD `main` hai. Marker ke upar wala hissa `main` hai, neeche wala feature. `--ours` `main` rakhega. `--theirs` feature rakhega. Feature pe khade hokar `main` ko merge karo to ours feature ban jaata hai, aur first parent bhi feature. Log often yeh maante hain ki ours hamesha `main` hai. Woh galat hai. Ours current checkout hai, operation ke hisaab se. Team rule yeh rakho ki feature `main` mein merge hoti hai, isliye conflict `main` pe hota hai.

`git rebase origin/main` feature branch pe chalao. Git internally onto branch checkout karta hai aur aapki har commit ko cherry-pick karta hai. Cherry-pick mein current side woh hai jiske upar patch lag raha hai. Isliye `--ours` `origin/main` hai aur `--theirs` aapki commit hai. `--ours` isliye chalaoge kyunki yeh meri branch hai, to aap apna kaam phenk doge. Marker ke labels padho. `feature/menu` wala hissa aapka hai, chahe command use theirs kahe. Source file kholo, dono blocks padho, final text likho.

### Continue, aur jo line conflict nahi

`git status` operation ka naam likhta hai. Merging ho to `git merge --continue` ya `git commit`, jab koi unmerged path na bache. Merge commit ke do parents rehte hain. Rebasing ho to `git rebase --continue`, jo agla patch lagata hai. Galat continue fail hoti hai. Beech mein khali `git commit` rebase ke andar extra commit bana sakta hai. File delete karni ho to `git rm path`. Modify/delete conflict mein ek side ne file badli aur doosri ne hatayi. Status `deleted by us` ya `deleted by them` likh sakta hai. Us aur them wahi ours aur theirs hain.

Binary file mein lines nahi hoti, isliye markers nahi aate. Git poori file unmerged chhod deta hai. Aap ek side choose karke add karte ho. Rename/rename mein dono ne alag naam de diya. Aap naam choose karte ho. Directory conflict tab hota hai jab ek side ne folder banaya aur doosri ne usi naam ki file. Mode change bhi conflict hai, kyunki executable bit tree entry mein hota hai. Resolution hamesha index ko stage 0 pe laana hai. Sirf file khol kar yeh mat maan lena ki conflict nahi, kyunki `<<<<<<<` nahi dikha.

Resolution ke baad `git diff --check`, phir test ya aankhon se padho, phir `git status`. Koi unmerged path nahi honi chahiye. `git merge --abort` ya `git rebase --abort` shuru wali state pe lautata hai. Abort se pehle resolved text copy kar lo agar mehnat lagi ho. Do operations ek saath mat chalao. Lambi branch roz base se door rahe to same files badalne ka chance badh jaata hai. Chhota farq resolve karna aasan hai. Ek giant file conflicts ko invite karti hai.

| | Merge on `main` | Rebase onto `origin/main` |
| --- | --- | --- |
| Kya hai | Dono branches ka ek combine | Har commit ka alag replay |
| Syntax | `git merge --continue` ya `git commit` | `git rebase --continue` |
| Kab use karo | Ours `main` hai, theirs feature | Ours onto branch hai, theirs aapki commit |
| Speed ya memory | Ek stop, ek combined tree | Har commit pe alag stop ho sakta hai |
| Common pitfall | Ours ko hamesha `main` maan lena | `--ours` se apna kaam phenk dena |

Source file mein markers padh kar final text likho, `--ours` tabhi choose karo jab poori file ek side ki ho, kyunki rebase pe ours aapki feature nahi hoti.

## Example

`~/demo` mein `main` pe merge adhoora hai aur `menu.txt` unmerged hai. `UU` ka matlab dono ne file badli. Neeche ka text example output hai, live server nahi.

```bash see-conflict.sh
git status --short
git diff --check
```

Neeche ka text example output hai, live server nahi.

```output
UU menu.txt
menu.txt:1: leftover conflict marker
```

Markers hata chuke ho. `add` stage 0 likhta hai. Neeche ka text example output hai, live server nahi.

```bash mark-resolved.sh
git add menu.txt
git diff --check
git merge --continue
```

Neeche ka text example output hai, live server nahi.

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

---
title: "Branching and Merging"
slug: branching-merging
section: git-devops
description: "Branch ek movable label hai, fast-forward sirf label hilata hai, aur three-way merge teen trees se naya commit likhta hai."
tags: ["git", "branch", "merge", "fast-forward"]
code: none
template: concept
---

## Why it matters

Branch banana project ki copy banana nahi hota, aur merge hamesha naya commit nahi banata. Agar yeh farq clear na ho, to aap har feature ke liye alag folder banayenge ya har merge par ek extra commit ki ummeed rakhenge. Interviews mein fast-forward aur three-way merge ka farq, aur first parent ka matlab poocha jaata hai. Asli kaam mein do log alag labels par kaam karte hain aur phir unhein ek history mein jodte hain—yeh chapter wahi join samjhata hai.

## Definition

Branch ek movable label hai jo ek commit ID par tikta hai: `git switch -c feature/menu` ek naya ref likhta hai aur `HEAD` ko us par le jaata hai, bina files copy kiye. Merge un labels ko ek history mein jodta hai—kabhi Git sirf label ko aage khiska deta hai (*fast-forward*), aur jab dono taraf naye commits hon to Git teen trees ko mila kar ek naya merge commit likhta hai (*three-way merge*).

Chhote example se samjhein: `feature/menu` aur `main` ek hi commit par khade ho sakte hain aur `.git/objects` share karte hain, isliye disk par do alag project folders nahi bante.

## How it works

### Label, switch, aur restore

`git branch feature/menu` sirf ref banata hai par aapko us par switch nahi karta, jabki `git switch -c` dono kaam ek saath karta hai. Iske baad naye commits us label ko aage badhate hain aur `main` purane commit par hi rehta hai. Ek hi commit par kai labels khade ho sakte hain, aur `feature/menu` mein slash sirf naam ka hissa hai (Git refs ko folders mein rakh sakta hai, par ismein koi alag magic nahi hai). `main` bhi ek aam ref hi hai—branch protection host ki setting hoti hai, local object nahi.

`git switch` tabhi chalta hai jab working tree saaf ho ya aapke edits doosri branch par bhi bina conflict ke lag sakein; warna Git switch rok deta hai. Aise mein pehle commit karein ya `git stash` se edits side mein rakhein, lekin yaad rakhein ki stash ek local stack hai jahan `git stash pop` khud conflict kar sakta hai—ise backup na samjhein.

`git checkout` ab bhi chalta hai, par pehle woh branch switch aur file restore dono karta tha jisse galti se file overwrite ho jaati thi. Naye Git mein `git switch` branch badalta hai aur `git restore --source=HEAD -- menu.txt` file ko last commit jaisa kar deta hai (bina `--source` ke `restore` index se likhta hai, aur `--` ke baad path dene se Git use branch naam nahi samajhta).

### Fast-forward aur `--no-ff`

Fast-forward tab hota hai jab `main` seedha feature branch ka ancestor ho—yaani feature mein naye commits hon aur `main` par koi naya commit na aaya ho. Git sirf `main` pointer ko feature ki tip par khiska deta hai aur koi merge commit nahi likhta kyunki saare objects pehle se maujood hote hain. History ke shape mein yeh bilkul waisa dikhta hai jaise aapne seedha `main` par commit kiya ho.

`git merge --ff-only` sirf isi case ko allow karta hai; agar fast-forward possible na ho to yeh chupke se merge commit banane ke bajay fail ho jaata hai, jo seedhi history rakhne ke liye badhiya hai. Default `git merge` jab ho sake tab fast-forward karta hai aur jab dono taraf commits hon tab three-way merge karta hai—isliye yeh mat maanein ki har merge ek merge commit banata hai.

Wahin `git merge --no-ff feature/menu` hamesha ek merge commit likhta hai, chahe fast-forward possible hi kyun na ho. Iska pehla parent current branch ki purani tip hota hai aur doosra parent feature ki tip. Baad mein `git log --first-parent` sirf `main` line dikhata hai jahan feature ek alag boundary ki tarah dikhta hai, bas history thodi lambi hoti hai. Dono tareeke sahi hain bas team ek policy rakhe—aur push ke baad merge commit ka message na badlein kyunki usse commit ID badal jaati hai.

### Teen trees aur do parents

Three-way merge sirf do latest files nahi, balki teen trees use karta hai: *merge base* (jahan dono branches alag hui thin), *ours* (current branch), aur *theirs* (aane wali branch). Git base se ours aur base se theirs ka diff nikaal kar dono ko jodta hai—alag-alag jagah ke changes lag jaate hain, jabki ek hi line par changes hone par command ruk jaati hai. Sirf do latest files dekh kar yeh nahi pata chalta ki line kisne jodi aur kisne hatayi; merge base wahi zaroori context deta hai.

`git merge-base main feature/menu` us common ancestor ki ID print karta hai. Jab conflict par Git rukta hai to iska matlab yeh nahi ki Git toot gaya, balki dono taraf ek hi hisse ko badla gaya hai—jise hum Merge Conflicts chapter mein solve karenge.

Jab fast-forward possible na ho aur conflict na aaye, to Git combined tree ke saath naya merge commit likhta hai jiska pehla parent current branch aur doosra incoming branch hota hai. Working tree aur index khud update ho jaate hain isliye alag `git commit` nahi chalana padta (`--no-commit` dene par aap commit se pehle test kar sakte hain). Default merge strategy `ort` hai, jisne purani `recursive` strategy ki jagah li hai.

Do parents baad mein `git revert` aur `git bisect` ke liye kaam aate hain. Merge commit ko revert karne ke liye `-m 1` dena padta hai taaki pehla parent mainline rahe—galat `-m` history ko ulta kar sakta hai, isliye hamesha feature ko `main` mein merge karein taaki release line first parent rahe. `git branch -d feature/menu` tabhi delete karta hai jab branch merged ho, jabki `-D` bina check ke delete kar deta hai; merge commit code ko reachable rakhta hai isliye label hatane se code nahi jaata. Remote branch hatane ke liye `git push origin --delete feature/menu` chalayein.

| | Fast-forward | `--no-ff` merge commit |
| --- | --- | --- |
| Kya hai | Label ko feature ki tip pe khiskana | Naya commit jiske do parents hon |
| Syntax | `git merge` jab `main` peeche ho, ya `--ff-only` | `git merge --no-ff feature/menu` |
| Kab use karo | Seedhi history chahiye aur koi side commit na ho | Feature ki boundary log mein dikhani ho |
| Speed ya memory | Koi naya object nahi, sirf ref update | Ek chhota commit object extra |
| Common pitfall | Har merge ko merge commit maan lena | Kabhi ff aur kabhi no-ff mix kar dena |

Seedhi personal history ho to fast-forward choose karo, aur feature ki boundary chahiye to `--no-ff`, kyunki pehli choice naya object nahi likhti aur doosri first-parent line saaf rakhti hai.

## Example

`~/demo` mein `feature/menu` pe commit ho aur working tree saaf ho.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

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

`--ff-only` tab fail hota hai jab dono branches alag commits rakhein. 

```bash ff-only.sh
git merge --ff-only feature/menu
```

```output
fatal: Not possible to fast-forward, aborting.
```

Pehla output naya merge commit dikhata hai, do parents ke saath. Doosra output commit nahi banata. Fast-forward possible na ho to command ruk jaati hai.

Khud try karo. Fast-forward pe naya commit kyun nahi banta, aur `-d` aur `-D` mein kya farq hai?

:::answer
Fast-forward sirf `main` ke label ko feature ki tip pe move karta hai. Objects pehle se hain. `-d` tab delete karta hai jab branch merge ho chuki ho. `-D` woh check chhod deta hai.
:::

## Common mistakes

- Branch ko files ki copy samajhna. Naya ref sirf commit id likhta hai.
- Har merge ko merge commit bolna. Fast-forward sirf pointer hilata hai.
- `git checkout` se file restore aur branch switch mix kar dena. `switch` aur `restore` alag hain.
- Feature ko ulta `main` se merge karke first parent bigaad dena. Release line pehli parent honi chahiye.
- Bina merge ke `-D` chala dena. Uncommitted ref ke bina commits jaldi unreachable ho sakti hain.

## Summary

- **Label.** Branch ek ref hai. `git switch -c` use likhta hai aur files copy nahi karta.
- **Fast-forward.** Jab `main` seedha peeche ho, Git sirf label aage karta hai aur naya commit nahi likhta.
- **`--ff-only`.** Fast-forward na ho to command fail hoti hai, chupke merge commit nahi banati.
- **Three-way.** Base, ours, aur theirs teen trees hain. Same lines pe command rukti hai.
- **Parents.** Pehli parent current branch hai. `-d` merged branch hatata hai, `-D` bina check ke.

Agle chapter Rebase mein aap commits ko naye base pe replay karoge, aur nayi ids kyun banti hain yeh dekhenge.

## Practice

1. Fast-forward aur `--no-ff` history ko kaise alag dikhate hain?

:::answer
Fast-forward `main` ke pointer ko feature ki tip pe le jaata hai. Koi naya commit object nahi banta. `--no-ff` hamesha merge commit banata hai. Pehli parent purani `main` tip hai aur doosri feature ki tip. `git log --first-parent` us boundary ko dikha sakta hai.
:::

2. Three-way merge sirf do latest files kyun nahi compare karta?

:::answer
Do latest files se yeh pata nahi chalta ki line kisne add ki aur kisne hatayi. Merge-base teesri tree hai, woh commit jahan se dono lines alag huin. Git base se har side ka diff nikalta hai aur unhe jodta hai. Same region pe woh aapse ruk kar poochta hai.
:::

## Interview Q&A

:::qa
Branch copy kyun nahi hai?
---
Branch ek ref hai, jaise `refs/heads/feature/menu`, jisme sirf commit id likhi hoti hai. `git switch -c` woh ref likhta hai aur HEAD ko uspe le jaata hai. Files aur objects share rehte hain, isliye do labels ek hi commit pe khade ho sakte hain. `main` special object nahi hai. Yeh convention hai. Protected branch host ki setting hai, Git ka alag object type nahi.
:::

:::qa
Fast-forward kab hota hai, aur `--ff-only` kya rokta hai?
---
Fast-forward tab hota hai jab current branch incoming branch ki history ke seedha peeche ho. Git sirf label ko tip pe move karta hai. Naya merge commit nahi banta. `--ff-only` yahi case allow karta hai. Dono taraf naye commits hon to command fail ho jaati hai, chupke three-way merge nahi karti. Default merge possible ho to fast-forward karta hai, aur warna teen trees se jodta hai.
:::

:::qa
Three-way merge teen trees kyun maangta hai?
---
Pehli tree merge-base hai, doosri current branch, teesri incoming branch. Git base se har side ka diff nikalta hai. Alag jagah badli hon to dono changes lag jaate hain. Sirf do latest files se add aur delete ka farq nahi padta. Same lines pe command rukti hai. Rukna iska matlab nahi ki Git toota. Matlab dono ne same region chhua, aur final text aap dete ho.
:::

:::qa
Merge commit ke do parents ka matlab kya hai?
---
Pehli parent woh branch hai jispe aap the, aksar `main`. Doosri parent woh branch hai jo merge hui. `git log --first-parent` sirf pehli line dikhata hai. `git revert` merge commit pe `-m 1` maangta hai taaki undo pehli parent ko mainline maane. Galat number history ko ulta kar sakta hai. Isliye feature ko release branch mein merge karo, ulta nahi. `-d` merged label hatata hai, aur merge commit code ko reachable rakhti hai.
:::

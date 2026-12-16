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

Branch banana project ki copy nahi hai, aur merge hamesha naya commit nahi banata. Yeh farq na ho to aap har feature ke liye alag folder banaoge, ya har merge pe extra commit expect karoge. Interviewer fast-forward aur three-way merge ka farq poochta hai, aur pehli parent ka matlab bhi. Asli job mein do log alag labels pe kaam karte hain, phir un labels ko ek history mein jodte hain. Yeh chapter wahi join hai.

## Definition

Branch ek movable label hai jo ek commit id pe tikta hai. `git switch -c feature/menu` naya ref likhta hai aur HEAD ko us ref pe le jaata hai. Files copy nahi hoti. Merge un labels ko ek history mein jodta hai. Kabhi Git sirf label aage khiska deta hai. Use fast-forward kehte hain. Kabhi dono taraf naye commits hote hain, to Git teen trees se naya merge commit likhta hai.

Chhota example: `feature/menu` aur `main` ek hi commit pe khade ho sakte hain. Disk pe do project folders nahi bante. `.git/objects` wahi objects share karta hai.

## How it works

### Label, switch, aur restore

`git branch feature/menu` ref bana deta hai, lekin aapko us branch pe switch nahi karta. `git switch -c` dono kaam ek saath karta hai. Uske baad nayi commits us label ko aage badhati hain, aur `main` wahi commit pe ruk jaata hai. Do labels ek hi commit pe khade ho sakte hain. Slash naam ka hissa hai. Git refs ko folders ki tarah store kar sakta hai, lekin slash alag magic nahi hai. `main` special object nahi hai. Jo branch protected hai, woh host ki setting hai, local object nahi.

`git switch` tab kaam karta hai jab working tree saaf ho, ya jab edits doosri branch pe bhi apply ho sakein. Conflict kare to Git switch rok deta hai. Pehle commit karo, ya `git stash` se edits side mein rakho. Stash local stack hai. `git stash pop` unhe wapas lata hai, aur galat pop khud conflict kar sakta hai. Stash ko backup mat samjho.

`git checkout` ab bhi chalta hai, lekin woh branch switch aur file restore dono ke liye use hota tha. Galat argument file overwrite kar deta tha. `git switch` branch badalta hai. `git restore --source=HEAD -- menu.txt` file ko last commit jaisa kar deta hai. Bina `--source` ke restore index se likhta hai, isliye uncommitted edit hat sakti hai. Path ko `--` ke baad likho, taaki Git use branch naam na samjhe.

### Fast-forward aur `--no-ff`

Fast-forward tab hota hai jab `main` seedha feature ki history ke peeche ho. Feature ne woh commits ki hain jo `main` ke baad aati hain, aur `main` pe koi nayi commit nahi hai. Git `main` ke pointer ko feature ki tip pe move kar deta hai. Koi merge commit nahi banti. Objects pehle se maujood hain. Sirf ref badalta hai. History ke shape mein result wahi hai jaise aapne seedha `main` pe commit kiya ho.

`git merge --ff-only` yahi case allow karta hai. Fast-forward possible na ho to command fail ho jaati hai, chupke merge commit nahi banati. Yeh tab useful hai jab aap seedhi history chahte ho. Default merge fast-forward kar deta hai jab woh possible ho, aur three-way tab karta hai jab dono taraf commits hon. Yeh mat kaho ki har merge ek merge commit banata hai.

`git merge --no-ff feature/menu` hamesha merge commit banata hai, chahe fast-forward possible ho. Pehli parent current branch ki purani tip hoti hai. Doosri parent feature ki tip hoti hai. Baad mein `git log --first-parent` sirf `main` line dikhata hai, aur feature ek boundary ki tarah dikhti hai. Extra commit history ko thodi lambi banati hai. Dono choices valid hain. Team ek policy rakhe, taaki kabhi ff aur kabhi no-ff mix na ho. Message edit se id badalti hai, isliye push ke baad casually reword mat karo.

### Teen trees aur do parents

Three-way merge do latest files nahi, teen trees use karta hai. Pehli merge-base hai, woh commit jahan se dono lines judi thin. Doosri ours hai, current branch. Teesri theirs hai, jo branch aap merge kar rahe ho. Git base se ours tak ka diff aur base se theirs tak ka diff nikalta hai, phir dono ko jodta hai. Alag jagah badli hon to dono changes lag jaate hain. Same lines badli hon to command ruk jaati hai. Sirf do latest files compare karoge to yeh pata nahi chalega ki line kisne add ki aur kisne hatayi. Base wahi missing information hai.

`git merge-base main feature/menu` id print karta hai. Beech mein aur merges hue hon to base itni seedhi nahi rehti. Aapko algorithm ka proof nahi dena. Yeh batana hai ki base ke bina Git safely combine nahi karta, aur rukna iska matlab nahi ki Git toota. Matlab dono ne same region chhua. Conflict ke markers agle chapters ka topic hain.

Jab fast-forward possible nahi, merge naya commit banata hai. Uski tree combined result hai. Pehli parent current branch hai, doosri incoming branch. Working tree aur index us result pe aa jaate hain jab conflict na ho. Aapko alag `git commit` nahi dena padta. `--no-commit` files jod kar commit aapke hawale chhod deta hai, taaki aap pehle test kar sako. Default strategy ka naam `ort` hai. Purani recursive strategy ki jagah yeh modern default hai. Naam yaad rakhna optional hai. Zaroori yeh hai ki Git base se dono diffs jodta hai.

Do parents baad ke revert aur bisect ke liye matter karte hain. `git revert` ek merge commit pe `-m 1` maangta hai, yaani pehli parent ko mainline maan kar undo karo. Galat `-m` history ko ulta kar sakta hai. Isliye feature ko `main` mein merge karo, taaki first parent release line rahe. `git branch -d feature/menu` tabhi delete karta hai jab Git ko lage ki branch merge ho chuki hai. `-D` woh check chhod deta hai. Merge commit commits ko pakde rakhti hai, isliye label hatane se code gayab nahi hota. Remote delete alag command hai: `git push origin --delete feature/menu`.

| | Fast-forward | `--no-ff` merge commit |
| --- | --- | --- |
| Kya hai | Label ko feature ki tip pe khiskana | Naya commit jiske do parents hon |
| Syntax | `git merge` jab `main` peeche ho, ya `--ff-only` | `git merge --no-ff feature/menu` |
| Kab use karo | Seedhi history chahiye aur koi side commit na ho | Feature ki boundary log mein dikhani ho |
| Speed ya memory | Koi naya object nahi, sirf ref update | Ek chhota commit object extra |
| Common pitfall | Har merge ko merge commit maan lena | Kabhi ff aur kabhi no-ff mix kar dena |

Seedhi personal history ho to fast-forward choose karo, aur feature ki boundary chahiye to `--no-ff`, kyunki pehli choice naya object nahi likhti aur doosri first-parent line saaf rakhti hai.

## Example

`~/demo` mein `feature/menu` pe commit ho aur working tree saaf ho. Neeche ka text example output hai, live server nahi.

```bash merge-feature.sh
git switch main
git merge --no-ff feature/menu
git log --oneline --graph --decorate -3
```

Neeche ka text example output hai, live server nahi.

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

`--ff-only` tab fail hota hai jab dono branches alag commits rakhein. Neeche ka text example output hai, live server nahi.

```bash ff-only.sh
git merge --ff-only feature/menu
```

Neeche ka text example output hai, live server nahi.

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

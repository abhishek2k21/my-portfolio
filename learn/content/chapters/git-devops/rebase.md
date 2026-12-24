---
title: "Rebase"
slug: rebase
section: git-devops
description: "Rebase commits ko naye base pe replay karta hai, isliye id badalti hai, aur shared branch pe force push dusre ka kaam hata sakta hai."
tags: ["git", "rebase", "history", "force-with-lease"]
code: none
template: concept
---

## Why it matters

Jab `main` aage badh jaata hai aur aapki feature branch purani tip se nikli hoti hai, to aapka code purane base par test hota rehta hai. Rebase aapki commits ko nayi tip par dubara apply karta hai—isse final files aksar merge jaisi hi hoti hain, par history seedhi line ban jaati hai aur har commit ki ID badal jaati hai. Asli kaam mein agar kisi aur ke pull kiye hue commits ko rebase kar ke force-push kar diya jaaye, to unka kaam branch se gayab ho sakta hai—yeh chapter usi replay aur uske sahi istemal ko samjhata hai.

## Definition

*Rebase* ka matlab hai apni branch ki unique commits ko utha kar ek naye base par ek-ek kar ke dubara lagana. `git rebase origin/main` un commits ko dhoondhta hai jo current branch par hain par `origin/main` mein nahi, aur unhein nayi tip par purane order mein replay kar ke har step par ek naya commit object likhta hai kyunki parent badal gaya (purani IDs tab tak rehti hain jab tak koi ref ya reflog unhein pakde).

Chhote example se samjhein: feature par do commits hain aur `main` par ek naya commit aaya, to rebase ke baad wahi do changes nayi IDs ke saath `main` ki tip par seedhi line bana dete hain, bina kisi merge commit ke.

## How it works

### Replay id kyun badalti hai

Commit ID tree, parents, author, committer, aur message ke hash se banti hai. Rebase parent badalta hai, isliye diff same dikhne par bhi commit ID badalni hi hai (aur agar base mein aas-paas ki lines badli hon to tree bhi badal jaata hai). Fast-forward jahan sirf label aage khiskata hai, wahin rebase naye objects likhta hai—author aksar purana rehta hai jabki aap naye committer ban jaate hain, isliye log mein dates kabhi aage-peeche lag sakti hain.

Rebase se pehle hamesha `git fetch origin` chalayein, warna `origin/main` purana rahega aur aap purane base par hi replay kar denge. `fetch` sirf remote-tracking ref update karta hai aur local `main` ko nahi chhedta; log aksar feature par `git rebase origin/main` kar ke baad mein `main` ko fast-forward karte hain (`git pull --rebase` dono kaam ek saath karta hai). Purani IDs `HEAD` se hat jaati hain par `git reflog` mein rehti hain.

### Sirf apni history, aur interactive list

Merge jahan do parents wala commit jod kar published history ko waise hi rakhta hai, wahin rebase kahani ko seedha kar deta hai jaise feature hamesha latest `main` se shuru hui ho. Seedhi line review mein padhna aasan hota hai aur latest code par test bhi ho jaata hai, bas yeh nahi dikhta ki kaun si commits ek saath review hui thin.

Golden rule saaf hai: sirf wahi history rewrite karein jo kisi aur ne pull nahi ki hai. Shared branch par rebase kar ke force-push karne se teammates ke commits hat sakte hain—agar kisi aur ne us branch se kaam shuru kiya ho to pehle baat karein ya merge chunein.

`git rebase -i origin/main` ek interactive todo list kholta hai: `pick` commit rakhta hai, `reword` message badalta hai, `squash` pichhle commit mein jod kar message rakhta hai, `fixup` jod kar message hata deta hai, `drop` hatata hai, aur `edit` beech mein rokta hai. Har action nayi IDs banata hai—local commits ko push se pehle saaf karne ke liye badhiya hai, par shared branch par nahi. Beech mein ruke hone par kabhi seedha `git commit` na chalayein aur haath se folder delete na karein; `git rebase --abort` use karein.

### Lease, continue, aur abort

Rebase ke baad aapki branch remote tip ki descendant nahi rehti, isliye normal `git push` reject ho jaata hai. `--force` bina check ke remote branch overwrite kar ke kisi aur ke commits gayab kar sakta hai, jabki `--force-with-lease` tabhi push karta hai jab remote abhi bhi aapke last fetch wali ID par ho. Phir bhi dhyan rakhein: `git fetch` kar ke bina naye commits dekhe turant lease chalane se bhi doosre ka kaam overwrite ho sakta hai. `main`, `master`, ya release branches par kabhi force-push na karein—aur yaad rakhein ki tags purani IDs par reh jaate hain aur signed commits ko dubara sign karna padta hai.

Conflict aane par Git pehle onto branch checkout kar ke aapki commits us par cherry-pick karta hai, isliye `--ours` onto branch (`origin/main`) hota hai aur `--theirs` aapki replay ho rahi commit. Markers hata kar test karein, `git add` chalayein, aur `git rebase --continue` karein (`--skip` sirf patch padh kar hi chalayein, ya shuru par lautne ke liye `--abort` karein). Cherry-pick ek commit copy karta hai, rebase kai cherry-picks ki series hai, aur revert ulta patch—teenon nayi IDs likhte hain.

| | Merge | Rebase |
| --- | --- | --- |
| Kya hai | Naya commit, do parents, purani ids waisi hi | Unique commits ka replay, nayi ids |
| Syntax | `git merge feature/menu` | `git rebase origin/main` |
| Kab use karo | Shared history jise do log already use kar rahe hon | Sirf aapki local commits, push se pehle |
| Speed ya memory | Ek extra commit, purane objects same | Har replay naya object, purane tab tak jab tak ref ho |
| Common pitfall | Lambi graph jisme feature boundary chhup jaaye | Shared branch pe `--force` se dusre ka kaam hat jaana |

Sirf apni unpushed commits pe rebase choose karo, aur shared branch pe merge, kyunki rebase nayi ids likhta hai aur doosre log purani ids pe atak jaate hain.

## Example

`~/demo` mein pehle `git fetch` karo, phir personal branch `feature/menu` pe rebase. Yeh `main` pe mat chalao.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

Lease tab fail hota hai jab remote last fetch ke baad badal chuka ho. 

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

```output
To origin
 + a1b2c3d...b2c3d4e feature/menu -> feature/menu (forced update)
```

Pehla output tab aata hai jab patches saaf lag jaayen. Doosra remote label ko nayi id pe likhta hai. `+` forced update dikhata hai. Yeh personal branch ke liye hai.

Khud try karo. Rebase id kyun badalta hai, aur lease fetch ke turant baad bhi unsafe kab hai?

:::answer
Id parents se banti hai, aur naya base parent badal deta hai. Lease expected id check karta hai. Fetch ne expected id update kar di ho aur aapne nayi commits na dekhi hon, to lease unhe overwrite kar sakta hai.
:::

## Common mistakes

- Rebase ko fast-forward samajhna. Fast-forward label hilata hai. Rebase naye objects likhta hai.
- Bina `git fetch` ke `origin/main` pe rebase karna. Woh purani remote-tracking copy ho sakti hai.
- Shared branch pe `--force` chala dena. Remote ki unique commits us label se hat jaati hain.
- Rebase ke dauran `--ours` ko apni feature samajhna. Ours onto branch hai.
- `--skip` bina patch padhe. Zaroori line us commit mein ho sakti hai.

## Summary

- **Replay.** Rebase unique commits ko naye base pe lagata hai aur har step pe naya object likhta hai.
- **Id.** Parent badla to id badli, chahe diff same dikhe. Author reh sakta hai, committer badal sakta hai.
- **Rule.** Sirf woh history rewrite karo jo kisi aur ne pull nahi ki. Shared line pe merge rakho.
- **Lease.** `--force-with-lease` last fetched id check karta hai. Fetch ke baad bina dekhe yeh safety nahi.
- **Stop.** Conflict pe add karke `--continue` karo. Samajh na aaye to `--abort` purani tip pe lautata hai.

Agle chapter Merge Conflicts mein aap markers, ours aur theirs, aur resolved mark karna padhoge.

## Practice

1. Rebase ke baad normal `git push` kyun fail hota hai?

:::answer
Remote ref tabhi aage badhta hai jab aapki tip uski purani tip ki descendant ho. Rebase nayi ids likhta hai, isliye aapki branch us descendant chain pe nahi rehti. Normal push reject ho jaata hai. Update ke liye force chahiye, aur personal branch pe `--force-with-lease` expected id check karta hai.
:::

2. Rebase ke conflict mein `--ours` kiski file hai?

:::answer
Git pehle onto branch checkout karta hai aur aapki commit ko cherry-pick karta hai. `--ours` us branch ki side hai jiske upar replay ho raha hai, aksar `origin/main`. `--theirs` aapki commit hai. Apni line ko ours maan kar checkout karoge to apna kaam phenk doge.
:::

## Interview Q&A

:::qa
Rebase aur merge mein history ka shape kaise alag hai?
---
Merge naya commit add karta hai jiske do parents hote hain, aur purani ids waisi hi rehti hain. Rebase aapki unique commits ko naye base pe replay karta hai aur har step pe naya object likhta hai. End pe files aksar same hoti hain. Graph seedha ho jaata hai, jaise feature latest base se nikli ho. Published commits pe rebase un logon ki history alag kar deta hai jo purani ids pe hain.
:::

:::qa
Commit id rebase pe kyun badalti hai?
---
Id tree, parents, author, committer, aur message se banti hai. Rebase parent badalta hai, isliye id badalni hi hai, chahe patch same dikhe. Author aksar purana rehta hai aur committer woh ban jaata hai jisne replay kiya. Purane objects tab tak database mein rehte hain jab tak reflog ya koi ref unhe pakde. Fast-forward yeh nahi karta. Woh sirf label slide karta hai.
:::

:::qa
`--force` aur `--force-with-lease` mein kya farq hai?
---
Dono remote branch ko aapki nayi tip pe likh dete hain jab normal push reject ho. `--force` expected id check nahi karta, isliye jo commits sirf remote pe thin woh us label se hat sakti hain. `--force-with-lease` tab push karta hai jab remote abhi bhi us id pe ho jo aapne last fetch mein dekhi. Kisi aur ne beech mein push kiya ho to command rukti hai. Fetch ke baad bina unki commits dekhe lease bhi overwrite kar sakta hai.
:::

:::qa
Rebase kab nahi karna chahiye?
---
Jo commit doosre log already use kar rahe hon, use rebase mat karo. Unki ids aapki nayi ids se alag ho jaayengi. Release tag us purani id pe reh jaata hai, aur tag move karna consumers ko tod sakta hai. Signed commit ka signature purani bytes ka hai. `main` ya release branch pe force mat karo. Conflict samajh na aaye to `--abort` purani tip pe lautata hai. Shared branch pe naya merge commit rewrite se sasta padta hai.
:::

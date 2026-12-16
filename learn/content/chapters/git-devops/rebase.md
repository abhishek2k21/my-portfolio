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

`main` aage badh jaaye aur aapki feature branch purani tip se nikli ho, to aapka kaam purane base pe test hota hai. Rebase us kaam ko nayi tip pe dubara lagata hai. Files ka end aksar merge jaisa hota hai, lekin history ka shape seedha ho jaata hai aur har commit ki id badal jaati hai. Asli job mein jo commit kisi aur ne pull kar liya ho, use rebase karke force push karna unka kaam hata sakta hai. Yeh chapter wahi replay hai, aur yeh bhi ki use kab chhodna hai.

## Definition

Rebase ka matlab hai apni commits ko utha kar naye base pe dobara lagana. `git rebase origin/main` woh commits dhoondhta hai jo current branch pe hain aur `origin/main` se reachable nahi. Unka patch woh nayi tip pe, purane order mein, ek ek karke lagata hai. Har replay naya commit object likhti hai, kyunki parent badal gaya. Purani ids tab tak database mein rehti hain jab tak koi ref unhe pakde.

Chhota example: feature pe do commits hain aur `main` pe ek nayi commit aa gayi. Rebase ke baad wahi do changes nayi ids ke saath `main` ki tip ke upar seedhi line banate hain. Merge commit nahi banti.

## How it works

### Replay id kyun badalti hai

Commit id tree, parents, author, committer, aur message se banti hai. Rebase parent badalta hai, isliye id badalni hi hai, chahe diff same dikhe. Tree bhi badal sakti hai jab base pe nayi lines hon aur patch unke saath jude. Yeh label slide nahi hai. Fast-forward label slide karta hai. Rebase naye objects likhta hai. Author name aksar purana rehta hai. Committer aap ban jaate ho, aur committer date ab ki ho sakti hai. Isliye log ka time order kabhi ajeeb lagta hai.

Rebase se pehle `git fetch origin` karo. Bina fetch ke `origin/main` aapki purani copy hai, aur aap purane base pe hi replay kar doge. `fetch` remote-tracking ref update karta hai. Local `main` tab tak nahi hilti. Kai log feature pe rehte hue `git rebase origin/main` chalate hain, phir `main` ko fast-forward karte hain. `git pull --rebase` pehle fetch karta hai, phir rebase. Patch saaf lage to nayi commit ban jaati hai. Purani ids HEAD se nahi dikhti, lekin reflog unhe jaanta hai.

### Sirf apni history, aur interactive list

Merge published history ko rewrite nahi karta. Woh naya commit add karta hai jiske do parents hote hain. Rebase us kahani ko seedha kar deta hai, jaise feature hamesha latest `main` se nikli ho. Review mein seedhi line padhna aasan hota hai. Baad mein yeh dekhna mushkil hota hai ki kaun si commits ek saath review hui thin, jab tak pull request ka record alag na ho. Local commits ko push se pehle rebase karna common hai, taaki aap latest base pe test kar lo.

Golden rule yahi hai: sirf woh history rewrite karo jo sirf aapke paas hai. Shared branch jisme do log commit kar rahe hon, use rebase karke force push karna unke commits ko us label se hata sakta hai. Branch sirf aapki hai aur aapne use backup ke taur pe push kiya hai, to soch samajh kar update karna alag baat hai. Doosra developer us branch se nikla hai to pehle baat karo, ya merge use karo.

`git rebase -i origin/main` todo list kholta hai. `pick` commit rakhta hai. `reword` message badalta hai. `squash` pichhli commit mein jodta hai aur message rakhta hai. `fixup` jodta hai aur message phenk deta hai. `drop` hata deta hai. `edit` beech mein rokta hai. Har choice nayi ids banati hai. Chhote local commits ko ek saaf commit mein squash karna review ko help karta hai. Public branch pe yahi rule toot jaata hai. Beech mein `git commit` bina `--continue` ke extra commit bana sakta hai. Status mein rebase in progress dikhta hai. Directory haath se mat hatao. `--abort` use karo.

### Lease, continue, aur abort

Normal `git push` tab reject hota hai jab remote pe aisi commits hon jo aapke paas nahi. Rebase ke baad aapki branch remote ki purani tip ki descendant nahi rehti, isliye normal push fail hota hai. `--force` us check ko hata deta hai aur remote label ko aapki nayi tip pe likh deta hai. Jo commits sirf remote pe thin, woh us branch se gayab ho jaati hain. `--force-with-lease` tab hi push karta hai jab remote abhi bhi us id pe ho jo aapne last fetch mein dekhi thi. Kisi aur ne push kar diya ho to command ruk jaati hai. Phir fetch karke unka kaam dekho.

Lease magic safety nahi hai. Fetch ke baad bina unki commits dekhe lease chalaoge to expected id update ho chuki hai, aur aap unka kaam overwrite kar sakte ho. `main`, `master`, ya release branch pe force mat karo. Host protection force ko reject kar sakti hai. Local Git woh guarantee nahi karta. Tag rebase ke baad purani id pe reh jaata hai jab tak aap tag ko bhi move na karo. Release tag move karna consumers ko tod sakta hai. Signed commit ka signature purani bytes ka hai, isliye nayi commit ko dubara sign karna padta hai.

Conflict pe markers wahi hote hain jo merge mein hote hain. Rebase ke dauran Git pehle onto branch checkout karta hai aur aapki commit ko cherry-pick karta hai. Isliye `--ours` us branch ko kehta hai jiske upar aap rebase kar rahe ho, aur `--theirs` us commit ko jo replay ho rahi hai. Apni line ko ours sochna galat hai. File padho. Markers hatao, test karo, `git add` karo, phir `git rebase --continue`. `--skip` current patch chhod deta hai. Skip se pehle patch padho, kyunki zaroori line usi mein ho sakti hai. `--abort` branch ko rebase se pehle wali tip pe le jaata hai, jab working tree shuru mein saaf thi. Conflict file ka unsaved text abort mita sakta hai.

Cherry-pick ek commit ki copy hai. Rebase kai cherry-picks ki series hai. Revert ulta patch hai. Teeno nayi id likhte hain. Koi purane object ko in-place edit nahi karta.

| | Merge | Rebase |
| --- | --- | --- |
| Kya hai | Naya commit, do parents, purani ids waisi hi | Unique commits ka replay, nayi ids |
| Syntax | `git merge feature/menu` | `git rebase origin/main` |
| Kab use karo | Shared history jise do log already use kar rahe hon | Sirf aapki local commits, push se pehle |
| Speed ya memory | Ek extra commit, purane objects same | Har replay naya object, purane tab tak jab tak ref ho |
| Common pitfall | Lambi graph jisme feature boundary chhup jaaye | Shared branch pe `--force` se dusre ka kaam hat jaana |

Sirf apni unpushed commits pe rebase choose karo, aur shared branch pe merge, kyunki rebase nayi ids likhta hai aur doosre log purani ids pe atak jaate hain.

## Example

`~/demo` mein pehle `git fetch` karo, phir personal branch `feature/menu` pe rebase. Yeh `main` pe mat chalao. Neeche ka text example output hai, live server nahi.

```bash rebase-feature.sh
git fetch origin
git switch feature/menu
git rebase origin/main
```

Neeche ka text example output hai, live server nahi.

```output
Switched to branch 'feature/menu'
Successfully rebased and updated refs/heads/feature/menu.
```

Lease tab fail hota hai jab remote last fetch ke baad badal chuka ho. Neeche ka text example output hai, live server nahi.

```bash lease-push.sh
git push --force-with-lease origin feature/menu
```

Neeche ka text example output hai, live server nahi.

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

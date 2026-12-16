---
title: "Pull Requests"
slug: github-prs
section: git-devops
description: "Pull request Git object nahi hai. Host review, checks, aur merge commit, squash, ya rebase merge rakhta hai."
tags: ["git", "pull-request", "review", "ci"]
code: none
template: concept
---

## Why it matters

`git push` objects aur refs bhejta hai. Woh review nahi kholta. Bina is farq ke aap `git log` mein pull request number dhoondoge, aur host ka merge button Git ka hi koi chhupa command maan loge. Interviewer poochta hai ki pull request object hai ya nahi, aur squash history ko kaise badalta hai. Asli job mein protected branch seedha push reject karti hai jab tak approval aur green check na ho. Yeh chapter wahi host ka record hai.

## Definition

Pull request, GitLab pe merge request, host pe ek review record hai. Aap kehte ho ki head branch ko base branch se compare karo, pehle log dekh lein. Yeh blob, tree, ya commit nahi hai. Comments, approvals, aur checks host ke database mein rehte hain. Commits repo ke andar rehte hain. Isliye log mein request number tabhi dikhta hai jab kisi ne use message mein likha ho.

Chhota example: `feature/menu` push ho chuki hai. `gh pr create --base main --head feature/menu` host pe record banata hai. `.git/objects` mein naya type nahi banta.

## How it works

### Push alag hai, request alag

`git remote -v` origin ka URL dikhata hai. URL SSH ho sakta hai ya HTTPS. Dono transport hain. Push objects aur branch ref bhejta hai. Request tab banti hai jab aap host ki API ya website pe head aur base naam do. `gh pr create` woh call karta hai. Browser ka button wahi record banata hai. Interview mein yeh mat bolo ki pull request ek commit type hai.

Fork host pe aapki alag copy hai, kisi repo se start hui. Woh bhi ek normal repo hai. Aap fork pe branch banate ho, push karte ho, aur upstream ki taraf request kholte ho. Same repo ke andar ki branch pe request tab common hai jab aapke paas write access ho. Fork tab zaroori hai jab seedha push ka right na ho. Dono flows mein commits normal commits hain. Farq permission ka hai.

`git push -u origin feature/menu` pehli baar remote branch banata hai aur upstream set karta hai. Agli baar `git push` kaafi hai. Tracking se status aage ya peeche hone ka commit count dikha sakta hai. Woh business metric nahi. Remote pe koi aur push kar chuka ho to aapka push reject ho sakta hai. Pehle fetch, phir rebase ya merge, phir push. Force sirf personal branch pe, lease ke saath. Base aksar `main` hoti hai. Head aapka `feature/menu` hai. Diff aksar three-dot hota hai: merge-base se head tak, base ki purani history dobara dikhaye bina. Ek topic, ek branch, ek request. Do topics ek galat hissa poori request ko rok dete hain.

### Insaan, check, aur protection

Description batati hai problem kya thi, kya badla, aur test kaise hua. Woh host pe rehti hai. Commit message use replace nahi karti. Reviewer line pe comment karta hai. Aap naya commit push karte ho. Purana comment outdated ho sakta hai. Host yeh track karta hai. `git commit` comment ko resolved nahi karta. Approval ek insaan ka haan hai. Kitni approvals chahiye, yeh policy hai. Koi universal number nahi. Author khud approve kare ya na kare, yeh bhi policy hai. Line galat ho sakti hai. Blocking ka matlab merge nahi hona chahiye jab tak woh line theek na ho.

CI ka matlab hai har push ya request pe ek script chalna. Green ka matlab script pass hui. Yeh product sahi hone ka proof nahi, sirf itna ki job ki commands pass ho gayi. Kamzor test bhi green ho sakta hai. Review phir bhi chahiye. Branch protection host ki setting hai. Woh `main` pe seedha push, force push, aur merge button ko tab tak rok sakti hai jab tak approval aur checks na hon. Local commit phir bhi ban sakta hai. Push reject hoga. Protection ko `--force` se todne ki koshish mat karo. Sample workflow sirf `echo demo` chalata hai. Yeh site us job ko start nahi karti.

### Teen styles aur agli branch

Host ka button teen styles de sakta hai. Merge commit wahi Git merge hai, do parents ke saath. Feature ki alag line dikhti hai. Squash saari request commits ko ek nayi commit mein jod kar base pe rakhta hai. Feature ki chhoti ids base pe nahi aati. Rebase merge feature commits ko base ki tip pe replay karta hai, nayi ids ke saath, bina merge commit ke. Teenon ka file result aksar same hota hai. History ka shape alag hota hai. Team ek style choose karti hai.

Squash ke baad local feature ko base se fast-forward nahi kiya ja sakta, kyunki uski commits base pe nahi hain. Branch delete kar do. Usi branch pe aur kaam duplicate commits la sakta hai. Nayi branch updated base se nikalo. Rebase merge ke baad bhi ids alag hoti hain, isliye local branch ko reset ya delete karo. Merge commit style mein local branch aksar `-d` se delete ho jaati hai. Style isliye zaroori hai kyunki agli branch kaise banegi, yeh style pe depend karta hai.

Request body mein token, password, ya private URL mat daalna. Description logs ki tarah reh jaati hai. Edit purani email copy hamesha nahi mitati. Draft flag kehta hai ki abhi merge mat karo. Woh bhi host ka flag hai, Git ka nahi. Merge ke baad `git fetch` karo, local `main` ko update karo, purani feature delete karo, aur agla kaam nayi branch pe shuru karo. Review changes maange to wahi branch pe commit karke push karo. Nayi request tab kholo jab topic hi badal jaaye.

GitHub ke bina objects phir bhi Git mein rehte hain. Patch mail se bheja ja sakta hai, `git format-patch` aur `git am`, lekin comment thread aur checks nahi milte. GitLab is record ko merge request kehta hai. Bitbucket pull request kehta hai. `gh` GitHub CLI hai. Doosre host ki apni CLI hoti hai. Idea CLI se bandha nahi.

| | Merge commit | Squash | Rebase merge |
| --- | --- | --- | --- |
| Kya hai | Do parents wala naya commit | Saari commits ek nayi commit | Feature commits ka replay, nayi ids |
| Syntax | Host pe merge commit style | Host pe squash style | Host pe rebase and merge |
| Kab use karo | Feature ki alag line dikhani ho | Base ki history ek topic, ek commit | Seedhi history, bina merge commit |
| Speed ya memory | Feature ki purani ids base pe rehti hain | Ek object, purani ids base pe nahi | Har commit naya object, merge commit nahi |
| Common pitfall | Graph lambi ho sakti hai | Usi branch pe aur kaam duplicate laata hai | Local ids remote se match nahi karti |

Team ka ek style choose karo aur usi se agli branch banao, kyunki squash aur rebase merge local feature ko base ki descendant nahi chhodte.

## Example

`~/demo` se personal branch pehle push ho. URL example output hai, kisi company ka private repo nahi. Neeche ka text example output hai, live server nahi.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

Neeche ka text example output hai, live server nahi.

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

Yeh workflow ka shape hai. Yeh site is job ko start nahi karti. Neeche ka text example output hai, live server nahi.

```yaml check.yaml
name: check
on:
  pull_request:
    branches:
      - main
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: checkout
        uses: actions/checkout@v4
      - name: unit
        run: echo demo
```

Neeche ka text example output hai, live server nahi.

```output
unit
demo
```

Pehli command branch track karwati hai aur host pe record banati hai. Doosra block job ka shape hai. `echo demo` pass ho to green check sirf itna kehta hai.

Khud try karo. Push request kyun nahi kholta, aur squash ke baad purani feature pe commit kyun mat karo?

:::answer
Push objects aur ref bhejta hai. Request host ki alag call hai. Squash base pe ek nayi id likhta hai, feature ki purani ids nahi. Usi branch pe naya commit duplicate history la sakta hai. Nayi branch updated base se nikalo.
:::

## Common mistakes

- Pull request ko Git object bolna. Woh host ka review record hai.
- `git push` ke baad request khud bane, yeh maan lena. Doosra step API ya button hai.
- Green check ko product sahi hone ka proof maan lena. Woh job ki commands ka result hai.
- Squash ke baad usi local branch pe aur commits karna. Base un ids ko nahi rakhta.
- Token ya password description mein paste karna. Woh text host pe reh jaata hai.

## Summary

- **Record.** Pull request host pe hai. Blob, tree, aur commit repo ke andar rehte hain.
- **Push.** `-u` upstream set karta hai. Request `gh pr create` ya website se banti hai.
- **Diff.** Aksar three-dot hota hai, merge-base se head tak, base ki purani history ke bina.
- **Checks.** Green job pass hai. Protection merge ko approval aur checks tak rok sakti hai.
- **Style.** Merge commit, squash, ya rebase merge file aksar same rakhte hain aur history alag.

Agle chapter Linux Files mein aap path, `rm`, aur inode padhoge.

## Practice

1. Three-dot diff pull request mein kyun dikhta hai?

:::answer
Host woh commits dikhata hai jo head pe hain aur base pe nahi. `git diff base...head` merge-base se head tak jaata hai. Base ki purani history dobara patch mein nahi aati. Do dots dono endpoints ki trees compare karte hain, isliye review mein extra history aa sakti hai.
:::

2. Squash ke baad local feature branch ko kaise aage badhana chahiye?

:::answer
Base pe ek nayi commit hai. Feature ki purani ids us descendant chain pe nahi hain, isliye fast-forward nahi hota. Branch delete karo. `git fetch` ke baad updated base se nayi branch banao. Usi purani branch pe commit duplicate changes la sakta hai.
:::

## Interview Q&A

:::qa
Pull request Git object kyun nahi hai?
---
Blob, tree, aur commit repo ke object database mein rehte hain. Pull request host ka record hai: kaun si head branch kaun si base se compare honi hai, comments, approvals, aur checks. `git push` objects aur ref bhejta hai, request nahi kholta. `gh pr create` host ki API call hai. Log mein number tabhi dikhta hai jab message mein likha ho. GitLab ise merge request kehta hai. Idea same hai.
:::

:::qa
Green check kya prove karta hai, aur protection kya rokta hai?
---
Green ka matlab hai job ki commands pass ho gayi. Yeh product sahi hone ka proof nahi, kyunki test kamzor ho sakta hai. Review alag se chahiye. Branch protection host ki setting hai. Woh seedha push, force push, aur merge button ko tab tak rok sakti hai jab tak approval aur required checks na hon. Local commit ban sakta hai. Remote push reject hoga. Protection ko force se override mat karo.
:::

:::qa
Squash, merge commit, aur rebase merge history ko kaise badalte hain?
---
Merge commit do parents rakhta hai, isliye feature ki line base pe dikhti hai aur purani ids rehti hain. Squash saari commits ko ek nayi commit mein jod kar base pe rakhta hai. Feature ki chhoti ids base pe nahi aati. Rebase merge un commits ko base ki tip pe replay karta hai, nayi ids ke saath, bina merge commit ke. Files aksar same hoti hain. Squash ya rebase merge ke baad purani local branch se aage kaam mat karo. Nayi branch updated base se nikalo.
:::

:::qa
Review comment `git commit` se resolved kyun nahi hota?
---
Comment host ke database mein hai, commit object mein nahi. Naya commit push karne se diff badalta hai, aur host purane comment ko outdated mark kar sakta hai. Resolved button host ka hai. `git commit` use nahi dabata. Description bhi host pe rehti hai, isliye token ya password wahan paste mat karo. Approval ek insaan ka haan hai, script ka exit code nahi.
:::

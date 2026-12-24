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

`git push` sirf objects aur refs bhejta hai, woh code review nahi kholta. Agar yeh farq clear na ho, to aap `git log` mein pull request number dhoondhenge ya host ke merge button ko Git ka koi chhupa command samajh baithenge. Interviews mein poocha jaata hai ki pull request ek Git object hai ya nahi, aur squash history ko kaise badalta hai. Asli kaam mein protected branch tab tak direct push reject karti hai jab tak approval aur green CI check na mile—yeh chapter usi host-side workflow ko samjhata hai.

## Definition

*Pull request* (GitLab par *merge request*) hosting platform par bana ek review record hai jisme aap head branch ko base branch mein merge karne ke liye review maangte hain. Yeh koi Git blob, tree, ya commit nahi hai: comments, approvals, aur CI checks host ke database mein rehte hain jabki commits repo mein rehte hain, isliye PR number `git log` mein tabhi dikhta hai jab kisi ne use commit message mein likha ho.

Chhote example se samjhein: `feature/menu` push hone ke baad `gh pr create --base main --head feature/menu` host par review record banata hai, bina `.git/objects` mein koi naya object banaye.

## How it works

### Push alag hai, request alag

`git remote -v` `origin` ka SSH ya HTTPS URL dikhata hai, jo sirf transport layer hai. Push objects aur branch ref bhejta hai, jabki pull request host ki API ya web UI par head aur base branch de kar alag se banayi jaati hai—interview mein kabhi na kahein ki pull request ek commit type hai.

Agar aapke paas repo mein direct write access nahi hai, to aap apni branch ko apne *fork* (host par aapki apni copy) par push kar ke upstream ke liye request kholte hain; write access hone par same repo ki branch se hi kaam chal jaata hai, aur dono mein commits bilkul normal rehte hain.

`git push -u origin feature/menu` pehli baar remote branch bana kar upstream set karta hai taaki agli baar sirf `git push` kaafi ho. Agar kisi aur ne pehle push kar diya ho to aapka push reject ho jaata hai—pehle fetch karein, rebase ya merge karein, aur phir push karein (force-push sirf personal branch par aur `--force-with-lease` ke saath karein). PR aksar `main` par jaata hai aur three-dot diff dikhata hai taaki `main` ki purani history ke bajay sirf feature ka kaam dikhe; ek topic ke liye ek branch aur ek hi PR rakhein.

### Insaan, check, aur protection

PR description batati hai ki problem kya thi, kya badla, aur test kaise hua—yeh host par rehti hai aur commit message ki jagah nahi leti. Reviewer kisi line par comment karta hai to naya commit push karne par purana comment outdated ho sakta hai, par `git commit` khud comment resolve nahi karta. Approval kisi insaan ki taraf se yes hota hai, aur kitne approvals chahiye yeh team ki policy par depend karta hai.

CI har push ya PR update par automated script chalata hai. Green check ka matlab sirf itna hai ki job ki commands pass ho gayin, yeh product ke bug-free hone ka saboot nahi hai—isliye human review phir bhi zaroori hai. Branch protection host ki setting hai jo `main` par direct push, force push, aur merge ko tab tak rokti hai jab tak approvals aur checks poore na hon (local commit ban sakta hai par push reject hoga). Protection ko `--force` se todne ki koshish na karein; sample workflow sirf `echo demo` chalata hai aur is page par yeh job start nahi hoti.

### Teen styles aur agli branch

Host ka merge button teen styles deta hai jinmein files aksar same rehti hain par history alag banti hai: *merge commit* do parents wala commit banata hai jisme feature line dikhti rehti hai; *squash* PR ki saari commits ko jod kar `main` par ek naya commit likhta hai (purani feature IDs nahi aatin); aur *rebase merge* feature commits ko naye IDs ke saath `main` ki tip par replay karta hai, bina merge commit ke.

Squash ya rebase merge ke baad aapki local feature branch ki commit IDs `main` par nahi hotin, isliye usi purani branch par aur kaam karne se duplicate commits aa sakte hain—behtar hai use delete karein aur updated `main` se nayi branch banayein. Merge commit style mein local branch `-d` se aasani se delete ho jaati hai.

PR body mein kabhi token, password, ya private URL na daalein kyunki edit karne se bhi purane emails ya logs nahi mitte. Kaam adhoora ho to draft PR use karein, aur merge ke baad `git fetch` kar ke local `main` update karein, purani feature branch hatayein, aur nayi branch `main` se shuru karein. GitLab ise merge request kehta hai, par concept har host par ek hi hai.

| | Merge commit | Squash | Rebase merge |
| --- | --- | --- | --- |
| Kya hai | Do parents wala naya commit | Saari commits ek nayi commit | Feature commits ka replay, nayi ids |
| Syntax | Host pe merge commit style | Host pe squash style | Host pe rebase and merge |
| Kab use karo | Feature ki alag line dikhani ho | Base ki history ek topic, ek commit | Seedhi history, bina merge commit |
| Speed ya memory | Feature ki purani ids base pe rehti hain | Ek object, purani ids base pe nahi | Har commit naya object, merge commit nahi |
| Common pitfall | Graph lambi ho sakti hai | Usi branch pe aur kaam duplicate laata hai | Local ids remote se match nahi karti |

Team ka ek style choose karo aur usi se agli branch banao, kyunki squash aur rebase merge local feature ko base ki descendant nahi chhodte.

## Example

`~/demo` se personal branch pehle push ho. URL example output hai, kisi company ka private repo nahi.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

Yeh workflow ka shape hai. Yeh site is job ko start nahi karti. 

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

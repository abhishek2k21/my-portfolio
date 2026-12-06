---
title: "Pull Requests"
slug: github-prs
section: git-devops
code: none
description: "Git aur GitHub alag hain, pull request object nahi hai, aur host merge ko squash, rebase, ya merge commit se kaise jodta hai."
tags: [git, pull-request, review, ci]
---

## Introduction

Git aapki machine ka tool hai. GitHub, GitLab, ya Bitbucket us repo ko host karte hain aur review jodte hain. Pull request, GitLab pe merge request, ek conversation hai: is branch ko us branch mein jodo, pehle log dekh lein. Yeh Git object nahi hai. Blob, tree, aur commit repo ke andar rehte hain. Review comments, approvals, aur checks host ke database mein rehte hain. Isliye aap git log mein PR number ko commit field ki tarah nahi dhoondh sakte, jab tak kisi ne use message mein likha na ho. Is chapter mein hum push, review, checks, aur teen merge styles dekhenge.

Ek chhoti team bhi PR isliye rakhti hai kyunki diff discuss ho sake aur machine check pass ho. Protected branch host pe yeh rule laga sakti hai ki main pe seedha push na ho, kam se kam ek approval ho, aur CI green ho. Yeh rule Git ki local command ko nahi badalti. Aap local merge kar sakte ho. Remote push tab reject hoga jab protection ho. Sample workflow sirf echo chalata hai. Woh Docker ya company pipeline nahi hai. URL example hai. Kisi company ka asal pull request number yahan nahi hai.

## 1. Git aur host

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Git aur host
subtitle: Jaise LinkedIn Git aur host dikhaye
nodes: Git | Host | Remote
captions: local | web | url
pill: ok | focus
step: 1. Git | Git objects aur refs aapki disk pe hain. | focus: 0
step: 2. Host | Host review aur permissions add karta hai. | focus: 1
step: 3. Remote | Remote sirf ek URL hai jahan aap push karte ho. | focus: 2
:::

### 1.1 Do alag cheezein

:::steps
title: Do alag cheezein
subtitle: Jaise LinkedIn aur Do alag cheezein
nodes: Git | Host | Remote
captions: local | web | url
pill: ok | focus
step: 1. Git | Git objects aur refs aapki disk pe hain. | focus: 0
step: 2. Host | Host review aur permissions add karta hai. | focus: 1
step: 3. Remote | Remote sirf ek URL hai jahan aap push karte ho. | focus: 2
:::

git remote -v origin ka URL dikhata hai. URL SSH ho sakta hai ya HTTPS. Dono sirf transport hain. Push objects aur refs bhejta hai. Woh pull request nahi kholta. PR tab banta hai jab aap host ki API ya website pe kehte ho ki head branch ko base branch se compare karo. gh pr create woh API call karta hai. Bina gh ke aap browser mein button daba sakte ho. Dono ka result host pe record hai, .git/objects mein naya object type nahi. Isliye interview mein yeh mat bolo ki PR ek Git commit type hai.

Fork host pe aapki alag copy hai, kisi aur ke repo se start hui. Woh bhi ek repo hai, Git ka special object nahi. Aap fork pe branch banate ho, push karte ho, aur upstream repo ki taraf PR kholte ho. Same repo ke andar ki branch ko bhi PR banana common hai jab aapko write access ho. Fork tab zaroori hai jab aapke paas seedha push ka right na ho. Dono flows mein commits normal commits hain. Farq sirf host ke permission model ka hai. Yahan koi company ka internal fork graph invent nahi karna.

### 1.2 Push aur tracking

:::steps
title: Push aur tracking
subtitle: Jaise LinkedIn aur Push aur tracking
nodes: Push | Upstream | Reject
captions: refs | -u | ff
pill: ok | focus
step: 1. Push | git push objects ke saath ref update bhejta hai. | focus: 0
step: 2. Upstream | -u local branch ko remote branch se jodta hai. | focus: 1
step: 3. Reject | Non-fast-forward push tab reject hota hai jab protection ya history na mile. | focus: 2
:::

git push -u origin feature/menu pehli baar branch ko remote pe banata hai aur local branch ko track karwata hai. Agli baar git push kaafi hai, kyunki upstream set ho chuka hai. -u ka matlab set-upstream hai. Tracking se git status aapko aage ya peeche hone ka count dikha sakta hai. Woh count commits ka hai, business metric nahi. Agar remote pe koi aur push kar chuka hai, aapka push reject ho sakta hai. Pehle fetch karo, phir rebase ya merge, phir push. Force tabhi jab branch personal ho aur pichhle chapter ka lease rule yaad ho.

Base branch aksar main hoti hai. Head branch aapka feature/menu hai. PR un commits ko dikhata hai jo head pe hain aur base pe nahi, aksar three-dot diff. Isliye pichhle chapter ka three-dot idea yahan wapas aata hai. Agar aap base ko update kiye bina lambi branch kholte ho, diff mein aapke alawa purane conflicts ka risk badh jaata hai. PR ko chhota rakho. Ek topic, ek branch, ek request. Do topics ek PR mein review ko mushkil banate hain, kyunki ek galat hissa poori request ko rok deta hai.

## 2. Review

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Review
subtitle: Jaise LinkedIn Review dikhaye
nodes: Diff | Message | Talk
captions: lines | why | comment
pill: ok | focus
step: 1. Diff | Reviewer diff ki lines padhta hai. | focus: 0
step: 2. Message | Commit message kyun batata hai. | focus: 1
step: 3. Talk | Comment host pe rehta hai, commit ke andar nahi. | focus: 2
:::

### 2.1 Insaan kya dekhta hai

:::steps
title: Insaan kya dekhta hai
subtitle: Jaise LinkedIn aur Insaan kya dekhta hai
nodes: Diff | Message | Talk
captions: lines | why | comment
pill: ok | focus
step: 1. Diff | Reviewer diff ki lines padhta hai. | focus: 0
step: 2. Message | Commit message kyun batata hai. | focus: 1
step: 3. Talk | Comment host pe rehta hai, commit ke andar nahi. | focus: 2
:::

Achha PR description batati hai problem kya thi, aapne kya badla, aur test kaise kiya. Description host pe rehti hai. Use commit message se replace mat samjho. Dono useful hain. Reviewer line pe comment kar sakta hai. Aap naya commit push karte ho, ya personal branch ho to rebase karke push karte ho. Purana comment us line se jud sakta hai ya outdated ho sakta hai. Host yeh track karta hai. Git sirf nayi commit jaanta hai. Review ko resolve karna host ka button hai. git commit se comment resolved nahi hota.

Approval ek insaan ka haan hai, machine ka nahi. Kai teams do approvals maangti hain jab change sensitive ho. Yeh policy hai. Koi universal number nahi hai, aur main kisi company ka number invent nahi karunga. Author ko khud approve karne dena ya na dena bhi policy hai. Review mein tone seedha rakho. Line galat hai, insaan nahi. Suggestion do, phir author decide kare. Chhota nit, jaise naam, alag hota hai blocking bug se. Blocking ka matlab merge nahi hona chahiye jab tak woh line theek na ho.

### 2.2 Checks aur protection

:::steps
title: Checks aur protection
subtitle: Jaise LinkedIn aur Checks aur protection
nodes: Check | Protect | Local
captions: ci | rule | still
pill: ok | focus
step: 1. Check | Check ek job ka pass ya fail hai. | focus: 0
step: 2. Protect | Protection host pe push ya merge ko rok sakti hai. | focus: 1
step: 3. Local | Local Git tab bhi merge kar sakta hai. | focus: 2
:::

CI continuous integration hai: har push ya PR pe ek script chalti hai. Sample YAML ek job hai jo ubuntu runner pe checkout karti hai aur echo demo chalati hai. Asli team yahan tests chalati hai. Is site ka build us workflow ko start nahi karta. Woh sirf YAML ka shape check kar sakta hai. Red check ka matlab script fail hui. Green ka matlab script pass hui. Green yeh prove nahi karta ki product sahi hai, sirf itna ki jo commands job mein thin woh pass ho gayi. Kamzor test green ho sakta hai. Review phir bhi zaroori hai.

Branch protection host ki setting hai. Woh direct push to main ko band kar sakti hai, force push ko band kar sakti hai, aur merge button ko tab tak disable rakh sakti hai jab tak approval aur checks na hon. Local repo mein aap phir bhi commit kar sakte ho. Push reject hoga. Error message padho. Use --force se override karne ki koshish mat karo jab protection jaan bujh kar lagi ho. Admin override bhi team ka trust tod sakta hai. Demo repo pe protection try kar sakte ho. Kisi company ke main branch pe experiment nahi.

## 3. Host ka merge

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Host ka merge
subtitle: Jaise LinkedIn Host ka merge dikhaye
nodes: Merge | Squash | Rebase
captions: parents | one | copy
pill: ok | focus
step: 1. Merge | Merge commit do parents rakhti hai. | focus: 0
step: 2. Squash | Squash base pe ek nayi commit banati hai. | focus: 1
step: 3. Rebase | Rebase merge commits ki nayi copies base pe rakhta hai. | focus: 2
:::

### 3.1 Teen styles

:::steps
title: Teen styles
subtitle: Jaise LinkedIn aur Teen styles
nodes: Merge | Squash | Rebase
captions: parents | one | copy
pill: ok | focus
step: 1. Merge | Merge commit do parents rakhti hai. | focus: 0
step: 2. Squash | Squash base pe ek nayi commit banati hai. | focus: 1
step: 3. Rebase | Rebase merge commits ki nayi copies base pe rakhta hai. | focus: 2
:::

Host ka merge button teen styles de sakta hai. Merge commit wahi Git merge hai, do parents ke saath. History mein feature ki alag line dikhti hai. Squash saari PR commits ko ek nayi commit mein jod kar base pe rakhta hai. Feature ki chhoti commits base ki history mein nahi aati. Unki ids base pe nahi hoti. Rebase merge, ya rebase and merge, feature commits ko base ki tip pe replay karta hai, nayi ids ke saath, bina merge commit ke. Teenon ka file result aksar same hota hai. History ka shape alag hota hai. Team ek style choose karti hai.

Squash ke baad local feature branch ko base se fast-forward nahi kiya ja sakta, kyunki uski commits base pe nahi hain. Aap branch delete kar dete ho. Agar aap usi branch pe aur kaam karoge to duplicate commits ka risk hai. Nayi branch base se nikalo. Rebase merge ke baad bhi ids alag hoti hain, isliye local branch ko reset ya delete karna padta hai. Merge commit style mein local branch often already merged dikhti hai aur -d se delete ho jaati hai. Style jaan-na isliye zaroori hai kyunki agli branch kaise banani hai, yeh style pe depend karta hai.

### 3.2 Description aur secret

:::steps
title: Description aur secret
subtitle: Jaise LinkedIn aur Description aur secret
nodes: Why | Link | Demo
captions: text | ticket | data
pill: ok | focus
step: 1. Why | Description mein kyun likho, password nahi. | focus: 0
step: 2. Link | Ticket id tab likho jab team use karti ho. | focus: 1
step: 3. Demo | Demo data fake rakho. | focus: 2
:::

PR body mein token, password, customer list, ya private URL mat daalna. Host pe description logs ki tarah reh jaati hai. Galat paste ko baad mein edit karna purani copy ko hamesha mita nahi deta, kyunki email aur backups ho sakte hain. Sample mein sirf demo word hai. Agar aapko config dikhana ho to secret ko placeholder banao, jaise token: demo. Asli value local env mein rehti hai, chapter ke baad ke courses mein. Yahan itna yaad rakho ki review text public ho sakta hai team ke andar, aur kabhi repo public ho to bahar bhi.

Draft pull request yeh kehti hai ki abhi merge mat karo, discussion shuru hai. Woh bhi host ka flag hai, Git ka nahi. Convert to ready hone ke baad hi required checks aur merge button normal hote hain, policy pe depend karta hai. Title chhota rakho, jaise Add dal to the demo menu. Body mein test steps likho jo koi doosra chala sake. Screenshot tab useful hai jab UI ho. Is course mein UI nahi hai. Command aur expected line kaafi hai. Example output ko asal production log mat kaho.

## 4. Agla kaam

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Agla kaam
subtitle: Jaise LinkedIn Agla kaam dikhaye
nodes: Delete | New | Sync
captions: label | base | main
pill: ok | focus
step: 1. Delete | Merged branch ka label hata do. | focus: 0
step: 2. New | Agla kaam nayi branch pe shuru karo. | focus: 1
step: 3. Sync | Pehle local main ko remote main se update karo. | focus: 2
:::

### 4.1 Branch ko band karna

:::steps
title: Branch ko band karna
subtitle: Jaise LinkedIn aur Branch ko band karna
nodes: Delete | New | Sync
captions: label | base | main
pill: ok | focus
step: 1. Delete | Merged branch ka label hata do. | focus: 0
step: 2. New | Agla kaam nayi branch pe shuru karo. | focus: 1
step: 3. Sync | Pehle local main ko remote main se update karo. | focus: 2
:::

PR merge hone ke baad git fetch origin karo. Local main ko origin/main se update karo, fast-forward se agar style merge commit ya rebase merge ho aur aapne local commits na jodi hon. Phir nayi branch us updated main se banao. Purani feature branch ko delete karo, local aur remote, jab team ka habit ho. Host aksar button deta hai delete branch. Us button se objects nahi mit-te jab tak base history unhe refer kare. Squash mein base pe nayi ek commit un files ko rakhti hai. Purani feature ids base pe nahi hoti.

Agar review ne changes maange, to wahi branch pe commit karke push karo. Nayi PR mat kholo jab tak topic hi na badal jaaye. Force push personal branch pe tab theek hai jab reviewers ko pata ho aur lease use ho. Shared branch pe naya commit zyada safe hai, kyunki force unke local checkout ko tod sakta hai. Har push checks ko dubara chala sakti hai. Green ka wait karo. Phir merge button, ya team ka auto-merge agar policy ho. Auto-merge bhi checks ke baad hi hota hai. Woh insaan ki jagah nahi leta jab approval required ho.

### 4.2 Interview mein kaise bolo

:::steps
title: Interview mein kaise bolo
subtitle: Jaise LinkedIn aur Interview mein kaise bolo
nodes: Object | Diff | Style
captions: no | three | team
pill: ok | focus
step: 1. Object | PR Git object nahi hai. | focus: 0
step: 2. Diff | Diff aksar three-dot hota hai. | focus: 1
step: 3. Style | Merge style team choose karti hai. | focus: 2
:::

Ek minute ka jawab yeh hai. Main feature branch banata hoon, commits karta hoon, push karta hoon, aur host pe pull request kholta hoon. Reviewer diff padhta hai. CI check chalti hai. Protection merge ko tab tak rokti hai jab tak approval aur green check na hon. Phir team ka style, merge commit, squash, ya rebase merge, base ko update karta hai. Main local main ko fetch karke agla kaam nayi branch pe shuru karta hoon. Is jawab mein koi fake metric nahi hai. Aap tool ke steps bol rahe ho.

Agar interviewer pooche ki GitHub ke bina kya hoga, to bolo Git kaafi hai objects ke liye. Review ke liye aap mail mein patch bhej sakte ho, git format-patch aur git am, lekin team ko comment thread nahi milta. Host wahi thread aur checks jodta hai. Doosra host ho to naam badal jaata hai, idea nahi. GitLab merge request kehta hai. Bitbucket pull request kehta hai. Aapke sample commands gh use karte hain, jo GitHub CLI hai. Dusre host pe uski apni CLI hoti hai. Concepts ko CLI se mat baandho.

## 5. Commands aur config

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek team jaise LinkedIn ek branch ko pull request se review kar sakti hai. Yeh LinkedIn ka private tool nahi hai, sirf review flow ka idea hai.
en: A team like LinkedIn can review a branch through a pull request. This is not a private tool from LinkedIn. It is the ordinary review flow.
:::

:::steps
title: Config
subtitle: Jaise LinkedIn config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise LinkedIn config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

gh GitHub CLI hai. URL example hai, koi live company pull request nahi. Pehle branch push ho chuki honi chahiye.

```bash open-pr.sh
git push -u origin feature/menu
gh pr create --base main --head feature/menu --title "Add dal" --body "Demo change for review."
```

Example output, CI mein nahi chalta:

```output
branch 'feature/menu' set up to track 'origin/feature/menu'.
https://github.com/demo-org/demo-repo/pull/12
```

Yeh GitHub Actions ka chhota workflow hai. Yeh site is job ko start nahi karti. echo demo ke alawa yahan koi deploy nahi hai.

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

Example output, CI mein nahi chalta:

```output
unit
demo
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise LinkedIn ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A pull request is a review record on the host, not a Git object. | Pull request host pe review record hai, Git object nahi.
line: I push the branch first. The pull request is a second step. | Main pehle branch push karta hoon. Pull request doosra step hai.
line: The diff is usually three-dot, from the merge base to my branch. | Diff aksar three-dot hota hai, merge base se meri branch tak.
line: A green check means the job passed, not that the product is perfect. | Green check ka matlab hai job pass hui, yeh nahi ki product perfect hai.
line: Squash puts one new commit on the base and drops my old ids from that history. | Squash base pe ek nayi commit rakhta hai aur meri purani ids us history se hata deta hai.
line: I do not put a token or a customer list in the description. | Main description mein token ya customer list nahi rakhta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Git aur host.** git remote -v origin ka URL dikhata hai. URL SSH ho sakta hai ya HTTPS. Dono sirf transport hain. Push objects aur refs bhejta hai. Woh pull request nahi kholta. PR tab banta hai jab aap host ki API ya website pe kehte ho ki head branch ko base branch se compare karo. gh pr create woh API call karta hai. Bina gh ke aap browser mein button daba sakte ho. Dono ka result host pe record hai, .git/objects mein naya object type nahi. Isliye interview mein yeh mat bolo ki PR ek Git commit type hai.
- **2. Review.** Achha PR description batati hai problem kya thi, aapne kya badla, aur test kaise kiya. Description host pe rehti hai. Use commit message se replace mat samjho. Dono useful hain. Reviewer line pe comment kar sakta hai. Aap naya commit push karte ho, ya personal branch ho to rebase karke push karte ho. Purana comment us line se jud sakta hai ya outdated ho sakta hai. Host yeh track karta hai. Git sirf nayi commit jaanta hai. Review ko resolve karna host ka button hai. git commit se comment resolved nahi hota.
- **3. Host ka merge.** Host ka merge button teen styles de sakta hai. Merge commit wahi Git merge hai, do parents ke saath. History mein feature ki alag line dikhti hai. Squash saari PR commits ko ek nayi commit mein jod kar base pe rakhta hai. Feature ki chhoti commits base ki history mein nahi aati. Unki ids base pe nahi hoti. Rebase merge, ya rebase and merge, feature commits ko base ki tip pe replay karta hai, nayi ids ke saath, bina merge commit ke. Teenon ka file result aksar same hota hai. History ka shape alag hota hai. Team ek style choose karti hai.
- **4. Agla kaam.** PR merge hone ke baad git fetch origin karo. Local main ko origin/main se update karo, fast-forward se agar style merge commit ya rebase merge ho aur aapne local commits na jodi hon. Phir nayi branch us updated main se banao. Purani feature branch ko delete karo, local aur remote, jab team ka habit ho. Host aksar button deta hai delete branch. Us button se objects nahi mit-te jab tak base history unhe refer kare. Squash mein base pe nayi ek commit un files ko rakhti hai. Purani feature ids base pe nahi hoti.

## Practice Questions

1. Pull request Git object kyun nahi hai?

:::answer
**Jawab:** Objects blob, tree, aur commit hain. PR host ka review record hai.

1. Push sirf objects aur refs bhejta hai.
2. PR head aur base branch ki comparison hai.
3. Comments host ke database mein rehte hain.
4. git log mein PR tabhi dikhta hai jab message mein likha ho.

**Edges:** Fork bhi alag repo hai, special object nahi. Woh tab chahiye jab seedha push ka right na ho.
:::

2. Three-dot diff PR mein kyun dikhta hai?

:::answer
**Jawab:** Woh head ka woh kaam dikhata hai jo merge-base ke baad aaya, base ki purani history dobara nahi.

1. Base aksar main hoti hai.
2. Head aapki feature branch hoti hai.
3. Do-dot diff dono taraf ke changes mila sakta hai.
4. Lambi branch base ko beech mein update na kare to conflict badhta hai.

**Edges:** Ek PR mein do topics mat daalo. Ek galat hissa poori request ko rok deta hai.
:::

3. Green check kya prove karta hai?

:::answer
**Jawab:** Sirf itna ki job ki commands pass hui. Yeh poore product ki sahi pakad nahi hai.

1. CI har push ya PR pe script chala sakti hai.
2. Sample job echo demo karti hai.
3. Kamzor test bhi green ho sakta hai.
4. Review phir bhi chahiye.

**Edges:** Yeh site workflow ko start nahi karti. Woh YAML ka shape check kar sakti hai.
:::

4. Squash merge ke baad purani branch ka kya hota hai?

:::answer
**Jawab:** Base pe ek nayi commit aati hai. Feature ki purani ids base pe nahi hoti, isliye branch ko fast-forward nahi kar sakte.

1. Files us nayi commit mein ho sakti hain.
2. Branch delete kar dena safer hai.
3. Usi branch pe aage kaam karne se duplicate commits ka risk hai.
4. Agla kaam updated main se nayi branch pe shuru karo.

**Edges:** Merge commit style mein do parents rehte hain aur -d aksar branch ko merged maanta hai.
:::

5. Branch protection local merge ko kaise rokti hai?

:::answer
**Jawab:** Woh local merge nahi rokti. Woh remote push ya host ke merge button ko rokti hai.

1. Aap local commit kar sakte ho.
2. Push reject ho sakta hai.
3. Force se protection ko override mat karo.
4. Demo repo pe try karo, company main pe nahi.

**Edges:** Approval ka koi universal number nahi hai. Team policy number choose karti hai.
:::

6. Review comment resolve kaun karta hai?

:::answer
**Jawab:** Host ka button. git commit comment ko resolved nahi karta.

1. Comment host ke database mein hai.
2. Nayi commit sirf code badalti hai.
3. Purana comment outdated ho sakta hai.
4. Blocking comment ke bina merge nahi hona chahiye.

**Edges:** Description mein token ya customer list mat likho. Placeholder demo rakho.
:::

## Assignment

Apna demo repo banao, feature/menu push karne layak do commits rakho, aur ek YAML file likho jaise chapter ka workflow hai, lekin use company repo mein mat daalna. gh ho to ek private demo repo pe PR khol sakte ho. Na ho to browser ke steps likh kar rakho: base, head, title, body, aur test command. Phir teen merge styles ko apne words mein likho ki history ka shape kya banta hai. Kisi asal company pull request ka number, diff, ya reviewer naam copy mat karna. Description mein koi secret mat likhna.

## Q&A

:::qa
Git aur GitHub ko ek line mein kaise alag karoge?
---
Git objects aur history ka tool hai jo aapki machine pe chalta hai. GitHub ek host hai jo us repo ko rakhta hai aur pull request, comments, checks, aur permissions jodta hai. Push Git ka command hai. PR host ka record hai. Dono ke bina ek doosre ke aap kaam kar sakte ho: local Git bina host ke, aur doosra host bina GitHub ke.

GitLab isi idea ko merge request kehta hai. Bitbucket pull request kehta hai. gh sirf GitHub CLI hai. Interview mein concept bolo, phir CLI ka naam. Fork ek alag repo copy hai, tab jab seedha push allowed na ho.
:::

:::qa
Pull request kholte waqt base aur head kya hain?
---
Base woh branch hai jisme aap jodna chahte ho, aksar main. Head woh branch hai jisme aapka naya kaam hai, jaise feature/menu. Host un commits ko dikhata hai jo head se reachable hain aur base se nahi. Diff aksar three-dot hota hai, merge-base se head tak.

Pehle git push -u origin feature/menu. Phir gh pr create ya browser. Description mein problem, change, aur test likho. Secret mat likho. Chhota PR rakho. Do topics ko alag requests mein tod do taaki ek bug doosre ko na roke.
:::

:::qa
CI check aur code review alag kyun hain?
---
Check ek script ka pass ya fail hai. Sample mein woh echo demo hai. Green ka matlab woh commands pass hui, yeh nahi ki product sahi hai. Review ek insaan ka padhna hai: design, naam, edge, aur tests ka matlab. Dono chahiye.

Protection merge button ko tab tak rok sakti hai jab tak check green na ho aur approval na ho. Kitni approvals, yeh team policy hai. Koi company number yahan nahi hai. Local Git merge kar sakta hai. Remote push protection se reject ho sakta hai. Force se use mat todo.
:::

:::qa
Teen merge styles history ko kaise badalte hain?
---
Merge commit do parents rakhti hai aur feature ki line dikhti hai. Squash ek nayi commit base pe banati hai. Chhoti feature commits base pe nahi aati. Rebase merge un commits ki nayi copies base ki tip pe rakhta hai, bina merge commit ke. Files aksar same hoti hain. Ids aur parents alag hote hain.

Squash ya rebase merge ke baad purani local branch ko base se fast-forward mat samjho. Use delete karo aur agla kaam nayi branch pe shuru karo. Merge commit style mein -d aksar kaam karta hai kyunki commits reachable rehti hain.
:::

:::qa
Review changes aane pe kya karte ho?
---
Wahi branch pe code theek karke naya commit push karo. Nayi PR tab hi kholo jab topic badal gaya ho. Personal branch pe reviewers ki marzi se rebase aur force-with-lease ho sakta hai. Shared branch pe naya commit safer hai. Har push checks dubara chala sakti hai.

Comment host pe rehta hai. git commit use resolved nahi karta. Blocking comment ke bina merge mat karo. Description update karo agar test steps badle. Secret paste ho gaya ho to use placeholder se badlo aur team ko bolo, sirf edit ko kaafi mat samjho.
:::

:::qa
Bina GitHub ke review kaise hota?
---
Git objects ke liye host zaroori nahi. Aap git format-patch se patch files bana sakte ho aur git am se lagaa sakte ho. Yeh mail workflow hai. Isme comment thread, required check, aur merge button nahi hota. Team ko woh chahiye to koi host chahiye.

Naam badalte hain. Idea nahi badalta: head ko base se compare karo, insaan padhe, machine check kare, phir history ko ek chosen style se jodo. CLI ko concept se alag rakho. Sample URL example hai, kisi company ka live request nahi.
:::


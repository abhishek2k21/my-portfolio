---
title: IAM
slug: iam
section: aws
code: none
description: "IAM Identity and Access Management hai: kaun sa principal kaun si action call kar sakta hai."
tags: [iam, aws, policy, least-privilege]
---

## Introduction

IAM ka matlab Identity and Access Management hai. Yeh woh service hai jo decide karti hai kaun sa principal kaun si API action kis resource pe call kar sakta hai. Principal kaun hai, Action kya hai, Resource kaun si cheez hai. Docs: [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html). JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Sample policy sirf s3:ListAllMyBuckets allow karti hai, Resource star pe, kyunki yeh list action account-wide hoti hai aur star maangti hai. Yeh object read allow nahi karti. Account id nahi hai, isliye user ARN invent nahi hua. Action star aur Resource star ek saath starter policy nahi hai. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.

## 1. Who, what, which

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Who, what, which
subtitle: Jaise Razorpay teen sawal dikhaye
nodes: Principal | Action | Resource
captions: principal | action | resource
pill: ok | focus
step: 1. Principal | Principal kaun hai. | focus: 0
step: 2. Action | Action kya call hai. | focus: 1
step: 3. Resource | Resource kaun si cheez hai. | focus: 2
:::

### 1.1 Three words

:::steps
title: Three words
subtitle: Jaise Razorpay aur Three words
nodes: Principal | Action | Resource
captions: principal | action | resource
pill: ok | focus
step: 1. Principal | Principal kaun hai. | focus: 0
step: 2. Action | Action kya call hai. | focus: 1
step: 3. Resource | Resource kaun si cheez hai. | focus: 2
:::

Policy statement in teen ko jodti hai. Allow ka matlab yeh call ho sakti hai. Deny ka matlab nahi. Sample mein Effect Allow hai aur Action ek hi hai. Agar aap Action ko star kar doge to bahut saari calls khul jayengi. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

Principal is JSON mein nahi hai kyunki yeh identity policy ka shape hai jo user ya role pe attach hoti hai. Resource policy, jaise S3 wali, principal andar likhti hai. Dono ko mix mat karna. Yeh file identity policy hai. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

### 1.2 Least privilege

:::steps
title: Least privilege
subtitle: Jaise Razorpay aur Least privilege
nodes: Small | Need | Add
captions: small | need | add
pill: ok | focus
step: 1. Small | Small permission se shuru karo. | focus: 0
step: 2. Need | Need ho tab action jodo. | focus: 1
step: 3. Add | Add star se mat shuru karo. | focus: 2
:::

Least privilege ka matlab hai sirf woh action do jo kaam ke liye chahiye. List buckets ke liye ListAllMyBuckets kaafi hai. GetObject mat jodna jab tak object padhna zaroori na ho. Interview mein yahi example safe hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

Admin policy, Action star Resource star, seekhne ke liye mat banwana. Woh bill, delete, aur data sab khol deti hai. Demo user ko chhoti policy do. Root user ko roz ke kaam se door rakho. Root ka password is page pe nahi hai. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

## 2. This allow is narrow

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: This allow is narrow
subtitle: Jaise Razorpay ek list action dikhaye
nodes: List | Star | NotRead
captions: list | star | notread
pill: ok | focus
step: 1. List | List account-wide hai. | focus: 0
step: 2. Star | Star is action ke liye chahiye. | focus: 1
step: 3. NotRead | NotRead matlab GetObject nahi. | focus: 2
:::

### 2.1 Why Resource star

:::steps
title: Why Resource star
subtitle: Jaise Razorpay aur Why Resource star
nodes: List | Star | NotRead
captions: list | star | notread
pill: ok | focus
step: 1. List | List account-wide hai. | focus: 0
step: 2. Star | Star is action ke liye chahiye. | focus: 1
step: 3. NotRead | NotRead matlab GetObject nahi. | focus: 2
:::

s3:ListAllMyBuckets Resource star maangta hai kyunki woh kisi ek bucket ka nahi, account ke buckets ki list hai. Star yahan poora S3 admin nahi hai. Action limited hai. Docs policies: [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html). Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Agar koi star dekh kar ghabraaye to Action array padho. Usme ek string hai. GetObject, PutObject, DeleteBucket nahi hain. Sid ListBucketsOnly wahi baat kehta hai. Naam jhoot nahi bolna chahiye. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 2.2 No invented user

:::steps
title: No invented user
subtitle: Jaise Razorpay aur No invented user
nodes: User | Arn | Attach
captions: user | arn | attach
pill: ok | focus
step: 1. User | User ARN yahan nahi. | focus: 0
step: 2. Arn | Arn account id maangta. | focus: 1
step: 3. Attach | Attach aap baad mein karoge. | focus: 2
:::

User ya role ka ARN account id ke bina poora nahi banta. Isliye sample mein user ka naam bhi fake account ke saath nahi likha. Aap apne account mein user banaoge aur policy attach karoge. Woh id yahan paste mat karna. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Access key ko policy file mein mat likhna. Key secret hai. IAM user banane ke baad key sirf ek baar dikhti hai. Use password manager mein rakho, git mein nahi. Sample mein AccessKey field hai hi nahi. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 3. Users, roles, groups

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Users, roles, groups
subtitle: Jaise Razorpay teen identities dikhaye
nodes: User | Role | Group
captions: user | role | group
pill: ok | focus
step: 1. User | User insaan ke liye hai. | focus: 0
step: 2. Role | Role machine ya service ke liye. | focus: 1
step: 3. Group | Group policies ikatthi karta hai. | focus: 2
:::

### 3.1 Role for a machine

:::steps
title: Role for a machine
subtitle: Jaise Razorpay aur Role for a machine
nodes: User | Role | Group
captions: user | role | group
pill: ok | focus
step: 1. User | User insaan ke liye hai. | focus: 0
step: 2. Role | Role machine ya service ke liye. | focus: 1
step: 3. Group | Group policies ikatthi karta hai. | focus: 2
:::

Insaan ke liye IAM user, aur EC2 ya Lambda ke liye role better default hai. Role temporary credentials deta hai. Lambi access key machine pe chipkana buri aadat hai. Sample policy role pe bhi lag sakti hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

Group se aap ek policy kai users pe laga sakte ho. Har user pe alag copy mat rakho warna update bhool jaate ho. Yeh organization design hai, kisi company ka private chart nahi. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 3.2 Root stays unused

:::steps
title: Root stays unused
subtitle: Jaise Razorpay aur Root stays unused
nodes: Root | Mfa | Daily
captions: root | mfa | daily
pill: ok | focus
step: 1. Root | Root roz use mat karo. | focus: 0
step: 2. Mfa | Mfa root pe hona chahiye. | focus: 1
step: 3. Daily | Daily user alag ho. | focus: 2
:::

Root user poore account ka malik hota hai. Use roz ke deploy ke liye mat use karo. MFA laga ke use lock kar do. Roz ka kaam chhote user ya role se karo. Root password is lesson mein nahi hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

MFA ka matlab hai password ke saath ek aur factor, jaise ek app code. Sample JSON MFA enable nahi karta. Woh console ka alag step hai. Yahan se koi user create nahi hota. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

## 4. Read the policy

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Read the policy
subtitle: Jaise Razorpay ek allow dikhaye
nodes: Version | Sid | Action
captions: version | sid | action
pill: ok | focus
step: 1. Version | Version language date hai. | focus: 0
step: 2. Sid | Sid naam hai. | focus: 1
step: 3. Action | Action ek string hai. | focus: 2
:::

### 4.1 Four fields

:::steps
title: Four fields
subtitle: Jaise Razorpay aur Four fields
nodes: Version | Sid | Action
captions: version | sid | action
pill: ok | focus
step: 1. Version | Version language date hai. | focus: 0
step: 2. Sid | Sid naam hai. | focus: 1
step: 3. Action | Action ek string hai. | focus: 2
:::

Version phir se 2012-10-17 hai. Sid ListBucketsOnly hai. Effect Allow hai. Action array mein ek hi action hai. Resource star hai. In panch baaton ke baad policy khatam hai. Koi Condition nahi hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Example output allowed action ka naam likhta hai aur GetObject absent likhta hai. Yeh simulator ka live result nahi hai. Jab aap policy simulator chalaoge tab apne user se test karna. Yahan koi user nahi hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

### 4.2 What you add later

:::steps
title: What you add later
subtitle: Jaise Razorpay aur What you add later
nodes: Need | Action | Stop
captions: need | action | stop
pill: ok | focus
step: 1. Need | Need pehle likho. | focus: 0
step: 2. Action | Action ek ek karke jodo. | focus: 1
step: 3. Stop | Stop star se pehle. | focus: 2
:::

Agar baad mein object padhna ho to alag statement mein s3:GetObject likho, resource ko us bucket ARN pe tight karo. List wali statement ko mat khol dena. Bucket naam placeholder rahe jab tak aapka bucket na ho. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

Company box Razorpay ka homepage hai. Yeh unke IAM users ka count nahi hai. Sirf itna hai ki ek payments system permissions ko chhota rakh sakta hai. Private role names invent nahi karne. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Config
subtitle: Jaise Razorpay config file padhe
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
subtitle: Jaise Razorpay config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh IAM policy asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json list-buckets.json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListBucketsOnly",
      "Effect": "Allow",
      "Action": ["s3:ListAllMyBuckets"],
      "Resource": "*"
    }
  ]
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
Allow s3:ListAllMyBuckets
GetObject absent
no account id
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Razorpay ek command chalaye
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
line: IAM decides which principal may call which action. | IAM decide karta hai kaun si action allowed hai.
line: This policy only allows listing buckets. | Yeh policy sirf buckets list karne deti hai.
line: Resource star here is not admin. | Yahan resource star admin nahi hai.
line: Do not put an access key in git. | Access key git mein mat daalo.
line: Use a role for a machine, not a long key. | Machine ke liye role use karo, lambi key nahi.
line: No account id is written in this policy. | Is policy mein account id nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Who, what, which.** Policy statement in teen ko jodti hai. Allow ka matlab yeh call ho sakti hai. Deny ka matlab nahi. Sample mein Effect Allow hai aur Action ek hi hai. Agar aap Action ko star kar doge to bahut saari calls khul jayengi. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.
- **2. This allow is narrow.** s3:ListAllMyBuckets Resource star maangta hai kyunki woh kisi ek bucket ka nahi, account ke buckets ki list hai. Star yahan poora S3 admin nahi hai. Action limited hai. Docs policies: [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html). Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.
- **3. Users, roles, groups.** Insaan ke liye IAM user, aur EC2 ya Lambda ke liye role better default hai. Role temporary credentials deta hai. Lambi access key machine pe chipkana buri aadat hai. Sample policy role pe bhi lag sakti hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.
- **4. Read the policy.** Version phir se 2012-10-17 hai. Sid ListBucketsOnly hai. Effect Allow hai. Action array mein ek hi action hai. Resource star hai. In panch baaton ke baad policy khatam hai. Koi Condition nahi hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. IAM ki definition kya hai?

:::answer
**Jawab:** Identity and Access Management: kaun si principal kaun si action kis resource pe kar sakti hai.

1. Principal kaun hai.
2. Action kya hai.
3. Resource kaun si cheez hai.

**Edges:** Yeh password manager nahi hai.
:::

2. ListAllMyBuckets GetObject kyun nahi hai?

:::answer
**Jawab:** List sirf bucket names dikhati hai. Get object padhti hai.

1. Action array mein ek string hai.
2. Star resource is list ke liye hai.
3. Admin star yahan nahi.

**Edges:** Sid naam jhoot nahi bolna chahiye.
:::

3. Identity policy aur bucket policy alag kyun hain?

:::answer
**Jawab:** Identity policy user ya role pe lagti hai. Bucket policy principal andar likhti hai.

1. Is file mein Principal key nahi.
2. S3 chapter wali file resource policy thi.
3. Dono ko copy karke mix mat karo.

**Edges:** Allow aur Deny ka matlab same rehta hai.
:::

4. Account id is policy mein kyun nahi?

:::answer
**Jawab:** User ARN account id maangta hai, aur main use invent nahi karta.

1. Attach aap baad mein karoge.
2. Access key file mein nahi.
3. Id yahan paste mat karna.

**Edges:** Root password bhi yahan nahi hai.
:::

5. Role user se better kab hai?

:::answer
**Jawab:** Machine ya Lambda ke liye, kyunki credentials temporary hote hain.

1. Lambi key machine pe mat chipkao.
2. Group se policy share hoti hai.
3. Yeh private chart nahi hai.

**Edges:** Sample policy role pe lag sakti hai.
:::

6. Action star Resource star kyun mana hai?

:::answer
**Jawab:** Woh admin jaisa hota hai aur delete tak khol deta hai.

1. Chhoti policy se shuru karo.
2. Root roz mat use karo.
3. MFA console ka step hai.

**Edges:** Sample MFA enable nahi karta.
:::

## Assignment

Paper pe ek identity policy likho jo sirf s3:ListAllMyBuckets allow kare, Resource star ke saath. GetObject mat likho. User ARN mat likho. Neeche teen lines: IAM ki definition, least privilege ka matlab, aur access key file mein kyun nahi. Koi 12 digit account id mat likhna.

## Q&A

:::qa
IAM ko ek sentence mein kaise bolenge?
---
IAM decide karta hai kaun sa principal kaun si action kis resource pe call kar sakta hai. Principal kaun hai, action kya hai, resource kaun si cheez hai.

Sample is definition ko chhoti allow se dikhata hai: sirf list buckets. Account id invent nahi hoti.
:::

:::qa
Resource star is policy mein safe kaise hai?
---
Kyunki action sirf ListAllMyBuckets hai, jo account-wide list hai aur star maangti hai. GetObject us array mein nahi hai. Star yahan admin nahi hai.

Agar Action bhi star ho jaye to baat badal jaati hai. Us combination se shuru mat karo. Sid ko ListBucketsOnly hi rehne do jab tak action wahi hai.
:::

:::qa
Identity policy mein Principal key kyun nahi?
---
Kyunki policy user ya role pe attach hoti hai, principal bahar se aata hai. S3 bucket policy principal andar likhti hai. Dono shapes alag hain.

Sample ko bucket policy mein copy karke Principal expect mat karo. Pehle file ka type pehchano.
:::

:::qa
Access key ko git se door kyun rakhte hain?
---
Key secret hai aur ek baar dikhti hai. Repo mein chali gayi to history mein reh jaati hai. Password manager use karo. Sample mein AccessKey field nahi hai.

Machine pe lambi key chipkane se role better hai. Role temporary credentials deta hai. Yeh private company chart nahi hai.
:::

:::qa
Root user ko roz kyun nahi use karte?
---
Root poore account ka malik hai. Roz ka deploy chhote user ya role se hona chahiye. MFA root pe lagao aur use alag rakho. Password is page pe nahi hai.

Sample JSON MFA enable nahi karta. Woh console ka step hai. Yahan se koi user create nahi hota.
:::

:::qa
Example output simulator result kyun nahi hai?
---
Kyunki yahan koi user nahi hai aur API call nahi hui. Output sirf allowed action aur missing GetObject dikhata hai. Apna test apne user se karna.

Policy ko padh kar Action array gin lo. Ek string honi chahiye. Star resource ko admin mat samajhna jab tak action limited hai.
:::


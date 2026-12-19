---
title: "IAM"
slug: iam
section: aws
description: "IAM decide karta hai kaun si action allowed hai. Sample sirf s3:ListAllMyBuckets allow karta hai."
tags: ["iam", "aws", "policy"]
code: none
template: concept
---

## Why it matters

Action star aur Resource star ek saath de doge to delete aur data dono khul jaate hain. Access key file mein ho to git use pakad leti hai. Asli job mein policy sirf woh action allow karti hai jo kaam ke liye chahiye. Interviewer least privilege, user, aur role poochta hai. Yeh chapter woh permission sikhata hai. Sample mein user ARN nahi hai, kyunki ARN account ke andar banta hai. Root roz nahi chalta. Yeh page AWS call nahi karti.

## Definition

IAM, yaani Identity and Access Management, woh service hai jo decide karti hai kaun sa principal kaun si API action kis resource pe call kar sakta hai. English mein principal kaun hai, action kya hai, aur resource kaun si cheez hai. Allow ka matlab yeh call ho sakti hai. Deny ka matlab nahi.

Chhota example sirf `s3:ListAllMyBuckets` allow karta hai, `Resource` `*` pe. Yeh list action account-wide hoti hai. Object read allow nahi hai. `GetObject` is file mein nahi hai. Account id is file mein nahi hai, isliye sample mein user ARN bhi nahi hai. Yeh identity policy ka shape hai.

## How it works

### Teen shabd: kaun, kya, kis pe

Policy statement principal, action, aur resource ko jodti hai. Is JSON mein `Effect` `Allow` hai aur `Action` ek hi string hai. Action ko star kar doge to bahut si calls khul jayengi. Principal is JSON mein nahi hai, kyunki yeh identity policy hai jo user ya role pe attach hoti hai. Resource policy, jaise S3 bucket policy, principal andar likhti hai. Dono ko mix mat karna. Docs [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) pe naam check karo.

Least privilege ka matlab hai sirf woh action do jo kaam ke liye chahiye. List buckets ke liye `s3:ListAllMyBuckets` kaafi hai. `GetObject` mat jodna jab tak object padhna zaroori na ho. Admin policy, Action star aur Resource star, seekhne ke liye mat banwana. Woh bill, delete, aur data sab khol deti hai. Demo user ko chhoti policy do.

### Resource star yahan admin nahi hai

`s3:ListAllMyBuckets` `Resource` `*` maangta hai kyunki woh kisi ek bucket ka nahi, account ke buckets ki list hai. Star yahan poora S3 admin nahi hai. Action limited hai. Policies ka page [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) hai. Agar star dekh kar ghabrao to Action array padho. Usme ek string hai. `GetObject`, `PutObject`, aur `DeleteBucket` nahi hain. `Sid` `ListBucketsOnly` wahi baat kehta hai. Naam jhoot nahi bolna chahiye.

Example output allowed action ka naam likhta hai aur `GetObject absent` likhta hai. Yeh simulator ka live result nahi hai. Jab policy simulator chalao tab apne user se test karna. Yahan koi user nahi hai.

### User ARN account mein banta hai

User ya role ka ARN account id ke bina poora nahi banta. Isliye sample mein user ka naam fake account ke saath nahi likha. Aap apne account mein user banaoge aur policy attach karoge. Woh id yahan paste mat karna. Access key ko policy file mein mat likhna. Key secret hai. IAM user banane ke baad key sirf ek baar dikhti hai. Use password manager mein rakho, git mein nahi. Sample mein `AccessKey` field hai hi nahi.

Insaan ke liye IAM user hota hai. EC2 ya Lambda ke liye role temporary credentials deta hai. Lambi access key machine pe chipkana buri aadat hai. Sample policy role pe bhi lag sakti hai. Group se aap ek policy kai users pe laga sakte ho. Har user pe alag copy mat rakho, warna update bhool jaate ho. Yeh organization ka idea hai, kisi company ka private chart nahi.

### Root roz ke kaam se door

Root user poore account ka malik hota hai. Use roz ke deploy ke liye mat use karo. MFA laga ke use alag rakho. Roz ka kaam chhote user ya role se karo. Root password is lesson mein nahi hai. MFA ka matlab hai password ke saath ek aur factor, jaise ek app code. Sample JSON MFA enable nahi karta. Woh console ka alag step hai. Yahan se koi user create nahi hota.

| | IAM user | IAM role |
| --- | --- | --- |
| Kya hai | Insaan ki identity | Machine ya service ki identity |
| Syntax | User pe policy attach | Role pe wahi policy attach |
| Kab use karo | Jab koi insaan console ya CLI chalaye | Jab EC2 ya Lambda call kare |
| Speed ya memory | Lambi access key, rotate karni padti hai | Temporary credentials, key chipakti nahi |
| Common pitfall | Key ko git mein commit kar dena | Action star de dena role ko |

Machine ke liye role choose karo, kyunki temporary credentials lambi access key se kam leak karte hain.

### Baad mein kya jodoge

Agar object padhna ho to alag statement mein `s3:GetObject` likho, resource ko us bucket ke ARN pe tight karo. List wali statement ko mat khol dena. Bucket naam placeholder rahe jab tak aapka bucket na ho. `Version` `2012-10-17` policy language ki date hai. Condition is sample mein nahi hai. Account id, password, aur asli bucket name file mein nahi hain.

Policy simulator tab chalana jab apna user ho. Yahan koi user nahi hai, isliye example output live allow nahi dikhata. Group ek policy ko kai logon pe lagata hai. Har user pe alag JSON copy rakhoge to ek update chhoot jayega. Machine pe lambi key ki jagah role lagao. Key rotate karna bhoolna common leak hai. Root ko MFA ke saath alag rakho, roz ke CLI se nahi.

## Example

Neeche ki identity policy sirf buckets list karne deti hai. User ARN nahi hai. Account id gayab hai.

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

Pehle andaaza lagao ki GetObject allowed hoga ya nahi.

```output
shape accepted
Allow s3:ListAllMyBuckets
GetObject absent
no account id
```

Output ek action allow dikhata hai. `GetObject` absent hai. Account id nahi hai. Yeh site ne policy simulator nahi chalaya.

Khud try karo. `Resource` `*` is policy mein S3 admin kyun nahi hai?

:::answer
Action array mein sirf `s3:ListAllMyBuckets` hai. Yeh list account ke buckets ki hai, isliye resource star maangti hai. `GetObject`, `PutObject`, aur `DeleteBucket` nahi hain. Star tab admin banta hai jab action bhi star ho. Yahan action ek string hai.
:::

## Common mistakes

- Action star aur Resource star wali admin policy seekhne ke liye bana dena.
- `GetObject` list wali statement mein jod dena, jab object padhna zaroori hi nahi.
- User ARN mein account id invent kar dena. Sample mein ARN hai hi nahi.
- Access key ko policy file ya git mein rakh dena. Key sirf ek baar dikhti hai.
- Root user se roz ka deploy kar dena. Chhota user ya role use karo.

## Summary

- **IAM.** Principal, action, aur resource decide karte hain ki call ho sakti hai ya nahi.
- **Allow.** Sample sirf `s3:ListAllMyBuckets` allow karta hai. `GetObject` absent hai.
- **Star.** Resource star is list ke liye hai. Action star ke bina yeh admin nahi hai.
- **Role.** Machine ke liye role temporary credentials deta hai. Lambi key mat chipkao.
- **Root.** Roz ke kaam se door rakho. Is sample mein user ARN nahi hai.

Agle chapter VPC mein aap private network, CIDR, aur security group padhoge.

## Practice

1. Is policy se object read kyun nahi hota?

:::answer
Action array mein sirf `s3:ListAllMyBuckets` hai. `GetObject` likha hi nahi hai. List buckets ka matlab account ke bucket naam dekhna hai, object ke bytes padhna nahi. Object padhna ho to alag statement mein `s3:GetObject` likho aur resource ko us bucket ARN pe tight karo. List wali line ko mat kholna.
:::

2. Identity policy aur bucket policy mein principal ka farak kya hai?

:::answer
Identity policy user ya role pe attach hoti hai, isliye principal JSON ke andar nahi hota. Resource policy, jaise S3 wali, principal andar likhti hai. Sample identity policy hai. Dono ko mix mat karna. Account id is file mein nahi hai, isliye sample mein user ARN bhi nahi hai.
:::

## Interview Q&A

:::qa
Least privilege ko is sample se kaise dikhao ge?
---
Policy sirf s3:ListAllMyBuckets allow karti hai. GetObject, PutObject, aur DeleteBucket nahi hain. Resource star isliye hai kyunki list action kisi ek bucket ki nahi, account ke buckets ki list hai. Action limited hai, isliye star admin nahi hai. Admin policy, action star aur resource star, demo user ko mat dena. Woh delete aur data dono khol deti hai.
:::

:::qa
IAM user aur role kab chunte ho?
---
Insaan ke liye IAM user hota hai. EC2 ya Lambda ke liye role chunte hain, kyunki role temporary credentials deta hai. Lambi access key machine pe chipkana leak ka risk hai. Wahi chhoti policy role pe bhi lag sakti hai. Group se ek policy kai users pe lagti hai, taaki har user pe alag copy update bhool na jaaye.
:::

:::qa
Access key file mein kyun nahi likhte?
---
Key secret hai. IAM user banane ke baad woh sirf ek baar dikhti hai. Use password manager mein rakho, git mein nahi. Sample mein AccessKey field hai hi nahi. User ARN bhi nahi hai, kyunki ARN account id ke bina poora nahi banta aur woh id account ke andar banti hai. Policy sirf action aur resource dikhati hai.
:::

:::qa
Root user roz kyun nahi chalta?
---
Root poore account ka malik hota hai. Roz ka deploy usse karna bill, delete, aur data sab us ek login pe rakh deta hai. MFA laga ke root ko alag rakho. Roz ka kaam chhote user ya role se karo. Sample JSON MFA enable nahi karta. Woh console ka alag step hai. Root password is lesson mein nahi hai.
:::

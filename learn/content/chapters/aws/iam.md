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

Agar aap `"Action": "*"` aur `"Resource": "*"` ek saath de do, to data delete karne se lekar poore account par control tak sab khul jaata hai—aur agar access key Git mein commit ho jaaye to woh leak ho jaati hai. Real projects mein IAM policy sirf wahi actions allow karti hai jo kaam ke liye zaroori hon. Interviewer aksar least privilege, IAM user vs role, aur root account security ke baare mein poochta hai.

## Definition

**IAM (Identity and Access Management)** AWS ki woh service hai jo decide karti hai ki kaun (principal) kis resource par kaun si API action chala sakta hai. Explicit `Allow` call ko permit karta hai (jab tak koi explicit `Deny` na ho), aur jo action explicitly allowed nahi hai woh by default deny rehti hai.

Neeche diye gaye chhote example mein sirf `s3:ListAllMyBuckets` ko `Resource: "*"` par allow kiya gaya hai. Yeh list call account-wide hoti hai, isliye `s3:GetObject` jaise object reads abhi bhi blocked hain. Account ID aur user ARN is sample JSON mein jaan-boojh kar nahi rakhe gaye hain.

## How it works

### Teen sawaal: kaun, kya, aur kis resource par

Har IAM policy statement ek principal, action, aur resource ko jodti hai. Yahan `Effect` `Allow` hai aur `Action` mein sirf ek string hai; agar ise `*` kar doge to saari S3 calls khul jayengi. Kyunki yeh ek **identity policy** hai jo seedha user ya role par attach hoti hai, isliye isme `Principal` field nahi hota—jabki **resource policy** (jaise S3 bucket policy) mein `Principal` andar likha jaata hai. Policy types aap [IAM introduction docs](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) mein dekh sakte ho.

**Least privilege** ka matlab hai sirf utni hi permission dena jitni kaam ke liye zaroori ho. Buckets list karne ke liye `s3:ListAllMyBuckets` kaafi hai; jab tak object padhna zaroori na ho `GetObject` mat jodo, aur practice ke liye kabhi `*:*` admin policy mat banao.

### Resource `*` yahan full S3 admin kyun nahi hai

`s3:ListAllMyBuckets` ko `Resource: "*"` isliye chahiye kyunki yeh kisi ek bucket ka nahi, balki account ke saare buckets ki list maangta hai. Lekin `Action` array mein sirf `s3:ListAllMyBuckets` hai, isliye `GetObject`, `PutObject`, aur `DeleteBucket` abhi bhi blocked hain. `Sid` ko `ListBucketsOnly` rakhne se policy padhne wale ko turant samajh aa jaata hai ki yeh policy kya karti hai; policy behavior aap [access policies guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) aur IAM Policy Simulator se verify kar sakte ho.

### User ARNs aur temporary credentials

User ya role ARN mein 12-digit account ID hoti hai, isliye sample mein koi fake ARN nahi diya gaya hai. Jab aap apne account mein IAM user banao, to access key ko password manager mein safe rakho aur kabhi Git mein commit mat karo.

Insaanon (console ya CLI chalane) ke liye IAM users hote hain, jabki EC2 ya Lambda jaisi services ko hamesha **IAM role** dena chahiye. Role temporary credentials deta hai jo automatically rotate hote hain, isliye server par long-lived keys nahi chhodni padti. Teams ke liye har user par alag policy chipkaane ki jagah IAM groups use karo.

### Root account roz ke kaam se door rakho

Root user poore AWS account ka malik hota hai, isliye use roz ke deployments ya CLI kaam ke liye bilkul use mat karo. Root par MFA on karke use safe rakho aur daily kaam ke liye ek scoped IAM user ya role use karo.

| | IAM user | IAM role |
| --- | --- | --- |
| Kya hai | Insaan ki identity | Machine ya service ki identity |
| Syntax | User pe policy attach | Role pe wahi policy attach |
| Kab use karo | Jab koi insaan console ya CLI chalaye | Jab EC2 ya Lambda call kare |
| Speed ya memory | Lambi access key, rotate karni padti hai | Temporary credentials, key chipakti nahi |
| Common pitfall | Key ko git mein commit kar dena | Action star de dena role ko |

Machine ke liye role choose karo, kyunki temporary credentials lambi access key se kam leak karte hain.

### Baad mein kya jodoge

Agar baad mein objects padhne ki zaroorat pade, to list statement ko kholne ki jagah ek alag statement mein `s3:GetObject` likho aur `Resource` ko us specific bucket ke ARN (`arn:aws:s3:::your-bucket/*`) tak limit rakho. `Version` `2012-10-17` IAM policy language ka version batata hai, aur account IDs ya real bucket names template se bahar hi rakhe jaate hain.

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

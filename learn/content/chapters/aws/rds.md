---
title: "RDS"
slug: rds
section: aws
description: "RDS managed database hai. Password JSON mein nahi hai, aur PubliclyAccessible false hai."
tags: ["rds", "aws", "postgres"]
code: none
template: concept
---

## Why it matters

Database ko public internet par khol dene se koi bhi port scan aur brute-force attack try kar sakta hai, aur master password ko JSON mein likhne se woh Git history mein leak ho jaata hai. Production mein aap schema aur SQL likhte ho, jabki OS patching AWS sambhalta hai aur master password Secrets Manager mein safe rehta hai. Interviewer aksar database engine, `PubliclyAccessible` flag, aur Secrets Manager ke baare mein poochta hai.

## Definition

**Amazon RDS (Relational Database Service)** ek managed relational database service hai jahan aap PostgreSQL ya MySQL jaisa engine chunte ho aur AWS host provisioning, OS patching, aur automated backups handle karta hai, jabki aap schema design aur SQL queries par focus karte ho.

Neeche diye gaye chhote example mein `DBInstanceIdentifier` `demo-orders-db` hai, `MasterUsername` `demo_admin` hai, `ManageMasterUserPassword` `true` hai (taaki password JSON mein na likhna pade), `PubliclyAccessible` `false` hai, aur `AllocatedStorage` `20` GiB rakha gaya hai. Account ID aur generated endpoint is file mein nahi hain.

## How it works

### Aap SQL likhte ho, host AWS sambhalta hai

Is sample mein `postgres` engine aur chhota `db.t3.micro` instance class `20` GiB storage ke saath liya gaya hai—yeh sirf seekhne ke liye safe defaults hain, production sizing aapke data aur traffic par depend karti hai. Kyunki running RDS instance ka bill banta rehta hai, practice ke baad use band ya delete karna mat bhoolna. Connection endpoint instance create hone par console mein dikhta hai, aur saare API fields aap [RDS user guide](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html) mein dekh sakte ho.

### Password file se bahar rakho

Config mein `MasterUserPassword` likhne ki jagah `ManageMasterUserPassword: true` set karne se RDS master password ko AWS Secrets Manager mein generate aur manage karta hai. Database passwords ya connection strings kabhi Git mein commit mat karo aur na hi logs mein print karo; agar aapke account mein yeh feature available na ho to password console mein interactively enter karo.

### Public flag false rakho

`PubliclyAccessible: false` ka matlab hai database ko koi public IP nahi milega aur sirf aapke VPC ke andar se (jaise app servers ya bastion host se) hi connection aayega. Sirf laptop se direct connect karne ki suvidha ke liye ise `true` mat karna; database ko private subnets mein rakho aur security group (PostgreSQL ke liye port `5432`) sirf app tier tak restrict rakho.

### Backup aur delete

RDS automated backups aur snapshots support karta hai, jahan backup retention period aap apne recovery target ke hisaab se set karte ho. Production workloads mein high availability ke liye **Multi-AZ** deployment bhi enable kiya jaata hai taaki ek Availability Zone down hone par RDS automatically standby replica par failover kar sake. Dhyaan rakho ki delete karte waqt agar aap final snapshot na lo to saara data permanently chala jaata hai, isliye practice instances ko hamesha clear demo naam do taaki galti se koi real database delete na ho jaaye.

| | RDS | Database on your own EC2 |
| --- | --- | --- |
| Kya hai | Managed engine, aap SQL likhte ho | Aap host aur engine dono sambhalte ho |
| Syntax | `Engine` postgres, class, storage | Instance plus khud ka install |
| Kab use karo | Jab patch AWS kare aur aap schema likho | Jab host pe poora control chahiye |
| Speed ya memory | Class aur storage aap choose karte ho | Instance size plus aapka tuning |
| Common pitfall | Password JSON mein likh dena | Public port aur missed patch |

RDS choose karo jab aap SQL likhna chahte ho aur host ka patch roz ka kaam nahi banana chahte, kyunki password phir bhi file se bahar rehta hai.

### JSON mein kya hai aur kya nahi

Is template mein identifier, engine, class, storage, username, `PubliclyAccessible`, aur `ManageMasterUserPassword` shamil hain, jabki password, account ID, aur endpoint bahar rakhe gaye hain. Apne test ke hisaab se identifier aur class badlo, `PubliclyAccessible` ko `false` hi rakho, aur practice ke baad instance ko stop ya delete karna mat bhoolna.

## Example

Neeche ki create request password field nahi rakhti. Identifier placeholder hai. Account id gayab hai.

```json create-db.json
{
  "DBInstanceIdentifier": "demo-orders-db",
  "Engine": "postgres",
  "DBInstanceClass": "db.t3.micro",
  "AllocatedStorage": 20,
  "MasterUsername": "demo_admin",
  "PubliclyAccessible": false,
  "ManageMasterUserPassword": true
}
```

Pehle andaaza lagao ki password output mein dikhega ya nahi.

```output
shape accepted
identifier demo-orders-db
password field absent
no account id
```

Output shape dikhata hai. Identifier placeholder hai. Password field absent hai. Account id nahi hai. Yeh site ne database create nahi kiya.

Khud try karo. `PubliclyAccessible` false kyun rehta hai?

:::answer
False database ko internet pe direct nahi kholta. App network ke andar se judti hai. True sirf isliye mat karna ki laptop se connect easy lage. Is sample mein security group id nahi hai, kyunki woh id account ke andar banti hai. Password phir bhi JSON mein nahi likhte.
:::

## Common mistakes

- `MasterUserPassword` JSON mein likh dena. Woh git history mein chala jaata hai.
- `PubliclyAccessible` true kar dena taaki laptop se seedha connect ho.
- `demo-orders-db` ko production database samajhna. Yeh placeholder naam hai.
- Endpoint ya account id invent kar dena. Dono create ke baad bante hain, yahan nahi.
- Practice instance ko delete karte waqt snapshot bhool jaana. Data chala jaata hai.

## Summary

- **Managed.** Aap SQL likhte ho. AWS host patch karta hai. Yeh EC2 jaisa roz ka SSH nahi hai.
- **Engine.** Sample postgres hai. Class `db.t3.micro` aur storage `20` lesson choices hain.
- **Password.** Field absent hai. `ManageMasterUserPassword` true use Secrets Manager mein rakhta hai.
- **Private.** `PubliclyAccessible` false hai. Security group id account ke andar banti hai.
- **Name.** `demo-orders-db` placeholder hai. Endpoint is file mein nahi hai.

Agle chapter IAM mein aap principal, action, aur least privilege padhoge.

## Practice

1. Password JSON mein kyun nahi hai?

:::answer
`ManageMasterUserPassword` true password ko Secrets Manager mein rakhta hai. JSON mein likhoge to git history use pakad leti hai. `demo_admin` sirf username hai. Agar feature account mein na dikhe to password console mein daalna, repo mein nahi. Logs mein password print mat karna.
:::

2. `AllocatedStorage` 20 measured size kyun nahi hai?

:::answer
Yeh lesson choice hai, kisi database ka measured size nahi. Production size apne data se aani chahiye. Class `db.t3.micro` bhi test ke liye chhota class hai. Running RDS bill banata hai, isliye practice ke baad band ya delete karna. Yeh page instance create nahi karti.
:::

## Interview Q&A

:::qa
RDS aur EC2 pe khud ka database alag kyun hain?
---
RDS pe aap engine chunte ho, jaise postgres, aur SQL likhte ho. Host ka patch AWS karta hai. EC2 pe aap operating system aur engine dono sambhalte ho. Sample mein PubliclyAccessible false hai aur password JSON mein nahi hai. ManageMasterUserPassword true secret ko Secrets Manager mein rakhta hai. Account id aur endpoint is file mein nahi hain.
:::

:::qa
demo_admin password kyun nahi hai?
---
Yeh MasterUsername hai, placeholder username. Password field sample mein hai hi nahi. ManageMasterUserPassword true AWS ko password Secrets Manager mein rakhne ko kehta hai. JSON mein password likhna git leak hai. Connection string bhi public repo mein mat commit karna. Logs mein password print mat karna.
:::

:::qa
PubliclyAccessible false ka matlab kya hai?
---
Database internet pe direct open nahi hota. App ko network ke andar se jodna chahiye. Laptop se easy connect ke liye true mat karna. Is sample mein security group id nahi hai, kyunki woh id account ke andar banti hai. Port field bhi nahi hai. Public flag aur password pehle seekho.
:::

:::qa
demo-orders-db ko delete karte waqt kya dhyan rakho?
---
Yeh placeholder naam hai, production database nahi. Delete pe data chala jaata hai agar final snapshot na lo. Practice instance ko clearly demo naam do, taaki real aur practice mix na hon. Backup retention sample mein likhi nahi, taaki number docs se padho. Yeh page koi database create nahi karti, isliye example output endpoint nahi dikhata.
:::

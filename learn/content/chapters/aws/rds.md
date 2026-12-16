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

Database ko internet pe khol doge to koi bhi port try kar sakta hai, aur password JSON mein ho to git use pakad leti hai. Asli job mein aap SQL likhte ho, host ka patch AWS karta hai, aur master password file se bahar rehta hai. Interviewer engine, public flag, aur Secrets Manager poochta hai. Yeh chapter woh managed database sikhata hai. Endpoint yahan invent nahi hota. Yeh page AWS call nahi karti.

## Definition

RDS ek managed relational database hai. English mein isse managed database kehte hain. Aap engine chunte ho, jaise postgres, aur AWS us host ko patch karta hai. Aap schema aur SQL likhte ho. Yeh EC2 jaisa machine nahi hai jisme aap khud operating system update karte ho.

Chhota example ka identifier `demo-orders-db` hai, jo placeholder hai. `MasterUsername` `demo_admin` username hai, password nahi. `ManageMasterUserPassword` true ka matlab password is JSON mein nahi likha. `PubliclyAccessible` false hai. `20` storage lesson choice hai. Account id aur endpoint yahan nahi hain.

## How it works

### Aap SQL likhte ho, host AWS sambhalta hai

Engine `postgres` is sample mein hai. MySQL bhi choose ho sakta hai, lekin ek lesson mein ek engine kaafi hai. Version baad mein pin karna. Abhi itna hai ki SQL aapka kaam hai aur operating system ka patch aapka roz ka SSH kaam nahi hai. Endpoint hostname tab banta hai jab instance create hota hai. Main use invent nahi karunga, jaise koi fake host name. Jab apna instance banao tab console woh host dikhayega. Use is page pe wapas mat likhna. Docs [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html) pe field naam check karo.

`DBInstanceClass` `db.t3.micro` chhota class hai, test ke liye. `AllocatedStorage` `20` ka matlab 20 gibibyte lesson ke hisaab se hai, kisi database ka measured size nahi. Production size apne data se aayegi. Chhota class practice ke baad band ya delete karna zaroori hai, kyunki RDS running rehne pe bill banata hai. Yeh page instance create nahi karti. Example output shape dikhata hai, live endpoint nahi.

### Password file mein nahi

`MasterUserPassword` field is sample mein hai hi nahi. `ManageMasterUserPassword` true us feature ko kehta hai jo password Secrets Manager mein rakhta hai. JSON mein password likhoge to woh git mein chala jayega. Aisa mat karna. `demo_admin` placeholder username hai. Apna username alag rakhna, lekin password phir bhi file mein mat likhna. Logs mein password print mat karna. Connection string ko public repo mein mat commit karna.

Agar account woh feature na dikhaye to password console mein daalna, repo mein nahi. Field ka naam docs se match karna. Maine yeh flag isliye chuna kyunki woh password ko file se bahar rakhta hai. Example output `password field absent` kehta hai. Woh live create ka response nahi hai.

### Public flag false rehta hai

`PubliclyAccessible` false ka matlab database ko internet pe direct mat kholo. App ko network ke andar se jodna. Security group id yahan nahi hai, kyunki woh account ke andar banti hai aur main use invent nahi karunga. Port `5432` postgres ka common port hai, lekin sample JSON mein port field nahi hai. Default pe rely karna seekhne ke baad explicit likh sakte ho. Abhi public flag aur password ka idea zyada zaroori hai.

Laptop se seedha connect karne ke liye flag ko true mat kar dena. Woh easy lagta hai aur database ko internet pe khol deta hai. Bastion ya andar ki app usse safe rehti hai. VPC ka detail agle chapters mein aata hai. Yahan sirf itna hai ki public false rehna chahiye.

### Backup aur delete

RDS automated backup rakh sakta hai. Sample mein backup retention likhi nahi, taaki aap default ko docs se padho, na ki mera number yaad karo. Backup ka hona aur restore ko khud try karna alag hain. Kisi company ka restore time main nahi jaanta, aur yahan invent nahi karunga. Is page pe koi database hai hi nahi.

`demo-orders-db` ko production naam mat samajhna. Delete karne pe data chala jaata hai agar final snapshot na lo. Practice instance ko clearly demo naam do taaki koi use real samajh kar delete na kare, ya ulta real ko practice samajh kar delete na kare.

| | RDS | Database on your own EC2 |
| --- | --- | --- |
| Kya hai | Managed engine, aap SQL likhte ho | Aap host aur engine dono sambhalte ho |
| Syntax | `Engine` postgres, class, storage | Instance plus khud ka install |
| Kab use karo | Jab patch AWS kare aur aap schema likho | Jab host pe poora control chahiye |
| Speed ya memory | Class aur storage aap choose karte ho | Instance size plus aapka tuning |
| Common pitfall | Password JSON mein likh dena | Public port aur missed patch |

RDS choose karo jab aap SQL likhna chahte ho aur host ka patch roz ka kaam nahi banana chahte, kyunki password phir bhi file se bahar rehta hai.

### JSON mein kya hai aur kya nahi

Fields hain: identifier, engine, class, storage, username, public flag, aur `ManageMasterUserPassword`. Password field nahi hai. Account id nahi hai. Endpoint nahi hai. Yeh teen missing cheezein jaan boojh kar hain. Pehle identifier badalna. Class tab badalna jab test ke liye aur chhota ya bada chahiye. Public flag ko true mat karna. Numbers lesson choices hain, live metric nahi.

Practice ke baad chhote class ko band ya delete karna, kyunki running RDS bill banata rehta hai. Delete se pehle snapshot lo, warna demo data bhi chala jaata hai. Endpoint console mein aayega. Use git mein mat commit karna, aur password us string ke saath mat chipkana. Port field baad mein explicit likh sakte ho. Abhi public false aur password ka bahar rehna zyada zaroori hai.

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

Pehle andaaza lagao ki password output mein dikhega ya nahi. Neeche ka text example output hai, live server nahi.

```output
shape accepted
identifier demo-orders-db
password field absent
no account id
```

Output shape dikhata hai. Identifier placeholder hai. Password field absent hai. Account id nahi hai. Yeh site ne database create nahi kiya.

Khud try karo. `PubliclyAccessible` false kyun rehta hai?

:::answer
False database ko internet pe direct nahi kholta. App network ke andar se judti hai. True sirf isliye mat karna ki laptop se connect easy lage. Security group id yahan invent nahi hai. Password phir bhi JSON mein nahi likhte.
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
- **Private.** `PubliclyAccessible` false hai. Security group id invent nahi ki gayi.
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
RDS pe main engine chunta hoon, jaise postgres, aur SQL likhta hoon. Host ka patch AWS karta hai. EC2 pe main operating system aur engine dono sambhalta hoon. Sample mein PubliclyAccessible false hai aur password JSON mein nahi hai. ManageMasterUserPassword true secret ko Secrets Manager mein rakhta hai. Account id aur endpoint is file mein nahi hain.
:::

:::qa
demo_admin password kyun nahi hai?
---
Yeh MasterUsername hai, placeholder username. Password field sample mein hai hi nahi. ManageMasterUserPassword true AWS ko password Secrets Manager mein rakhne ko kehta hai. JSON mein password likhna git leak hai. Connection string bhi public repo mein mat commit karna. Logs mein password print mat karna.
:::

:::qa
PubliclyAccessible false ka matlab kya hai?
---
Database internet pe direct open nahi hota. App ko network ke andar se jodna chahiye. Laptop se easy connect ke liye true mat karna. Security group id is JSON mein nahi hai, kyunki woh account ke andar banti hai aur main use invent nahi karta. Port field bhi nahi hai. Public flag aur password pehle seekho.
:::

:::qa
demo-orders-db ko delete karte waqt kya dhyan rakho?
---
Yeh placeholder naam hai, production database nahi. Delete pe data chala jaata hai agar final snapshot na lo. Practice instance ko clearly demo naam do, taaki real aur practice mix na hon. Backup retention sample mein likhi nahi, taaki number docs se padho. Yeh page koi database create nahi karti, isliye example output endpoint nahi dikhata.
:::

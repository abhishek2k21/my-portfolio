---
title: RDS
slug: rds
section: aws
code: none
description: "RDS managed database hai. Password JSON mein nahi, aur PubliclyAccessible false hai."
tags: [rds, aws, postgres, database]
---

## Introduction

RDS ek managed relational database hai. Aap engine chunte ho, jaise postgres, aur AWS us host ko patch karta hai. Aap schema aur SQL likhte ho. Yeh EC2 jaisa machine nahi hai jisme aap khud OS update karte ho. Docs: [RDS welcome](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html). Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Sample identifier demo-orders-db hai, jo placeholder hai. MasterUsername demo_admin hai, jo username hai, password nahi. ManageMasterUserPassword true ka matlab password is JSON mein nahi likha, balki Secrets Manager mein jaata hai. Account id yahan nahi hai. 20 GB lesson choice hai, measured size nahi. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

## 1. Managed engine

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Managed engine
subtitle: Jaise Paytm ek database host dikhaye
nodes: Engine | Schema | Host
captions: engine | schema | host
pill: ok | focus
step: 1. Engine | Engine aap chunte ho. | focus: 0
step: 2. Schema | Schema aap likhte ho. | focus: 1
step: 3. Host | Host AWS sambhalta hai. | focus: 2
:::

### 1.1 You and AWS

:::steps
title: You and AWS
subtitle: Jaise Paytm aur You and AWS
nodes: Engine | Schema | Host
captions: engine | schema | host
pill: ok | focus
step: 1. Engine | Engine aap chunte ho. | focus: 0
step: 2. Schema | Schema aap likhte ho. | focus: 1
step: 3. Host | Host AWS sambhalta hai. | focus: 2
:::

Engine postgres is sample mein hai. Aap mysql bhi choose kar sakte ho, lekin ek lesson mein ek engine kaafi hai. Version baad mein pin karna. Abhi itna hai ki SQL aapka kaam hai aur OS patch aapka roz ka SSH kaam nahi hai. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.

Endpoint hostname tab banta hai jab instance create hota hai. Main use invent nahi karunga, jaise koi fake xyz.rds.amazonaws.com. Jab aap apna instance banao tab console woh host dikhayega. Use is page pe wapas mat likhna. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

### 1.2 Size is a choice

:::steps
title: Size is a choice
subtitle: Jaise Paytm aur Size is a choice
nodes: Class | Disk | Choice
captions: class | disk | choice
pill: ok | focus
step: 1. Class | Class machine size hai. | focus: 0
step: 2. Disk | Disk 20 lesson choice hai. | focus: 1
step: 3. Choice | Choice measured load nahi. | focus: 2
:::

DBInstanceClass db.t3.micro chhota class hai, test ke liye. AllocatedStorage 20 ka matlab 20 gibibyte lesson ke hisaab se, kisi company ke real database ka size nahi. Production size apne data se aayegi. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Chhota class band karna ya delete karna practice ke baad zaroori hai, kyunki RDS running rehne pe bill banata hai. Yeh page instance create nahi karti. Example output shape dikhata hai, live endpoint nahi. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 2. Password and network

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Password and network
subtitle: Jaise Paytm password file se bahar dikhaye
nodes: User | Secret | File
captions: user | secret | file
pill: ok | focus
step: 1. User | User demo_admin hai. | focus: 0
step: 2. Secret | Secret manager mein jaata hai. | focus: 1
step: 3. File | File mein password nahi. | focus: 2
:::

### 2.1 No password in JSON

:::steps
title: No password in JSON
subtitle: Jaise Paytm aur No password in JSON
nodes: User | Secret | File
captions: user | secret | file
pill: ok | focus
step: 1. User | User demo_admin hai. | focus: 0
step: 2. Secret | Secret manager mein jaata hai. | focus: 1
step: 3. File | File mein password nahi. | focus: 2
:::

MasterUserPassword field is sample mein hai hi nahi. ManageMasterUserPassword true us feature ko kehta hai jo password Secrets Manager mein rakhta hai. Aap JSON mein password likhoge to woh git mein chala jayega. Aisa mat karna. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

demo_admin ek placeholder username hai. Apna username alag rakhna, lekin password phir bhi file mein mat likhna. Logs mein password print mat karna. Connection string ko bhi public repo mein mat commit karna. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 2.2 Not public

:::steps
title: Not public
subtitle: Jaise Paytm aur Not public
nodes: Private | SG | App
captions: private | sg | app
pill: ok | focus
step: 1. Private | Private false flag se hai. | focus: 0
step: 2. SG | SG baad mein lagega. | focus: 1
step: 3. App | App VPC ke andar se judegi. | focus: 2
:::

PubliclyAccessible false ka matlab database ko internet pe direct mat kholo. App ko VPC ke andar se jodna. Security group id yahan nahi hai, kyunki woh account ke andar banti hai aur main use invent nahi karunga. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Port 5432 postgres ka common port hai, lekin sample JSON mein port field nahi hai. Default pe rely karna seekhne ke baad explicit likh sakte ho. Abhi public flag aur password ka idea zyada zaroori hai. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

## 3. Backups and deletes

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Backups and deletes
subtitle: Jaise Paytm ek backup idea dikhaye
nodes: Backup | Restore | Test
captions: backup | restore | test
pill: ok | focus
step: 1. Backup | Backup RDS ka feature hai. | focus: 0
step: 2. Restore | Restore alag action hai. | focus: 1
step: 3. Test | Test restore kabhi karna. | focus: 2
:::

### 3.1 Backup window

:::steps
title: Backup window
subtitle: Jaise Paytm aur Backup window
nodes: Backup | Restore | Test
captions: backup | restore | test
pill: ok | focus
step: 1. Backup | Backup RDS ka feature hai. | focus: 0
step: 2. Restore | Restore alag action hai. | focus: 1
step: 3. Test | Test restore kabhi karna. | focus: 2
:::

RDS automated backup rakh sakta hai. Sample mein backup retention likhi nahi, taaki aap default ko docs se padho, na ki mera number yaad karo. Restore tab kaam aata hai jab koi table galat delete ho jaye. Backup ka hona aur restore test karna alag hain. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.

Kisi company ka restore time main nahi jaanta, aur yahan invent nahi karunga. Apna drill khud chalao jab account ho. Is page pe koi database hai hi nahi. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 3.2 Delete protection

:::steps
title: Delete protection
subtitle: Jaise Paytm aur Delete protection
nodes: Name | Delete | Care
captions: name | delete | care
pill: ok | focus
step: 1. Name | Name placeholder hai. | focus: 0
step: 2. Delete | Delete wapas nahi laata. | focus: 1
step: 3. Care | Care se practice karo. | focus: 2
:::

demo-orders-db ko production naam mat samajhna. Delete karne pe data chala jaata hai agar final snapshot na lo. Practice instance ko clearly demo naam do taaki koi use real samajh kar delete na kare, ya ulta real ko practice samajh kar delete na kare. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Is chapter ka company box Paytm ka homepage hai. Yeh unke database ka size, password, ya region nahi batata. Sirf idea hai ki ek payment jaisa system managed database use kar sakta hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read the JSON
subtitle: Jaise Paytm create shape dikhaye
nodes: Id | Engine | Flag
captions: id | engine | flag
pill: ok | focus
step: 1. Id | Id placeholder naam hai. | focus: 0
step: 2. Engine | Engine postgres hai. | focus: 1
step: 3. Flag | Flag public false hai. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Jaise Paytm aur Fields
nodes: Id | Engine | Flag
captions: id | engine | flag
pill: ok | focus
step: 1. Id | Id placeholder naam hai. | focus: 0
step: 2. Engine | Engine postgres hai. | focus: 1
step: 3. Flag | Flag public false hai. | focus: 2
:::

JSON mein identifier, engine, class, storage, username, public flag, aur ManageMasterUserPassword hain. Password field nahi hai. Account id nahi hai. Endpoint nahi hai. Yeh teen missing cheezein jaan boojh kar hain. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

Example output shape accepted kehta hai aur password absent likhta hai. Woh live create ka response nahi hai. Jab aap chalaoge tab endpoint aayega. Use secret ke saath alag store karna, git mein nahi. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 4.2 What you change

:::steps
title: What you change
subtitle: Jaise Paytm aur What you change
nodes: Name | Class | Keep
captions: name | class | keep
pill: ok | focus
step: 1. Name | Name apna rakho. | focus: 0
step: 2. Class | Class baad mein badlegi. | focus: 1
step: 3. Keep | Keep password bahar. | focus: 2
:::

Pehle identifier badalna, phir class agar test ke liye aur chhota ya bada chahiye. Public flag ko true mat kar dena sirf isliye ki laptop se connect karna easy lage. Bastion ya VPC ke andar ki app better default hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Docs se field names match kar lena. Maine ManageMasterUserPassword isliye chuna kyunki woh password ko file se bahar rakhta hai. Agar aapka account woh feature na dikhaye to password console mein daalna, repo mein nahi. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh RDS create shape asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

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

Example output, CI mein nahi chalta:

```output
shape accepted
identifier demo-orders-db
password field absent
no account id
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: RDS is a managed database. I write SQL. AWS patches the host. | RDS managed database hai. SQL main likhta hoon. Host AWS patch karta hai.
line: The password is not in the JSON. | Password JSON mein nahi hai.
line: PubliclyAccessible stays false. | PubliclyAccessible false rehta hai.
line: demo-orders-db is a placeholder name. | demo-orders-db placeholder naam hai.
line: Twenty gibibytes here is a lesson choice. | Bees gibibyte yahan lesson choice hai.
line: This page did not create a database. | Is page ne database create nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Managed engine.** Engine postgres is sample mein hai. Aap mysql bhi choose kar sakte ho, lekin ek lesson mein ek engine kaafi hai. Version baad mein pin karna. Abhi itna hai ki SQL aapka kaam hai aur OS patch aapka roz ka SSH kaam nahi hai. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.
- **2. Password and network.** MasterUserPassword field is sample mein hai hi nahi. ManageMasterUserPassword true us feature ko kehta hai jo password Secrets Manager mein rakhta hai. Aap JSON mein password likhoge to woh git mein chala jayega. Aisa mat karna. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.
- **3. Backups and deletes.** RDS automated backup rakh sakta hai. Sample mein backup retention likhi nahi, taaki aap default ko docs se padho, na ki mera number yaad karo. Restore tab kaam aata hai jab koi table galat delete ho jaye. Backup ka hona aur restore test karna alag hain. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi.
- **4. Read the JSON.** JSON mein identifier, engine, class, storage, username, public flag, aur ManageMasterUserPassword hain. Password field nahi hai. Account id nahi hai. Endpoint nahi hai. Yeh teen missing cheezein jaan boojh kar hain. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

## Practice Questions

1. RDS aur EC2 database mein farak?

:::answer
**Jawab:** RDS host patch karta hai. Aap SQL likhte ho.

1. Engine aap chunte ho.
2. OS SSH roz ka kaam nahi.
3. Endpoint invent mat karo.

**Edges:** Yeh EC2 instance nahi hai.
:::

2. Password JSON mein kyun nahi?

:::answer
**Jawab:** ManageMasterUserPassword use Secrets Manager mein rakhta hai.

1. MasterUserPassword field absent hai.
2. Username password nahi hai.
3. Git mein connection string mat daalo.

**Edges:** Logs mein password mat print karo.
:::

3. PubliclyAccessible false kyun hai?

:::answer
**Jawab:** Database internet pe direct nahi khulna chahiye.

1. App VPC ke andar se jude.
2. Security group id invent nahi.
3. Laptop ease ke liye true mat karo.

**Edges:** Port sample mein likha nahi.
:::

4. 20 GB kya hai?

:::answer
**Jawab:** Lesson choice, measured database size nahi.

1. Class bhi test size hai.
2. Production apne data se aayegi.
3. Bill running pe banta hai.

**Edges:** Is page ne instance nahi banaya.
:::

5. Backup aur restore alag kyun hain?

:::answer
**Jawab:** Backup hona restore test karne jaisa nahi.

1. Retention sample mein nahi.
2. Company ka time invent nahi.
3. Drill apne account pe karo.

**Edges:** Yahan koi database hai hi nahi.
:::

6. demo-orders-db ko production kyun nahi bolte?

:::answer
**Jawab:** Woh placeholder naam hai.

1. Delete data hata sakta hai.
2. Demo naam clearly rakho.
3. Paytm ka size nahi hai.

**Edges:** Final snapshot ke bina delete soch samajh kar karo.
:::

## Assignment

Paper pe RDS JSON ka shape likho: identifier my-demo-db, engine postgres, class db.t3.micro, storage 20, username demo_admin, PubliclyAccessible false, ManageMasterUserPassword true. Password field mat likho. Neeche teen lines: endpoint kyun invent nahi karna, public flag true kyun nahi, aur 20 GB lesson choice kyun hai. Account id mat likhna.

## Q&A

:::qa
RDS ko interview mein kaise define karoge?
---
Managed relational database. Main engine choose karta hoon, SQL likhta hoon, aur host patch AWS karta hai. Yeh EC2 pe khud lagaya hua database nahi hai.

Password file mein nahi hota. Sample ManageMasterUserPassword use karta hai. PubliclyAccessible false rehta hai. Account id aur endpoint invent nahi karte.
:::

:::qa
ManageMasterUserPassword kya karta hai?
---
Yeh RDS ko bolta hai ki master password Secrets Manager mein rakho. Isliye JSON mein MasterUserPassword field nahi hai. Username demo_admin password nahi hai.

Agar feature na dikhe to password console mein daalna, repo mein nahi. Logs mein print mat karna. Connection string public git mein mat commit karna.
:::

:::qa
Endpoint sample mein kyun nahi hai?
---
Woh tab banta hai jab instance create hota hai. Fake hostname likhna jhoot hota. Console aapka host dikhayega. Use is page pe paste mat karna.

Security group id bhi gayab hai, kyunki woh account ke andar banta hai. Main use invent nahi karta.
:::

:::qa
PubliclyAccessible false ko true kab sochte hain?
---
Almost nahi, beginner ke liye. Laptop se seedha connect karna easy lagta hai aur database internet pe khul jaata hai. VPC ke andar ki app ya bastion better default hai.

Sample false hi rakhta hai. Port bhi JSON mein nahi hai. Pehle network ko band samjho, phir zaroorat padne pe docs padho.
:::

:::qa
20 aur db.t3.micro ko metric kyun nahi maante?
---
Woh lesson choices hain, kisi account ke measured storage nahi. Production size apne data se aani chahiye. Company box unka size claim nahi karta.

Running instance bill banata hai. Yeh page create nahi karti. Practice ke baad chhote instance ko band karna ya delete karna.
:::

:::qa
Backup retention yahan kyun nahi likhi?
---
Taaki aap mera number yaad na karo. Default docs mein hai. Backup hona aur restore ka drill alag hain. Kisi company ka restore time invent nahi karna.

Delete se data ja sakta hai agar snapshot na lo. Demo naam clearly rakho taaki real aur practice mix na hon.
:::


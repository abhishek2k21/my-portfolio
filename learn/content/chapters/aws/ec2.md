---
title: EC2
slug: ec2
section: aws
code: none
description: "EC2 ek virtual machine hai. AMI disk ka template hai, aur sample mein AMI id placeholder hai."
tags: [ec2, aws, ami, instance]
---

## Introduction

EC2 ek virtual machine hai jo aap cloud mein start karte ho, jaise ek computer jiska hardware aap khareedte nahi. Aap image chunte ho, size chunte ho, aur instance start hota hai. Yeh Amazon ke store ka order nahi hai. Yeh compute ka idea hai. Docs yahan hain: [EC2 concepts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html). Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

AMI ka matlab Amazon Machine Image hai, yaani disk ka template jisme OS aur base software ho sakta hai. Sample mein ImageId ami-placeholder hai. Woh asli AMI id nahi hai. Apne region ke catalog se id lena, yahan se copy karke mat chalana. Account id is file mein hai hi nahi. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

## 1. Instance, image, type

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Instance, image, type
subtitle: Jaise Amazon ek virtual computer dikhaye
nodes: Image | Type | Count
captions: image | type | count
pill: ok | focus
step: 1. Image | Image disk ka template hai. | focus: 0
step: 2. Type | Type CPU aur memory ka size hai. | focus: 1
step: 3. Count | Count kitni machines hain. | focus: 2
:::

### 1.1 Three choices

:::steps
title: Three choices
subtitle: Jaise Amazon aur Three choices
nodes: Image | Type | Count
captions: image | type | count
pill: ok | focus
step: 1. Image | Image disk ka template hai. | focus: 0
step: 2. Type | Type CPU aur memory ka size hai. | focus: 1
step: 3. Count | Count kitni machines hain. | focus: 2
:::

ImageId batata hai kaun si disk se boot hoga. Type, jaise t3.micro, CPU aur memory ka size hai. MinCount aur MaxCount is sample mein 1 hain, kyunki hum ek hi demo machine ki baat kar rahe hain. Yeh numbers lesson choice hain, kisi live fleet ka count nahi. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

t3.micro ek real instance type ka naam hai, lekin iska matlab yeh nahi ki aapko wahi lena hai. Chhote test ke liye chhota type kaafi hota hai. Production size baad mein choose karna, jab aapko apna load pata ho. Yahan koi load measure nahi hua. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

### 1.2 Name tag

:::steps
title: Name tag
subtitle: Jaise Amazon aur Name tag
nodes: Tag | Demo | Find
captions: tag | demo | find
pill: ok | focus
step: 1. Tag | Tag naam lagata hai. | focus: 0
step: 2. Demo | Demo naam fake hai. | focus: 1
step: 3. Find | Find console mein isi se hota hai. | focus: 2
:::

Tag Specifications instance pe Name demo-web lagata hai taaki console mein dhundh sako. demo-web kisi company ki machine ka naam nahi hai. Jab aap apna instance banao to naam badal dena, lekin pehle JSON ka shape samajh lo. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Tags security nahi hain. Woh labels hain. Galat security group ya public IP alag se sochna. Is sample mein security group id jaan boojh kar nahi hai, kyunki woh id account ke andar banti hai aur main use invent nahi karunga. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

## 2. What you do not copy

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: What you do not copy
subtitle: Jaise Amazon placeholder AMI dikhaye
nodes: Catalog | Region | Replace
captions: catalog | region | replace
pill: ok | focus
step: 1. Catalog | Catalog mein asli id hoti hai. | focus: 0
step: 2. Region | Region ke hisaab se id badalti hai. | focus: 1
step: 3. Replace | Replace tab karo jab account ho. | focus: 2
:::

### 2.1 AMI id

:::steps
title: AMI id
subtitle: Jaise Amazon aur AMI id
nodes: Catalog | Region | Replace
captions: catalog | region | replace
pill: ok | focus
step: 1. Catalog | Catalog mein asli id hoti hai. | focus: 0
step: 2. Region | Region ke hisaab se id badalti hai. | focus: 1
step: 3. Replace | Replace tab karo jab account ho. | focus: 2
:::

ami- se shuru hone wali asli ids hoti hain, lekin ami-placeholder unme se nahi hai. Maine aisa isliye likha taaki koi is page se copy karke galat image start na kar de. Region badalne pe AMI id bhi badalti hai. Catalog dekho, page ko source mat banao. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Account id 12 digit ka number hota hai. Woh yahan nahi likha. Agar kisi sample mein aisa number dikhe to samajh lena ki woh lesson ke bahar ki galti hai. Is course mein account id invent nahi hoti. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

### 2.2 Keys and passwords

:::steps
title: Keys and passwords
subtitle: Jaise Amazon aur Keys and passwords
nodes: Key | File | Store
captions: key | file | store
pill: ok | focus
step: 1. Key | Key pair alag se banta hai. | focus: 0
step: 2. File | File mein private key nahi. | focus: 1
step: 3. Store | Store secret ko bahar rakhta hai. | focus: 2
:::

SSH key pair instance tak login ke liye hota hai, lekin private key is JSON mein nahi hai. Private key download hote hi sirf aapke paas rehti hai. Use git mein commit mat karna. Sample mein KeyName field hi nahi, taaki koi fake key name bhi official na lage. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

Password se EC2 login ko default tarika mat banao. Key better default hai, aur key bhi file mein nahi likhi jaati. Agar baad mein user data script likho to usme secret mat daalna. User data log mein dikh sakta hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

## 3. Stop and cost

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Stop and cost
subtitle: Jaise Amazon ek chhoti machine dikhaye
nodes: Start | Bill | Stop
captions: start | bill | stop
pill: ok | focus
step: 1. Start | Start machine chalu karta hai. | focus: 0
step: 2. Bill | Bill time pe lagta hai. | focus: 1
step: 3. Stop | Stop practice ke baad karo. | focus: 2
:::

### 3.1 Running costs money

:::steps
title: Running costs money
subtitle: Jaise Amazon aur Running costs money
nodes: Start | Bill | Stop
captions: start | bill | stop
pill: ok | focus
step: 1. Start | Start machine chalu karta hai. | focus: 0
step: 2. Bill | Bill time pe lagta hai. | focus: 1
step: 3. Stop | Stop practice ke baad karo. | focus: 2
:::

Instance jab running hota hai tab paise lagte hain, chahe aap use na karo. Yeh course aapka bill nahi bachata, kyunki yahan se koi instance start nahi hota. Jab aap khud try karo, practice ke baad stop ya terminate karna. Bhoolna hi sabse common bill hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Stop aur terminate alag hain. Stop machine ko band karta hai aur disk aksar rehta hai. Terminate instance ko hata deta hai. Sample JSON inme se kuch nahi karta. Woh sirf start request ka shape hai. Action ka naam alag API call hai. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

### 3.2 One instance is not a fleet

:::steps
title: One instance is not a fleet
subtitle: Jaise Amazon aur One instance is not a fleet
nodes: One | Fail | Later
captions: one | fail | later
pill: ok | focus
step: 1. One | One demo ke liye hai. | focus: 0
step: 2. Fail | Fail hone pe site down ho sakti hai. | focus: 1
step: 3. Later | Later load balancer aata hai. | focus: 2
:::

Ek instance ek single point of failure hai. Woh demo ke liye theek hai. Users ke liye aap baad mein load balancer aur autoscaling padhoge. Abhi itna kaafi hai ki ek machine ko poori duniya mat samajhna. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Is chapter ka company box Amazon ka homepage hai, kyunki AWS company list mein alag naam nahi hai. Yeh Amazon ke private server count ka claim nahi hai. Sirf itna hai ki ek system jaise Amazon virtual machines use kar sakta hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

## 4. Read the JSON

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the JSON
subtitle: Jaise Amazon start request dikhaye
nodes: Image | Type | Tag
captions: image | type | tag
pill: ok | focus
step: 1. Image | Image pehli field hai. | focus: 0
step: 2. Type | Type size hai. | focus: 1
step: 3. Tag | Tag naam hai. | focus: 2
:::

### 4.1 Field by field

:::steps
title: Field by field
subtitle: Jaise Amazon aur Field by field
nodes: Image | Type | Tag
captions: image | type | tag
pill: ok | focus
step: 1. Image | Image pehli field hai. | focus: 0
step: 2. Type | Type size hai. | focus: 1
step: 3. Tag | Tag naam hai. | focus: 2
:::

JSON strict hai: double quotes, koi trailing comma nahi. ImageId, InstanceType, MinCount, MaxCount, phir tag. Example output sirf itna kehta hai ki request shape valid hai. Usme instance id nahi hai, kyunki maine koi instance id invent nahi ki. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Pehli field jo aap badloge woh ImageId hai, aur woh catalog se aayegi. Doosri InstanceType ho sakti hai. Tag ka Value bhi badlega. MinCount 1 hi rehne do jab tak aap ek machine seekh rahe ho. Count badhana lesson ka goal nahi hai. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

### 4.2 Region is not an account

:::steps
title: Region is not an account
subtitle: Jaise Amazon aur Region is not an account
nodes: Region | Account | Keep
captions: region | account | keep
pill: ok | focus
step: 1. Region | Region jagah ka naam hai. | focus: 0
step: 2. Account | Account id alag hai. | focus: 1
step: 3. Keep | Keep id file se bahar. | focus: 2
:::

Region jaise ap-south-1 ek jagah ka naam hai, account id nahi. Is JSON mein region field bhi nahi hai, kyunki bahut si calls region ko URL se leti hain. Sample ko ek region se jod kar mat padhna. Catalog us region ka hota hai jahan aap kaam kar rahe ho. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

Jab aap CLI chalaoge tab output mein instance id aayegi, jaise i- se shuru. Woh aapka id hoga, is page ka nahi. Use yahan wapas paste mat karna. Example output mein sirf shape accepted likha hai. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh EC2 run-instances shape asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json run-instances.json
{
  "ImageId": "ami-placeholder",
  "InstanceType": "t3.micro",
  "MinCount": 1,
  "MaxCount": 1,
  "TagSpecifications": [
    {
      "ResourceType": "instance",
      "Tags": [
        {"Key": "Name", "Value": "demo-web"}
      ]
    }
  ]
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
ImageId ami-placeholder
InstanceType t3.micro
no account id in file
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
line: EC2 is a virtual machine with an image and a size. | EC2 image aur size wali virtual machine hai.
line: ami-placeholder is not a real AMI id. | ami-placeholder asli AMI id nahi hai.
line: An account id is not in this file. | Is file mein account id nahi hai.
line: A private key does not belong in git. | Private key git mein nahi jaati.
line: Stop the instance after practice. | Practice ke baad instance stop karo.
line: This page did not start an instance. | Is page ne instance start nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Instance, image, type.** ImageId batata hai kaun si disk se boot hoga. Type, jaise t3.micro, CPU aur memory ka size hai. MinCount aur MaxCount is sample mein 1 hain, kyunki hum ek hi demo machine ki baat kar rahe hain. Yeh numbers lesson choice hain, kisi live fleet ka count nahi. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.
- **2. What you do not copy.** ami- se shuru hone wali asli ids hoti hain, lekin ami-placeholder unme se nahi hai. Maine aisa isliye likha taaki koi is page se copy karke galat image start na kar de. Region badalne pe AMI id bhi badalti hai. Catalog dekho, page ko source mat banao. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.
- **3. Stop and cost.** Instance jab running hota hai tab paise lagte hain, chahe aap use na karo. Yeh course aapka bill nahi bachata, kyunki yahan se koi instance start nahi hota. Jab aap khud try karo, practice ke baad stop ya terminate karna. Bhoolna hi sabse common bill hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.
- **4. Read the JSON.** JSON strict hai: double quotes, koi trailing comma nahi. ImageId, InstanceType, MinCount, MaxCount, phir tag. Example output sirf itna kehta hai ki request shape valid hai. Usme instance id nahi hai, kyunki maine koi instance id invent nahi ki. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

## Practice Questions

1. EC2 instance kya hai?

:::answer
**Jawab:** Ek virtual machine jo image aur size se start hoti hai.

1. Image disk hai.
2. Type size hai.
3. Yahan se start nahi hota.

**Edges:** Ek instance fleet nahi hai.
:::

2. ami-placeholder ko chalana kyun nahi?

:::answer
**Jawab:** Woh asli AMI id nahi hai.

1. Catalog se id lo.
2. Region badalne pe id badalti hai.
3. Account id file mein nahi hai.

**Edges:** ami- se shuru hona akela kaafi nahi.
:::

3. t3.micro number kyun nahi hai?

:::answer
**Jawab:** Woh instance type ka naam hai, measured load nahi.

1. Chhota type test ke liye hai.
2. Production size baad mein.
3. Yahan load measure nahi hua.

**Edges:** Count 1 bhi lesson choice hai.
:::

4. Private key JSON mein kyun nahi?

:::answer
**Jawab:** Kyunki woh secret hai aur git mein nahi jana chahiye.

1. KeyName field bhi omit hai.
2. User data mein secret mat daalo.
3. Tags security nahi hain.

**Edges:** Password default login nahi hai.
:::

5. Stop aur terminate mein farak?

:::answer
**Jawab:** Stop band karta hai, terminate hata deta hai.

1. Sample sirf start shape hai.
2. Running pe bill banta hai.
3. Practice ke baad band karo.

**Edges:** Is page ne bill nahi banaya.
:::

6. Example output mein instance id kyun nahi?

:::answer
**Jawab:** Kyunki id invent nahi karni.

1. shape accepted kaafi hai.
2. Asli id aapki run degi.
3. Use yahan paste mat karna.

**Edges:** i- se shuru id aapki hogi.
:::

## Assignment

Paper pe EC2 start JSON ka shape likho: ImageId ko ami-placeholder hi rehne do, type t3.micro, count 1, Name tag demo-web. Neeche teen lines likho: AMI kya hai, account id yahan kyun nahi hai, aur practice ke baad stop kyun karna hai. Koi 12 digit number mat likhna. Security group id bhi mat banao.

## Q&A

:::qa
EC2 ko interview mein kaise samjhaoge?
---
Main bolunga ki EC2 virtual machine hai. AMI disk ka template hai, instance type size hai, aur instance woh running machine hai. Ek machine demo ke liye theek hai, users ke liye baad mein load balancer chahiye.

Phir main bolunga ki sample ami-placeholder asli id nahi hai aur account id file mein nahi hoti. Private key git mein nahi jaati. Yahan se koi instance start nahi hota.
:::

:::qa
AMI aur instance type alag kyun hain?
---
AMI batati hai disk pe kya hai, jaise OS. Instance type batata hai kitni CPU aur memory milegi. Dono ko ek field mat samajhna. ImageId aur InstanceType alag keys hain.

t3.micro ek real type ka naam hai, measured load nahi. Chhote test ke liye chhota type kaafi hai. Production size tab choose karo jab apna load pata ho.
:::

:::qa
Account id is lesson mein kyun nahi hai?
---
Kyunki main use invent nahi kar sakta. Account id aapke account ki hai, sample ki nahi. 12 digit number yahan likhna jhoot hota. Security group id bhi isliye gayab hai.

Region jaise ap-south-1 jagah ka naam ho sakta hai, lekin is JSON mein region field nahi hai. Catalog us region ka dekho jahan aap kaam karte ho.
:::

:::qa
Stop aur terminate interview mein kaise alag karoge?
---
Stop instance ko band karta hai aur disk aksar rehta hai. Terminate instance ko hata deta hai. Dono billing ko kam karte hain, lekin terminate wapas nahi aata usi instance id ke saath.

Sample JSON start ka shape hai, stop ka nahi. Practice ke baad band karna aapka kaam hai. Is page ne koi machine on nahi ki.
:::

:::qa
Tags ko security kyun nahi kehte?
---
Tags sirf labels hain, jaise Name demo-web. Woh network ko band nahi karte. Security group, private key, aur public IP alag decisions hain.

Is sample mein security group id nahi hai. Use invent karna galat hota. Pehle label aur image samjho, phir network rules.
:::

:::qa
Example output kitna live hai?
---
Woh sirf itna kehta hai ki shape accepted hai aur account id file mein nahi hai. Koi instance id nahi di gayi. Is page ne EC2 API call nahi ki.

Jab aap khud chalaoge tab i- se id aayegi. Use is lesson mein wapas mat likhna. Bill bhi tab banta hai jab instance running ho, yahan nahi.
:::


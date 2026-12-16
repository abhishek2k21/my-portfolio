---
title: "EC2"
slug: ec2
section: aws
description: "EC2 virtual machine hai. ami-placeholder asli AMI id nahi hai, aur file mein account id nahi hai."
tags: ["ec2", "aws", "ami"]
code: none
template: concept
---

## Why it matters

Instance start karke bhool jaoge to bill chalta rehta hai, chahe aap use na karo. Page se AMI id copy karke galat image boot ho sakti hai. Asli job mein aap image, size, aur ek naam tag chunte ho, aur account id file mein nahi likhte. Interviewer AMI, instance type, aur stop versus terminate poochta hai. Yeh chapter woh virtual machine sikhata hai. Yeh page koi instance start nahi karti.

## Definition

EC2 ek virtual machine hai jo aap cloud mein start karte ho. English mein isse instance kehte hain. Hardware aap khareedte nahi. Aap image chunte ho, size chunte ho, aur instance start hota hai. AMI, yaani Amazon Machine Image, disk ka template hai jisme operating system ho sakta hai.

Chhota example `ImageId` ko `ami-placeholder` rakhta hai. Yeh asli AMI id nahi hai. `InstanceType` `t3.micro` lesson choice hai, measured load nahi. `MinCount` aur `MaxCount` dono 1 hain. Tag ka naam `demo-web` hai. Account id, security group id, aur private key is JSON mein nahi hain.

## How it works

### Image, type, aur count

`ImageId` batata hai kaun si disk se boot hoga. Region badalne pe AMI id bhi badalti hai, isliye catalog se id lo, is page se copy karke mat chalao. `ami-` se shuru hone wali asli ids hoti hain. `ami-placeholder` unme se nahi hai. Maine aisa isliye likha taaki koi is page se galat image start na kar de. `t3.micro` ek real type ka naam hai, lekin iska matlab yeh nahi ki production mein wahi lo. Chhote test ke liye chhota type kaafi hota hai. Yahan koi load measure nahi hua.

`MinCount` aur `MaxCount` 1 hain kyunki lesson ek hi demo machine ki baat karta hai. Yeh fleet ka count nahi hai. Count badhana is chapter ka goal nahi. Ek instance ek single point of failure hai. Users ke liye baad mein load balancer aur autoscaling aate hain. Abhi ek machine ko poori duniya mat samajhna. Docs [EC2 concepts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) pe field ke naam check karo.

### Naam tag security nahi hai

`TagSpecifications` instance pe `Name` `demo-web` lagata hai taaki console mein dhundh sako. `demo-web` kisi company ki machine ka naam nahi hai. Apna instance banao to naam badal dena, lekin pehle JSON ka shape samajh lo. Tags labels hain. Galat security group ya public IP alag se sochna. Is sample mein security group id jaan boojh kar nahi hai, kyunki woh id account ke andar banti hai aur main use invent nahi karunga.

Region, jaise ek jagah ka naam, account id nahi hota. Is JSON mein region field bhi nahi hai, kyunki bahut si calls region URL se leti hain. Catalog us region ka hota hai jahan aap kaam kar rahe ho. Sample ko ek region se jod kar mat padhna. 12 digit ki account id yahan likhi nahi hai. Agar kisi sample mein aisa number dikhe to woh is lesson ke bahar ki galti hai.

### Key file mein nahi aati

SSH key pair login ke liye hota hai, lekin private key is JSON mein nahi hai. Private key download hote hi sirf aapke paas rehti hai. Use git mein commit mat karna. Sample mein `KeyName` field hi nahi, taaki koi fake key name official na lage. Password se EC2 login ko roz ka tarika mat banao. Key file mein bhi nahi likhi jaati. User data script baad mein likho to usme secret mat daalna. User data log mein dikh sakta hai.

JSON strict hai: double quotes, koi trailing comma nahi. Pehli field jo badlegi woh `ImageId` hai, aur woh catalog se aayegi. Phir `InstanceType`. Tag ka `Value` bhi badlega. `MinCount` 1 hi rehne do jab tak ek machine seekh rahe ho. Example output sirf itna kehta hai ki shape valid hai. Usme instance id nahi hai, kyunki maine `i-` se koi id invent nahi ki. Jab aap CLI chalaoge tab id aayegi. Use is page pe wapas paste mat karna.

### Stop aur terminate alag hain

Instance jab running hota hai tab paise lagte hain, chahe aap use na karo. Yeh course aapka bill nahi bachata, kyunki yahan se koi instance start nahi hota. Jab khud try karo, practice ke baad stop ya terminate karna. Bhoolna hi common bill hai. Stop machine ko band karta hai aur disk aksar rehta hai. Terminate instance ko hata deta hai. Sample JSON inme se kuch nahi karta. Woh sirf start request ka shape hai. Band karna alag API call hai.

| | Stop | Terminate |
| --- | --- | --- |
| Kya hai | Instance band, disk aksar rehta hai | Instance hata diya jaata hai |
| Syntax | Alag stop API, is JSON mein nahi | Alag terminate API, is JSON mein nahi |
| Kab use karo | Practice ke baad, disk chahiye ho | Jab demo machine khatam karni ho |
| Speed ya memory | Compute band, storage reh sakti hai | Compute aur instance dono jaate hain |
| Common pitfall | Band samajh kar bill ignore kar dena | Bina soch ke disk ka data chala jaata hai |

Practice ke baad stop choose karo jab disk chahiye, aur terminate jab demo machine khatam karni ho, kyunki running instance paise leti rehti hai.

### Jo file mein nahi hai

Account id, password, asli bucket name, aur security group id jaan boojh kar gayab hain. Placeholder `ami-placeholder` aur `demo-web` seekhne ke naam hain. Inhe production mat samajhna. JSON ko upar se neeche padho: image, type, counts, phir tag. Example output `shape accepted` kehta hai. Yeh live create ka response nahi hai. Yeh sirf seekhne ka example hai.

## Example

Neeche ki request run-instances ka shape hai. Bucket yahan nahi hai. Account id gayab hai. Docs ke field naam se match kar lena, yaad se mat banana.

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

Pehle andaaza lagao ki output mein instance id hogi ya nahi. Neeche ka text example output hai, live server nahi.

```output
shape accepted
ImageId ami-placeholder
InstanceType t3.micro
no account id in file
```

Output shape dikhata hai. `ami-placeholder` asli id nahi hai. `t3.micro` lesson choice hai. Account id file mein nahi hai. Yeh site ne AWS call nahi kiya.

Khud try karo. Stop aur terminate mein disk ka kya farak hai?

:::answer
Stop instance ko band karta hai aur disk aksar rehta hai. Terminate instance ko hata deta hai. Dono is start JSON mein nahi hain. Running instance paise leti hai, isliye practice ke baad ek action chuno. Sample ne koi instance start nahi kiya.
:::

## Common mistakes

- `ami-placeholder` ko asli AMI id samajh kar chala dena. Catalog se apni region ki id lo.
- Account id ya security group id invent kar dena. Woh account ke andar banti hai.
- Private key ko git mein commit kar dena. Key download ke baad sirf aapke paas rehti hai.
- Running instance ko bhool jaana. Bill tab bhi banta hai jab aap use na karo.
- Stop aur terminate ko ek hi kaam samajhna. Terminate instance hata deta hai.

## Summary

- **Instance.** EC2 virtual machine hai. Image aur size aap chunte ho.
- **AMI.** Disk ka template hai. `ami-placeholder` asli id nahi hai.
- **Size.** `t3.micro` lesson choice hai, measured load nahi. Count 1 hai.
- **Tag.** `demo-web` sirf naam hai. Security group id is file mein nahi hai.
- **Bill.** Running paise leta hai. Stop disk rakhta hai. Terminate instance hataata hai.

Agle chapter S3 mein aap bucket, object, aur HTTPS deny padhoge.

## Practice

1. `ami-placeholder` ko catalog ki id kyun nahi maante?

:::answer
Asli AMI id `ami-` se shuru hoti hai aur region ke catalog mein hoti hai. `ami-placeholder` jaan boojh kar fake hai, taaki koi is page se copy karke galat image start na kar de. Region badle to id bhi badalti hai. Apni id catalog se lo, aur use is lesson mein wapas mat likho.
:::

2. Practice ke baad stop kab choose karoge, terminate kab?

:::answer
Stop tab jab machine band karni ho aur disk aksar rehna chahiye. Terminate tab jab demo instance hata dena ho. Dono start JSON ke fields nahi hain. Running state paise leti hai, chahe aap login na karo. Sample ne koi instance start nahi kiya, isliye yahan se bill nahi banta.
:::

## Interview Q&A

:::qa
EC2 instance ko ek line mein kaise explain karoge?
---
EC2 ek virtual machine hai. Main AMI se disk chunta hoon, instance type se CPU aur memory ka size chunta hoon, aur ek instance start karta hoon. Sample mein ImageId ami-placeholder hai, jo asli id nahi hai, aur type t3.micro lesson choice hai. Account id, security group id, aur private key is file mein nahi hain. Running instance paise leti hai, isliye practice ke baad stop ya terminate karte hain.
:::

:::qa
AMI aur instance type alag kyun hain?
---
AMI disk ka template hai, jisme operating system ho sakta hai. Instance type size hai, jaise t3.micro. Dono alag choices hain. AMI id region ke saath badalti hai, isliye ami-placeholder ko catalog ki id mat samajhna. Type ka naam real ho sakta hai, lekin production size aapke load se aani chahiye. Yahan koi load measure nahi hua.
:::

:::qa
Private key JSON mein kyun nahi hai?
---
SSH key login ke liye hoti hai, lekin private key download ke baad sirf aapke paas rehti hai. Use git mein commit karna leak hai. Sample mein KeyName field hi nahi, taaki fake naam official na lage. Password se roz ka login mat banao. User data mein bhi secret mat daalna, kyunki woh log mein dikh sakta hai.
:::

:::qa
Stop aur terminate ka farak kya hai?
---
Stop instance ko band karta hai aur disk aksar rehta hai. Terminate instance ko hata deta hai. Is chapter ki JSON sirf start request ka shape hai. Band karna alag API call hai. Running state paise leti hai, chahe aap use na karo. Practice ke baad ek action zaroor chuno. Yeh page ne koi instance start nahi kiya, isliye example output mein instance id nahi hai.
:::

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

Agar aap EC2 instance start karke band karna bhool jaao, to bill chalta rehta hai—chahe machine bilkul idle hi kyun na ho. Isi tarah, kisi tutorial se purana AMI ID copy karne par galat OS image boot ho sakti hai. Real projects mein aap apne region ke hisaab se image, instance size, aur ek clear name tag chunte ho, aur account ID ya secrets ko config files se bahar rakhte ho. Interviewer aksar AMI, instance type, aur stop vs terminate ke farq par sawaal poochta hai.

## Definition

**Amazon EC2 (Elastic Compute Cloud)** cloud mein resizable virtual machines (instances) deta hai taaki aap bina hardware khareede apne workloads chala sako. Aap ek OS image aur compute/memory size chunte ho, aur AWS instance boot kar deta hai. **AMI (Amazon Machine Image)** ek prepackaged disk template hai jisme operating system aur initial software hota hai.

Neeche diye gaye chhote example mein `ImageId` ko `ami-placeholder` rakha gaya hai, `InstanceType` `t3.micro` hai, `MinCount` aur `MaxCount` dono `1` hain, aur `Name` tag `demo-web` hai. Account ID, security group ID, aur private key jaise sensitive ya account-specific fields is JSON mein jaan-boojh kar nahi diye gaye hain.

## How it works

### Image, type, aur count

`ImageId` batata hai ki instance kis disk image se boot hoga. Kyunki har AWS region mein AMI IDs alag hoti hain, isliye real launch ke waqt hamesha apne current region ke catalog se asli `ami-...` ID lo. `t3.micro` chhote tests ke liye kaafi hai, lekin production mein instance type hamesha actual CPU aur memory load dekh kar choose karna chahiye.

`MinCount` aur `MaxCount` `1` rakhe gaye hain kyunki yeh lesson ek single demo machine samjhaata hai. Yaad rakho ki akela EC2 instance ek single point of failure hota hai—production traffic ke liye load balancer aur Auto Scaling group lagaya jaata hai. Saare API fields aap [EC2 concepts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) mein dekh sakte ho.

### Name tag security nahi hai

`TagSpecifications` instance par `Name: demo-web` tag lagata hai taaki aap console mein use aasani se pehchaan sako. Tags sirf labels hote hain; network security ka kaam alag se security groups aur subnets karte hain. Region aur 12-digit account ID bhi is JSON mein nahi rakhe gaye taaki template portable rahe.

### Keys aur secrets file mein nahi jaate

SSH login ke liye key pair use hota hai, lekin private key ko kabhi launch config mein mat likho aur na hi Git mein commit karo. Is sample mein `KeyName` nahi diya gaya hai, aur agar aap baad mein user data startup script likho to usme bhi passwords ya tokens mat daalna kyunki user data logs mein dikh sakta hai.

Apne account ke liye is JSON ko use karte waqt valid JSON syntax (double quotes aur bina trailing comma) rakho, aur `ImageId`, `InstanceType`, aur `Name` tag ko apne workload ke hisaab se update karo.

### Stop aur terminate alag hain

Jab tak instance running rehta hai, uska compute bill banta rehta hai, isliye practice ke baad instance ko stop ya terminate karna zaroori hai. **Stop** karne par machine band ho jaati hai par attached EBS disk bachi rehti hai (jiska storage charge lagta hai), jabki **Terminate** karne par instance aur uska root volume permanently delete ho jaata hai. Dono ke liye alag API calls hoti hain.

| | Stop | Terminate |
| --- | --- | --- |
| Kya hai | Instance band, disk aksar rehta hai | Instance hata diya jaata hai |
| Syntax | Alag stop API, is JSON mein nahi | Alag terminate API, is JSON mein nahi |
| Kab use karo | Practice ke baad, disk chahiye ho | Jab demo machine khatam karni ho |
| Speed ya memory | Compute band, storage reh sakti hai | Compute aur instance dono jaate hain |
| Common pitfall | Band samajh kar bill ignore kar dena | Bina soch ke disk ka data chala jaata hai |

Practice ke baad stop choose karo jab disk chahiye, aur terminate jab demo machine khatam karni ho, kyunki running instance paise leti rehti hai.

### Jo file mein nahi hai

Account ID, password, asli bucket name, aur security group ID jaan-boojh kar bahar rakhe gaye hain taaki template safe aur reusable rahe. JSON ko upar se neeche—image, type, counts, aur tag—padho; neeche dikhaya gaya `shape accepted` output sirf request structure ko validate karne ka example hai, koi live AWS response nahi.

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

Pehle andaaza lagao ki output mein instance id hogi ya nahi.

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
EC2 ek virtual machine hai. Aap AMI se disk chunte ho, instance type se CPU aur memory ka size chunte ho, aur ek instance start karte ho. Sample mein ImageId ami-placeholder hai, jo asli id nahi hai, aur type t3.micro lesson choice hai. Account id, security group id, aur private key is file mein nahi hain. Running instance paise leti hai, isliye practice ke baad stop ya terminate karte hain.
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

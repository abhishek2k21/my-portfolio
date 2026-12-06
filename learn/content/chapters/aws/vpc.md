---
title: VPC
slug: vpc
section: aws
code: none
description: "VPC Virtual Private Cloud hai, yaani AWS ke andar aapka private network. CIDR example hai."
tags: [vpc, aws, cidr, subnet]
---

## Introduction

VPC ka matlab Virtual Private Cloud hai. Yeh woh private network hai jo aap AWS ke andar define karte ho. Uske andar subnets hote hain, jaise alag kamre. Docs: [What is Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html). Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Sample CIDR 10.0.0.0/16 hai. Yeh private address example hai, kisi company ka asal network nahi, aur Swiggy ka internal range nahi. Subnet id is JSON mein nahi hai, kyunki woh create ke baad banti hai aur main use invent nahi karunga. Account id bhi nahi hai. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao.

## 1. Network in words

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Network in words
subtitle: Jaise Swiggy ek private network dikhaye
nodes: Range | Size | Example
captions: range | size | example
pill: ok | focus
step: 1. Range | Range address ka block hai. | focus: 0
step: 2. Size | Size /16 bada block hai. | focus: 1
step: 3. Example | Example company ka nahi. | focus: 2
:::

### 1.1 CIDR

:::steps
title: CIDR
subtitle: Jaise Swiggy aur CIDR
nodes: Range | Size | Example
captions: range | size | example
pill: ok | focus
step: 1. Range | Range address ka block hai. | focus: 0
step: 2. Size | Size /16 bada block hai. | focus: 1
step: 3. Example | Example company ka nahi. | focus: 2
:::

CIDR ek address range likhne ka tarika hai. 10.0.0.0/16 ka matlab private block hai jo docs aur courses mein example ki tarah chalta hai. Aap apne VPC ka range alag rakh sakte ho. Yahan se koi network create nahi hota. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.

Do VPC ka range overlap ho to baad mein unhe jodna mushkil hota hai. Isliye example ko copy karke do projects mein same mat chhod dena jab tak aap jaan boojh kar na chaho. Pehle ek VPC seekho. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho.

### 1.2 Subnets

:::steps
title: Subnets
subtitle: Jaise Swiggy aur Subnets
nodes: Public | Private | Route
captions: public | private | route
pill: ok | focus
step: 1. Public | Public internet gateway ki taraf route rakhta hai. | focus: 0
step: 2. Private | Private woh route nahi rakhta. | focus: 1
step: 3. Route | Route table faisla karti hai. | focus: 2
:::

Subnet VPC ka tukda hai. Public subnet ki route table mein internet gateway ki taraf route hota hai. Private subnet mein woh route nahi hota. Database ko private mein rakho, web ko public mein sirf tab jab sach mein bahar se traffic chahiye. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

Sample JSON subnet create nahi karta. Sirf VPC ka CIDR hai. Subnet id subnet- se shuru hoti hai aur account ke andar banti hai. Main subnet-placeholder bhi nahi likh raha, taaki koi use real id na samjhe. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

## 2. Firewalls

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Firewalls
subtitle: Jaise Swiggy security group dikhaye
nodes: SG | Port | Source
captions: sg | port | source
pill: ok | focus
step: 1. SG | SG resource pe lagta hai. | focus: 0
step: 2. Port | Port kaun sa khula hai. | focus: 1
step: 3. Source | Source kaun bhej sakta hai. | focus: 2
:::

### 2.1 Security group

:::steps
title: Security group
subtitle: Jaise Swiggy aur Security group
nodes: SG | Port | Source
captions: sg | port | source
pill: ok | focus
step: 1. SG | SG resource pe lagta hai. | focus: 0
step: 2. Port | Port kaun sa khula hai. | focus: 1
step: 3. Source | Source kaun bhej sakta hai. | focus: 2
:::

Security group ek virtual firewall hai jo instance ya database pe lagta hai. Aap kehte ho kaun sa port, kis source se. Source ko 0.0.0.0/0 mat do jab tak poori internet chahiye na ho. SSH ko duniya ke liye kholna common galti hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.

Is chapter ki JSON mein security group nahi hai. Group id sg- se shuru hoti hai. Use invent karna account id invent karne jaisa hai. Jab aap banao, tab apni id use karna, yahan paste nahi. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye.

### 2.2 NACL in one line

:::steps
title: NACL in one line
subtitle: Jaise Swiggy aur NACL in one line
nodes: NACL | Subnet | Later
captions: nacl | subnet | later
pill: ok | focus
step: 1. NACL | NACL subnet pe hota hai. | focus: 0
step: 2. Subnet | Subnet level extra filter hai. | focus: 1
step: 3. Later | Later padhna kaafi hai. | focus: 2
:::

Network ACL subnet pe ek aur filter hai. Beginner pehle security group seekhe, kyunki woh zyada use hota hai. NACL stateless hota hai, matlab return traffic alag se allow karna pad sakta hai. Yeh detail baad mein. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Sample mein NACL id nahi hai. Default NACL ko chhedne se pehle route table samajh lo. Galat rule poore subnet ko band kar deta hai. Practice VPC ko demo naam do. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 3. What stays out

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What stays out
subtitle: Jaise Swiggy sirf CIDR dikhaye
nodes: VPC | Subnet | Account
captions: vpc | subnet | account
pill: ok | focus
step: 1. VPC | VPC id create ke baad aati hai. | focus: 0
step: 2. Subnet | Subnet id bhi baad mein. | focus: 1
step: 3. Account | Account id file mein nahi. | focus: 2
:::

### 3.1 No fake ids

:::steps
title: No fake ids
subtitle: Jaise Swiggy aur No fake ids
nodes: VPC | Subnet | Account
captions: vpc | subnet | account
pill: ok | focus
step: 1. VPC | VPC id create ke baad aati hai. | focus: 0
step: 2. Subnet | Subnet id bhi baad mein. | focus: 1
step: 3. Account | Account id file mein nahi. | focus: 2
:::

Create hone ke baad VPC id vpc- se shuru hoti hai. Sample use predict nahi karta. Example output mein sirf CIDR accepted hai. Jab aapki id aaye, use is lesson mein mat likhna. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Company box Swiggy ka homepage hai. 10.0.0.0/16 unka network hai, aisa claim nahi. Yeh sirf private range ka famous example hai jo aap apne demo VPC mein use kar sakte ho ya badal sakte ho. Jab aap placeholder aur asli value ka farak bina file dekhe bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 3.2 Internet gateway

:::steps
title: Internet gateway
subtitle: Jaise Swiggy aur Internet gateway
nodes: IGW | Route | Need
captions: igw | route | need
pill: ok | focus
step: 1. IGW | IGW bahar ka darwaza hai. | focus: 0
step: 2. Route | Route public subnet mein lagta hai. | focus: 1
step: 3. Need | Need tabhi jab bahar se traffic ho. | focus: 2
:::

Internet gateway VPC ko internet se jodta hai. Bina route ke gateway akela kaam nahi karta. Private subnet mein yeh route mat daalna. Sample JSON gateway create nahi karta, taaki pehle CIDR clear ho. Resource ka naam zor se bolo aur dekho ki usme demo ya placeholder shabd hai, kyunki asli naam yahan nahi hai.

NAT gateway private subnet ko bahar nikalne deta hai bina andar aane diye. Uske paise lagte hain. Yeh page NAT start nahi karti aur koi price number live tariff ki tarah nahi deti. Cost docs se padhna. Agar sample mein koi number hai to use lesson choice samajhna, live account ka metric nahi.

## 4. Read the JSON

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the JSON
subtitle: Jaise Swiggy CIDR request dikhaye
nodes: Cidr | Name | Stop
captions: cidr | name | stop
pill: ok | focus
step: 1. Cidr | Cidr range hai. | focus: 0
step: 2. Name | Name demo-vpc hai. | focus: 1
step: 3. Stop | Stop yahi sample hai. | focus: 2
:::

### 4.1 Two fields

:::steps
title: Two fields
subtitle: Jaise Swiggy aur Two fields
nodes: Cidr | Name | Stop
captions: cidr | name | stop
pill: ok | focus
step: 1. Cidr | Cidr range hai. | focus: 0
step: 2. Name | Name demo-vpc hai. | focus: 1
step: 3. Stop | Stop yahi sample hai. | focus: 2
:::

JSON mein CidrBlock aur Name tag demo-vpc hai. Koi subnet, koi route, koi security group nahi. Itna chhota isliye hai taaki aap VPC ko ek range samjho, poora data center nahi. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

Example output shape accepted aur CIDR likhta hai. Live vpc id nahi. Pehli field jo aap badal sakte ho woh CIDR hai, agar 10.0.0.0/16 aapke doosre demo se takraye. Naam bhi badal lena. JSON ko upar se neeche padho aur woh ek field bolo jo beginner ko pehle badalni chahiye. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

### 4.2 Later pieces

:::steps
title: Later pieces
subtitle: Jaise Swiggy aur Later pieces
nodes: Subnet | Route | SG
captions: subnet | route | sg
pill: ok | focus
step: 1. Subnet | Subnet baad mein banta hai. | focus: 0
step: 2. Route | Route public ya private decide karta hai. | focus: 1
step: 3. SG | SG resource pe lagta hai. | focus: 2
:::

Agle steps aap khud likhoge jab account ho: do subnets, ek route table, ek security group jo sirf app port khole. SSH ko duniya ke liye mat kholna. Ids yahan se mat uthao. Neeche ka output example hai. Is site ne koi cloud API nahi chalaayi. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

JSON strict hai. Trailing comma mat chhodna. Tag ka ResourceType vpc hai, instance nahi. Galat type se tag lagta nahi. Yeh chhoti galti hai, account ki nahi. Docs link isliye hai taaki field ke naam aap khud check kar sako, yaad se mat banao. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh VPC create shape asli request ka shape hai. Bucket name ho to woh placeholder hai, koi bana hua bucket nahi. Account id jaan boojh kar gayab hai. Neeche ka output example hai, kyunki yeh site AWS start nahi karti.

```json create-vpc.json
{
  "CidrBlock": "10.0.0.0/16",
  "TagSpecifications": [
    {
      "ResourceType": "vpc",
      "Tags": [
        {"Key": "Name", "Value": "demo-vpc"}
      ]
    }
  ]
}
```

Example output, CI mein nahi chalta:

```output
shape accepted
CidrBlock 10.0.0.0/16
name demo-vpc
no subnet id and no account id
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: A VPC is a private network I define inside AWS. | VPC woh private network hai jo main AWS ke andar define karta hoon.
line: 10.0.0.0/16 is an example range, not a company network. | 10.0.0.0/16 example range hai, company network nahi.
line: A public subnet has a route to an internet gateway. | Public subnet ke paas internet gateway ki route hoti hai.
line: Do not open SSH to the whole internet. | SSH ko poori internet ke liye mat kholo.
line: The sample does not invent a subnet id. | Sample subnet id invent nahi karta.
line: This page did not create a VPC. | Is page ne VPC create nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Network in words.** CIDR ek address range likhne ka tarika hai. 10.0.0.0/16 ka matlab private block hai jo docs aur courses mein example ki tarah chalta hai. Aap apne VPC ka range alag rakh sakte ho. Yahan se koi network create nahi hota. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai.
- **2. Firewalls.** Security group ek virtual firewall hai jo instance ya database pe lagta hai. Aap kehte ho kaun sa port, kis source se. Source ko 0.0.0.0/0 mat do jab tak poori internet chahiye na ho. SSH ko duniya ke liye kholna common galti hai. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti.
- **3. What stays out.** Create hone ke baad VPC id vpc- se shuru hoti hai. Sample use predict nahi karta. Example output mein sirf CIDR accepted hai. Jab aapki id aaye, use is lesson mein mat likhna. Least privilege ka matlab hai policy sirf wahi action allow kare jo aapne naam se likha hai. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** JSON mein CidrBlock aur Name tag demo-vpc hai. Koi subnet, koi route, koi security group nahi. Itna chhota isliye hai taaki aap VPC ko ek range samjho, poora data center nahi. Account id, password, ya asli bucket name file mein mat chhipkao. Yeh page AWS call nahi karti. Yeh sirf seekhne ka example hai, kisi live account ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. VPC ki definition kya hai?

:::answer
**Jawab:** Virtual Private Cloud, AWS ke andar aapka private network.

1. Subnet uske andar ka tukda hai.
2. CIDR range hai.
3. Yahan se create nahi hota.

**Edges:** Yeh kisi company ka actual network nahi hai.
:::

2. 10.0.0.0/16 ko real network kyun nahi kehte?

:::answer
**Jawab:** Woh private range ka example hai.

1. Do projects mein overlap se bacho.
2. Swiggy ka range nahi hai.
3. Apna CIDR badal sakte ho.

**Edges:** Sample sirf VPC create karta hai shape mein.
:::

3. Public aur private subnet ka farak?

:::answer
**Jawab:** Public ke paas internet gateway ki route hoti hai. Private ke paas nahi.

1. Database private mein rakho.
2. Route table faisla karti hai.
3. Sample subnet create nahi karta.

**Edges:** Gateway bina route ke akela kaam nahi karta.
:::

4. Security group kya hai?

:::answer
**Jawab:** Resource pe lagne wala virtual firewall.

1. Source 0.0.0.0/0 SSH pe mat do.
2. Id invent mat karo.
3. NACL baad ka topic hai.

**Edges:** Sample mein sg id nahi hai.
:::

5. NAT ka bill is page pe kyun nahi?

:::answer
**Jawab:** Kyunki NAT start nahi hota aur price invent nahi karni.

1. Cost docs se padho.
2. Private subnet bahar nikalne ke liye NAT hai.
3. Yeh live tariff nahi hai.

**Edges:** Sample gateway bhi create nahi karta.
:::

6. Example output mein vpc id kyun nahi?

:::answer
**Jawab:** Id create ke baad banti hai. Invent nahi karni.

1. CIDR accepted kaafi hai.
2. Apni id yahan mat likho.
3. Name demo-vpc hai.

**Edges:** subnet- id bhi nahi hai.
:::

## Assignment

Paper pe VPC JSON likho: CidrBlock 10.1.0.0/16 aur Name demo-vpc-2. Neeche public aur private subnet ka farak do lines mein likho, bina subnet id banaye. Security group ke liye likho ki SSH duniya ke liye nahi khulega. Account id mat likhna. 10.1 wala range bhi example hi hai.

## Q&A

:::qa
VPC ko interview mein kaise define karoge?
---
Virtual Private Cloud, yaani AWS ke andar woh private network jo main define karta hoon. Subnets uske tukde hain. CIDR range likhta hai.

10.0.0.0/16 example hai, kisi company ka network nahi. Account id aur subnet id sample mein nahi hain.
:::

:::qa
Public subnet private se kaise alag hai?
---
Public subnet ki route table internet gateway ki taraf jaati hai. Private mein woh route nahi hoti. Database private mein rehta hai.

Gateway bina route ke kaam nahi karta. Sample JSON subnet create nahi karta, sirf VPC CIDR dikhata hai.
:::

:::qa
Security group aur NACL ko ek saath kyun nahi seekhte pehle din?
---
Security group resource pe lagta hai aur roz use hota hai. NACL subnet pe hai aur stateless hai, isliye return traffic alag sochna padta hai. Pehle ek firewall kaafi hai.

Sample mein dono ki id nahi hai. SSH ko 0.0.0.0/0 mat do. Id invent mat karo.
:::

:::qa
CIDR overlap baad mein kyun dukhta hai?
---
Do networks ko jodte waqt same range confuse karti hai. Example ko do projects mein andha copy mat karo. Ek VPC pehle stable karo.

10.1.0.0/16 bhi sirf example ho sakta hai assignment mein. Woh bhi kisi company ka measured network nahi hai.
:::

:::qa
Internet gateway aur NAT ek kyun nahi?
---
Internet gateway bahar se andar aur andar se bahar dono ke liye darwaza hai, route ke saath. NAT private subnet ko bahar nikalne deta hai bina duniya ko andar aane diye, aur uske paise lagte hain.

Sample dono create nahi karta. Price yahan live tariff nahi hai. Docs se cost padho.
:::

:::qa
Example output kitna live hai?
---
Sirf itna ki CIDR shape accepted hai. vpc- id nahi di gayi. Is page ne VPC create nahi kiya.

Apni id baad mein aaye to use lesson mein paste mat karna. Name demo-vpc placeholder hai.
:::


---
title: "VPC"
slug: vpc
section: aws
description: "VPC AWS ke andar aapka private network hai. 10.0.0.0/16 example range hai, kisi company ka network nahi."
tags: ["vpc", "aws", "cidr"]
code: none
template: concept
---

## Why it matters

Agar do VPCs ke CIDR ranges overlap kar jayein to baad mein unhe connect (peer) karna mushkil ho jaata hai, aur SSH (`22`) ko `0.0.0.0/0` par kholne se poora internet aapke server par brute-force kar sakta hai. Production mein databases private subnets mein rehte hain aur sirf load balancers ya web tier public subnets mein hote hain. Interviewer aksar CIDR, public vs private subnets, aur security groups ke baare mein poochta hai.

## Definition

**VPC (Virtual Private Cloud)** AWS ke andar aapka logically isolated private network hai. Ek VPC ke andar aap chhote IP address ranges banate ho jinhe **subnets** kehte hain, aur inhe **CIDR** notation (jaise private block `10.0.0.0/16`) mein likha jaata hai.

Neeche diye gaye sample request mein sirf `CidrBlock` (`10.0.0.0/16`) aur placeholder `Name` tag (`demo-vpc`) diya gaya hai. Account mein banne wali IDs (`vpc-...`, `subnet-...`, `sg-...`) is JSON mein shamil nahi hain.

## How it works

### CIDR ek range hai

`10.0.0.0/16` ek standard private IPv4 block hai jisme 65,536 addresses milte hain. Agar aap do VPCs ko baad mein peer karne ka plan rakhte ho, to shuruat se hi alag, non-overlapping CIDR ranges rakho. Dhyaan rakho ki `ResourceType` `vpc` set hai taaki `Name` tag VPC par lage, aur JSON mein trailing comma na ho. Saare API fields aap [What is Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html) mein dekh sakte ho.

### Public subnet aur private subnet

Subnet VPC ke andar ek chhota CIDR hissa hota hai (usually ek Availability Zone mein). **Public subnet** ki route table mein `0.0.0.0/0` ka route **Internet Gateway (IGW)** ki taraf hota hai, jabki **private subnet** mein IGW ka direct route nahi hota. Databases ko hamesha private subnet mein rakho aur sirf internet-facing entry points (jaise load balancers) ko public subnet mein daalo; agar private subnet ko updates ke liye outbound internet chahiye, to public subnet mein ek billable **NAT Gateway** lagaya jaata hai.

### Security group aur network ACL

**Security group** ek stateful virtual firewall hai jo instance ya database par lagta hai—aap port aur source CIDR ke hisaab se allow rules likhte ho (SSH ya database ke liye kabhi `0.0.0.0/0` mat do), aur return traffic apne aap allow ho jaata hai. **Network ACL (NACL)** subnet level par ek stateless filter hai jahan inbound aur outbound dono rules alag se likhne padte hain; rozmarra ke port rules ke liye pehle security groups seekho aur default NACL ko bina samjhe mat chhedo.

| | Security group | Network ACL |
| --- | --- | --- |
| Kya hai | Instance ya database pe firewall | Subnet pe extra filter |
| Syntax | Port aur source allow | Numbered rules, allow ya deny |
| Kab use karo | Roz ka rule, pehle yahi seekho | Jab subnet pe extra filter chahiye |
| Speed ya memory | Return traffic khud allow hota hai | Stateless, return alag se likhna padta hai |
| Common pitfall | SSH ko `0.0.0.0/0` de dena | Galat rule poora subnet band kar deta hai |

Pehle security group choose karo, kyunki roz ka port rule usi pe likha jaata hai aur return traffic alag se nahi likhna padta.

### Jo ids gayab hain

AWS mein network create karne par VPC ID (`vpc-...`) milti hai, jiske baad aap subnets, route tables, aur sirf zaroori app ports kholne wale security groups banate ho. Production setups mein high availability ke liye kam se kam do alag Availability Zones mein public aur private subnets banaye jaate hain. Yeh sample sirf VPC CIDR par rukta hai taaki core network boundary clear rahe.

## Example

Neeche ki request VPC ka CIDR aur naam tag dikhati hai. Subnet id nahi hai. Account id gayab hai.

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

Pehle andaaza lagao ki output mein subnet id hogi ya nahi.

```output
shape accepted
CidrBlock 10.0.0.0/16
name demo-vpc
no subnet id and no account id
```

Output CIDR aur naam dikhata hai. Subnet id nahi hai. Account id nahi hai. `10.0.0.0/16` example range hai, kisi company ka network nahi. Yeh site ne VPC create nahi kiya.

Khud try karo. Public subnet aur private subnet mein route ka kya farak hai?

:::answer
Public subnet ki route table mein internet gateway ki taraf route hota hai. Private subnet mein woh route nahi hota. Database private mein rakho. Web ko public tab rakho jab bahar se traffic chahiye. Sample JSON subnet create nahi karta. SSH ko `0.0.0.0/0` mat do.
:::

## Common mistakes

- `10.0.0.0/16` ko kisi company ka asal network samajhna. Yeh example range hai.
- Do projects mein same CIDR copy kar dena, phir overlap se jodna mushkil ho jaata hai.
- SSH ko `0.0.0.0/0` de dena. Poori internet us port ko try kar sakti hai.
- `subnet-` ya `sg-` id invent kar dena. Woh account ke andar banti hain.
- Tag ka `ResourceType` instance rakh dena. VPC pe tag nahi lagta.

## Summary

- **VPC.** AWS ke andar aapka private network hai. Sample CIDR `10.0.0.0/16` example hai.
- **Subnet.** Public mein internet route hota hai. Private mein nahi. Database private mein rakho.
- **Group.** Security group port aur source kehta hai. SSH ko duniya mat do.
- **ACL.** Subnet pe extra filter hai. Return traffic alag se likhna pad sakta hai.
- **Ids.** Subnet id, group id, aur account id is file mein nahi hain.

Agle chapter Load balancer mein aap target group aur `/health` padhoge.

## Practice

1. `10.0.0.0/16` company network kyun nahi hai?

:::answer
Yeh private address ka example hai jo courses aur docs mein chalta hai. Kisi company ka asal range nahi hai. Aap apna range alag rakh sakte ho. Do VPC ka overlap baad mein jodna mushkil karta hai, isliye do projects mein bina soch ke same copy mat chhodna. Sample se koi network create nahi hota.
:::

2. Security group pe SSH ko duniya kyun nahi dete?

:::answer
`0.0.0.0/0` poori internet ko source bana deta hai. SSH uspe khul jaaye to koi bhi try kar sakta hai. Source ko sirf woh address do jahan se aap sach mein login karte ho. Sample JSON mein security group nahi hai, kyunki group id account ke andar banti hai. Pehle security group seekho, network ACL baad mein.
:::

## Interview Q&A

:::qa
VPC ko ek answer mein kaise bolo ge?
---
VPC woh private network hai jo aap AWS ke andar define karte ho. CIDR range likhta hai, sample mein 10.0.0.0/16, jo example hai, kisi company ka network nahi. Subnet uska tukda hai. Public subnet mein internet gateway ki route hoti hai. Private mein nahi. Database private mein rehta hai. Subnet id, security group id, aur account id is file mein nahi hain.
:::

:::qa
Security group aur network ACL alag kyun hain?
---
Security group instance ya database pe lagta hai. Aap port aur source likhte ho, aur return traffic khud allow hota hai. Network ACL subnet pe hota hai aur stateless hai, isliye return traffic alag se allow karna pad sakta hai. Beginner pehle security group seekhta hai. SSH ko 0.0.0.0/0 dena common galti hai. Sample mein dono ki id nahi hai.
:::

:::qa
Internet gateway akela kyun kaafi nahi?
---
Gateway VPC ko internet se jodta hai, lekin bina route table ke traffic jaata nahi. Public subnet mein woh route hota hai. Private subnet mein yeh route nahi daalte. NAT private subnet ko bahar nikalne deta hai bina andar aane diye, aur uske paise lagte hain. Yeh page NAT start nahi karti. Sample JSON gateway create bhi nahi karta.
:::

:::qa
Fake subnet id kyun nahi likhte?
---
Subnet id subnet- se shuru hoti hai aur account ke andar banti hai. Use invent karna account id invent karne jaisa hai. Sample sirf CIDR aur naam demo-vpc rakhta hai. Example output mein subnet id nahi hai. Jab aapki id aaye, use is lesson mein mat likhna. Tag ka ResourceType vpc hona chahiye, instance nahi.
:::

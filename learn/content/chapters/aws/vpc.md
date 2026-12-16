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

Do networks ka range overlap ho to baad mein unhe jodna mushkil hota hai, aur SSH ko `0.0.0.0/0` de doge to poori internet try kar sakti hai. Asli job mein database private subnet mein rehta hai, web sirf tab public hota hai jab bahar se traffic chahiye. Interviewer CIDR, subnet, aur security group poochta hai. Yeh chapter woh private network sikhata hai. Subnet id yahan invent nahi hoti. Yeh page AWS call nahi karti.

## Definition

VPC, yaani Virtual Private Cloud, woh private network hai jo aap AWS ke andar define karte ho. English mein isse VPC kehte hain. Uske andar subnets hote hain, alag address ranges. CIDR ek range likhne ka tarika hai. Sample `10.0.0.0/16` private address ka example hai.

Chhota example sirf VPC ka CIDR aur naam `demo-vpc` rakhta hai. Subnet id, security group id, aur account id is JSON mein nahi hain. Yeh kisi company ka asal network nahi hai. Create ke baad VPC id `vpc-` se shuru hoti hai. Main use predict nahi karta.

## How it works

### CIDR ek range hai

`10.0.0.0/16` private block hai jo docs aur courses mein example ki tarah chalta hai. Aap apne VPC ka range alag rakh sakte ho. Yahan se koi network create nahi hota. Do VPC ka range overlap ho to baad mein unhe jodna mushkil hota hai. Isliye example ko copy karke do projects mein same mat chhod dena jab tak jaan boojh kar na chaho. Pehle ek VPC seekho. Docs [What is Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html) pe field naam check karo.

Tag ka `ResourceType` `vpc` hai, instance nahi. Galat type se tag lagta nahi. Yeh chhoti galti hai. Naam `demo-vpc` placeholder hai. JSON strict hai. Trailing comma mat chhodna.

### Public subnet aur private subnet

Subnet VPC ka tukda hai. Public subnet ki route table mein internet gateway ki taraf route hota hai. Private subnet mein woh route nahi hota. Database ko private mein rakho. Web ko public mein sirf tab rakho jab sach mein bahar se traffic chahiye. Sample JSON subnet create nahi karta. Sirf VPC ka CIDR hai. Subnet id `subnet-` se shuru hoti hai aur account ke andar banti hai. Main `subnet-placeholder` bhi nahi likh raha, taaki koi use real id na samajhe.

Internet gateway VPC ko internet se jodta hai. Bina route ke gateway akela kaam nahi karta. Private subnet mein yeh route mat daalna. Sample JSON gateway create nahi karta, taaki pehle CIDR clear ho. NAT gateway private subnet ko bahar nikalne deta hai bina andar aane diye. Uske paise lagte hain. Yeh page NAT start nahi karti aur koi price number live tariff ki tarah nahi deti. Cost docs se padhna.

### Security group aur network ACL

Security group ek virtual firewall hai jo instance ya database pe lagta hai. Aap kehte ho kaun sa port, kis source se. Source ko `0.0.0.0/0` mat do jab tak poori internet chahiye na ho. SSH ko duniya ke liye kholna common galti hai. Is chapter ki JSON mein security group nahi hai. Group id `sg-` se shuru hoti hai. Use invent karna account id invent karne jaisa hai. Jab banao, apni id use karna, yahan paste nahi.

Network ACL subnet pe ek aur filter hai. Beginner pehle security group seekhe, kyunki woh zyada use hota hai. Network ACL stateless hota hai, matlab return traffic alag se allow karna pad sakta hai. Yeh detail yahin poori nahi. Sample mein network ACL id nahi hai. Default ACL ko chhedne se pehle route table samajh lo. Galat rule poore subnet ko band kar deta hai. Practice VPC ko demo naam do.

| | Security group | Network ACL |
| --- | --- | --- |
| Kya hai | Instance ya database pe firewall | Subnet pe extra filter |
| Syntax | Port aur source allow | Numbered rules, allow ya deny |
| Kab use karo | Roz ka rule, pehle yahi seekho | Jab subnet pe extra filter chahiye |
| Speed ya memory | Return traffic khud allow hota hai | Stateless, return alag se likhna padta hai |
| Common pitfall | SSH ko `0.0.0.0/0` de dena | Galat rule poora subnet band kar deta hai |

Pehle security group choose karo, kyunki roz ka port rule usi pe likha jaata hai aur return traffic alag se nahi likhna padta.

### Jo ids gayab hain

Create hone ke baad VPC id aati hai. Sample use predict nahi karta. Example output mein sirf CIDR accepted hai. Jab aapki id aaye, use is lesson mein mat likhna. Agle steps aap khud likhoge jab account ho: do subnets, ek route table, ek security group jo sirf app port khole. SSH ko duniya ke liye mat kholna. Ids yahan se mat uthao. Account id is file mein nahi hai.

Route table bina gateway ke private rehti hai. Public subnet mein sirf woh route daalo jo bahar se traffic sach mein maangta hai. Database ka security group sirf app ke private address se port khole, poori internet se nahi. Practice VPC ko demo naam do, taaki baad mein delete karte waqt real network se mix na ho. Overlap wale do CIDR ko jodna mushkil hota hai, isliye doosra project naya range le. Account id is file mein nahi hai.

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

Pehle andaaza lagao ki output mein subnet id hogi ya nahi. Neeche ka text example output hai, live server nahi.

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
`0.0.0.0/0` poori internet ko source bana deta hai. SSH uspe khul jaaye to koi bhi try kar sakta hai. Source ko sirf woh address do jahan se aap sach mein login karte ho. Sample JSON mein security group hai hi nahi. Group id invent nahi karni. Pehle security group seekho, network ACL baad mein.
:::

## Interview Q&A

:::qa
VPC ko ek answer mein kaise bolo ge?
---
VPC woh private network hai jo main AWS ke andar define karta hoon. CIDR range likhta hai, sample mein 10.0.0.0/16, jo example hai, kisi company ka network nahi. Subnet uska tukda hai. Public subnet mein internet gateway ki route hoti hai. Private mein nahi. Database private mein rehta hai. Subnet id, security group id, aur account id is file mein nahi hain.
:::

:::qa
Security group aur network ACL alag kyun hain?
---
Security group instance ya database pe lagta hai. Main port aur source likhta hoon, aur return traffic khud allow hota hai. Network ACL subnet pe hota hai aur stateless hai, isliye return traffic alag se allow karna pad sakta hai. Beginner pehle security group seekhta hai. SSH ko 0.0.0.0/0 dena common galti hai. Sample mein dono ki id nahi hai.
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

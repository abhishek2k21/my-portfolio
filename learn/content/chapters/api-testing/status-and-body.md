---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "Status aur body do alag checks hain. Status 200 ho aur state paid na ho, to case phir bhi fail hai."
tags: ["status", "body"]
code: java
template: concept
---

## Why it matters

Status 200 akele green dikhta hai. Body mein state draft ho to card abhi paid nahi hua, aur aap use pass keh dete ho. Do checks hain, aur ek ke bina doosra adhoora rehta hai. Number yeh kehta hai ki server ne request accept ki, aur body yeh kehti hai ki id 1 hai aur state paid hai. Asli job mein 200 ke peeche galat state chhup jaati hai, isliye ticket dono lines likhta hai: number, phir field.

## Definition

Status aur body ek response ke do checks hain. English mein inhe status check aur body check kehte hain. Status number hai. Body fields hain. Dono ka expected alag hota hai. Status 200 ho aur state paid na ho, to case fail hai. Chhota example: body `id=1;state=paid` pe lines 200, 1, aur paid hain. State draft ho aur status 200 ho to line fail hai. Yeh page fields ko key se padhti hai. Build kisi server ko call nahi karti.

## How it works

### Do sawal, ek response

Ek response pe do sawal hain, ek nahi. Pehla sawal: server ne request accept ki ya nahi. Uska jawab status hai. Doosra sawal: andar ka field wahi hai jo client maanta hai. Uska jawab body hai. 200 pehle sawal ka haan hai. Woh doosre sawal ka haan nahi hai. Paid card pe status 200 hai, id 1 hai, aur state paid hai. Draft card pe status phir bhi 200 ho sakta hai, kyunki server ne request padh li aur mana nahi kiya. State draft hai, expected paid hai. Case fail hai. Agar aap sirf number assert karo, draft pass ban jaata hai. Wahi bug hai jo yeh page dikhati hai.

Id aur state ek string mein hain, semicolon se alag. Key `=` se pehle hai, value baad mein. `id=1` se id aur 1 nikalte hain. `state=paid` se state aur paid. Order body mein badal bhi jaaye to loop key dhoondhta hai, position nahi. Position pe assert isliye kamzor hai kyunki server field ka order badal sakta hai aur facts wahi rehte hain. Key ka naam stable hota hai. Index nahi.

### Galat state 200 ko nahi bachati

`PaidBody` teen lines print karta hai: 200, phir id, phir state. 200 method ke argument jaisa fixed nahi hai jo body se aaya ho. Is model mein status alag value hai aur body alag string hai. Dono ko ek string mein mat jodo, warna aap number ko field samajh baithe ho. Report mein pehli line status hai. Agli lines body hain. Reader ko pata chalta hai kaun sa check kis hisse ka hai.

`DraftBody` status 200 aur state draft leta hai. Pass tab hai jab status 200 ho aur state paid ho. Draft paid nahi hai, isliye fail. Dono shartein ek if mein hain. Status true hai aur state false hai, to poora if false hai. Short-circuit yahan state tak jaata hai, kyunki status match kar gaya. Phir bhi result fail hai. Aap yeh nahi keh sakte ki 200 kaafi tha. Message fail hai, draft ka naam output mein nahi, kyunki sawal result ka hai. Prose kehti hai wajah state hai.

Name ka galat hona wahi rule hai. Concept yeh hai ki 200 galat field ko pass nahi banata. Is program ka field state hai. Name Meera ki jagah Asha ho to bhi wahi fail hota, agar expected Meera ho. Agla schema fields ke types ki baat karega. Yahan itna hai ki status aur body do checks hain.

### Key missing aur galat value alag hain

Agar key `state` body mein ho hi nahi, loop khali string lautaata hai. Khali string paid nahi hai, isliye body check fail hota. Yeh missing key hai. Draft galat value hai. Dono fail hain, wajah alag hai. Missing pe aap kehte ho key gayab hai. Draft pe aap kehte ho value list mein nahi, ya expected se alag hai. Ek shabd invalid dono ko chhupa deta hai. Is page ka doosra program draft dikhata hai, missing nahi, taaki 200 plus galat value saaf dikhe. Parser key na mile to `""` deta hai. Woh crash nahi karta. Crash se agli line print nahi hoti. Khali value se aap agla check chala sakte ho.

Build kisi server ko call nahi karti. Body ek string hai jo `main` ke andar likhi hai. Koi JSON library nahi hai. Split kaafi hai, kyunki lesson body chhoti aur fixed hai. Badi body pe yahi loop hai: key dhoondho, value lo, expected se milao. Library us loop ko chhupa deti hai. Aap loop dekh chuke ho.

| | Status check | Body check |
| --- | --- | --- |
| Kya hai | Number ka compare | Field ka compare |
| Syntax | `200` | `id=1` aur `state=paid` |
| Kab use karo | Jab yeh poochna ho ki request accept hui | Jab yeh poochna ho ki field sahi hai |
| Speed ya memory | Ek integer compare | Key ka chhota loop |
| Common pitfall | 200 ko poora pass maan lena | Poori body ko ek string se equal karna |

Dono checks chuno. Sirf status isliye nahi, kyunki 200 ke saath state draft ho to case fail hai. Sirf body isliye nahi, kyunki 500 pe purana naam pass ban sakta hai.

## Example

Pehla program status aur do fields print karta hai. Output se pehle guess karo: teen lines kya hongi.

```java PaidBody.java run
public class PaidBody {
    static String field(String body, String key) {
        String[] parts = body.split(";");
        for (String part : parts) {
            int cut = part.indexOf('=');
            String left = part.substring(0, cut);
            if (left.equals(key)) {
                return part.substring(cut + 1);
            }
        }
        return "";
    }

    public static void main(String[] args) {
        // status and body are both read: 200, id 1, state paid
        String body = "id=1;state=paid";
        System.out.println(200);
        System.out.println(field(body, "id"));
        System.out.println(field(body, "state"));
    }
}
```

**Expected output**

```output
200
1
paid
```

Pehli line status 200 hai. Doosri id hai, key `id` se. Teesri state paid hai. Loop position pe nahi, key pe chalta hai. Build kisi server ko call nahi karti. Body lesson string hai.

Doosra program status 200 aur state draft leta hai. Output se pehle guess karo: 200 hone pe pass hoga ya fail.

```java DraftBody.java run
public class DraftBody {
    static String check(int status, String state) {
        if (status == 200 && "paid".equals(state)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // 200 with state draft is still a fail
        System.out.println(check(200, "draft"));
    }
}
```

**Expected output**

```output
fail
```

Status 200 hai aur state draft hai, paid nahi. If false hai, isliye fail. 200 ne case nahi bachaya. Expected state paid thi. Yeh doosra check hai, pehle check ka substitute nahi.

Khud try karo. Status 200 ho aur state draft ho. Result kya hai, aur id 1 us result ko kyun nahi badalta?

:::answer
Result fail hai. Pass tab hai jab status 200 ho aur state paid ho. Draft paid nahi hai. Id 1 doosra field hai. State galat ho to id sahi hone se case pass nahi hota. Dono checks alag hain.
:::

## Common mistakes

- Sirf status 200 ko pass kehna jab state draft ho.
- Poori body ko ek lambi string se equal karna, taaki field ka order fail kar de.
- Status aur body ko ek hi line mein jod dena, phir number ko field padh lena.
- Missing key aur galat value ko ek shabd invalid se chhupa dena.
- Body string ko live response samajhna. Build kisi server ko call nahi karti.

## Summary

- **Do checks.** Status number hai aur body fields hain. Dono ka expected alag hota hai.
- **200 kaafi nahi.** Status 200 ho aur state paid na ho, to case fail hai.
- **Paid.** Pehla program 200, id 1, aur state paid print karta hai.
- **Draft.** Doosra program fail print karta hai, kyunki state draft hai.
- **Key.** Loop key dhoondhta hai, position nahi. Build kisi server ko call nahi karti.

Agla chapter JSON Schema hai. Wahan required fields aur unke types aate hain.

## Practice

1. `id=1;state=paid` pe kaun si teen lines aati hain?

:::answer
Lines 200, 1, aur paid hain. 200 status hai. 1 key id se aata hai. paid key state se aata hai. Loop semicolon pe todta hai aur pehle `=` pe key alag karta hai.
:::

2. Status 200 aur state draft pe result kya hai?

:::answer
Result fail hai. Pass ke liye state paid honi chahiye. Draft expected se alag hai. Status 200 akela pass nahi hai. Yeh body check ka fail hai, status check ka pass hone ke baad bhi.
:::

## Interview Q&A

:::qa
Status aur body alag checks kyun hain?
---
Status yeh kehta hai ki server ne request accept ki ya nahi. Body yeh kehti hai ki field expected se milta hai ya nahi. 200 pehle sawal ka haan ho sakta hai aur doosra sawal phir bhi na ho. Draft state ke saath 200 fail hai, kyunki expected state paid hai. Ek assert dono ko nahi chhupa sakta.
:::

:::qa
200 with state draft pass kyun nahi?
---
Server ne request reject nahi ki, isliye status 200 hai. Client jo state maanta hai woh paid hai, aur body draft kehti hai. Dono shartein ek if mein hain. Status true hai aur state false hai, to result fail hai. Sirf number wala check is bug ko green kar deta.
:::

:::qa
Body ko key se kyun padhte ho, poori string se kyun nahi?
---
Server fields ka order badal sakta hai aur facts wahi rehte hain. Poori string ka equal order pe fail ho jaata hai. Loop semicolon pe todta hai, pehle `=` se key nikalta hai, aur key se value lautaata hai. Index pe assert kamzor hai. Key ka naam stable hota hai.
:::

:::qa
Missing key aur draft value mein farak kya hai?
---
Missing key ka matlab body mein `state` hai hi nahi, aur loop khali string deta hai. Draft ka matlab key hai aur value expected paid se alag hai. Dono fail hain, ticket alag hai. Ek shabd invalid dono wajah chhupa deta hai. Build kisi server ko call nahi karti. Body lesson string hai.
:::

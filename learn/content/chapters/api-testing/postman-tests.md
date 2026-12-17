---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "Postman test request ke response pe chalne wali JavaScript hai. Woh status 200 aur name Meera check karti hai, collection ka title nahi dekhti."
tags: ["postman", "test-script"]
code: none
template: concept
---

## Why it matters

Collection ka naam desk-cards ho sakta hai aur body mein naam Asha ho sakta hai. Title dekh kar aap pass likh dete ho, kyunki list Meera jaisi lagti hai. Script request ke response pe chalti hai, folder ke title pe nahi chalti. Status 200 aur field Meera dono chahiye. Asli job mein galat field wala 200 green collection ke peeche chhup jaata hai, isliye script apna expected naam khud likhti hai. Interviewer poochta hai ki `pm.test` collection ke naam se alag kyun hai.

## Definition

Postman test woh JavaScript hai jo request ke response pe chalti hai. English mein ise test script kehte hain. Yeh status code aur ek JSON field check karti hai. Collection ka naam woh check nahi hai.

Chhota example `pm.test` se status 200 maangta hai, aur `pm.expect` name ko Meera se milata hai. Dono lines Tests tab mein usi request pe likhi jaati hain. Name Asha ho aur expected Meera ho to expect fail hota hai, chahe status 200 ho. Script Postman ke sandbox mein chalti hai. Yeh Java method nahi hai.

## How it works

### Script request pe hai, collection pe nahi

Collection ka naam list ko bulata hai. Woh response nahi padhta. Aap folder ko desk-cards keh sakte ho aur body mein Asha aa sakti hai. Dono facts alag hain. Test script us request pe lagti hai jiska response aaya. `pm` Postman ka sandbox object hai. `pm.test` check ka naam rakhta hai aur function ko response ke baad chalata hai. Function ke andar `pm.response.to.have.status(200)` exact number maangta hai. Number alag ho to yeh test fail hota hai aur naam `status is 200` report mein dikhta hai.

`pm.expect(pm.response.json().name).to.eql("Meera")` body ko JSON mein padhta hai aur path `name` ko Meera se milata hai. `eql` Chai ka deep equal hai, jo Postman sandbox ke saath aata hai. Meera aur meera alag hain, kyunki letters exact hone chahiye. `json()` tab fail hota hai jab body JSON na ho. Pehle status dekho, phir parse. Parse ki galti ko naam ki galti mat kaho.

Sirf status 200 pass nahi hai, kyunki 200 ke saath galat naam aa sakta hai. Sirf naam Meera bhi pass nahi hai, kyunki status 500 ho to server fail hua aur naam purani copy ho sakti hai. Isliye dono lines script mein hain. Pehla test number ka hai. Doosri line field ki hai. Collection ka title inme se kisi compare mein aata hi nahi.

### eql poori value maangta hai

`to.eql("Meera")` wahi value maangta hai jo aapne likhi. Asha ke letters Meera se nahi milte, isliye expect assertion error deta hai. Status wala `pm.test` us body pe pass ho sakta hai. Reader sirf pehli green line dekh kar ruk jaata hai, isliye doosri line bhi Tests tab mein honi chahiye. Ek collection green ka matlab har field sahi hai, yeh nahi hota. Matlab yeh hai ki jin scripts ne fail nahi kiya, woh pass hain. Field wali script na ho to Asha chhup jaati hai.

Expected naam script ke andar likha hai, title se copy nahi hota. Title badal sakta hai jab aap folder ka naam saaf karo. Body ka naam tab bhi Meera hona chahiye. Title ko expected banaoge to rename test ko tod dega, chahe response sahi ho. Doosra insaan script padh kar expected jaanta hai, folder ke naam se nahi jaanta.

Sandbox browser ka page nahi hai. `pm.response` usi request ka jawab hai jo abhi chali. Doosri request ka JSON yahan nahi aata. Aap `pm.response.json().name` ko pichhli request se mat jodo. Har request apni script rakhti hai. Shared global mein naam rakhoge to doosri request pehli ka Meera padh legi, jaise shared id agle chapter se pehle wala bug hai. Global tab use karo jab aap jaan kar ek value aage bhej rahe ho, aur uska naam report mein likho.

### Fail ka message field batata hai

Pass ka matlab dono facts mile, jab dono lines likhi hon. Fail ka matlab kam se kam ek fact alag hai. Status 200 ho aur name Asha ho to pehli line pass rehti hai aur `eql` fail hota hai. Message expected Meera aur actual Asha likhta hai. Sirf shabd fail developer ko path nahi deta. `pm.test` ka pehla argument wahi naam hai jo report mein dikhega, isliye use `status is 200` jaisa rakho, desk-cards jaisa nahi rakhte.

`pm.expect` ko `pm.test` ke andar bhi likh sakte ho, taaki fail usi naam se dikhe. Is page ki doosri line bahar hai, jaise sample dikhata hai, aur woh phir bhi chalti hai kyunki sandbox poori script padhta hai. Bahar wali line ka naam report mein kam saaf hota hai. Aadat yeh rakho ki har expect ek `pm.test` ke andar ho. Sample dono shapes dikhata hai taaki aap status wali line aur name wali line alag pehchaan sako.

| | Test script | Collection name |
| --- | --- | --- |
| Kya hai | Response pe status aur field ka check | Requests ki list ka title |
| Syntax | `pm.test` aur `pm.expect(...).to.eql` | desk-cards |
| Kab use karo | Jab jawab sahi hai ya nahi yeh poochna ho | Jab list ko dhoondhna ho |
| Speed ya memory | Do compare, usi response pe | Ek string, check nahi |
| Common pitfall | Sirf status 200 ko pass kehna | Title ko expected name maan lena |

Check ke liye script chuno, kyunki woh status aur field dono dekhti hai. Collection ka naam sirf list ko bulata hai.

## Example

Yeh script is chapter ka main example hai. Pehli line status 200 maangti hai. Doosri line name Meera maangti hai.

```js
pm.test("status is 200", function () {
  pm.response.to.have.status(200);
});
pm.expect(pm.response.json().name).to.eql("Meera");
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti. Body mein name Asha hai aur status 200 hai.

```json
{
  "name": "Asha",
  "fee": 40
}
```

```output
status is 200 passed
AssertionError: expected 'Asha' to deeply equal 'Meera'
```

`pm.response.to.have.status(200)` pass hota hai, kyunki number 200 hai. `to.eql("Meera")` fail hota hai, kyunki Asha Meera nahi hai. Collection ka title is script mein hai hi nahi. Fee 40 is fail ko nahi rokta, kyunki expect sirf `name` padhta hai. Name Meera ho aur status 200 ho to dono lines pass hoti hain.

Khud try karo. Status 500 ho aur name Meera ho. Kaun si line fail hoti hai, aur title usme kyun nahi aata?

:::answer
`pm.test("status is 200")` fail hota hai, kyunki number 500 hai. Name Meera doosri line ko pass kara sakta hai. Title desk-cards expected value nahi hai. Script response ke facts padhti hai, folder ka naam nahi padhti.
:::

## Common mistakes

- Collection ke naam ko pass maan lena, jab body ka name alag ho.
- Sirf status 200 check karna aur `pm.expect` chhod dena.
- Expected naam title se copy karna, script mein likhne ki jagah.
- `pm.response.json()` ko tab chalana jab body JSON hi na ho, aur use naam ki galti kehna.
- Meera aur meera ko same maan lena. `eql` exact value maangta hai.

## Summary

- **Script.** Postman test request ke response pe chalti hai, Tests tab mein.
- **Status.** `pm.test` number 200 maangta hai aur report mein apna naam dikhata hai.
- **Name.** `pm.expect(...name).to.eql("Meera")` field ko Meera se milata hai.
- **Asha.** Status 200 ke saath name Asha expect ko fail karta hai.
- **Title nahi.** Collection ka naam expected value nahi hai. Woh list ko bulata hai.

Agla chapter REST Assured hai. Wahan yahi status aur name Java chain `given`, `when`, aur `then` se likhe jaate hain.

## Practice

1. Sample script status aur name ko kaise check karti hai?

:::answer
`pm.test("status is 200")` ke andar `pm.response.to.have.status(200)` number maangta hai. `pm.expect(pm.response.json().name).to.eql("Meera")` JSON name ko Meera se milata hai. Dono request ki script hain. Collection ka title in calls mein nahi aata.
:::

2. Status 200 hai aur name Asha hai. Kaun si line pass hoti hai, aur kaun si fail?

:::answer
Status wali `pm.test` pass hoti hai. `to.eql("Meera")` fail hoti hai, kyunki Asha Meera nahi hai. Message expected Meera aur actual Asha dikhata hai. Sirf status wala test is bug ko green chhod deta.
:::

## Interview Q&A

:::qa
Postman test kya check karta hai?
---
Postman test woh JavaScript hai jo request ke response pe status aur ek field check karti hai. `pm.test` status 200 maangta hai. `pm.expect(pm.response.json().name).to.eql("Meera")` name ko Meera se milata hai. Collection ka naam us check mein nahi aata. Title list ko bulata hai. Expected value script ke andar likhi hoti hai.
:::

:::qa
Status 200 aur name Asha fail kyun hai?
---
Expected name Meera hai aur actual name Asha hai. `eql` poori value maangta hai, isliye assertion error aata hai. Status wala `pm.test` pass ho sakta hai, kyunki number 200 hai. Sirf status wala check galat naam ko chhupa deta hai. Dono lines Tests tab mein hon to pehli green doosre bug ko nahi chhupati.
:::

:::qa
`pm.test` ka naam report mein kyun dikhta hai?
---
Pehla argument check ka label hai. Fail hone pe report `status is 200` dikhati hai, desk-cards nahi dikhati. Naam behaviour se rakho, folder ke title se nahi rakhte. `pm.expect` ko isi function ke andar likhoge to field ka fail bhi usi label se dikhega. Bahar wali line chalti hai, par uska naam report mein kam saaf hota hai.
:::

:::qa
Collection ka naam expected name kyun nahi ban sakta?
---
Collection ka naam badal sakta hai jab aap folder ko saaf karte ho. Body ka name tab bhi Meera hona chahiye. Title ko expected banaoge to rename test ko tod dega, chahe response sahi ho. Expected `eql` ke andar likho. List ka naam alag kaam karta hai. Woh response padhta hi nahi.
:::

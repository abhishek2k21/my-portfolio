---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "Postman test request pe ka script hai jo status aur ek field check karta hai. Collection ka naam woh check nahi hai."
tags: ["postman", "test"]
code: java
template: concept
---

## Why it matters

Collection ka naam desk-cards ho sakta hai aur body mein naam Asha ho sakta hai. Naam dekh kar aap pass likh dete ho, kyunki list ka title Meera jaisa lagta hai. Script request pe chalti hai, title pe nahi. Status 200 aur field Meera dono ek saath chahiye. Asli job mein galat field wala 200 green collection ke peeche chhup jaata hai, isliye test apna expected naam khud likhta hai.

## Definition

Postman test woh script hai jo request ke response pe chalti hai. English mein ise test script kehte hain. Yeh status code aur ek field check karti hai. Collection ka naam woh check nahi hai. Is page pe status 200 aur name Meera ho to result pass hai. Name Asha ho aur expected name Meera ho to result fail hai, chahe status 200 ho. Chhota example: `test(200, "Meera")` pass kehta hai. `test(200, "Asha", "Meera")` fail kehta hai. Neeche ki Postman line example hai. Woh yahan execute nahi hoti.

## How it works

### Script request pe hai, collection pe nahi

Collection ka naam list ko bulata hai. Woh response nahi padhta. Aap folder ko desk-cards keh sakte ho aur body mein Asha aa sakti hai. Dono facts alag hain. Test script us request pe lagti hai jiska response aaya. Script do sawal poochti hai. Status kya hai. Name field kya hai. Dono sahi hon to pass. Ek bhi alag ho to fail. Sirf status 200 pass nahi hai, kyunki 200 ke saath galat naam aa sakta hai. Sirf naam Meera bhi pass nahi hai, kyunki status 500 ho to server fail hua aur naam purani copy ho sakti hai. Isliye method dono ko ek if mein rakhta hai. Pehla tootne pe doosra bhi pass nahi kehlata.

Collection title ko expected value mat banao. Title badal sakta hai jab aap folder ka naam saaf karo. Body ka naam tab bhi Meera hona chahiye. Expected naam script ke andar likha hai, title se copy nahi hota. Isliye doosra program expected ko alag argument mein leta hai. Asha actual hai. Meera expected hai. Barabar nahi, isliye fail.

### Line example hai, chalti nahi

Asli Postman line status ko 200 se compare karti hai. Yeh text fence mein hai, Java file mein nahi, kyunki Postman yahan nahi chalti. `pm` Postman ka object hai. `pm.response.code` status number hai. `eql(200)` barabar maangta hai. Yeh page us line ko execute nahi karti. Java method wahi faisla karta hai: status 200 aur name Meera. Build kisi server ko call nahi karti. Numbers aur naam method ke arguments hain. Host down ho to bhi output nahi badalta, kyunki koi host hai hi nahi.

```text
pm.expect(pm.response.code).to.eql(200);
```

Yeh line sirf status dekhti hai. Is page ka method status ke saath name bhi dekhta hai, kyunki sirf 200 galat naam ko chhod deta hai. Asli script mein doosri line name field pe hoti. Woh agla detail yahin hai, alag library nahi. Aap `name` ko `"Meera"` se compare karte ho. Collection ka naam us compare mein aata hi nahi.

Dono shartein ek if mein isliye hain taaki pehla green doosre bug ko chhupa na sake. Status 200 true ho aur name Asha ho, to poora if false hai aur method fail lautaata hai. Agar do alag if hon aur pehla pass print kar de, reader doosri line se pehle ruk jaata hai. Ek result ek faisla hai. Pass ka matlab dono mile. Fail ka matlab kam se kam ek alag hai. Is page pe fail ka reason prose mein hai: actual Asha hai, expected Meera hai. Output ek shabd rakhta hai taaki aap result ko pehle dekho, phir wajah ko text mein. Script ka naam bhi behaviour se rakho, collection ke title se nahi. `status and name` ek test hai. Desk-cards ek list hai. Dono ko ek green row mat banao.

### Fail ka shabd kaam ka hai

Pass ka matlab dono facts mile. Fail ka matlab kam se kam ek fact alag hai. Is page pe fail ek shabd hai, kyunki doosra program naam ka farak dikhata hai aur status 200 hi rehta hai. Aap dekh sakte ho ki 200 ne case ko nahi bachaya. Agar method sirf status dekhe, Asha wala call bhi pass ho jaata. Woh bug hai. Isliye name compare if ke andar hai, status ke baad. `equals` letters dekhta hai. Meera aur Asha alag letters hain. Case bhi matter karta hai. `"meera"` aur `"Meera"` is page pe same nahi maane jaate, kyunki expected exact hai. Program chhoti Meera nahi bhejta. Rule yeh hai ki expected wahi ho jo contract kehta hai, folder ka title nahi.

| | Test script | Collection name |
| --- | --- | --- |
| Kya hai | Response pe status aur field ka check | Requests ki list ka title |
| Syntax | status `200` aur name `Meera` | desk-cards |
| Kab use karo | Jab jawab sahi hai ya nahi yeh poochna ho | Jab list ko dhoondhna ho |
| Speed ya memory | Do compare, koi call nahi | Ek string, check nahi |
| Common pitfall | Sirf status 200 ko pass kehna | Title ko expected name maan lena |

Check ke liye script chuno, kyunki woh status aur field dono dekhti hai. Collection ka naam sirf list ko bulata hai.

## Example

Pehla program status 200 aur name Meera dekhta hai. Output se pehle guess karo: pass aayega ya fail.

```java MeeraPass.java run
public class MeeraPass {
    static String test(int status, String name) {
        if (status == 200 && "Meera".equals(name)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the script checks status and the name, not the collection title
        System.out.println(test(200, "Meera"));
    }
}
```

**Expected output**

```output
pass
```

Status 200 hai aur name Meera hai, isliye dono shartein true hain aur line pass hai. Collection ka title is call mein hai hi nahi. Build kisi server ko call nahi karti. Text fence ki `pm.expect` line yahan nahi chali.

Doosra program actual naam Asha rakhta hai aur expected naam Meera. Output se pehle guess karo: 200 hone pe bhi pass hoga ya fail.

```java AshaFail.java run
public class AshaFail {
    static String test(int status, String name, String expected) {
        if (status == 200 && expected.equals(name)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the name is Asha and the expected name is Meera
        System.out.println(test(200, "Asha", "Meera"));
    }
}
```

**Expected output**

```output
fail
```

Status 200 hai, phir bhi name Asha expected Meera se nahi milta. Method fail lautaata hai. Sirf status dekhte to yeh pass ban jaata. Script field ko chhodti nahi. Postman yahan execute nahi hui.

Khud try karo. Status 200 ho, actual name Asha ho, aur expected name Meera ho. Result kya hai, aur collection ka title usme kyun nahi aata?

:::answer
Result fail hai. Asha aur Meera alag letters hain, chahe status 200 ho. Collection ka title list ka naam hai. Woh expected field nahi hai. Script request ke response pe chalti hai, folder ke title pe nahi.
:::

## Common mistakes

- Collection ke naam ko pass maan lena, jab body ka name alag ho.
- Sirf status 200 check karna aur name field chhod dena.
- Expected naam title se copy karna, script mein likhne ki jagah.
- `pm.expect` line ko is page ka run samajhna. Woh example hai, execute nahi hoti.
- Meera aur meera ko same maan lena, jab expected exact letters maangta hai.

## Summary

- **Script.** Postman test request pe chalti hai aur status ke saath ek field dekhti hai.
- **Naam nahi.** Collection ka title check nahi hai. Expected naam script ke andar hota hai.
- **Pass.** Status 200 aur name Meera dono milen to result pass hai.
- **Fail.** Name Asha ho aur expected Meera ho to 200 bhi fail hai.
- **Example line.** `pm.expect` text mein hai. Build kisi server ko call nahi karti.

Agla chapter REST Assured hai. Wahan given, when, aur then plain methods se model hote hain.

## Practice

1. Status 200 aur name Meera pe result kya hai, aur title usme kahan hai?

:::answer
Result pass hai, kyunki status 200 hai aur name Meera hai. Collection ka title is call mein aata hi nahi. Script response ke do facts dekhti hai. List ka naam un facts mein se ek nahi hai.
:::

2. Status 200 aur name Asha, expected Meera, pe result kya hai?

:::answer
Result fail hai. Asha expected Meera se nahi milta. Status 200 case ko nahi bachata. Sirf status wala check yahan galat hota, kyunki galat naam pass ban jaata. Script dono shartein maangti hai.
:::

## Interview Q&A

:::qa
Postman test kya check karta hai?
---
Postman test woh script hai jo request ke response pe status aur ek field check karti hai. Is page pe status 200 aur name Meera pass hain. Collection ka naam us check mein nahi aata. Title list ko bulata hai. Expected value script ke andar likhi hoti hai.
:::

:::qa
Status 200 aur name Asha fail kyun hai?
---
Expected name Meera hai aur actual name Asha hai. Letters nahi milte, isliye method fail lautaata hai. Status 200 akela pass nahi hai, kyunki galat field uske saath aa sakti hai. Dono shartein ek if mein hain, taaki pehla green doosre bug ko na chhupa de.
:::

:::qa
`pm.expect` line is page pe kyun nahi chalti?
---
Woh asli Postman syntax ka example hai. `pm.response.code` status hai aur `eql(200)` barabar maangta hai. Postman yahan execute nahi hoti, isliye line text fence mein hai, Java import mein nahi. Java method wahi faisla plain arguments se karta hai. Build kisi server ko call nahi karti.
:::

:::qa
Collection ka naam expected name kyun nahi ban sakta?
---
Collection ka naam badal sakta hai jab aap folder ko saaf karte ho. Body ka name tab bhi Meera hona chahiye. Title ko expected banaoge to rename test ko tod dega, chahe response sahi ho. Expected script mein likho. List ka naam alag kaam karta hai.
:::

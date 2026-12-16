---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "Decision table conditions aur har combination ka action likhti hai, taaki do haan-naa facts koi case na chhupayen."
tags: ["decision-table", "conditions", "actions"]
code: java
template: concept
---

## Why it matters

Do haan-naa facts ek paragraph mein chhup jaate hain. "Known user aur right password pe allow, warna deny" padhne wala yeh nahi dekhta ki unknown user alag se socha gaya ya nahi. Table har combination ko ek dikhti hui row banati hai. Interviewer chhupe hue case ki row maangta hai. Asli job mein login aur refund jaise rules tab tak adhoore rehte hain jab tak har haan-naa ka action likha na ho.

## Definition

Decision table woh list hai jo conditions aur har combination ka action saath rakhti hai. English mein ise decision table kehte hain. Do haan-naa facts char combinations bana sakte hain. Table unhe chhupne nahi deti. Jis combination ka action same ho, use ek row mein likh sakte ho, par woh row dikhti rehni chahiye.

Chhota example: known user aur right password allow hai. Known user aur wrong password deny hai. Unknown user deny hai. Teen rows, teen actions. Password unknown user pe action nahi badalta, isliye woh alag chhupa hua case nahi rehta.

## How it works

### Paragraph case chhupata hai

Ek sentence mein "and" aur "otherwise" tez padhe jaate hain. Reader allow wala happy path yaad rakhta hai aur baaki ko otherwise maan leta hai. Otherwise ke andar do facts ho sakte hain: password galat hai, ya user known hi nahi. Dono deny ho sakte hain, par reason alag hai. Table condition ko upar rakhti hai aur action ko neeche. Har row ek case hai. Khali row dikhti hai. Paragraph mein khali jagah dikhti nahi. Isliye do haan-naa facts ke rule ko table mein lao, ek lambi line mein nahi.

Login ke do facts hain: user known hai ya nahi, password right hai ya nahi. Char combinations bante hain jab dono facts hamesha matter karen. Is lesson mein unknown user pe password action nahi badalta. Right password ho ya wrong, action deny hai. Aap un do password rows ko ek row mein jod sakte ho. Jod tab allowed hai jab action same ho. Jod ko likh ke rakho: "unknown user, password matters not, deny." Chup chap row hataoge to reader sochega aap bhool gaye. Model teen lines print karta hai: allow, deny, deny. Teesri line unknown user hai. Password wahan false hai, aur prose yeh kehti hai ki true hone pe bhi deny rehta.

### Action alag ho to row alag

Refund ka rule do facts pe hai: paid hai ya nahi, shipped hai ya nahi. Paid aur not shipped refund hai. Paid aur shipped deny hai, kyunki samaan nikal chuka hai. Yeh do rows model print karta hai. Unpaid order bhi deny hai, kyunki pay hua hi nahi. Woh teesri row paper pe likhi rehti hai taaki chhupe nahi. Model use print nahi karta, kyunki lesson ki do paid rows woh hain jinka action ek doosre se alag hai. Paper pe teesri row gayab ho to aap unpaid ko refund samajh sakte ho. Wahi chhupa hua case hai.

Row ka naam action se rakho, C1 se nahi. `allow`, `deny`, `refund` padhte hi samajh aate hain. Har row ek case ban sakti hai. Conditions preconditions hain. Action expected result hai. Do actions ek row mein mat gholo. Allow aur deny ek saath hon to fail yeh nahi batayega kaun sa fact toota. Same action wali rows tab judti hain jab aap likh do ki kaun sa fact matter nahi karta.

### Impossible aur same action

Kabhi combination system de hi nahi sakta. Use impossible likho aur ek line mein reason. Use chup chap mat mitao. Impossible aur "is round mein nahi" alag hain. Pehla ho hi nahi sakta. Doosra baad ke round ka hai. Dono ko ek shabd mat do. Login mein unknown user impossible nahi hai. Woh roz ka case hai, isliye deny ki row zaroori hai. Collapse sirf isliye hai kyunki password us row pe action nahi badalta. Agar unknown user aur right password pe alag action hota, jaise naya account banana, to collapse toot jaata. Alag action, alag row.

Table ko itna bada mat banao ki koi use padhe nahi. Do facts kaafi hain is chapter ke liye. Teesra fact aaye to combinations badhte hain, aur wahi wajah hai ki aap same-action rows ko likh kar jodte ho. Jod bina likhe combinations kam dikhte hain aur case chhup jaata hai. Lesson model network nahi kholta. Woh rows ke actions print karta hai, taaki aap gin sako ki koi row gayab to nahi.

| | Paragraph of facts | Decision table |
| --- | --- | --- |
| Kya hai | And aur otherwise wali ek line | Conditions aur har combination ka action |
| Syntax | "known and right, otherwise deny" | `allow`, `deny`, `deny` alag rows |
| Kab use karo | Ek hi fact ho | Do haan-naa facts hon |
| Speed ya memory | Jaldi likhi, case chhup sakta hai | Har row dikhti hai, thodi lambi |
| Common pitfall | Otherwise ke andar do reasons ghol dena | Same action ki row bina note ke mita dena |

Do haan-naa facts hon to decision table chuno, kyunki har combination ki row dikhti hai. Ek fact ho to paragraph kaafi hai, kyunki chhupane ke liye doosra fact hai hi nahi.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh row ka action print karte hain. Koi login yahan khud nahi hota.

## Example

Pehla model login ki teen rows print karta hai. Teen shabd guess karo.

```java LoginTable.java run
public class LoginTable {
    static String login(boolean knownUser, boolean rightPassword) {
        if (knownUser && rightPassword) {
            return "allow";
        }
        if (knownUser && !rightPassword) {
            return "deny";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // lesson model: known and right allows, known and wrong denies, unknown denies
        System.out.println(login(true, true));
        System.out.println(login(true, false));
        System.out.println(login(false, false));
    }
}
```

Pehli line allow hai ya deny? Guess karke output padho.

```output
allow
deny
deny
```

Pehli line `allow` hai, kyunki user known hai aur password right hai. Doosri line `deny` hai, kyunki user known hai aur password wrong hai. Teesri line `deny` hai, kyunki user unknown hai. Method unknown pe password dekhe bina deny deta hai. Is run mein password false hai. True hota to bhi teesri line deny rehti, kyunki return us if ke bahar hai. Row chhupi nahi hai.

Doosra model refund ki do paid rows print karta hai. Dono shabd guess karo.

```java RefundTable.java run
public class RefundTable {
    static String refund(boolean paid, boolean shipped) {
        if (paid && !shipped) {
            return "refund";
        }
        if (paid && shipped) {
            return "deny";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // lesson model: paid and not shipped refunds, paid and shipped denies
        System.out.println(refund(true, false));
        System.out.println(refund(true, true));
    }
}
```

Not shipped pe refund hai ya deny? Guess karke output padho.

```output
refund
deny
```

Pehli line `refund` hai, kyunki paid hai aur shipped nahi. Doosri line `deny` hai, kyunki paid hai aur shipped hai. Unpaid wala `return "deny"` is run mein print nahi hota. Paper pe woh row rehti hai, taaki unpaid ko refund na samajh lo. Model sirf woh do rows dikhata hai jinka action alag hai aur paid true hai.

Khud try karo. Unknown user ke saath right password ho. Action allow hoga ya deny, aur row alag kyun nahi?

:::answer
Action deny rahega. Unknown user pe password action nahi badalta, isliye alag row nahi banti. Collapse tab likho jab action same ho. Agar right password pe naya account banana ho, to action badla aur row alag hogi.
:::

## Common mistakes

- Otherwise ke andar galat password aur unknown user ko ek reason maan lena.
- Same action wali row ko bina likhe hata dena.
- Alag action hone pe bhi rows jod dena.
- Unpaid refund ko paper se hata dena, kyunki model ne use print nahi kiya.
- Do actions ko ek row mein ghol dena.

## Summary

- **Table.** Decision table conditions aur har combination ka action likhti hai.
- **Login.** Known aur right allow hai. Known aur wrong deny hai. Unknown deny hai.
- **Collapse.** Unknown pe password action nahi badalta, isliye woh ek row hai, chhupa hua zero nahi.
- **Refund.** Paid aur not shipped refund hai. Paid aur shipped deny hai.
- **Model.** Yeh programs actions print karte hain. Yeh test tool nahi hain.

Agla chapter Bug Life Cycle hai. Wahan bug named states se guzrega, aur fixed tab tak closed nahi hoga jab tak koi check na kare.

## Practice

1. Login ki teesri line deny kyun hai jab password false hai? Password true hota to kya badalta?

:::answer
Teesri line unknown user hai. Method password dekhe bina deny deta hai, isliye true hone pe bhi deny rehta. Alag row tab banti jab action badle. Same action ko ek likhi hui row mein rakho, chup chap mat mitao.
:::

2. Paid aur shipped deny hai. Unpaid ko table se hata doge to kaun sa case chhupta hai?

:::answer
Unpaid order chhup jaata hai. Koi use refund samajh sakta hai, kyunki woh row gayab hai. Paper pe unpaid deny likho. Model use is run mein print nahi karta, par row ka hona zaroori hai.
:::

## Interview Q&A

:::qa
Decision table kyun banate hain?
---
Do haan-naa facts ek paragraph mein chhup jaate hain. Otherwise ke andar do reasons ho sakte hain. Table har combination ko row banati hai, aur khali row dikhti hai. Ek fact ho to paragraph kaafi hai. Do facts hon to table chuno.
:::

:::qa
Unknown user ki alag password rows kyun nahi hain?
---
Unknown user pe right password aur wrong password dono deny hain. Action same hai, isliye ek row kaafi hai. Us row pe likho ki password matter nahi karta. Chup chap hataoge to reader sochega aap bhool gaye. Action badle to row alag karni padegi.
:::

:::qa
Refund ki kaun si do rows model print karta hai?
---
Paid aur not shipped refund print karta hai. Paid aur shipped deny print karta hai. Unpaid bhi deny hai, par woh teesri row paper pe rehti hai aur is run mein print nahi hoti. Use hataoge to unpaid refund lag sakta hai.
:::

:::qa
Impossible combination ko kaise likhte ho?
---
Impossible likho aur ek line mein reason likho. Use mitao mat. Jo combination is round mein nahi hai, use impossible mat kaho. Woh baad ka kaam hai. Login ka unknown user impossible nahi hai. Woh deny ki row hai.
:::

---
title: Sealed classes
slug: sealed-classes
section: java-core
description: sealed un types ka naam leta hai jo ek type ko extend ya implement kar sakte hain. Switch har permitted record likhta hai. Compiler check karta hai ki list poori hai.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

Ek open interface ko koi bhi doosri file implement kar sakti hai, jiski wajah se koi `switch` jo samajhta tha ki woh har case jaanta hai, bina compile error ke galat ho sakta hai. `sealed` type pehle hi bata deta hai ki kaun se subtypes allowed hain, taaki compiler `switch` ki completeness check kar sake. Interview mein `permits`, hierarchy ko band rakhne ka fayda, aur `case Student student` jaise pattern arm ke baare mein poocha jata hai. Asli job mein aap pass ko model karte ho jo sirf `Student` (fee `40`) ya `Staff` (fee `0`) ho sakta hai, aur koi teesra hidden type code mein nahi ghus sakta.

## Definition

Sealed type `permits` keyword ke saath un types ki list deta hai jo use extend ya implement kar sakte hain, aur har permitted type ko `final`, `sealed`, ya `non-sealed` hona padta hai (`record` pehle se `final` hota hai). Sealed type par `switch` har permitted type ko handle karke `default` ke bina bhi complete ho sakta hai, aur `case Student student` jaisa pattern arm type test karne ke saath value ko variable mein bind bhi karta hai.

Chhota example: `"Meera"` naam ka `Student` `Meera` print karta hai, aur `"gate"` naam ki `Staff` desk `gate` print karti hai.

## How it works

### Permitted set

`sealed interface Pass permits Student, Staff {}` ka matlab hai ki sirf `Student` aur `Staff` hi `Pass` ko implement kar sakte hain. `record Student(String name) implements Pass {}` aur `record Staff(String desk) implements Pass {}` dono valid hain kyunki unka naam list mein hai, jabki is file mein koi teesra record `implements Pass` likhe to compile nahi hoga.

Jo permitted class `record` nahi hai, use `final` (aage koi subclass nahi), `sealed` (apni khud ki `permits` list ke saath), ya `non-sealed` (us branch ko dubara kholne ke liye) likhna zaroori hai. Kyunki records pehle se `final` hote hain, unpar `final` dubara nahi likhna padta.

`permits` mein likhe gaye types compiler ko dikhne chahiye—ya to isi file mein (jaisa yahan hai) ya alag packages mein `public` hokar.

### Switch jo complete ho

`label` method `Pass` par switch karta hai: jab value `Student` ho to `case Student student -> student.name()` chalta hai aur `"Meera"` return karta hai, aur jab `Staff` ho to `case Staff staff -> staff.desk()` `"gate"` return karta hai. Yahan koi `default` nahi hai kyunki compiler jaanta hai ki `Student` aur `Staff` hi poora permitted set hain—bilkul `enum` switch ki tarah, ek bhi arm hatane par compile error aa jayega.

Switch-expressions chapter ke `case TUE -> "dal"` se alag, yahan `case Student student` ek pattern arm hai jo runtime type check karke variable bind karta hai. Arrow (`->`) ki wajah se fall-through ab bhi nahi hota, isliye har arm sirf ek result deta hai.

`fee` method wahi exhaustive switch use karke naam aur desk ko ignore karta hai, aur `Student` ke liye `40` aur `Staff` ke liye `0` return karta hai. Pattern variable sirf apni arm ke scope mein rehta hai—`student` ko `Staff` arm mein use nahi kar sakte, aur aapko manual cast bhi nahi karna padta.

Ek open interface mein `default` likhna padta hai kyunki baad mein naya implementation aa sakta hai, aur woh `default` naye type ko chhupa deta hai. Hierarchy ko seal karne se naya type jodte hi har switch mein compile error aata hai jab tak aap naya case handle na karein.

| | sealed | open interface | pattern arm |
| --- | --- | --- | --- |
| Kya hai | Types ki band list | Koi bhi implement kar sake | Case jo test kare aur bind kare |
| Syntax | `sealed interface Pass permits Student, Staff` | `interface Pass` | `case Student student -> student.name()` |
| Kab use karo | Pass sirf student ya staff ho | Plugin jo koi bhi jode | Har permitted type ka ek result |
| Speed ya memory | Wahi objects | Wahi | Bina cast, ek arm |
| Common pitfall | permits mein type bhoolna | Switch jo naya type na dekh sake | Default jo missing arm chhupa de |

Kaun sa chunoon? Cards ka fixed set ho to use seal karo aur uspe switch karo. Jo callback koi bhi implement kar sake, use khula chhodo. Phir `default` rakho, ya interface pe method rakho. Type seal karke akeli implementation ko `non-sealed` mat karo jab tak us branch ko kholna na ho.

Records immutable rehte hain. `label` pass nahi badalta. Do calls do alag objects deti hain. Print order calls ka order hai. Pehle Meera, phir gate. Dono calls main pe hoti hain. Is chapter ke samples mein thread nahi hai.

## Example

Naam aur desk, phir fee. Lines guess karo.

```java SealedPass.java run
public class SealedPass {
    public static void main(String[] args) {
        // every permitted type is named
        Pass pass = new Student("Meera");
        System.out.println(label(pass));
        System.out.println(label(new Staff("gate")));
    }
    static String label(Pass pass) {
        return switch (pass) {
            case Student student -> student.name();
            case Staff staff -> staff.desk();
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
Meera
gate
```

```java SealedFee.java run
public class SealedFee {
    public static void main(String[] args) {
        // the switch names every permitted type
        System.out.println(fee(new Student("Meera")));
        System.out.println(fee(new Staff("gate")));
    }
    static int fee(Pass pass) {
        return switch (pass) {
            case Student student -> 40;
            case Staff staff -> 0;
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
40
0
```

`Student` permitted hai. Pehli arm `student` bind karti hai aur naam return karti hai. `Staff` doosri arm pe jaata hai aur desk return karta hai. Fee switch naam use nahi karta. Student 40 deta hai. Staff 0 deta hai. Kisi switch mein `default` nahi hai. `permits` dono types pehle se likh chuka hai. Teesra implementation is interface ke against compile nahi hota.

Khud try karo. `label(new Student("Meera"))` aur `label(new Staff("gate"))`. Do lines kya hain?

:::answer
Meera, phir gate. Pehli arm student pe name() call karti hai. Doosri staff record pe desk() call karti hai. Cast nahi hai. default nahi hai. Ek arm hatana switch ko compile fail kara deta hai, kyunki sealed set cover nahi rehta.
:::

## Common mistakes

- Implementation jo `permits` mein na ho.
- Permitted class jo na `final` kahe, na `sealed`, na `non-sealed`.
- `default` jo missing pattern arm chhupa de.
- Pattern variable ko uski arm ke bahar use karna.
- `Student` pe cast karna jab switch use pehle se bind kar chuka ho.
- `Pass` ko khula chhodna aur yeh ummeed rakhna ki compiler har implementation dhoondh lega.

## Summary

- **permits.** `Pass` `Student` aur `Staff` allow karta hai. Koi aur type nahi.
- **Records.** Har record `Pass` implement karta hai. `name()` aur `desk()` accessors hain.
- **Label.** Switch Meera print karta hai, phir gate. `default` nahi hai.
- **Fee.** Student 40 hai. Staff 0 hai. Wahi band set hai.
- **Arm.** `case Student student` value bind karta hai. Woh fall through nahi karta.

Aage aakhri project ek chhoti service mein record, file, aur locked counter rakhta hai.

## Practice

1. `label` `Student("Meera")` aur `Staff("gate")` pe switch karta hai. Kya print hota hai? default kyun nahi?

:::answer
Meera, phir gate. case Student student name() return karta hai. case Staff staff desk() return karta hai. Sealed interface sirf woh do types permit karta hai, isliye switch default ke bina complete hai. Naye type ko permits mein jodna padta hai. Har switch ko phir arm chahiye. Pattern variable sirf apni arm mein hai.
:::

2. `fee` student ke liye 40 return karti hai aur staff ke liye 0. Do lines kya hain?

:::answer
40, phir 0. Switch runtime type se milta hai. Naam ya desk nahi padhta. Dono arms zaroori hain kyunki dono types permitted hain. Records immutable hain, isliye fee method pass ko nahi badal sakti jo use mila. Calls main pe chalti hain, likhe gaye order mein.
:::

## Interview Q&A

:::qa
sealed interface mein kya badalta hai?
---
Ordinary interface ko kisi bhi file ka koi bhi type implement kar sakta hai. Sealed interface permitted types ka naam leta hai. Pass Student aur Staff permit karta hai. Teesra record jo Pass implement kare compile nahi hota. Har permitted type final, sealed, ya non-sealed hai. Record pehle se final hai, isliye yeh programs final doosri baar nahi likhte. Set jaan boojh kar band hai taaki switch check ho sake.
:::

:::qa
Switch mein default kyun nahi?
---
Compiler har permitted type jaanta hai. Do arms Student aur Staff cover karti hain. Gayab arm compile error hai. Yahi idea har constant likhne wale enum switch ka hai. default compile hota hai aur yeh bhi chhupa deta hai ki arm bhool gaye. Band set ke liye default chhodo. Missing arm ko build fail karne do. Open interface yeh nahi kar sakta, kyunki naya implementation baad mein aa sakta hai.
:::

:::qa
case Student student ka kya matlab hai?
---
Yeh pattern arm hai. Value tab milti hai jab woh Student ho. Variable student us arm ke andar woh Student hai. student.name() record ka accessor hai, isliye print Meera hai. Doosri arm mein staff Staff value hai, aur desk() gate hai. Variable doosri arm mein scope mein nahi hota. Aap cast nahi karte. Arrow form fall through nahi karta. Yeh pattern switch chapter mein nahi tha. Woh chapter ints aur enum constants pe switch karta tha.
:::

:::qa
Permitted types records kyun hain?
---
Yahan pass data hai. Naam hai, ya desk hai. Record woh data uthata hai. equals aur toString likhta hai. Record final hai, jo sealed rule poora karta hai. Setters wali class fee decide karne ke baad pass badal sakti thi. Record nahi badal sakta. Staff aur Student alag types hain. Fee 40 ya 0 ho sakti hai bina flag field ke jo har caller yaad rakhe. Interface woh hai jo aap aage dete ho. Records woh hain jo aap construct karte ho.
:::

:::qa
Type ko unsealed kab chhodoge?
---
Jab anjaan code ko implementation jodne ki ijazat ho, jaise plugin. Tab switch ko default chahiye, kyunki set band nahi hai. Ek permitted type pe non-sealed sirf us branch ko kholta hai. Yeh programs kuch nahi kholte. Student aur staff hi permitted hain. Naya type permits mein change hai, aur har switch mein bhi. Fee rules badalne se pehle yahi review chahiye.
:::

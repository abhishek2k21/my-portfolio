---
title: "API Contracts"
slug: contracts
section: api-testing
description: "Contract woh fields aur allowed values hain jinpe client tikta hai. Name gayab ho to missing name hai. State mystery ho to reject hai."
tags: ["contract", "fields"]
code: java
template: concept
---

## Why it matters

Client name padhta hai aur state paid samajh kar agla step chalata hai. Name gayab ho to client toot jaata hai. State mystery ho to client use paid maan kar galat kaam karta hai. Contract pehle list likhta hai: name required hai, state paid allowed hai. Asli job mein response badalne ke baad user tootta hai aur test tab chalta hai, isliye missing key aur unknown state dono reject hain.

## Definition

Contract woh list hai jisme fields aur allowed values hain jinpe client tik sakta hai. English mein ise contract kehte hain. Required key gayab ho to client tootta hai. Unknown state bhi client ko todta hai, kyunki woh value list mein nahi hai. Is page pe state paid allowed hai, isliye line ok hai. Name absent ho to line `missing name` hai. State mystery ho to line reject hai. Chhota example: teen results, ok, phir missing name, phir reject. Build kisi server ko call nahi karti.

## How it works

### Client list pe tikta hai, sample pe nahi

Contract ek sample response nahi hai. Sample aaj paid dikha sakta hai aur kal mystery. Client us sample ko yaad karke code likhta hai, phir producer key hata deta hai. Test jo sample se bana ho tab tootta hai jab user pehle toot chuka ho. Contract pehle likha jaata hai. Is page pe do cheezein hain jinpe client tikta hai. Name hona chahiye. State paid hona chahiye. Paid program 1 mein ok hai. Name ke bina program 2 `missing name` kehta hai. Mystery `stateCheck` mein paid nahi hai, isliye reject.

Allowed values plural isliye hain kyunki list mein field ki value hoti hai, sirf key ka naam nahi. Name ki presence ek value hai jise client padhta hai. State paid doosri value hai. Mystery teesri value nahi hai. Woh list ke bahar hai. Bahar ki value ko ok kehna contract todna hai. Andar ki value paid ko reject kehna bhi contract todna hai. Program 1 paid ko ok kehta hai taaki allowed side dikhe.

### Missing key aur unknown state alag todte hain

Missing name ka matlab key hai hi nahi. Client `name` padhega aur null payega. Woh crash hai, galat state nahi. Isliye line `missing name` hai, sirf reject nahi. Reject state ke liye hai, jab key hai aur value list mein nahi. Mystery key state ke andar hai. Use missing mat kaho. Developer ko pata chalna chahiye ki field jodna hai ya value hataani hai. Do alag methods hain: `nameCheck` aur `stateCheck`. Ek method mein dono jod doge to pehla fail doosre ko chhupa dega.

State check sirf paid ko ok kehta hai. Doosri allowed value is page pe print nahi hoti, kyunki sample paid hai. Mystery clearly bahar hai. Draft is course mein pehle galat expected tha jab paid maanga gaya tha. Yahan sawal alag hai: mystery contract ki list mein hai hi nahi. Client uspe switch nahi likh sakta. Unknown state ko default paid maan lena wahi bug hai jo reject rokta hai.

### List stable rehti hai, body ka order nahi

Contract key ka naam stable rakhta hai. Body mein name pehle aaye ya state pehle, client key se padhta hai. Is page ke programs poori body string nahi todte. Woh seedha fact lete hain: name present hai ya nahi, state kaun sa hai. Wajah yeh hai ki contract fields ki list hai, byte ka order nahi. Order badalne se contract nahi tootta. Key hatne se tootta hai. Value list se bahar jaane se bhi tootta hai.

Build kisi server ko call nahi karti. Koi schema file yahan nahi khulti. Pehle chapter ka chhota checker fields ke types dekhta tha. Yahan sawal client ki list ka hai: kaun si key required hai, kaun si value allowed hai. Dono ideas paas hain. Code alag hai, taaki missing name aur reject alag lines rahein.

Client list ke bina agla step guess karta hai. Name null ho to woh khali screen dikha sakta hai, ya crash kar sakta hai. State mystery ho to woh paid wala step chala sakta hai, kyunki default yahi sochta hai. Dono bugs user tak pahunchte hain agar test sirf 200 dekhe. Contract test unhe list se pehle pakadta hai. Paid ok isliye zaroori hai taaki aap sirf reject na dekho. Allowed value bhi prove honi chahiye. Sirf missing cases chalaoge to yeh pata nahi chalega ki paid ab bhi list mein hai. Program 1 woh side dikhata hai. Program 2 tooti hui side dikhata hai. Dono mil kar contract poora hota hai.

| | Required key | Allowed value |
| --- | --- | --- |
| Kya hai | Client is key ke bina nahi chal sakta | Client sirf in values ko jaanta hai |
| Syntax | name absent pe `missing name` | state `paid` pe ok, `mystery` pe reject |
| Kab use karo | Jab field padhna hi ho | Jab state pe agla step ho |
| Speed ya memory | Ek null check | Ek `equals` |
| Common pitfall | Missing ko sirf reject kehna | Unknown state ko paid maan lena |

Required key tab chuno jab field gayab ho, kyunki client null padhega. Allowed value tab chuno jab state list se bahar ho, kyunki mystery paid nahi hai.

## Example

Pehla program state paid dekhta hai. Output se pehle guess karo: ok aayega ya reject.

```java PaidContract.java run
public class PaidContract {
    static String check(String state) {
        if (state.equals("paid")) {
            return "ok";
        }
        return "reject";
    }

    public static void main(String[] args) {
        // paid is a value the client may rely on
        System.out.println(check("paid"));
    }
}
```

**Expected output**

```output
ok
```

State paid list mein hai, isliye ok. Client is value pe tik sakta hai. Build kisi server ko call nahi karti.

Doosra program name hataata hai aur state mystery bhejta hai. Output se pehle guess karo: pehli line kya hogi, aur doosri kya hogi.

```java BrokenContract.java run
public class BrokenContract {
    static String nameCheck(String name) {
        if (name == null) {
            return "missing name";
        }
        return "ok";
    }

    static String stateCheck(String state) {
        if (state.equals("paid")) {
            return "ok";
        }
        return "reject";
    }

    public static void main(String[] args) {
        // a missing name and an unknown state both break the client
        System.out.println(nameCheck(null));
        System.out.println(stateCheck("mystery"));
    }
}
```

**Expected output**

```output
missing name
reject
```

Pehli line missing name hai, kyunki key null hai. Doosri line reject hai, kyunki mystery paid nahi hai. Dono client ko todte hain, alag tarike se. Ek shabd fail dono ko chhupa deta.

Khud try karo. Name null ho to kya print hota hai? State mystery ho to kya? State paid ho to pehla program kya kehta hai?

:::answer
Name null pe `missing name` hai. State mystery pe reject hai. State paid pe ok hai, kyunki woh allowed value hai. Missing key aur unknown state alag lines hain. Client dono pe tootta hai.
:::

## Common mistakes

- Sample response ko contract maan lena, phir kal ki nayi key pe client toot jaana.
- Missing name ko sirf reject kehna, taaki key gayab hai yeh chhup jaaye.
- State mystery ko paid maan lena, kyunki koi default chahiye.
- Name check aur state check ko ek if mein jodna, taaki pehla fail doosre ko chhupa de.
- Contract ko live server se padhna. Build kisi server ko call nahi karti.

## Summary

- **Contract.** Fields aur allowed values ki list hai jinpe client tikta hai.
- **Paid.** State paid allowed hai, isliye pehla program ok print karta hai.
- **Missing.** Name absent ho to line `missing name` hai, sirf reject nahi.
- **Unknown.** State mystery list mein nahi hai, isliye line reject hai.
- **Alag.** Dono tod alag hain. Build kisi server ko call nahi karti.

Agla course Test Frameworks hai, jo pehle se open hai.

## Practice

1. State paid pe result kya hai, aur client uspe kyun tik sakta hai?

:::answer
Result ok hai. Paid is page ki allowed value hai. Client agla step isi value pe likh sakta hai. Mystery us list mein nahi hai, isliye paid aur mystery ek result nahi hain.
:::

2. Name absent ho aur state mystery ho, to kaun si do lines aati hain?

:::answer
Pehli line `missing name` hai, kyunki key null hai. Doosri line reject hai, kyunki mystery paid nahi hai. Dono client ko todte hain. Missing key aur unknown state ka fix alag hai.
:::

## Interview Q&A

:::qa
API contract kya hai?
---
Contract woh list hai jisme fields aur allowed values hain jinpe client tik sakta hai. Is page pe name required hai aur state paid allowed hai. Sample response contract nahi hai, kyunki kal producer key hata sakta hai. List pehle likhi jaati hai. Build kisi server ko call nahi karti.
:::

:::qa
Missing name aur state mystery alag kyun hain?
---
Missing name ka matlab key hai hi nahi, isliye client null padhega aur line `missing name` hai. Mystery ka matlab key state hai aur value list mein nahi, isliye line reject hai. Dono client ko todte hain, fix alag hai. Ek shabd fail yeh nahi kehta ki field jodni hai ya value hatani hai.
:::

:::qa
State paid ok kyun hai?
---
Paid allowed value hai. Client ispe agla step likh sakta hai. `check("paid")` ok lautaata hai. Mystery us list mein nahi hai, isliye `stateCheck` reject lautaata hai. Unknown state ko default paid maan lena contract todta hai, kyunki client ne woh value kabhi promise nahi ki.
:::

:::qa
Contract body ke order pe kyun nahi tikta?
---
Client key ke naam se padhta hai, byte ke order se nahi. Name pehle aaye ya state pehle, contract tab tak theek hai jab required key maujood ho aur value allowed ho. Order badalne se client nahi tootta. Key hatne se tootta hai. Is page ke programs seedha fact lete hain, poori string ka order nahi.
:::

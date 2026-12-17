---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "Surefire report test ka naam, fail, aur message likhti hai. Screenshot ka naam clue hai. Koi khole tab woh proof hai."
tags: ["report", "surefire", "failure"]
code: none
template: concept
---

## Why it matters

Sirf green bar yeh nahi kehti kaun sa test tha aur fail par kya text mila. Kal koi aur log padhega, aur woh aapko phone nahi karega. Interviewer poochta hai ki Surefire ki `testcase` line naam kyun rakhti hai. Asli job mein `meeraCanSignIn` ki failure expected Meera aur actual Register likhti hai, aur shot ka naam usi fail ke paas hota hai. Naam ke bina suite ka rang kisi kaam ka nahi.

## Definition

Report woh record hai jo check ka naam, pass ya fail, aur dekhne ki jagah likhta hai. English mein ise test report kehte hain. Maven Surefire yeh record XML mein likhta hai. Screenshot ka naam ek clue hai. Woh proof tab banta hai jab koi insaan file kholta hai.

Chhota example `tests.LoginTest` ki ek `testcase` hai, naam `meeraCanSignIn`. Fail par `failure` element message rakhta hai: expected Meera but was Register. Pass par woh `failure` element hota hi nahi.

## How it works

### Naam, result, aur jagah

Line ka pehla hissa class ka naam hai, `tests.LoginTest`. Doosra hissa method ka naam hai, `meeraCanSignIn`. Bina in dono ke green yeh nahi batata kaun sa case hara ya laal hua. `testsuite` par `tests` aur `failures` counts hain. Count yeh kehta hai ki ek test chala aur ek fail hua. Count naam nahi hai. Kal das tests hon to count `1` yeh nahi batayega kaun sa method tha. `testcase` ka `name` aur `classname` woh kaam karte hain.

`failure` ka `message` expected aur actual rakhta hai. Message ke bina Register gayab ho jaata hai, aur reader yeh nahi jaanta ki assert ne kya maanga. `type` exception ka class hai, yahan `org.opentest4j.AssertionFailedError`. Message ke bina aap yeh nahi jaante ki Register aaya ya koi aur word. Type ke bina aap yeh nahi jaante ki yeh assert tha ya timeout. Dono attributes isliye hain. Report unhe chhupa kar sirf laal rang dikhaye to padhne wale ke paas sawal reh jaata hai.

### Surefire XML Maven ka record hai

`mvn test` ke baad Surefire `target/surefire-reports` mein XML likhta hai. File ka naam class se banta hai, jaise `TEST-tests.LoginTest.xml`. XML isliye hai taaki doosra tool use padh sake, sirf aankh se nahi. Ek `testsuite` ek class hai. Uske andar har `@Test` ek `testcase` hai. Pass wali `testcase` khaali hoti hai, sirf naam aur classname. Fail wali `testcase` ke andar `failure` hota hai.

Is chapter ka sample wahi shape dikhata hai. Time aur system-out asli file mein extra ho sakte hain. Sample message ko chhota rakhta hai taaki expected aur actual dikhen. Angle brackets XML mein escape hote hain. Yahan message seedha words mein hai, taaki line padh mein aaye. Maayne wahi hain: Meera expected tha, Register actual tha.

### Screenshot clue hai, proof nahi

Fail ke paas shot ka naam ho sakta hai, jaise `login-fail.png`. Allure style ki line use attachment kehti hai. Naam predictable rakho: test ka naam, phir fail, phir png. Random suffix kal wale insaan ko file nahi dhoondhne deta. Naam ek clue hai. Woh yeh nahi kehta ki kisi ne picture dekhi. Picture tab proof hai jab koi file khole aur screen par wahi Register dikhe. Band file kuch sabit nahi karti. Shot purana ho sakta hai, galat test ka ho sakta hai, ya khaali ho sakta hai.

Pass par shot default mat rakho. Har pass ki png suite ko bhari karti hai aur log use kholta nahi. Fail woh pal hai jab screen galat thi, isliye naam wahan chahiye. Pass par bhi shot rakhna ho to alag flag hai, default nahi. Report padhne wale ko fail jaldi dikhni chahiye, pass ki png ke neeche chhupi nahi.

### Green bar report nahi hai

IDE ki green bar yeh kehti hai ki is machine par abhi koi laal nahi hai. Woh class ka naam file mein nahi likhti. CI kal us bar ko nahi kholti. Surefire XML aur console ki `Failures: 1` line file ban kar rehti hain. Unme method ka naam hota hai. Bar ko report mat kaho. Report woh hai jo do hafte baad bhi Meera aur Register dikhaye.

| | Surefire XML | Green bar |
| --- | --- | --- |
| Kya hai | Class, method, aur failure message ki file | Is pal ka rang, bina naam ke |
| Syntax | `<testcase name="meeraCanSignIn">` | Ek hara ya laal rang |
| Kab use karo | Jab kal koi aur fail padhe | Jab aap abhi local par dekh rahe ho |
| Speed ya memory | Ek chhoti XML file | Kuch save nahi hota |
| Common pitfall | Message ko khali chhod dena | Rang ko hi report maan lena |

Kal ke reader ke liye Surefire XML chuno, kyunki `meeraCanSignIn` aur Register usme likhe rehte hain. Green bar sirf is pal ka rang hai.

## Example

Fail wali suite ki XML yahi shape rakhti hai. Neeche ka XML aur console line sample hain.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<testsuite name="tests.LoginTest" tests="1" failures="1" errors="0">
  <testcase name="meeraCanSignIn" classname="tests.LoginTest">
    <failure message="expected Meera but was Register" type="org.opentest4j.AssertionFailedError"/>
  </testcase>
</testsuite>
```

```output
Tests run: 1, Failures: 1, Errors: 0, Skipped: 0
tests.LoginTest.meeraCanSignIn FAILED
attachment login-fail.png
```

`testsuite` ek test aur ek failure gin raha hai. `testcase` ka naam `meeraCanSignIn` hai aur class `tests.LoginTest` hai. `failure` ka message kehta hai ki expected Meera tha aur actual Register. Type assert ki error hai, timeout nahi. Console wahi counts dohraati hai, phir method ka naam FAILED likhti hai. `attachment login-fail.png` clue hai. Koi us file ko khole aur Register dekhe, tab shot proof banta hai. Pass hoti to `failures="0"` hota aur `failure` element hota hi nahi.

Khud try karo. XML mein `name` hata do aur sirf `failures="1"` chhod do. Kal ka reader kya nahi jaanta?

:::answer
Woh yeh nahi jaanta ki kaun sa method fail hua. Count sirf itna kehta hai ki ek failure thi. `name="meeraCanSignIn"` aur `classname="tests.LoginTest"` woh jagah hain. Message ke bina yeh bhi nahi pata ki Register aaya tha. Rang yeh dono baatein save nahi karta.
:::

## Common mistakes

- Sirf green ya laal bar ko report maan lena, bina method ke naam ke.
- `failure` ka message khali chhod dena, taaki Register gayab ho jaaye.
- Shot ka naam random suffix se bana dena, taaki kal file na mile.
- Har pass par png rakh dena, aur fail ki line unke neeche chhupa dena.
- Band `login-fail.png` ko proof keh dena, bina file khole.

## Summary

- **Naam.** `testcase` class aur method dono likhta hai, count akela nahi.
- **Message.** `failure` expected Meera aur actual Register rakhta hai.
- **Surefire.** XML `target/surefire-reports` ka record hai, green bar nahi.
- **Shot.** `login-fail.png` clue hai. Proof tab hai jab koi file khole.
- **Pass.** Pass par `failure` element nahi hota, aur shot default nahi hota.

Agle chapter mein Data-Driven UI aayega, jahan ek method kai rows chalata hai.

## Practice

1. `meeraCanSignIn` fail ho aur actual Register ho. XML mein kaun se do attributes zaroori hain?

:::answer
`testcase` par `name="meeraCanSignIn"` aur `classname="tests.LoginTest"` hain, taaki method ki jagah pata chale. `failure` par `message` expected Meera aur actual Register likhta hai, aur `type` `AssertionFailedError` hota hai. Sirf `failures="1"` yeh nahi batata kaun sa test tha aur kya text mila.
:::

2. `login-fail.png` clue hai, proof kyun nahi?

:::answer
Naam yeh batata hai ki dekhne ki file kaun si hai. Woh yeh nahi batata ki kisi ne picture dekhi. File purani ho sakti hai, galat test ki ho sakti hai, ya khaali ho sakti hai. Proof tab banta hai jab koi use kholta hai aur screen par Register dikhta hai. Band file kuch sabit nahi karti.
:::

## Interview Q&A

:::qa
Test report mein kya likha hona chahiye?
---
Check ka naam, pass ya fail, aur dekhne ki jagah. Surefire mein `testcase` ka `name` `meeraCanSignIn` hai aur `classname` `tests.LoginTest` hai. Fail par `failure` ka message expected Meera aur actual Register likhta hai. Sirf green bar yeh teen cheezein save nahi karti. Count `failures="1"` naam ki jagah nahi le sakta.
:::

:::qa
Surefire XML console ki line se kaise judi hai?
---
XML `testsuite` par tests aur failures ginti hai, aur har method ko `testcase` banati hai. Console `Tests run: 1, Failures: 1` wahi counts bolti hai, phir `tests.LoginTest.meeraCanSignIn FAILED` likhti hai. Dono ek hi run ka record hain. Bar us run ko file mein nahi rakhti. Kal padhne ke liye XML ya console line chahiye.
:::

:::qa
Screenshot proof kyun nahi hota?
---
`login-fail.png` naam ek clue hai ki file kahan hai. Proof tab banta hai jab koi insaan use kholta hai aur wahi fail screen par dikhti hai. Band file purani, galat, ya khaali ho sakti hai. Pass par yeh png default nahi hoti, kyunki log use kholta nahi aur suite bhari ho jaati hai. Fail ke paas naam rakho.
:::

:::qa
Pass wali testcase fail wali se alag kaise dikhti hai?
---
Pass wali `testcase` khaali hoti hai, sirf name aur classname. Fail wali ke andar `failure` element hota hai, message aur type ke saath. `testsuite` par `failures="0"` pass ka count hai. `failures="1"` ke saath message meeraCanSignIn ka Register dikhata hai. Dono ko ek hi khaali tag mat bana dena, warna laal test bhi pass dikhega.
:::

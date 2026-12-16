---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "Chhota framework char folders hai: pages, tests, data, aur config. Locator test mein nahi rehta. Password git mein nahi rehta."
tags: ["framework", "folders", "config"]
code: java
template: concept
---

## Why it matters

Locator agar test mein pada ho to page ka ek change har test ko bhi tod deta hai. Password ya token git mein chala jaaye to history use kabhi poori tarah nahi bhoolti. Interviewer chaar folders poochta hai, pages, tests, data, aur config, aur har folder ka alag kaam. Asli job mein secret config mein rehta hai, repo mein nahi, aur test sirf action call karta hai. Is chapter mein koi browser start nahi hota, aur koi file disk par likhi nahi jaati.

## Definition

Chhota framework woh folders hain jinme har folder ka ek kaam hai: pages, tests, data, aur config. English mein ise framework shape kehte hain. Pages locators aur actions rakhte hain. Tests call aur expected rakhte hain. Data rows rakhta hai. Config url aur woh secret rakhta hai jo git mein nahi jaata.

Chhota example chaar lines hain: `pages`, `tests`, `data`, `config`. Doosra program `reject` print karta hai jab token string test class mein padi ho. Koi browser start nahi hota.

## How it works

### Har folder ka ek sawal

Folder isliye alag hai kyunki change ka type alag hota hai. Button ka id badle to pages badle. Expected word badle to tests badlen. Nayi row aaye to data badle. Host badle to config badle. Agar ek change do folders chhue to split galat hai. Pehle sawal yeh hai: yeh file kis wajah se badlegi. Jawab ek folder hona chahiye. Chaar se shuru karo. Khaali paanchve folder mat banao jab tak uska sawal na ho.

Program un chaar naam ko isi order mein print karta hai: pages, tests, data, config. Order source ka array nahi hai yahan. Chaar `println` hain, taaki line ka order dikhe. Disk par `mkdir` nahi hota. Naam hi shape hai. Is chapter mein koi browser start nahi hota. Koi command output nahi hai. Print fixed hai.

### Locator test mein nahi rehta

Pages wahi jagah hai jahan page object rehta hai. Locator string us class mein hai. Test `signIn` ya `total` call karta hai. Test ke andar `css #login` nahi hona chahiye. Id badle to pages ki ek file badalti hai. Tests tab tak nahi badalte jab tak expected na badle. Yeh pichhle chapter ka rule folders ke naam mein aa gaya. Agar locator test class mein mil jaaye to review ruk jaaye. Woh line galat folder mein hai.

Data pages se alag hai. Size `S` ek row hai. Locator jo size field dhoondhe woh pages mein hai. Dono ek constant mein mat milao. Row badalti rehti hai. Locator tab badalta hai jab screen badle. Alag folder alag edit hai. Test dono ko call karta hai. Woh dono ko store nahi karta.

### Password git mein nahi rehta

Token ya password test class mein likh doge to woh file ke saath commit ho jaata hai. Git history purani line rakhti hai, chahe aap agle commit mein use hata do. Isliye secret repo mein nahi rehta. Config us value ko machine par rakhti hai, commit ke bahar. Test config se maangta hai. Test literal nahi rakhta. Doosra program yahi rule dikhata hai. Jagah `test` hai aur token string khaali nahi hai, isliye print `reject` hai. `lesson-token` asli password nahi hai. Yeh padhaai ka shabd hai. Asli secret is file mein mat likhna.

Program git nahi dekhta. Woh sirf jagah aur string ki length dekhta hai. Reject isliye hai ki token test class mein pada hai. Config mein pada hua secret is program ka doosra raasta hota, `keep`. Yahan woh raasta nahi chalta. Lesson reject dikhana chahta hai. File disk par nahi banti. Koi browser start nahi hota.

### Ek kaam, ek edit

Suite tab padhi jaati hai jab naya insaan jaanta ho ki url kahan hai aur locator kahan hai. Sab kuch ek file mein ho to kal koi dhoondhta nahi. Split us dhoondhne ko sasta rakhta hai. Url config mein hai kyunki host staging aur local par alag hota hai. Timeout bhi config mein hai, kyunki woh number machine par badal sakta hai bina test ke expected ko chhede. Expected text tests mein hai. Locator pages mein hai. Row data mein hai.

Agar password tests mein mil jaaye to do rules ek saath toote hain. Test class locator bhi nahi rakhti, secret bhi nahi. Program 2 secret wala rule print karta hai. Program 1 folders ke naam print karta hai. Dono mil kar shape hain. Asli tree aap baad mein banaoge. Yahan naam pehle seekho. Galat jagah ki string reject hai, folder ka naam nahi.

| | Config, git ke bahar | Token test class mein |
| --- | --- | --- |
| Kya hai | Secret jo commit nahi hota | Test file mein likhi hui string |
| Syntax | Config se maango | Class ke andar `lesson-token` |
| Kab use karo | Url, timeout, aur password | Is lesson mein reject |
| Speed ya memory | Ek machine par ek copy | Har clone history mein token le jaata hai |
| Common pitfall | Config ko repo mein commit kar dena | Sochna ki agla commit history saaf kar dega |

Config chuno jo git mein na jaaye. Test usse value maangta hai. Test class mein token string reject hai.

## Example

Pehla program chaar folder naam print karta hai. Order se pehle guess karo.

```java FolderJobs.java run
public class FolderJobs {
    public static void main(String[] args) {
        // four folders, one job each, in lesson order
        System.out.println("pages");
        System.out.println("tests");
        System.out.println("data");
        System.out.println("config");
    }
}
```

**Expected output**

```output
pages
tests
data
config
```

Pehli line pages hai, kyunki locator wahan rehta hai. Phir tests, data, aur config. Disk par koi folder nahi bana. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program token ko test class mein rakhta hai. Print se pehle guess karo.

```java TokenReject.java run
public class TokenReject {
    public static void main(String[] args) {
        // a token string placed in the test class is rejected
        String place = "test";
        String token = "lesson-token";
        if (place.equals("test") && token.length() > 0) {
            System.out.println("reject");
        } else {
            System.out.println("keep");
        }
    }
}
```

**Expected output**

```output
reject
```

`place` test hai aur token khaali nahi hai, isliye `reject` hai. `lesson-token` padhaai ka shabd hai, asli password nahi. Program file nahi likhta aur git nahi kholta. Koi browser start nahi hota. Secret config mein rehta, is class mein nahi.

Khud try karo. `place` ko `config` kar do aur token wahi rakho. Print kya hoga?

:::answer
`keep`. Jagah test nahi rahi, isliye reject ki condition jhooth hai. Token ab bhi shabd hai, par woh test class ki jagah nahi hai. Asli secret phir bhi git mein nahi jaata. Yeh program sirf jagah ka faisla print karta hai.
:::

## Common mistakes

- Test class mein `css` locator chhipa dena.
- Password ya token ko test file mein likh kar commit kar dena.
- Sochna ki agla commit git history se secret hata dega.
- Url, row, aur locator ko ek hi constant mein mila dena.
- Chaar khaali folders bana lena bina yeh jaane ki kaun si file kis wajah se badlegi.

## Summary

- **Chaar folders.** Pages, tests, data, aur config ka ek ek kaam hai.
- **Locator.** Woh pages mein rehta hai. Test action call karta hai, string nahi pakadta.
- **Data.** Row data mein hai. Size ka locator pages mein hai. Dono ek jagah nahi.
- **Secret.** Password git mein nahi rehta. Config use commit ke bahar rakhti hai.
- **Reject.** Token string test class mein ho to print `reject` hai. Koi file likhi nahi jaati.

Agla chapter Cucumber hai. Wahan teen lines ek method ko call karti hain, bina locator dikhaye.

## Practice

1. Button ka id badla. Kaun sa folder badlega, aur test kyun nahi?

:::answer
Pages badlega, kyunki locator wahi rehta hai. Test tab tak nahi badalta jab tak expected word na badle. Id ki string test mein thi to woh split galat tha. Ek change ek folder ko chhue.
:::

2. `lesson-token` test class mein kyun reject hai?

:::answer
Token test file ke saath commit ho jaata hai, aur history purani line rakhti hai. Secret config mein rehta hai, git mein nahi. Program jagah `test` dekhta hai aur `reject` print karta hai. Yeh asli password nahi hai. Koi file disk par nahi banti.
:::

## Interview Q&A

:::qa
Chhote framework ke chaar folders kya hain?
---
Pages, tests, data, aur config. Pages locators aur actions rakhte hain. Tests call aur expected rakhte hain. Data rows rakhta hai. Config url, timeout, aur woh secret rakhta hai jo git mein nahi jaata. Ek change ek folder ko chhuna chahiye. Is chapter mein yeh chaar naam print hote hain. Koi folder disk par nahi banta.
:::

:::qa
Locator test mein kyun nahi rehta?
---
Id badle to pages ki ek file badalni chahiye, har test nahi. Test action call karta hai aur expected rakhta hai. Locator string test class mein ho to page ka change tests ko bhi tod deta hai. Review mein css test file mein dikhe to ruk jao. Woh galat folder hai.
:::

:::qa
Password git mein kyun nahi rehta?
---
Test class mein likha token us file ke saath commit ho jaata hai. Agla commit history se purani line nahi mitata. Isliye secret config mein rehta hai, repo ke bahar. Is lesson ka program token ko test class mein dekh kar reject print karta hai. lesson-token asli password nahi hai.
:::

:::qa
Yeh chapter file ya browser kyun nahi banata?
---
Shape naam se seekhi jaati hai. Chaar println folder ke kaam dikhate hain. Reject secret ki galat jagah dikhata hai. Disk par mkdir nahi hota aur koi browser start nahi hota. Yeh command output nahi hai. Asli tree aap apni machine par banaoge. Yeh build nahi.
:::

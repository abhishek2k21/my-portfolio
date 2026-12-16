---
title: "REST Assured"
slug: rest-assured
section: api-testing
description: "REST Assured Java library hai jo request bhejti hai aur test method mein response check karti hai. Yeh page given, when, then ko plain methods se model karti hai."
tags: ["rest-assured", "given-when-then"]
code: java
template: concept
---

## Why it matters

Postman ki script alag language mein hoti hai, aur Java test usi check ko method mein maangta hai. Bina naam ke aap setup, call, aur assert ko ek line mein mila dete ho. Given path rakhta hai, when action hai, aur then check hai. Teen alag methods hain taaki 500 ka fail setup ko blame na kare. Asli job mein chain isi order mein padhi jaati hai, isliye status 200 aur name Meera then pe aate hain, given pe nahi.

## Definition

REST Assured ek Java library hai jo request bhejti hai aur response ko test method mein check karti hai. English mein ise REST Assured kehte hain. Given setup hai. When action hai. Then assert hai. Is page pe yeh teen kaam plain methods hain, kyunki jar is classpath pe nahi hai. Chhota example: path `/cards/1` pe status 200 aata hai aur name Meera print hota hai. Status 500 pe then fail kehta hai. Asli chain text fence mein hai. Woh compile nahi hoti, aur build kisi server ko call nahi karti.

## How it works

### Teen shabd teen kaam hain

Given woh cheez hai jo call se pehle tay hai. Is page pe woh path `/cards/1` hai. Path body nahi hai. Path batata hai kaun sa card maanga gaya. When action hai. Yahan action get hai, matlab padhna, banana nahi. Then check hai. Status 200 hona chahiye, aur name Meera hona chahiye. Teen methods isliye alag hain kyunki ek method mein teeno milenge to fail ki line yeh nahi kehti ki path galat tha, action galat tha, ya assert galat tha. Alag method ka return alag sawal hai. `givenPath` string deta hai. `whenGet` number deta hai. `thenName` naam deta hai. Aap beech ki value print kar sakte ho.

Library in teen ko ek chain mein likhti hai. Chain padhne mein chhoti hai, aur debug mein lambi hai, kyunki beech ki value screen pe nahi aati jab tak aap tod ke na dekho. Is page pe methods tod kar dikhte hain. Wajah yeh hai ki jar is classpath pe nahi hai. `import io.restassured` likhoge to compile fail hoga. Isliye koi import nahi hai. Plain Java methods wahi naam rakhte hain jo chain ke hisse hain.

### 200 aur Meera, phir 500 pe fail

Pehla program path deta hai, status nikalta hai, aur naam print karta hai. Path `/cards/1` ho to status 200 hai, kyunki yeh model us id ko found maanta hai. Status 200 ho to naam Meera hai. Do lines hain: number, phir naam. Dono then ke facts hain. Doosra program status 500 leta hai. 200 ke alawa har status fail hai, is sample mein 500. 500 ka matlab server fail hua. Then use pass nahi kehta. Setup theek ho sakta hai aur phir bhi then fail ho. Yahi wajah hai ki fail `thenStatus` ke andar hai, `givenPath` ke andar nahi.

Asli line yeh hai. Yeh example hai. Jar is classpath pe nahi hai, isliye yeh Java fence nahi hai aur execute nahi hoti.

```text
given().when().get("/cards/1").then().statusCode(200);
```

`given()` setup shuru karta hai. `when()` action shuru karta hai. `get` path padhta hai. `then()` check shuru karta hai. `statusCode(200)` exact number maangta hai. Is page ka `whenGet` socket nahi kholta. Woh path string compare karta hai aur 200 lautaata hai. Build kisi server ko call nahi karti. `/cards/1` ek lesson path hai, live host nahi.

### Chain ko magic mat samjho

Fresher chain ko ek spell samajhta hai. Teen shabd teen sentences hain. Given ke bina when ko pata nahi hota kya maanga gaya. When ke bina then ko number nahi milta. Then ke bina aap sirf path print karte ho aur use pass keh dete ho. Order isliye fixed hai. Aap then ko given se pehle nahi chala sakte, kyunki check ko status chahiye aur status action se aata hai. Model mein `main` pehle given call karta hai, phir when, phir then. Wahi order chain ka hai.

500 pe fail isliye zaroori hai taaki aap sirf happy path na dekho. Library happy path aur fail dono ko same then mein likhti hai. Expected 200 hai. Actual 500 hai. Result fail hai. Message is page pe ek shabd hai. Asli library expected aur actual dono dikha sakti hai. Woh detail baad ka nahi, yahin itna hai ki 500 pass nahi hai. Doosra program wahi dikhata hai.

| | Plain methods | REST Assured chain |
| --- | --- | --- |
| Kya hai | given, when, then ke naam wale methods | Library jo request bhejti hai aur check karti hai |
| Syntax | `givenPath`, `whenGet`, `thenName` | `given().when().get("/cards/1").then().statusCode(200)` |
| Kab use karo | Jab jar classpath pe na ho | Jab library project mein lagi ho |
| Speed ya memory | Sirf method call, koi socket nahi | Asli call ka time |
| Common pitfall | Chain ko ek spell samajhna | `io.restassured` import karna jab jar na ho |

Is page pe plain methods chuno, kyunki jar is classpath pe nahi hai aur build kisi server ko call nahi karti. Chain tab chuno jab library sach mein lagi ho.

## Example

Pehla program path, status, aur naam ko teen methods se chalata hai. Output se pehle guess karo: kaun sa number aayega, aur kaun sa naam.

```java CardChain.java run
public class CardChain {
    static String givenPath() {
        return "/cards/1";
    }

    static int whenGet(String path) {
        if ("/cards/1".equals(path)) {
            return 200;
        }
        return 404;
    }

    static String thenName(int status) {
        if (status == 200) {
            return "Meera";
        }
        return "missing";
    }

    public static void main(String[] args) {
        // plain methods stand in for given, when, and then
        String path = givenPath();
        int status = whenGet(path);
        System.out.println(status);
        System.out.println(thenName(status));
    }
}
```

**Expected output**

```output
200
Meera
```

Path `/cards/1` hai, isliye `whenGet` 200 deta hai. Status 200 hai, isliye `thenName` Meera deta hai. Doosri line naam hai, status nahi. Koi socket nahi khula. Jar is classpath pe nahi hai.

Doosra program status 500 ko then pe deta hai. Output se pehle guess karo: pass aayega ya fail.

```java StatusFail.java run
public class StatusFail {
    static String thenStatus(int status) {
        if (status == 200) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // a status of 500 fails the then step
        System.out.println(thenStatus(500));
    }
}
```

**Expected output**

```output
fail
```

Status 500 hai, expected 200 hai, isliye then fail kehta hai. Given theek ho sakta tha. Fail check pe hai. Build kisi server ko call nahi karti, aur text fence ki chain execute nahi hui.

Khud try karo. `thenStatus(500)` kya print karta hai, aur `whenGet` kisi host ko call karta hai ya nahi?

:::answer
Print fail hai, kyunki 500 expected 200 nahi hai. `whenGet` path string compare karta hai aur number lautaata hai. Woh socket nahi kholta. Jar is classpath pe nahi hai. Build kisi server ko call nahi karti.
:::

## Common mistakes

- `import io.restassured` likhna. Jar is classpath pe nahi hai, compile fail hoga.
- Given, when, aur then ko ek hi method mein mila dena, taaki fail ki jagah gayab ho jaaye.
- Chain ki text line ko is page ka run samajhna. Woh example hai.
- Status 500 ko pass kehna, kyunki method chala.
- Path ko body samajhna. `/cards/1` woh card hai jo maanga gaya, response ka naam nahi.

## Summary

- **Library.** REST Assured request bhejti hai aur test method mein response check karti hai.
- **Teen shabd.** Given setup hai, when action hai, aur then check hai.
- **Model.** Is page pe plain methods hain. Jar is classpath pe nahi hai.
- **Lines.** Pehla program 200 aur Meera print karta hai. 500 pe then fail kehta hai.
- **Call nahi.** Chain text mein hai. Build kisi server ko call nahi karti.

Agla chapter Status and Body hai. Wahan 200 aur galat state do alag checks hain.

## Practice

1. `/cards/1` pe kaun se do lines print hoti hain, aur kaun sa method naam deta hai?

:::answer
Pehli line 200 hai aur doosri Meera hai. `whenGet` status deta hai kyunki path mila. `thenName` Meera deta hai kyunki status 200 hai. `givenPath` sirf path string deta hai. Teen methods teen kaam hain.
:::

2. Status 500 pe then kya kehta hai, aur jar kahan hai?

:::answer
Then fail kehta hai, kyunki expected 200 hai aur actual 500 hai. Jar is classpath pe nahi hai, isliye `io.restassured` import nahi hai. Text fence ki chain example hai. Build kisi server ko call nahi karti.
:::

## Interview Q&A

:::qa
REST Assured kya karti hai?
---
REST Assured ek Java library hai jo request bhejti hai aur response ko test method mein check karti hai. Given setup hai, when action hai, aur then assert hai. Is page pe woh teen kaam plain methods hain, kyunki jar is classpath pe nahi hai. Import `io.restassured` yahan compile nahi hoga.
:::

:::qa
Given, when, aur then alag kyun hain?
---
Given path tay karta hai, when action chalata hai, aur then status ya naam check karta hai. Ek method mein teeno milenge to fail ki line yeh nahi kehti ki path galat tha ya assert galat tha. `main` pehle given call karta hai, phir when, phir then. Wahi order chain ka hai.
:::

:::qa
Status 500 fail kyun hai jab method chal gaya?
---
Method ka chalna pass nahi hai. Then expected 200 maangta hai. Actual 500 hai, isliye result fail hai. 500 ka matlab server fail hua. Setup theek ho sakta hai aur check phir bhi fail ho. Fail `thenStatus` ke andar hai, given ke andar nahi.
:::

:::qa
Asli chain is page pe kyun execute nahi hoti?
---
Line `given().when().get("/cards/1").then().statusCode(200)` text fence mein hai. Jar is classpath pe nahi hai, isliye yeh Java file nahi hai aur `io.restassured` import nahi hai. `whenGet` path compare karta hai. Build kisi server ko call nahi karti, isliye output har machine pe same rehta hai.
:::

---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "Auth header woh token hai jise server pehle se trust karta hai. Header gayab ho ya token galat ho, dono pe 401 aata hai. Test token print nahi karta."
tags: ["auth", "header"]
code: java
template: concept
---

## Why it matters

Bina header ke request card tak pahunchti hai aur aap use 200 samajh lete ho. Server us request ko jaanta hi nahi, isliye jawab 401 hona chahiye. Galat token bhi 401 hai, kyunki trust us value pe hai jo pehle se thi. Test woh value screen pe nahi likhta. Asli job mein report mein token ki copy reh jaati hai, isliye yahan sirf 200 ya 401 print hota hai aur lesson token desk-40 production secret nahi hai.

## Definition

Auth header woh line hai jo token ko request ke saath le jaati hai. English mein ise Authorization header kehte hain. Token woh value hai jise server pehle se trust karta hai. Header gayab ho to status 401 hai. Token galat ho to status 401 hai. Header Authorization ho aur token lesson value se mile to status 200 hai. Chhota example: header maujood ho aur token desk-40 ho to line 200 hai. Header null ho to line 401 hai. Galat token pe bhi 401 hai. Test token ki value print nahi karta. desk-40 lesson token hai, production secret nahi.

## How it works

### Trust pehle se hai, test use prove nahi karta

Server token ko is request mein invent nahi karta. Koi pehle se us value ko trust kar chuka hai. Test woh trust check karta hai, naya trust nahi banata. Is page pe trusted value desk-40 hai. Yeh lesson token hai. Production secret nahi hai. Ise report mein, log mein, ya screenshot mein mat chhodna, chahe yeh jhoothi value ho. Aadat wahi hai jo asli token pe chalegi. Program compare karti hai aur sirf status print karti hai. `println` token ko nahi chhuta. Output mein 200 ya 401 hai, desk-40 nahi.

Header ka naam Authorization hai. Koi aur naam, ya null, missing hai. Missing pe server request ko identify nahi kar pata, isliye 401 hai. 401 client family hai. Server toota nahi. Client ne woh cheez nahi bheji jise server trust karta hai. 404 id ki baat hai. 401 identity ki baat hai. Dono ko ek ticket mein mat likho.

### Galat token bhi 401 hai, alag row

Header maujood ho aur token desk-40 na ho, to bhi 401 hai. Number same hai, row alag hai. Missing pe aap kehte ho header gayab hai. Galat token pe aap kehte ho header tha aur value trusted list mein nahi thi. Sirf 401 likhoge to developer yeh nahi jaanta ki header jodna hai ya value badalni hai. Doosra program pehle null header bhejta hai, phir Authorization ke saath galat token. Dono lines 401 hain. Token ka text output mein nahi aata. `wrong` source mein compare ke liye hai, print ke liye nahi.

Pehla program tab 200 deta hai jab naam Authorization ho aur token desk-40 ho. Dono shartein ek saath chahiye. Naam sahi ho aur token galat ho to 200 nahi. Token sahi ho aur naam null ho to bhi 200 nahi. Order yeh hai: pehle naam, phir value. Ulta likhoge to null token pe aap galat header ka message bana doge. Is code mein dono 401 laute hain, message ek number hai. Prose row ka naam rakhti hai.

### Lesson value source mein hai, screen pe nahi

desk-40 source mein isliye hai kyunki compare ko koi value chahiye. Woh production secret nahi hai. Agar yeh asli key hoti, file git mein reh jaati. Lesson value chhoti aur jaani pehchaani hai, taaki koi use live samajh kar copy na kare. Phir bhi test use print nahi karta. Wajah yeh hai ki print log mein chali jaati hai. Log share hota hai. Header ki presence bolna kaafi hai: Authorization tha, ya nahi tha. Value tab likho jab woh lesson word ho aur aap jaan boojh kar padha rahe ho. Output fence mein value nahi hai.

Build kisi server ko call nahi karti. Koi socket nahi khulta. `allow` do strings leta hai aur number lautaata hai. Asli server token ko apni store se milata. Yahan store ek literal hai. Result har machine pe same rehta hai.

401 aur 200 ka farak report ki pehli line hona chahiye. Tester aksar body ka naam dekh kar header bhool jaata hai. Naam Meera tab bhi aa sakta hai jab header missing ho, kyunki purani copy body mein reh gayi ho. Status 401 us copy ko pass nahi banne deta. Isliye pehle header check karo, phir body. Galat order se aap paid card dikha doge jis request ko server jaanta hi nahi. Lesson token tab bhi print mat karo jab status 200 ho. Match ka matlab value screen pe likhna nahi hai.

| | Missing header | Wrong token |
| --- | --- | --- |
| Kya hai | Authorization aaya hi nahi | Naam sahi hai, value trusted nahi |
| Syntax | header null, status `401` | token match nahi, status `401` |
| Kab use karo | Jab request pe header hi na ho | Jab header ho aur value alag ho |
| Speed ya memory | Ek null check | Ek `equals`, value print nahi |
| Common pitfall | 401 ko 500 kehna | Token ko output mein likh dena |

Dono rows chuno, kyunki number 401 same hai aur fix alag hai. Missing pe header jodo. Galat value pe token badlo, use print mat karo.

## Example

Pehla program header Authorization aur lesson token bhejta hai. Output se pehle guess karo: 200 aayega ya 401. Token print hoga ya nahi.

```java LessonAuth.java run
public class LessonAuth {
    static int allow(String headerName, String token) {
        if (headerName == null || !headerName.equals("Authorization")) {
            return 401;
        }
        if (token == null || !token.equals("desk-40")) {
            return 401;
        }
        return 200;
    }

    public static void main(String[] args) {
        // lesson token desk-40 is not printed; it is not a production secret
        System.out.println(allow("Authorization", "desk-40"));
    }
}
```

**Expected output**

```output
200
```

Naam Authorization hai aur token lesson value se milta hai, isliye 200 hai. Token output mein nahi hai. desk-40 lesson token hai, production secret nahi. Build kisi server ko call nahi karti.

Doosra program pehle header hataata hai, phir galat token bhejta hai. Output se pehle guess karo: dono lines kaun sa number hongi.

```java AuthReject.java run
public class AuthReject {
    static int allow(String headerName, String token) {
        if (headerName == null || !headerName.equals("Authorization")) {
            return 401;
        }
        if (token == null || !token.equals("desk-40")) {
            return 401;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a missing header is 401, and a wrong token is 401; the token is not printed
        System.out.println(allow(null, "desk-40"));
        System.out.println(allow("Authorization", "wrong"));
    }
}
```

**Expected output**

```output
401
401
```

Pehli line missing header hai, isliye 401. Doosri line header hai aur token trusted value nahi hai, isliye phir 401. Dono rows alag hain. Output mein token ka text nahi hai.

Khud try karo. Header null ho to kaun sa number aata hai? Authorization ho aur token galat ho to kaun sa number aata hai? desk-40 output mein kyun nahi hai?

:::answer
Dono pe 401 aata hai. Pehla row missing header hai. Doosra row galat token hai. Number same hai, fix alag hai. Test token print nahi karta, isliye output mein sirf 401 hai. desk-40 lesson token hai, production secret nahi.
:::

## Common mistakes

- Missing header ko 500 kehna. 401 client ki identity hai, server fail nahi.
- Galat token aur missing header ko ek hi row maan lena, sirf isliye ki number 401 hai.
- Token ko `println` kar dena. Test value print nahi karta.
- desk-40 ko production secret samajhna. Yeh lesson token hai.
- Header ka naam chhod kar sirf token check karna. Naam Authorization hona chahiye.

## Summary

- **Header.** Authorization token ko le jaata hai jise server pehle se trust karta hai.
- **200.** Naam Authorization ho aur lesson token mile to status 200 hai.
- **401.** Header missing ho to 401 hai. Token galat ho to bhi 401 hai.
- **Print nahi.** Test token ki value print nahi karta. Output mein sirf status hai.
- **Lesson.** desk-40 lesson token hai, production secret nahi. Build kisi server ko call nahi karti.

Agla chapter Negative API Cases hai. Wahan jaan kar kharab request 4xx expect karti hai, 200 nahi.

## Practice

1. Authorization aur lesson token pe kaun sa status aata hai, aur token output mein kyun nahi hota?

:::answer
Status 200 aata hai, kyunki naam Authorization hai aur token lesson value se milta hai. Output mein token nahi hai, kyunki test use print nahi karta. desk-40 lesson token hai, production secret nahi. Compare source mein hai, screen pe nahi.
:::

2. Missing header aur galat token pe kaun se status aate hain?

:::answer
Dono pe 401 aata hai. Pehli line header null hai. Doosri line naam sahi hai aur token trusted value nahi hai. Number same hai, rows alag hain. 401 ko 500 mat kaho.
:::

## Interview Q&A

:::qa
Auth header kya le ke jaata hai?
---
Auth header token le ke jaata hai jise server pehle se trust karta hai. Is page pe naam Authorization hai. Test naya trust nahi banata. Woh dekhta hai ki header maujood hai aur value lesson token se milti hai. Milne pe status 200 hai. Build kisi server ko call nahi karti.
:::

:::qa
Missing header aur galat token dono 401 kyun hain?
---
Missing header pe server request ko identify nahi kar pata. Galat token pe header hai aur value trusted list mein nahi. Dono client ki galti hain, isliye 401 hai, 500 nahi. Number same hai aur fix alag hai. Report mein row ka naam likho, sirf 401 nahi.
:::

:::qa
Test token ko print kyun nahi karta?
---
Print log mein chali jaati hai, aur log share hota hai. Test ko sirf itna chahiye ki header tha ya nahi, aur value match hui ya nahi. Output mein 200 ya 401 hai. desk-40 lesson token hai, production secret nahi, phir bhi use screen pe nahi likhte. Aadat asli key ke liye bhi yahi rehni chahiye.
:::

:::qa
desk-40 production secret kyun nahi hai?
---
desk-40 is page ka lesson token hai taaki compare ke paas ek value ho. Yeh kisi live store ki key nahi hai. Ise git pe asli secret ki tarah mat samjho, aur output mein mat likho. Agar value asli hoti to file history mein reh jaati. Lesson value chhoti isliye hai taaki koi use copy karke live na maane.
:::

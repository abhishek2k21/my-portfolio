---
title: Conditionals
slug: conditionals
section: java-core
description: Conditional chunta hai kaun si lines chalen. if aur else do raaste hain. switch ek labelled raasta chunta hai.
tags: [if, else, switch]
template: concept
---

## Why it matters

Age check `>` se likha ho `>=` ki jagah, to jo insaan exactly 18 ka hai use mana kar diya jaata hai, aur `break` ke bina `switch` agla status bhi print kar deta hai. Service ka order-status message yahi karta hai jab fall-through reh jaaye: paid customers ko cancelled ka text bhi dikhe. Interviewer `if` aur `switch`, `boolean` condition jo `int` na ho, aur fall-through ka saaf hisaab sunta hai. Ek nishaan faisla badal deta hai.

## Definition

Conditional boolean value ke hisaab se chunta hai kaun se statements chalen. `if` apna block tab chalata hai jab condition true ho. `else` tab chalta hai jab woh condition false ho. `switch` us case pe kudta hai jo value se milta hai, aur `break` use agle case mein girne se rokta hai.

Gate pe do darwaze socho. Age chaabi hai. Ek darwaza "You can vote" hai. Doosra "Not yet" hai. Aap ek darwaze se jaate ho. Dono se nahi, aur beech mein teesra darwaza nahi banaate.

Chhota example: `if (age >= 18)` vote wala message chunta hai. Comparison `>=` wahi boolean banata hai jo `if` maangta hai.

## How it works

### if aur else

Condition `boolean` honi chahiye. `age >= 18` boolean hai. `age = 18` assignment hai, test nahi, aur yahan galat tool hai. Test ko alag line pe soch lo, phir block likho, taaki darwaza aur kamra mix na hon. Braces block dikhate hain. Ek line pe bhi braces rakho taaki baad ki line chupchap galat path se na jud jaaye.

`else if` tab doosra test jodta hai jab pehla false tha. Sirf ek block chalta hai. Aakhri `else` jo bacha use pakadta hai. Order matter karta hai. `age >= 18` se pehle `age >= 13` ka test 18 saal wale ko pehle block mein bhej dega aur doosre tak pahunchne nahi dega. Patla test wahan rakho jahan aapka matlab ho, aur yeh mat samjho ki computer aapki daya ko khud order karega.

### switch

`switch (day)` `day` ko har `case` se compare karta hai. Match pe wahan se chalna shuru karta hai. `break` ke bina execution agle case mein girti hai aur extra lines print hoti hain. Woh fall-through sach hai aur menu mein aksar bug hai. Har case ke end pe `break` rakho jab tak switch expressions wala baad ka chapter na aaye, jo aise nahi girta. `default` tab chalta hai jab koi case na mile. Woh "board dekho" wali line hai, sajaawat nahi.

`int` ya `String` pe `switch` yahan kaafi hai. "age 18 se 60" jaisi range ke liye `switch` mat use karo. Woh `if` hai. Asli job mein yeh yahan dikhega: order status code message chunta hai, aur `break` gayab ho to "paid" customers ko "cancelled" ka text bhi milta hai.

### if, else if, aur switch

| | if / else if | switch |
| --- | --- | --- |
| Kya hai | Boolean test, pehla false ho to agla | Ek value se milte case pe jump |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| Kab use karo | Range, aur conditions jise and / or se jodo | Day code, status, kuch exact values |
| Speed ya memory | Order mein test; baad wale skip | Jump; thode cases pe sasta |
| Common pitfall | Chauda test pehle, patla kabhi nahi chalta | `break` nahi, agla case bhi chalta hai |

Kaun sa chunoon? Range ya combination ho to `if`. Ek value label chune to `switch`. Classic `switch` jump hai, band block nahi, isliye fall-through hai. Arrow form, baad ka chapter, aise nahi girta.

## Example

Gate age padhti hai. Output guess karo jab typed age 17 ho.

```java VoteGate.java run stdin:17
import java.util.Scanner;

public class VoteGate {
    public static void main(String[] args) {
        // One test picks exactly one branch
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        if (age >= 18) {
            System.out.println("You can vote");
        } else {
            System.out.println("Not yet");
        }
    }
}
```

**Expected output**

```output
Not yet
```

`nextInt` 17 store karta hai. `17 >= 18` false hai, isliye `if` ka block chhoot jaata hai aur `else` chalta hai. File mein dono messages ka hona yeh nahi kehta ki dono chalenge. Sirf woh block chalta hai jiska test is dafe true nikla. 18 type karo to pehla message aata hai. Dono messages file mein hain. Ek chalta hai. Yahi point hai.

Mess board day number use karta hai. `day` 2 ho to line guess karo.

```java MessMenu.java run
public class MessMenu {
    public static void main(String[] args) {
        // switch picks a block by the day number
        int day = 2;
        switch (day) {
            case 1:
                System.out.println("Monday: rajma");
                break;
            case 2:
                System.out.println("Tuesday: paneer");
                break;
            default:
                System.out.println("Check the board");
                break;
        }
    }
}
```

**Expected output**

```output
Tuesday: paneer
```

`day` `case 2` se milta hai, paneer ki line print hoti hai, aur `break` switch chhod deta hai. Monday ka case file mein pada rehta hai, par is run mein us tak pahunch hi nahi hoti. Monday print nahi hota. Paneer ke baad `break` hata do to program "Check the board" bhi print karega, kyunki fall-through aage badhta rehta hai. `default` doosri plate nahi hai. Woh day 3, 9, ya kisi aur number ka path hai jiska naam aapne nahi liya.

### Khud try karo

`age` 18 hai aur pehla test `if (age > 18)` hai. Else "Not yet" kahe to kya print hoga?

:::answer
"Not yet". `>` 18 ko shamil nahi karta. Is example mein vote ki umar `>= 18` hai. Ek nishaan darwaza badal deta hai. `else` ko dosh dene se pehle operator padho.
:::

74 kam se kam 40 hai, aur abhi 75 nahi, isliye andar wala `else` chalta hai. Ternary wahi pass sawal ek expression mein poochta hai.

```java NestedGate.java run
public class NestedGate {
    public static void main(String[] args) {
        // The inner test runs only when the outer one is true
        int marks = 74;
        if (marks >= 40) {
            if (marks >= 75) {
                System.out.println("pass with merit");
            } else {
                System.out.println("pass");
            }
        } else {
            System.out.println("fail");
        }
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
pass
pass
```

Bahar wala test gate hai. Andar wala test sirf uske liye chalta hai jo pehle se andar hai. Ternary operators chapter ka chhota form hai, ek value ke liye, blocks ke nest ke liye nahi.

## Common mistakes

- Condition ke andar `=` lagana. Aap `==` ya `>=` jaisi comparison chahte the.
- Pehle chaudi range test karna aur patle block tak kabhi na pahunchna.
- `switch` mein `break` bhoolna aur match ke baad har case print kar dena.
- Braces chhod dena aur maan lena ki agla line ab bhi `if` ke andar hai. Woh nahi hai.

## Summary

- **Choice.** Conditional ek block chalata hai aur baaki chhod deta hai, boolean ya mile hue case ke hisaab se.
- **if.** Parentheses wala test true ho to agla block chalta hai.
- **else.** `else` tab chalta hai jab `if` ka test false tha. `else if` ek aur test karta hai.
- **switch.** `switch` milte `case` se shuru hota hai. `break` fall-through rokta hai.
- **default.** `default` un values ko pakadta hai jinhe aapne list nahi kiya. Ranges ab bhi `if` ki hain.

Aage ek block ek baar ki jagah kai baar chal sakta hai. Woh repeat loop hai. Yahan wali choice baad mein uske andar baith sakti hai.

## Practice

1. Age 20 ko vote karna chahiye. Code kehta hai `if (age > 20)`. Kya badloge, aur aaj 20 kya karta hai?

:::answer
Agar 20 kaafi hai to `>` ko `>=` karo. Aaj 20 test fail karta hai aur doosri branch leta hai. 21 pass karega. Program ka baaki hissa theek ho sakta hai jab boundary galat ho.
:::

2. Day 1 pe `switch` Monday bhi print karta hai aur Tuesday bhi. Kya gayab hai?

:::answer
Monday ke print ke baad `break`. Bina uske execution Tuesday ke case mein girti hai aur use bhi print karti hai. `case 2` se pehle `break` lagao. Agar day sach mein 1 tha to `default` wajah nahi hai.
:::

## Interview Q&A

:::qa
if aur switch mein farak kya hai?
---
`if` boolean test karta hai, isliye ranges aur `&&` `||` wali conditions likh sakta hai. `switch` ek value ko labelled cases se milata hai. Day code ya status ke liye `switch` use karo. "Umar kam se kam 18" ya "fee paid aur photo match" ke liye `if` use karo.
:::

:::qa
Fall-through kya hai?
---
Classic `switch` mein match ke baad JVM agle case mein jaati rehti hai jab tak aap `break` ya `return` na karo. Yahi fall-through hai. Yeh jaan boojh kar ho sakta hai aur menu mein aksar bug hota hai. Naya switch expression, baad ka chapter, aise nahi girta.
:::

:::qa
Kya if ki condition int ho sakti hai?
---
Nahi. Woh `boolean` honi chahiye. `age` jab `int` ho to `if (age)` compile nahi hota. `if (age >= 18)` likho. Kuch languages 0 ko false maanti hain. Java nahi maanti.
:::

:::qa
Kya else if hamesha if ke baad chalta hai?
---
Nahi. `else if` tab chalta hai jab pehle tests false the aur iska apna test true hai. Pehla `if` chal gaya to chain ka baaki hissa chhoot jaata hai. Tests ka order aisa rakho ki pehla true wahi path ho jo aap chahte ho.
:::

:::qa
default kahan baithe, aur kya zaroori hai?
---
`default` optional hai. Use wahan rakho jahan padhne wala "inme se koi nahi" expect kare, aksar aakhir mein, aur doosron ki tarah `break` karo. Bina `default` ke jis value ka case nahi, woh kuch nahi karti. Menu mein kuch na hona aksar "board dekho" se bura hai.
:::

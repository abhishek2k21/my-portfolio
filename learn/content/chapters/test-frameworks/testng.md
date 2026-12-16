---
title: "TestNG"
slug: testng
section: test-frameworks
description: "TestNG doosra framework hai. Priority ek order number hai. Group ek naam hai jise include kar sakte ho. Priority 1, smoke, priority 2 se pehle chalti hai."
tags: ["testng", "priority", "groups"]
code: java
template: concept
---

## Why it matters

JUnit 5 ke tag aur TestNG ka group dono naam hain, par priority sirf TestNG ka order number hai. Bina is farak ke aap JUnit method pe `priority=1` likh doge aur compile fail hoga. Interviewer poochta hai ki group include kya karta hai aur chhota priority number pehle kyun chalta hai. Asli job mein smoke check priority 1 pe hai aur slow check priority 2 pe, isliye print `smoke` phir `slow` hai, chahe array mein slow pehle likha ho.

## Definition

TestNG ek doosra test framework hai. Priority ek order number hai jo method pe lagta hai. Group ek naam hai jise aap run mein include kar sakte ho. English mein inhe TestNG, priority, aur group kehte hain. JUnit 5 naam ke liye tag use karta hai aur method order alag tarike se maangta hai. Is page pe plain Java number se pehle wala naam print karti hai, kyunki TestNG ka jar classpath pe nahi hai.

Chhota example: slow priority 2 pe store hota hai, smoke priority 1 pe. Print pehle `smoke`, phir `slow`. Group `smoke` include ho to sirf `smoke` bachta hai.

## How it works

### Priority ek order number hai

Is model mein chhota number pehle chalta hai. Smoke 1 hai. Slow 2 hai. Array mein slow pehle likha hai, jaan boojh kar. Print phir bhi `smoke` phir `slow` hai, kyunki padhai index 1 se shuru hoti hai, index 2 baad mein. Source ka order run ka order nahi hai. Number hai. Asli TestNG bhi lower priority pehle schedule karta hai. Default 0 hota hai. Annotation `@Test(priority = 1)` hai. Text fence mein hai, import mein nahi. Priority tab use karo jab smoke sach mein slow se pehle chahiye, jaise lamba check baad mein. Priority isliye nahi ki doosra test pehle wale ka data padhe. Dono checks akele pass hote hain. Number sirf report ka order hai.

### Group ek naam hai

Group membership hai, ghadi nahi. `groups` wala naam kehta hai yeh method smoke set mein hai ya slow set mein. Run sirf `smoke` include kar sakta hai aur slow ko chhod sakta hai. Wajah yeh hai ki push se pehle chhota check chahiye, poori lambi suite nahi. Group khud order nahi lagata. Priority order lagati hai. Group yeh kehta hai kaun aaya. Dono ko ek shabd mat banao. `smoke` ko priority maan loge to naam se filter nahi kar paoge. Priority ko group maan loge to "pehle chalao" ka koi number nahi bachega. Doosra program sirf include `smoke` rakhta hai, isliye `slow` print nahi hota.

### JUnit 5 tag aur order alag hain

JUnit 5 ka `@Tag("smoke")` naam hai, TestNG ke group ke kareeb. Aap us naam ko include kar sakte ho. JUnit `@Test` pe `priority=1` nahi rakhta. Method order alag annotation hai, `@TestMethodOrder`, aur `@Order`. Default yeh nahi hai ki jo number aapne socha wahi chale. Pichhla structure wala chapter yahi kehta hai ki fact order pe na tike. Woh rule yahan bhi hai. TestNG priority tab ek seedha number deta hai jab aap smoke ko slow se pehle dikhana chahte ho. JUnit mein wahi irada ho to order annotation alag se lagti hai, `@Test` ke andar ek parameter ki tarah nahi. Tool badla, ek-fact wala rule nahi badla.

### Priority data le kar nahi jaati

Smoke slow ke liye row nahi banata. Dono apne naam khud rakhte hain. Agar slow tabhi pass ho jab smoke ne koi field set ki ho, priority use nahi bachayegi. Shuffle nahi, par dependency phir bhi bimari hai. Priority sirf line ka order hai: pehle chhota number. Group sirf set hai: yeh naam shamil hai ya nahi. Ek run dono use kar sakta hai. Smoke group, priority 1. Slow group, priority 2. Include dono ho to print `smoke` phir `slow`. Include sirf smoke ho to slow aata hi nahi, chahe uska number chhota ho. Pehle membership, phir bache hue ka order. Yahi model hai.

| | JUnit 5 tag | TestNG group | TestNG priority |
| --- | --- | --- | --- |
| Kya hai | Include karne ka naam | Include karne ka naam | Chhota number pehle |
| Syntax | `@Tag("smoke")` | `groups` smoke ya slow | `@Test(priority = 1)` |
| Kab use karo | Jab JUnit mein set chahiye | Jab TestNG mein set chahiye | Jab smoke slow se pehle chale |
| Speed ya memory | Naam se chhota run | Naam se lambi suite chhoot sakti hai | Do lines ka fixed order |
| Common pitfall | Ise priority maan lena | Ise ghadi maan lena | Isse doosre test ko data dena |

Naam chahiye to tag ya group chuno. Order number chahiye to TestNG priority chuno. Priority se data mat le jao, kyunki har test akele pass hona chahiye.

## Example

Pehla program slow ko pehle store karta hai. Output se pehle guess karo: pehli line smoke hai ya slow.

```java PriorityOrder.java run
public class PriorityOrder {
    public static void main(String[] args) {
        // priority 1 runs before priority 2 in this model
        String[] byPriority = new String[3];
        byPriority[2] = "slow";
        byPriority[1] = "smoke";
        System.out.println(byPriority[1]);
        System.out.println(byPriority[2]);
    }
}
```

**Expected output**

```output
smoke
slow
```

Slow index 2 pe hai aur pehle assign hua. Smoke index 1 pe hai. Print index 1 se shuru hota hai, isliye `smoke` pehle hai. Source ka order haara. Asli annotations text mein yeh hain.

```text
@Test(priority = 1, groups = {"smoke"})
public void smoke() {
}

@Test(priority = 2, groups = {"slow"})
public void slow() {
}
```

Doosra program sirf smoke group include karta hai. Output se pehle guess karo: slow aayega ya nahi.

```java GroupInclude.java run
public class GroupInclude {
    public static void main(String[] args) {
        // a group is a name you can include
        String[] names = {"slow", "smoke"};
        String[] groups = {"slow", "smoke"};
        String include = "smoke";
        for (int i = 0; i < names.length; i++) {
            if (groups[i].equals(include)) {
                System.out.println(names[i]);
            }
        }
    }
}
```

**Expected output**

```output
smoke
```

Array mein slow pehle hai. Include `smoke` hai, isliye slow ki line skip hoti hai. Group ne order nahi badla. Usne membership chhanti. Priority wala program dono ko rakhta hai aur number se order karta hai.

Khud try karo. Include dono groups ho aur priority 1 smoke ho, priority 2 slow. Print kya hai?

:::answer
`smoke` phir `slow`. Dono members hain, isliye koi skip nahi. Chhota number pehle chalta hai, chahe slow array mein pehle likha ho. Sirf smoke include ho to doosri line aati hi nahi.
:::

## Common mistakes

- JUnit ke `@Test` pe `priority=1` likh dena. Wahan woh parameter nahi hota.
- Group ko order maan lena aur priority ko naam maan lena.
- Priority se doosre test ko data de dena. Dono akele pass hone chahiye.
- Source order ko run order maan lena jab number ulta ho.
- TestNG ke annotation ko Java file mein import karna jab jar nahi hai.

## Summary

- **Priority.** Chhota number pehle. `smoke` 1 hai, `slow` 2 hai.
- **Group.** Ek naam jo include ho sake. Yeh ghadi nahi hai.
- **Tag.** JUnit 5 ka naam `@Tag` hai. Priority uske `@Test` pe nahi hoti.
- **Akele.** Order report ka hai. Slow smoke ki field nahi padhta.
- **Model.** Jar nahi hai. Index 1 phir index 2 wahi number hai.

Agla chapter Mockito hai. Wahan fake notifier calls ginta hai, ek `send` pe count 1 hota hai, aur chhuta hua send `miss` kehta hai.

## Practice

1. Array mein pehle slow priority 2 hai, phir smoke priority 1. Print ka pehla word kya hai?

:::answer
`smoke`. Chhota number pehle chalta hai. Source mein slow pehle likha hona run ka order nahi hai. Doosri line `slow` hai. Dono akele pass hote hain. Number sirf line ka order hai.
:::

2. Include sirf `slow` hai. Smoke priority 1 pe hai. Kya print hoga?

:::answer
`slow`. Group pehle yeh kehta hai kaun shamil hai. Smoke is run mein hai hi nahi, chahe uska number chhota ho. Priority bache hue tests ka order hai. Khali set pe number kuch print nahi karta.
:::

## Interview Q&A

:::qa
TestNG ki priority kya karti hai?
---
Priority ek order number hai. Is model mein chhota number pehle chalta hai, aur asli TestNG bhi lower priority pehle schedule karta hai. Smoke 1 hai, slow 2 hai, isliye print `smoke` phir `slow` hai chahe slow pehle likha ho. Annotation `@Test(priority = 1)` hai. Yeh doosre test ko data dene ka tarika nahi hai.
:::

:::qa
Group aur priority mein farak kya hai?
---
Group ek naam hai, jaise smoke ya slow. Run us naam ko include kar sakta hai. Priority ek number hai jo bache hue tests ka order lagati hai. Group ghadi nahi hai. Priority set nahi hai. Dono ek saath lag sakte hain: smoke group priority 1, slow group priority 2. Sirf smoke include ho to slow aata hi nahi.
:::

:::qa
JUnit 5 tag TestNG group se kaise alag hai, aur order kahan hai?
---
`@Tag("smoke")` bhi include karne ka naam hai, group ki tarah. JUnit `@Test` pe `priority=1` nahi rakhta. Order alag annotation se aata hai, `@TestMethodOrder` aur `@Order`. Default yeh nahi ki aapka socha hua number chale. Fact phir bhi akele pass hona chahiye. Tool badalne se woh rule nahi badalta.
:::

:::qa
Source order slow pehle kyun haarta hai?
---
Kyunki run number dekhta hai, list ki likhai nahi. Slow index 2 pe store hai aur smoke index 1 pe. Print 1 se shuru hota hai. Agar aap source order ko sach maan lo, sample `slow` phir `smoke` ho jayega, aur woh is model ka rule nahi hai. Number hi order hai.
:::

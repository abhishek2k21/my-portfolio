---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
description: "GitHub Actions workflow push pe wahi suite ek runner pe chalata hai. Workflow YAML repo mein rehti hai. Yahan koi runner start nahi hota."
tags: ["github-actions", "workflow", "push"]
code: java
template: concept
---

## Why it matters

Suite ko sirf ek machine pe chalaoge to doosri machine ka code alag result de sakta hai. Workflow wahi suite push pe chalane ka text hai, taaki har push ek jaise step se guzre, aur bina is file ke test ek local aadat reh jaata hai. Interviewer poochta hai workflow trigger kya hai, aur step non-zero pe exit kare to job kya kehti hai. Asli job mein YAML repo mein rehti hai aur review usi file ko padhta hai. Is page pe koi runner start nahi hota.

## Definition

GitHub Actions workflow code push hone pe wahi suite ek runner pe chalata hai. Workflow file YAML hai, aur woh repo mein rehti hai. English mein is file ko workflow kehte hain, aur machine ko runner. Is page pe koi runner start nahi hota. Aap file ka shape padhte ho.

Chhota example: lines `on push`, `job test`, aur `pass` hain. Step ka exit code 1 ho to line `fail` hai. Yeh lesson words hain. Koi runner ne inhe chalaya nahi.

## How it works

### Push file ko bulata hai

`on: push` ka matlab hai jab code push ho, workflow soch sakti hai. Is page pe push hota nahi. Line text hai. Job ka naam `test` hai. Job woh group hai jo steps chalata hai. Step `run: java DeskSuite` wahi suite hai jo pichhle chapter ke stage ne bulayi thi. Do files, ek suite. Jenkins wahan nahi chal raha tha, aur yahan runner nahi chal raha. Shape same isliye hai kyunki suite ek hi main hai. Tool alag ho sakta hai. Command ka naam same rehna chahiye, warna aap do alag suites compare karne lagte ho.

Neeche ki YAML example text hai. Yeh woh run nahi hai jise kisi runner ne start kiya ho. Koi runner yahan start nahi hota.

```yaml
name: tests
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: suite
        run: java DeskSuite
```

### Non-zero exit fail hai

Step jab process ko khatam karta hai, process ek exit code chhodta hai. Zero ka matlab lesson mein pass hai. Zero ke alawa, jaise 1, fail hai. Wajah yeh hai ki tool result ko number se padhta hai, aapki line "it looked fine" se nahi. Program doosri file mein code 1 ko `fail` banata hai. Yeh GitHub ka red cross nahi hai. Yeh rule hai. Agar aap non-zero ko pass likh do, workflow jhoot bolegi. Suite fail hui aur badge green dikhega. Isliye fail alag word hai.

### Runner yahan nahi hai

`runs-on: ubuntu-latest` ek label hai ki job kis tarah ki machine maangegi, jab runner ho. Runner is page pe hai hi nahi. Label ko machine mat samajhna. File review hoti hai. Run nahi hota. Isliye `pass` lesson word hai, kisi job ka live status nahi. Actions aur Jenkins dono is build mein start nahi hote. Aap dono shapes padh sakte ho. Ek ke result ko doosre ka log mat kehna.

### Naam tests, job test

Workflow ka naam `tests` hai taaki file dhoondhi ja sake. Job ka naam `test` hai taaki step ka group dikhe. Dono ko ek word mat banao. Workflow file hai. Job us file ke andar ka group hai. Step us group ki ek line hai, `java DeskSuite`. Yahi naam Jenkins wale example text mein tha. Do files ek suite ka naam rakhti hain, taaki aap yeh na socho ki Actions ne koi doosri suite chala di. Dono jagah process start nahi hua. `runs-on: ubuntu-latest` machine ka waada hai, machine khud nahi. Jab runner ho, controller is label ki machine maangta hai. Yahan runner nahi hai, isliye label text hai. Exit code usi step ka hota hai, file ka nahi. File hamesha wahi rehti hai. Code 1 step ke process ka jawab hota, jab process chale. Program woh jawab lesson word `fail` se dikhata hai. Zero ko chhod kar har code fail hai, is lesson mein, kyunki tool number padhta hai.

YAML example text hai. Neeche koi live log nahi hai. Jo Java program print karta hai woh lesson words hain, runner ka output nahi.

| | Workflow file | Started runner |
| --- | --- | --- |
| Kya hai | Repo mein YAML | Ek machine jo step chalaye |
| Syntax | `name: tests` | A live job log |
| Kab use karo | Is page pe shape padhni ho | Jab sach mein runner ho |
| Speed ya memory | Text, koi process nahi | Step ka time aur exit code |
| Common pitfall | File ko green job keh dena | Non-zero ko pass likh dena |

Is page pe workflow file chuno, kyunki koi runner start nahi hota aur review ke liye YAML hi hai. File ko badge mat banao. Badge tab banta hai jab runner step khatam kare aur exit code de. Yahan woh khatam hua hi nahi. Isliye `pass` program ki teesri line lesson word hai, green icon nahi.

`on push`, `job test`, aur `pass` lesson words hain. Yeh kisi company ki pipeline ka status nahi hai.

## Example

Pehla program push, job, aur pass print karta hai. Teesri line kya hogi?

```java PushJob.java run
public class PushJob {
    public static void main(String[] args) {
        // a push starts the test job in this lesson text
        System.out.println("on push");
        System.out.println("job test");
        System.out.println("pass");
    }
}
```

**Expected output**

```output
on push
job test
pass
```

Pehli line trigger hai, push. Doosri job ka naam hai, test. Teesri lesson word pass hai. Koi runner start nahi hua. `pass` live status nahi hai. Yeh file ke shape ka padhna hai. YAML ka naam tests hai, aur yeh program us naam ko alag se job test ke saath dikhata hai taaki file aur group ek na ban jayein.

Doosra program exit code 1 dekhta hai. Word kya hoga?

```java StepExit.java run
public class StepExit {
    public static void main(String[] args) {
        // a non-zero exit code is a fail
        int code = 1;
        if (code != 0) {
            System.out.println("fail");
        } else {
            System.out.println("pass");
        }
    }
}
```

**Expected output**

```output
fail
```

Code 1 zero nahi hai, isliye line `fail` hai. Zero hota to `pass` hota. Non-zero ko pass mat likhna. Yeh GitHub ka icon nahi hai. Yeh lesson ka rule hai, aur koi runner nahi chala.

Khud try karo. Exit code 0 ho to doosra program kya print karega?

:::answer
0 zero ke barabar hai, isliye condition fail wali branch pe nahi jaati. Word `pass` hoga. Yeh phir bhi lesson word hai. Koi runner start nahi hota, aur YAML example text rehti hai.
:::

## Common mistakes

- YAML file ko green job keh dena. Koi runner start nahi hua.
- Non-zero exit ko pass likh dena. Zero ke alawa fail hai.
- `runs-on` ko is page ki live machine maan lena. Woh label hai.
- Jenkins ke stage ko Actions ka log keh dena. Dono example text hain, alag files.
- Workflow ka naam `tests` hata dena. Naam hi file ko dhoondhne deta hai.

## Summary

- **Workflow.** Push pe suite chalane ka text YAML hai, repo mein. Naam `tests` hai.
- **Job.** Job `test` steps chalati hai. Step `java DeskSuite` wahi suite hai.
- **Exit code.** Zero pass hai. Non-zero `fail` hai. Program code 1 pe fail print karta hai.
- **No runner.** Is page pe koi runner start nahi hota. `pass` lesson word hai.
- **Same suite.** Pichhla stage aur yeh job ek hi suite ka naam rakhte hain. Tool alag hai.

Agla chapter Reading a Test Report hai. Wahan pass, fail, aur skip alag counts hain, aur skip ko pass nahi kahenge.

## Practice

1. `on: push` is page pe live trigger kyun nahi hai?

:::answer
YAML example text hai. Koi push yahan hota nahi, aur koi runner start nahi hota. `on push` file ka shape hai. Program wahi teen lesson lines print karta hai: on push, job test, aur pass. Pass live status nahi hai.
:::

2. Exit code 1 pe program kya print karta hai, aur zero se farak kya hai?

:::answer
Program `fail` print karta hai, kyunki 1 zero nahi hai. Zero lesson mein pass hai. Non-zero ko pass likhoge to suite fail hone pe bhi job green dikhegi. Yeh GitHub ka icon nahi hai. Runner start nahi hota.
:::

## Interview Q&A

:::qa
GitHub Actions workflow suite ko kab chalata hai?
---
Jab code push ho, workflow ka text job test ko sochta hai. Job ka step java DeskSuite hai, wahi suite jo Jenkins stage ne bulayi thi. Is page pe koi runner start nahi hota. YAML repo mein rehti hai aur example text hai. on push, job test, aur pass lesson words hain, live status nahi.
:::

:::qa
Step ka non-zero exit kyun fail hai?
---
Runner, jab ho, process ka exit code padhta hai. Zero pass hai. 1 jaise code fail hain. It looked fine kaafi nahi, kyunki tool number padhta hai. Program code 1 pe fail print karta hai. Yeh red cross ka screenshot nahi hai. Koi runner yahan chala nahi.
:::

:::qa
Workflow file aur started runner mein farak kya hai?
---
File repo ki YAML hai. Aap use review karte ho bina run ke. Started runner ek machine hai jo step chalati hai aur exit code deti hai. Is page pe runner hai hi nahi, isliye aap file chunte ho. runs-on ek label hai, live machine nahi. Pass ko job status mat kehna.
:::

:::qa
Jenkins stage aur Actions job ko ek log kyun nahi kehte?
---
Dono example text hain, alag files mein. Dono java DeskSuite ka naam rakhte hain, isliye suite same hai. Jenkins wahan nahi chal raha tha, aur yahan runner nahi chalta. Ek ke word pass ko doosre ka log mat banana. Har file apna shape dikhati hai, apna result nahi.
:::

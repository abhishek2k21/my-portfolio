---
title: "API Design"
slug: api-design
section: system-design
description: "API resources nouns hain, jaise /orders/12. Status 2xx success hai, 4xx client ki galti, 5xx server ki, kyunki client ko agla step pata chalna chahiye."
tags: [api, http, status-codes, resources]
---

## Introduction

API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Is chapter ke do programs 3 2 1 aur 2 print karte hain. Dono lesson assumption hain.

Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Inhe ek dusre mein mat jodna jab units alag hon. verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.

## 1. Resource aur method

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Resource aur method
subtitle: Jaise Myntra order ek noun hai, verb path mein nahi dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai. | focus: 0
step: 2. Example | Example Myntra jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Galat line yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Myntra aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai. | focus: 0
step: 2. Example | Example Myntra jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Myntra ka dashboard dekh liya. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche.

Boundary yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Myntra aur Ek request ka rasta
nodes: Path | Status | Next
captions: noun | class | action
pill: ok | focus
step: 1. Path | Path noun hai, jaise /orders/12, verb nahi. | focus: 0
step: 2. Status | 2xx success, 4xx client, 5xx server, isliye yahi focus hai. | focus: 1
step: 3. Next | Body agla step bole, stack trace nahi. | focus: 2
:::

Client noun path call karta hai, server status class chunta hai, aur body agla step batati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Status class

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Status class
subtitle: Jaise Myntra chhe codes mein 2xx, 4xx, 5xx dikhaye
nodes: Input | Step | Result
captions: given | rule | 3 2 1
pill: ok | focus
step: 1. Input | Input: codes 200 201 400 404 500 200, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 3 2 1 hai. | focus: 2
:::

Pehla program StatusClass.java output 3 2 1 deta hai. Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Myntra aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 3 2 1
pill: ok | focus
step: 1. Input | Input: codes 200 201 400 404 500 200, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server, isliye yahi focus hai. | focus: 1
step: 3. Result | Result 3 2 1 hai. | focus: 2
:::

Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace resources aur status codes ka checkpoint hai. 3 2 1 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Myntra aur Program
nodes: File | Run | Stdout
captions: StatusClass.java | java | 3 2 1
pill: ok | focus
step: 1. File | File StatusClass.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 3 2 1 hona chahiye. | focus: 2
:::

Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Myntra ka naam wahan claim ki tarah nahi hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 3 2 1 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program resources aur status codes samjhane ke liye hai. Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Output 3 2 1 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 2 1 se milao.

```java StatusClass.java run
public class StatusClass {
    public static void main(String[] args) {
        // 2xx is success, 4xx is the client's fault, 5xx is the server's fault
        int[] codes = {200, 201, 400, 404, 500, 200};
        int ok = 0;
        int client = 0;
        int server = 0;
        for (int code : codes) {
            if (code >= 200 && code < 300) ok++;
            else if (code >= 400 && code < 500) client++;
            else if (code >= 500) server++;
        }
        System.out.println(ok + " " + client + " " + server);
    }
}
```

**Expected output**

```output
3 2 1
```

## 3. Id wale paths

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Id wale paths
subtitle: Jaise Myntra teen paths mein se do mein number dikhaye
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: /orders/12, /orders/12/items, /health, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho. | focus: 1
step: 3. Out | Output 2 hai. | focus: 2
:::

Doosra program ResourceIds.java output 2 deta hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Myntra aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: /orders/12, /orders/12/items, /health, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho. | focus: 1
step: 3. Out | Output 2 hai. | focus: 2
:::

Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Is trace ko pehle program ke output 3 2 1 se mat jodo jab tak units same na hon. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Myntra aur Doosra program
nodes: Code | Check | 2
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | ResourceIds.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 2 | Match 2, isliye yahi focus hai. | focus: 2
:::

Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Dono outputs, 3 2 1 aur 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program resources aur status codes samjhane ke liye hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.

```java ResourceIds.java run
public class ResourceIds {
    public static void main(String[] args) {
        // a resource path that carries a numeric id is counted
        String[] paths = {"/orders/12", "/orders/12/items", "/health"};
        int withId = 0;
        for (String path : paths) {
            String[] parts = path.split("/");
            if (parts.length >= 3 && parts[2].matches("\\d+")) withId++;
        }
        System.out.println(withId);
    }
}
```

**Expected output**

```output
2
```

## 4. Interview mein kaise bolo

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Myntra code aur agla step dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai. | focus: 0
step: 2. Number | Numbers 3 2 1 aur 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Phir 3 2 1 aur 2 ko unke units ke saath bolo. Phir ruko. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Myntra aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai. | focus: 0
step: 2. Number | Numbers 3 2 1 aur 2 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Is line mein definition aur number dono hain. API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal resources aur status codes ka hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Myntra aur Assumption
nodes: Lesson | Myntra | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Myntra | Myntra sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Us galat line ko assumption se replace karo. ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur StatusClass.java ya ResourceIds.java ka naya output paper se milao ge. Purana 3 2 1 tab galat ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 3 2 1. | Pehla checkpoint 3 2 1 print karta hai.
line: The second checkpoint prints 2. | Doosra checkpoint 2 print karta hai.
line: A resource is a noun the client can point at. The status code says what to do next. | Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Myntra. | Main Myntra ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Resource aur method.** API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Myntra ka dashboard dekh liya. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche.
- **2. Status class.** Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Id wale paths.** Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Is trace ko pehle program ke output 3 2 1 se mat jodo jab tak units same na hon. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Is line mein definition aur number dono hain. API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 3 2 1 hai. Rule paper pe likho.

1. Input: codes 200 201 400 404 500 200
2. Rule: 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server.
3. Result 3 2 1 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai.
:::

2. Doosra program ResourceIds.java kya print karta hai?

:::answer
**Jawab:** Output 2 hai.

1. Input: /orders/12, /orders/12/items, /health
2. Rule: Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho.
3. Paper 2 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 3 2 1 hai.
2. Doosra output 2 hai.
3. Units: 3 2 1 status classes ki teen ginati hai. 2 paths ki ginati hai. Line 3 2 1 ko number 2 se mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Myntra ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 3 2 1 source mein fixed hai.
2. Doosra number 2 bhi fixed hai.
3. Myntra sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.

1. Galat: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.
2. Sahi definition: Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.
3. Number 3 2 1 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 3 2 1 tha.
2. Naya case: ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

StatusClass mein ek aur 500 jod kar naya 3 2 2 likho aur program se milao. ResourceIds mein /health ko /orders/9 se badal kar naya count 3 check karo. Neeche likho ki yeh Myntra ka API document nahi, lesson paths hain.

## Q&A

:::qa
API Design ka matlab kya hai?
---
API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai.

Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Galat line yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.
:::

:::qa
Pehla program 3 2 1 kyun print karta hai?
---
Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server.

Yeh Myntra ka dashboard nahi hai. Paper pe input codes 200 201 400 404 500 200 se yahi number aata hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 2 kyun print karta hai?
---
Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho.

Edge yeh hai: Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 3 2 1 status classes ki teen ginati hai. 2 paths ki ginati hai. Line 3 2 1 ko number 2 se mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai.

3 2 1 aur 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 3 2 1 aur 2 unke units ke saath. Phir ruko. Myntra ka private number invent mat karo. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 3 2 1 ya 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::


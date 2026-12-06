---
title: "Deployment basics"
slug: deployment-basics
section: nextjs
code: js
description: "Preview aur production alag hosts hain. NEXT_PUBLIC client mein ja sakta hai, PAY_KEY server pe rehti hai. Build ke baad start hota hai. Health ok hone se pehle traffic naya host nahi leta. Secret git mein nahi jaata."
tags: [nextjs, deploy, env, preview]
---

## Introduction

A deploy woh idea hai jiska naam pehle lena chahiye. Deploy built app ko host pe le jaana hai taaki log use khol sakein. Preview check host hai. Production woh host hai jo log use karte hain. Amazon shop build host:preview, host:production, aur khaali env ke liye rejected print karta hai. PAY_KEY jaisa secret server pe rehta hai. NEXT_PUBLIC_SITE browser mein padha ja sakta hai. Yeh file hosts aur names ka concept-model hai. Yeh asli site deploy nahi karti aur company ke traffic numbers invent nahi karti. Bolte waqt preview ko production se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. PAY_KEY ka naam NEXT_PUBLIC_PAY_KEY rakh diya jaata hai taaki browser cards charge kar sake. Jo bhi public prefix ke saath hai woh client bundle mein jaata hai aur padha ja sakta hai. Key ko PAY_KEY bankar server pe rakho. Browser ko sirf public site name milta hai. Amazon ka sample client:NEXT_PUBLIC_SITE aur server:PAY_KEY print karta hai. Main secrets server pe rakhta hoon. Client bundle mein sirf public names rakhta hoon.

## 1. Do hosts

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Do hosts
subtitle: Jaise Amazon preview production se alag kaise rehta hai dikhaye
nodes: Branch | Live | Empty
captions: preview | prod | reject
pill: ok | focus
step: 1. Branch | Branch preview host pe check hoti hai. | focus: 0
step: 2. Live | Log production host use karte hain. | focus: 1
step: 3. Empty | Khaali env rejected hai. | focus: 2
:::

### 1.1 Preview

:::steps
title: Preview
subtitle: Jaise Amazon aur Preview
nodes: Branch | Live | Empty
captions: preview | prod | reject
pill: ok | focus
step: 1. Branch | Branch preview host pe check hoti hai. | focus: 0
step: 2. Live | Log production host use karte hain. | focus: 1
step: 3. Empty | Khaali env rejected hai. | focus: 2
:::

Two hosts woh idea hai jiska naam pehle lena chahiye. Preview woh jagah hai jahan aap branch dekhte ho. Production woh jagah hai jahan customers hain. Khaali env host nahi hai. Amazon host:preview, host:production, aur rejected print karta hai. Preview URL ko asli shop link ki tarah share mat karo. Preview test keys use kar sakta hai. Production asli server key use karti hai, phir bhi browser mein nahi. Bolte waqt preview ko production se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Preview host production payment key use karta hai taaki demo asli card charge kar sake. Branch galat ho sakti hai. Branch se asli charge asli nuksaan hai. Preview ko test key do. Live key sirf production pe rakho. Amazon preview ko asli card charge nahi karna chahiye. Preview aur production alag hosts hain, alag keys ke saath.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Preview aur production alag hosts hain. Khaali env rejected hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js DeployHost.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function target(env) {
  if (env === "preview") return "host:preview";
  if (env === "production") return "host:production";
  return "rejected";
}
console.log(target("preview"));
console.log(target("production"));
console.log(target(""));
```

**Expected output**

```output
host:preview
host:production
rejected
```

### 1.2 Build phir start

:::steps
title: Build phir start
subtitle: Jaise Amazon aur Build phir start
nodes: Build | Start | Fail
captions: out | serve | stop
pill: ok | focus
step: 1. Build | Build output banati hai. | focus: 0
step: 2. Start | Start us output ko serve karta hai. | focus: 1
step: 3. Fail | Fail build start nahi hoti. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Build and start hai. Build app ko output mein compile karti hai. Start us output ko serve karta hai. Agar build fail ho, to aap use start nahi karte. Amazon deploy green build ka intezar karta hai usse pehle ki naya host traffic le. Laptop run host build jaisa nahi hai. Host alag env use kar sakta hai. Rollback ka matlab hai pichhla good build serve karta rahe agar naya health fail kare. Bolte waqt build ko start se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Team host ko uncommitted files se start karti hai kyunki branch build red thi. Baad mein koi us host ko dubara build nahi kar sakta. Red errors skip ho gaye. Build theek karo, phir woh output start karo jo build ne banaya. Amazon host ko built artifact serve karna chahiye, laptop folder nahi. Main green build ka output start karta hoon. Red ko start nahi karta.

## 2. Env

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Env
subtitle: Jaise Amazon secret client bundle se bahar kaise rehta hai dikhaye
nodes: Public | Secret | Prefix
captions: site | pay | only
pill: ok | focus
step: 1. Public | NEXT_PUBLIC client mein ja sakta hai. | focus: 0
step: 2. Secret | PAY_KEY server pe rehti hai. | focus: 1
step: 3. Prefix | Sirf public names ko prefix do. | focus: 2
:::

### 2.1 Public prefix

:::steps
title: Public prefix
subtitle: Jaise Amazon aur Public prefix
nodes: Public | Secret | Prefix
captions: site | pay | only
pill: ok | focus
step: 1. Public | NEXT_PUBLIC client mein ja sakta hai. | focus: 0
step: 2. Secret | PAY_KEY server pe rehti hai. | focus: 1
step: 3. Prefix | Sirf public names ko prefix do. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki NEXT_PUBLIC kya hai. Jo naam NEXT_PUBLIC se shuru hota hai woh browser bundle mein available hota hai. Baaki har env naam server pe rehta hai. Amazon client:NEXT_PUBLIC_SITE aur server:PAY_KEY print karta hai. Maan lo client bundle public hai. Yeh ummeed rakh kar key mat chhupao ki koi dekhega nahi. Server code PAY_KEY padh sakta hai. Client component nahi, jab tak aap galat prefix na laga do. Bolte waqt public naam ko server naam se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Payment key ko public prefix mil jaata hai taaki client button gateway ko call kar sake. Bundle har visitor download karta hai. Gateway ko server action se call karo. Browser key kabhi nahi dekhta. Amazon pay button server pe post kare, PAY_KEY na le jaaye. NEXT_PUBLIC public values ke liye hai. Secrets server pe rehte hain.

Yeh file ek concept model hai, asli React ya Next runtime nahi. NEXT_PUBLIC browser bundle mein ja sakta hai. PAY_KEY server pe rehta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js EnvPlace.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function envWhere(name) {
  if (name.indexOf("NEXT_PUBLIC_") === 0) return "client:" + name;
  return "server:" + name;
}
console.log(envWhere("NEXT_PUBLIC_SITE"));
console.log(envWhere("PAY_KEY"));
```

**Expected output**

```output
client:NEXT_PUBLIC_SITE
server:PAY_KEY
```

### 2.2 Git mein nahi

:::steps
title: Git mein nahi
subtitle: Jaise Amazon aur Git mein nahi
nodes: Names | Values | Split
captions: example | host | two
pill: ok | focus
step: 1. Names | Example file sirf names dikhati hai. | focus: 0
step: 2. Values | Values host env mein set hoti hain. | focus: 1
step: 3. Split | Preview aur production alag values rakhte hain. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Where values live hai. Names ki example commit karo. Asli values host pe set karo. Preview aur production alag ho sakte hain. Amazon ki PAY_KEY host setting hai, repo ki line nahi. Agar secret commit ho gaya, use rotate karo. Baad mein file delete karna history nahi mitata. Key ko chat, ticket, ya screenshot mein paste mat karo. Bolte waqt example file ko host env se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. .env file asli keys ke saath commit ho jaati hai kyunki deploy uske bina fail ho gaya. Repo galat store hai. Bahut log aur bahut tools use padh sakte hain. Values host pe set karo aur secret ko rotate karke history se hatao. Git mein Amazon key leak hai chahe folder private lage. Main names commit karta hoon. Secrets host pe set karta hoon. Jo key commit ho gayi use rotate karta hoon.

## 3. Health aur rollback

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Health aur rollback
subtitle: Jaise Amazon naya build traffic se pehle kaise rukta hai dikhaye
nodes: Ok | Wait | Quiet
captions: up | hold | no-data
pill: ok | focus
step: 1. Ok | Health ok tab kehti hai jab app up ho. | focus: 0
step: 2. Wait | Ok se pehle traffic nahi aata. | focus: 1
step: 3. Quiet | Health business data nahi dikhati. | focus: 2
:::

### 3.1 Health

:::steps
title: Health
subtitle: Jaise Amazon aur Health
nodes: Ok | Wait | Quiet
captions: up | hold | no-data
pill: ok | focus
step: 1. Ok | Health ok tab kehti hai jab app up ho. | focus: 0
step: 2. Wait | Ok se pehle traffic nahi aata. | focus: 1
step: 3. Quiet | Health business data nahi dikhati. | focus: 2
:::

A health route woh idea hai jiska naam pehle lena chahiye. Health route chhota ok tab return karti hai jab process ready ho. Traffic naya host tabhi leta hai. Amazon deploy purana host tab tak rakh sakta hai jab tak nayi health route ok na kahe. Body ok hai, orders ki list ya password nahi. Fail health check purana build rakhne ki wajah hai, use ignore karne ki nahi. Bolte waqt health ko shop page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Health route database URL print karti hai taaki on-call browser se debug kar sake. Woh URL secret hai, aur route public hai. ok ya fail return karo. Details private logs mein rakho. Amazon health page connection strings nahi dikhani chahiye. Health ok kehti hai ya nahi. Woh secrets print nahi karti.

### 3.2 Rollback

:::steps
title: Rollback
subtitle: Jaise Amazon aur Rollback
nodes: Old | New | Data
captions: keep | back | apart
pill: ok | focus
step: 1. Old | Fail pe purana build rehta hai. | focus: 0
step: 2. New | Naya build hataaya ja sakta hai. | focus: 1
step: 3. Data | Database change code rollback se undo nahi hoti. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Rollback hai. Rollback traffic ko pichhle working build pe le jaata hai. Yeh database migration undo nahi karta. Agar nayi Amazon page throw kare, pichhla build serve karta reh sakta hai. Migrations aise plan karo ki code rollback ke baad bhi database usable rahe. Deploy time ya error rate invent mat karo. Rule kaho: pehle health, phir traffic. Bolte waqt purana build ko migration se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Team column delete karti hai aur kehti hai rollback data wapas la dega. Code rollback purani files serve karta hai. Delete ho chuki rows ja chuki hain. Aisi migration bhejo jo purane code ke saath chal sake, column baad mein hatao. Amazon order column usi minute nahi hatna chahiye jis minute risky page jaaye. Code rollback pichhla build laata hai. Yeh delete hua data nahi laata.

## 4. Kaise bolein

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Amazon deploy ko teen points mein kaise bolein dikhaye
nodes: Hosts | Secret | Health
captions: two | server | first
pill: ok | focus
step: 1. Hosts | Preview aur production alag hain. | focus: 0
step: 2. Secret | Secret server pe rehta hai. | focus: 1
step: 3. Health | Health ke baad traffic aata hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Amazon aur Teen points
nodes: Hosts | Secret | Health
captions: two | server | first
pill: ok | focus
step: 1. Hosts | Preview aur production alag hain. | focus: 0
step: 2. Secret | Secret server pe rehta hai. | focus: 1
step: 3. Health | Health ke baad traffic aata hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Do hosts ka naam lo, kaho secret kahan rehta hai, aur kaho traffic health ka intezar karta hai. Amazon ki do files hosts aur env prefix dikhati hain. Company ka deploy count ya uptime quote mat karo. Yeh kaho ki rollback migration undo nahi karta. Bolte waqt health ko traffic se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai site live hai kyunki woh laptop pe chali. Laptop production host nahi hai aur uske paas host env nahi ho sakta. Kaho host pe build green hai, health ok hai, phir traffic move hota hai. Laptop pe Amazon page woh shop nahi hai jo customers kholte hain. Main green build sahi host pe bhejta hoon, secrets server pe, health ok hone ke baad.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Amazon aur Model
nodes: Names | Host | Comment
captions: only | real | model
pill: ok | focus
step: 1. Names | Model sirf names print karta hai. | focus: 0
step: 2. Host | Asli host alag system hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in preview, production, aur naam kahan rehta hai yeh label karta hai. Yeh build upload nahi karta. DeployHost.js aur EnvPlace.js Amazon lesson hain. Sample mein PAY_KEY naam hai, asli secret nahi. Asli host pe value env store mein set karo aur use kabhi print mat karo. Bolte waqt model ko live deploy se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. host:production ko asli Amazon region aur asli uptime bata diya jaata hai. Yeh lesson label hai. Kaho kaun sa host. Metrics invent mat karo. Amazon us shop ki picture hai jiske preview aur production hain. Prints hosts aur env names ke lesson labels hain, live deploy nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Preview is a check host. Production is the host people use. | Khaali env host nahi hota.
line: NEXT_PUBLIC can be read in the browser. PAY_KEY stays on the server. | Public prefix secret pe kabhi nahi lagta.
line: I start the output of a green build. | Red build start nahi hoti.
line: Traffic moves after the health route says ok. | Health password print nahi karti.
line: I commit env names. I set values on the host. | Commit ho gayi key ko rotate karna chahiye.
line: Rollback returns to the previous build. It does not restore deleted rows. | Migration ka plan alag hota hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do hosts.** Two hosts woh idea hai jiska naam pehle lena chahiye. Preview woh jagah hai jahan aap branch dekhte ho. Production woh jagah hai jahan customers hain. Khaali env host nahi hai. Amazon host:preview, host:production, aur rejected print karta hai. Preview URL ko asli shop link ki tarah share mat karo. Preview test keys use kar sakta hai. Production asli server key use karti hai, phir bhi browser mein nahi. Bolte waqt preview ko production se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Env.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki NEXT_PUBLIC kya hai. Jo naam NEXT_PUBLIC se shuru hota hai woh browser bundle mein available hota hai. Baaki har env naam server pe rehta hai. Amazon client:NEXT_PUBLIC_SITE aur server:PAY_KEY print karta hai. Maan lo client bundle public hai. Yeh ummeed rakh kar key mat chhupao ki koi dekhega nahi. Server code PAY_KEY padh sakta hai. Client component nahi, jab tak aap galat prefix na laga do. Bolte waqt public naam ko server naam se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Health aur rollback.** A health route woh idea hai jiska naam pehle lena chahiye. Health route chhota ok tab return karti hai jab process ready ho. Traffic naya host tabhi leta hai. Amazon deploy purana host tab tak rakh sakta hai jab tak nayi health route ok na kahe. Body ok hai, orders ki list ya password nahi. Fail health check purana build rakhne ki wajah hai, use ignore karne ki nahi. Bolte waqt health ko shop page se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Do hosts ka naam lo, kaho secret kahan rehta hai, aur kaho traffic health ka intezar karta hai. Amazon ki do files hosts aur env prefix dikhati hain. Company ka deploy count ya uptime quote mat karo. Yeh kaho ki rollback migration undo nahi karta. Bolte waqt health ko traffic se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Preview aur production mein farak kya hai?

:::answer
**Jawab:** Preview ek branch ka host hai jahan check hota hai. Production woh host hai jo log use karte hain.

1. preview host:preview hai.
2. production host:production hai.
3. Khaali env rejected hai.

**Edges:** Preview URL ko public marketing link mat banao.
:::

2. PAY_KEY kahan rehti hai?

:::answer
**Jawab:** NEXT_PUBLIC se shuru naam client bundle mein ja sakta hai. Baaki naam server pe rehte hain.

1. NEXT_PUBLIC_SITE client hai.
2. PAY_KEY server hai.
3. Secret ko public prefix mat do.

**Edges:** Client bundle padha ja sakta hai, isliye key wahan nahi.
:::

3. Build aur start mein farak kya hai?

:::answer
**Jawab:** Build output banata hai. Start us output ko serve karta hai. Fail build ko start mat karo.

1. Build pehle chalti hai.
2. Start uske baad chalta hai.
3. Purana good build rollback ho sakta hai.

**Edges:** Local machine pe chalna production proof nahi hai.
:::

4. Health check kya karta hai?

:::answer
**Jawab:** Health route ok tabhi kehti hai jab app start ho chuki ho, taaki traffic usse pehle na aaye.

1. Route ek chhota ok return karti hai.
2. Fail pe purana host traffic rakhta hai.
3. Health page business data nahi dikhati.

**Edges:** Health check database password print nahi karti.
:::

5. Env file git mein kyun nahi?

:::answer
**Jawab:** Repo bahut log padh sakte hain. Secret host ke env store mein rehta hai, file mein commit nahi hota.

1. Example file names dikha sakti hai, values nahi.
2. PAY_KEY host pe set hoti hai.
3. Preview aur production alag values rakh sakte hain.

**Edges:** Chat mein paste ki hui key bhi leak hai.
:::

6. Rollback ka matlab kya hai?

:::answer
**Jawab:** Rollback pichhle working build pe wapas jaana hai, taaki logon ka page na toote.

1. Naya build tabhi traffic leta hai jab health ok ho.
2. Fail pe purana build rehta hai.
3. Database change alag soch hai, code rollback use undo nahi karta.

**Edges:** Migration jo data mita de, code rollback se nahi lautegi.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Teen env values ke liye host print karo: preview, production, aur khaali. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Amazon ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Har branch ko production kyun nahi maante?
---
Seedha jawab yeh hai. Preview ek branch ka host hai jahan check hota hai. Production woh host hai jo log use karte hain. preview host:preview hai. Amazon jaisa chhota scene yeh point pakad leta hai. production host:production hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Preview URL ko public marketing link mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali env rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab branch ready ho tab hi production pe jao.
:::

:::qa
NEXT_PUBLIC ka matlab kya hai?
---
Seedha jawab yeh hai. NEXT_PUBLIC se shuru naam client bundle mein ja sakta hai. Baaki naam server pe rehte hain. NEXT_PUBLIC_SITE client hai. Amazon jaisa chhota scene yeh point pakad leta hai. PAY_KEY server hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Client bundle padha ja sakta hai, isliye key wahan nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Secret ko public prefix mat do. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value secret ho, server prefix rakho.
:::

:::qa
Build fail hone pe start kyun nahi chalana chahiye?
---
Seedha jawab yeh hai. Build output banata hai. Start us output ko serve karta hai. Fail build ko start mat karo. Build pehle chalti hai. Amazon jaisa chhota scene yeh point pakad leta hai. Start uske baad chalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Local machine pe chalna production proof nahi hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Purana good build rollback ho sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab build green ho tab start karo.
:::

:::qa
Naya host traffic se pehle kya dikhata hai?
---
Seedha jawab yeh hai. Health route ok tabhi kehti hai jab app start ho chuki ho, taaki traffic usse pehle na aaye. Route ek chhota ok return karti hai. Amazon jaisa chhota scene yeh point pakad leta hai. Fail pe purana host traffic rakhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Health check database password print nahi karti. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Health page business data nahi dikhati. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya deploy ho, health green hone do.
:::

:::qa
Secret ko repo mein commit karna kyun galat hai?
---
Seedha jawab yeh hai. Repo bahut log padh sakte hain. Secret host ke env store mein rehta hai, file mein commit nahi hota. Example file names dikha sakti hai, values nahi. Amazon jaisa chhota scene yeh point pakad leta hai. PAY_KEY host pe set hoti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Chat mein paste ki hui key bhi leak hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Preview aur production alag values rakh sakte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value secret ho, use host env mein rakho.
:::

:::qa
Naya build toot jaaye to traffic kahan jaata hai?
---
Seedha jawab yeh hai. Rollback pichhle working build pe wapas jaana hai, taaki logon ka page na toote. Naya build tabhi traffic leta hai jab health ok ho. Amazon jaisa chhota scene yeh point pakad leta hai. Fail pe purana build rehta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Migration jo data mita de, code rollback se nahi lautegi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Database change alag soch hai, code rollback use undo nahi karta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab schema badlo, rollback plan alag likho.
:::


---
title: "Finding the Slow Part"
slug: finding-bottlenecks
section: performance-testing
code: none
description: "Bottleneck woh sabse dheema hissa hai jo poore path ko limit karta hai. Error, database, pool, lock. Razorpay incident nahi. Numbers assumption hain."
tags: [bottleneck, database, pool]
---

## Introduction

Bottleneck woh sabse dheema hissa hai jo poore path ko limit karta hai. Agar database dheema hai to checkout bhi dheema dikhega, chahe app code tez ho. Is chapter mein aap chaar jagah dekhte ho: error rate, slow database, connection pool, aur lock. Yeh Razorpay ka incident nahi hai. Koi outage date nahi hai. Koi loss number nahi hai. Path classroom mein checkout hai. Pichhli table ka 1 percent aur 450 ms is page ka proof nahi hain. Woh alag file thi, PhonePe story, phir bhi assumption. Yahan aap tareeka seekhte ho, result nahi. Tool start nahi hota.

Fresher seedha network ko dosh deta hai. Network ho sakta hai, lekin pehle wahi signals dekho jo file mein hain. File look_first mein error_rate, slow_db, pool, aur lock hain. Incident false hai. Razorpay ke engineers apna order rakhte honge. Aap unka order claim nahi karte. Aap classroom order likhte ho aur label lesson assumption rakhte ho. Jab signal na ho, bolo not in file. Andaza ko root cause mat kaho.

## 1. Chaar jagah

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Chaar jagah
subtitle: Jaise Razorpay error db pool lock dikhaye
nodes: Error | DB | Stop | Ask
captions: rate | slow | no more load | which query
pill: ok | focus
step: 1. Error | Pehle error rate dekho. | focus: 0
step: 2. DB | Phir slow database. | focus: 1
step: 3. Stop | Errors pe aur load nahi. | focus: 2
step: 4. Ask | Kaun si query, andaza nahi. | focus: 3
:::

### 1.1 Error aur database

:::steps
title: Error aur database
subtitle: Jaise Razorpay aur Error aur database
nodes: Error | DB | Stop | Ask
captions: rate | slow | no more load | which query
pill: ok | focus
step: 1. Error | Pehle error rate dekho. | focus: 0
step: 2. DB | Phir slow database. | focus: 1
step: 3. Stop | Errors pe aur load nahi. | focus: 2
step: 4. Ask | Kaun si query, andaza nahi. | focus: 3
:::

Agar errors badh rahe hon to aur users mat jodo. Yeh pehle chapter ka rule hai, yahan bhi. Razorpay checkout ko classroom mein bhi aur load nahi dete jab errors chal rahe hon. Slow database ka matlab query ya index, jo aapne file mein nahi maapa. Aap slow_db ko list mein rakhte ho taaki yaad rahe kahan dekhna hai. Aap yeh nahi likhte ki unki query kharab hai. Likhte ho: look at the database next, if the error rate is calm and time is high. Time ka number is file mein nahi hai. Use 450 mat bharna.

Error rate high aur time high alag kahani ho sakti hai. Errors pe pehle errors ka reason. Time pe pehle dheema hissa. Dono ko ek slide pe milao to Razorpay down lagta hai. File incident false kehti hai. Down mat likho. Aap order likhte ho: error rate, then database. Order rule hai, measurement nahi. Bina measurement ke root cause nahi hota.

### 1.2 Pool aur lock

:::steps
title: Pool aur lock
subtitle: Jaise Razorpay aur Pool aur lock
nodes: Pool | Lock | Wait | Cap
captions: connections | held | queue | limit
pill: ok | focus
step: 1. Pool | Connections khatam ho sakte hain. | focus: 0
step: 2. Lock | Lock wait badha sakta hai. | focus: 1
step: 3. Wait | Dono time badhate hain. | focus: 2
step: 4. Cap | Cap file mein nahi hai. | focus: 3
:::

Connection pool woh limit hai jitni database connections ek waqt pe khul sakti hain. Agar pool khatam ho to naye request wait karte hain. Lock ka matlab koi transaction row pakde hue hai aur doosra wait karta hai. Dono bottleneck ho sakte hain. Is file mein pool ka size nahi hai aur lock ka naam nahi hai. Razorpay ka pool size guess mat karo. Likho pool size not in file, lock name not in file. Phir bhi unhe look_first mein rakho, kyunki jagah yaad rakhni hai.

Soak test pool ko dheere khaata hai. Spike lock ko achanak dikha sakta hai. Dono scenarios alag file mein hain, 30 aur 5 to 200. Unhe yahan result mat banao. Razorpay ne soak chalaya, yeh sentence mana hai. Aap sirf itna kehte ho: if a long run and a jump exist, look at pool and lock. They do not exist as runs here. Tool off hai. incident false hai.

## 2. Kya nahi kehna

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Kya nahi kehna
subtitle: Jaise Razorpay no root cause yet dikhaye
nodes: Guess | Cause | File | Word
captions: maybe | not yet | signals | not in file
pill: ok | focus
step: 1. Guess | Andaza shuruat hai. | focus: 0
step: 2. Cause | Root cause measurement hai. | focus: 1
step: 3. File | File mein sirf list hai. | focus: 2
step: 4. Word | not in file likho. | focus: 3
:::

### 2.1 Andaza

:::steps
title: Andaza
subtitle: Jaise Razorpay aur Andaza
nodes: Guess | Cause | File | Word
captions: maybe | not yet | signals | not in file
pill: ok | focus
step: 1. Guess | Andaza shuruat hai. | focus: 0
step: 2. Cause | Root cause measurement hai. | focus: 1
step: 3. File | File mein sirf list hai. | focus: 2
step: 4. Word | not in file likho. | focus: 3
:::

Andaza useful hai jab aap use andaza kaho. Root cause tab hai jab aapne signal maapa ho. Is page pe measurement nahi hai. Razorpay ka root cause likhna jhoot hai. Safe line: the lesson list says look at error rate, database, pool, and lock, and incident is false. Network is list mein nahi, isliye use pehle mat rakho. Agar baad mein team network joode, tab list badlegi. Abhi nahi.

Assignment: nayi yaml jismein path search ho, look_first mein sirf error_rate aur slow_db hon, pool aur lock na hon, incident false, label lesson assumption. Razorpay payment id mat likho. 450 ms mat jodo. Example output: search, two places, incident false, not a root cause. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 2.2 Developer ko kya do

:::steps
title: Developer ko kya do
subtitle: Jaise Razorpay aur Developer ko kya do
nodes: Path | List | Missing | Label
captions: checkout | four | sizes | assumption
pill: ok | focus
step: 1. Path | Path checkout hai. | focus: 0
step: 2. List | Chaar jagah hain. | focus: 1
step: 3. Missing | Size aur naam gayab hain. | focus: 2
step: 4. Label | Assumption likho. | focus: 3
:::

Developer ko ek paragraph do, graph nahi. Path checkout. Look first at error rate, then database, then pool, then lock. Pool size not in file. Lock name not in file. incident false. label lesson assumption. Razorpay is the story, not the source. Source bottleneck-lesson.yml hai. Itna packet kaafi hai. CPU percent mat jodo kyunki woh key nahi hai. CPU ho sakta hai dheema hissa, lekin is list mein nahi, isliye not on this list likho.

Agar developer pooche kitne percent CPU, bolo not in file. Agar pooche kaun si query, bolo not in file. Agar pooche kab outage hua, bolo incident false, no date. Yeh teen jawab fresher ko bachaate hain. Razorpay ke status page ka screenshot mat bhejo. Aapne dekha nahi. File bhejo. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 3. Track band

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Track band
subtitle: Jaise Razorpay shape then method dikhaye
nodes: Kind | Shape | Table | Place
captions: four | two tools | columns | four
pill: ok | focus
step: 1. Kind | Load, stress, soak, spike. | focus: 0
step: 2. Shape | JMeter aur k6 ka shape. | focus: 1
step: 3. Table | Rate aur p95 alag hain. | focus: 2
step: 4. Place | Bottleneck ek hissa hai. | focus: 3
:::

### 3.1 Kya seekha

:::steps
title: Kya seekha
subtitle: Jaise Razorpay aur Kya seekha
nodes: Kind | Shape | Table | Place
captions: four | two tools | columns | four
pill: ok | focus
step: 1. Kind | Load, stress, soak, spike. | focus: 0
step: 2. Shape | JMeter aur k6 ka shape. | focus: 1
step: 3. Table | Rate aur p95 alag hain. | focus: 2
step: 4. Place | Bottleneck ek hissa hai. | focus: 3
:::

Performance track yahan band hota hai. Aapne chaar prakar dekhe, do tools ka shape dekha bina start kiye, paanch scenario counts dekhe, ek result table padhi, aur ab bottleneck ka tareeka. Har number pe lesson assumption tha. Flipkart, Amazon, Swiggy, IRCTC, PhonePe, aur Razorpay stories the, traffic nahi. JMeter aur k6 start nahi hue. Agla track CI hai. Wahan Jenkins aur GitHub Actions ka text hoga, process nahi.

Quality gate us track mein define hoga: ek pipeline rule jo release rokta hai jab chuna hua check fail ho. Use is bottleneck list se mat milana. List dheeme hisse ki jagah hai. Gate release ka rukna hai. Razorpay release is file se nahi rukti. incident false wahi yaad dilata hai. Aap dono shabdon ko alag rakhoge.

### 3.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Razorpay aur Yaad
nodes: Define | Four | False | No
captions: slow part | places | incident | cause
pill: ok | focus
step: 1. Define | Bottleneck poore path ko limit karta hai. | focus: 0
step: 2. Four | Error, db, pool, lock. | focus: 1
step: 3. False | incident false hai. | focus: 2
step: 4. No | Root cause nahi likhte. | focus: 3
:::

Char lines. Bottleneck sabse dheema hissa hai jo poora path rokta hai. Chaar jagah: error rate, database, pool, lock. incident false. Root cause nahi, kyunki measurement nahi. Razorpay story hai. 450 ms is file mein nahi. Pool size not in file. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Aap performance ko bina tool chalaye samjha sakte ho. Yeh track ka maksad tha. Agle track mein bhi process off rahega, lekin pipeline ka text dikhega. Test command mvn -B test hoga, load command nahi. Dono ko milana mat. Load yahan khatam. CI agla hai. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 4. Bolna

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Bolna
subtitle: Jaise Razorpay method only dikhaye
nodes: Word | List | Flag | Gap
captions: bottleneck | four | false | not in file
pill: ok | focus
step: 1. Word | Dheema hissa poore path ko limit karta hai. | focus: 0
step: 2. List | Chaar jagah dekho. | focus: 1
step: 3. Flag | Incident nahi hai. | focus: 2
step: 4. Gap | Size file mein nahi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Razorpay aur Minute
nodes: Word | List | Flag | Gap
captions: bottleneck | four | false | not in file
pill: ok | focus
step: 1. Word | Dheema hissa poore path ko limit karta hai. | focus: 0
step: 2. List | Chaar jagah dekho. | focus: 1
step: 3. Flag | Incident nahi hai. | focus: 2
step: 4. Gap | Size file mein nahi. | focus: 3
:::

Ek minute: bottleneck woh dheema hissa hai jo poore checkout path ko limit karta hai. Main error rate, database, pool, aur lock dekhta hoon. Yeh Razorpay incident nahi hai. Pool size file mein nahi hai. Main root cause nahi likhta. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Agar woh network poochein, bolo woh is list mein nahi, pehle file ki chaar jagah. Andaza ko andaza kaho. Measurement ke bina cause nahi. File bhejo, screenshot nahi. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 4.2 Band

:::steps
title: Band
subtitle: Jaise Razorpay aur Band
nodes: Story | Source | Next | Apart
captions: Razorpay | yaml | CI | gate
pill: ok | focus
step: 1. Story | Razorpay story hai. | focus: 0
step: 2. Source | Source yaml hai. | focus: 1
step: 3. Next | CI agla track hai. | focus: 2
step: 4. Apart | Gate alag shabd hai. | focus: 3
:::

Razorpay story hai, source nahi. Source bottleneck lesson yaml hai. Agle track pe pipeline text hoga. Quality gate wahan define hoga, yahan nahi. Load command aur test command alag rahenge. Aap farq jaante ho. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Performance track khatam. Numbers assumptions the. Tools off the. Bottleneck ek tareeka hai, ek outage nahi. Itna interview ke liye kaafi hai jab tak asli run na ho. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 5. Commands aur config

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Config
subtitle: Jaise Razorpay config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Razorpay config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh list jagah batati hai. Razorpay incident nahi. Measurement nahi hai.

```yaml bottleneck-lesson.yml
label: lesson assumption
path: checkout
look_first:
  - error_rate
  - slow_db
  - pool
  - lock
incident: false
```

Example output, CI mein nahi chalta:

```output
label lesson assumption
path checkout
look first error_rate slow_db pool lock
incident false
pool size not in file
not a root cause
tool not started
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Razorpay ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A bottleneck is the slowest part that limits the whole path. | Bottleneck woh dheema hissa hai jo poore path ko limit karta hai.
line: I look at error rate, the database, the pool, and the lock. | Main error rate, database, pool, aur lock dekhta hoon.
line: This is not a Razorpay incident. | Yeh Razorpay ka incident nahi hai.
line: Pool size is not in the file. | Pool size file mein nahi hai.
line: I do not call a guess a root cause. | Main andaze ko root cause nahi kehta.
line: A quality gate is a different word and comes later. | Quality gate alag shabd hai aur baad mein aata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chaar jagah.** Agar errors badh rahe hon to aur users mat jodo. Yeh pehle chapter ka rule hai, yahan bhi. Razorpay checkout ko classroom mein bhi aur load nahi dete jab errors chal rahe hon. Slow database ka matlab query ya index, jo aapne file mein nahi maapa. Aap slow_db ko list mein rakhte ho taaki yaad rahe kahan dekhna hai. Aap yeh nahi likhte ki unki query kharab hai. Likhte ho: look at the database next, if the error rate is calm and time is high. Time ka number is file mein nahi hai. Use 450 mat bharna.
- **2. Kya nahi kehna.** Andaza useful hai jab aap use andaza kaho. Root cause tab hai jab aapne signal maapa ho. Is page pe measurement nahi hai. Razorpay ka root cause likhna jhoot hai. Safe line: the lesson list says look at error rate, database, pool, and lock, and incident is false. Network is list mein nahi, isliye use pehle mat rakho. Agar baad mein team network joode, tab list badlegi. Abhi nahi.
- **3. Track band.** Performance track yahan band hota hai. Aapne chaar prakar dekhe, do tools ka shape dekha bina start kiye, paanch scenario counts dekhe, ek result table padhi, aur ab bottleneck ka tareeka. Har number pe lesson assumption tha. Flipkart, Amazon, Swiggy, IRCTC, PhonePe, aur Razorpay stories the, traffic nahi. JMeter aur k6 start nahi hue. Agla track CI hai. Wahan Jenkins aur GitHub Actions ka text hoga, process nahi.
- **4. Bolna.** Ek minute: bottleneck woh dheema hissa hai jo poore checkout path ko limit karta hai. Main error rate, database, pool, aur lock dekhta hoon. Yeh Razorpay incident nahi hai. Pool size file mein nahi hai. Main root cause nahi likhta. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## Practice Questions

1. Bottleneck kya hai?

:::answer
**Jawab:** Sabse dheema hissa jo poore path ko limit karta hai. Checkout dheema dikhega agar database dheema ho.

1. Yeh Razorpay incident nahi hai.
2. Date nahi hai.
3. Loss number nahi hai.
4. 450 ms is file mein nahi.

**Edges:** Andaza root cause nahi hai.
:::

2. look_first mein kya hai?

:::answer
**Jawab:** error_rate, slow_db, pool, lock. Network pehle nahi. incident false.

1. Errors pe aur load nahi.
2. Order rule hai, measurement nahi.
3. Down mat likho.
4. Label assumption hai.

**Edges:** Unka order claim nahi.
:::

3. Pool aur lock file mein kitne hain?

:::answer
**Jawab:** Size nahi, naam nahi. not in file likho. Jagah list mein hai.

1. Pool connections ki limit hai.
2. Lock wait badha sakta hai.
3. Razorpay size guess nahi.
4. Soak result yahan nahi.

**Edges:** Tool off hai.
:::

4. Developer ko kya dete ho?

:::answer
**Jawab:** Ek paragraph: path, chaar jagah, gayab keys, incident false, source file.

1. Graph nahi.
2. CPU percent nahi.
3. Screenshot nahi.
4. Razorpay source nahi hai.

**Edges:** Status page mat bhejo.
:::

5. Quality gate is list se alag kyun hai?

:::answer
**Jawab:** Gate release rokta hai. List dheeme hisse ki jagah hai. Gate agle track mein define hoga.

1. Razorpay release is file se nahi rukti.
2. incident false yaad dilata hai.
3. Load command alag hai.
4. mvn -B test load nahi hai.

**Edges:** Dono shabd alag rakho.
:::

6. Network ko pehle kyun nahi rakhte?

:::answer
**Jawab:** Woh look_first mein nahi hai. Pehle file ki chaar jagah. List baad mein badal sakti hai.

1. Andaza ko andaza kaho.
2. Root cause measurement hai.
3. Abhi measurement nahi.
4. Safe line list aur flag hai.

**Edges:** Pehle network dosh dena fresher wali galti hai.
:::

## Assignment

Nayi yaml: path search, look_first mein sirf error_rate aur slow_db, incident false, label lesson assumption. Pool aur lock mat jodo. Razorpay payment id mat likho. 450 ms mat jodo. Example output: search, two places, incident false, not a root cause.

## Q&A

:::qa
Bottleneck kya hota hai?
---
Sabse dheema hissa jo poore path ko limit karta hai. Database dheema ho to checkout dheema dikhta hai.

Yeh Razorpay incident nahi hai. Date aur loss number nahi hain. Tool start nahi hota.
:::

:::qa
Pehle kahan dekhte ho?
---
error rate, phir database, phir pool, phir lock. Network is list mein nahi.

incident false hai. Order rule hai, unka internal order nahi. 450 ms mat bharna.
:::

:::qa
Pool size kyun nahi likhte?
---
File mein size nahi hai. Razorpay ka size guess nahi karte. not in file likhte ho.

Jagah list mein rehti hai. Soak ko result mat banao.
:::

:::qa
Root cause kab likhte ho?
---
Jab signal maapa ho. Is page pe measurement nahi hai. Andaza ko andaza kaho.

Safe line list aur incident false hai. Down mat likho.
:::

:::qa
Developer ko kya bhejte ho?
---
Path, chaar jagah, gayab keys, label, aur source file. Graph nahi.

CPU percent nahi. Status page nahi. Razorpay source nahi hai.
:::

:::qa
Quality gate yahan kyun nahi hai?
---
Gate release rokta hai. Yeh list dheeme hisse ki jagah hai. Define agle track mein hoga.

Razorpay release is yaml se nahi rukti. Load command aur mvn -B test alag hain.
:::


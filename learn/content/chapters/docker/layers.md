---
title: "Layers and Cache"
slug: layers
section: docker
description: "Har Dockerfile instruction layer bana sakti hai. Cache tab reuse hoti hai jab instruction aur input same hon."
tags: ["docker", "layers", "cache"]
code: none
template: concept
---

## Why it matters

Agar `COPY` galat order mein ho to har chhote code edit par dependency download dubara chalta hai, aur bina logic badle build slow ho jaati hai. Interviews mein cache invalidation aur yeh pucha jaata hai ki baad mein `rm` karne se purani layer chhoti kyun nahi hoti. Asli job mein aap `docker history` se badi layers dhoondhte ho aur stable files ko source code se pehle rakhte ho. Log mein `CACHED` dikhna matlab layer reuse hui hai, aur jahan pehli baar `CACHED` na dikhe wahi cache tootne ki wajah hai. Is chapter mein hum isi layer stack aur uske cache reuse ko samjhenge.

## Definition

Docker image layers ka ek stack hoti hai, jahan har layer kisi instruction—aksar `RUN`, `COPY`, ya `ADD`—ka result hoti hai. English mein inhe image layers kehte hain. Neeche ki layers read-only hoti hain aur kai containers unhe share karte hain, jabki har container ke upar ek patli writable layer hoti hai. Jab koi process neeche ki file ko pehli baar modify karta hai, to copy-on-write us file ko container ki writable layer mein copy kar deta hai aur base file waise hi rehti hai—isliye do containers ek doosre ke writes nahi dekhte.

Ek chhota example dekhein: pehle `COPY pom.xml`, phir dependency download karne ke liye `RUN`, aur aakhir mein `COPY src`. Jab source code badlega to sirf aakhri layer tutegi, aur pehle ki dependency layer `CACHED` rahegi.

## How it works

### Read-only stack aur history

Har layer ki ID uske content se banti hai, isliye same Dockerfile aur same build context wahi layer IDs dete hain. Agar aap `RUN date` jaisa kuch chalayein to har baar naya output aayega aur cache toot jaayega, isliye aise commands se bachein. Metadata instructions jaise `ENV`, `LABEL`, aur `USER` aksar nayi files add nahi karti. `docker history demo-api:1` har layer ka command aur uska extra size dikhata hai (`0B` ka matlab us step ne koi file add nahi ki, aur yeh size har layer ka apna extra hota hai, poori image ka total nahi). Kisi badi `RUN` layer ko check karne ke liye `--no-trunc` use karein taaki lamba command cut na ho.

Aap container start kiye bina bhi `docker history` padh sakte hain. Agar `ENV` mein koi password dikh raha hai to image ko leaked maaniye—secret rotate karein aur Dockerfile theek karein, aur demo mein sirf `APP_MODE=demo` jaisa placeholder rakhein. `docker diff` dikhata hai ki container ki writable layer mein kaun si files badli hain. Bahut zyada writes disk bhar sakti hain, isliye database ko is layer mein mat chhodiye; uske liye volume use karein (jo hum agle chapter mein padhenge) taaki image immutable template bani rahe.

### Cache kab tut-ti hai

Jab instruction aur uske inputs pichhli build jaise hi hote hain, to builder purani layer reuse karta hai aur `CACHED` print karta hai. `COPY` ka input file ke bytes hote hain—ek byte bhi badla to woh layer aur uske baad ki saari layers dubara banengi, bhale hi unka text na badla ho. Isliye jo cheezein kam badalti hain unhe pehle rakhein: Java mein pehle `pom.xml` aur dependency download, phir `src`; Node mein pehle `package.json` aur `npm ci`, phir baaki source; Python mein pehle requirements file. Rule har jagah same hai: stable input pehle, aur baar-baar badalne wala input baad mein.

Shuru mein hi `COPY . .` likh dene se caching ka poora faayda khatam ho jaata hai kyunki har file edit par poori chain toot jaati hai. Agar `.git` ko `.dockerignore` mein ignore na kiya jaaye to har commit build context badal deta hai aur `COPY` cache har baar toot jaati hai. `docker history` mein dekhein kaun si layer har build mein nayi ban rahi hai—agar woh sirf dependencies download kar rahi hai, to aapka `COPY` order galat hai.

Kyunki build cache local builder par rehti hai, kisi nayi machine par pehli build slow hona normal hai; iska matlab cache reuse nahi mila, build galat nahi hai. `--no-cache` tabhi chalayein jab aapko lage koi purani layer kharab hai, har commit par nahi. Build log ko upar se padhein: jahan tak `CACHED` hai wahan tak inputs same the, aur pehli line jo `CACHED` nahi hai wahi invalidation ka point hai.

### Delete karne se layer nahi mit-ti

Maan lijiye aapne `RUN echo demo > /tmp/x` chalaya aur agli line mein `RUN rm /tmp/x` kar diya. Final container mein woh file nahi dikhegi, lekin `docker history` mein pehli layer ka size ab bhi dikhega aur koi bhi layers extract karke woh bytes padh sakta hai. Isliye `RUN` mein kabhi secret mat likhein, aur package cache ko bhi usi `RUN` mein `rm` karein jisme install hua tha taaki alag layer na bane. Baad ki `rm` sirf upar ki layer mein file ko hide karti hai; storage tabhi bachta hai jab creation aur deletion ek hi layer mein hon. Multi-stage builds mein purani stage ki layers final image mein copy hi nahi hotin, aur kyunki squash har builder par default nahi hota, same-layer cleanup sabse reliable tarika hai.

Nayi image banane se purana chalta hua container update nahi hota—cache sirf build tez karti hai, jabki purane container ko update karne ke liye naya `docker run` chalana padta hai. Local development mein bind mount ke zariye aap code edits ko bina rebuild ke live dekh sakte hain, jo runtime volume hai na ki build cache. Same tag ko dubara build karne par purani image IDs untagged reh jaati hain; `docker image prune` unhe hata sakta hai jab koi container unhe use na kar raha ho, lekin saath mein kaam ki cache bhi saaf ho sakti hai, isliye prune karne se pehle `docker system df` zaroor check karein.

Beech ka sahi tarika yeh hai: dependencies ke liye ek layer, source ke liye ek layer, aur cleanup usi `RUN` mein jahan install hua. Ek hi bade `RUN` mein sab kuch daal dene se cache bekaar ho jaata hai kyunki chhota sa change bhi poori command dubara chala deta hai.

| | `COPY . .` pehle | Dependencies pehle |
| --- | --- | --- |
| Kya hai | Poora source ek hi copy | Stable file, phir download, phir source |
| Syntax | `COPY . .` phir `RUN mvn` | `COPY pom.xml` phir `RUN`, phir `COPY src` |
| Kab use karo | Ek chhoti image jisme koi dependency step nahi | Dependency download mehnga ho |
| Speed ya memory | Har edit poori chain todti hai | Source edit sirf baad ki layer todti hai |
| Common pitfall | `.git` har commit pe cache tod de | `COPY . .` ko baad mein bhi pehle rakh dena |

Dependencies pehle choose karo jab download slow ho, kyunki source har commit badalta hai aur stable file cache ko zinda rakhti hai.

## Example

Sizes example hain. `0B` wala step aksar `ENV` ya `USER` hota hai. Secret is output mein nahi hai.

```bash image-history.sh
docker history demo-api:1
```

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

Doosri build mein dependency step `CACHED` reh sakta hai aur source `COPY` ke baad wala step naya hota hai. 

```bash build-cache.sh
docker build -t demo-api:1 .
```

```output
=> CACHED [deps 1/1] RUN mvn -q dependency:go-offline
=> [build 2/2] COPY src src
=> exporting to image
```

Pehli table layer ka extra size dikhati hai. Doosri log reuse aur naya step dikhati hai. Yeh page build nahi karti.

Khud try karo. Baad ki `rm` image ko chhota kyun nahi karti, aur `CACHED` ke baad ki lines nayi kyun hoti hain?

:::answer
Delete upper layer mein hide karta hai. Pehli layer ke bytes image mein rehte hain. Cleanup usi `RUN` mein karo. `CACHED` ka matlab input same tha. Pehli line jo `CACHED` nahi, uske baad ki layers dubara banti hain, chahe unka text na badla ho.
:::

## Common mistakes

- `COPY . .` ko dependency download se pehle rakhna. Har source edit slow layer ko tod deti hai.
- `.git` ko context mein chhod dena. Har commit cache todta hai, chahe source logic same ho.
- Baad ki `RUN` mein file delete karke sochna ki image chhoti ho gayi. Purani layer ka size rehta hai.
- `--no-cache` ko har build pe chala dena. Shaq pe use karo. Roz chalaoge to reuse khatam ho jaata hai.
- Nayi image ko purane container ka update samajhna. Naya code dekhne ke liye naya `docker run` chahiye.

## Summary

- **Stack.** Neeche ki layers read-only aur shared hain. Writable layer har container ki apni hoti hai.
- **Cache.** Instruction aur input same hon to `CACHED` rehti hai. Ek badli file uske baad sab todti hai.
- **Order.** Stable dependency pehle, source baad. `COPY . .` yeh faayda mita deti hai.
- **Delete.** Baad ki `rm` bytes hide karti hai. Cleanup usi `RUN` mein karo jahan install hua.
- **History.** `0B` aksar metadata hai. Badi layer package cache ya secret ho sakti hai.

Agle chapter Volumes mein aap named volume aur bind mount padhoge.

## Practice

1. Do containers ek image share karte hain, phir bhi ek ki file doosre mein kyun nahi dikhti?

:::answer
Woh neeche ki read-only layers share karte hain. Har container ki writable layer alag hoti hai. Pehli likhai copy-on-write se upar copy banati hai. Base file nahi badalti. `docker diff` us container ke changes dikhata hai. Bahut likhai har container ki copy bana kar disk bhar sakti hai. Database is layer mein mat rakho.
:::

2. Java Dockerfile mein `COPY` ka order kya hona chahiye, aur kyun?

:::answer
Pehle `pom.xml` ya build file, phir dependency download, phir source. Dependency file tab badalti hai jab library badle. Source har commit badal sakta hai. Is order se source edit download ko nahi chhedti. `COPY . .` yeh faayda mita deti hai. `.git` ko ignore karo, warna har commit context badalta hai. Gradle mein bhi build file pehle, source baad.
:::

## Interview Q&A

:::qa
Image layer aur container writable layer ka farq kya hai?
---
Image layers read-only hain aur kai containers unhe share karte hain. Writable layer sirf us container ki hai. Pehli likhai copy-on-write se upar copy banati hai. Base file nahi badalti, isliye do containers ek doosre ka data nahi dekhte.

Bahut likhai disk bhar sakti hai. `docker diff` changes dikhata hai. Database ko is layer mein mat chhodo. Volume alag storage hai.
:::

:::qa
Cache invalidation ka rule kya hai?
---
Instruction aur input same hon to layer `CACHED` rehti hai. `COPY` ki input file bytes hain. Ek byte badla to woh layer aur uske baad ki saari layers dubara banti hain. Stable input pehle likho, source baad mein.

`--no-cache` poori chain todta hai. Use shaq pe chalao, har commit pe nahi. Doosri machine ki pehli build slow ho sakti hai, kyunki cache local hai. Slow build ko galat build mat kaho.
:::

:::qa
File delete karne ke baad image badi kyun rehti hai?
---
Baad ki layer file ko hide karti hai. Pehli layer ke bytes image mein rehte hain. Final container mein file nahi dikhti, history mein size dikhti hai. Jo layers nikaale woh data padh sakta hai.

Install aur `rm` ko ek hi `RUN` mein rakho. Secret ko alag layer mein mat likho. Squash pe depend mat karo. Same-layer cleanup portable hai.
:::

:::qa
`docker history` review mein kya batati hai?
---
Har layer ka command aur extra size. `0B` aksar `ENV`, `USER`, ya `EXPOSE` hota hai. Badi `RUN` package cache ya secret ho sakti hai. `--no-trunc` poori line dikhata hai.

Agar `ENV` mein password ho to image leak hai. Rotate karo. History container start kiye bina padhi ja sakti hai. Yeh Git diff nahi hai. Yeh image ka audit hai.
:::

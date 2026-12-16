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

Galat order pe `COPY` har edit pe dependency download dubara chala deti hai, aur build slow ho jaati hai bina code ke logic badle. Interviewer cache invalidation aur yeh poochta hai ki baad ki `rm` purani layer kyun nahi chhoti karti. Asli job mein aap `docker history` se badi layer dhundhte ho aur stable file ko source se pehle rakhte ho. `CACHED` reuse hai, aur pehli line jo `CACHED` nahi wahi reason hai. Yeh chapter woh stack aur uska reuse hai.

## Definition

Image stack of layers hai. Har layer ek instruction ka result hai, aksar `RUN`, `COPY`, ya `ADD`. English mein inhe image layers kehte hain. Neeche ki layers read-only hoti hain aur kai containers unhe share karte hain. Container ke upar ek patli writable layer hoti hai. Jab process neeche ki file ko pehli baar likhta hai, change us writable layer mein copy hota hai. Base file waise ki waise rehti hai. Is copy-on-write ki wajah se do containers ek doosre ki likhai nahi dekhte.

Chhota example: `COPY pom.xml` phir dependency `RUN`, phir `COPY src`. Source badle to sirf baad ki layer tut-ti hai. Pehli layer `CACHED` rehti hai.

## How it works

### Read-only stack aur history

Layer ka ID content se aata hai. Same Dockerfile aur same context same IDs de sakte hain. Koi chhota farq, jaise `RUN date`, har baar naya output deta hai aur cache tod deta hai. Aisi `RUN` se bacho. Metadata instructions, jaise `ENV`, `LABEL`, aur `USER`, aksar files add nahi karti. `docker history demo-api:1` har layer ka command aur extra size dikhata hai. Size us layer ka apna extra hai, poori image ka total har line pe nahi. `0B` ka matlab us step ne files add nahi ki. Badi `RUN` ko dekho. `--no-trunc` poori command dikhata hai, kyunki lamba text cut ho sakta hai.

History container start kiye bina padhi ja sakti hai. Agar `ENV` mein password ho to image leak maano. Secret rotate karo aur Dockerfile theek karo. Demo history mein sirf `APP_MODE=demo` hona chahiye. `docker diff` container woh files dikhata hai jo writable layer mein badli hain. Bahut saari likhai har container ki copy bana kar disk bhar sakti hai. Database ko is layer mein mat chhodo. Volume agle chapter ka topic hai. Yahan yaad rakho: image immutable template rehti hai.

### Cache kab tut-ti hai

Agar instruction aur uske inputs same hain, builder purani layer reuse karta hai aur `CACHED` print karta hai. `COPY` ki input file bytes hain. Ek byte badla to woh layer aur uske baad ki saari layers dubara banti hain, chahe unka text na badla ho. Isliye kam badalne wali cheez pehle likho. Java mein pehle `pom.xml`, phir dependency download, phir source. Node mein `package.json` pehle, phir `npm ci`, phir baaki source. Python mein requirements pehle. Idea same hai: stable input pehle, changing input baad. Exact tool goal se zyada order matter karta hai.

`COPY . .` ek hi line mein order ka fayda mita deti hai. Woh line har file change pe tut-ti hai. `.git` ignore na ho to har commit context badalta hai aur `COPY` cache har baar tut-ti hai. Log mein context size dekho. Phir history dekho kaun si layer baar baar nayi hai. Jo layer har build mein nayi ho aur usme sirf dependency download ho, order galat hai.

Cache local builder ki hai. Doosri machine pe pehli build slow hogi. Yeh galat build nahi hai. Reuse nahi mila. `--no-cache` poori chain dubara banata hai. Use tab chalao jab shaq ho ki purani layer galat hai, har commit pe nahi. Roz `--no-cache` time barhaata hai. Build log ko upar se padho. Jab tak `CACHED` hai, inputs same the. Pehli line jo `CACHED` nahi, wahi invalidation hai. Slow build ka error nahi hota. Uska reason order hota hai.

### Delete layer nahi mitati

`RUN echo demo > /tmp/x` aur agla `RUN rm /tmp/x`. Final container mein file nahi dikhti. `docker history` mein pehli layer ka size ab bhi hai. Jo image ki layers nikaale, woh bytes padh sakta hai. Isliye secret ko `RUN` mein mat likho. Package cache ke liye bhi yahi hai: `rm` usi `RUN` ke andar karo jisme install hua, taaki alag layer na bane. Upper layer file ko hide karti hai. Storage tabhi jaata hai jab delete usi layer creation ke andar ho. Multi-stage final image mein purani stage ki layers copy nahi karta. Woh baad ka chapter hai. Yahan same-layer cleanup kaafi hai. Squash har builder pe default nahi hai. Uspe depend mat karo.

Nayi image purane container ko update nahi karti. Cache sirf build ko tez karti hai. Purana container purani layers pe rehta hai. Naya code dekhne ke liye naya `docker run` chahiye. Bind mount dev mein source ko live dikha sakta hai. Woh volume hai, layer cache nahi. Dono ko mix mat karo. Cache build time hai. Mount run time hai. Same tag dubara build purani image ID chhod sakti hai. `docker image prune` unhe hata sakti hai jab koi container use na kare, aur saath mein useful cache bhi. Pehle `docker system df` ya image list dekho. Roz prune mat karo bina samjhe.

Layer count khud trophy nahi hai. Ek hi `RUN` mein poori duniya daal dena cache ko bekaar kar deta hai, kyunki koi bhi change poori `RUN` dubara chalati hai. Bahut saari chhoti layers bhi overhead hain. Beech ka rasta: dependency ek layer, source ek layer, cleanup usi layer mein jahan install hua.

| | `COPY . .` pehle | Dependencies pehle |
| --- | --- | --- |
| Kya hai | Poora source ek hi copy | Stable file, phir download, phir source |
| Syntax | `COPY . .` phir `RUN mvn` | `COPY pom.xml` phir `RUN`, phir `COPY src` |
| Kab use karo | Ek chhoti image jisme koi dependency step nahi | Dependency download mehnga ho |
| Speed ya memory | Har edit poori chain todti hai | Source edit sirf baad ki layer todti hai |
| Common pitfall | `.git` har commit pe cache tod de | `COPY . .` ko baad mein bhi pehle rakh dena |

Dependencies pehle choose karo jab download slow ho, kyunki source har commit badalta hai aur stable file cache ko zinda rakhti hai.

## Example

Sizes example hain. `0B` wala step aksar `ENV` ya `USER` hota hai. Secret is output mein nahi hai. Neeche ka text example output hai, live server nahi.

```bash image-history.sh
docker history demo-api:1
```

Neeche ka text example output hai, live server nahi.

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

Doosri build mein dependency step `CACHED` reh sakta hai aur source `COPY` ke baad wala step naya hota hai. Neeche ka text example output hai, live server nahi.

```bash build-cache.sh
docker build -t demo-api:1 .
```

Neeche ka text example output hai, live server nahi.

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

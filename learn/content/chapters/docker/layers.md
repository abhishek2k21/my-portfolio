---
title: "Layers and Cache"
slug: layers
section: docker
code: none
description: "Har Dockerfile instruction layer bana sakti hai, cache kab reuse hoti hai, aur delete purani layer kyun nahi mitati."
tags: [docker, layers, cache]
---

## Introduction

Image stack of layers hai. Har layer ek instruction ka result hai, aksar RUN, COPY, ya ADD. Neeche ki layers read-only hoti hain. Container ke upar ek patli writable layer hoti hai. Jab process file badalta hai, change us writable layer mein likhta hai, base image mein nahi. Isliye do containers ek hi image share kar sakte hain aur ek doosre ki likhai nahi dekhte. docker history image ki layers dikhata hai, size ke saath. Size us layer ka apna extra hai, poori image ka total har line pe nahi. Interview mein union filesystem ka naam lo, phir yeh simple picture bolo.

Cache is stack ka fayda hai. Agar instruction aur uske inputs same hain, Docker purani layer reuse karta hai aur CACHED print karta hai. COPY ki input file bytes hain. File ka ek byte badla to woh layer aur uske baad ki saari layers dubara banti hain. Isliye kam badalne wali cheez pehle likho: base, dependencies, phir source. Baad ki RUN mein file delete karne se pehli layer chhoti nahi hoti. Purana data image mein reh jaata hai. Secret ke liye yahi reason tha. Yeh site history command nahi chalati. Output example hai.

## 1. Stack

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Stack
subtitle: Jaise Amazon Stack dikhaye
nodes: Lower | Upper | Copy
captions: share | write | up
pill: ok | focus
step: 1. Lower | Neeche ki layers kai containers share karte hain. | focus: 0
step: 2. Upper | Upar ki writable layer sirf us container ki hai. | focus: 1
step: 3. Copy | Badlav copy-on-write se upar aata hai. | focus: 2
:::

### 1.1 Read-only neeche

:::steps
title: Read-only neeche
subtitle: Jaise Amazon aur Read-only neeche
nodes: Lower | Upper | Copy
captions: share | write | up
pill: ok | focus
step: 1. Lower | Neeche ki layers kai containers share karte hain. | focus: 0
step: 2. Upper | Upar ki writable layer sirf us container ki hai. | focus: 1
step: 3. Copy | Badlav copy-on-write se upar aata hai. | focus: 2
:::

Jab container ek file ko pehli baar likhta hai jo neeche ki layer mein thi, Docker us file ki copy writable layer mein bana leta hai. Isse copy-on-write kehte hain. Base file waise ki waise rehti hai. Doosra container apni copy banata hai. Isliye image immutable template rehti hai. docker diff container woh files dikha sakta hai jo writable layer mein badli hain. Bahut saari likhai image ko slow aur badi bana sakti hai, kyunki har container apni copy rakhta hai. Database ko is layer mein mat chhodo. Volume agle chapter ka jawab hai.

Layer ka ID content se aata hai, Git blob ki tarah, lekin yahan instruction ka result hai. Same Dockerfile aur same context same IDs de sakte hain. Koi chhota farq, jaise clock wala RUN date, cache ko tod sakta hai kyunki output har baar badalta hai. Aisi RUN se bacho. Metadata instructions, jaise ENV aur LABEL, bhi cache key ka hissa ho sakte hain. Detail builder pe depend karti hai. BuildKit modern builder hai. Purana builder bhi layers dikhata hai. Interview mein builder ka naam optional hai. Order aur invalidation zaroori hain.

### 1.2 History padhna

:::steps
title: History padhna
subtitle: Jaise Amazon aur History padhna
nodes: Hist | Size | Missing
captions: list | extra | gone
pill: ok | focus
step: 1. Hist | docker history layers upar se neeche dikhata hai. | focus: 0
step: 2. Size | Size us step ka extra data hai. | focus: 1
step: 3. Missing | 0B aksar metadata step hota hai. | focus: 2
:::

docker history demo-api:1 har layer ka created command dikhata hai, chhota sa. Lamba RUN cut ho sakta hai. --no-trunc poora dikhata hai. Size 0B ka matlab us step ne files add nahi ki, jaise ENV ya USER. Badi size wali RUN ko dekho. Agar apt-get update aur install alag layers hain, aur cleanup baad mein hai, to beech ki layer packages ka cache pakde hue hai. Use ek RUN mein jodo. History se aap yeh bina container start kiye dekh sakte ho. Yeh image review ka tool hai.

History company ka secret bhi dikha sakti hai agar kisi ne use ENV mein daal diya. Isliye demo history mein sirf APP_MODE=demo hai. Real token wahan nahi hona chahiye. Agar aap history mein password dekho, image ko leak maano, secret rotate karo, aur Dockerfile theek karo. Layer delete se purana push registry se apne aap nahi mit-ta. Registry ka digest ab bhi ho sakta hai. Yeh thoda operational hai. Interview mein itna bolo: history read-only audit hai, aur galat ENV usme dikhta hai.

## 2. Cache kab tut-ti hai

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Cache kab tut-ti hai
subtitle: Jaise Amazon Cache kab tut-ti hai dikhaye
nodes: Deps | Src | After
captions: first | later | rebuild
pill: ok | focus
step: 1. Deps | Dependencies pehle copy karo. | focus: 0
step: 2. Src | Source baad mein copy karo. | focus: 1
step: 3. After | Badli hui line ke baad sab rebuild hota hai. | focus: 2
:::

### 2.1 Instruction order

:::steps
title: Instruction order
subtitle: Jaise Amazon aur Instruction order
nodes: Deps | Src | After
captions: first | later | rebuild
pill: ok | focus
step: 1. Deps | Dependencies pehle copy karo. | focus: 0
step: 2. Src | Source baad mein copy karo. | focus: 1
step: 3. After | Badli hui line ke baad sab rebuild hota hai. | focus: 2
:::

Java project mein pehle dependency file copy karo, jaise pom.xml, phir dependency download RUN, phir source COPY. Jab aap sirf ek .java file badalte ho, dependency layer CACHED rehti hai. Agar aap pehle poora source copy kar do, har edit dependency download dubara chalati hai. Woh slow aur mehnga hai. Order ka yeh rule sirf Java ka nahi. Node mein package.json pehle, phir npm ci, phir baaki source. Python mein requirements pehle. Idea same hai: stable input pehle, changing input baad.

Cache local builder ki hai. Doosri machine pe pehli build slow hogi. CI cache alag se configure hoti hai. Bina cache ke build ko galat mat samajhna. Woh sirf reuse nahi mila. --no-cache poori build dubara karta hai. Use tab chalao jab aapko shaq ho ki purani layer galat hai, roz nahi. Roz --no-cache CI time barhaata hai. Team ko cache key samajhni chahiye, random bust nahi. Sample output mein ek step CACHED hai aur COPY ke baad wala step naya hai.

### 2.2 Delete layer nahi mitati

:::steps
title: Delete layer nahi mitati
subtitle: Jaise Amazon aur Delete layer nahi mitati
nodes: Add | Del | Sum
captions: keep | hide | big
pill: ok | focus
step: 1. Add | Pehli RUN file add karti hai. | focus: 0
step: 2. Del | Baad ki RUN use hide karti hai. | focus: 1
step: 3. Sum | Total size dono layers ka sum hai. | focus: 2
:::

RUN echo secret > /tmp/x aur agla RUN rm /tmp/x. Final container mein file nahi dikhti. docker history mein pehli layer ka size ab bhi hai. Koi bhi jo image ki layers nikaale, file padh sakta hai. Isliye secret ko RUN mein mat likho. Package cache ke liye bhi yahi hai: rm usi RUN ke andar karo jisme install hua, taaki alag layer na bane. Multi-stage is problem ka doosra hal hai. Final stage sirf woh files COPY karti hai jo chahiye. Purani stage ki layers final image mein nahi jaatin.

Whiteout ek implementation detail hai: upper layer neeche ki file ko hide karti hai. Aapko whiteout ka binary format nahi yaad karna. Aapko result yaad karna hai. Delete dikhta hai, storage nahi jaata, jab tak delete usi layer creation ke andar na ho. Squash ya multi-stage final image ko chhota karte hain. docker build --squash har builder pe default nahi hai. Uspe depend mat karo. Clean RUN aur multi-stage portable hain. Interview mein whiteout optional hai. Same-layer cleanup zaroori hai.

## 3. Java order

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Java order
subtitle: Jaise Amazon Java order dikhaye
nodes: Pom | Go | Src
captions: deps | offline | last
pill: ok | focus
step: 1. Pom | pom.xml dependencies describe karta hai. | focus: 0
step: 2. Go | Dependency download uske baad ho sakta hai. | focus: 1
step: 3. Src | Source last copy hota hai. | focus: 2
:::

### 3.1 Pehle pom

:::steps
title: Pehle pom
subtitle: Jaise Amazon aur Pehle pom
nodes: Pom | Go | Src
captions: deps | offline | last
pill: ok | focus
step: 1. Pom | pom.xml dependencies describe karta hai. | focus: 0
step: 2. Go | Dependency download uske baad ho sakta hai. | focus: 1
step: 3. Src | Source last copy hota hai. | focus: 2
:::

Maven project mein pom.xml tabhi badalta hai jab dependency badle. Source har commit pe badal sakta hai. Agar COPY pom.xml pehle hai aur RUN mvn dependency:go-offline uske baad, to source edit dependency layer ko nahi todti. Phir COPY src src cache todti hai aur sirf compile dubara hota hai. Yeh multi-stage ke andar bhi kaam karta hai. Exact Maven goal yaad rakhna zaroori nahi. Order yaad rakho. Gradle mein build file pehle, phir dependencies, phir source. Same picture.

Agar aap COPY . . ek hi line mein karte ho, order ka fayda khatam. Woh line har file change pe tut-ti hai, .dockerignore ke baad bhi. .git ignore karo warna har commit context badalta hai aur COPY cache har baar tut-ti hai. Yeh slow CI ka common reason hai. Log mein context size dekho. Phir history dekho kaun si layer baar baar nayi hai. Jo layer har build mein nayi ho aur usme sirf dependency download ho, order galat hai.

### 3.2 Cache ko debug

:::steps
title: Cache ko debug
subtitle: Jaise Amazon aur Cache ko debug
nodes: Log | Bust | No
captions: cached | why | flag
pill: ok | focus
step: 1. Log | CACHED line reuse dikhati hai. | focus: 0
step: 2. Bust | Pehli non-cached line reason hai. | focus: 1
step: 3. No | --no-cache poori chain todta hai. | focus: 2
:::

Build log ko upar se padho. Jab tak CACHED hai, inputs same the. Pehli line jo CACHED nahi, wahi invalidation hai. Uske baad sab naye hain, chahe unka text na badla ho. Log ko aakhri error tak mat jump karo jab problem slow build ho. Slow build ka error nahi hota. Uska reason order hota hai. Ek baar --no-cache chala kar compare karo ki time kahan gaya. Phir cache wapas on karke order theek karo. Har commit pe --no-cache chhod dena optimization nahi hai.

Registry cache aur local cache alag ho sakte hain. CI agent naya ho to local cache khali hota hai. Kuch teams registry mein cache layers push karti hain. Woh advanced setup hai. Is chapter mein local history aur order kaafi hain. Agar do developers ka build time bahut alag hai, pehle yeh dekho ki ek ke paas cache hai aur doosre ke paas nahi. Dono ke Dockerfile same ho sakte hain. Farq machine ka hai. Company ka exact CI minute yahan invent nahi karna.

## 4. Review

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Review
subtitle: Jaise Amazon Review dikhaye
nodes: Order | Run | Hist
captions: stable | one | size
pill: ok | focus
step: 1. Order | Stable files pehle hain. | focus: 0
step: 2. Run | Install aur cleanup ek RUN mein hain. | focus: 1
step: 3. Hist | History mein ajeeb badi layer nahi hai. | focus: 2
:::

### 4.1 Kya dekhna hai

:::steps
title: Kya dekhna hai
subtitle: Jaise Amazon aur Kya dekhna hai
nodes: Order | Run | Hist
captions: stable | one | size
pill: ok | focus
step: 1. Order | Stable files pehle hain. | focus: 0
step: 2. Run | Install aur cleanup ek RUN mein hain. | focus: 1
step: 3. Hist | History mein ajeeb badi layer nahi hai. | focus: 2
:::

PR review mein Dockerfile ko upar se neeche padho jaise cache padhega. Pehli COPY kya hai? Agar woh poora source hai aur uske baad dependency download hai, comment karo. RUN mein rm hai ya nahi, usi block mein? ENV mein kuch secret jaisa to nahi? History locally chala kar size dekho jab image badi lage. Yeh review language chapter ke commands se judi hai. Aap Git diff bhi dekh rahe ho aur image layers bhi. Dono alag artifacts hain.

Layer count khud ek trophy nahi hai. Ek hi RUN mein poori duniya daal dena cache ko bekaar kar deta hai, kyunki koi bhi change poori RUN dubara chalati hai. Bahut saari chhoti layers bhi metadata overhead hain. Beech ka rasta: dependency ek layer, source ek layer, cleanup usi layer mein jahan install hua. Yeh rule yaad rakho. Exact count company policy nahi hai. Koi number invent mat karo.

### 4.2 Galat expectation

:::steps
title: Galat expectation
subtitle: Jaise Amazon aur Galat expectation
nodes: Edit | Build | Run
captions: live | new | new
pill: ok | focus
step: 1. Edit | Source edit purane container mein nahi ghushta. | focus: 0
step: 2. Build | Nayi image ke liye naya build chahiye. | focus: 1
step: 3. Run | Naya container nayi image se chalu karo. | focus: 2
:::

Log sochte hain ki file save karte hi container update ho gaya. Nahi. Build cache nayi image banane mein madad karta hai. Purana container purani layers pe hai. Aapko naya tag ya same tag se naya build, phir naya run chahiye. Bind mount dev mein source ko live dikha sakta hai. Woh volume chapter hai, layer cache nahi. Dono ko mix mat karo. Cache build time hai. Mount run time hai.

Same tag dubara build karne pe purana image ID orphan ho sakta hai, jaise Git mein purani commit. docker images dangling dikha sakta hai. docker image prune unhe hataata hai jab koi container use na kare. Prune se pehle list dekho. Disk bharna layers ki wajah se hota hai, sirf containers ki wajah se nahi. docker system df summary deta hai. Use kabhi kabhi dekho. Roz prune mat karo bina samjhe, kyunki aap cache bhi mita dete ho aur agli build slow ho jaati hai.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Sizes example hain. 0B wala step aksar ENV ya USER hota hai. Secret is output mein nahi hai.

```bash image-history.sh
docker history demo-api:1
```

Example output, CI mein nahi chalta:

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
456789abcdef   2 minutes ago  RUN useradd --uid 10001 appuser                  4.2kB
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

Doosri build mein dependency step CACHED reh sakta hai aur source COPY ke baad wala step naya hota hai. Yeh log example hai.

```bash build-cache.sh
docker build -t demo-api:1 .
```

Example output, CI mein nahi chalta:

```output
=> CACHED [deps 1/1] RUN mvn -q dependency:go-offline
=> [build 2/2] COPY src src
=> exporting to image
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
line: Lower layers are read-only and shared. The writable layer is per container. | Neeche ki layers read-only aur shared hain. Writable layer har container ki apni hai.
line: One changed file rebuilds that layer and everything after it. | Ek badli file us layer ko aur uske baad sab ko rebuild karti hai.
line: I copy dependencies before source so the slow layer stays cached. | Main source se pehle dependencies copy karta hoon taaki slow layer cached rahe.
line: Deleting a file in a later layer does not erase the earlier bytes. | Baad ki layer mein delete pehle ke bytes nahi mitata.
line: CACHED means reuse. The first line without it is the reason. | CACHED ka matlab reuse hai. Pehli line jo bina uske hai, wahi reason hai.
line: A new image does not update the old container. I need a new run. | Nayi image purane container ko update nahi karti. Mujhe naya run chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Stack.** Jab container ek file ko pehli baar likhta hai jo neeche ki layer mein thi, Docker us file ki copy writable layer mein bana leta hai. Isse copy-on-write kehte hain. Base file waise ki waise rehti hai. Doosra container apni copy banata hai. Isliye image immutable template rehti hai. docker diff container woh files dikha sakta hai jo writable layer mein badli hain. Bahut saari likhai image ko slow aur badi bana sakti hai, kyunki har container apni copy rakhta hai. Database ko is layer mein mat chhodo. Volume agle chapter ka jawab hai.
- **2. Cache kab tut-ti hai.** Java project mein pehle dependency file copy karo, jaise pom.xml, phir dependency download RUN, phir source COPY. Jab aap sirf ek .java file badalte ho, dependency layer CACHED rehti hai. Agar aap pehle poora source copy kar do, har edit dependency download dubara chalati hai. Woh slow aur mehnga hai. Order ka yeh rule sirf Java ka nahi. Node mein package.json pehle, phir npm ci, phir baaki source. Python mein requirements pehle. Idea same hai: stable input pehle, changing input baad.
- **3. Java order.** Maven project mein pom.xml tabhi badalta hai jab dependency badle. Source har commit pe badal sakta hai. Agar COPY pom.xml pehle hai aur RUN mvn dependency:go-offline uske baad, to source edit dependency layer ko nahi todti. Phir COPY src src cache todti hai aur sirf compile dubara hota hai. Yeh multi-stage ke andar bhi kaam karta hai. Exact Maven goal yaad rakhna zaroori nahi. Order yaad rakho. Gradle mein build file pehle, phir dependencies, phir source. Same picture.
- **4. Review.** PR review mein Dockerfile ko upar se neeche padho jaise cache padhega. Pehli COPY kya hai? Agar woh poora source hai aur uske baad dependency download hai, comment karo. RUN mein rm hai ya nahi, usi block mein? ENV mein kuch secret jaisa to nahi? History locally chala kar size dekho jab image badi lage. Yeh review language chapter ke commands se judi hai. Aap Git diff bhi dekh rahe ho aur image layers bhi. Dono alag artifacts hain.

## Practice Questions

1. Do containers ek image kaise share karte hain?

:::answer
**Jawab:** Woh neeche ki read-only layers share karte hain. Har container ki writable layer alag hoti hai.

1. Likhai copy-on-write se upar aati hai.
2. Base file nahi badalti.
3. docker diff container changes dikhata hai.
4. Database is layer mein mat rakho.

**Edges:** Bahut likhai har container ki copy bana kar disk bhar sakti hai.
:::

2. Cache kab rebuild karta hai?

:::answer
**Jawab:** Jab instruction ya uski input badle. COPY pe file bytes input hain.

1. Us line ke baad ki layers bhi nayi banti hain.
2. CACHED ka matlab reuse hai.
3. Stable file pehle rakho.
4. --no-cache poori chain todta hai.

**Edges:** RUN date jaise changing output cache ko har baar todte hain.
:::

3. Baad ki rm purani layer kyun nahi chhoti karti?

:::answer
**Jawab:** Delete upper layer mein hide karta hai. Pehli layer ka data image mein rehta hai.

1. Final container mein file gayab dikhti hai.
2. history size ab bhi dikhati hai.
3. Cleanup usi RUN mein karo.
4. Secret is tarah leak hota hai.

**Edges:** Multi-stage final image mein purani stage ki layers copy nahi karta.
:::

4. Java Dockerfile mein COPY ka order kya hona chahiye?

:::answer
**Jawab:** Pehle pom ya build file, phir dependency download, phir source.

1. Source har commit badal sakta hai.
2. Dependency file kam badalti hai.
3. COPY . . order ka fayda mita deta hai.
4. .git ignore na ho to cache har commit tut-ti hai.

**Edges:** Gradle mein bhi build file pehle, source baad.
:::

5. docker history mein 0B ka matlab kya hai?

:::answer
**Jawab:** Us step ne files add nahi ki. Aksar ENV, USER, ya EXPOSE aise hote hain.

1. Badi RUN ko dhyan se dekho.
2. --no-trunc poori command dikhata hai.
3. ENV secret history mein dikh jaata hai.
4. Size us layer ka extra hai.

**Edges:** History audit hai. Password dikhe to secret rotate karo.
:::

6. Purana container nayi layer kab leta hai?

:::answer
**Jawab:** Khud kabhi nahi. Naya build aur naya run chahiye.

1. Cache sirf build ko tez karti hai.
2. Bind mount dev mein alag cheez hai.
3. Same tag dubara build purani ID chhod sakta hai.
4. Prune se pehle list dekho.

**Edges:** Roz ka --no-cache cache ka fayda mita deta hai.
:::

## Assignment

Ek chhota Dockerfile likho jisme pehle ek stable file COPY ho, phir ek RUN, phir source COPY. Do baar build karo: pehli baar sab naya, doosri baar sirf source badal kar. Log mein kaun si line CACHED rahi, likho. Phir jaan bujh kar ek RUN mein file likho aur agli RUN mein delete karo, docker history se size dekho. Secret shabd ki jagah demo likho. Company image ka history paste mat karna. Docker na ho to order ka reason apne words mein likho.

## Q&A

:::qa
Image layer aur container writable layer ka farq kya hai?
---
Image layers read-only hain aur kai containers unhe share karte hain. Writable layer sirf us container ki hai. Pehli likhai copy-on-write se upar copy banati hai. Base file nahi badalti.

Isliye do containers ek doosre ka data nahi dekhte. Bahut likhai disk bhar sakti hai. Database ko volume mein rakho, is layer mein nahi. docker diff changes dikhata hai.
:::

:::qa
Cache invalidation ka rule kya hai?
---
Instruction aur input same hon to layer CACHED rehti hai. COPY ki input file bytes hain. Ek byte badla to woh layer aur uske baad ki saari layers dubara banti hain. Stable input pehle likho, source baad mein.

--no-cache poori chain todta hai. Use shaq pe chalao, har commit pe nahi. Doosri machine ki pehli build slow ho sakti hai kyunki cache local hai. Slow build ko galat build mat kaho.
:::

:::qa
File delete karne ke baad image badi kyun rehti hai?
---
Baad ki layer file ko hide karti hai. Pehli layer ka bytes image mein rehte hain. Final container mein file nahi dikhti, history mein size dikhti hai. Jo layers nikaale woh data padh sakta hai.

Install aur rm ko ek hi RUN mein rakho. Secret ko alag layer mein mat likho. Multi-stage final stage mein sirf chahiye files copy karta hai, purani layers nahi. Squash pe depend mat karo.
:::

:::qa
Dependency layer ko source se kaise alag rakhte ho?
---
Pehle pom.xml ya package.json copy karo, dependency command chalao, phir source copy karo. Source edit dependency download ko nahi chhedti. COPY . . yeh faayda mita deta hai.

.git ko dockerignore mein rakho, warna har commit context badalta hai. Context size log mein dekho. Java, Node, aur Python teeno mein idea same hai. Exact tool goal se zyada order matter karta hai.
:::

:::qa
docker history review mein kya batati hai?
---
Har layer ka command aur extra size. 0B aksar metadata hota hai. Badi RUN package cache ya secret ho sakti hai. --no-trunc poori line dikhata hai.

Agar ENV mein password ho to image leak hai. Rotate karo. History container start kiye bina padhi ja sakti hai. Yeh Git diff nahi hai. Yeh image ka audit hai.
:::

:::qa
Cache hone ka matlab container update ho gaya, kyun galat hai?
---
Cache nayi image jaldi banati hai. Purana container purani layers pe hi rehta hai. Naya code dekhne ke liye naya run chahiye. Bind mount dev mein source ko live dikha sakta hai, woh alag mechanism hai.

Same tag dubara build purani image ID chhod sakti hai. Prune unhe hata sakti hai aur saath mein useful cache bhi. Pehle docker system df ya images list dekho.
:::


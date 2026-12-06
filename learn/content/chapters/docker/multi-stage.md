---
title: "Multi-stage Builds"
slug: multi-stage
section: docker
code: none
description: "Build stage mein JDK rehta hai. Final stage sirf jar aur JRE copy karti hai, compiler nahi."
tags: [docker, multi-stage, dockerfile]
---

## Introduction

Multi-stage Dockerfile mein ek se zyada FROM hote hain. Pehla stage build karta hai. Usme JDK, Maven, aur source ho sakte hain. Aakhri FROM nayi image shuru karta hai, aksar sirf JRE. COPY --from=build us purane stage se sirf jar nikalta hai. Jo aap copy nahi karte, woh final image mein nahi jaata. Isliye compiler, source, aur Maven cache final container mein nahi hote. Image chhoti hoti hai aur usme kam tools hote hain. Stage ka naam AS build se milta hai. Bina naam ke number use ho sakta hai, 0 pehla stage. Naam padhne mein aasan hai.

Final image ka base alag ho sakta hai. Build debian JDK ho sakti hai aur runtime sirf JRE. Dono ka OS compatible rehna chahiye, warna jar to chale lekin native library na mile. Sample dono stages pe eclipse-temurin use karta hai, 21-jdk aur 21-jre. mvnw wrapper hai jo project ke andar hota hai. Agar wrapper na ho to build stage mein Maven install karna padta hai, aur woh bhi final mein copy nahi hota. Yeh site docker build nahi karti. Dockerfile ka shape dikhaya gaya hai. Koi company pipeline ka time yahan nahi hai.

## 1. Do images

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Do images
subtitle: Jaise Netflix Do images dikhaye
nodes: Build | Run | Name
captions: first | last | as
pill: ok | focus
step: 1. Build | Pehla FROM build stage hai. | focus: 0
step: 2. Run | Aakhri FROM final image hai. | focus: 1
step: 3. Name | AS us stage ko naam deta hai. | focus: 2
:::

### 1.1 AS naam

:::steps
title: AS naam
subtitle: Jaise Netflix aur AS naam
nodes: Build | Run | Name
captions: first | last | as
pill: ok | focus
step: 1. Build | Pehla FROM build stage hai. | focus: 0
step: 2. Run | Aakhri FROM final image hai. | focus: 1
step: 3. Name | AS us stage ko naam deta hai. | focus: 2
:::

FROM eclipse-temurin:21-jdk AS build pehli image hai. Uske baad ki COPY aur RUN isi stage mein hain, jab tak agla FROM na aa jaaye. Dusra FROM eclipse-temurin:21-jre nayi khaali image hai. Purani stage ki files apne aap nahi aati. Sirf COPY --from unhe laata hai. Log bhool kar sochte hain doosra FROM pehle ke upar stack hai. Nahi. Woh naya stack hai. History mein aapko Maven nahi dikhna chahiye final image pe. Agar dikhe, to aapne use final stage mein install kar diya, ya galat stage copy ki.

docker build --target build sirf build stage tak rukta hai. Debug ke liye yeh useful hai jab aap dekhna chahte ho jar bani ya nahi. Final tag --target ke bina aakhri stage hai. CI ko aakhri stage chahiye. --target build ko production tag mat do. Warna aap JDK wali badi image chala doge. Tag ko demo-api:1 sirf final pe lagao. Build stage ka tag alag rakho agar debug chahiye, jaise demo-api:build. Sample command final tag dikhati hai.

### 1.2 COPY --from

:::steps
title: COPY --from
subtitle: Jaise Netflix aur COPY --from
nodes: Path | Only | User
captions: jar | need | after
pill: ok | focus
step: 1. Path | Source path us stage ke andar ka hai. | focus: 0
step: 2. Only | Sirf woh file copy karo jo runtime chahiye. | focus: 1
step: 3. User | USER copy aur chown ke baad aata hai. | focus: 2
:::

COPY --from=build /src/target/app.jar app.jar build stage ke target folder se final /app mein jar lata hai. Path galat ho to build fail, no such file. Maven ka default output target/app.jar tabhi hai jab artifact name app ho. Apne pom ke finalName ko dekho. Sample naam app.jar maanta hai. Source tree, tests, aur .m2 cache copy mat karo. Woh final image ko bada karte hain aur unme dependency jars ki extra copy hoti hai jo runtime ko chahiye bhi nahi, kyunki woh app.jar ke andar ya classpath pe alag se hon. Fat jar ek file hai. Thin jar alag libs maangta hai. Sample fat jar maanta hai.

Final stage mein useradd aur chown tab chalte hain jab jar aa chuki ho. USER appuser uske baad. Build stage root reh sakta hai, kyunki woh sirf compile karta hai aur run nahi hota. Final stage non-root hona chahiye, pehle chapter jaisa. Build stage ki security kam matter karti hai runtime se, lekin usme bhi remote script se install karna risk hai. mvnw project ke andar pinned wrapper hai to behtar hai. Internet se curl karke maven lena supply chain ka sawal hai. Sample wrapper use karta hai.

## 2. Cache ab bhi hai

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Cache ab bhi hai
subtitle: Jaise Netflix Cache ab bhi hai dikhaye
nodes: Pom | Dep | Src
captions: first | run | last
pill: ok | focus
step: 1. Pom | pom.xml pehle copy karo. | focus: 0
step: 2. Dep | Dependency download uske baad. | focus: 1
step: 3. Src | Source last, taaki cache bache. | focus: 2
:::

### 2.1 Stage ke andar order

:::steps
title: Stage ke andar order
subtitle: Jaise Netflix aur Stage ke andar order
nodes: Pom | Dep | Src
captions: first | run | last
pill: ok | focus
step: 1. Pom | pom.xml pehle copy karo. | focus: 0
step: 2. Dep | Dependency download uske baad. | focus: 1
step: 3. Src | Source last, taaki cache bache. | focus: 2
:::

Multi-stage cache ko khatam nahi karta. Build stage ke andar wahi order hai: pehle pom, phir dependency goal, phir source. Source edit Maven download ko nahi chalti. Final stage ki COPY --from tab tut-ti hai jab jar badle, jo sahi hai. Agar aap build stage mein COPY . . pehle kar dete ho, to har edit poori dependency layer todti hai. Multi-stage us galti ko nahi bachata. Dono ideas saath chahiye: stage se tools hatao, aur stage ke andar cache order rakho.

BuildKit stages ko parallel chala sakta hai jab woh ek doosre pe depend na karen. Aakhri stage build stage pe depend karti hai, isliye jar ke baad hi copy hoti hai. Parallel ka fayda tab hai jab do independent builds hon. Ek Java app mein fayda kam hai. Interview mein parallel ko magic mat banao. Dependency graph bolo. Final image tabhi start hoti hai jab build stage ka output maujood ho. Fail build stage pe ho to final COPY tak pahunchta hi nahi.

### 2.2 Size check

:::steps
title: Size check
subtitle: Jaise Netflix aur Size check
nodes: Hist | Jdk | Jar
captions: final | absent | present
pill: ok | focus
step: 1. Hist | history final image pe chalao. | focus: 0
step: 2. Jdk | JDK final history mein nahi hona chahiye. | focus: 1
step: 3. Jar | Jar ki layer honi chahiye. | focus: 2
:::

docker history demo-api:1 final layers dikhata hai. Aapko COPY app.jar aur USER dikhna chahiye, mvn ya apt install maven nahi. docker images size compare karo JDK wali single stage se. Farq aksar sau megabytes ka hota hai, lekin exact number base pe depend karta hai. Use company metric mat banao. Idea yeh hai ki compiler gayab hai. Size zero nahi hogi. JRE khud badi hoti hai. Distroless ya jlink aur chhota kar sakte hain. Woh optional next step hai, jab basic multi-stage clear ho.

Agar jar missing hai to COPY fail karega, history banegi hi nahi. Pehle --target build karke us image mein ls karo, docker run --rm --entrypoint ls demo-api:build target. Path confirm karo. Phir final stage ka path wahi rakho. Yeh debug build ko chhote container se karta hai. Entrypoint override ls ko chalata hai, java ko nahi. Production run mein override mat chhodna. Sample final ENTRYPOINT java hai.

## 3. Kya copy na karo

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Kya copy na karo
subtitle: Jaise Netflix Kya copy na karo dikhaye
nodes: Test | M2 | Src
captions: no | no | no
pill: ok | focus
step: 1. Test | Tests final image mein nahi chahiye. | focus: 0
step: 2. M2 | Maven cache final mein nahi chahiye. | focus: 1
step: 3. Src | Source final mein nahi chahiye jab jar hai. | focus: 2
:::

### 3.1 Tests aur cache

:::steps
title: Tests aur cache
subtitle: Jaise Netflix aur Tests aur cache
nodes: Test | M2 | Src
captions: no | no | no
pill: ok | focus
step: 1. Test | Tests final image mein nahi chahiye. | focus: 0
step: 2. M2 | Maven cache final mein nahi chahiye. | focus: 1
step: 3. Src | Source final mein nahi chahiye jab jar hai. | focus: 2
:::

Build stage tests chala sakti hai, RUN ./mvnw test. Final image mein test classes ka koi kaam nahi. Unhe copy mat karo. CI alag step mein test chala sakti hai, container se pehle. Dono theek hain. Sample -DskipTests dikhata hai taaki shape chhoti rahe. Production pipeline tests skip nahi karti. Skip sirf is Dockerfile example ko padhne ke liye hai. Interview mein bolo tests chalte hain, lekin final artifact mein nahi jaate. Artifact woh hai jo aap chalate ho.

.m2 folder Maven ki downloaded jars hai. Woh build stage ke cache ke liye useful hai aur final ke liye nahi. Use COPY mat karo. Agar aap thin jar chalate ho to sirf dependency directory copy karo jo runtime classpath hai, poora .m2 nahi. Fat jar mein woh libs andar hain. Apna packaging jaano. Galat copy se image 200 MB se 800 MB ho jaati hai bina kisi extra feature ke. History mein badi layer ka reason yahi hota hai.

### 3.2 Secrets build mein

:::steps
title: Secrets build mein
subtitle: Jaise Netflix aur Secrets build mein
nodes: Arg | Mount | Demo
captions: care | later | word
pill: ok | focus
step: 1. Arg | ARG build-arg history mein aa sakta hai. | focus: 0
step: 2. Mount | Secret mount advanced feature hai. | focus: 1
step: 3. Demo | Sample mein koi token nahi hai. | focus: 2
:::

Private Maven repo ke liye password chahiye ho sakta hai. Use ARG ke through Dockerfile mein likhna history mein chhod sakta hai. BuildKit secret mount password ko layer mein save kiye bina de sakta hai. Woh tab ka topic hai jab basic stage clear ho. Abhi sample public dependencies maanta hai, koi private repo nahi. Agar aapko token chahiye, use file mein mat likho. CI secret se build time pe do aur final image mein ENV mat banao.

Final stage ka ENV sirf APP_MODE jaisa non-secret ho. Runtime password docker run -e se aaye, image se nahi. Multi-stage is rule ko automatically nahi bachata. Aap final stage mein galat ENV likh sakte ho. Review checklist mein final stage alag se padho. Build stage ki RUN ko final ki ENV se mat milaao. Dono stages do images hain. Unka review bhi do hissa hai.

## 4. Chhote variants

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Chhote variants
subtitle: Jaise Netflix Chhote variants dikhaye
nodes: Jre | Jlink | Less
captions: ok | trim | care
pill: ok | focus
step: 1. Jre | Full JRE pehle theek hai. | focus: 0
step: 2. Jlink | jlink sirf chahiye modules rakh sakta hai. | focus: 1
step: 3. Less | Kam OS ka matlab kam tools, aur kam debug bhi. | focus: 2
:::

### 4.1 jlink aur distroless

:::steps
title: jlink aur distroless
subtitle: Jaise Netflix aur jlink aur distroless
nodes: Jre | Jlink | Less
captions: ok | trim | care
pill: ok | focus
step: 1. Jre | Full JRE pehle theek hai. | focus: 0
step: 2. Jlink | jlink sirf chahiye modules rakh sakta hai. | focus: 1
step: 3. Less | Kam OS ka matlab kam tools, aur kam debug bhi. | focus: 2
:::

jlink custom runtime banata hai, poori JRE nahi. Image aur chhoti ho sakti hai. Galat module list pe app start pe fail hoti hai, class missing. Distroless images mein shell nahi hota. docker exec sh kaam nahi karta. Debug mushkil ho jaata hai. Pehle normal JRE se chalao, jahan exec ho sake. Phir size kaatna. Interview mein bolo ki chhoti image ek tradeoff hai: kam attack surface, kam debugging tools. Dono ko jaano. Sample JRE rakhta hai taaki aap logs aur exec seekh sako.

Alpine pe Java kabhi musl ki wajah se ajeeb fail karta hai. Jab tak aapne test na kiya ho, Temurin debian-based rakho. Multi-stage Alpine ko automatically sahi nahi banata. Base choose karna alag faisla hai. Stage sirf yeh hai ki compiler final mein na ho. Chhoti base uske upar optional hai. Compatibility pehle, size baad mein. Yeh order production mein kam surprise deta hai.

### 4.2 Review do stages

:::steps
title: Review do stages
subtitle: Jaise Netflix aur Review do stages
nodes: Pin | Copy | User
captions: both | narrow | final
pill: ok | focus
step: 1. Pin | Dono FROM pinned hain. | focus: 0
step: 2. Copy | COPY --from sirf jar hai. | focus: 1
step: 3. User | Final USER root nahi hai. | focus: 2
:::

PR mein do FROM dhoondo. Agar ek hi hai aur JDK hai, poochho compiler runtime pe kyun hai. Agar do hain, dekho COPY --from kitna wide hai. COPY --from=build /src /app poora source le aayega. Sirf jar ka path likho. Final USER check karo. Final EXPOSE 8080 ho, 80 nahi, jab non-root ho. ENTRYPOINT exec form ho. Yeh panch checks ek minute mein ho jaate hain. Company pipeline ka screenshot yahan nahi chahiye.

Local build fail ho to pehle build stage. --target build. ls se jar. Phir final. Error no such file path ka hai. Error useradd ka hai to base image mein useradd hai ya nahi. Distroless mein useradd nahi hota. Sample JRE mein hota hai. Tool ko us image pe use karo jisme woh maujood ho. Yeh bhi review ka hissa hai: final base mein jo RUN hai, woh us base pe chalna chahiye.

## 5. Commands aur config

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Config
subtitle: Jaise Netflix config file padhe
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
subtitle: Jaise Netflix config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Do FROM hain. Final image mein Maven nahi aata. skipTests is example ki limitation hai, production pipeline ka rule nahi. app.jar ka naam pom ke finalName pe depend karta hai.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY pom.xml pom.xml
COPY src src
RUN ./mvnw -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser \
 && chown appuser:appuser /app/app.jar
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Example output, CI mein nahi chalta:

```output
Successfully tagged demo-api:1
```

Final history mein mvn nahi hona chahiye. Sizes example hain. Yeh company image ka audit nahi hai.

```bash history-final.sh
docker history demo-api:1
```

Example output, CI mein nahi chalta:

```output
IMAGE          CREATED BY                                      SIZE
abc123def456   ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   USER appuser                                     0B
456789abcdef   COPY --from=build /src/target/app.jar app.jar    18MB
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Netflix ek command chalaye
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
line: The second FROM starts a new image. It does not keep the JDK unless I copy it. | Doosra FROM nayi image shuru karta hai. JDK tabhi rehta hai jab main use copy karoon.
line: I copy the jar, not the source tree and not the Maven cache. | Main jar copy karta hoon, source tree aur Maven cache nahi.
line: Cache order still matters inside the build stage. | Build stage ke andar cache order ab bhi matter karta hai.
line: The production tag belongs on the last stage, not on the JDK stage. | Production tag aakhri stage pe hai, JDK stage pe nahi.
line: A build-arg password can remain in image history. | Build-arg password image history mein reh sakta hai.
line: A smaller base is a tradeoff. I start with a JRE I can debug. | Chhoti base ek tradeoff hai. Main us JRE se shuru karta hoon jise debug kar sakoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do images.** FROM eclipse-temurin:21-jdk AS build pehli image hai. Uske baad ki COPY aur RUN isi stage mein hain, jab tak agla FROM na aa jaaye. Dusra FROM eclipse-temurin:21-jre nayi khaali image hai. Purani stage ki files apne aap nahi aati. Sirf COPY --from unhe laata hai. Log bhool kar sochte hain doosra FROM pehle ke upar stack hai. Nahi. Woh naya stack hai. History mein aapko Maven nahi dikhna chahiye final image pe. Agar dikhe, to aapne use final stage mein install kar diya, ya galat stage copy ki.
- **2. Cache ab bhi hai.** Multi-stage cache ko khatam nahi karta. Build stage ke andar wahi order hai: pehle pom, phir dependency goal, phir source. Source edit Maven download ko nahi chalti. Final stage ki COPY --from tab tut-ti hai jab jar badle, jo sahi hai. Agar aap build stage mein COPY . . pehle kar dete ho, to har edit poori dependency layer todti hai. Multi-stage us galti ko nahi bachata. Dono ideas saath chahiye: stage se tools hatao, aur stage ke andar cache order rakho.
- **3. Kya copy na karo.** Build stage tests chala sakti hai, RUN ./mvnw test. Final image mein test classes ka koi kaam nahi. Unhe copy mat karo. CI alag step mein test chala sakti hai, container se pehle. Dono theek hain. Sample -DskipTests dikhata hai taaki shape chhoti rahe. Production pipeline tests skip nahi karti. Skip sirf is Dockerfile example ko padhne ke liye hai. Interview mein bolo tests chalte hain, lekin final artifact mein nahi jaate. Artifact woh hai jo aap chalate ho.
- **4. Chhote variants.** jlink custom runtime banata hai, poori JRE nahi. Image aur chhoti ho sakti hai. Galat module list pe app start pe fail hoti hai, class missing. Distroless images mein shell nahi hota. docker exec sh kaam nahi karta. Debug mushkil ho jaata hai. Pehle normal JRE se chalao, jahan exec ho sake. Phir size kaatna. Interview mein bolo ki chhoti image ek tradeoff hai: kam attack surface, kam debugging tools. Dono ko jaano. Sample JRE rakhta hai taaki aap logs aur exec seekh sako.

## Practice Questions

1. Doosra FROM pehli stage ko stack kyun nahi karta?

:::answer
**Jawab:** Woh nayi image shuru karta hai. Purani files tabhi aati hain jab COPY --from ho.

1. AS build stage ka naam hai.
2. Maven final history mein nahi dikhna chahiye.
3. --target build sirf pehli stage hai.
4. Production tag aakhri stage pe lagao.

**Edges:** Agar history mein mvn dikhe to galat stage copy hui ya final mein install hua.
:::

2. COPY --from mein path galat ho to kya hota hai?

:::answer
**Jawab:** Build fail hoti hai, no such file. Jar us path pe nahi thi.

1. pom ka finalName path badal sakta hai.
2. --target build karke ls karo.
3. Fat jar ek file hai.
4. Thin jar libs alag maangta hai.

**Edges:** Poora /src copy karna source aur cache ko final mein le aata hai.
:::

3. Multi-stage cache order ko kyun nahi hataata?

:::answer
**Jawab:** Build stage ke andar bhi COPY ka order cache todta hai.

1. pom pehle, source baad.
2. Source edit dependency download nahi chalati.
3. COPY . . yeh faayda mita deta hai.
4. Final COPY tab tut-ti hai jab jar badle.

**Edges:** Parallel stages tab hi hain jab dependency na ho. Final, build pe depend karti hai.
:::

4. Final image mein tests kyun nahi hote?

:::answer
**Jawab:** Tests artifact nahi hain jo aap chalate ho. Woh build ya CI ka kaam hain.

1. Sample skipTests sirf example chhota rakhta hai.
2. Production pipeline tests skip nahi karti.
3. .m2 final mein copy mat karo.
4. Badi layer ka reason extra copy hota hai.

**Edges:** jlink aur distroless chhote hain lekin debug tools bhi kam karte hain.
:::

5. Build-arg password kyun risk hai?

:::answer
**Jawab:** ARG history mein reh sakta hai. Layer use bhool nahi pati.

1. Secret mount advanced option hai.
2. Sample public deps maanta hai.
3. Final ENV mein password mat likho.
4. Runtime -e se do.

**Edges:** Multi-stage galat ENV ko automatic nahi hatata. Final stage alag se padho.
:::

6. Alpine ko multi-stage ka default kyun nahi banate?

:::answer
**Jawab:** Java musl pe ajeeb fail kar sakta hai jab tak test na ho.

1. Temurin debian-based pehle safer hai.
2. Stage ka matlab compiler hataana hai.
3. Chhoti base uske baad optional hai.
4. useradd har base mein nahi hota.

**Edges:** Distroless mein shell nahi, isliye exec sh nahi chalega.
:::

## Assignment

Do FROM wali Dockerfile likho. Pehli JDK AS build, pom aur src ka order cache-friendly ho, package kare. Doosri JRE ho, sirf app.jar COPY --from kare, non-root USER ho, exec-form ENTRYPOINT ho. docker history ka socho: mvn dikhna chahiye ya nahi. Docker ho to --target build se jar path confirm karo, phir final tag. Docker na ho to panch review checks likho. Token mat likhna. skipTests ko example ki limitation likh dena.

## Q&A

:::qa
Multi-stage build kya bachata hai?
---
Final image mein compiler, source, aur Maven cache nahi aate, jab tak aap unhe COPY na karo. Doosra FROM nayi image hai, stack nahi. COPY --from sirf jar laata hai.

Image chhoti hoti hai aur usme kam tools hote hain. JRE khud badi ho sakti hai. Exact megabytes base pe depend karte hain. Idea yeh hai ki javac runtime pe nahi hai.
:::

:::qa
Build stage aur final stage ka cache alag kaise sochte ho?
---
Build stage ke andar pom pehle aur source baad mein, taaki dependency layer bachi rahe. Final COPY tab nayi hoti hai jab jar badle. Multi-stage galat COPY . . ko nahi bachata.

--target build se aap beech ki image dekh sakte ho. Production tag aakhri stage ka hai. Parallel tab helpful hai jab stages independent hon. Yahan final, build pe depend karti hai.
:::

:::qa
Final image mein kya nahi hona chahiye?
---
Tests, source tree, aur poora .m2. Runtime ko fat jar ya thin jar ki libs chahiye, Maven ki cache nahi. History mein mvn nahi dikhna chahiye.

Tests CI mein chalte hain. Sample skipTests sirf padhne ke liye hai. Production pipeline skip nahi karti. Badi layer aksar extra copy hoti hai.
:::

:::qa
Build-time secret ko stage kaise handle kare?
---
ARG history mein reh sakta hai. Use Dockerfile mein mat likho. CI secret se build time pe do. BuildKit mount advanced hai. Final ENV mein password mat daalo.

Sample public dependencies maanta hai. Multi-stage galat ENV ko automatic nahi mitata. Final stage ko alag review karo.
:::

:::qa
Distroless pe debug kyun mushkil hai?
---
Usme shell nahi hota. docker exec sh fail hota hai. jlink galat module pe class missing de sakta hai. Pehle normal JRE, phir size.

Chhoti image kam attack surface hai aur kam tools bhi. Tradeoff bolo. Alpine Java ko musl pe test kiye bina default mat banao. useradd har base mein nahi hota.
:::

:::qa
Review ke paanch checks kya hain?
---
Do FROM hain ya JDK akela hai. COPY --from sirf jar hai, poora /src nahi. Final USER root nahi. EXPOSE 8080 hai jab non-root ho. ENTRYPOINT JSON array hai.

Build fail ho to --target build aur ls. no such file path hai. useradd missing base ka masla hai. Company pipeline ka screenshot zaroori nahi.
:::


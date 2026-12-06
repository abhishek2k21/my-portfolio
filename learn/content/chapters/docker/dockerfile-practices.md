---
title: "Dockerfile Practices"
slug: dockerfile-practices
section: docker
code: none
description: "Dockerfile image banata hai: pin kiya hua FROM, COPY, non-root USER, aur exec-form ENTRYPOINT."
tags: [docker, dockerfile, build]
---

## Introduction

Dockerfile ek text file hai jisse docker build image banata hai. Har instruction image mein ek step jodti hai. FROM base image choose karti hai. Bina FROM ke file Dockerfile nahi maani jaati. WORKDIR andar ka folder set karta hai. COPY host ke build context se file image mein laata hai. RUN image ke andar command chala kar layer banata hai. ENV variable set karta hai. EXPOSE sirf document karta hai. USER us user ko choose karta hai jis se process start hoga. CMD ya ENTRYPOINT start command hai. Yeh file recipe hai, container nahi. Build ke baad aapko docker run alag se chahiye.

Achhi aadat chhoti hai. Base tag pin karo, latest mat chhodo. Jo kam badalta hai use pehle likho, taaki cache bache. Root user se app mat chalao jab port 1024 se upar ho sake. Exec form, JSON array, shell form se behtar hai kyunki signals process tak pahunchte hain. .dockerignore se git folder aur secrets build context se bahar rakho. Sample image eclipse-temurin:21-jre hai, ek public Java runtime. app.jar demo naam hai. Koi company ka jar yahan nahi hai. Build CI mein nahi chalti.

## 1. FROM aur context

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: FROM aur context
subtitle: Jaise Zomato FROM aur context dikhaye
nodes: From | Tag | Digest
captions: base | pin | lock
pill: ok | focus
step: 1. From | FROM pehli instruction honi chahiye. | focus: 0
step: 2. Tag | Tag version hai, latest nahi. | focus: 1
step: 3. Digest | Digest bytes lock karta hai. | focus: 2
:::

### 1.1 Base pin karo

:::steps
title: Base pin karo
subtitle: Jaise Zomato aur Base pin karo
nodes: From | Tag | Digest
captions: base | pin | lock
pill: ok | focus
step: 1. From | FROM pehli instruction honi chahiye. | focus: 0
step: 2. Tag | Tag version hai, latest nahi. | focus: 1
step: 3. Digest | Digest bytes lock karta hai. | focus: 2
:::

eclipse-temurin:21-jre ka matlab hai Java 21 ka runtime, compiler nahi. JDK build machine pe chahiye, final image pe aksar nahi. Multi-stage chapter compiler ko alag stage mein rakhega. Abhi ek stage kaafi hai. latest likhne se aaj ki build aur kal ki build alag base le sakti hain. 21-jre bhi tag hai aur move ho sakta hai, lekin woh latest se zyada stable hai. Production mein digest better hai. Is lesson mein tag pin kaafi hai. ARG se version variable bana sakte ho, lekin pehle simple FROM likhna seekho.

docker build -t demo-api:1 . last dot context hai, current folder. Docker us folder ka snapshot build ko bhejta hai. Context ke bahar ki file COPY nahi hoti. Isliye aap /home/dev/secrets ko image mein tab tak nahi laate jab tak woh context ke andar na ho. .dockerignore context chhota rakhta hai. .git, target ki purani jars, aur .env ko ignore karo. .env ignore isliye, kyunki secret build logs mein aa sakta hai. Ignore file ka syntax gitignore jaisa hai, lekin woh Git ki file nahi. Dono ko alag rakho.

### 1.2 COPY aur RUN

:::steps
title: COPY aur RUN
subtitle: Jaise Zomato aur COPY aur RUN
nodes: Copy | Run | Order
captions: files | cmd | cache
pill: ok | focus
step: 1. Copy | COPY context se image mein file lata hai. | focus: 0
step: 2. Run | RUN build ke dauran command chalata hai. | focus: 1
step: 3. Order | Kam badalne wali line pehle likho. | focus: 2
:::

COPY app.jar app.jar context ki app.jar ko WORKDIR mein rakhta hai. Source context ke andar honi chahiye. RUN useradd ... image ke andar user banata hai. Woh command build time pe chalti hai, container start pe nahi. Har RUN nayi layer hai. Ek RUN mein && se commands jodna tab useful hai jab aap ek hi layer chahte ho, jaise package install aur cleanup. Alag RUN cleanup purani layer mein package cache chhod sakta hai. Java demo mein useradd aur chown ek RUN mein hain. Shell chapter wala && yahan bhi kaam karta hai.

ADD COPY jaisa hai aur URL ya tar extract bhi kar sakta hai. Roz ke kaam mein COPY likho, taaki koi surprise extract na ho. WORKDIR /app baad ki COPY aur RUN ko us folder mein rakhta hai. Bina WORKDIR ke paths absolute likhne padte hain aur galti hoti hai. ENV APP_MODE=demo image mein default rakhta hai. Runtime pe docker run -e APP_MODE=demo override kar sakta hai. Secret ko ENV mein bake mat karo. Demo word theek hai. Asli token runtime pe aayega, file mein commit nahi.

## 2. User aur start

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: User aur start
subtitle: Jaise Zomato User aur start dikhaye
nodes: User | Port | Own
captions: uid | 8080 | files
pill: ok | focus
step: 1. User | USER appuser process ka uid set karta hai. | focus: 0
step: 2. Port | 1024 se upar port non-root sun sakta hai. | focus: 1
step: 3. Own | App ko sirf apni files ki ownership chahiye. | focus: 2
:::

### 2.1 Root mat chalao

:::steps
title: Root mat chalao
subtitle: Jaise Zomato aur Root mat chalao
nodes: User | Port | Own
captions: uid | 8080 | files
pill: ok | focus
step: 1. User | USER appuser process ka uid set karta hai. | focus: 0
step: 2. Port | 1024 se upar port non-root sun sakta hai. | focus: 1
step: 3. Own | App ko sirf apni files ki ownership chahiye. | focus: 2
:::

Agar USER na likho, process root bankar start hota hai. Container ke andar root host root nahi hota jab user namespace ho, lekin default pe kai setups mein container root host pe bhi powerful hota hai. Simple rule: app user alag banao. Port 80 ya 443 bind karne ke liye root chahiye ho sakta hai. Isliye app ko 8080 pe sunao aur host ka 80 reverse proxy se map karo. Official nginx aksar root se start hota hai taaki woh 80 bind kar sake. Use copy karke har app ko root mat banao. Java sample 8080 aur uid 10001 use karta hai.

useradd --uid 10001 appuser image mein user banata hai. Numeric USER 10001 bhi chal sakta hai bina naam ke, lekin kuch apps naam dhoondhte hain aur fail hote hain. Naam ke saath user clear hai. chown /app isliye hai taaki non-root process jar padh sake. RUN root ke taur pe hota hai jab tak USER usse pehle na aa jaaye. Isliye pehle COPY aur chown, phir USER, phir ENTRYPOINT. USER ke baad ka RUN us user se chalta hai aur install fail ho sakta hai. Order matter karta hai.

### 2.2 Exec form

:::steps
title: Exec form
subtitle: Jaise Zomato aur Exec form
nodes: Json | Shell | Signal
captions: exec | wrap | pid1
pill: ok | focus
step: 1. Json | JSON array exec form hai. | focus: 0
step: 2. Shell | Shell form beech mein sh -c lagata hai. | focus: 1
step: 3. Signal | Exec form signal seedha app tak pahunchata hai. | focus: 2
:::

ENTRYPOINT ["java", "-jar", "app.jar"] exec form hai. Java PID 1 banta hai. docker stop SIGTERM usi process ko bhejta hai. Shell form ENTRYPOINT java -jar app.jar shell ko PID 1 bana deta hai aur java uska child hota hai. Shell signal ko child tak forward na kare to stop 10 second baad SIGKILL kar deta hai. App ko saaf band hone ka mauka nahi milta. Isliye JSON array likho. CMD bhi exec form mein ho sakta hai. ENTRYPOINT fixed command hai. CMD default arguments hain, jo docker run ke end pe override ho sakte hain.

nginx ko foreground mein daemon off chahiye, warna woh background mein chala jaata hai aur container exit ho jaata hai. Woh pehle chapter ka rule hai: main process zinda raho. Java -jar foreground hai, extra flag nahi chahiye. HEALTHCHECK Dockerfile mein ho sakta hai, lekin woh orchestration ka topic hai. Abhi start command sahi karo. Logs stdout pe honi chahiye, file mein nahi, taaki docker logs unhe dikha sake. File log container ke andar atak jaata hai jab tak aap volume na lagao.

## 3. Build command

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: Build command
subtitle: Jaise Zomato Build command dikhaye
nodes: Tag | Dot | File
captions: -t | ctx | -f
pill: ok | focus
step: 1. Tag | -t image ko naam deta hai. | focus: 0
step: 2. Dot | Aakhri dot context folder hai. | focus: 1
step: 3. File | -f doosri Dockerfile choose karta hai. | focus: 2
:::

### 3.1 Tag aur context

:::steps
title: Tag aur context
subtitle: Jaise Zomato aur Tag aur context
nodes: Tag | Dot | File
captions: -t | ctx | -f
pill: ok | focus
step: 1. Tag | -t image ko naam deta hai. | focus: 0
step: 2. Dot | Aakhri dot context folder hai. | focus: 1
step: 3. File | -f doosri Dockerfile choose karta hai. | focus: 2
:::

docker build -t demo-api:1 . current folder se image banata hai aur use demo-api:1 naam deta hai. Dockerfile naam ka file expected hai. Agar naam aur ho to -f path do. Context bhejna slow hota hai jab .git ya node_modules andar ho. dockerignore usko rokta hai. Build output mein steps dikhte hain, CACHED jab layer reuse hui. CACHED ka matlab purani layer theek thi. Source change ke baad COPY ke baad ke steps cache nahi rehte. Agle chapter layers ko detail mein kholega. Yahan command ka shape yaad rakho.

Build success ka matlab container chal raha hai, yeh nahi. Aapko docker run --rm -p 8080:8080 demo-api:1 chahiye. Port image ke EXPOSE se apne aap map nahi hota. .dockerignore mein *.env aur secrets/ rakho. app.jar ko ignore mat kar dena, warna COPY fail hogi. Error message no such file context ki baat karta hai. Pehle ls se dekho file folder mein hai. Phir build. Sample mein jar nahi hai, isliye yahan build fail hoga jab tak aap khud chhota jar na banao. File ka shape phir bhi sahi hai.

### 3.2 Review checklist

:::steps
title: Review checklist
subtitle: Jaise Zomato aur Review checklist
nodes: Pin | User | Exec
captions: base | not-root | json
pill: ok | focus
step: 1. Pin | FROM pinned hai. | focus: 0
step: 2. User | USER root nahi hai. | focus: 1
step: 3. Exec | ENTRYPOINT JSON array hai. | focus: 2
:::

Pull request mein Dockerfile ko teen sawal se padho. Base latest to nahi? Process root to nahi? Start command shell form to nahi? Phir context: kya .env copy ho rahi hai? Kya RUN ke andar curl | bash hai jo aapne verify nahi kiya? Pipe se install common hai aur supply chain risk hai. Is course mein useradd seedha hai, koi remote script nahi. Agar aapko package chahiye to pin karo aur cleanup usi RUN mein karo. Reviewer ko layer count se zyada yeh sawal matter karte hain.

Dockerfile ko git mein rakho. Image ko git mein mat rakho. Image registry ya local cache mein rehti hai. docker save tar banata hai, jo kabhi kabhi transfer ke liye hota hai, source control ke liye nahi. Tar bada hota hai aur diff nahi dikhta. Source of truth Dockerfile hai. Build reproducible honi chahiye. Agar sirf aapke laptop pe image hai aur Dockerfile nahi, to doosra insaan use dobara nahi bana sakta. Assignment mein file likho, chahe build na chale.

## 4. Chhoti image

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: Chhoti image
subtitle: Jaise Zomato Chhoti image dikhaye
nodes: Jre | Jdk | Size
captions: run | build | less
pill: ok | focus
step: 1. Jre | Final image mein runtime kaafi hai. | focus: 0
step: 2. Jdk | Compiler build stage mein rehta hai. | focus: 1
step: 3. Size | Kam tools ka matlab chhota attack surface. | focus: 2
:::

### 4.1 JRE, JDK nahi

:::steps
title: JRE, JDK nahi
subtitle: Jaise Zomato aur JRE, JDK nahi
nodes: Jre | Jdk | Size
captions: run | build | less
pill: ok | focus
step: 1. Jre | Final image mein runtime kaafi hai. | focus: 0
step: 2. Jdk | Compiler build stage mein rehta hai. | focus: 1
step: 3. Size | Kam tools ka matlab chhota attack surface. | focus: 2
:::

JDK mein compiler aur extra tools hote hain. Production container ko javac nahi chahiye. JRE ya distroless-style runtime kaafi hai. Is sample mein eclipse-temurin:21-jre hai. Agar aap JDK base use karoge to image badi hogi aur usme aise tools honge jo attack mein kaam aate hain. Size sirf disk nahi hai. Kam binaries ka matlab kam cheezein exploit ke liye. Multi-stage is idea ko poora karega: build JDK se, run JRE se. Abhi ek stage mein bhi galat base mat chuno.

Alpine chhoti hoti hai aur musl libc use karti hai. Kuch Java builds uspe ajeeb fail karte hain. Jab tak aapko pata na ho, debian-based temurin theek hai. Chhoti image ke chakkar mein compatibility mat todo. Interview mein bolo ki aap base ko purpose se choose karte ho: runtime, known libc, aur pin. Random latest alpine copy nahi karte. Official image ka Dockerfile padhna useful hai, lekin uske root default ko apne app pe blindly mat utaarо.

### 4.2 Ignore list

:::steps
title: Ignore list
subtitle: Jaise Zomato aur Ignore list
nodes: Git | Env | Jar
captions: skip | skip | keep
pill: ok | focus
step: 1. Git | .git context mein nahi jaana chahiye. | focus: 0
step: 2. Env | .env secret le ja sakta hai. | focus: 1
step: 3. Jar | Woh jar ignore mat karo jise COPY karna hai. | focus: 2
:::

.dockerignore ki har line ek pattern hai. *.env saari env files hataata hai. secrets/ folder hataata hai. ! se aap exception rakh sakte ho, lekin pehle simple list rakho. Build context ka size docker build ke start pe dikhta hai. Agar woh hundreds of megabytes hai aur project chhota hai, ignore toot gaya hai. node_modules ya target ko ignore karo jab aap container ke andar build karte ho. Agar aap bahar jar bana kar COPY karte ho, to app.jar ignore mat karna. Dono styles valid hain. Sample bahar bani jar copy karta hai.

Context mein secret aa bhi jaaye to layer usse hamesha ke liye rakh sakti hai. Ignore pehli line of defense hai. Doosri yeh hai ki RUN ke andar secret print mat karo. Build log CI mein save hota hai. docker history bhi ENV dikha sakta hai. Isliye password ENV mat banao. Demo APP_MODE theek hai. Agar team build-time secret maange, BuildKit ka secret mount alag feature hai. Use tab seekho jab basic Dockerfile clear ho. Abhi ignore aur runtime -e kaafi hain.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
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
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh ek stage ki image hai. app.jar aapko khud rakhna hoga, warna build COPY pe fail hogi. UID 10001 demo hai. Secret is file mein nahi hai.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser \
 && chown -R appuser:appuser /app
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Example output, CI mein nahi chalta:

```output
Successfully tagged demo-api:1
```

Dot context hai. -t naam deta hai. Build tabhi chalegi jab app.jar us folder mein ho. Yeh site build nahi karti.

```bash build-api.sh
docker build -t demo-api:1 .
```

Example output, CI mein nahi chalta:

```output
Successfully tagged demo-api:1
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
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
line: FROM chooses the base image. Without it, this is not a Dockerfile. | FROM base image choose karti hai. Bina uske yeh Dockerfile nahi hai.
line: I pin the tag. I do not leave latest. | Main tag pin karta hoon. Latest nahi chhodta.
line: The app user is not root, and the port is 8080. | App user root nahi hai, aur port 8080 hai.
line: The exec form lets the stop signal reach the app. | Exec form stop signal ko app tak pahunchata hai.
line: EXPOSE does not publish the port. docker run -p does. | EXPOSE port publish nahi karta. docker run -p karta hai.
line: I keep secrets out of the build context. | Main secrets ko build context se bahar rakhta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. FROM aur context.** eclipse-temurin:21-jre ka matlab hai Java 21 ka runtime, compiler nahi. JDK build machine pe chahiye, final image pe aksar nahi. Multi-stage chapter compiler ko alag stage mein rakhega. Abhi ek stage kaafi hai. latest likhne se aaj ki build aur kal ki build alag base le sakti hain. 21-jre bhi tag hai aur move ho sakta hai, lekin woh latest se zyada stable hai. Production mein digest better hai. Is lesson mein tag pin kaafi hai. ARG se version variable bana sakte ho, lekin pehle simple FROM likhna seekho.
- **2. User aur start.** Agar USER na likho, process root bankar start hota hai. Container ke andar root host root nahi hota jab user namespace ho, lekin default pe kai setups mein container root host pe bhi powerful hota hai. Simple rule: app user alag banao. Port 80 ya 443 bind karne ke liye root chahiye ho sakta hai. Isliye app ko 8080 pe sunao aur host ka 80 reverse proxy se map karo. Official nginx aksar root se start hota hai taaki woh 80 bind kar sake. Use copy karke har app ko root mat banao. Java sample 8080 aur uid 10001 use karta hai.
- **3. Build command.** docker build -t demo-api:1 . current folder se image banata hai aur use demo-api:1 naam deta hai. Dockerfile naam ka file expected hai. Agar naam aur ho to -f path do. Context bhejna slow hota hai jab .git ya node_modules andar ho. dockerignore usko rokta hai. Build output mein steps dikhte hain, CACHED jab layer reuse hui. CACHED ka matlab purani layer theek thi. Source change ke baad COPY ke baad ke steps cache nahi rehte. Agle chapter layers ko detail mein kholega. Yahan command ka shape yaad rakho.
- **4. Chhoti image.** JDK mein compiler aur extra tools hote hain. Production container ko javac nahi chahiye. JRE ya distroless-style runtime kaafi hai. Is sample mein eclipse-temurin:21-jre hai. Agar aap JDK base use karoge to image badi hogi aur usme aise tools honge jo attack mein kaam aate hain. Size sirf disk nahi hai. Kam binaries ka matlab kam cheezein exploit ke liye. Multi-stage is idea ko poora karega: build JDK se, run JRE se. Abhi ek stage mein bhi galat base mat chuno.

## Practice Questions

1. FROM ke bina Dockerfile kyun nahi banta?

:::answer
**Jawab:** FROM base image choose karti hai. Baaki instructions usi ke upar chalti hain.

1. Build isi base se start hoti hai.
2. Tag pin karo, latest mat chhodo.
3. JRE runtime hai, JDK compiler hai.
4. Digest content lock karta hai.

**Edges:** ARG se version nikal sakte ho, lekin pehle seedha FROM likho.
:::

2. COPY context ke bahar ki file kyun nahi leta?

:::answer
**Jawab:** docker build sirf context folder ka snapshot bhejta hai.

1. Aakhri dot aksar current folder hai.
2. .dockerignore context chhota rakhta hai.
3. .env ko ignore karo.
4. Jar ko ignore mat karo agar COPY usi ka hai.

**Edges:** No such file aksar galat context ya ignore rule hota hai.
:::

3. USER ko RUN se pehle kyun nahi rakhte jab install baki ho?

:::answer
**Jawab:** USER ke baad RUN us user se chalta hai aur install fail ho sakta hai.

1. Pehle package aur chown root se karo.
2. Phir USER appuser.
3. Phir ENTRYPOINT.
4. Port 8080 non-root sun sakta hai.

**Edges:** Port 80 aksar root maangta hai. App ko 8080 pe rakho.
:::

4. Exec form shell form se better kyun hai?

:::answer
**Jawab:** JSON array app ko PID 1 banata hai, isliye SIGTERM seedha us tak jaata hai.

1. Shell form beech mein sh rakhta hai.
2. Stop phir SIGKILL pe ja sakta hai.
3. CMD arguments hain, ENTRYPOINT command hai.
4. Java -jar pehle se foreground hai.

**Edges:** nginx ko daemon off chahiye warna woh background mein ja kar container ko maar deta hai.
:::

5. Build success container start kyun nahi hai?

:::answer
**Jawab:** Build image banata hai. docker run container banata hai.

1. -t image ko naam deta hai.
2. EXPOSE port publish nahi karta.
3. -p runtime pe mapping hai.
4. CACHED layer reuse dikhata hai.

**Edges:** Sample ke paas jar nahi hai, isliye asli build tab tak fail hogi jab tak aap file na banao.
:::

6. .dockerignore mein .env kyun hai?

:::answer
**Jawab:** Woh secret le ja sakti hai aur build log mein dikh sakti hai.

1. .git bhi context mein nahi chahiye.
2. Layer delete ke baad bhi purani layer reh sakti hai.
3. ENV mein password mat rakho.
4. APP_MODE=demo theek hai.

**Edges:** docker history ENV dikha sakta hai. Secret wahan nahi hona chahiye.
:::

## Assignment

Ek folder mein Dockerfile likho jo eclipse-temurin:21-jre se start ho, /app use kare, app.jar copy kare, uid 10001 ka user banaye, USER set kare, aur exec-form ENTRYPOINT java -jar de. .dockerignore mein .git aur .env rakho, app.jar mat rakho. docker build tabhi chalao jab jar maujood ho. Na ho to file ka review teen sawal se likho: pinned FROM, non-root USER, exec form. Kisi company ka base image URL ya token mat daalna.

## Q&A

:::qa
Dockerfile ki har instruction ka kaam kya hai?
---
FROM base choose karti hai. WORKDIR folder set karta hai. COPY context se file lata hai. RUN build time command hai. ENV default variable hai. EXPOSE document hai, publish nahi. USER runtime user hai. ENTRYPOINT ya CMD start command hai.

Bina FROM ke build nahi hoti. Build ke baad docker run alag hai. Image recipe hai. Container instance hai.
:::

:::qa
Root user se app kyun nahi chalani?
---
Default USER root hota hai. Kai setups mein container root host pe bhi strong hota hai. Alag uid banao. Port 8080 non-root sun sakta hai. Port 80 aksar root maangta hai, isliye nginx wala default har app pe mat utaaro.

USER se pehle chown karo. USER ke baad RUN us user se chalta hai. Order galat ho to install fail hoti hai. Sample uid 10001 hai, kisi company ka account nahi.
:::

:::qa
Exec form kya bachata hai?
---
JSON array app ko PID 1 banata hai. docker stop ka SIGTERM seedha app tak jaata hai. Shell form sh ko PID 1 banata hai. Signal child tak na pahunche to stop baad mein SIGKILL kar deta hai aur app saaf band nahi hota.

ENTRYPOINT fixed command hai. CMD default args hain, jo run ke end pe override ho sakte hain. nginx ko daemon off chahiye taaki woh foreground mein rahe.
:::

:::qa
Build context kya hai?
---
Woh folder hai jiska snapshot docker build ko milta hai, aksar command ke aakhir ka dot. COPY sirf uske andar se padhti hai. .dockerignore .git aur .env ko bahar rakhta hai taaki context chhota rahe aur secret na chhup jaaye.

Ignore mein woh jar mat daalo jise COPY karna hai. No such file aksar yahi galti hai. Context bada ho to build slow hoti hai. Source of truth Dockerfile hai, docker save ki tar nahi.
:::

:::qa
latest tag se kya nuksan hai?
---
latest ek moving label hai. Aaj ki base aur kal ki base alag ho sakti hain. Build jo kal pass thi aaj fail ho sakti hai, ya ulta, bina aapke code change ke. Pin kiya hua tag behtar hai. Digest aur bhi tight hai.

21-jre bhi tag hai, lekin purpose clear hai: Java 21 runtime. JDK ko final image mein mat chhodo. Compiler attack surface badhata hai. Multi-stage baad mein build aur run ko alag karega.
:::

:::qa
Secret Dockerfile mein kahan leak hota hai?
---
COPY se .env context mein aa jaaye to layer use rakh leti hai. RUN ke andar echo bhi layer mein reh jaata hai, agli line delete kar de tab bhi. ENV docker history mein dikh sakta hai. Build log CI mein save hota hai.

.dockerignore pehli rok hai. Runtime -e ya secret mount doosri hai. Demo value sirf demo shabd ho. Company token sample mein mat likho.
:::


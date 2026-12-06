---
title: Compose
slug: compose
section: docker
code: none
description: "Compose ek YAML file se kai containers, network, aur volume start karta hai. depends_on ready ka wait nahi karta."
tags: [docker, compose, yaml]
---

## Introduction

Compose ek YAML file hai jo kai containers ko ek project ki tarah chalati hai. Har service ek image ya build hai, uske ports, env, volumes, aur networks ke saath. docker compose up file padh kar network, volume, aur containers banata hai. docker compose down unhe hatata hai. Purana command docker-compose hyphen ke saath v1 tool tha. Aaj ka command docker compose hai, Docker CLI ka plugin. Dono ka idea same hai. File ka naam aksar compose.yaml ya docker-compose.yaml hota hai. Yeh Kubernetes nahi hai. Yeh ek machine pe local stack hai.

depends_on start order hai, health nahi. web db ke container start ke baad start hota hai, lekin db abhi connections accept kare yeh zaroori nahi. condition: service_healthy tab wait karta hai jab db pe healthcheck ho. Bina healthcheck ke sirf service_started milta hai. Sample mein web nginx hai aur api demo-api hai. Password jaisa koi secret nahi hai. APP_MODE demo hai. Port 8080 loopback pe nahi likha, isliye yeh file shape dikhati hai. Apni machine pe 127.0.0.1 jod sakte ho. Company stack yahan nahi hai.

## 1. File

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: File
subtitle: Jaise Myntra File dikhaye
nodes: Name | Image | Build
captions: key | ref | opt
pill: ok | focus
step: 1. Name | Service ka naam DNS naam ban sakta hai. | focus: 0
step: 2. Image | image woh template hai jo chalega. | focus: 1
step: 3. Build | build local Dockerfile se image banata hai. | focus: 2
:::

### 1.1 Services

:::steps
title: Services
subtitle: Jaise Myntra aur Services
nodes: Name | Image | Build
captions: key | ref | opt
pill: ok | focus
step: 1. Name | Service ka naam DNS naam ban sakta hai. | focus: 0
step: 2. Image | image woh template hai jo chalega. | focus: 1
step: 3. Build | build local Dockerfile se image banata hai. | focus: 2
:::

services ke neeche web aur api keys hain. Compose in naam se containers banata hai, project prefix ke saath. Same project ke network pe woh naam resolve hote hain. api ke andar se web naam kaam karta hai. image: nginx:1.27 pull karega agar local na ho. build: . tab use karo jab Dockerfile us folder mein ho. Ek service mein image aur build dono ho sakte hain. build local tag banata hai. Sample api pe image demo-api:1 hai, isliye aap pehle se build kar chuke ho yeh assume hai. File khud compiler nahi chalati.

ports list host mapping hai. Quote mein "8080:80" likha hai taaki colon safe rahe. environment map runtime env hai. Ise image ENV se override samjho. volumes aur networks pehle chapters jaise hain. Top-level networks: shop network declare karta hai. Compose use project ke saath banata hai. Aap alag se docker network create na bhi karo, up kar dega. File ko git mein rakho. .env file passwords ke liye ho sakti hai aur use gitignore karo. Sample mein .env ki zaroorat nahi, kyunki koi secret nahi.

### 1.2 depends_on

:::steps
title: depends_on
subtitle: Jaise Myntra aur depends_on
nodes: Start | Health | App
captions: order | wait | retry
pill: ok | focus
step: 1. Start | Short form sirf start order hai. | focus: 0
step: 2. Health | service_healthy healthcheck ka wait hai. | focus: 1
step: 3. App | App ko khud retry karna chahiye. | focus: 2
:::

depends_on: web ke neeche condition: service_started ka matlab hai web ka container start ho chuka hai. Nginx process ready hai ya nahi, yeh alag sawal hai. Database ke liye healthcheck: test, interval, retries likho, phir condition: service_healthy. Bina test ke healthy kabhi nahi banta. Bahut si apps ko phir bhi connection retry chahiye, kyunki ready ke baad bhi ek second ka gap ho sakta hai. Compose ko apni readiness ka pura replacement mat banao. Healthcheck ek signal hai. App ka retry doosra hai.

Cycle mat banao: web api pe depend kare aur api web pe. Compose error dega ya start atakega. Order ek taraf ka hona chahiye. Agar dono ko ek doosre ki zaroorat hai, to retry se kaam chalao, cycle se nahi. Sample mein api web pe depend karta hai sirf example ke taur pe. Asli app mein api aksar db pe depend karta hai, web pe nahi. File ko apne graph jaisa likho. Reviewer ko ek nazar mein pata chalna chahiye kaun pehle aata hai.

## 2. Commands

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Commands
subtitle: Jaise Myntra Commands dikhaye
nodes: Up | Detached | Down
captions: create | -d | remove
pill: ok | focus
step: 1. Up | up missing cheezein banata hai aur start karta hai. | focus: 0
step: 2. Detached | -d terminal ko wapas de deta hai. | focus: 1
step: 3. Down | down containers aur project network hatata hai. | focus: 2
:::

### 2.1 up aur down

:::steps
title: up aur down
subtitle: Jaise Myntra aur up aur down
nodes: Up | Detached | Down
captions: create | -d | remove
pill: ok | focus
step: 1. Up | up missing cheezein banata hai aur start karta hai. | focus: 0
step: 2. Detached | -d terminal ko wapas de deta hai. | focus: 1
step: 3. Down | down containers aur project network hatata hai. | focus: 2
:::

docker compose up bina -d ke logs terminal mein dikhata hai aur Ctrl-C stop kar deta hai. -d background mein chhodta hai. Phir docker compose ps status dikhata hai. docker compose logs api sirf api ki logs hai. docker compose logs -f follow karta hai. down containers rok kar hatata hai aur file wala network hatata hai. Volume tab tak rehta hai jab tak -v na ho, pichhle chapter jaisa. up dubara chalana existing containers ko reuse karta hai agar config same ho. Config badli ho to recreate hota hai.

docker compose pull images update karta hai, containers ko nahi. Phir up -d naye image se recreate kar sakta hai. Sirf pull se chal raha container nahi badalta. Yeh wahi rule hai: naya image, naya container. compose run api ek one-off container hai, service ke command ko override karke. Woh alag ports le sakta hai. Roz ka start up hai, run nahi. run tab jab aap ek command ek baar chalana chahte ho, jaise migration. Sample mein migration nahi hai.

### 2.2 Project name

:::steps
title: Project name
subtitle: Jaise Myntra aur Project name
nodes: Dir | Flag | Clash
captions: prefix | -p | two
pill: ok | focus
step: 1. Dir | Folder ka naam project prefix ban sakta hai. | focus: 0
step: 2. Flag | -p naam ko khud set karta hai. | focus: 1
step: 3. Clash | Do folders same naam pe clash kar sakte hain. | focus: 2
:::

Compose resources ko project name se prefix karta hai, jaise shop_web_1 ya folder-web-1. Isse do projects ek machine pe alag rehte hain. Agar aap do directories ko same naam de do, woh ek hi project ban sakte hain aur ek doosre ko overwrite kar sakte hain. -p demo prefix set karta hai. CI mein naam explicit rakho. Local pe folder naam aksar kaafi hota hai. docker ps mein woh prefix dikhega. Sample output simplified hai. Aapka exact suffix version pe alag ho sakta hai.

File ka path -f compose.yaml se choose hota hai jab naam standard na ho. Ek se zyada -f files merge ho sakti hain, baad ki file pehle ko override karti hai. Dev override ke liye yeh useful hai: base file aur compose.dev.yaml. Is chapter mein ek file kaafi hai. Override tab seekho jab ek file clear ho. Galat merge se port do baar aa sakta hai aur error ajeeb lagta hai. Pehle docker compose config resolved file dikhata hai. Use apply se pehle padho.

## 3. Health

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Health
subtitle: Jaise Myntra Health dikhaye
nodes: Test | Interval | Retries
captions: cmd | time | fail
pill: ok | focus
step: 1. Test | test woh command hai jo zero pe healthy hai. | focus: 0
step: 2. Interval | interval kitni der baad dubara chalta hai. | focus: 1
step: 3. Retries | retries ke baad unhealthy hota hai. | focus: 2
:::

### 3.1 Healthcheck

:::steps
title: Healthcheck
subtitle: Jaise Myntra aur Healthcheck
nodes: Test | Interval | Retries
captions: cmd | time | fail
pill: ok | focus
step: 1. Test | test woh command hai jo zero pe healthy hai. | focus: 0
step: 2. Interval | interval kitni der baad dubara chalta hai. | focus: 1
step: 3. Retries | retries ke baad unhealthy hota hai. | focus: 2
:::

healthcheck container ke andar command chalata hai. Exit 0 healthy hai. Non-zero unhealthy. HTTP ke liye image mein curl hona chahiye, warna test fail hota rahega. wget ya java ka apna endpoint bhi chal sakta hai. Interval 10s aur retries 5 ek example hai, company SLO nahi. Bahut tight interval CPU khata hai. Sirf itna tight rakho jitna start ke liye chahiye. docker compose ps mein healthy ya unhealthy dikhta hai. Blank ka matlab healthcheck define nahi.

service_healthy us status ka wait karta hai. Healthcheck galat ho to depends_on hamesha wait karta rehta hai aur up atak jaata hai. Logs dekho, healthcheck ka output. Galat path, jaise /healthz jab app /health deti ho, yahi karta hai. Pehle bina depends_on ke container ko manually curl karo. Phir healthcheck likho. Order yeh rakho taaki aap tool ko blame na karo jab path galat ho. Sample web nginx hai. Uska default page / pe 200 deta hai, /health pe nahi.

### 3.2 Logs

:::steps
title: Logs
subtitle: Jaise Myntra aur Logs
nodes: Svc | Follow | Tail
captions: one | -f | end
pill: ok | focus
step: 1. Svc | logs service ka naam le sakta hai. | focus: 0
step: 2. Follow | -f nayi lines dikhata rehta hai. | focus: 1
step: 3. Tail | --tail aakhri lines hai. | focus: 2
:::

docker compose logs --tail 50 api aakhri 50 lines hai. -f uske baad follow karta hai. Ctrl-C follow band karta hai, container ko nahi. Saari services ke logs ek saath noisy hote hain. Naam do. Timestamp --timestamps se aata hai. Clock container ka ho sakta hai, host se thoda alag. Debug chapter logs ko aur kholega. Yahan itna hai ki up -d ke baad logs alag command hai. Terminal band karne se container nahi rukta jab -d tha.

Agar service Restarting dikhe, to health ya main process fail ho raha hai. logs pehle, phir compose ps, phir config. Restart loop mein up dubara chalana noise hai. Pehle error padho. Image missing ho to pull ya build. Port busy ho to doosra project same -p le raha hai. docker compose ps dikhata hai kaun sa project. Port 8080 already allocated common hai jab purana web bhool gaye. Use stop karo ya port badlo.

## 4. Kya nahi hai

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Kya nahi hai
subtitle: Jaise Myntra Kya nahi hai dikhaye
nodes: Local | K8s | File
captions: host | later | git
pill: ok | focus
step: 1. Local | Compose ek Docker host pe chalta hai. | focus: 0
step: 2. K8s | Kai machines ka scheduler yahan nahi hai. | focus: 1
step: 3. File | File git mein rehti hai, image nahi. | focus: 2
:::

### 4.1 Ek machine

:::steps
title: Ek machine
subtitle: Jaise Myntra aur Ek machine
nodes: Local | K8s | File
captions: host | later | git
pill: ok | focus
step: 1. Local | Compose ek Docker host pe chalta hai. | focus: 0
step: 2. K8s | Kai machines ka scheduler yahan nahi hai. | focus: 1
step: 3. File | File git mein rehti hai, image nahi. | focus: 2
:::

Compose laptop ya ek VM pe containers chalata hai. Woh khud doosri machine pe schedule nahi karta. Kubernetes agla course hai, jahan pod aur node alag se define honge. Dono ko ek tool mat kaho. Compose dev aur chhote single-host deploy ke liye hai. Cluster, rolling update, aur autoscaler usme nahi hain. Agar koi bole Compose production orchestration hai, sawal yeh hai: ek node ya kai? Ek node ho to ho sakta hai. Kai nodes ka promise Compose nahi karta.

File ko review karo jaise Dockerfile ko. Pinned image? Secret? Published database? depends_on ko ready mat samajhna. docker compose config se final YAML dekho, comments ke baad. Phir up. Phir ps. Phir ek curl. Phir down. Yeh loop assignment hai. Company ke production compose ko copy mat karna. Unke host names aur passwords aa jayenge. Apna demo-api aur nginx kaafi hain.

### 4.2 Override carefully

:::steps
title: Override carefully
subtitle: Jaise Myntra aur Override carefully
nodes: Base | Dev | Config
captions: shared | local | see
pill: ok | focus
step: 1. Base | Base file shared shape hai. | focus: 0
step: 2. Dev | Dev file sirf local ports badalti hai. | focus: 1
step: 3. Config | compose config merge dikhata hai. | focus: 2
:::

Do files tab jab dev ko 8080 chahiye aur shared file ko koi host port nahi. Base mein ports mat daalo agar woh sirf dev ke liye hain. Dev file mein ports: "127.0.0.1:8080:80" likho. -f base -f dev se merge hota hai. Galat order override ulta kar deta hai. compose config se dekho ki 127.0.0.1 aaya ya nahi. Yahan sample ek hi file hai, loopback ke bina, taaki shape chhoti rahe. Aap assignment mein loopback jod sakte ho.

Environment variable substitution ${APP_MODE:-demo} Compose file mein chal sakta hai. Shell script wala default yahan bhi kaam karta hai. Quote aur unset ka dhyan rakho. Agar variable unset ho aur default na ho, Compose warning de sakta hai. Sample ne substitution avoid kiya hai taaki YAML simple parser ke liye seedha rahe. Jab aap apni file mein ${} likho, use .env se bharo aur .env ko commit mat karo. YAML mein demo literal abhi safer hai.

## 5. Commands aur config

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Config
subtitle: Jaise Myntra config file padhe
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
subtitle: Jaise Myntra config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh do services aur ek network hai. depends_on sirf start order hai. APP_MODE demo hai. Koi password is file mein nahi hai.

```yaml compose.yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "8080:80"
    networks:
      - shop
  api:
    image: demo-api:1
    environment:
      APP_MODE: demo
    depends_on:
      web:
        condition: service_started
    networks:
      - shop
networks:
  shop:
```

Example output, CI mein nahi chalta:

```output
Network shop created
Container demo-web-1 started
Container demo-api-1 started
```

config pehle resolved YAML dikhata hai. up -d background mein start karta hai. ps status dikhata hai. Yeh site in commands ko nahi chalati.

```bash compose-up.sh
docker compose -f compose.yaml config
docker compose -f compose.yaml up -d
docker compose -f compose.yaml ps
```

Example output, CI mein nahi chalta:

```output
NAME            IMAGE         STATUS
demo-web-1      nginx:1.27    Up
demo-api-1      demo-api:1    Up
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Myntra ek command chalaye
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
line: Compose runs several containers from one file on one Docker host. | Compose ek file se kai containers ek Docker host pe chalata hai.
line: depends_on waits for start, not for ready, unless there is a healthcheck. | depends_on start ka wait karta hai, ready ka nahi, jab tak healthcheck na ho.
line: The service name is the DNS name on the project network. | Service ka naam project network pe DNS naam hai.
line: I read compose config before I up the stack. | Main stack up karne se pehle compose config padhta hoon.
line: down removes containers. It does not remove volumes unless I ask. | down containers hatata hai. Volumes tabhi hatata hai jab main kahoon.
line: A demo value in the file is the word demo, not a real password. | File mein demo value shabd demo hai, asli password nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. File.** services ke neeche web aur api keys hain. Compose in naam se containers banata hai, project prefix ke saath. Same project ke network pe woh naam resolve hote hain. api ke andar se web naam kaam karta hai. image: nginx:1.27 pull karega agar local na ho. build: . tab use karo jab Dockerfile us folder mein ho. Ek service mein image aur build dono ho sakte hain. build local tag banata hai. Sample api pe image demo-api:1 hai, isliye aap pehle se build kar chuke ho yeh assume hai. File khud compiler nahi chalati.
- **2. Commands.** docker compose up bina -d ke logs terminal mein dikhata hai aur Ctrl-C stop kar deta hai. -d background mein chhodta hai. Phir docker compose ps status dikhata hai. docker compose logs api sirf api ki logs hai. docker compose logs -f follow karta hai. down containers rok kar hatata hai aur file wala network hatata hai. Volume tab tak rehta hai jab tak -v na ho, pichhle chapter jaisa. up dubara chalana existing containers ko reuse karta hai agar config same ho. Config badli ho to recreate hota hai.
- **3. Health.** healthcheck container ke andar command chalata hai. Exit 0 healthy hai. Non-zero unhealthy. HTTP ke liye image mein curl hona chahiye, warna test fail hota rahega. wget ya java ka apna endpoint bhi chal sakta hai. Interval 10s aur retries 5 ek example hai, company SLO nahi. Bahut tight interval CPU khata hai. Sirf itna tight rakho jitna start ke liye chahiye. docker compose ps mein healthy ya unhealthy dikhta hai. Blank ka matlab healthcheck define nahi.
- **4. Kya nahi hai.** Compose laptop ya ek VM pe containers chalata hai. Woh khud doosri machine pe schedule nahi karta. Kubernetes agla course hai, jahan pod aur node alag se define honge. Dono ko ek tool mat kaho. Compose dev aur chhote single-host deploy ke liye hai. Cluster, rolling update, aur autoscaler usme nahi hain. Agar koi bole Compose production orchestration hai, sawal yeh hai: ek node ya kai? Ek node ho to ho sakta hai. Kai nodes ka promise Compose nahi karta.

## Practice Questions

1. docker compose aur docker-compose mein kya farq hai?

:::answer
**Jawab:** Pehla aaj ka CLI plugin hai. Hyphen wala purana v1 tool hai. Idea same hai.

1. File ka naam compose.yaml ho sakta hai.
2. up project banata hai.
3. down containers aur network hatata hai.
4. Yeh ek Docker host hai, cluster nahi.

**Edges:** Volume down se nahi mit-ta jab tak -v na ho.
:::

2. depends_on ready kyun nahi hai?

:::answer
**Jawab:** Short form sirf itna kehta hai ki doosra container start ho gaya.

1. Process abhi listen na kar raha ho.
2. service_healthy healthcheck maangta hai.
3. App ko retry chahiye.
4. Cycle start ko atka deta hai.

**Edges:** Galat health path up ko hamesha ka wait bana deta hai.
:::

3. Service name URL mein kaise aata hai?

:::answer
**Jawab:** Same project network pe naam resolve hota hai. api se web naam chal sakta hai.

1. Project prefix container ke docker ps naam pe lagta hai.
2. Andar ka port publish wala host port nahi hai.
3. Laptop ko -p chahiye.
4. IP copy mat karo.

**Edges:** Do folders same project name pe ek doosre ko overwrite kar sakte hain.
:::

4. compose config kab padhte ho?

:::answer
**Jawab:** up se pehle, taaki merge aur substitution dikhe.

1. -f ka order override decide karta hai.
2. Dev file ports local rakh sakti hai.
3. Base file se secret hatao.
4. Resolved YAML hi asli plan hai.

**Edges:** Sample ne ${} avoid kiya hai taaki YAML seedha parse ho.
:::

5. Healthcheck unhealthy kab hota hai?

:::answer
**Jawab:** Test kai retries tak non-zero exit de.

1. Exit 0 healthy hai.
2. Image mein test command honi chahiye.
3. Tight interval CPU khata hai.
4. ps blank health ka matlab check nahi hai.

**Edges:** Nginx / pe 200 deta hai, /health pe nahi, jab tak aap file na lagao.
:::

6. Compose Kubernetes kyun nahi hai?

:::answer
**Jawab:** Woh ek Docker host pe chalata hai. Kai machines ka scheduler nahi hai.

1. Rolling update aur autoscaler yahan nahi hain.
2. Pod aur node agle course mein hain.
3. Single host ke liye Compose theek hai.
4. File git mein hai, image nahi.

**Edges:** Production bolo to pehle poocho ek node hai ya kai.
:::

## Assignment

compose.yaml likho jisme web nginx:1.27 ho, port 127.0.0.1:8080:80 ho, api demo-api:1 ho, APP_MODE demo ho, aur dono ek network shop pe hon. depends_on ko service_started rakho aur ek line mein likho ki yeh ready kyun nahi. Docker ho to compose config, up -d, ps, curl, down chalao. Volume -v mat lagana. Docker na ho to file aur teen commands ka matlab likho. Company compose copy mat karna.

## Q&A

:::qa
Compose file mein service kya hai?
---
Service ek container ka description hai: image ya build, ports, env, networks. Naam project network pe DNS ban sakta hai. Compose project prefix laga kar resources banata hai.

up missing cheezein banata hai. down containers aur network hatata hai, volume ko nahi jab tak -v na ho. Yeh ek host ka tool hai. Kai nodes ka scheduler nahi.
:::

:::qa
depends_on ko ready kyun nahi kehna chahiye?
---
service_started sirf itna hai ki container process start ho gaya. Woh port sun raha hai ya nahi, yeh healthcheck batata hai. service_healthy us check ka wait karta hai. Bina test ke healthy nahi banta.

App ko phir bhi retry chahiye. Cycle mat banao. Galat path up ko atka deta hai. Pehle manual curl, phir healthcheck.
:::

:::qa
docker compose up -d ke baad aap kya dekhte ho?
---
compose ps status dikhata hai. logs service ka naam lekar output dikhata hai. -f follow hai, Ctrl-C container nahi rokta. Port busy ho to doosra project same mapping le raha hai.

pull images badalta hai, running container ko nahi. Naye image ke liye up dubara, jo recreate kar sakta hai. config resolved file pehle dikha deta hai.
:::

:::qa
Project name kyun matter karta hai?
---
Woh containers, network, aur volume ke naam ka prefix hai. Do folders same naam se ek project ban sakte hain aur clash karte hain. -p naam fix karta hai.

ps mein prefix dikhega. Sample suffix simplified hai. CI mein naam explicit rakho. Folder naam local pe aksar kaafi hota hai jab aap do projects ko same naam na do.
:::

:::qa
Compose file mein secret kahan nahi rakhte?
---
Git wali base file mein nahi. Demo literal theek hai. Asli password .env mein ho aur .env gitignore ho. Substitution ${} tab use karo jab default ho.

Sample ne substitution avoid kiya taaki YAML seedha rahe. Database ko public port pe demo password ke saath mat kholo. Dev override loopback port rakh sakta hai.
:::

:::qa
Healthcheck aur app retry dono kyun hain?
---
Healthcheck Compose ko batata hai container healthy hai ya nahi. Woh har transient error nahi sameta. App ko connection retry chahiye kyunki ready ke baad bhi ek chhota gap ho sakta hai.

Exit 0 healthy hai. Image mein command honi chahiye. Interval ko SLO mat banao. Nginx ka default page / hai. /health tabhi 200 hai jab aap use banao.
:::


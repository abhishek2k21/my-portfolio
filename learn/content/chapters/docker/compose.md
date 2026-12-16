---
title: "Compose"
slug: compose
section: docker
description: "Compose ek YAML se kai containers, network, aur volume start karta hai. depends_on ready ka wait nahi karta."
tags: ["docker", "compose", "yaml"]
code: none
template: concept
---

## Why it matters

Teen `docker run` lines alag network aur bhoola hua volume chhod deti hain, aur agli baar stack adhoora start hota hai. Interviewer `depends_on` ko ready kyun nahi kehte, yeh poochta hai. Asli job mein ek `compose.yaml` web, api, aur database ko ek project ki tarah uthati hai aur `down` unhe saath hatati hai. `service_started` sirf process start hai, aur healthy alag check hai. Yeh chapter woh file aur woh order hai.

## Definition

Compose ek YAML file hai jo kai containers ko ek project ki tarah chalati hai. English mein isko Compose kehte hain. Har service ek image ya build hai, uske ports, env, volumes, aur networks ke saath. `docker compose up` file padh kar network, volume, aur containers banata hai. `docker compose down` containers aur file wala network hatata hai. Purana command `docker-compose` hyphen ke saath v1 tool tha. Aaj ka command `docker compose` hai, Docker CLI ka plugin.

Chhota example: service `web` pe `image: nginx:1.27` aur `ports` mein `"127.0.0.1:8080:80"`. Yeh ek host ka stack hai. Kai machines ka scheduler nahi.

## How it works

### Services, naam, aur project

`services` ke neeche `web` aur `api` keys hain. Compose in naam se containers banata hai, project prefix ke saath. Same project ke network pe woh naam resolve hote hain. `api` ke andar se `web` naam chalta hai. `image: nginx:1.27` pull karega agar local na ho. `build: .` tab use karo jab Dockerfile us folder mein ho. Ek service mein image aur build dono ho sakte hain. Sample `api` pe `image: demo-api:1` hai, isliye pehle se build maani gayi hai. File khud compiler nahi chalati. Yeh page `up` nahi chalati.

`ports` host mapping hai. Quote mein `"127.0.0.1:8080:80"` likha hai taaki colon safe rahe aur demo loopback pe rahe. `environment` runtime env hai. Ise image `ENV` se override samjho. `APP_MODE: demo` secret nahi hai. Asli password is file mein mat rakho. `.env` passwords ke liye ho sakti hai aur use gitignore karo. Top-level `networks: shop` network declare karta hai. Compose use project ke saath banata hai. Aap alag se `docker network create` na bhi karo, `up` kar degi. File ko git mein rakho. Image ko nahi.

Compose resources ko project name se prefix karta hai. Do folders same project naam pe ek doosre ko overwrite kar sakte hain. `-p demo` prefix set karta hai. Local pe folder naam aksar kaafi hota hai. `docker ps` mein woh prefix dikhega. Sample output simplified hai. Aapka exact suffix version pe alag ho sakta hai.

### depends_on ready kyun nahi

`depends_on` start order hai, health nahi. `condition: service_started` ka matlab hai doosra container start ho chuka hai. Process port sun raha hai ya nahi, yeh alag sawal hai. Database ke liye `healthcheck` likho: test command, interval, retries. Phir `condition: service_healthy`. Bina test ke healthy kabhi nahi banta. Test ka exit `0` healthy hai. Kai retries tak non-zero unhealthy hai. Image mein woh test command honi chahiye. Bahut si apps ko phir bhi connection retry chahiye, kyunki ready ke baad bhi ek chhota gap ho sakta hai. Compose ko apni readiness ka pura replacement mat banao. Healthcheck ek signal hai. App ka retry doosra hai.

Cycle mat banao: `web` `api` pe depend kare aur `api` `web` pe. Start atak sakta hai. Order ek taraf ka hona chahiye. Agar dono ko ek doosre ki zaroorat hai, to retry se kaam chalao, cycle se nahi. Sample mein `api` `web` pe depend karta hai sirf order dikhane ke liye. Asli app mein `api` aksar database pe depend karta hai, web pe nahi. File ko apne graph jaisa likho. Tight interval CPU khata hai. Pehle manual curl se port confirm karo, phir healthcheck.

`docker compose config` up se pehle resolved YAML dikhata hai. `-f` ka order override decide karta hai. Dev file ports local rakh sakti hai. Base file se secret hatao. Jo YAML `config` dikhaye, wahi plan hai. Sample ne `${}` avoid kiya hai taaki file seedha parse ho.

### up, down, aur ek host

`docker compose up` bina `-d` ke logs terminal mein dikhata hai aur Ctrl-C stop kar deta hai. `-d` background mein chhodta hai. Phir `docker compose ps` status dikhata hai. `docker compose logs api` sirf `api` ki logs hai. `-f` follow karta hai. Follow ka Ctrl-C container nahi rokta. `down` containers rok kar hatata hai aur file wala network hatata hai. Volume tab tak rehta hai jab tak `-v` na ho. `up` dubara chalana existing containers ko reuse karta hai agar config same ho. Config badli ho to recreate hota hai.

`docker compose pull` images update karta hai, chal rahe containers ko nahi. Phir `up -d` naye image se recreate kar sakta hai. Sirf pull se process nahi badalta. Yeh wahi rule hai: naya image, naya container. `compose run` ek one-off container hai. Roz ka start `up` hai, `run` nahi. `run` tab jab ek command ek baar chahiye, jaise migration.

Port busy ho to doosra project same mapping le raha hai. `ps` se dekho. Compose ek Docker host pe chalata hai. Rolling update aur kai machines ka scheduler yahan nahi hain. Production bolo to pehle poocho ek node hai ya kai. Single host ke liye yeh file theek hai. Pod aur node agle course ka topic hai. Yahan unka code nahi hai.

| | `service_started` | `service_healthy` |
| --- | --- | --- |
| Kya hai | Container process start ho chuka | Healthcheck test pass ho chuka |
| Syntax | `condition: service_started` | `condition: service_healthy` aur `healthcheck` |
| Kab use karo | Order kaafi ho, app khud retry kare | Database jaise wait jahan port ready chahiye |
| Speed ya memory | Turant aage badhta hai | Interval aur retries CPU lete hain |
| Common pitfall | Ise ready samajh lena | Bina test command ke healthy kabhi nahi |

`service_healthy` tab choose karo jab aage wala process port ka wait kare, kyunki `service_started` sirf itna kehta hai ki process start hua.

## Example

`web` loopback pe publish hai. `api` ka koi host port nahi. `APP_MODE` demo hai. Secret is file mein nahi hai.

```yaml compose.yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "127.0.0.1:8080:80"
    networks:
      - shop
  api:
    image: demo-api:1
    environment:
      APP_MODE: demo
    depends_on:
      - web
    networks:
      - shop
networks:
  shop:
```

`depends_on` ki list yahan `service_started` jaisa order hai. Healthy alag `healthcheck` maangta hai. Neeche ka text example output hai, live server nahi.

```bash compose-up.sh
docker compose up -d
```

Neeche ka text example output hai, live server nahi.

```output
Network shop created
Container web started
Container api started
```

YAML do services aur ek network dikhati hai. Output lines example hain. Yeh page stack start nahi karti. Aapka naam project prefix ke saath alag ho sakta hai.

Khud try karo. `depends_on` ready kyun nahi, aur `down` volume kyun chhodta hai?

:::answer
List form sirf itna kehti hai ki `web` ka container pehle start ho. Port sun raha hai ya nahi, healthcheck batata hai. `down` containers aur network hatata hai. Volume tab mitaata hai jab `-v` ho. Bina `-v` ke data rehta hai.
:::

## Common mistakes

- `depends_on` ko ready samajhna. `service_started` process start hai. Port ke liye healthcheck chahiye.
- Cycle banana. Dono services ek doosre pe depend karein to start atak sakta hai. Retry use karo.
- Sirf `pull` karke sochna ki chal raha container badal gaya. Naye image ke liye `up -d` recreate karta hai.
- Do folders ko same project naam de dena. Woh ek project ban kar ek doosre ko overwrite kar sakte hain.
- Compose ko kai machines ka scheduler samajhna. Yeh ek Docker host ka file hai.

## Summary

- **File.** Services image, ports, env, aur network ek YAML mein rakhte hain. `up` missing cheezein banata hai.
- **Naam.** Project network pe service naam resolve hota hai. `docker ps` pe project prefix lagta hai.
- **depends_on.** Start order hai. `service_healthy` tab wait karta hai jab healthcheck ho.
- **Commands.** `up -d` background hai. `logs` service ka naam leta hai. `down` volume tab mitaata hai jab `-v` ho.
- **Host.** Yeh ek machine ka stack hai. Naya image purane container mein apne aap nahi ghushta.

Agle chapter Multi-stage Builds mein aap build stage aur final JRE padhoge.

## Practice

1. `api` `web` ke start ke turant baad connection refused kyun de sakta hai?

:::answer
`depends_on` ki list sirf itna kehti hai ki `web` ka container start ho chuka. Nginx process port sun raha hai ya nahi, yeh healthcheck batata hai. Bina test ke `service_healthy` nahi banta. App ko phir bhi retry chahiye. Pehle `docker compose logs web` padho. Phir curl se host port check karo. Refused ka matlab listener abhi nahi.
:::

2. `docker compose pull` ke baad purana container purani image kyun dikhata hai?

:::answer
`pull` local image update karta hai. Chal raha container create time ki image pe rehta hai. `docker compose up -d` config ya image badli ho to recreate karta hai. Sirf pull process ko nahi badalta. `ps` se image id dekho. Volume `down` bina `-v` ke rehta hai, isliye recreate data mitaata nahi jab volume laga ho.
:::

## Interview Q&A

:::qa
Compose file mein service kya hai?
---
Service ek container ka description hai: image ya build, ports, env, networks. Naam project network pe DNS ban sakta hai. Compose project prefix laga kar resources banata hai. `up` missing cheezein banata hai.

`down` containers aur network hatata hai. Volume tab tak rehta hai jab `-v` na ho. Yeh ek host ka tool hai. Kai nodes ka scheduler nahi. File git mein hai. Image nahi.
:::

:::qa
`depends_on` ko ready kyun nahi kehna chahiye?
---
`service_started` sirf itna hai ki container process start ho gaya. Woh port sun raha hai ya nahi, yeh healthcheck batata hai. `service_healthy` us check ka wait karta hai. Bina test ke healthy nahi banta. Test ka exit `0` healthy hai.

App ko phir bhi retry chahiye. Cycle mat banao. Tight interval CPU khata hai. Pehle manual curl, phir healthcheck. Sample ki list order dikhati hai, ready nahi.
:::

:::qa
`docker compose up -d` ke baad aap kya dekhte ho?
---
`docker compose ps` status dikhata hai. `logs` service ka naam lekar output dikhata hai. `-f` follow hai. Follow ka Ctrl-C container nahi rokta. Bina `-d` ke up logs terminal mein rakhta hai aur Ctrl-C stop kar deta hai.

Port busy ho to doosra project same mapping le raha hai. Project naam prefix `docker ps` mein dikhta hai. Do folders same naam pe ek project ban sakte hain. `-p` prefix alag karta hai.
:::

:::qa
Compose Kubernetes kyun nahi hai?
---
Woh ek Docker host pe chalata hai. Kai machines ka scheduler nahi hai. Rolling update yahan nahi hai. Pod aur node agle course mein hain. Single host ke liye yeh file theek hai.

`pull` image lata hai. `up -d` container ko nayi image se recreate kar sakta hai. Sirf pull chal rahe process ko nahi badalta. Production bolo to pehle poocho ek node hai ya kai.
:::

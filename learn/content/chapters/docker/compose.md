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

Teen alag-alag `docker run` commands chalane se aksar alag network ya bhoola hua volume reh jaata hai, aur agli baar aadha stack hi start hota hai. Interviews mein pucha jaata hai ki `depends_on` ko ready kyun nahi maante. Asli job mein ek `compose.yaml` web, api, aur database ko ek project ki tarah ek saath start karti hai aur `down` unhe saaf tarah hata deta hai. Yaad rakhein ki `service_started` sirf process start hone ko batata hai, jabki healthy hone ke liye alag check chahiye. Is chapter mein hum isi file aur uske startup order ko samjhenge.

## Definition

Compose ek YAML file hai jo kai containers ko ek single project ke roop mein chalati hai. English mein isko Compose kehte hain. Har service mein image ya build context ke saath uske ports, env, volumes, aur networks define hote hain. `docker compose up` is file ko padh kar network, volume, aur containers banata hai, aur `docker compose down` containers aur file wala network hata deta hai (purana `docker-compose` hyphen ke saath v1 tool tha, jabki aaj `docker compose` Docker CLI ka built-in plugin hai).

Ek chhota example dekhein: `web` service mein `image: nginx:1.27` aur `ports` ke neeche `"127.0.0.1:8080:80"`. Yeh ek single host ka stack hai, kai machines ka scheduler nahi.

## How it works

### Services, naam, aur project

`services` ke neeche `web` aur `api` service names hote hain, jinse Compose project prefix laga kar containers banata hai. Us project ke network par yeh naam DNS se resolve hote hain, isliye `api` ke andar se `web` naam seedha kaam karta hai. `image: nginx:1.27` local na hone par image pull karta hai, jabki `build: .` us folder ke Dockerfile se build karta hai (ek service mein image aur build dono ho sakte hain). Is example mein `api` par `image: demo-api:1` hai, yani image pehle se built maani gayi hai—YAML file khud compiler nahi chalati, aur yeh page `up` nahi chalata.

`ports` host mapping set karta hai, aur `"127.0.0.1:8080:80"` ko quotes mein rakhne se colon parsing safe rehti hai aur demo loopback par rehta hai. `environment` runtime env variables deta hai jo image ke `ENV` ko override karte hain; `APP_MODE: demo` secret nahi hai, aur asli passwords ko is file mein rakhne ke bajay gitignored `.env` file mein rakhein. Top-level `networks: shop` network declare karta hai jise Compose `up` ke waqt khud bana deta hai, isliye aapko alag se `docker network create` nahi chalana padta. Compose file ko Git mein rakhein, image ko nahi.

Compose har resource ke aage project name ka prefix lagata hai, jo default mein folder ka naam hota hai—isliye ek hi naam ke do folders ek doosre ke containers overwrite kar sakte hain. Zaroorat ho to `-p demo` se alag prefix set karein, aur yahi prefix aapko `docker ps` mein dikhega.

### depends_on ready kyun nahi hota

`depends_on` startup order set karta hai, service ki readiness nahi. `condition: service_started` sirf itna dekhta hai ki doosra container start ho gaya, yeh nahi ki uske andar ka process port par listen kar raha hai ya nahi. Database jaisi services ke liye `healthcheck` (test command, interval, retries) likhein aur `condition: service_healthy` use karein. Test command ka exit `0` healthy maana jaata hai aur lagataar non-zero exits unhealthy; bina test command ke `service_healthy` kabhi poora nahi hota. Healthcheck ke baad bhi apps mein apna connection retry logic hona chahiye taaki chhote startup gaps handle ho sakein.

Kabhi bhi dependency cycle na banayein jahan `web` `api` par aur `api` `web` par depend kare, warna startup atak sakta hai—order ek taraf hona chahiye, aur agar dono ko ek doosre ki zaroorat ho to retry use karein. (Sample mein `api` `web` par sirf order dikhane ke liye depend karta hai; asli app mein `api` aksar database par depend karta hai.) Healthcheck lagane se pehle manual `curl` se port confirm karein, aur bahut tight interval rakh kar CPU waste na karein.

`docker compose config` `up` chalane se pehle resolved YAML dikhata hai, aur `-f` flags ka order decide karta hai ki kaun si override file jeetegi. Dev file ports ko local rakh sakti hai aur base file se secrets alag rakh sakti hai (sample mein `${}` avoid kiya gaya hai taaki YAML seedha parse ho).

### up, down, aur ek host

Bina `-d` ke `docker compose up` logs terminal mein dikhata hai aur Ctrl-C se stack ruk jaata hai, jabki `docker compose up -d` use background mein chalaata hai. Uske baad `docker compose ps` status dikhata hai, `docker compose logs api` sirf `api` ke logs dikhata hai, aur `-f` live follow karta hai (follow par Ctrl-C dabane se container nahi rukta). `down` containers aur network hata deta hai, par volume tab tak bana rehta hai jab tak `-v` na lagayein. Dubara `up` chalane par agar config same hai to purane containers reuse hote hain, aur config badalne par recreate hote hain.

`docker compose pull` nayi images fetch karta hai, lekin chal rahe containers ko nahi badalta—unhe nayi image par recreate karne ke liye baad mein `up -d` chalana padta hai. Migration jaise one-off commands ke liye `up` ke bajay `docker compose run` use karein.

Agar port busy dikhe to koi doosra project same mapping use kar raha hai, jise aap `ps` se dekh sakte hain. Compose ek single Docker host par chalta hai, isliye isme rolling updates ya multi-machine scheduling nahi hoti; agar koi production ki baat kare to pehle poochein ki ek node hai ya kai (pods aur nodes agle course Kubernetes mein aayenge).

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

`depends_on` ki list yahan `service_started` jaisa order hai. Healthy alag `healthcheck` maangta hai.

```bash compose-up.sh
docker compose up -d
```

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

---
title: "Volumes"
slug: volumes
section: docker
description: "Container ki writable layer data nahi bachati. Named volume aur bind mount data ko alag rakhte hain."
tags: ["docker", "volume", "bind-mount"]
code: none
template: concept
---

## Why it matters

Agar aap database ko container ki writable layer mein chhod denge, to `docker rm` chalate hi saari tables mit jaayengi aur naya container bilkul khali start hoga. Interviews mein pucha jaata hai ki named volume aur bind mount mein kya farq hai, aur `POSTGRES_PASSWORD` env badalne se existing database ka password kyun nahi badalta. Asli job mein data volume par rehta hai, schema migrations se aata hai, aur secrets environment variables se aate hain. Agar `docker inspect` ki `Mounts` list khali hai, to samajh jaiye ki data delete hone ka khatra hai. Is chapter mein hum isi container storage ko samjhenge.

## Definition

Volume container ke lifecycle ke bahar ka persistent storage hai. English mein isko volume kehte hain. Container ki writable layer `docker rm` ke saath hi mit jaati hai, jabki named volume Docker ka manage kiya hua disk area hai—aap use ek naam dete hain jaise `pgdata`, aur container ke andar kisi path jaise `/var/lib/postgresql/data` se jod dete hain. Container delete hone par bhi volume bana rehta hai, aur usi volume se judne wala naya container purana saara data dekh sakta hai.

Ek chhota example dekhein: `docker run -v pgdata:/var/lib/postgresql/data postgres:16`. Left side par volume ka naam hai aur right side par container ka data directory—yeh image layer nahi, balki runtime storage hai.

## How it works

### Writable layer data kyun nahi bachaati

Agar aap Postgres container ke andar bina volume lagaye koi table banate hain, to woh sirf container ki writable layer mein rehti hai. `docker rm` ke baad woh table gayab ho jaati hai aur agla container khali data directory ke saath start hota hai. Backup lene ya container delete karne se pehle hamesha confirm karein ki data volume par hai: `docker inspect` ke `Mounts` array mein type, source, destination, aur naam dikhta hai, aur khali list ka matlab hai ki koi volume attach nahi hai. Database container par kabhi `--rm` mat lagaiye, kyunki `--rm` exit hote hi writable layer ko hata deta hai.

Image mein `COPY` ki hui file volume nahi hoti—woh image layer ka hissa hoti hai, isliye har naye container mein wahi original file wapas aati hai aur runtime changes sirf us container ki layer mein rehte hain. Mount lagane par image ka woh path chhup jaata hai, siwaye tab jab volume bilkul khali ho aur image usme initial files copy kare. Postgres mein log aksar yahan surprise hote hain: pehli start par yeh khali volume ko data files se bhar deta hai, aur baad ki starts par purani volume files padhta hai, image ki fresh copy nahi.

Anonymous volume tab banta hai jab aap bina naam diye `-v /var/lib/postgresql/data` likhte hain (ya image `VOLUME` declare kare aur aap naam na dein). Docker use ek random hash naam de deta hai jise aap bhool jaate hain aur dheere-dheere disk bhar jaati hai. `docker volume ls` se existing volumes dekhein, aur `docker volume prune` tabhi chalayein jab aapne list check kar li ho—galat prune poora database mita sakta hai.

### Named volume aur Postgres init

`docker volume create pgdata` disk par volume banata hai, aur `docker run -v pgdata:/var/lib/postgresql/data` use database directory se jodta hai. Pehli start par database files volume mein initialize hoti hain, aur container remove karne ke baad bhi wahi `-v` lagane par saari files wapas mil jaati hain. Left side par volume ka naam aur right side par container path rakhein; inhe ulta likhne par data galat jagah chala jaata hai (quotes isliye lagate hain taaki shell colon ko alag na samjhe).

`POSTGRES_PASSWORD` environment se aata hai, image se nahi (examples mein `demo` jaisa placeholder rakhein aur asli password kabhi Git mein commit na karein). Official Postgres image initialization sirf tabhi chalati hai jab data directory khali ho, aur usi waqt env se user banati hai. Agar volume mein pehle se files hain to init skip ho jaati hai, isliye baad mein `POSTGRES_PASSWORD` badalne se password nahi badalta. Password badalne ke liye ya to SQL se alter karein, ya volume hata kar khali directory se dubara init karein (jisse purana data mit jaayega); yeh Docker ka bug nahi, image ke entrypoint ka rule hai.

Postgres ka naya major version aksar purani data directory ko seedha nahi padh sakta, isliye `latest` tag use karne par kal naya major version aakar purane volume ko reject kar sakta hai. Hamesha tag pin karein, jaise yahan `postgres:16`, taaki data format image version se match kare. `docker volume rm pgdata` tabhi chalta hai jab koi container use na kar raha ho, isliye sach mein data mitana ho to pehle container hatayein.

### Bind mount, tmpfs, aur Compose

Bind mount host ke ek folder ko seedha container ke path se jod deta hai: `docker run -v "$PWD/demo-notes:/data"` host ke `demo-notes` folder ko `/data` se jodta hai taaki edits turant dikhein, jo development mein source code ke liye bahut kaam aata hai. Lekin production container ke paas aapke laptop ka `$PWD` nahi hota, aur host paths Linux aur Docker Desktop par alag tarah behave kar sakti hain, jabki named volume is farq ko chhupa deta hai. Dono `-v` se likhe jaate hain aur rule simple hai: left side mein slash ho to bind mount hai, aur sirf naam ho to named volume.

Bind mount host ki permissions use karta hai (agar container root file banaye to host par bhi root owner ho sakta hai). Config files ke liye `:ro` (read-only) theek hai, par database directory par `:ro` kabhi mat lagayein. `tmpfs` sirf memory mein rehta hai aur restart par gayab ho jaata hai, isliye database ke liye galat hai.

Compose file mein service ke andar `volumes` list hoti hai aur file ke neeche `volumes: pgdata` declare hota hai. `docker compose down` sirf containers rok kar hatata hai aur volume ko bachaye rakhta hai, jabki `docker compose down -v` volumes ko bhi delete kar deta hai. Isliye pehle bina `-v` ke `down` chalayein, aur `-v` sirf tab pass karein jab aapko sach mein clean reset chahiye. Compose file ko Git mein rakhein, data files ko nahi—named volume waise bhi Git ke bahar rehta hai.

| | Named volume | Bind mount |
| --- | --- | --- |
| Kya hai | Docker ka managed disk area, ek naam | Host ka folder, seedha chipka hua |
| Syntax | `-v pgdata:/var/lib/postgresql/data` | `-v "$PWD/demo-notes:/data"` |
| Kab use karo | Database ya uploads jo container se lambi hon | Dev mein source ya config jo editor dekhe |
| Speed ya memory | Docker path sambhalta hai, git ke bahar | Host ki disk aur permissions |
| Common pitfall | Password env ko init samajh lena jab data pehle se ho | Left pe slash bhool kar naam bana dena, ya root owner |

Database ke liye named volume choose karo, kyunki host path har machine pe same nahi hota aur naam sentence mein aa sakta hai.

## Example

Password sirf `demo` hai. Ise asli secret mat samajhna. Volume container ke delete hone ke baad bhi reh sakta hai.

```yaml db-compose.yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: demo
      POSTGRES_DB: app
    volumes:
      - "pgdata:/var/lib/postgresql/data"
volumes:
  pgdata:
```

Naam ke aage project prefix lag sakta hai. Yeh company disk ka path nahi hai. 

```bash volume-ls.sh
docker volume ls
```

```output
DRIVER    VOLUME NAME
local     pgdata
```

YAML data dir ko naam se jodti hai. List woh naam dikhati hai. Yeh page database start nahi karti.

Khud try karo. Left pe slash bind kyun hai, aur `down -v` volume kyun mitaata hai?

:::answer
`-v` ke left pe slash host path hai, isliye bind. Naam named volume hai. `docker compose down` container hatata hai aur volume rakhta hai. `down -v` volume bhi mitaata hai. Reset tabhi chahiye jab demo data jaane do.
:::

## Common mistakes

- Database ko writable layer mein chhodna. `docker rm` ya `--rm` tables mita deta hai.
- `-v` ka left ulta likhna. Slash bind hai. Naam volume hai. Data galat jagah chala jaata hai.
- `POSTGRES_PASSWORD` badal kar naya password expect karna. Init sirf khali data dir pe chalti hai.
- Anonymous hash volume ko named volume samajhna. Naam bhool jaata hai aur disk bharta hai.
- `docker compose down -v` ko normal stop samajhna. `-v` volume delete karta hai. Pehle bina `-v` down karo.

## Summary

- **Layer.** Writable layer container ke saath jaati hai. Mutable data usme mat chhodo.
- **Named volume.** Docker naam se disk rakhta hai. Container rm ke baad data reh sakta hai.
- **Init.** Postgres password tab set karta hai jab data dir khali ho. Bhara volume init skip karta hai.
- **Bind.** Left pe slash host folder hai. Dev source ke liye useful hai. Database ke liye naam theek hai.
- **down.** Bina `-v` volume rehta hai. `-v` use mitaata hai. Git mein file jaati hai, rows nahi.

Agle chapter Networks mein aap user-defined bridge aur naam se DNS padhoge.

## Practice

1. Writable layer database ke liye kyun kaafi nahi?

:::answer
`docker rm` us layer ko mita deta hai. Naya container khali start hota hai. Table layer mein thi to rm ke baad nahi rehti. Image ki `COPY` naye container mein wapas aati hai, mutable rows nahi. `inspect` ki `Mounts` khali ho to volume nahi hai. Pehle Mounts dekho, phir rm. Database pe `--rm` mat lagao.
:::

2. Postgres password env badalne se password kyun nahi badalta?

:::answer
Init sirf khali data dir pe chalti hai. Purane volume mein files hon to image init skip kar deti hai aur purana password rehta hai. Naya password SQL se alter karo, ya volume hata kar khali init karo. Khali init demo data mita deta hai. `latest` tag kal naya major version le aa sakta hai jo purana volume reject kare. `postgres:16` pin rakho.
:::

## Interview Q&A

:::qa
Named volume aur bind mount ka farq kya hai?
---
Named volume Docker manage karta hai. Aap naam dete ho, jaise `pgdata`, aur container path se jodte ho. Bind host ka folder seedha chipkaata hai. `-v` ke left pe slash ho to bind hai. Naam ho to volume hai.

Bind dev source ke liye useful hai, kyunki edit turant dikhta hai. Database ke liye named volume theek hai, kyunki host path har machine pe same nahi hota. Container root bind pe host files ka owner bana sakta hai.
:::

:::qa
Postgres password change kyun ignore hota hai?
---
Official image data directory khali hone pe init chalati hai aur `POSTGRES_PASSWORD` se user banati hai. Volume mein pehle se files hon to init skip ho jaati hai. Env badalne se purana data nahi badalta.

Naya password SQL se alter karo, ya volume reset karke khali init karo. Reset demo rows mita deta hai. Yeh image ka entrypoint rule hai, Docker ki random galti nahi. Tag pin karo, `latest` mat chhodo.
:::

:::qa
`docker compose down` aur `down -v` mein kya farq hai?
---
`down` containers rok kar hatata hai. File wala volume rehta hai, isliye agli `up` wahi data dekhti hai. `down -v` volumes bhi mitaata hai. Galat `-v` demo database khatam kar deta hai.

Pehle bina `-v` down karo. Reset chahiye tab hi `-v`. Project prefix naam ke aage lag sakta hai. Password sample mein `demo` hai. Asli password YAML mein commit mat karo.
:::

:::qa
Anonymous volume kyun chhod dete hain?
---
Bina naam ke `-v /path` ya image ki `VOLUME` line Docker ko hash naam de deti hai. Woh data rakhta hai, lekin aap use sentence mein nahi pehchan paate. `docker volume ls` use dikhata hai. Bhoolne pe disk bharta hai.

Named volume isliye saaf hai kyunki `pgdata` bolte hi pata chalta hai. `tmpfs` restart pe jaata hai, isliye database uspe nahi chalna chahiye. `volume rm` tabhi chalta hai jab koi container use na kar raha ho.
:::

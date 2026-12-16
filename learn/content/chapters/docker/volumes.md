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

Database ko container ki writable layer mein chhodoge to `docker rm` tables mita dega, aur naya container khali start hoga. Interviewer named volume aur bind mount ka farq poochta hai, aur yeh bhi ki Postgres password env badalne se password kyun nahi badalta. Asli job mein data volume pe rehta hai, schema migration se aata hai, aur secret env se aata hai. `docker inspect` ki `Mounts` list khali ho to data marne wala hai. Yeh chapter woh storage hai.

## Definition

Volume container ke bahar ka storage hai. English mein isko volume kehte hain. Container ki writable layer us container ke saath jaati hai. `docker rm` us layer ko mita deta hai. Named volume Docker ka managed disk area hai. Aap use naam dete ho, jaise `pgdata`, aur container ke andar ek path se jodte ho, jaise `/var/lib/postgresql/data`. Container delete ho to volume reh sakta hai. Naya container usi naam se wahi data dekhta hai.

Chhota example: `docker run -v pgdata:/var/lib/postgresql/data postgres:16`. Left naam volume hai. Right container ka data dir hai. Yeh image layer nahi hai. Yeh runtime storage hai.

## How it works

### Layer data kyun nahi hai

Agar aap Postgres container ke andar table banao aur volume na lagao, table writable layer mein hai. `docker rm` ke baad table nahi rehti. Naya container khali data directory ke saath start hota hai. Log is baat ko tab samajhte hain jab demo data gayab ho. Backup se pehle confirm karo ki data volume pe hai. `docker inspect` ke `Mounts` array mein type, source, destination, aur naam hota hai. Khali list ka matlab koi volume nahi. Pehle inspect, phir rm. `--rm` exit pe layer hata deta hai. Database pe `--rm` mat lagao.

Image mein `COPY` ki hui file volume nahi hai. Woh har naye container mein wapas aati hai, kyunki woh layer ka hissa hai. Container ke andar badlo to change sirf us container ki layer mein hai. Mount us path ko hide kar deta hai. Mount ke neeche ki image file tab dikhti hai jab volume khali ho aur image use copy kare. Postgres pe yeh surprise hota hai: pehli start data dir ko volume mein bhar deti hai. Baad ki start purani files dekhti hai, image ki copy nahi.

Anonymous volume tab banta hai jab aap `-v /var/lib/postgresql/data` likho bina naam ke, ya image `VOLUME` declare kare aur aap naam na do. Docker hash naam de deta hai. Aap use bhool jaate ho aur disk bharta hai. `docker volume ls` use dikhata hai. `docker volume prune` unused volumes hataata hai. Prune tab chalao jab list dekh lo ki koi naam chahiye nahi. Galat prune database mita deta hai. Yahan prune assignment nahi hai. Sirf list aur inspect.

### Named volume aur Postgres init

`docker volume create pgdata` disk pe volume banata hai. `docker run -v pgdata:/var/lib/postgresql/data` data dir ko us volume se jodta hai. Pehli start pe database files volume mein init hoti hain. Container rm ke baad same `-v` wahi files wapas deta hai. Left side volume ka naam hai, right side container path. Ulta likhna data galat jagah rakh deta hai. Quote isliye hain taaki shell colon ko command ka hissa na bana de.

`POSTGRES_PASSWORD` env se aata hai, image se nahi. Sample value `demo` hai. Asli password git mein commit nahi hota. Official image data dir khali hone pe init chalati hai aur us env se user banati hai. Agar volume mein pehle se files hain, init skip ho jaati hai. Aap password env badal kar sochte ho password badal gaya. Nahi badla, kyunki purana data volume mein hai. Naya password SQL se alter karo, ya volume hata kar khali init karo. Khali init demo data mita deta hai. Yeh Docker bug nahi hai. Yeh image ka entrypoint rule hai.

Postgres major version aksar purane data dir ko seedha nahi padhta. `latest` kal naya major le aa sakta hai aur purana volume reject kar de. Tag pin karo. Sample `postgres:16` hai. Data ka format image ke version se match hona chahiye. Volume portable hai, lekin magic upgrade nahi karta. `docker volume rm pgdata` tabhi chalta hai jab koi container use na kar raha ho. Pehle container hatao, phir volume, agar sach mein data mitana hai.

### Bind, tmpfs, aur Compose

Bind mount host ka folder seedha container ke path pe chipka deta hai. `docker run -v "$PWD/demo-notes:/data"` host ki `demo-notes` ko `/data` se jodta hai. Edit turant dikhta hai. Dev source ke liye yeh useful hai. Production container ko laptop ka `$PWD` nahi milta. Path Linux aur Docker Desktop pe alag behave kar sakta hai. Named volume us farq ko chhupaata hai. Dono ko `-v` se likha ja sakta hai. Left side mein slash ho to bind. Naam ho to volume. Yeh rule yaad rakho.

Bind host ki permissions use karta hai. Container root file banaye to host pe bhi root owner ho sakta hai. `:ro` config ke liye theek hai. Database dir pe `:ro` mat lagao. `tmpfs` memory mein hota hai aur restart pe jaata hai, isliye database ke liye galat hai.

Compose file mein service ke `volumes` list hoti hai aur file ke neeche `volumes: pgdata` declare hota hai. `docker compose down` container hatata hai. Volume tab tak rehta hai jab tak `down -v` na ho. `-v` yahan volumes delete karta hai. Pehle bina `-v` down karo. Reset chahiye tab hi `-v`. Project prefix naam ke aage lag sakta hai, jaise folder ka naam. Git mein Compose file jaati hai, data files nahi. Bind folder ko gitignore karo. Named volume git ke bahar hi rehta hai.

| | Named volume | Bind mount |
| --- | --- | --- |
| Kya hai | Docker ka managed disk area, ek naam | Host ka folder, seedha chipka hua |
| Syntax | `-v pgdata:/var/lib/postgresql/data` | `-v "$PWD/demo-notes:/data"` |
| Kab use karo | Database ya uploads jo container se lambi hon | Dev mein source ya config jo editor dekhe |
| Speed ya memory | Docker path sambhalta hai, git ke bahar | Host ki disk aur permissions |
| Common pitfall | Password env ko init samajh lena jab data pehle se ho | Left pe slash bhool kar naam bana dena, ya root owner |

Database ke liye named volume choose karo, kyunki host path har machine pe same nahi hota aur naam sentence mein aa sakta hai.

## Example

Password sirf `demo` hai. Ise asli secret mat samajhna. Volume container ke delete hone ke baad bhi reh sakta hai. Neeche ka text example output hai, live server nahi.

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

Naam ke aage project prefix lag sakta hai. Yeh company disk ka path nahi hai. Neeche ka text example output hai, live server nahi.

```bash volume-ls.sh
docker volume ls
```

Neeche ka text example output hai, live server nahi.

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

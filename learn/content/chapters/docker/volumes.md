---
title: Volumes
slug: volumes
section: docker
code: none
description: "Container ki writable layer data nahi bachati. Named volume aur bind mount data ko alag rakhte hain."
tags: [docker, volume, bind-mount]
---

## Introduction

Container ki writable layer us container ke saath jaati hai. docker rm data mita deta hai jo sirf us layer mein tha. Database, uploads, aur logs jo aap rakhna chahte ho, unhe volume mein rakho. Named volume Docker ka managed disk area hai. Aap use naam dete ho, jaise pgdata, aur container ke andar ek path se jodte ho, jaise /var/lib/postgresql/data. Container delete ho to volume reh sakta hai. Naya container usi naam se wahi data dekhta hai. Yeh image layer nahi hai. Image read-only template hai. Volume runtime storage hai.

Bind mount alag hai. Woh aapke host ka folder seedha container ke path pe chipka deta hai. Dev mein source code ke liye yeh useful hai, kyunki edit turant dikhta hai. Production mein named volume zyada portable hai, kyunki host path har machine pe same nahi hota. tmpfs memory mein hota hai aur restart pe jaata hai. Anonymous volume tab banta hai jab image VOLUME declare kare aur aap naam na do. Woh bhi data rakhta hai aur bhoolne pe disk bharta hai. Sample password sirf shabd demo hai. Kisi company ka database yahan nahi hai.

## 1. Layer data nahi hai

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Layer data nahi hai
subtitle: Jaise Flipkart Layer data nahi hai dikhaye
nodes: Write | Rm | Image
captions: layer | gone | safe
pill: ok | focus
step: 1. Write | Likhai writable layer mein hoti hai. | focus: 0
step: 2. Rm | rm us layer ko mita deta hai. | focus: 1
step: 3. Image | Image khud nahi mit-ti. | focus: 2
:::

### 1.1 rm kya le jaata hai

:::steps
title: rm kya le jaata hai
subtitle: Jaise Flipkart aur rm kya le jaata hai
nodes: Write | Rm | Image
captions: layer | gone | safe
pill: ok | focus
step: 1. Write | Likhai writable layer mein hoti hai. | focus: 0
step: 2. Rm | rm us layer ko mita deta hai. | focus: 1
step: 3. Image | Image khud nahi mit-ti. | focus: 2
:::

Agar aap postgres container ke andar table banao aur volume na lagao, table container ke writable layer mein hai. docker rm ke baad table nahi rehti. Naya container khali data directory ke saath start hota hai. Log is baat ko tab samajhte hain jab demo data gayab ho. Backup se pehle yeh confirm karo ki data volume pe hai, layer pe nahi. docker inspect Mounts dikhata hai. Khali list ka matlab koi volume nahi. Pehle inspect, phir rm. --rm wala run to exit pe hi layer hata deta hai. Database pe --rm mat lagao.

Image mein COPY ki hui file volume nahi hai. Woh har naye container mein wapas aati hai, kyunki woh layer ka hissa hai. Aap use container ke andar badlo to change sirf us container ki layer mein hai. Image wapas purani file dikhati hai naye container pe. Yeh farq interview mein poocho to clear bolo. Template image mein hai. Mutable data volume mein hai. Dono ko ek path pe mix karna ho to volume us path ko hide kar deta hai. Mount ke neeche ki image file dikhai nahi deti jab tak volume khali na ho aur Docker use copy na kare. Postgres pe yeh surprise hota hai.

### 1.2 Inspect mounts

:::steps
title: Inspect mounts
subtitle: Jaise Flipkart aur Inspect mounts
nodes: Mounts | Dest | Name
captions: list | path | vol
pill: ok | focus
step: 1. Mounts | Mounts list volume ya bind dikhati hai. | focus: 0
step: 2. Dest | Destination container ke andar ka path hai. | focus: 1
step: 3. Name | Name named volume ka hai. | focus: 2
:::

docker inspect web ke JSON mein Mounts array hota hai. Type volume ya bind hota hai. Destination container path hai. Source host pe asli jagah hai, named volume ke liye Docker ka folder, bind ke liye aapka path. Name sirf named volume pe hota hai. Sample output chhota rakha hai. Poora inspect bahut lamba hota hai. Aap jq se Mounts nikaal sakte ho, lekin jq ke bina bhi key dhoondh sakte ho. Yahan itna kaafi hai ki rm se pehle Mounts dekho. Khali Mounts aur important data ka matlab data marne wala hai.

Anonymous volume ka Name lamba hash hota hai. docker volume ls use dikhata hai. Container rm ke baad bhi woh reh sakta hai. docker volume prune unused volumes hataata hai. Prune tab chalao jab aapne ls karke dekha ho ki koi naam chahiye nahi. Galat prune database mita deta hai. Is chapter mein prune ko assignment mein mat rakhna. Sirf list aur inspect. Production pe prune ek reviewed change hai, aadat nahi. Demo volume ka naam pgdata rakho taaki aap use pehchaan sako.

## 2. Named volume

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Named volume
subtitle: Jaise Flipkart Named volume dikhaye
nodes: Create | Mount | Keep
captions: name | -v | rm
pill: ok | focus
step: 1. Create | docker volume create naam banata hai. | focus: 0
step: 2. Mount | -v naam aur container path jodta hai. | focus: 1
step: 3. Keep | Container rm volume ko nahi mitata. | focus: 2
:::

### 2.1 Create aur mount

:::steps
title: Create aur mount
subtitle: Jaise Flipkart aur Create aur mount
nodes: Create | Mount | Keep
captions: name | -v | rm
pill: ok | focus
step: 1. Create | docker volume create naam banata hai. | focus: 0
step: 2. Mount | -v naam aur container path jodta hai. | focus: 1
step: 3. Keep | Container rm volume ko nahi mitata. | focus: 2
:::

docker volume create pgdata disk pe ek volume banata hai. docker run -v pgdata:/var/lib/postgresql/data postgres image ke data dir ko us volume se jodta hai. Pehli start pe database files volume mein init hoti hain. Container rm ke baad docker run same -v se wahi files wapas milti hain. Password env POSTGRES_PASSWORD demo hai. Asli password env se aata hai, image se nahi, aur git mein commit nahi hota. Sample YAML mein demo likha hai taaki aap shape dekho. Use production copy mat samajhna.

Left side volume ka naam hai, right side container path. Ulta likhna data galat jagah rakh deta hai. Quotes isliye hain taaki parser aur shell colon ko calmly len. docker volume inspect pgdata Mountpoint dikhata hai, host ka folder. Us folder ko haath se edit mat karo jab container chal raha ho. Permissions root ki ho sakti hain. Backup ke liye docker run ek alag container se volume ko tar mein copy karna safer pattern hai. Host path pe sudo se ghusna zaroori nahi. Yahan command ka idea kaafi hai.

### 2.2 Postgres surprise

:::steps
title: Postgres surprise
subtitle: Jaise Flipkart aur Postgres surprise
nodes: Init | Hide | Pass
captions: once | mount | env
pill: ok | focus
step: 1. Init | Init tab hota hai jab data dir khali ho. | focus: 0
step: 2. Hide | Mount image ki files ko hide kar sakta hai. | focus: 1
step: 3. Pass | Password sirf pehli init pe set hota hai. | focus: 2
:::

Official postgres image data dir khali hone pe init chalati hai aur POSTGRES_PASSWORD se user banati hai. Agar volume mein pehle se files hain, init skip ho jaata hai. Aap password env badal kar sochte ho password badal gaya. Nahi badla, kyunki purana data volume mein hai. Naya password chahiye to ya to SQL se alter karo, ya volume hata kar khali init karo. Khali init demo data mita deta hai. Isliye pehle samjho volume bhara hai ya khali. Yeh Docker bug nahi hai. Yeh image ka entrypoint rule hai.

Version upgrade bhi volume se judi hai. Postgres major version aksar purane data dir ko seedha nahi padhta. Nayi image purane volume pe fail ho sakti hai. Upgrade ka alag dump aur restore hota hai. Is chapter mein version 16 pin hai. latest mat use karo, warna kal 17 aa kar purana volume reject kar de. Tag pin layers chapter jaisa hi hai. Data ka format image ke version se match hona chahiye. Volume portable hai, lekin magic upgrade nahi karta.

## 3. Bind mount

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Bind mount
subtitle: Jaise Flipkart Bind mount dikhaye
nodes: Host | Cont | Live
captions: left | right | edit
pill: ok | focus
step: 1. Host | Left side host ka folder hai. | focus: 0
step: 2. Cont | Right side container path hai. | focus: 1
step: 3. Live | Edit host pe dikhta hai, container mein bhi. | focus: 2
:::

### 3.1 Host path

:::steps
title: Host path
subtitle: Jaise Flipkart aur Host path
nodes: Host | Cont | Live
captions: left | right | edit
pill: ok | focus
step: 1. Host | Left side host ka folder hai. | focus: 0
step: 2. Cont | Right side container path hai. | focus: 1
step: 3. Live | Edit host pe dikhta hai, container mein bhi. | focus: 2
:::

docker run -v "$PWD/demo-notes:/data" image host ke demo-notes ko container ke /data se jodta hai. Aap host pe file likho, container use turant dekhe. Dev server ke liye yeh theek hai. Production container ko laptop ka $PWD nahi milta. Path Linux aur Docker Desktop pe alag behave kar sakta hai. Named volume us farq ko chhupaata hai. Bind tab choose karo jab aap jaan boojh kar host files dikhana chahte ho. Warna named volume. Dono ko -v se likha ja sakta hai. Left side mein slash ho to bind, naam ho to volume. Yeh rule yaad rakho.

Bind mount host ki permissions use karta hai. Container root file banaye to host pe bhi root owner ho sakta hai. Aap apni file edit nahi kar paate. Dev mein user id match karna, ya named volume use karna, is pain ko kam karta hai. :ro flag read-only mount hai. Config file ke liye :ro accha hai, taaki container use na badle. Database dir pe :ro mat lagao, warna likhai fail hogi. Sample mein data dir read-write hai. Config alag mount ho sakti hai.

### 3.2 tmpfs aur anonymous

:::steps
title: tmpfs aur anonymous
subtitle: Jaise Flipkart aur tmpfs aur anonymous
nodes: Tmp | Anon | List
captions: ram | hash | see
pill: ok | focus
step: 1. Tmp | tmpfs memory mein rehta hai. | focus: 0
step: 2. Anon | Anonymous volume ka naam hash hota hai. | focus: 1
step: 3. List | volume ls unhe dikha deta hai. | focus: 2
:::

docker run --tmpfs /tmp image /tmp ko memory mein rakhta hai. Secret scratch file ke liye yeh theek ho sakta hai, kyunki disk pe nahi likhta. Restart pe data jaata hai. Database ke liye tmpfs galat hai. Anonymous volume tab banta hai jab aap -v /var/lib/postgresql/data likho bina naam ke, ya image VOLUME line ho. Docker khud hash naam de deta hai. Aap use bhool jaate ho. Named volume isliye better hai kyunki naam aapke sentence mein aa sakta hai. pgdata bolte hi pata chal jaata hai.

docker volume ls aur docker volume rm pgdata tab kaam karta hai jab koi container use na kar raha ho. In use error aayega. Pehle container stop aur rm, phir volume rm, agar aap sach mein data mitana chahte ho. Demo khatam hone pe apna pgdata hata sakte ho. Kisi shared machine ka volume mat hatana. Naam pgdata demo hai. Production naam team ki convention hota hai. Yahan convention itni hai ki naam meaningful ho aur password demo se zyada na dikhe.

## 4. Compose mein volume

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Compose mein volume
subtitle: Jaise Flipkart Compose mein volume dikhaye
nodes: Svc | Vol | Top
captions: db | pgdata | name
pill: ok | focus
step: 1. Svc | Service db postgres image chalati hai. | focus: 0
step: 2. Vol | Volume pgdata data dir se juda hai. | focus: 1
step: 3. Top | Top-level volumes naam declare karta hai. | focus: 2
:::

### 4.1 File ka shape

:::steps
title: File ka shape
subtitle: Jaise Flipkart aur File ka shape
nodes: Svc | Vol | Top
captions: db | pgdata | name
pill: ok | focus
step: 1. Svc | Service db postgres image chalati hai. | focus: 0
step: 2. Vol | Volume pgdata data dir se juda hai. | focus: 1
step: 3. Top | Top-level volumes naam declare karta hai. | focus: 2
:::

Compose file mein services ke andar volumes list hoti hai aur file ke neeche volumes: pgdata declare hota hai. Bina top-level declare ke bhi Compose naam bana deta hai, lekin declare karna review mein clear hai. environment mein POSTGRES_PASSWORD demo hai. Ise secret manager se baad mein badalna hai. File git mein ja sakti hai kyunki value demo hai. Asli password commit mat karna. depends_on is file mein nahi hai. Sirf storage dikhani hai. Networks aur depends baad ke chapters mein hain.

docker compose up db volume banata hai aur container start karta hai, agar Docker ho. docker compose down container hatata hai. Volume tab tak rehta hai jab tak aap down -v na likho. -v yahan volumes delete karta hai. Galat -v demo data mita deta hai. Pehle down bina -v, data safe. Jab sach mein reset chahiye tab -v. Yeh flag rm se alag yaad rakho. Sample output volume create dikhata hai. Aapki machine pe naam project prefix ke saath ho sakta hai, jaise folder_pgdata. Woh normal hai.

### 4.2 Kya commit karna hai

:::steps
title: Kya commit karna hai
subtitle: Jaise Flipkart aur Kya commit karna hai
nodes: Yaml | Pass | Data
captions: yes | no | no
pill: ok | focus
step: 1. Yaml | Volume ka naam YAML mein commit karo. | focus: 0
step: 2. Pass | Asli password commit mat karo. | focus: 1
step: 3. Data | Volume ka data git mein nahi jaata. | focus: 2
:::

Git mein Compose file jaati hai, postgres ki data files nahi. Data local volume mein rehta hai aur har developer ka alag hota hai. Isliye mere paas jo rows hain woh aapke paas nahi hongi. Test seed alag se chalao. Company ki production database is file se attach nahi hoti. Sirf shape same ho sakti hai. Interview mein bolo: schema image ya migration se aata hai, rows volume mein rehti hain, secret env se aata hai. Teen jagah, teen rules.

Agar koi data folder git mein commit kar de, repo bloat hoti hai aur secrets bhi aa sakte hain. .gitignore mein data/ rakho agar bind mount use kar rahe ho. Named volume git ke bahar hi rehta hai, isliye woh safer default hai. Bind mount tab jab editor ko files chahiye. Dono ek saath ho sakte hain: source bind, database named volume. Sample mein sirf named volume hai. Agle chapter network un containers ko naam se jodega.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Password sirf demo hai. Ise asli secret mat samajhna aur git mein real value mat rakhna. Volume container ke delete hone ke baad bhi reh sakta hai.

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

Example output, CI mein nahi chalta:

```output
Volume pgdata created
Container demo-db-1 started
```

Naam ke aage project prefix lag sakta hai. Yeh company disk ka path nahi hai.

```bash volume-ls.sh
docker volume ls
docker inspect db --format '{{range .Mounts}}{{.Type}} {{.Name}} {{.Destination}}{{end}}'
```

Example output, CI mein nahi chalta:

```output
DRIVER    VOLUME NAME
local     pgdata
volume pgdata /var/lib/postgresql/data
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: The writable layer dies with the container. A volume can stay. | Writable layer container ke saath marti hai. Volume reh sakta hai.
line: A slash on the left of -v is a bind. A name is a volume. | -v ke left pe slash bind hai. Naam volume hai.
line: Postgres sets the password only when the data directory is empty. | Postgres password tab set karta hai jab data directory khali ho.
line: I do not put a real password in the Compose file. The sample says demo. | Main asli password Compose file mein nahi rakhta. Sample demo kehta hai.
line: down keeps the volume. down -v deletes it. | down volume rakhta hai. down -v use mitaata hai.
line: I look at Mounts before I remove a container that might hold data. | Data wale container ko hatane se pehle main Mounts dekhta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Layer data nahi hai.** Agar aap postgres container ke andar table banao aur volume na lagao, table container ke writable layer mein hai. docker rm ke baad table nahi rehti. Naya container khali data directory ke saath start hota hai. Log is baat ko tab samajhte hain jab demo data gayab ho. Backup se pehle yeh confirm karo ki data volume pe hai, layer pe nahi. docker inspect Mounts dikhata hai. Khali list ka matlab koi volume nahi. Pehle inspect, phir rm. --rm wala run to exit pe hi layer hata deta hai. Database pe --rm mat lagao.
- **2. Named volume.** docker volume create pgdata disk pe ek volume banata hai. docker run -v pgdata:/var/lib/postgresql/data postgres image ke data dir ko us volume se jodta hai. Pehli start pe database files volume mein init hoti hain. Container rm ke baad docker run same -v se wahi files wapas milti hain. Password env POSTGRES_PASSWORD demo hai. Asli password env se aata hai, image se nahi, aur git mein commit nahi hota. Sample YAML mein demo likha hai taaki aap shape dekho. Use production copy mat samajhna.
- **3. Bind mount.** docker run -v "$PWD/demo-notes:/data" image host ke demo-notes ko container ke /data se jodta hai. Aap host pe file likho, container use turant dekhe. Dev server ke liye yeh theek hai. Production container ko laptop ka $PWD nahi milta. Path Linux aur Docker Desktop pe alag behave kar sakta hai. Named volume us farq ko chhupaata hai. Bind tab choose karo jab aap jaan boojh kar host files dikhana chahte ho. Warna named volume. Dono ko -v se likha ja sakta hai. Left side mein slash ho to bind, naam ho to volume. Yeh rule yaad rakho.
- **4. Compose mein volume.** Compose file mein services ke andar volumes list hoti hai aur file ke neeche volumes: pgdata declare hota hai. Bina top-level declare ke bhi Compose naam bana deta hai, lekin declare karna review mein clear hai. environment mein POSTGRES_PASSWORD demo hai. Ise secret manager se baad mein badalna hai. File git mein ja sakti hai kyunki value demo hai. Asli password commit mat karna. depends_on is file mein nahi hai. Sirf storage dikhani hai. Networks aur depends baad ke chapters mein hain.

## Practice Questions

1. Writable layer database ke liye kyun kaafi nahi?

:::answer
**Jawab:** docker rm us layer ko mita deta hai. Naya container khali start hota hai.

1. Table layer mein thi to rm ke baad nahi rehti.
2. Image COPY wapas aa jaati hai, mutable data nahi.
3. inspect Mounts khali ho to volume nahi hai.
4. Database pe --rm mat lagao.

**Edges:** Pehle Mounts dekho, phir rm. Khali mounts aur important data ka matlab data marne wala hai.
:::

2. Named volume aur bind mount ka farq kya hai?

:::answer
**Jawab:** Named volume Docker manage karta hai. Bind host ka folder seedha chipkaata hai.

1. Left side mein slash ho to bind hai.
2. Naam ho to volume hai.
3. Bind dev source ke liye useful hai.
4. Named volume machine path se independent hai.

**Edges:** Bind pe container root host files ka owner bana sakta hai.
:::

3. Postgres password env badalne se password kyun nahi badalta?

:::answer
**Jawab:** Init sirf khali data dir pe chalti hai. Purana volume init skip kar deta hai.

1. POSTGRES_PASSWORD pehli init pe use hota hai.
2. Volume mein files hon to password wahi rehta hai.
3. Naya password SQL se alter karo ya volume reset karo.
4. Reset demo data mita deta hai.

**Edges:** latest tag kal naya major version le aa sakta hai jo purana volume reject kare.
:::

4. Anonymous volume kyun bura default hai?

:::answer
**Jawab:** Naam hash hota hai, aap use bhool jaate ho, aur woh disk bharta hai.

1. volume ls use dikhata hai.
2. Named volume sentence mein aa sakta hai.
3. tmpfs restart pe jaata hai.
4. Database tmpfs pe nahi chalna chahiye.

**Edges:** volume rm tabhi chalta hai jab koi container use na kar raha ho.
:::

5. Compose down -v kya mitaata hai?

:::answer
**Jawab:** Containers ke saath volumes bhi. Bina -v ke volume rehta hai.

1. Pehle bina -v down karo.
2. Reset chahiye tab hi -v.
3. Project prefix naam ke aage lag sakta hai.
4. Password sample mein demo hai.

**Edges:** Asli password YAML mein commit mat karo. Demo shabd theek hai.
:::

6. Git mein volume data kyun nahi jaata?

:::answer
**Jawab:** Data local disk pe hai. Git mein sirf Compose file aur naam jaate hain.

1. Har developer ki rows alag ho sakti hain.
2. Schema migration se aata hai.
3. Secret env se aata hai.
4. Bind folder ko gitignore karo.

**Edges:** Company production database is sample se attach nahi hoti.
:::

## Assignment

Compose file likho jisme postgres:16 ho, POSTGRES_PASSWORD sirf demo ho, aur named volume pgdata data dir se juda ho. Top-level volumes declare karo. Docker ho to up karke docker volume ls mein naam dekho, ek container rm karke dekho volume bacha ya nahi, phir down bina -v. Docker na ho to teen lines likho: layer kyun kaafi nahi, named aur bind ka farq, aur password init sirf khali volume pe kyun hota hai. Kisi real database ka dump mat lagana.

## Q&A

:::qa
Volume aur image layer ko kaise alag karte ho?
---
Image layer read-only template hai. Writable layer container ke saath mit-ti hai. Volume runtime disk hai jo container rm ke baad reh sakta hai. COPY ki file naye container mein wapas aati hai. Table jo sirf layer mein thi, nahi aati.

inspect Mounts yeh batata hai. Khali list ka matlab data rm ke saath jayega. Database ko volume do. --rm database pe mat lagao.
:::

:::qa
Named volume aur bind mount kab choose karte ho?
---
Named volume Docker ka folder hai, naam se. Bind host path hai. Left side mein slash bind hai, plain naam volume hai. Dev source ke liye bind. Database ke liye named volume, taaki path har machine pe na likhna pade.

Bind permissions host ki hoti hain. Container root aapki files ka owner ban sakta hai. :ro config ke liye hai, data dir ke liye nahi.
:::

:::qa
Postgres password change kyun ignore ho jaata hai?
---
Image init tabhi chalti hai jab data directory khali ho. Volume mein pehle se files hon to password env sirf dekha nahi jaata. Purana password data ke andar hai.

Alter SQL se karo, ya volume hata kar naya init karo. Naya init purana demo data mitaata hai. Tag pin karo. latest agla major version purana data dir reject kar sakta hai.
:::

:::qa
Anonymous volume aur tmpfs kya hain?
---
Anonymous volume ka naam hash hota hai. Docker use khud banata hai jab aap naam na do. Woh disk bharta hai aur bhool jaata hai. tmpfs memory mein hota hai aur restart pe jaata hai. Scratch ke liye theek, database ke liye nahi.

Named volume isliye default hai kyunki aap pgdata bol sakte ho. rm tabhi jab koi container use na kar raha ho. Prune se pehle ls.
:::

:::qa
Compose down aur down -v mein kya farq hai?
---
down container aur network hatata hai. Volume rehta hai. down -v volumes bhi mitaata hai. Galat -v demo data khatam kar deta hai. Pehle bina -v.

Volume ka naam project prefix le sakta hai. YAML mein password demo rakho, asli secret commit mat karo. Data files git mein nahi jaati. Sirf file ka shape jaata hai.
:::

:::qa
Backup volume ko host folder edit se kyun nahi karte?
---
Mountpoint root ka ho sakta hai aur container use lock kiye ho sakta hai. Safer pattern ek alag container se volume ko tar mein copy karna hai. Haath se files badalna corrupt kar sakta hai.

Yeh idea kaafi hai. Company ka data path invent nahi karna. Demo pgdata apni machine pe list karke dekho, phir chhod do.
:::


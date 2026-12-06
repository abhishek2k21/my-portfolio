---
title: Networks
slug: networks
section: docker
code: none
description: "User-defined bridge pe containers ek doosre ko naam se dhoondhte hain. Publish alag cheez hai."
tags: [docker, network, dns]
---

## Introduction

Har container ko apna network namespace milta hai, default pe. Uske andar localhost sirf wahi container hai. Doosra container localhost se nahi milta. Docker unhe ek bridge network pe rakhta hai aur IP deta hai. Purane default bridge pe naam se DNS nahi milta. User-defined bridge pe container ka naam DNS naam ban jaata hai. api naam ka container web se http://api:8080 bol sakta hai, jab dono usi network pe hon. Yeh host ka port nahi hai. Yeh containers ke beech ka address hai. Publish, -p, host ko alag se jodta hai.

docker network create demo-net network banata hai. docker run --network demo-net --name api image container ko usme daalta hai. Bina --name ke DNS naam random hota hai, isliye naam do. docker network inspect demo-net containers ki list dikhata hai. host network Linux engine pe container ko host ka network de deta hai, isolation kam ho jaati hai. none network network hata deta hai. Docker Desktop pe host network ka behavior Linux server jaisa nahi hota. Is chapter ka focus user-defined bridge hai. Sample IPs example hain. Kisi company ka VPC yahan nahi hai.

## 1. Bridge

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Bridge
subtitle: Jaise Uber Bridge dikhaye
nodes: Default | User | Name
captions: ip | dns | set
pill: ok | focus
step: 1. Default | Default bridge IP deta hai, naam DNS nahi. | focus: 0
step: 2. User | User-defined bridge naam se resolve karta hai. | focus: 1
step: 3. Name | --name woh DNS naam hai. | focus: 2
:::

### 1.1 Default aur user-defined

:::steps
title: Default aur user-defined
subtitle: Jaise Uber aur Default aur user-defined
nodes: Default | User | Name
captions: ip | dns | set
pill: ok | focus
step: 1. Default | Default bridge IP deta hai, naam DNS nahi. | focus: 0
step: 2. User | User-defined bridge naam se resolve karta hai. | focus: 1
step: 3. Name | --name woh DNS naam hai. | focus: 2
:::

Purane tutorials --link use karte the. Woh legacy hai. Naye code mein user-defined network use karo. docker network create demo-net ek bridge banata hai. Dono containers ko --network demo-net do. Phir web ke andar se ping ya curl api kaam karta hai, jab api sun raha ho. IP yaad mat rakho. Container recreate pe IP badal sakti hai. Naam rehta hai. Isliye config mein IP mat likho. Naam likho. docker network ls sab networks dikhata hai. bridge naam ka default alag hai demo-net se.

Ek container kai networks pe ho sakta hai, lekin shuru mein ek rakho. Naam unique hona chahiye us network pe. Do containers ka same --name error dega, jaise pehle chapter mein. Alias bhi diya ja sakta hai, --network-alias. Roz ke kaam mein container name kaafi hai. DNS sirf us network ke andar hai. Aapka laptop demo-net ke naam ko nahi jaanta. Laptop ko publish chahiye. Yeh do audiences hain: doosra container, aur host. Unhe ek URL mein mat milaao.

### 1.2 localhost galat hai

:::steps
title: localhost galat hai
subtitle: Jaise Uber aur localhost galat hai
nodes: Self | Peer | Host
captions: local | name | port
pill: ok | focus
step: 1. Self | Container ka localhost wahi container hai. | focus: 0
step: 2. Peer | Doosra container uske naam se milta hai. | focus: 1
step: 3. Host | Host published port se milta hai. | focus: 2
:::

web ke andar curl http://localhost:8080 web ko hi poochta hai, api ko nahi. Agar api alag container hai to URL http://api:8080 hona chahiye, us port pe jo api container ke andar sunta hai. Woh port -p wala host port nahi hai. -p 8080:80 ka matlab host 8080, container 80. Container se container ko 80 pe bolna hai, 8080 pe nahi, jab 80 andar ka port ho. Yeh double confusion hai: localhost galat host hai, aur port galat side ka ho sakta hai. Dono ko alag se check karo.

Host se test karte waqt curl http://127.0.0.1:8080 published mapping use karta hai. Container ke andar wahi URL galat ho sakta hai. Debug mein yeh likho ki aap kahan khade ho. docker exec web curl ... andar ka test hai. Laptop ka curl bahar ka test hai. Dono fail alag reasons se hote hain. exec tab kaam karta hai jab container mein curl ho. Nahin ho to ek debugging image se network pe temporarily chalao. Sample mein command ka shape kaafi hai.

## 2. Publish

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Publish
subtitle: Jaise Uber Publish dikhaye
nodes: Map | All | One
captions: -p | ip | loop
pill: ok | focus
step: 1. Map | -p host port ko container port se jodta hai. | focus: 0
step: 2. All | Bina IP ke publish saari host interfaces pe ho sakta hai. | focus: 1
step: 3. One | 127.0.0.1:8080:80 sirf local host ko deta hai. | focus: 2
:::

### 2.1 Host tak rasta

:::steps
title: Host tak rasta
subtitle: Jaise Uber aur Host tak rasta
nodes: Map | All | One
captions: -p | ip | loop
pill: ok | focus
step: 1. Map | -p host port ko container port se jodta hai. | focus: 0
step: 2. All | Bina IP ke publish saari host interfaces pe ho sakta hai. | focus: 1
step: 3. One | 127.0.0.1:8080:80 sirf local host ko deta hai. | focus: 2
:::

-p 8080:80 har interface pe 8080 khol sakta hai. Laptop ke doosre machines bhi aa sakte hain agar firewall na roke. -p 127.0.0.1:8080:80 sirf us machine ke loopback pe kholta hai. Demo ke liye loopback safer hai. Production mein reverse proxy aksar 80 ya 443 sunta hai aur container tak andar ke network se jaata hai, host pe app port publish kiye bina. Woh baad ka design hai. Abhi -p ko samjho: yeh DNS naam nahi hai. Yeh host ka socket hai.

Publish tabhi kaam karta hai jab container ke andar koi us port pe sun raha ho. Process bind 127.0.0.1 pe ho, container ke andar, to publish bhi fail jaisa lagega, kyunki publish container ke bahar se uske interface pe aata hai, uske localhost pe nahi. App ko 0.0.0.0 pe sunna chahiye container ke andar. Yeh Linux network chapter wala idea hai, ab container namespace mein. ss container ke andar chalao agar image mein ss ho. Warna logs dekho ki app kis address pe bind hui.

### 2.2 host aur none

:::steps
title: host aur none
subtitle: Jaise Uber aur host aur none
nodes: Host | None | Bridge
captions: share | off | default
pill: ok | focus
step: 1. Host | host network host ka namespace le leta hai. | focus: 0
step: 2. None | none network hata deta hai. | focus: 1
step: 3. Bridge | Roz ka kaam bridge pe rakho. | focus: 2
:::

--network host container ko alag IP nahi deta. Woh host ke ports share karta hai. -p ka koi matlab nahi rehta. Do containers same port nahi sun sakte. Isolation kam hai. Linux Docker Engine pe yeh sach hai. Docker Desktop ek VM ke through chalata hai, isliye host network wahan expect se alag ho sakta hai. Interview mein bolo: host network tab jab aap isolation chodna chahte ho, warna user-defined bridge. none tab jab container ko network nahi chahiye, jaise ek batch job jo sirf files padhe.

Internal network, Compose mein internal: true, us network ko bahar se nahi kholta. Databases ke liye yeh useful hai: api unhe naam se dekhe, laptop seedha na dekhe. Publish sirf web pe rakho. DB pe -p mat lagao demo mein bhi, jab tak aap host se psql na chahte ho. Agar chahte ho to 127.0.0.1 pe publish karo, 0.0.0.0 pe nahi. Yeh chhota rule data ko laptop ke Wi-Fi se bachata hai. Company VPC ka diagram yahan nahi hai. Sirf Docker network types hain.

## 3. Inspect aur debug

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Inspect aur debug
subtitle: Jaise Uber Inspect aur debug dikhaye
nodes: Ls | Inspect | Exec
captions: nets | members | curl
pill: ok | focus
step: 1. Ls | network ls saari networks dikhata hai. | focus: 0
step: 2. Inspect | inspect members dikhata hai. | focus: 1
step: 3. Exec | exec se andar curl chalao. | focus: 2
:::

### 3.1 Kaun juda hai

:::steps
title: Kaun juda hai
subtitle: Jaise Uber aur Kaun juda hai
nodes: Ls | Inspect | Exec
captions: nets | members | curl
pill: ok | focus
step: 1. Ls | network ls saari networks dikhata hai. | focus: 0
step: 2. Inspect | inspect members dikhata hai. | focus: 1
step: 3. Exec | exec se andar curl chalao. | focus: 2
:::

docker network inspect demo-net ke Containers object mein naam aur IP hote hain. Agar api list mein nahi, to woh network pe nahi hai. docker network connect demo-net api baad mein jod sakta hai, recreate ke bina. Disconnect alag karta hai. Running container ko move kar sakte ho. Phir bhi naye run mein --network likhna better hai taaki compose ya script bhool na jaaye. Inspect ka IP example hai. Use config mein copy mat karna.

DNS fail ka message curl se Could not resolve host api hota hai. Iska matlab naam us network pe nahi. Connection refused ka matlab naam mil gaya, port pe koi nahi sun raha. Timeout ka matlab rasta nahi, ya galat network. Yeh teen messages pehle ke network chapter jaise hain. Container ke andar unhe padho. Host pe padhe to aap published port ki baat kar rahe ho, naam ki nahi. Likh ke rakho ki test kahan chala.

### 3.2 Zyada networks

:::steps
title: Zyada networks
subtitle: Jaise Uber aur Zyada networks
nodes: One | Front | Back
captions: start | web | db
pill: ok | focus
step: 1. One | Shuru mein ek network kaafi hai. | focus: 0
step: 2. Front | Web ko publish do. | focus: 1
step: 3. Back | Database ko sirf andar ka naam do. | focus: 2
:::

Ek simple shape: demo-net pe web aur api. Sirf web pe -p. api ko web naam se bulaye. Database ho to woh bhi demo-net pe, bina publish. api database ko db:5432 bole. Laptop db:5432 nahi bol sakta. Yeh theek hai. Aap chahte bhi yahi ho. Agar aap laptop se db chahte ho to alag se loopback publish, permanently nahi. Compose agle chapter mein yahi shape file mein likhega. Abhi do docker run commands se samajh lo.

Network ko docker network rm demo-net se hatao jab koi container attached na ho. In use error aayega warna. Pehle containers hatao. Default bridge ko rm mat karna. Woh Docker ka apna hai. demo-net aapka hai. Shared machine pe doosre ka network mat hatana. Naam demo-net isliye hai taaki woh clearly tutorial lage. Production naam team deti hai. Yahan koi company subnet invent nahi hai.

## 4. Galat assumption

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Galat assumption
subtitle: Jaise Uber Galat assumption dikhaye
nodes: Recreate | Name | Config
captions: new | stay | name
pill: ok | focus
step: 1. Recreate | Naya container naya IP le sakta hai. | focus: 0
step: 2. Name | Naam tab tak rehta hai jab tak aap wahi --name do. | focus: 1
step: 3. Config | Config mein naam likho, IP nahi. | focus: 2
:::

### 4.1 IP stable nahi

:::steps
title: IP stable nahi
subtitle: Jaise Uber aur IP stable nahi
nodes: Recreate | Name | Config
captions: new | stay | name
pill: ok | focus
step: 1. Recreate | Naya container naya IP le sakta hai. | focus: 0
step: 2. Name | Naam tab tak rehta hai jab tak aap wahi --name do. | focus: 1
step: 3. Config | Config mein naam likho, IP nahi. | focus: 2
:::

Log inspect se IP copy karke application.properties mein daal dete hain. Agli deploy pe IP badal jaata hai aur app toot jaata hai. Env variable API_BASE=http://api:8080 rakho. Woh naam network ke saath chalta hai. Properties file image mein bake karke IP rakhna dono galtiyan ek saath hain: layer mein environment, aur unstable address. Runtime -e use karo. Sample mein APP jaisa naam kaafi hai. Koi real service discovery product yahan required nahi.

Restart policy container ko wapas la sakti hai, IP phir bhi badal sakta hai. --restart unless-stopped crash pe start karta hai. Yeh network ka substitute nahi. Naam phir bhi sahi rehta hai. Policy ko debug chapter mein sirf naam se jaan lo. Abhi DNS naam ko stable identifier maano, IP ko nahi. Host publish ka port aap choose karte ho, woh bhi tab tak stable hai jab tak aap -p na badlo.

### 4.2 Security chhota sa

:::steps
title: Security chhota sa
subtitle: Jaise Uber aur Security chhota sa
nodes: Publish | Loop | Db
captions: less | demo | inside
pill: ok | focus
step: 1. Publish | Jo port bahar nahi chahiye, use publish mat karo. | focus: 0
step: 2. Loop | Demo publish loopback pe rakho. | focus: 1
step: 3. Db | Database andar ke naam pe rakho. | focus: 2
:::

Har container ko -p de dena laptop ko server bana deta hai. Wi-Fi pe koi aur aapka demo DB khol sakta hai agar password demo hai aur bind 0.0.0.0 hai. Demo password ko public port pe mat rakhna. Ya to publish hatao, ya 127.0.0.1 pe rakho. Yeh local safety hai, company firewall ka claim nahi. Aap apni machine ke liye zimmedar ho. Course commands example hain. Unhe open network pe blindly mat chalao.

Image ke andar se bahar ka network bhi ek faisla hai. none network us faisle ko band karta hai. Jo container sirf file convert kare, use network nahi chahiye. Kam network kam risk. Yeh perfect security nahi hai. Kernel share ab bhi hai. Phir bhi default har cheez ko publish mat karo. Interview mein ek sentence: user-defined bridge for name, publish only the edge, database unpublished. Itna kaafi hai.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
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
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Dono containers same user-defined network pe hain. api ka koi host publish nahi hai. IPs example nahi dikhaye gaye, kyunki woh stable nahi hote.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

Example output, CI mein nahi chalta:

```output
demo-net
web
api
```

Yeh curl web container ke andar chalta hai. localhost yahan galat hota. Naam api sahi hai. Output example hai.

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

Example output, CI mein nahi chalta:

```output
200
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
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
line: On a user-defined network, the container name is the DNS name. | User-defined network pe container ka naam hi DNS naam hai.
line: localhost inside a container is that container, not the other one. | Container ke andar localhost wahi container hai, doosra nahi.
line: Publish is the host port. The inside call uses the container port. | Publish host port hai. Andar ki call container port use karti hai.
line: I publish the edge and leave the database unpublished. | Main edge ko publish karta hoon aur database ko unpublished chhodta hoon.
line: Could not resolve host means the name is not on this network. | Could not resolve host ka matlab hai naam is network pe nahi.
line: I do not copy a container IP into config. | Main container IP ko config mein copy nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Bridge.** Purane tutorials --link use karte the. Woh legacy hai. Naye code mein user-defined network use karo. docker network create demo-net ek bridge banata hai. Dono containers ko --network demo-net do. Phir web ke andar se ping ya curl api kaam karta hai, jab api sun raha ho. IP yaad mat rakho. Container recreate pe IP badal sakti hai. Naam rehta hai. Isliye config mein IP mat likho. Naam likho. docker network ls sab networks dikhata hai. bridge naam ka default alag hai demo-net se.
- **2. Publish.** -p 8080:80 har interface pe 8080 khol sakta hai. Laptop ke doosre machines bhi aa sakte hain agar firewall na roke. -p 127.0.0.1:8080:80 sirf us machine ke loopback pe kholta hai. Demo ke liye loopback safer hai. Production mein reverse proxy aksar 80 ya 443 sunta hai aur container tak andar ke network se jaata hai, host pe app port publish kiye bina. Woh baad ka design hai. Abhi -p ko samjho: yeh DNS naam nahi hai. Yeh host ka socket hai.
- **3. Inspect aur debug.** docker network inspect demo-net ke Containers object mein naam aur IP hote hain. Agar api list mein nahi, to woh network pe nahi hai. docker network connect demo-net api baad mein jod sakta hai, recreate ke bina. Disconnect alag karta hai. Running container ko move kar sakte ho. Phir bhi naye run mein --network likhna better hai taaki compose ya script bhool na jaaye. Inspect ka IP example hai. Use config mein copy mat karna.
- **4. Galat assumption.** Log inspect se IP copy karke application.properties mein daal dete hain. Agli deploy pe IP badal jaata hai aur app toot jaata hai. Env variable API_BASE=http://api:8080 rakho. Woh naam network ke saath chalta hai. Properties file image mein bake karke IP rakhna dono galtiyan ek saath hain: layer mein environment, aur unstable address. Runtime -e use karo. Sample mein APP jaisa naam kaafi hai. Koi real service discovery product yahan required nahi.

## Practice Questions

1. User-defined bridge default bridge se kaise behtar hai?

:::answer
**Jawab:** Uspe container ka naam DNS naam ban jaata hai. IP yaad nahi rakhni padti.

1. docker network create demo-net network banata hai.
2. --name DNS naam set karta hai.
3. --link legacy hai.
4. IP recreate pe badal sakti hai.

**Edges:** Laptop un naam ko nahi jaanta. Use publish chahiye.
:::

2. Container ke andar localhost kya hai?

:::answer
**Jawab:** Wahi container, doosra container nahi.

1. Doosre ko uske naam se bulao.
2. Andar ka port -p ka left side nahi hai.
3. Host test published port pe hota hai.
4. exec andar ka test hai.

**Edges:** Could not resolve host ka matlab naam us network pe nahi.
:::

3. -p 127.0.0.1:8080:80 kya chhupaata hai?

:::answer
**Jawab:** Publish ko sirf us machine ke loopback pe rakhta hai, saari interfaces pe nahi.

1. Bina IP ke -p zyada khula ho sakta hai.
2. Demo DB ko 0.0.0.0 pe mat kholo.
3. Publish tabhi kaam kare jab app andar sun rahi ho.
4. App ko 0.0.0.0 pe bind hona chahiye, 127.0.0.1 pe nahi.

**Edges:** Docker Desktop pe host network Linux server jaisa mat maano.
:::

4. host network kab nahi chahiye?

:::answer
**Jawab:** Jab aap isolation rakhna chahte ho. host ports share karta hai aur -p bekaar ho jaata hai.

1. Do containers same port nahi sun sakte.
2. none network hata deta hai.
3. Roz ka kaam user-defined bridge hai.
4. Batch job jo sirf files padhe none pe ho sakti hai.

**Edges:** Internal network database ko bahar se chhupata hai.
:::

5. Inspect mein IP ko config mein kyun nahi daalte?

:::answer
**Jawab:** Naya container naya IP le sakta hai. Naam stable rehta hai.

1. Env mein http://api:8080 rakho.
2. IP ko image mein bake mat karo.
3. Restart policy IP ko stable nahi banati.
4. Connect baad mein network jod sakta hai.

**Edges:** Default bridge ko rm mat karo. Sirf demo-net jaisa apna network.
:::

6. Database ko publish kyun nahi karte?

:::answer
**Jawab:** Use sirf api naam se dekhe. Laptop ya Wi-Fi use na dekhe.

1. Password demo ho to public port khatarnak hai.
2. Loopback publish temporary ho sakta hai.
3. Web ko hi -p do.
4. Yeh company firewall ka claim nahi hai.

**Edges:** Container ke andar se bahar ka network bhi none se band ho sakta hai.
:::

## Assignment

Do commands likho: demo-net banao, phir nginx ko web naam se us network pe chalao, loopback publish ke saath, aur ek second container ko api naam se bina publish. Apne words mein likho ki web ke andar api ko kaun sa URL milega, aur laptop ko kaun sa. Docker ho to network inspect mein dono naam dekho, IP ko kahin copy mat karo. Docker na ho to teen errors ka matlab likho: resolve fail, refused, timeout. Kisi company network ko scan mat karna.

## Q&A

:::qa
Container ek doosre ko kaise dhoondhte hain?
---
User-defined bridge pe container ka --name DNS naam ban jaata hai. web http://api:8080 bol sakta hai jab dono usi network pe hon aur api andar 8080 pe sun raha ho. Default bridge yeh DNS nahi deta. --link legacy hai.

IP recreate pe badal sakti hai. Config mein naam rakho. Laptop un naam ko nahi jaanta. Use -p chahiye.
:::

:::qa
localhost container mein kyun confuse karta hai?
---
localhost usi namespace ka hai. Doosra container doosra namespace hai. curl localhost web ko hi maarta hai. Doosre ka naam alag se likho. Port bhi andar wala hona chahiye, -p ka host port nahi.

Host ka curl published port check karta hai. docker exec andar ka check hai. Test kahan chala, yeh likho. Could not resolve host naam ki problem hai. Refused listener ki.
:::

:::qa
Publish aur DNS mein kya farq hai?
---
DNS containers ke beech naam hai. Publish host ka socket hai, -p se. -p 8080:80 host 8080 ko container 80 se jodta hai. 127.0.0.1:8080:80 sirf loopback kholta hai.

Publish tab kaam karta hai jab app container ke andar 0.0.0.0 pe sun rahi ho. Andar 127.0.0.1 pe bind publish ko tod jaisa dikhata hai. host network -p ko bekaar kar deta hai aur isolation kam karta hai.
:::

:::qa
Database ko network pe kahan rakhte ho?
---
Usi user-defined network pe, bina publish, taaki api use naam se dekhe aur laptop na dekhe. Password demo ho to public port aur bhi galat hai. Zaroorat ho to sirf 127.0.0.1 pe temporary publish.

internal: true bahar ka rasta band karta hai. Yeh company firewall ka diagram nahi hai. Yeh Docker ka chhota rule hai: edge publish, database unpublished.
:::

:::qa
host aur none network kab use hote hain?
---
host Linux engine pe container ko host ports deta hai. Isolation girti hai. Docker Desktop pe behavior alag ho sakta hai. none network hata deta hai, batch job ke liye jo sirf files padhe.

Roz ka kaam user-defined bridge hai. Default bridge ko delete mat karo. demo-net ko tab rm karo jab koi container attached na ho.
:::

:::qa
Network debug ka order kya hai?
---
Pehle network inspect mein naam hai ya nahi. Phir andar se curl us naam pe. Resolve fail ho to galat network. Refused ho to port ya process. Timeout ho to rasta.

Phir host se published port check karo, alag test ki tarah. IP copy mat karo. Env mein naam rakho. Restart ke baad bhi naam kaam karta hai, IP ka promise nahi.
:::


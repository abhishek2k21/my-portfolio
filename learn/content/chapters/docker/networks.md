---
title: "Networks"
slug: networks
section: docker
description: "User-defined bridge pe containers ek doosre ko naam se dhoondhte hain. Publish host ke liye alag cheez hai."
tags: ["docker", "network", "dns"]
code: none
template: concept
---

## Why it matters

Do containers ko `localhost` se jodoge to har ek khud ko poochta hai, doosre ko nahi, aur app connection pe fail ho jaati hai. Interviewer user-defined bridge, publish, aur IP copy karne ki galti poochta hai. Asli job mein web ko loopback pe publish karte ho aur database ko sirf naam se chhodte ho. Could not resolve host, connection refused, aur timeout teen alag faults hain. Yeh chapter woh DNS aur woh publish hai.

## Definition

Docker network containers ko ek bridge pe rakhta hai aur unhe address deta hai. English mein isko user-defined bridge kehte hain jab aap `docker network create` se banao. Us network pe container ka `--name` DNS naam ban jaata hai. `api` naam ka container doosre se `http://api:8080` pe milta hai, jab dono usi network pe hon. Yeh host ka port nahi hai. Yeh containers ke beech ka naam hai.

Chhota example: `docker network create demo-net`, phir dono `docker run` pe `--network demo-net`. Laptop un naam ko nahi jaanta. Laptop ko `-p` chahiye.

## How it works

### Default bridge aur user-defined

Har container ko default pe apna network namespace milta hai. Uske andar `localhost` sirf wahi container hai. Doosra container `localhost` se nahi milta. Purane default bridge pe naam se DNS nahi milta. Purane tutorials `--link` use karte the. Woh legacy hai. Naye code mein user-defined network use karo. `docker network create demo-net` ek bridge banata hai. Dono containers ko `--network demo-net` do. Phir `web` ke andar se `api` ka naam chalta hai, jab `api` sun raha ho. IP yaad mat rakho. Container recreate pe IP badal sakti hai. Naam rehta hai. Config mein IP mat likho. Naam likho.

Bina `--name` ke DNS naam random hota hai, isliye naam do. Naam us network pe unique hona chahiye. Do containers ka same `--name` error dega. Alias `--network-alias` se mil sakta hai. Roz ke kaam mein container name kaafi hai. DNS sirf us network ke andar hai. Aapka laptop `demo-net` ke naam ko nahi jaanta. Yeh do audiences hain: doosra container, aur host. Unhe ek URL mein mat milaao. `docker network ls` sab networks dikhata hai. `bridge` naam ka default alag hai `demo-net` se.

`web` ke andar `curl http://localhost:8080` web ko hi poochta hai. Agar `api` alag container hai to URL `http://api:8080` hona chahiye, us port pe jo `api` andar sunta hai. Woh port `-p` wala host port nahi hai. `-p 8080:80` ka matlab host `8080`, container `80`. Container se container ko andar wale port pe bolna hai. Host se test `curl http://127.0.0.1:8080` published mapping use karta hai. `docker exec` andar ka test hai. Laptop ka curl bahar ka test hai. Dono fail alag reasons se hote hain.

### Publish, host, aur none

`-p 8080:80` kai interfaces pe `8080` khol sakta hai. Laptop ke doosre machines bhi aa sakte hain agar koi rok na ho. `-p 127.0.0.1:8080:80` sirf us machine ke loopback pe kholta hai. Demo ke liye loopback safer hai. Publish tabhi kaam karta hai jab container ke andar koi us port pe sun raha ho. Process container ke andar `127.0.0.1` pe bind ho to publish bahar se fail jaisa lagega, kyunki publish container ke interface pe aata hai, uske `localhost` pe nahi. App ko container ke andar `0.0.0.0` pe sunna chahiye. Yeh pehle network chapter wala idea hai, ab alag namespace mein.

`--network host` container ko alag IP nahi deta. Woh host ke ports share karta hai. `-p` ka koi matlab nahi rehta. Do containers same port nahi sun sakte. Isolation kam hai. Linux Docker Engine pe yeh sach hai. Docker Desktop ek VM ke through chalata hai, isliye host network wahan expect se alag ho sakta hai. Interview mein bolo: host network tab jab aap isolation chodna chahte ho. Warna user-defined bridge. `none` tab jab container ko network nahi chahiye, jaise ek batch job jo sirf files padhe.

Internal network bahar se nahi khulta. Database ko uspe rakho: `api` use naam se dekhe, laptop seedha na dekhe. Publish sirf web pe rakho. Database pe `-p` mat lagao, jab tak aap host se ek baar dekhna na chahte ho. Tab `127.0.0.1` pe publish karo, `0.0.0.0` pe nahi. Demo password ko public port pe mat rakhna. Yeh local safety hai, kisi firewall product ka claim nahi.

### Teen errors aur unstable IP

`docker network inspect demo-net` containers ki list dikhata hai. Agar `api` list mein nahi, to woh network pe nahi hai. `docker network connect demo-net api` baad mein jod sakta hai. Naye run mein `--network` likhna saaf hai, taaki script bhool na jaaye. Inspect ka IP config mein copy mat karna.

Could not resolve host ka matlab naam us network pe nahi. Connection refused ka matlab naam mil gaya, port pe koi nahi sun raha. Timeout ka matlab rasta nahi, ya galat network. Yeh teen messages alag hain. Likh ke rakho ki test kahan chala: andar ya host pe.

Log inspect se IP copy karke config mein daal dete hain. Agli start pe IP badal jaata hai aur app toot jaati hai. Env `API_BASE=http://api:8080` rakho. Woh naam network ke saath chalta hai. IP ko image mein bake karna do galtiyan ek saath hain: layer mein address, aur unstable address. Runtime `-e` use karo. Restart policy crash pe start kar sakti hai. Woh IP ko stable nahi banati. Naam stable identifier hai. IP nahi.

Network `docker network rm demo-net` se hatao jab koi container attached na ho. Warna in use error aayega. Default `bridge` ko rm mat karna. Woh Docker ka apna hai. `demo-net` aapka tutorial naam hai. Koi company subnet yahan invent nahi hai.

| | User-defined bridge | Default bridge |
| --- | --- | --- |
| Kya hai | Aapka network, naam se DNS | Docker ka purana shared bridge |
| Syntax | `docker network create demo-net` aur `--network demo-net` | Bina `--network` ke `docker run` |
| Kab use karo | Do containers ko naam se jodna ho | Ek akela container, naam ki zaroorat na ho |
| Speed ya memory | DNS lookup naam pe, IP recreate pe badal sakti hai | Naam resolve nahi hota, IP yaad rakhni padti hai |
| Common pitfall | Laptop se woh naam kholna | `--link` ko naya style samajhna |

User-defined bridge choose karo jab do containers baat karein, kyunki naam rehta hai aur IP recreate pe badal sakti hai.

## Example

Dono containers same user-defined network pe hain. `api` ka koi host publish nahi hai. IPs yahan nahi hain, kyunki woh stable nahi hote. Neeche ka text example output hai, live server nahi.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

Neeche ka text example output hai, live server nahi.

```output
demo-net
web
api
```

Yeh curl `web` container ke andar chalta hai. `localhost` yahan galat hota. Naam `api` sahi hai. Neeche ka text example output hai, live server nahi.

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

Neeche ka text example output hai, live server nahi.

```output
200
```

Pehla block network aur do naam banata hai. `200` andar ke naam ka example status hai. Yeh page containers start nahi karti.

Khud try karo. Resolve fail, refused, aur timeout alag kyun hain?

:::answer
Could not resolve host ka matlab naam is network pe nahi. Connection refused ka matlab naam mil gaya aur port pe listener nahi. Timeout ka matlab jawab nahi aaya. Host ka curl published port dekhta hai. `docker exec` andar ka naam dekhta hai.
:::

## Common mistakes

- Container ke andar `localhost` ko doosra container samajhna. Woh khud hai. Doosre ko uske naam se bulao.
- Default bridge pe naam se DNS expect karna. Naam user-defined network pe resolve hota hai. `--link` legacy hai.
- Inspect ki IP ko config mein copy karna. Recreate pe IP badal sakti hai. Env mein `http://api:8080` rakho.
- Database ko `0.0.0.0` pe publish karna. Demo password public port pe mat rakho. Web ko loopback `-p` do.
- App ko container ke `127.0.0.1` pe bind karna. Publish bahar se us interface pe aata hai. Andar `0.0.0.0` suno.

## Summary

- **Naam.** User-defined bridge pe container ka naam DNS naam hai. IP recreate pe badal sakti hai.
- **localhost.** Container ke andar woh khud hai. Doosre container ko naam aur andar ke port se bulao.
- **Publish.** `-p` host ka socket hai. Loopback demo ke liye tight hai. Laptop network ke naam ko nahi jaanta.
- **Errors.** Resolve fail naam nahi. Refused listener nahi. Timeout rasta nahi.
- **Edge.** Web ko publish karo. Database ko unpublished chhodo. Host network isolation chhodta hai.

Agle chapter Compose mein aap ek YAML se kai containers, network, aur `depends_on` padhoge.

## Practice

1. `web` ke andar `http://localhost:8080` `api` ko kyun nahi milta?

:::answer
`localhost` usi container ko kehta hai jahan se curl chala. `api` alag network namespace mein hai. URL `http://api:8080` hona chahiye, us port pe jo `api` andar sunta hai. Woh `-p` ka left side nahi hai. Dono ko same user-defined network aur `--name` chahiye. Laptop ko woh naam nahi milta. Laptop published port use karta hai.
:::

2. Database ko publish kyun nahi karte?

:::answer
`api` database ko naam se dekhe, jaise `db:5432`. Laptop ya Wi-Fi use na dekhe. Password `demo` ho to public port khatra hai. Web ko hi `-p` do, loopback pe. Host se ek baar dekhna ho to `127.0.0.1` pe temporary publish karo. Yeh local safety hai. `none` network us container ko bahar se bhi kaat deta hai jo sirf files padhe.
:::

## Interview Q&A

:::qa
User-defined bridge default bridge se kaise alag hai?
---
User-defined bridge pe container ka naam DNS naam ban jaata hai. `docker network create demo-net` network banata hai. `--name` woh naam set karta hai. Default bridge pe naam resolve nahi hota. `--link` legacy hai.

IP recreate pe badal sakti hai, isliye config mein IP mat likho. DNS sirf us network ke andar hai. Laptop un naam ko nahi jaanta. Use `-p` chahiye.
:::

:::qa
Publish aur andar ki call ka port alag kyun hai?
---
`-p 127.0.0.1:8080:80` host ke loopback `8080` ko container ke `80` se jodta hai. Doosra container `http://web:80` bolta hai, `8080` nahi, jab `80` andar ka port ho. Publish host ka socket hai. Naam containers ke beech ka address hai.

Bina IP ke `-p` zyada interfaces pe khul sakta hai. App ko container ke andar `0.0.0.0` pe sunna chahiye. Andar `127.0.0.1` pe bind publish ko bahar se andha bana deta hai.
:::

:::qa
Could not resolve host aur connection refused ka farq kya hai?
---
Could not resolve host ka matlab naam is network pe nahi. Container doosre network pe hai, ya naam galat hai. Connection refused ka matlab naam mil gaya aur us port pe koi nahi sun raha. Timeout ka matlab jawab nahi aaya.

Host pe yeh messages published port ki baat karte hain. `docker exec` ke andar yeh naam ki baat karte hain. Test kahan chala, yeh likh ke rakho. IP copy karne se yeh errors stable nahi hote.
:::

:::qa
Host network kab chhodte ho?
---
Jab aap isolation rakhna chahte ho. `--network host` container ko host ke ports deta hai. `-p` bekaar ho jaata hai. Do containers same port nahi sun sakte. Linux Engine pe yeh seedha hai. Docker Desktop pe behavior alag ho sakta hai.

Roz ka kaam user-defined bridge hai. `none` tab jab network chahiye hi nahi, jaise file convert karne wali job. Database ko unpublished rakho. Web ko loopback pe publish karo.
:::

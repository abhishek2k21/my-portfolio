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

Agar aap do containers ko `localhost` se jodenge, to har container doosre ke bajay khud se hi baat karne lagega aur app connection par fail ho jaayegi. Interviews mein user-defined bridge, port publishing, aur container IP copy karne ki galti ke baare mein pucha jaata hai. Asli job mein aap web service ko loopback par publish karte hain aur database ko sirf service name se reachable chhodte hain. "Could not resolve host," "connection refused," aur timeout—yeh teen alag-alag network faults hain. Is chapter mein hum container DNS aur port publishing ko samjhenge.

## Definition

Docker network containers ko ek shared virtual bridge par rakhta hai aur unhe IP addresses deta hai. Jab aap `docker network create` se apna network banate hain, to English mein isko user-defined bridge kehte hain. Is network par har container ka `--name` uska DNS naam ban jaata hai, isliye `api` naam ka container usi network ke doosre container ko `http://api:8080` par mil jaata hai (yeh container ka andar wala port hai, host port nahi).

Ek chhota example dekhein: `docker network create demo-net` chalayein aur dono `docker run` commands mein `--network demo-net` pass karein. Aapka laptop in internal names ko nahi jaanta; laptop containers tak `-p` ke zariye pahunchta hai.

## How it works

### Default bridge aur user-defined bridge

Har container ko default mein apna alag network namespace milta hai, jahan `localhost` sirf wahi container hota hai, koi doosra container nahi. Purane default `bridge` network par container ke naam se DNS resolution nahi milta (purane tutorials mein `--link` use hota tha, jo ab legacy hai), isliye hamesha user-defined network banayein. `docker network create demo-net` ek bridge banata hai, aur jab dono containers ko `--network demo-net` milta hai, to `web` ke andar se `api` naam seedha kaam karta hai. Kabhi bhi container ki IP ko config mein mat likhein kyunki recreate hone par IP badal sakti hai, jabki naam stable rehta hai.

Bina `--name` ke Docker random naam de deta hai, isliye us network par hamesha ek unique `--name` set karein (alias `--network-alias` se mil sakta hai, par roz ke kaam mein container name kaafi hai). Dhyan rahe ki yeh DNS sirf `demo-net` ke andar kaam karta hai—aapka laptop `http://api:8080` ko resolve nahi kar sakta, isliye container-to-container aur host calls ke liye ek hi URL mat use karein. `docker network ls` saare networks dikhata hai, jahan default `bridge` aur aapka `demo-net` alag dikhte hain.

`web` ke andar `curl http://localhost:8080` khud `web` se baat karega; `api` ko call karne ke liye `http://api:8080` likhein aur woh port use karein jis par `api` andar listen kar raha hai, na ki `-p` ka host port (`-p 8080:80` ka matlab host `8080` aur container `80` hai). Host se `curl http://127.0.0.1:8080` published mapping check karta hai, jabki `docker exec` andar ke network se test karta hai—aur dono alag reasons se fail hote hain.

### Publish, host, aur none

`-p 8080:80` host ke saare interfaces (`0.0.0.0`) par port `8080` khol deta hai, jisse aapke local network ki doosri machines bhi us tak pahunch sakti hain. Local demos ke liye `-p 127.0.0.1:8080:80` zyada safe hai kyunki yeh sirf aapki machine ke loopback par khulta hai. Publish tabhi kaam karta hai jab container ke andar process `0.0.0.0` par listen kare—agar app container ke andar `127.0.0.1` par bind ho jaaye, to bahar se aane wali publish request fail ho jaayegi kyunki woh container ke network interface par aati hai, uske `localhost` par nahi.

`--network host` container ko alag IP nahi deta, balki woh seedha host ke ports share karta hai, jisse `-p` bekaar ho jaata hai, do containers same port par nahi chal sakte, aur isolation khatam ho jaati hai (Docker Desktop par VM ki wajah se yeh Linux Engine se alag behave kar sakta hai). Host network sirf tab use karein jab aapko isolation chhodni ho, aur `none` network un batch jobs ke liye rakhein jinhe kisi network ki zaroorat nahi.

Internal network database ko bahar se chhupa kar rakhta hai: `api` use naam se dekh sakta hai, par aapka laptop seedha connect nahi kar sakta. Sirf web container ko publish karein aur database par `-p` na lagayein, jab tak aapko host se temporary check ke liye `127.0.0.1` par publish na karna ho (demo password ko kabhi `0.0.0.0` par public mat chhodiye).

### Teen errors aur unstable IP

`docker network inspect demo-net` us network par jude sabhi containers dikhata hai. Agar `api` list mein nahi hai, to aap baad mein `docker network connect demo-net api` se use jod sakte hain, halanki `docker run` mein `--network` likhna zyada saaf rehta hai. Kabhi bhi `inspect` se IP copy karke config mein mat daaliye.

Yeh teen errors teen alag problems batate hain: "Could not resolve host" ka matlab naam us network par nahi hai; "Connection refused" ka matlab naam mil gaya par us port par koi listen nahi kar raha; aur timeout ka matlab rasta nahi hai ya network galat hai. Test karte waqt hamesha note karein ki command container ke andar chali ya host par.

Log aksar `inspect` se IP copy karke config mein daal dete hain, aur container recreate hote hi IP badalne par app toot jaati hai. Iske bajay runtime par `-e` se `API_BASE=http://api:8080` pass karein—IP ko image mein bake karne se do galtiyan ek saath hoti hain (layer mein hardcoded address, aur woh bhi unstable). Restart policy crash par container dubara chala sakti hai, par IP ko stable nahi banati; stable identifier sirf naam hai. Jab koi container attached na ho to `docker network rm demo-net` se network hata sakte hain, par default `bridge` ko kabhi delete mat karein.

| | User-defined bridge | Default bridge |
| --- | --- | --- |
| Kya hai | Aapka network, naam se DNS | Docker ka purana shared bridge |
| Syntax | `docker network create demo-net` aur `--network demo-net` | Bina `--network` ke `docker run` |
| Kab use karo | Do containers ko naam se jodna ho | Ek akela container, naam ki zaroorat na ho |
| Speed ya memory | DNS lookup naam pe, IP recreate pe badal sakti hai | Naam resolve nahi hota, IP yaad rakhni padti hai |
| Common pitfall | Laptop se woh naam kholna | `--link` ko naya style samajhna |

User-defined bridge choose karo jab do containers baat karein, kyunki naam rehta hai aur IP recreate pe badal sakti hai.

## Example

Dono containers same user-defined network pe hain. `api` ka koi host publish nahi hai. IPs yahan nahi hain, kyunki woh stable nahi hote.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

```output
demo-net
web
api
```

Yeh curl `web` container ke andar chalta hai. `localhost` yahan galat hota. Naam `api` sahi hai. 

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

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

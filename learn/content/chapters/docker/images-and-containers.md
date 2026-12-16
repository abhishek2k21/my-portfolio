---
title: "Images and Containers"
slug: images-and-containers
section: docker
description: "Image read-only template hai. Container us image ka running ya stopped instance hai, apni writable layer ke saath."
tags: ["docker", "image", "container"]
code: none
template: concept
---

## Why it matters

Image aur container ko ek samajhoge to aap template ko restart karoge aur process ko chhod doge, ya process ko delete karke template ko bacha loge. Interviewer VM aur container ka farq poochta hai, aur `-p` ke left aur right ko bhi. Asli job mein `docker pull`, `docker run`, aur `docker ps` se ek public image local machine pe chalti hai. Stopped container disk pe rehta hai jab tak `docker rm` na ho. Yeh chapter woh do objects aur unke roz ke commands hain.

## Definition

Image ek read-only template hai. Usme file layers hoti hain aur start config hoti hai: kaun si command chalegi, kaun se env vars honge, aur kaun sa port app sunne ki koshish karega. English mein isko image kehte hain. Image khud koi chal raha process nahi hai. Naam aur tag se pehchaan hoti hai, jaise `nginx:1.27`, ya digest se, jo content ka hash hota hai.

Container us image ka instance hai. Woh running ho sakta hai ya stopped. Uske paas ek writable layer, apna main process, aur default pe apna network namespace hota hai. Chhota example: `docker run --name web -p 8080:80 nginx:1.27` ek container banata hai. Image template rehti hai. Instance alag se start hota hai.

## How it works

### Naam, tag, aur local cache

`nginx:1.27` ka matlab hai image ka naam `nginx` aur tag `1.27`. Tag ek label hai. Registry mein koi us label ko doosri image pe move kar sakta hai. `latest` sabse zyada hilta hai. Aaj jo bytes `latest` pe hain, kal doosri ho sakti hain, bina aapke command badle. Digest, jaise `nginx@sha256:` aur uske baad hash, content ko lock karta hai. Content badle bina digest nahi badalta. `1.27` yahan ek example pin hai, yeh promise nahi ki tag hamesha same bytes rakhega.

`docker pull nginx:1.27` layers ko local cache mein lata hai. Pehli baar download hoti hai. Doosri baar wahi tag cache se aa sakta hai. `docker images` local images dikhata hai, running apps nahi. `IMAGE ID` chhota hash hai. Same ID ka matlab same local content. `docker rmi` tag hataata hai. Agar koi container us image se bana hai, Docker image ko tab tak rok sakta hai jab tak container na hate. Ek image se kai containers ban sakte hain. Template ek hai. Har instance ki likhai alag rehti hai.

### Container kab zinda rehta hai

`docker run` image se container banata hai aur main process start karta hai. Image ke andar default command `CMD` ya `ENTRYPOINT` hoti hai. Woh process khatam ho to container exit ho jaata hai. Container tab tak zinda rehta hai jab tak uska main process zinda hai. Echo karke khatam hone wali script container ko zinda nahi rakhti. `nginx` foreground mein chalta hai, isliye container rehta hai. Apna app bhi foreground mein hona chahiye. SSH ko container ka default mat samjho. Aap ek process start karte ho.

`docker run --name web` naam set karta hai. Bina naam ke Docker random naam de deta hai. Dubara same `--name` chalao to name already in use aata hai, chahe purana container stopped ho. `docker rm` ke baad naam free hota hai. `docker stop web` main process ko signal bhejta hai. `docker start web` usi container ko phir chalaata hai aur naya pull nahi karta. Nayi image ke liye naya `docker run` chahiye. Purana container create time ki image pe atka rehta hai.

`--rm` exit pe container hata deta hai. Demo ke liye yeh saaf hai. Jo data sirf writable layer mein tha, woh saath chala jaata hai. Database ko aise mat chalao. `docker ps` sirf running dikhata hai. `docker ps -a` stopped bhi dikhata hai, status `Exited` aur exit code ke saath. Exit code `0` saaf exit hai. Non-zero fail hai. Container ka status process ka status hai. Stopped container disk pe rehta hai jab tak `docker rm` na ho.

### Kernel, port, aur image mein kya nahi

Container virtual machine nahi hai. VM ke andar alag kernel hota hai. Container host ka kernel share karta hai. Namespaces process, network, aur filesystem ka view alag karte hain, isliye container ko apna PID 1 aur apna root filesystem dikhta hai. Woh view ki isolation hai, alag machine nahi. cgroups memory aur CPU limit karte hain. `docker run --memory 256m` ek chhota example hai, kisi team ka fixed number nahi. Limit ke baad process kill ho sakta hai. `uname` container ke andar host kernel dikhata hai. Interview sentence: container process isolation hai, hardware virtualization nahi.

`-p 8080:80` mein left host port hai, right container port. Browser `localhost:8080` kholta hai. App container ke andar `80` pe sunti hai. Ulta likhna common bug hai. `docker port web` mapping dikhata hai. `EXPOSE` Dockerfile ki metadata hai aur host pe port nahi kholta. Publish runtime ka choice hai, `-p` se. Bina `-p` ke laptop ka port nahi khulta. Container ke andar `localhost` container khud hai, aapka laptop nahi. Do containers ek doosre ko `localhost` se nahi dhundhte. Naam se dhoondhna baad ke chapter ka topic hai.

Image layers registry mein ja sakti hain. `RUN` se likha secret, agli line mein delete ke baad bhi purani layer mein reh sakta hai. Secret runtime pe do. Demo password sirf shabd `demo` ho. Host ka absolute path image ko ek machine se baandh deta hai, kyunki build context sirf woh folder hai jo `docker build` ko milta hai. Volumes baad mein aayenge. Abhi rule chhota hai: image code aur runtime files hai, secret nahi.

| | Image | Container |
| --- | --- | --- |
| Kya hai | Read-only template, layers aur start config | Us template ka running ya stopped instance |
| Syntax | `nginx:1.27` ya digest, `docker pull`, `docker images` | `docker run --name web -p 8080:80`, `docker ps -a` |
| Kab use karo | Files aur default command lock karni ho | Process chalana, rokna, ya hataana ho |
| Speed ya memory | Layers share hoti hain, koi process nahi | Writable layer aur process, cgroup limit lag sakti hai |
| Common pitfall | `latest` ko stable content samajhna | Stop ko delete samajhna, ya `--rm` se data rakhna |

Image tab choose karo jab aapko template chahiye, aur container tab jab aapko process chahiye, kyunki template khud nahi chalti aur instance hi port sunta hai.

## Example

`docker pull` image lata hai. `docker run --rm` exit pe container hata deta hai. Neeche ka text example output hai, live server nahi.

```bash pull-nginx.sh
docker pull nginx:1.27
```

Neeche ka text example output hai, live server nahi.

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

`docker ps` sirf running containers dikhata hai. ID aur time aapki machine pe alag honge. Neeche ka text example output hai, live server nahi.

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

Neeche ka text example output hai, live server nahi.

```output
NAMES   IMAGE        STATUS
web     nginx:1.27   Up 8 seconds
```

Pehli line pull ka status hai. Doosri table ek naam, ek image, aur ek status dikhati hai. Yeh page Docker start nahi karta. Numbers example hain.

Khud try karo. `-p 8080:80` mein host port kaun sa hai, aur `EXPOSE` publish kyun nahi karta?

:::answer
Left `8080` host hai. Right `80` container hai. Browser host port kholta hai. `EXPOSE` sirf metadata hai. Publish `-p` se hota hai. Bina `-p` ke laptop ka port nahi khulta.
:::

## Common mistakes

- `latest` ko pin samajhna. Tag move ho sakta hai, isliye aaj ki image aur kal ki image alag ho sakti hai.
- Container ko chhoti VM samajhna. Woh host kernel share karta hai. Alag kernel andar nahi chalta.
- `-p` ko ulta likhna. Left host hai, right container hai. Browser galat number pe jaata hai.
- `EXPOSE` ko publish samajhna. Woh document hai. Host port `-p` kholta hai.
- Secret ko image layer mein likhna. Baad ki delete purani layer ko registry se nahi mitati.

## Summary

- **Image.** Read-only layers aur start config hain. Tag move ho sakta hai. Digest content lock karta hai.
- **Container.** Image ka instance hai, running ya stopped, apni writable layer aur main process ke saath.
- **Zindagi.** Main process khatam ho to container exit ho jaata hai. `ps` running dikhata hai. `ps -a` stopped bhi.
- **Port.** `-p` ka left host hai, right container. `EXPOSE` metadata hai aur host port nahi kholta.
- **Kernel.** Container host kernel share karta hai. Yeh process isolation hai, alag machine nahi.

Agle chapter Dockerfile Practices mein aap pinned `FROM`, non-root `USER`, aur exec form padhoge.

## Practice

1. `docker ps` khali hai aur aapko lagta hai container gayab ho gaya. Pehla check kya hai?

:::answer
`docker ps -a` chalao. Stopped container `Exited` aur exit code ke saath dikhta hai. `docker ps` use chhupa deta hai. `--rm` ho to exit pe container disk se hat chuka hoga. Bina `--rm` ke naam tab tak busy rehta hai jab tak `docker rm` na ho. Exit code `0` saaf khatam hai. Non-zero fail hai. Pull success ho sakta hai phir bhi, agar main process turant khatam ho gaya.
:::

2. Ek hi image se do containers kaise ban sakte hain, aur unki likhai alag kyun rehti hai?

:::answer
Image read-only template hai. `docker run` har baar naya instance banata hai, apni writable layer ke saath. Neeche ki layers share hoti hain. Jo file container ke andar badalti hai, woh uski writable layer mein jaati hai, doosre container mein nahi. `docker start` purana instance hai. Nayi image content ke liye naya `docker run` chahiye. `docker images` apps nahi dikhata. Woh local templates dikhata hai.
:::

## Interview Q&A

:::qa
Image aur container ko define karo.
---
Image read-only template hai: file layers aur start config. Woh chal raha process nahi hai. Naam aur tag, jaise `nginx:1.27`, ya digest use identify karte hain. Tag move ho sakta hai. Digest content ka hash hai.

Container us image ka instance hai, running ya stopped. Uske paas writable layer aur main process hota hai. Main process khatam ho to container exit ho jaata hai. Ek image se kai containers ban sakte hain.
:::

:::qa
Container VM se kaise alag hai?
---
VM apna kernel chalati hai. Container host kernel share karta hai. Namespaces process, network, aur filesystem ka view alag karte hain. cgroups CPU aur memory limit karte hain. `uname` container ke andar host kernel dikhata hai.

Isliye container halka hai aur host kernel pe depend karta hai. Linux image Linux host maangti hai. Interview mein process isolation bolo, hardware virtualization nahi.
:::

:::qa
`-p` aur `EXPOSE` ka farq kya hai?
---
`EXPOSE` Dockerfile ki metadata hai. Woh host pe port nahi kholta. `-p 8080:80` host ke `8080` ko container ke `80` se map karta hai. Left host hai. Right container hai. Browser host port kholta hai.

Bina publish ke container apne network pe sun sakta hai, lekin laptop ka `localhost` us port ko nahi dikhata. Container ke andar `localhost` host nahi hota. Woh container khud hai.
:::

:::qa
Container turant exit ho to pehla check kya hai?
---
`docker ps -a` se exit code dekho. Main process khatam ho gaya hoga. Pull success ho sakta hai phir bhi. Echo karke khatam hone wali script container ko zinda nahi rakhti. `nginx` isliye rehta hai kyunki woh foreground mein rehta hai.

`docker logs` us container ka stdout hai. Stopped container disk pe rehta hai jab tak `rm` na ho. Nayi image purane container mein apne aap nahi ghushti. Naye code ke liye naya `docker run` chahiye.
:::

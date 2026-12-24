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

Agar aap image aur container ko ek hi cheez samajh lenge, to kabhi template ko restart karne ki koshish karenge aur kabhi chalta hua process delete kar denge. Interviews mein aksar pucha jaata hai ki container aur VM mein kya farq hai, aur `-p` mein host port kaun sa hota hai. Asli job mein aap `docker pull`, `docker run`, aur `docker ps` chala kar public images ko apni machine par run karte ho. Yaad rakhiye ki stopped container disk par tab tak pada rehta hai jab tak aap `docker rm` na chalayein. Is chapter mein hum in dono objects aur unke roz ke commands ko detail mein samjhenge.

## Definition

Image ek read-only template hai jisme file layers aur startup config hoti hai—jaise kaun si command chalegi, kaun se env vars honge, aur app kis port par listen karega. English mein isko image kehte hain, aur yeh khud koi chalta hua process nahi hota. Iski pehchaan naam aur tag se hoti hai, jaise `nginx:1.27`, ya phir digest se, jo uske content ka hash hota hai.

Container us image ka ek running ya stopped instance hota hai. Uske paas apni ek writable layer, apna main process, aur default mein apna network namespace hota hai. Ek chhota example dekhein: `docker run --name web -p 8080:80 nginx:1.27` ek naya container banata hai, jahan image template ki tarah unchanged rehti hai aur instance alag se start hota hai.

## How it works

### Naam, tag, aur local cache

`nginx:1.27` mein `nginx` image ka naam hai aur `1.27` uska tag hai. Tag ek label jaisa hota hai, jise registry mein koi bhi doosri image par move kar sakta hai. Sabse zyada `latest` tag badalta hai—jo bytes aaj `latest` par hain, woh kal bina aapke command badle kisi aur image ko point kar sakti hain. Iske mukable digest, jaise `nginx@sha256:` ke baad wala hash, content ko lock kar deta hai aur tab tak nahi badalta jab tak bytes na badlein (`1.27` yahan sirf ek example version pin hai).

`docker pull nginx:1.27` pehli baar layers ko download karke local cache mein le aata hai, aur agli baar wahi tag seedha cache se mil sakta hai. `docker images` aapko local images dikhata hai, chalte hue apps nahi; isme `IMAGE ID` ek chhota hash hota hai aur same ID ka matlab same local content hota hai. `docker rmi` tag ko hatata hai, lekin agar us image se koi container bana hua hai to Docker image ko tab tak delete nahi karne dega jab tak aap container na hata dein. Ek hi image se aap kai containers bana sakte hain, aur har instance apne writes alag rakhta hai.

### Container kab zinda rehta hai

`docker run` image se ek container banata hai aur uska main process start karta hai, jo image ke default `CMD` ya `ENTRYPOINT` se aata hai. Container tab tak hi zinda rehta hai jab tak uska main process chal raha ho; jaise hi woh process khatam hota hai, container exit ho jaata hai. Koi script jo kuch print karke khatam ho jaaye woh container ko chalu nahi rakh sakti, jabki `nginx` foreground mein chalta hai isliye container zinda rehta hai. Aapke apne app ko bhi foreground mein chalna chahiye, aur container ke andar SSH ko default mat samjhiye kyunki aap sirf ek main process start karte ho.

`docker run --name web` se aap container ka naam set karte hain, warna Docker khud ek random naam de deta hai. Agar aap wahi `--name` dubara chalayein to "name already in use" error aayega, bhale hi purana container stopped ho; naam free karne ke liye `docker rm` zaroori hai. `docker stop web` main process ko stop signal bhejta hai, aur `docker start web` usi purane container ko dubara start karta hai bina nayi image pull kiye. Nayi image ke changes dekhne ke liye aapko naya `docker run` chalana padega, kyunki purana container apne create time wali image par hi rehta hai.

`--rm` flag exit hote hi container ko apne aap remove kar deta hai, jo quick demos ke liye achha hai. Lekin jo data sirf writable layer mein tha woh bhi saath chala jaata hai, isliye database ko kabhi `--rm` ke saath mat chalaiye. `docker ps` sirf running containers dikhata hai, jabki `docker ps -a` stopped containers ko bhi `Exited` status aur exit code ke saath dikhata hai (`0` matlab clean exit, aur non-zero matlab failure). Container ka status uske main process ka status hota hai, aur stopped container disk par tab tak rehta hai jab tak `docker rm` na chalaya jaaye.

### Kernel, port, aur image mein kya nahi rakhna chahiye

Container koi virtual machine nahi hai: VM ke andar apna alag kernel boot hota hai, jabki container host ka kernel share karta hai. Linux namespaces process, network, aur filesystem ka view alag karte hain, taaki container ko apna PID 1 aur apna root filesystem dikhe—yeh view ki isolation hai, koi alag machine nahi. Saath hi cgroups memory aur CPU ko limit karte hain (jaise `docker run --memory 256m` ek chhota example hai), aur limit cross karne par process kill ho sakta hai. Container ke andar `uname` chalane par host ka hi kernel dikhta hai, isliye interview mein kaha jaata hai ki container process isolation hai, hardware virtualization nahi.

`-p 8080:80` mein left side host port hai aur right side container port. Aapka browser `localhost:8080` kholta hai aur app container ke andar port `80` par listen karta hai; in dono ko ulta likhna ek bahut common bug hai. Mapping check karne ke liye aap `docker port web` chala sakte hain. Dhyan rahe ki `EXPOSE` sirf Dockerfile ki metadata hai aur host par koi port nahi kholta—port publish runtime par `-p` se hota hai, aur bina `-p` ke laptop ka port band rehta hai. Container ke andar `localhost` khud woh container hota hai, aapka laptop nahi, isliye do containers ek doosre ko `localhost` se nahi dhoondh sakte.

Kyunki image layers registry mein push ho sakti hain, isliye agar aapne `RUN` mein koi secret likha to agli line mein delete karne ke baad bhi woh purani layer mein bacha rehta hai. Secrets hamesha runtime par pass karein, aur examples mein demo password ke liye sirf `demo` jaisa placeholder use karein. Isi tarah host ka absolute path hardcode karne se image ek machine se bandh jaati hai, kyunki build context sirf wahi folder hota hai jo `docker build` ko diya jaata hai. Simple rule yeh hai ki image mein sirf code aur runtime files honi chahiye, secrets nahi.

| | Image | Container |
| --- | --- | --- |
| Kya hai | Read-only template, layers aur start config | Us template ka running ya stopped instance |
| Syntax | `nginx:1.27` ya digest, `docker pull`, `docker images` | `docker run --name web -p 8080:80`, `docker ps -a` |
| Kab use karo | Files aur default command lock karni ho | Process chalana, rokna, ya hataana ho |
| Speed ya memory | Layers share hoti hain, koi process nahi | Writable layer aur process, cgroup limit lag sakti hai |
| Common pitfall | `latest` ko stable content samajhna | Stop ko delete samajhna, ya `--rm` se data rakhna |

Image tab choose karo jab aapko template chahiye, aur container tab jab aapko process chahiye, kyunki template khud nahi chalti aur instance hi port sunta hai.

## Example

`docker pull` image lata hai. `docker run --rm` exit pe container hata deta hai.

```bash pull-nginx.sh
docker pull nginx:1.27
```

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

`docker ps` sirf running containers dikhata hai. ID aur time aapki machine pe alag honge. 

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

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

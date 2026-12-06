---
title: "Images and Containers"
slug: images-and-containers
section: docker
code: none
description: "Image ek read-only template hai aur container us image ka chaltaa hua ya ruka hua instance hai."
tags: [docker, image, container]
---

## Introduction

Image ek read-only template hai. Usme file layers hoti hain aur config hoti hai: kaun si command start hogi, kaun se env vars honge, kaun sa port app sunne ki koshish karegi. Image khud koi chal raha process nahi hai. Use naam aur tag se jaante hain, jaise nginx:1.27, ya digest se, jo content ka hash hota hai. Container us image ka instance hai. Woh running ho sakta hai ya stopped. Uske paas ek writable layer hoti hai, apna process hota hai, aur default pe apna network namespace hota hai. Image recipe ki tarah socho. Container us recipe se bani ek plate hai, jo khaali ho sakti hai ya abhi use ho rahi hai.

Container virtual machine nahi hai. VM ke andar alag kernel hota hai. Container host ka kernel share karta hai aur processes ko namespaces aur cgroups se alag karta hai. Isliye container VM se halka hota hai, lekin host kernel se poori tarah independent nahi hota. docker pull image ko local cache mein lata hai. docker run us image se container start karta hai. docker ps chal rahe containers dikhata hai. docker ps -a ruke hue containers bhi dikhata hai. Stopped container tab tak disk pe rehta hai jab tak aap docker rm na karo. --rm exit pe container hata deta hai. Yeh site Docker start nahi karti. Commands example hain.

## 1. Image kya hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Image kya hai
subtitle: Jaise Swiggy Image kya hai dikhaye
nodes: Layers | Config | Name
captions: files | start | tag
pill: ok | focus
step: 1. Layers | Layers read-only files hain. | focus: 0
step: 2. Config | Config batati hai process kaise start hoga. | focus: 1
step: 3. Name | Naam aur tag image ko choose karte hain. | focus: 2
:::

### 1.1 Template, process nahi

:::steps
title: Template, process nahi
subtitle: Jaise Swiggy aur Template, process nahi
nodes: Layers | Config | Name
captions: files | start | tag
pill: ok | focus
step: 1. Layers | Layers read-only files hain. | focus: 0
step: 2. Config | Config batati hai process kaise start hoga. | focus: 1
step: 3. Name | Naam aur tag image ko choose karte hain. | focus: 2
:::

nginx:1.27 ka matlab hai nginx naam ki image, tag 1.27. latest tag chal sakta hai, lekin woh moving label hai. Aaj latest jo hai kal doosri image ho sakti hai. Demo mein pin kiya hua tag better hai. Digest, jaise nginx@sha256:..., content ko lock karta hai. Tag ko koi overwrite kar sakta hai registry mein. Digest tabhi badalta hai jab content badle. Interview mein bolo ki image files plus metadata hai, container nahi. docker images local images dikhata hai. Woh list running apps nahi hai. Ek image se kai containers ban sakte hain, jaise ek recipe se kai plates.

Image ke andar ek default command hoti hai, CMD ya ENTRYPOINT. docker run us command se process start karta hai. Agar woh process khatam ho jaaye, container exit ho jaata hai. Yeh important hai. Container tab tak zinda rehta hai jab tak uska main process zinda hai. Aap SSH ko container ke andar default mat samjho. Aap process ko start karte ho. Baad ka debug chapter docker exec dikhayega, jo ek extra process hai, main process nahi. Image ko edit karke naya container nahi banta. Aap naya image build karte ho ya doosra tag pull karte ho.

### 1.2 Registry aur local cache

:::steps
title: Registry aur local cache
subtitle: Jaise Swiggy aur Registry aur local cache
nodes: Pull | Local | Rmi
captions: download | cache | remove
pill: ok | focus
step: 1. Pull | docker pull registry se layers lata hai. | focus: 0
step: 2. Local | Local cache dubara download nahi karta. | focus: 1
step: 3. Rmi | docker rmi image tab hataata hai jab koi container use na kare. | focus: 2
:::

Docker Hub ek public registry hai. Company apna private registry rakh sakti hai. Yeh chapter kisi company ka registry URL invent nahi karta. docker pull nginx:1.27 public image leta hai. Pehli baar layers download hoti hain. Doosri baar cache hit ho sakta hai. docker images mein IMAGE ID chhota hash dikhta hai. Same ID ka matlab same local image content. Tag sirf ek pointer hai, Git branch ki tarah, lekin yahan image pe. docker rmi nginx:1.27 tag hataata hai. Agar koi container us image se bana ho, to Docker image ko hataane se rok sakta hai jab tak aap container na hatao ya -f na do.

Offline demo tab chalega jab image pehle se local ho. CI is course mein docker pull nahi karta. Aap apni machine pe tabhi chalao jab Docker installed ho aur aap network samajhte ho. Public image ke tag ko trust karna bhi ek choice hai. Official images bhi badal sakte hain. Pin karo, aur production mein digest better hai. Yahan 1.27 ek example pin hai, koi promise nahi ki woh tag hamesha same bytes rahega. Digest lock content karta hai. Interview mein tag aur digest ka yeh farq bolo.

## 2. Container kya hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Container kya hai
subtitle: Jaise Swiggy Container kya hai dikhaye
nodes: Run | Write | Rm
captions: start | layer | gone
pill: ok | focus
step: 1. Run | docker run image se container start karta hai. | focus: 0
step: 2. Write | Likhai container ki writable layer mein hoti hai. | focus: 1
step: 3. Rm | docker rm us layer ko bhi hata deta hai. | focus: 2
:::

### 2.1 Instance aur writable layer

:::steps
title: Instance aur writable layer
subtitle: Jaise Swiggy aur Instance aur writable layer
nodes: Run | Write | Rm
captions: start | layer | gone
pill: ok | focus
step: 1. Run | docker run image se container start karta hai. | focus: 0
step: 2. Write | Likhai container ki writable layer mein hoti hai. | focus: 1
step: 3. Rm | docker rm us layer ko bhi hata deta hai. | focus: 2
:::

docker run --name web -p 8080:80 nginx:1.27 container banata hai jiska naam web hai. -p host ke 8080 ko container ke 80 se jodta hai. Browser localhost:8080 pe host port kholta hai. Container ke andar app 80 sunta hai. Yeh do ports alag hain. --name optional hai. Bina naam ke Docker random naam de deta hai. docker stop web main process ko signal bhejta hai. docker start web usi container ko phir chalaata hai, naya image pull nahi. Writable layer stop ke baad bhi rehti hai. Isliye container ke andar ki file tab tak rehti hai jab tak aap rm na karo.

docker run --rm exit pe container delete kar deta hai. Demo ke liye yeh saaf hai, kyunki purane containers jama nahi hote. Data jo sirf writable layer mein tha, --rm ke saath chala jaata hai. Database ko aise mat chalao. Volumes agle chapter mein hain. docker ps stopped container nahi dikhata. docker ps -a dikhata hai, status Exited aur exit code ke saath. Exit code 0 saaf exit hai. Non-zero fail hai. Yeh wahi idea hai jo shell chapter mein tha. Container ka status process ka status hai.

### 2.2 Kernel share, VM nahi

:::steps
title: Kernel share, VM nahi
subtitle: Jaise Swiggy aur Kernel share, VM nahi
nodes: Kernel | Ns | Limit
captions: host | isol | cg
pill: ok | focus
step: 1. Kernel | Container host kernel use karta hai. | focus: 0
step: 2. Ns | Namespace process, network, aur files ko alag dikhata hai. | focus: 1
step: 3. Limit | cgroup CPU aur memory limit kar sakta hai. | focus: 2
:::

Agar aap container ke andar uname chalao, kernel host wala dikhta hai. Alag Linux distro ki files image mein ho sakti hain, lekin kernel replace nahi hota. Isliye Windows container aur Linux container same story nahi hain. Yahan hum Linux containers ki baat karte hain. Namespace ki wajah se container ko apna PID 1, apna network, aur apna root filesystem dikhta hai. Woh dikhawa isolation hai, alag machine nahi. Host admin containers dekh sakta hai. Interview mein yeh sentence kaafi hai: container process isolation hai, hardware virtualization nahi.

cgroup se aap memory limit laga sakte ho, jaise docker run --memory 256m. Limit ke baad process kill ho sakta hai agar woh zyada le. Yeh VM ki ram allocation jaisa feel hota hai, lekin mechanism cgroup hai. CPU limit bhi lag sakti hai. Demo mein limit ke bina chalao jab tak aap samajh na lo. Production mein limit ke bina ek container host ko bhar sakta hai. Koi company number yahan nahi hai. 256m ek chhota example hai. Apni machine ke hisaab se chuno, host ko swap se na bharo.

## 3. Roz ke commands

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Roz ke commands
subtitle: Jaise Swiggy Roz ke commands dikhaye
nodes: Ps | Stop | Rm
captions: list | signal | name
pill: ok | focus
step: 1. Ps | ps running list hai. ps -a sab statuses hai. | focus: 0
step: 2. Stop | stop main process ko signal bhejta hai. | focus: 1
step: 3. Rm | rm container object hataata hai. | focus: 2
:::

### 3.1 run, ps, stop, rm

:::steps
title: run, ps, stop, rm
subtitle: Jaise Swiggy aur run, ps, stop, rm
nodes: Ps | Stop | Rm
captions: list | signal | name
pill: ok | focus
step: 1. Ps | ps running list hai. ps -a sab statuses hai. | focus: 0
step: 2. Stop | stop main process ko signal bhejta hai. | focus: 1
step: 3. Rm | rm container object hataata hai. | focus: 2
:::

Sequence yaad rakho. docker pull. docker run. docker ps. docker logs baad mein. docker stop. docker ps -a. docker rm. Agar aap run bhool kar dubara --name web chalao, to name already in use aayega. Purana container abhi bhi hai, chahe stopped ho. rm ke baad naam free hota hai. docker rm -f stop karke hata deta hai. -f ko habit mat banao jab aap data samajh nahi rahe. Pehle stop, logs dekho, phir rm. Yeh wahi soch hai jo kill -15 pe thi. Process ko pehle saaf band karo.

docker rename aur docker update kam use hote hain. Zyada tar aap naya container chalate ho. Image change karni ho to naya tag pull karo aur naya container start karo. Purane container ko naya image apne aap nahi milta. Yeh logon ko confuse karta hai. docker start purana container hai, purani image snapshot ke saath jo create time pe thi. Naya code ke liye naya run chahiye. Compose baad mein is replace ko ek file se karega. Abhi ek container haath se samajh lo.

### 3.2 Port aur naam

:::steps
title: Port aur naam
subtitle: Jaise Swiggy aur Port aur naam
nodes: Host | Cont | Bind
captions: 8080 | 80 | both
pill: ok | focus
step: 1. Host | Host port aapke laptop ka hai. | focus: 0
step: 2. Cont | Container port image ke andar ka hai. | focus: 1
step: 3. Bind | -p host:container unhe jodta hai. | focus: 2
:::

-p 8080:80 ka left side host hai, right side container. Ulta likhna common bug hai. Aap browser mein 80 kholte ho jabki app ne 8080 publish kiya, ya ulta. docker port web mapping dikhata hai. Sirf EXPOSE Dockerfile mein documentation hai. EXPOSE khud port publish nahi karta. -p ya Compose ports publish karta hai. Interview mein yeh farq bolo. EXPOSE metadata hai. Publish runtime ka choice hai. Bina -p ke container apne network pe sun sakta hai, lekin aapka laptop us port ko nahi kholta.

localhost:8080 aapke host pe hai. Container ke andar localhost container khud hai, aapka laptop nahi. Do containers ek doosre ko localhost se nahi dhundhte, jab tak woh same network namespace mein na hon, jo normal nahi hai. Naam se dhoondhna user-defined network pe hota hai. Woh networks chapter hai. Abhi ek hi container hai. Host se test karna ho to curl host port pe chalao, container ke andar ke port pe nahi, jab tak aap docker exec se andar na jao.

## 4. Pehli galtiyan

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Pehli galtiyan
subtitle: Jaise Swiggy Pehli galtiyan dikhaye
nodes: Tag | Ps | Rm
captions: pin | all | data
pill: ok | focus
step: 1. Tag | latest ko production pin mat samjho. | focus: 0
step: 2. Ps | ps -a ke bina stopped container chhup jaata hai. | focus: 1
step: 3. Rm | rm writable layer ka data le jaata hai. | focus: 2
:::

### 4.1 Latest aur stopped

:::steps
title: Latest aur stopped
subtitle: Jaise Swiggy aur Latest aur stopped
nodes: Tag | Ps | Rm
captions: pin | all | data
pill: ok | focus
step: 1. Tag | latest ko production pin mat samjho. | focus: 0
step: 2. Ps | ps -a ke bina stopped container chhup jaata hai. | focus: 1
step: 3. Rm | rm writable layer ka data le jaata hai. | focus: 2
:::

latest se build aaj pass aur kal fail ho sakti hai, kyunki tag move ho gaya. Demo mein bhi version likho. nginx:1.27 itna kaafi hai is lesson ke liye. Stopped container ko log bhool jaate hain aur disk bharti hai. docker ps -a kabhi kabhi chalao. docker container prune stopped containers hataata hai. Prune tab chalao jab aap sure ho ki unme chahiye data nahi. Prune volume alag command hai aur zyada nuksan kar sakti hai. Use is chapter mein mat chalao. Pehle list dekho.

docker run ke baad turant exit hone ka matlab main process khatam ho gaya. Yeh image pull fail nahi hai. docker ps -a exit code dikhata hai. docker logs us container ka stdout hai. Aksar command galat hoti hai, jaise shell script jo echo karke khatam ho jaaye. Background mein koi init nahi hai jab tak aapne process ko foreground mein na rakha ho. nginx foreground mein chalta hai, isliye container zinda rehta hai. Apna app bhi foreground mein hona chahiye. Debug chapter is exit ko kholega.

### 4.2 Kya image mein nahi daalna

:::steps
title: Kya image mein nahi daalna
subtitle: Jaise Swiggy aur Kya image mein nahi daalna
nodes: Secret | Data | Host
captions: no | vol | one
pill: ok | focus
step: 1. Secret | Password image layer mein mat bake karo. | focus: 0
step: 2. Data | Database files image ka hissa nahi. | focus: 1
step: 3. Host | Image ko ek host ke path se mat baandho. | focus: 2
:::

Image layers share hoti hain aur registry mein push ho sakti hain. Jo secret aap RUN echo se file mein likh do, woh layer mein reh sakta hai chahe aap agli line mein file delete kar do. Purani layer ab bhi history mein hai. Secret env ya runtime secret se do, image mein nahi. Demo password demo hi rakho aur use example kaho. Customer data, token, aur private key image mein nahi. Yeh baad ke Kubernetes secret se bhi judega. Abhi rule chhota hai: image code aur runtime files hai, secret nahi.

Host ka absolute path image mein COPY karna us machine tak image ko baandh deta hai. Build context wo folder hai jo aap docker build ko dete ho. Uske bahar ki file COPY nahi hoti. Isliye project root se build karo aur .dockerignore se junk hatao. Agle chapter Dockerfile likhega. Yahan yaad rakho ki image portable honi chahiye. Ek laptop ka /home/dev path doosri machine pe nahi hota. Container us path ko tabhi dekhta hai jab aap volume mount karo. Mount config hai, image content nahi.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Docker installed ho tabhi chalao. --rm exit pe container hata deta hai. Output ka container id example hai.

```bash run-nginx.sh
docker pull nginx:1.27
docker run --name web --rm -p 8080:80 nginx:1.27
```

Example output, CI mein nahi chalta:

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

docker ps sirf running dikhata hai. ps -a stopped bhi dikhata hai. ID aur time aapki machine pe alag honge.

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

Example output, CI mein nahi chalta:

```output
NAMES   IMAGE        STATUS
web     nginx:1.27   Up 8 seconds
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: An image is a read-only template. A container is one instance of it. | Image read-only template hai. Container uska ek instance hai.
line: A container shares the host kernel. It is not a virtual machine. | Container host kernel share karta hai. Woh virtual machine nahi hai.
line: The container lives only as long as its main process. | Container tab tak zinda hai jab tak uska main process zinda hai.
line: Left of -p is the host port. Right is the container port. | -p ka left host port hai. Right container port hai.
line: EXPOSE does not publish a port. -p does. | EXPOSE port publish nahi karta. -p karta hai.
line: I do not bake a secret into an image layer. | Main secret ko image layer mein bake nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Image kya hai.** nginx:1.27 ka matlab hai nginx naam ki image, tag 1.27. latest tag chal sakta hai, lekin woh moving label hai. Aaj latest jo hai kal doosri image ho sakti hai. Demo mein pin kiya hua tag better hai. Digest, jaise nginx@sha256:..., content ko lock karta hai. Tag ko koi overwrite kar sakta hai registry mein. Digest tabhi badalta hai jab content badle. Interview mein bolo ki image files plus metadata hai, container nahi. docker images local images dikhata hai. Woh list running apps nahi hai. Ek image se kai containers ban sakte hain, jaise ek recipe se kai plates.
- **2. Container kya hai.** docker run --name web -p 8080:80 nginx:1.27 container banata hai jiska naam web hai. -p host ke 8080 ko container ke 80 se jodta hai. Browser localhost:8080 pe host port kholta hai. Container ke andar app 80 sunta hai. Yeh do ports alag hain. --name optional hai. Bina naam ke Docker random naam de deta hai. docker stop web main process ko signal bhejta hai. docker start web usi container ko phir chalaata hai, naya image pull nahi. Writable layer stop ke baad bhi rehti hai. Isliye container ke andar ki file tab tak rehti hai jab tak aap rm na karo.
- **3. Roz ke commands.** Sequence yaad rakho. docker pull. docker run. docker ps. docker logs baad mein. docker stop. docker ps -a. docker rm. Agar aap run bhool kar dubara --name web chalao, to name already in use aayega. Purana container abhi bhi hai, chahe stopped ho. rm ke baad naam free hota hai. docker rm -f stop karke hata deta hai. -f ko habit mat banao jab aap data samajh nahi rahe. Pehle stop, logs dekho, phir rm. Yeh wahi soch hai jo kill -15 pe thi. Process ko pehle saaf band karo.
- **4. Pehli galtiyan.** latest se build aaj pass aur kal fail ho sakti hai, kyunki tag move ho gaya. Demo mein bhi version likho. nginx:1.27 itna kaafi hai is lesson ke liye. Stopped container ko log bhool jaate hain aur disk bharti hai. docker ps -a kabhi kabhi chalao. docker container prune stopped containers hataata hai. Prune tab chalao jab aap sure ho ki unme chahiye data nahi. Prune volume alag command hai aur zyada nuksan kar sakti hai. Use is chapter mein mat chalao. Pehle list dekho.

## Practice Questions

1. Image aur container ka farq kya hai?

:::answer
**Jawab:** Image read-only template hai. Container uska running ya stopped instance hai, writable layer ke saath.

1. Image mein process nahi chal raha hota.
2. docker images images dikhata hai, apps nahi.
3. docker run container banata hai.
4. Ek image se kai containers ban sakte hain.

**Edges:** Tag moving label ho sakta hai. Digest content lock karta hai.
:::

2. Container VM se kaise alag hai?

:::answer
**Jawab:** Container host kernel share karta hai. VM ke andar alag kernel hota hai.

1. Namespaces view alag karte hain.
2. cgroups limits laga sakte hain.
3. uname container mein host kernel dikhata hai.
4. Yeh hardware virtualization nahi hai.

**Edges:** Linux container aur Windows container same kernel story nahi hain.
:::

3. docker ps aur docker ps -a mein kya farq hai?

:::answer
**Jawab:** ps sirf running dikhata hai. ps -a stopped containers bhi dikhata hai.

1. Stopped container disk pe rehta hai.
2. --rm exit pe hata deta hai.
3. Naam tab tak busy rehta hai jab tak rm na ho.
4. Exit code process ka status hai.

**Edges:** docker start purana container hai. Nayi image ke liye naya run chahiye.
:::

4. -p 8080:80 kaun sa port host ka hai?

:::answer
**Jawab:** Left side 8080 host hai. Right side 80 container hai.

1. Browser host port kholta hai.
2. EXPOSE publish nahi karta.
3. Bina -p ke laptop port nahi khulta.
4. docker port mapping dikhata hai.

**Edges:** Container ke andar localhost host nahi hai. Woh container khud hai.
:::

5. Container turant exit kyun ho jaata hai?

:::answer
**Jawab:** Uska main process khatam ho gaya. Container us process ke saath zinda rehta hai.

1. Yeh pull ki failure nahi hai.
2. ps -a exit code dikhata hai.
3. logs stdout dikhata hai.
4. App foreground mein chalna chahiye.

**Edges:** Echo karke khatam hone wali script container ko zinda nahi rakhti.
:::

6. Secret ko image layer mein kyun nahi rakhte?

:::answer
**Jawab:** Layer registry mein ja sakti hai, aur delete ki agli line purani layer nahi mitati.

1. Secret runtime pe do.
2. Demo value ko demo hi kaho.
3. Private key image mein nahi.
4. Build context ke bahar ki file COPY nahi hoti.

**Edges:** Host ka absolute path image ko ek machine se baandh deta hai.
:::

## Assignment

Agar Docker installed ho to nginx:1.27 pull karo aur docker run --name web --rm -p 8080:80 se chalao. docker ps mein container dekho aur curl se host port 8080 check karo. Stop karke docker ps -a se confirm karo ki --rm ki wajah se container nahi bacha. Phir bina --rm ek chhota container chalao jo turant exit ho, exit code likho, aur rm karo. Docker na ho to image aur container ka farq apne words mein likho, aur -p ke left aur right ko label karo. Kisi company registry ka URL ya secret mat likhna.

## Q&A

:::qa
Image ko define karo.
---
Image read-only template hai: file layers aur start config. Woh chal raha process nahi hai. Naam aur tag, jaise nginx:1.27, ya digest usse identify karte hain. Tag move ho sakta hai. Digest content lock karta hai.

docker images local cache dikhata hai. docker pull registry se layers lata hai. Ek image se kai containers ban sakte hain. Image mein secret bake mat karo, kyunki purani layer history mein reh sakti hai.
:::

:::qa
Container ko define karo.
---
Container image ka instance hai, running ya stopped. Uske paas writable layer, apna main process, aur default pe apna network namespace hota hai. Main process khatam ho to container exit ho jaata hai.

docker run start karta hai. docker stop signal bhejta hai. docker rm container aur uski writable layer hataata hai. --rm exit pe hataata hai. docker start purana container hai, naya image content nahi.
:::

:::qa
Container aur VM ka farq kya hai?
---
VM apna kernel chalati hai. Container host kernel share karta hai. Namespaces process, network, aur filesystem ka view alag karte hain. cgroups CPU aur memory limit karte hain.

Isliye container halka hai aur host kernel pe depend karta hai. Linux image Linux host maangti hai. uname container ke andar host kernel dikhata hai. Interview mein process isolation bolo, hardware virtualization nahi.
:::

:::qa
-p aur EXPOSE ka farq kya hai?
---
EXPOSE Dockerfile ki metadata hai. Woh host pe port nahi kholta. -p 8080:80 host ke 8080 ko container ke 80 se map karta hai. Left host hai, right container hai.

Bina publish ke container apne network pe sun sakta hai, lekin laptop ka localhost us port ko nahi dikhata. docker port mapping dikhata hai. Container ke andar localhost host nahi hota.
:::

:::qa
Stopped container disk kyun bharta hai?
---
Stop process rokta hai, writable layer nahi mitata. docker ps use chhupa deta hai. docker ps -a Exited dikhata hai. rm ya --rm layer hataata hai.

Naam bhi tab tak atka rehta hai. prune sirf tab jab data chahiye na ho. Volume prune alag hai aur data mita sakta hai. Pehle list dekho. Nayi image purane container mein apne aap nahi ghushti.
:::

:::qa
Container turant band ho to pehla check kya hai?
---
ps -a se exit code dekho aur logs padho. Main process khatam ho gaya hoga. Pull success ho sakta hai phir bhi. App foreground mein nahi chala, ya command galat thi.

Echo karke exit hone wali script container nahi bachati. nginx isliye rehta hai kyunki woh foreground mein rehta hai. Signal se pehle logs dekho. Company incident ka log yahan paste mat karo.
:::


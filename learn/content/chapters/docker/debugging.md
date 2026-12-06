---
title: "Debugging Containers"
slug: debugging
section: docker
code: none
description: "Logs, exit code, inspect, aur exec se yeh dekho ki container kyun ruka. OOMKilled alag signal hai."
tags: [docker, logs, debug]
---

## Introduction

Container rukta hai jab uska main process rukta hai. Pehla kaam yeh hai ki yeh jaano process ne khud exit kiya, signal se mara gaya, ya memory limit ne use maara. docker ps -a status aur exit code dikhata hai. docker logs stdout aur stderr dikhata hai. docker inspect State object mein Status, ExitCode, OOMKilled, aur Error rakhta hai. docker exec tabhi chalta hai jab container running ho. Ruke hue container mein exec nahi hota. Is chapter ka order hai: ps, logs, inspect, phir exec agar zinda ho. Andar se fix karke image update karna alag step hai.

Exit 0 ka matlab process khatam hui bina error ke. Woh tab bhi bug ho sakta hai jab aap chahte the ki server chalta rahe. Exit 1 application error hai. Exit 137 aksar 128 plus 9 hota hai, yaani SIGKILL. OOMKilled true ho to cgroup ne memory limit pe maara. Restarting status ka matlab Docker use dobara chala raha hai aur woh phir mar raha hai. Logs ke bina restart policy andhere mein loop hai. Sample numbers tutorial hain. Kisi company ke production crash ka dump yahan nahi hai.

## 1. Pehle status

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Pehle status
subtitle: Jaise PhonePe Pehle status dikhaye
nodes: List | Code | Name
captions: all | exit | which
pill: ok | focus
step: 1. List | ps -a ruke hue containers dikhata hai. | focus: 0
step: 2. Code | Exit code process ka status hai. | focus: 1
step: 3. Name | Naam se sahi container chuno. | focus: 2
:::

### 1.1 ps -a

:::steps
title: ps -a
subtitle: Jaise PhonePe aur ps -a
nodes: List | Code | Name
captions: all | exit | which
pill: ok | focus
step: 1. List | ps -a ruke hue containers dikhata hai. | focus: 0
step: 2. Code | Exit code process ka status hai. | focus: 1
step: 3. Name | Naam se sahi container chuno. | focus: 2
:::

docker ps sirf Up dikhata hai. Jo crash ho chuka hai woh gayab lagta hai. ps -a Exited (1) ya Exited (0) dikhata hai. Naam web ya api confirm karo. Project prefix Compose se aaya hoga. Galat container ke logs padhna common hai jab kai purane Exited pade hon. --filter name=web list chhoti karta hai. Status Created ka matlab start hi nahi hua, command galat ho sakti hai. Dead ya Removal rare hain. Roz ke crash Exited hain.

Exit code ko shell chapter se jodo. 0 success, 1 generic fail. 137 SIGKILL. 143 aksar 128 plus 15, SIGTERM, jab stop ne use band kiya aur app ne accept kar liya. 143 hamesha bug nahi. Aapne docker stop kiya hoga. 137 bina stop ke OOM ya kill -9 ho sakta hai. Sirf number se story mat banao. OOMKilled flag ke saath padho. Logs ke saath padho. Teen cheezein milakar faisla karo.

### 1.2 Restart loop

:::steps
title: Restart loop
subtitle: Jaise PhonePe aur Restart loop
nodes: Policy | See | Stop
captions: again | status | look
pill: ok | focus
step: 1. Policy | unless-stopped crash pe dubara start karta hai. | focus: 0
step: 2. See | ps mein Restarting dikhta hai. | focus: 1
step: 3. Stop | Pehle logs dekho, phir policy hatao. | focus: 2
:::

--restart unless-stopped useful hai jab process kabhi kabhi mare aur aap use wapas chahte ho. Woh useful nahi jab config galat ho aur process har second marta ho. Tab logs ek hi error baar baar dikhate hain aur disk bhi bhar sakte hain. docker update --restart no web policy hata sakta hai taaki aap ek baar fail dekh sako. Ya docker stop. Phir logs --tail 100. Fix image ya env mein karo. Purane container ko andar se edit karke chhod dena agli deploy pe mit jaata hai.

CrashLoop jaisa shabd Kubernetes mein famous hai. Docker mein wahi idea Restarting hai. Dono mein pehla sawal same hai: process kyun exit kar raha hai. Compose ps Restarting dikha sakta hai. docker inspect State.RestartingCount kitni baar batata hai. Count badh raha hai to loop hai. Count ek hai to shayad aapne khud restart kiya. Number ko trend ki tarah padho, ek screenshot ki tarah nahi. Sample mein count example hai.

## 2. Logs

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Logs
subtitle: Jaise PhonePe Logs dikhaye
nodes: Out | File | Tail
captions: logs | miss | end
pill: ok | focus
step: 1. Out | App jo stdout pe likhe, woh logs mein hai. | focus: 0
step: 2. File | File mein likhi log yahan nahi aati. | focus: 1
step: 3. Tail | --tail aakhri hissa dikhata hai. | focus: 2
:::

### 2.1 stdout hi log hai

:::steps
title: stdout hi log hai
subtitle: Jaise PhonePe aur stdout hi log hai
nodes: Out | File | Tail
captions: logs | miss | end
pill: ok | focus
step: 1. Out | App jo stdout pe likhe, woh logs mein hai. | focus: 0
step: 2. File | File mein likhi log yahan nahi aati. | focus: 1
step: 3. Tail | --tail aakhri hissa dikhata hai. | focus: 2
:::

docker logs --tail 100 web aakhri 100 lines hai. -f follow karta hai. --timestamps har line pe time lagata hai. Driver json-file default hai, host pe files rakhta hai. Bahut logs disk bharti hain. max-size aur max-file options rotation dete hain. Bina rotation ke ek busy container host disk bhar deta hai. Yeh production ki chhoti setting hai. Demo mein --tail kaafi hai. App ko file path pe mat likhwao agar aap docker logs dekhna chahte ho. stdout pe likho.

Stderr bhi logs mein aata hai. Bahut saare apps error wahan likhte hain. docker logs dono dikhata hai. Alag se dekhna ho to driver pe depend karta hai. Shuru mein dono padho. Agar logs khali hain aur container Exited hai, process ne kuch print kiye bina exit kiya. Java mein exception stdout pe aani chahiye. Agar logging framework file appender use kare, aap khali logs dekhoge. Framework ko console appender do. Yeh bug image ka hai, Docker ka nahi.

### 2.2 Purana container

:::steps
title: Purana container
subtitle: Jaise PhonePe aur Purana container
nodes: Name | Old | New
captions: same | id | up
pill: ok | focus
step: 1. Name | Same naam sirf ek container ka hota hai. | focus: 0
step: 2. Old | Purana ID ps -a mein Exited hai. | focus: 1
step: 3. New | Naya run naya ID hai. | focus: 2
:::

Aap naya container chala dete ho aur purane ke logs dhoondte ho. Naye naam pe naye logs hain, crash purane ID pe hai. ps -a se Exited ID copy karo aur docker logs us ID pe chalao. Naam reuse ke baad purana naam nahi milta. Isliye ID useful hai jab tak aapne rm na kar diya. rm logs bhi mita deta hai. Crash ke baad turant rm mat karo. Pehle logs save kar lo, ya padh lo. Debug ke liye stopped container thodi der rakho.

Compose logs service naam se latest container dikhata hai. Purana crash usme na ho agar recreate ho gaya ho. Tab bhi ps -a se ID lo. Yeh thoda messy hai aur yahi reason hai ki log aggregation baad ka topic hai. Local pe ID kaafi hai. Company ke centralized logs yahan nahi hain. Aap apne laptop ke docker logs se kaam chalao. Pattern yaad rakho: pehle current, agar khali ho to previous ID.

## 3. Inspect

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Inspect
subtitle: Jaise PhonePe Inspect dikhaye
nodes: Status | Code | Oom
captions: word | num | flag
pill: ok | focus
step: 1. Status | Status running ya exited hai. | focus: 0
step: 2. Code | ExitCode process ka integer hai. | focus: 1
step: 3. Oom | OOMKilled true memory kill hai. | focus: 2
:::

### 3.1 State object

:::steps
title: State object
subtitle: Jaise PhonePe aur State object
nodes: Status | Code | Oom
captions: word | num | flag
pill: ok | focus
step: 1. Status | Status running ya exited hai. | focus: 0
step: 2. Code | ExitCode process ka integer hai. | focus: 1
step: 3. Oom | OOMKilled true memory kill hai. | focus: 2
:::

docker inspect web lamba JSON hai. Format se sirf State nikaalo. Status, ExitCode, OOMKilled, Error. Error tab bhari hoti hai jab start se pehle fail ho, jaise port bind na ho sake. ExitCode 137 aur OOMKilled false ka matlab koi aur ne SIGKILL bheja, shayad kill -9 ya timeout. OOMKilled true ka matlab memory limit. Limit badhana ya leak dhundhna do alag faisle hain. Pehle heap log dekho. Sirf limit badha dena leak ko chhupa deta hai.

StartedAt aur FinishedAt kitni der zinda raha yeh batate hain. Ek second ka life start command galat hone ka signal hai, OOM ka nahi. OOM aksar thodi der baad aata hai jab traffic aaye. Turant exit aksar galat ENTRYPOINT, missing jar, ya config file hai. Logs mein No such file ya Exception dikhega. Inspect time ko logs ke pehle ke line se match karo. Agar FinishedAt start ke turant baad hai, command ya classpath dekho. Memory baad mein.

### 3.2 Exec jab zinda ho

:::steps
title: Exec jab zinda ho
subtitle: Jaise PhonePe aur Exec jab zinda ho
nodes: Run | It | No
captions: only | tty | distro
pill: ok | focus
step: 1. Run | exec running container maangta hai. | focus: 0
step: 2. It | -it shell ke liye tab use karo jab debug ho. | focus: 1
step: 3. No | Image mein sh na ho to exec sh fail hota hai. | focus: 2
:::

docker exec -it web sh container ke andar shell hai. Wahan aap ls, env, aur ss chala sakte ho. Yeh debug ke liye hai. Is shell mein kiya hua change writable layer mein hai aur agli nayi image pe nahi jaata. Permanent fix Dockerfile ya env mein karo. -it tab hatao jab aap script se ek command chala rahe ho, jaise docker exec web printenv APP_MODE. TTY ke bina output seedha aata hai. Distroless mein sh nahi hota. Wahan logs aur inspect hi raaste hain, ya ek debug image jisme shell ho.

Processes ke liye exec ps ya cat /proc/1/cmdline PID 1 dikhata hai. Agar PID 1 sh hai aur java child hai, exec form nahi tha. Signal phir java tak nahi pahunchega. Yeh Dockerfile chapter se judta hai. Debug mein aap woh dekhte ho jo file ne promise kiya tha. cmdline mein java -jar hona chahiye. Agar /bin/sh -c dikhe, shell form hai. Us bug ko inspect se nahi, process list se pakdo.

## 4. Stats aur limit

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Stats aur limit
subtitle: Jaise PhonePe Stats aur limit dikhaye
nodes: Cpu | Mem | One
captions: now | limit | shot
pill: ok | focus
step: 1. Cpu | CPU ek moment ka percent hai. | focus: 0
step: 2. Mem | MEM USAGE aur LIMIT saath dikhte hain. | focus: 1
step: 3. One | Ek reading trend nahi hai. | focus: 2
:::

### 4.1 docker stats

:::steps
title: docker stats
subtitle: Jaise PhonePe aur docker stats
nodes: Cpu | Mem | One
captions: now | limit | shot
pill: ok | focus
step: 1. Cpu | CPU ek moment ka percent hai. | focus: 0
step: 2. Mem | MEM USAGE aur LIMIT saath dikhte hain. | focus: 1
step: 3. One | Ek reading trend nahi hai. | focus: 2
:::

docker stats --no-stream ek snapshot hai, top ki tarah. MEM USAGE limit ke kareeb ho aur OOMKilled true ho, to limit ya leak. Ek reading se leak prove nahi hota. Do baar dekho, beech mein traffic. Network I/O bhi dikhta hai. Use company dashboard mat kaho. Yeh local counter hai. Production mein metrics alag system hoti hai. Yahan itna hai ki stats inspect ke number ko zinda dikhata hai jab container chal raha ho. Ruka hua container stats mein nahi aata.

CPU 100 percent ek core ke aas paas ho sakta hai, limit ke hisaab se. Java start pe CPU spike karta hai, phir shaant hota hai. Turant stats dekh kar slow mat kehna. Thoda wait karo. Memory bhi start pe badhti hai jab heap reserve ho. Limit usse kam ho to OOM start pe hi aa jaata hai. 256m chhote Java app ke liye kam ho sakta hai. Number ko apne demo se choose karo. Kisi company ka heap size yahan mat likho.

### 4.2 Fix kahan likho

:::steps
title: Fix kahan likho
subtitle: Jaise PhonePe aur Fix kahan likho
nodes: Image | Env | Layer
captions: build | run | temp
pill: ok | focus
step: 1. Image | Code ka fix Dockerfile aur build mein hai. | focus: 0
step: 2. Env | Config ka fix run ya Compose mein hai. | focus: 1
step: 3. Layer | exec ka edit temporary hai. | focus: 2
:::

Debug ka output aapko batata hai kya galat hai. Fix ko usi container ki layer mein mat chhodna. Naya image banao ya env theek karke naya run karo. Purana container reference ke liye rakh sakte ho jab tak logs padh lo. Phir rm. Team ko sirf itna batana kaafi hai: exit code, OOM flag, aur log ki aakhri useful line. Poora JSON paste mat karo. Usme env secrets ho sakte hain. Sample inspect mein sirf teen fields hain.

Agar aap sure nahi, reproduction chhota rakho. Same image, same env, local pe. Company host pe experiment mat karo. Local exit code match kare to bug image mein hai. Local pe na ho aur sirf unke host pe ho to env ya limit alag hai. Yeh farq debug ko short karta hai. Is course ka Docker yahin khatam hota hai. Agla course Kubernetes hai, jahan pod ek ya zyada containers ka group hai aur node woh machine hai jo pods chalati hai.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Pehle ps -a, phir logs, phir State ki teen fields. 137 aur OOMKilled ko saath padho. Numbers example hain.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

Example output, CI mein nahi chalta:

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

Yeh tab chalta hai jab container running ho. cmdline mein java hona chahiye. sh -c dikhe to ENTRYPOINT shell form hai.

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

Example output, CI mein nahi chalta:

```output
java -jar app.jar
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
line: A container stops because its main process stopped. | Container isliye rukta hai kyunki uska main process ruka.
line: Exit 137 is SIGKILL. OOMKilled tells me if memory did it. | Exit 137 SIGKILL hai. OOMKilled batata hai ki memory ne kiya ya nahi.
line: I read logs before I remove the container. | Main container hatane se pehle logs padhta hoon.
line: Empty logs often mean the app wrote to a file, not to stdout. | Khali logs aksar iska matlab hain ki app ne file mein likha, stdout pe nahi.
line: exec is for a running container, and the edit is temporary. | exec running container ke liye hai, aur edit temporary hai.
line: I report the exit code, the OOM flag, and one log line, not the whole inspect. | Main exit code, OOM flag, aur ek log line report karta hoon, poora inspect nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehle status.** docker ps sirf Up dikhata hai. Jo crash ho chuka hai woh gayab lagta hai. ps -a Exited (1) ya Exited (0) dikhata hai. Naam web ya api confirm karo. Project prefix Compose se aaya hoga. Galat container ke logs padhna common hai jab kai purane Exited pade hon. --filter name=web list chhoti karta hai. Status Created ka matlab start hi nahi hua, command galat ho sakti hai. Dead ya Removal rare hain. Roz ke crash Exited hain.
- **2. Logs.** docker logs --tail 100 web aakhri 100 lines hai. -f follow karta hai. --timestamps har line pe time lagata hai. Driver json-file default hai, host pe files rakhta hai. Bahut logs disk bharti hain. max-size aur max-file options rotation dete hain. Bina rotation ke ek busy container host disk bhar deta hai. Yeh production ki chhoti setting hai. Demo mein --tail kaafi hai. App ko file path pe mat likhwao agar aap docker logs dekhna chahte ho. stdout pe likho.
- **3. Inspect.** docker inspect web lamba JSON hai. Format se sirf State nikaalo. Status, ExitCode, OOMKilled, Error. Error tab bhari hoti hai jab start se pehle fail ho, jaise port bind na ho sake. ExitCode 137 aur OOMKilled false ka matlab koi aur ne SIGKILL bheja, shayad kill -9 ya timeout. OOMKilled true ka matlab memory limit. Limit badhana ya leak dhundhna do alag faisle hain. Pehle heap log dekho. Sirf limit badha dena leak ko chhupa deta hai.
- **4. Stats aur limit.** docker stats --no-stream ek snapshot hai, top ki tarah. MEM USAGE limit ke kareeb ho aur OOMKilled true ho, to limit ya leak. Ek reading se leak prove nahi hota. Do baar dekho, beech mein traffic. Network I/O bhi dikhta hai. Use company dashboard mat kaho. Yeh local counter hai. Production mein metrics alag system hoti hai. Yahan itna hai ki stats inspect ke number ko zinda dikhata hai jab container chal raha ho. Ruka hua container stats mein nahi aata.

## Practice Questions

1. Container exit 0 pe bhi bug kyun ho sakta hai?

:::answer
**Jawab:** Server ko chalte rehna tha aur process khatam ho gayi, error code ke bina.

1. ps -a Exited (0) dikhata hai.
2. Logs mein last line shuru ka print ho sakti hai.
3. Foreground process zinda rehna chahiye.
4. nginx bina daemon off ke aisa karta hai.

**Edges:** Exit 143 stop ke baad normal ho sakta hai. Use bug mat kehna jab aapne stop kiya ho.
:::

2. 137 aur OOMKilled ko kaise padhte ho?

:::answer
**Jawab:** 137 SIGKILL hai. OOMKilled true ho to memory limit ne maara.

1. OOMKilled false ho to koi aur SIGKILL hai.
2. Sirf limit badhana leak chhupa sakta hai.
3. Turant exit aksar OOM nahi hota.
4. Logs aur time saath dekho.

**Edges:** Java start pe memory badhti hai. Bahut chhoti limit start pe hi maar sakti hai.
:::

3. Khali logs ka matlab kya hai?

:::answer
**Jawab:** Process ne stdout ya stderr pe kuch likha hi nahi, ya logging file mein gayi.

1. docker logs dono streams dikhata hai.
2. File appender console pe nahi aata.
3. Rotation ke bina disk bhar sakti hai.
4. --tail aakhri hissa hai.

**Edges:** rm logs bhi mita deta hai. Crash ke baad pehle padho.
:::

4. exec stopped container pe kyun fail hota hai?

:::answer
**Jawab:** exec ko running process chahiye. Ruka container ke andar shell nahi chalti.

1. Pehle ps se Up confirm karo.
2. -it interactive debug ke liye hai.
3. Distroless mein sh nahi hota.
4. exec ka edit agli image mein nahi jaata.

**Edges:** PID 1 agar sh hai to ENTRYPOINT shell form tha.
:::

5. Restarting status pe pehla step kya hai?

:::answer
**Jawab:** Logs padho. Policy ko hata kar ek failure dekho.

1. unless-stopped galat config pe loop banata hai.
2. RestartingCount trend hai.
3. up dubara chalana noise hai.
4. Fix image ya env mein hai.

**Edges:** Kubernetes CrashLoop yahi sawal hai, process kyun exit kar raha hai.
:::

6. Debug ka result team ko kaise batate ho?

:::answer
**Jawab:** Exit code, OOM flag, aur aakhri useful log line. Poora inspect JSON nahi.

1. JSON mein env secret ho sakta hai.
2. Local reproduction same image se karo.
3. Sirf unke host pe ho to env ya limit alag hai.
4. Company crash dump paste mat karo.

**Edges:** Permanent fix nayi image ya naya run hai, andar ki layer nahi.
:::

## Assignment

Ek container jaan bujh kar turant exit karwao, jaise echo hello. ps -a se exit code likho. logs likho. Phir inspect format se Status, ExitCode, aur OOMKilled nikaalo. Alag se ek running container pe exec se PID 1 ki cmdline dekho. Docker na ho to teen exit codes ka matlab likho: 0, 1, aur 137, aur OOMKilled true kab hota hai. Kisi company ke crash log ko file mein mat daalna.

## Q&A

:::qa
Container debug ka order kya hai?
---
ps -a se naam aur exit code. Phir logs --tail. Phir inspect State: Status, ExitCode, OOMKilled, Error. Exec tabhi jab status running ho.

Ruke container pe exec fail hota hai. Galat container ke logs mat padho. Filter se naam chhota karo. rm se pehle logs padh lo, kyunki rm unhe mita deta hai.
:::

:::qa
Exit 137 ka matlab hamesha OOM kyun nahi hai?
---
137 SIGKILL hai, 128 plus 9. OOMKilled true ho to memory cgroup ne maara. False ho to koi aur kill hai, jaise kill -9 ya timeout. docker stop aksar 143 dikhata hai, SIGTERM.

Turant exit OOM kam hota hai. Woh missing file ya galat command hota hai. Time aur logs se farq karo. Limit badhana leak ko chhupa sakta hai.
:::

:::qa
Logs khali hon to kya check karte ho?
---
Kya app ne stdout pe likha, ya file appender use kiya. docker logs dono streams dikhata hai, container ke andar ki file nahi. Console appender chahiye.

Purana crash naye container ke logs mein nahi hota. ps -a se purana ID lo. --tail aur timestamps use karo. Rotation ke bina disk bhar sakti hai.
:::

:::qa
exec se permanent fix kyun nahi hota?
---
exec ka change writable layer mein hai. Naya container nayi image se start hota hai aur woh change nahi laata. Fix Dockerfile, build, ya env mein likho.

exec sirf running pe chalta hai. Distroless mein sh nahi. PID 1 cmdline batati hai exec form tha ya shell form. Shell form signal ko app tak nahi pahunchata.
:::

:::qa
Restart policy debug mein kaise uljhti hai?
---
unless-stopped galat config pe container ko baar baar start karta hai. Logs repeat hote hain. RestartingCount badhta hai. Aap ek saaf failure nahi dekh paate.

Policy hatao ya stop karo, ek baar logs padho, phir image ya env theek karo. Kubernetes CrashLoop yahi sawal hai. Policy health ka replacement nahi hai.
:::

:::qa
Team ko inspect JSON kyun nahi bhejte?
---
Usme env variables ho sakte hain, secrets ke saath. Kaafi hai: exit code, OOMKilled, aur aakhri useful log line.

Local pe same image se reproduce karo. Sirf unke host pe ho to limit ya env alag hai. Company crash dump is assignment mein nahi aata. Permanent fix nayi image hai.
:::


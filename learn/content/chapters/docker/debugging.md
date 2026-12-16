---
title: "Debugging Containers"
slug: debugging
section: docker
description: "Logs, exit code, aur inspect batate hain ki container kyun ruka. OOMKilled memory ki alag nishani hai."
tags: ["docker", "logs", "debug"]
code: none
template: concept
---

## Why it matters

Container turant ruka aur aap `docker rm` kar doge to logs bhi mit jaayenge, aur reason gayab ho jaayega. Interviewer exit `137`, `OOMKilled`, aur `docker exec` kab chalta hai, yeh poochta hai. Asli job mein pehle `ps -a`, phir logs, phir `inspect` ka `State`, aur exec tab jab process ab bhi zinda ho. Restart loop ek hi error baar baar likhta hai aur disk bhi bhar sakta hai. Yeh chapter woh debug order hai, status se lekar fix tak.

## Definition

Container rukta hai jab uska main process rukta hai. English mein isko container exit kehte hain. `docker ps -a` status aur exit code dikhata hai. `docker logs` stdout aur stderr dikhata hai. `docker inspect` ke `State` mein `Status`, `ExitCode`, `OOMKilled`, aur `Error` hote hain. `docker exec` tabhi chalta hai jab container running ho. Ruke hue container mein exec nahi hota.

Chhota example: exit `137` aur `OOMKilled` false ka matlab `SIGKILL` hai, memory limit nahi. `OOMKilled` true ka matlab cgroup ne memory pe maara. Sirf number se story mat banao.

## How it works

### Exit code aur restart

`docker ps` sirf `Up` dikhata hai. Jo crash ho chuka hai woh gayab lagta hai. `ps -a` `Exited (1)` ya `Exited (0)` dikhata hai. Naam confirm karo. Compose project prefix laga sakta hai. Galat container ke logs padhna common hai jab kai purane `Exited` pade hon. `--filter name=web` list chhoti karta hai. Status `Created` ka matlab start hi nahi hua. Roz ka crash `Exited` hai.

Exit code `0` ka matlab process bina error ke khatam hui. Woh tab bhi bug ho sakta hai jab aap chahte the ki server chalta rahe. Exit `1` application error hai. Exit `137` aksar `128` plus `9` hota hai, yaani `SIGKILL`. Exit `143` aksar `128` plus `15` hota hai, `SIGTERM`, jab `docker stop` ne use band kiya aur app ne accept kar liya. `143` hamesha bug nahi. Aapne khud stop kiya hoga. `137` bina stop ke OOM ya `kill -9` ho sakta hai. `OOMKilled` flag ke saath padho. Teen cheezein milakar faisla karo: code, flag, aur logs.

`--restart unless-stopped` useful hai jab process kabhi kabhi mare aur aap use wapas chahte ho. Woh useful nahi jab config galat ho aur process har second marta ho. Tab logs ek hi error baar baar dikhate hain aur disk bhi bhar sakte hain. `docker update --restart no web` policy hata sakta hai taaki aap ek baar fail dekh sako. Fix image ya env mein karo. Purane container ko andar se edit karke chhod dena agli deploy pe mit jaata hai. `State.RestartingCount` kitni baar batata hai. Count badh raha hai to loop hai. Count ek hai to shayad aapne khud restart kiya. Docker ka status `Restarting` hai. Pod ka detail agle course mein hai.

### Logs stdout pe

`docker logs --tail 100 web` aakhri 100 lines hai. `-f` follow karta hai. `--timestamps` time lagata hai. Bahut logs host disk bharti hain, isliye demo mein `--tail` kaafi hai. App ko file path pe mat likhwao agar aap `docker logs` dekhna chahte ho. Stdout pe likho. Stderr bhi logs mein aata hai.

Agar logs khali hain aur container `Exited` hai, process ne kuch print kiye bina exit kiya. Java exception stdout pe aani chahiye. Logging framework file appender use kare to aap khali logs dekhoge. Framework ko console appender do. Yeh bug image ka hai, Docker ka nahi. Aap naya container chala dete ho aur purane ke logs dhoondte ho. Naye naam pe naye logs hain. Crash purane ID pe hai. `ps -a` se ID copy karo. Naam reuse ke baad purana naam nahi milta. `rm` logs bhi mita deta hai. Crash ke baad turant `rm` mat karo. Pehle logs padh lo.

Ek second ka life start command galat hone ka signal hai, OOM ka nahi. Turant exit aksar galat `ENTRYPOINT`, missing jar, ya config file hai. Logs mein exception dikhega.

### Inspect, exec, aur fix kahan likho

`docker inspect web` lamba JSON hai. Format se sirf `State` nikaalo. Limit badhana aur leak dhundhna do alag faisle hain. Pehle log dekho. Sirf limit badha dena leak ko chhupa deta hai. `docker exec -it web sh` andar shell hai. Wahan `ls` aur `env` chal sakte hain. Yeh debug ke liye hai. Is shell mein kiya hua change writable layer mein hai aur agli nayi image pe nahi jaata. Permanent fix Dockerfile ya env mein karo. Script se ek command ho to `-it` hatao, jaise `docker exec web printenv APP_MODE`. Distroless mein `sh` nahi hota. Wahan logs aur inspect hi raaste hain. `cat /proc/1/cmdline` PID 1 dikhata hai. `java -jar` hona chahiye. `/bin/sh -c` dikhe to shell form hai. Signal phir java tak nahi pahunchega.

Debug ka output batata hai kya galat hai. Fix ko usi container ki layer mein mat chhodna. Naya image banao ya env theek karke naya run karo. Team ko exit code, `OOMKilled`, aur log ki aakhri useful line kaafi hai. Poora JSON paste mat karo. Usme env secrets ho sakte hain. Sample inspect mein sirf teen fields hain. Local exit code match kare to bug image mein hai. Sirf ek host pe ho to env ya limit alag hai. Yeh page Docker start nahi karta. Numbers example hain.

| | `docker logs` | `docker inspect` |
| --- | --- | --- |
| Kya hai | Stdout aur stderr ki lines | `State` object: status, exit, OOM |
| Syntax | `docker logs --tail 100 web` | `docker inspect web --format` State fields |
| Kab use karo | App ne kya print kiya | Code `137` memory tha ya `SIGKILL` |
| Speed ya memory | `--tail` disk ki puri file nahi kholta | Ek JSON read, process start nahi karta |
| Common pitfall | Khali logs ko Docker ki galti samajhna | Sirf exit code padh kar OOM maan lena |

Pehle logs padho, phir `inspect` ka `OOMKilled`, kyunki code `137` akela memory prove nahi karta.

## Example

Pehle `ps -a`, phir logs, phir `State` ki teen fields. `137` aur `OOMKilled` ko saath padho. Numbers example hain. Neeche ka text example output hai, live server nahi.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

Neeche ka text example output hai, live server nahi.

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

Yeh tab chalta hai jab container running ho. `cmdline` mein `java` hona chahiye. `sh -c` dikhe to `ENTRYPOINT` shell form hai. Neeche ka text example output hai, live server nahi.

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

Neeche ka text example output hai, live server nahi.

```output
java -jar app.jar
```

Pehla block exited status, ek exception, aur `oom=false` dikhata hai. Doosra PID 1 dikhata hai. Yeh page container nahi chala rahi.

Khud try karo. Exit `137` aur `OOMKilled` false ka matlab kya hai, aur ruke container pe `exec` kyun fail hota hai?

:::answer
`137` `SIGKILL` hai. `OOMKilled` false ka matlab memory limit ne nahi maara. Koi aur kill ho sakta hai, ya stop timeout. `docker exec` sirf running container pe chalta hai. Ruke hue pe logs aur `inspect` padho. `rm` se pehle logs save karo.
:::

## Common mistakes

- Crash ke turant baad `docker rm` kar dena. Logs us container ke saath mit jaate hain. Pehle `--tail` padho.
- Exit `137` ko hamesha OOM samajhna. `OOMKilled` false ho to memory limit ne nahi maara. Flag ke saath padho.
- Exit `143` ko bug samajhna. Woh aksar `docker stop` ka `SIGTERM` hai jab app ne use accept kar liya.
- Khali `docker logs` ko Docker ki galti samajhna. App ne stdout pe likha hi nahi, ya file appender use kiya.
- `docker exec` se andar fix karke chhod dena. Woh writable layer hai. Agli image pe nahi jaata. Dockerfile ya env theek karo.

## Summary

- **Order.** `ps -a`, phir logs, phir `State`. Exec tab jab container ab bhi `Up` ho.
- **Codes.** `0` saaf khatam hai. `1` app error hai. `137` `SIGKILL` hai. `143` aksar stop hai.
- **OOM.** `OOMKilled` true memory limit hai. False ke saath `137` doosra kill hai. Sirf number kaafi nahi.
- **Logs.** Stdout aur stderr yahan aate hain. `rm` unhe mita deta hai. File appender `docker logs` ko khali chhod deta hai.
- **Fix.** Exec ka change layer mein rehta hai. Naya image ya naya env naya run maangta hai.

Agle course Kubernetes mein aap pod aur node padhoge. Pod containers ka group hai. Node woh machine hai jo pods chalati hai.

## Practice

1. Container `Exited (0)` hai aur aap chahte the ki server chalta rahe. Yeh success kyun nahi?

:::answer
Exit `0` ka matlab main process bina error code ke khatam hui. Server ko foreground mein rehna chahiye tha. Echo karke khatam hone wali command bhi `0` de sakti hai. `docker logs` dekho kya print hua. `ps` use chhupa deta hai. `ps -a` status dikhata hai. Nayi image tab chahiye jab start command galat ho. `docker start` purana container hai, naya command nahi.
:::

2. Restart count har second badh raha hai. Pehla rukna kya hai?

:::answer
Policy process ko wapas la rahi hai aur woh phir mar raha hai. `docker update --restart no` ya `docker stop` se loop roko. Phir `docker logs --tail 100` padho. Ek hi error baar baar config ya command ki galti hai. Andar shell se edit mat chhodna. Image ya env theek karke naya run karo. Count ek ho to shayad aapne khud restart kiya. Badhta count loop hai.
:::

## Interview Q&A

:::qa
Container kyun rukta hai, aur pehla command kya hai?
---
Container tab tak zinda rehta hai jab tak uska main process zinda hai. Process khatam ho to status `Exited` ho jaata hai. `docker ps` use chhupa deta hai. Pehla command `docker ps -a` hai, exit code ke saath.

Phir `docker logs --tail` padho. Phir `inspect` se `ExitCode` aur `OOMKilled` lo. `docker exec` tabhi chalta hai jab status `Up` ho. Ruke hue container pe exec fail hota hai. `rm` se pehle logs padh lo.
:::

:::qa
Exit `137` aur `OOMKilled` ka farq kya hai?
---
Exit `137` `128` plus `9` hai, yaani `SIGKILL`. `OOMKilled` true ka matlab cgroup ne memory limit pe maara. `OOMKilled` false ka matlab koi aur ne kill bheja, jaise `kill -9` ya stop ke baad ka timeout.

Sirf number se OOM mat kaho. Limit badhana aur leak dhundhna alag faisle hain. Pehle log dekho. Turant exit aksar missing jar ya galat command hai, memory nahi. `FinishedAt` start ke ek second baad ho to classpath dekho.
:::

:::qa
Logs khali kyun hote hain?
---
`docker logs` stdout aur stderr dikhata hai. App ne kuch print kiye bina exit kiya ho to lines nahi milti. Logging framework file pe likhe to bhi khali dikhega. Console appender do.

Naye container ke naam pe purana crash nahi hota. `ps -a` se purani ID lo. `rm` logs mita deta hai. `--tail 100` puri file nahi kholta. Bahut logs host disk bharti hain. Rotation `max-size` se aati hai.
:::

:::qa
`docker exec` permanent fix kyun nahi hai?
---
Exec ek extra process hai, main process nahi. Shell mein ki gayi file change writable layer mein rehti hai. Nayi image us change ko nahi leti. Agli deploy purani layer chhod deti hai.

PID 1 `java -jar` hona chahiye. `/bin/sh -c` shell form dikhata hai. Permanent fix Dockerfile ya env mein likho, phir naya run. Distroless mein `sh` nahi hota. Wahan logs aur `inspect` kaafi hain. Poora JSON share mat karo. Usme secret ho sakta hai.
:::

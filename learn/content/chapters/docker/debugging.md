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

Agar koi container turant crash ho jaaye aur aap bina soche `docker rm` chala dein, to uske saath logs bhi delete ho jaate hain aur failure ki wajah gayab ho jaati hai. Interviews mein exit code `137`, `OOMKilled`, aur `docker exec` kab chalta hai, yeh pucha jaata hai. Asli job mein debugging ka ek clear order hota hai: pehle `ps -a`, phir `logs`, phir `inspect` ka `State`, aur `docker exec` sirf tab jab container ab bhi chal raha ho. Yaad rakhein ki restart loop ek hi error baar-baar likh kar disk bhar sakta hai. Is chapter mein hum isi debug order ko samjhenge—status check se lekar permanent fix tak.

## Definition

Container tab rukta hai jab uska main process exit ho jaata hai. English mein isko container exit kehte hain. `docker ps -a` status aur exit code dikhata hai, `docker logs` stdout aur stderr dikhata hai, aur `docker inspect` ke `State` mein `Status`, `ExitCode`, `OOMKilled`, aur `Error` milte hain. `docker exec` sirf chalte hue container par kaam karta hai; ruke hue container par yeh fail ho jaata hai.

Ek chhota example dekhein: exit code `137` ke saath `OOMKilled: false` ka matlab hai ki process ko memory limit ne nahi balki `SIGKILL` ne maara, jabki `OOMKilled: true` ka matlab cgroup ne memory zyada hone par kill kiya. Kabhi bhi sirf number dekh kar kahani mat banaiye.

## How it works

### Exit code aur restart loop

`docker ps` sirf `Up` containers dikhata hai, isliye crash hua container gayab lagta hai; `docker ps -a` chalane par `Exited (1)` ya `Exited (0)` dikhta hai. Sahi container naam confirm karne ke liye `--filter name=web` use karein, khaaskar jab Compose project prefix lagaye ya purane `Exited` containers pade hon (`Created` status ka matlab container kabhi start hi nahi hua).

Exit code `0` ka matlab process bina error ke khatam hua, jo tab bhi bug ho sakta hai jab aap server ko foreground mein chalte dekhna chahte the. Exit `1` application error hai, `137` (`128 + 9`) `SIGKILL` hai, aur `143` (`128 + 15`) `SIGTERM` hai—jo aksar tab aata hai jab `docker stop` ne container ko cleanly band kiya ho. Agar aapne stop nahi kiya aur `137` aaya, to `OOMKilled` flag aur logs ko saath padh kar faisla karein ki yeh OOM tha ya `kill -9`.

`--restart unless-stopped` kabhi-kabaar hone wale crashes ke liye achha hai, lekin agar galat config ki wajah se process har second mar raha ho to yeh disk bhar deta hai. Aise loop ko rokne ke liye `docker update --restart no web` chalayein aur `State.RestartingCount` dekhein (badhta count loop batata hai, jabki `1` aapka apna restart ho sakta hai). Fix hamesha Dockerfile ya env mein karein, chalte container ke andar edit karke mat chhodein.

### Logs stdout par hone chahiye

`docker logs --tail 100 web` aakhri 100 lines dikhata hai taaki terminal na bhare (`-f` live follow karta hai aur `--timestamps` time jodta hai). Apne app ke logs container ki file ke bajay stdout aur stderr par likhwayein taaki `docker logs` unhe dikha sake.

Agar container `Exited` hai aur logs khali hain, to ya to process kuch print kiye bina band ho gaya ya logging framework file appender use kar raha hai (console appender lagayein—yeh image ki galti hai, Docker ki nahi). Crash ke baad purane container ki ID `ps -a` se dekhein aur turant `docker rm` na chalayein warna logs bhi mit jaayenge. Ek second mein hone wala crash aksar galat `ENTRYPOINT`, missing jar, ya missing config file ki exception dikhata hai.

### Inspect, exec, aur permanent fix

`docker inspect web` ek lamba JSON deta hai, isliye `--format` se sirf `State` nikaalein. Memory limit badhane se pehle logs padhein, warna aap memory leak ko chhupa denge. Chalte container ke andar `docker exec -it web sh` se shell khol kar `ls`, `env`, ya `cat /proc/1/cmdline` check kar sakte hain (taaki confirm ho ki PID 1 `java -jar` hai, `/bin/sh -c` shell form nahi; distroless images mein `sh` nahi hota to wahan logs aur `inspect` hi raaste hain).

Dhyan rahe ki `docker exec` mein kiya gaya koi bhi change sirf us container ki writable layer mein rehta hai aur agli image mein nahi jaata. Isliye `exec` ko sirf debugging ke liye rakhein, permanent fix Dockerfile ya env mein likhein, aur team ko poora JSON (jisme secrets ho sakte hain) bhejne ke bajay sirf exit code, `OOMKilled`, aur kaam ki log line share karein (yeh page Docker start nahi karta).

| | `docker logs` | `docker inspect` |
| --- | --- | --- |
| Kya hai | Stdout aur stderr ki lines | `State` object: status, exit, OOM |
| Syntax | `docker logs --tail 100 web` | `docker inspect web --format` State fields |
| Kab use karo | App ne kya print kiya | Code `137` memory tha ya `SIGKILL` |
| Speed ya memory | `--tail` disk ki puri file nahi kholta | Ek JSON read, process start nahi karta |
| Common pitfall | Khali logs ko Docker ki galti samajhna | Sirf exit code padh kar OOM maan lena |

Pehle logs padho, phir `inspect` ka `OOMKilled`, kyunki code `137` akela memory prove nahi karta.

## Example

Pehle `ps -a`, phir logs, phir `State` ki teen fields. `137` aur `OOMKilled` ko saath padho. Numbers example hain.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

Yeh tab chalta hai jab container running ho. `cmdline` mein `java` hona chahiye. `sh -c` dikhe to `ENTRYPOINT` shell form hai. 

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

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

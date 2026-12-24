---
title: "Dockerfile Practices"
slug: dockerfile-practices
section: docker
description: "Dockerfile image banata hai: pinned FROM, COPY, non-root USER, aur exec-form ENTRYPOINT."
tags: ["docker", "dockerfile", "build"]
code: none
template: concept
---

## Why it matters

Agar Dockerfile na ho to image sirf ek laptop par rehti hai, aur team ka koi doosra member use dubara build nahi kar sakta. Interviews mein pinned `FROM`, non-root `USER`, aur exec form ke baare mein pucha jaata hai. Asli job mein code review ke dauran teen cheezein check hoti hain: base image `latest` to nahi hai, process root par to nahi chal raha, aur start command shell form mein to nahi hai. Dhyan rahe ki build success hone ka matlab sirf image banna hai, container chalna nahi. Is chapter mein hum Dockerfile ka roz ka structure samjhenge—pinned base image se lekar start command tak.

## Definition

Dockerfile ek plain-text file hai jisse `docker build` image banata hai, aur uski har instruction image mein ek step jodti hai. English mein isko Dockerfile kehte hain. `FROM` base image choose karti hai, aur bina `FROM` ke build start nahi ho sakti kyunki baaki saari instructions usi base ke upar chalti hain. `COPY` build context se files laata hai, `RUN` build time par command chala kar nayi layer banata hai, `USER` runtime user set karta hai, aur `ENTRYPOINT` ya `CMD` start command define karta hai.

Ek chhota example dekhein: `FROM eclipse-temurin:21-jre` Java 21 ka runtime choose karta hai, compiler nahi. Dockerfile sirf image banati hai, jabki container baad mein `docker run` se banta hai.

## How it works

### FROM, context, aur COPY

`eclipse-temurin:21-jre` ek Java 21 runtime image hai. Poore JDK mein compiler aur extra tools hote hain jinki final image mein aksar zaroorat nahi hoti, kyunki `javac` size badhata hai aur aise tools chhod deta hai jo attack mein kaam aa sakte hain. `latest` tag use karne par aaj aur kal alag base image aa sakti hai bina aapke code badle. Halanki `21-jre` bhi ek tag hai jo move ho sakta hai, lekin iska purpose clear hai; production mein digest sabse tight pin hota hai, aur is lesson ke liye pinned tag kaafi hai. Jab tak aapne chhoti base image test na ki ho, Debian-based Temurin hi rakhein taaki compatibility na toote.

`docker build -t demo-api:1 .` ke aakhir mein jo dot hai woh build context—yani current folder—hai. Docker us folder ka snapshot builder ko bhejta hai, isliye context ke bahar ki file `COPY` nahi ho sakti aur `/home/dev` jaisa absolute path image ko ek machine se baandh deta hai. `.dockerignore` file context ko chhota rakhti hai: `.git`, purani jars, aur `.env` ko ignore karein (warna `.env` ka secret layer ya build log mein aa sakta hai). Dhyan rakhein ki `.dockerignore` ka syntax gitignore jaisa hai par yeh Git ki file nahi hai, aur jis `app.jar` ko `COPY` karna hai use ignore mat karein—`no such file` error aksar galat context ya galat ignore rule ki wajah se aata hai.

`COPY app.jar app.jar` context ki file ko `WORKDIR` mein copy karta hai. `ADD` URL fetch kar sakta hai ya tar archive khol sakta hai, lekin roz ke kaam mein `COPY` use karein taaki koi surprise extraction na ho. `WORKDIR /app` baad ki lines ko us folder mein rakhta hai, jisse absolute paths likhne ki galti se bacha jaata hai. `RUN` build time par chalta hai aur har `RUN` nayi layer banata hai, isliye package install aur cleanup ko ek hi `RUN` mein `&&` se jodein kyunki baad ke `RUN` mein delete karne se purani layer ka data nahi mit-ta (Layers and Cache chapter mein hum isko detail mein dekhenge). Yahan rule yeh hai ki jo kam badalta hai use pehle likhein.

`ENV APP_MODE=demo` image mein ek default variable store karta hai jise `docker run -e` se override kiya ja sakta hai. Password ko kabhi `ENV` mein mat rakhein kyunki `docker history` use dikha sakta hai aur build log save ho sakta hai; examples mein sirf `demo` jaisa word rakhein aur asli token runtime par pass karein.

### USER ka order

Agar aap `USER` nahi likhte, to process root bankar start hota hai. Jab user namespace on ho to container ka root host root nahi hota, lekin kai default setups mein container root ke paas host par bhi kaafi power hoti hai. Simple rule yeh hai ki ek alag app user banayein: `useradd --uid 10001 appuser` image mein user banata hai (naam ke saath user banana behtar hai kyunki kuch apps sirf UID se naam dhoondhne par fail ho jaate hain), aur `chown` se `/app` ki ownership dein taaki non-root process jar padh sake.

Jab tak upar `USER` na aa jaaye, har `RUN` root se chalti hai—isliye pehle `COPY` aur `chown` karein, phir `USER`, aur phir `ENTRYPOINT`. Agar `USER` ke baad koi `RUN` likhenge to woh non-root user se chalegi aur package install fail ho sakta hai. Port `80` ya `443` bind karne ke liye root chahiye ho sakta hai, isliye apne app ko `8080` par listen karwayein aur official nginx ke root default ko har app par copy mat karein (sample UID `10001` sirf ek demo value hai).

`EXPOSE 8080` sirf documentation hai aur host par port nahi kholta; port publish `docker run -p` se hota hai. Build success hone par image banti hai, aur container tab chalta hai jab aap `docker run --rm -p 8080:8080 demo-api:1` chalayein. Is sample ke paas `app.jar` nahi hai, isliye jab tak aap file nahi rakhenge asli build `COPY` par fail hogi (yeh page build nahi chalata).

### Exec form signal kyun bachata hai

`ENTRYPOINT ["java", "-jar", "app.jar"]` exec form hai, jo Java ko seedha PID 1 banata hai taaki `docker stop` ka `SIGTERM` signal seedha app ko mile. Iske mukable shell form `ENTRYPOINT java -jar app.jar` shell ko PID 1 aur Java ko uska child bana deta hai; agar shell signal forward na kare to `docker stop` lagbhag 10 second baad `SIGKILL` bhej deta hai aur app ko saaf band hone ka mauka nahi milta. Isliye hamesha JSON array likhein—`CMD` bhi exec form mein ho sakta hai, jahan `ENTRYPOINT` fixed command hai aur `CMD` default arguments hain jinhe `docker run` ke end par override kiya ja sakta hai.

`nginx` ko foreground mein rakhna padta hai warna woh background mein chala jaata hai aur container exit ho jaata hai, jabki `java -jar` pehle se foreground mein chalta hai. Logs ko container ke andar file mein likhne ke bajay stdout par bhejein taaki `docker logs` unhe dikha sake. Dockerfile ko Git mein rakhein, image ko nahi—`docker save` ki tar file transfer ke liye hoti hai, source of truth ke liye nahi kyunki usme diff nahi dikhta.

| | Shell form | Exec form |
| --- | --- | --- |
| Kya hai | Command string, shell beech mein | JSON array, app seedha start |
| Syntax | `ENTRYPOINT java -jar app.jar` | `ENTRYPOINT ["java", "-jar", "app.jar"]` |
| Kab use karo | Shell features, jaise pipe, sach mein chahiye | App ko PID 1 banana ho |
| Speed ya memory | Extra shell process | Ek process, signal seedha |
| Common pitfall | `SIGTERM` child tak na pahunche, phir `SIGKILL` | JSON mein comma ya quote toot jaaye |

Exec form choose karo jab app ko stop signal chahiye, kyunki shell beech mein signal kha sakta hai aur process saaf band nahi hota.

## Example

Yeh ek stage ki image hai. `app.jar` aapko khud rakhna hoga, warna `COPY` fail hogi. UID `10001` demo hai. Secret is file mein nahi hai.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser && chown -R appuser:appuser /app
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Dot context hai. `-t` naam deta hai.

```bash build-api.sh
docker build -t demo-api:1 .
```

```output
Successfully tagged demo-api:1
```

Tag line ka matlab image ka naam ban gaya. Container is line se start nahi hota. Yeh page build nahi karti.

Khud try karo. `USER` ko `useradd` se pehle kyun nahi rakhte, aur shell form stop ko kaise kharab karti hai?

:::answer
`USER` ke baad `RUN` us user se chalti hai, isliye `useradd` fail ho sakta hai. Pehle root se user banao aur `chown` karo. Shell form shell ko PID 1 banati hai. `SIGTERM` app tak na pahunche to stop baad mein `SIGKILL` kar deta hai.
:::

## Common mistakes

- `FROM latest` chhod dena. Aaj ki base aur kal ki base alag ho sakti hain, bina aapke code change ke.
- `USER` ko install se pehle likhna. Uske baad ki `RUN` non-root se chalti hai aur package fail ho sakta hai.
- Shell form se app start karna. Stop signal child tak nahi pahunchta, aur process `SIGKILL` se marti hai.
- `.env` ko context mein chhod dena. Secret layer ya build log mein ja sakta hai. `.dockerignore` use bahar rakhta hai.
- Build success ko running container samajhna. `EXPOSE` port publish nahi karta. `docker run -p` alag step hai.

## Summary

- **FROM.** Base choose karti hai. Tag pin karo. Final image mein JRE rakho, compiler nahi.
- **Context.** `docker build` sirf folder ka snapshot leta hai. `.dockerignore` `.git` aur `.env` bahar rakhta hai.
- **USER.** Non-root user `chown` ke baad aata hai. App `8080` sunti hai, kyunki `80` aksar root maangta hai.
- **Exec form.** JSON array app ko PID 1 banata hai, isliye `SIGTERM` seedha us tak jaata hai.
- **Build.** Image banata hai. Container `docker run` se banta hai. `EXPOSE` publish nahi karta.

Agle chapter Layers and Cache mein aap layer order aur `CACHED` padhoge.

## Practice

1. `COPY` context ke bahar ki file kyun nahi leta?

:::answer
`docker build` sirf context folder ka snapshot bhejta hai, aksar command ke aakhir ka dot. `COPY` uske andar se padhti hai. `.dockerignore` `.git` aur `.env` ko bahar rakhta hai taaki context chhota rahe aur secret na chhupe. Jis jar ko `COPY` karna hai use ignore mat karo. `no such file` aksar yahi galti hai. Host ka absolute path image ko ek machine se baandh deta hai.
:::

2. Build success ke baad browser khali kyun reh sakta hai?

:::answer
Build image banata hai. Container `docker run` se banta hai. `EXPOSE 8080` sirf document hai. Host port `-p` kholta hai. Bina `-p` ke laptop ka port nahi khulta. Sample mein `app.jar` tab tak nahi hai jab tak aap file na rakho, isliye `COPY` fail bhi ho sakti hai. Tag line ka matlab naam ban gaya, process start nahi hua.
:::

## Interview Q&A

:::qa
Dockerfile ki har instruction ka kaam kya hai?
---
`FROM` base choose karti hai. `WORKDIR` folder set karta hai. `COPY` context se file lata hai. `RUN` build time command hai. `ENV` default variable hai, secret nahi. `EXPOSE` document hai, publish nahi. `USER` runtime user hai. `ENTRYPOINT` ya `CMD` start command hai.

Bina `FROM` ke build nahi hoti. Build ke baad `docker run` alag hai. Image file se banti hai. Container instance hai.
:::

:::qa
Root user se app kyun nahi chalani?
---
Default `USER` root hota hai. Kai setups mein container root host pe bhi strong hota hai. Alag uid banao, `chown` karo, phir `USER` likho. `USER` ke baad `RUN` us user se chalti hai, isliye install pehle karo.

Port `8080` non-root sun sakta hai. Port `80` aksar root maangta hai, isliye nginx wala default har app pe mat utaaro. Sample uid `10001` demo hai.
:::

:::qa
Exec form kya bachata hai?
---
JSON array app ko PID 1 banata hai. `docker stop` ka `SIGTERM` seedha app tak jaata hai. Shell form `sh` ko PID 1 banata hai. Signal child tak na pahunche to stop baad mein `SIGKILL` kar deta hai aur app saaf band nahi hota.

`ENTRYPOINT` fixed command hai. `CMD` default args hain, jo run ke end pe override ho sakte hain. Java `-jar` pehle se foreground hai.
:::

:::qa
Secret Dockerfile mein kahan leak hota hai?
---
`COPY` se `.env` context mein aa jaaye to layer use rakh leti hai. `RUN` ke andar echo bhi layer mein reh jaata hai, agli line delete kar de tab bhi. `ENV` `docker history` mein dikh sakta hai. Build log save ho sakta hai.

`.dockerignore` pehli rok hai. Runtime `-e` doosri hai. Demo value sirf `demo` shabd ho. Token file mein mat likho.
:::

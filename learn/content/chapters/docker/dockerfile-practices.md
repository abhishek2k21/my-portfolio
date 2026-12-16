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

Dockerfile ke bina image sirf ek laptop pe rehti hai, aur doosra insaan use dobara nahi bana sakta. Interviewer pinned `FROM`, non-root `USER`, aur exec form poochta hai. Asli job mein review teen sawal se hoti hai: base `latest` to nahi, process root to nahi, start command shell form to nahi. Build success ka matlab container chal raha hai, yeh nahi. Yeh chapter us file ka roz ka shape hai, pinned base se lekar start command tak.

## Definition

Dockerfile ek text file hai jisse `docker build` image banata hai. Har instruction image mein ek step jodti hai. English mein isko Dockerfile kehte hain. `FROM` base image choose karti hai. Bina `FROM` ke build start nahi hoti, kyunki baaki instructions us base ke upar chalti hain. `COPY` build context se file lata hai. `RUN` build time pe command chala kar layer banata hai. `USER` runtime user hai. `ENTRYPOINT` ya `CMD` start command hai.

Chhota example: `FROM eclipse-temurin:21-jre` Java 21 ka runtime choose karta hai, compiler nahi. File image banati hai. Container `docker run` se alag banta hai.

## How it works

### FROM, context, aur COPY

`eclipse-temurin:21-jre` Java 21 runtime hai. JDK mein compiler aur extra tools hote hain. Final image mein `javac` aksar nahi chahiye, kyunki woh size badhata hai aur attack mein kaam aane wale tools rakhta hai. `latest` aaj aur kal alag base le sakta hai, bina aapke code change ke. `21-jre` bhi tag hai aur move ho sakta hai, lekin purpose clear hai. Production mein digest tight hota hai. Is lesson mein pinned tag kaafi hai. Jab tak aapne test na kiya ho, debian-based Temurin theek hai. Chhoti image ke chakkar mein compatibility mat todo.

`docker build -t demo-api:1 .` ka aakhri dot context hai, current folder. Docker us folder ka snapshot build ko bhejta hai. Context ke bahar ki file `COPY` nahi hoti. Isliye `/home/dev` ka absolute path image ko ek machine se baandh deta hai. `.dockerignore` context chhota rakhta hai. `.git`, purani jars, aur `.env` ko ignore karo. `.env` isliye, kyunki secret build log mein aa sakta hai. Ignore file ka syntax gitignore jaisa hai, lekin woh Git ki file nahi. Dono ko alag rakho. `app.jar` ko ignore mat karo agar `COPY` usi ka hai. Error `no such file` aksar galat context ya ignore rule hota hai.

`COPY app.jar app.jar` context ki file ko `WORKDIR` mein rakhta hai. `ADD` URL ya tar bhi khol sakta hai. Roz ke kaam mein `COPY` likho, taaki koi surprise extract na ho. `WORKDIR /app` baad ki lines ko us folder mein rakhta hai. Bina `WORKDIR` ke absolute paths likhne padte hain aur galti hoti hai. `RUN` build time pe chalti hai, container start pe nahi. Har `RUN` nayi layer hai. Package install aur cleanup ko ek hi `RUN` mein `&&` se jodo. Alag `RUN` mein delete purani layer ka data nahi mitati. Layers and Cache chapter is reason ko kholega. Yahan order itna hai: jo kam badalta hai use pehle likho.

`ENV APP_MODE=demo` image mein default rakhta hai. `docker run -e` use override kar sakta hai. Password ko `ENV` mat banao. `docker history` use dikha sakta hai, aur build log save ho sakta hai. Demo word theek hai. Asli token runtime pe aayega.

### USER ka order

Agar `USER` na likho, process root bankar start hota hai. Container ke andar root host root nahi hota jab user namespace ho, lekin kai default setups mein container root host pe bhi strong hota hai. Simple rule: alag app user banao. `useradd --uid 10001 appuser` image mein user banata hai. Naam ke saath user clear hai, kyunki kuch apps sirf number pe naam dhoondh kar fail ho jaate hain. `chown /app` isliye hai taaki non-root process jar padh sake.

`RUN` root se chalti hai jab tak `USER` usse pehle na aa jaaye. Pehle `COPY` aur `chown`, phir `USER`, phir `ENTRYPOINT`. `USER` ke baad ki `RUN` us user se chalti hai aur install fail ho sakti hai. Order matter karta hai. Port `80` ya `443` bind karne ke liye root chahiye ho sakta hai. App ko `8080` pe sunao. Official nginx aksar root se start hota hai taaki woh `80` bind kar sake. Use copy karke har app ko root mat banao. Sample uid `10001` demo hai, kisi account ka id nahi.

`EXPOSE 8080` document hai. Woh host port nahi kholta. Publish `docker run -p` se hota hai. Build success image banata hai. Container tab banta hai jab aap `docker run --rm -p 8080:8080 demo-api:1` chalao. Sample ke paas jar nahi hai, isliye asli build `COPY` pe tab tak fail hogi jab tak aap file na banao. File ka shape phir bhi sahi hai. Yeh page build nahi chalata.

### Exec form signal kyun bachata hai

`ENTRYPOINT ["java", "-jar", "app.jar"]` exec form hai. Java PID 1 banta hai. `docker stop` ka `SIGTERM` usi process ko jaata hai. Shell form `ENTRYPOINT java -jar app.jar` shell ko PID 1 bana deta hai aur java uska child hota hai. Shell signal forward na kare to stop lagbhag 10 second baad `SIGKILL` bhej deta hai. App ko saaf band hone ka mauka nahi milta. Isliye JSON array likho. `CMD` bhi exec form mein ho sakta hai. `ENTRYPOINT` fixed command hai. `CMD` default arguments hain, jo `docker run` ke end pe override ho sakte hain.

`nginx` ko foreground chahiye, warna woh background mein chala jaata hai aur container exit ho jaata hai. Java `-jar` pehle se foreground hai. Logs stdout pe honi chahiye, file mein nahi, taaki `docker logs` unhe dikha sake. File log container ke andar atak jaata hai jab tak volume na ho. Dockerfile ko git mein rakho. Image ko git mein mat rakho. `docker save` ki tar transfer ke liye hoti hai, source of truth nahi, kyunki diff nahi dikhta.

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

Dot context hai. `-t` naam deta hai. Neeche ka text example output hai, live server nahi.

```bash build-api.sh
docker build -t demo-api:1 .
```

Neeche ka text example output hai, live server nahi.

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

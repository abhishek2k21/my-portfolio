---
title: "Multi-stage Builds"
slug: multi-stage
section: docker
description: "Build stage mein JDK rehta hai. Final stage sirf jar aur JRE copy karti hai, compiler nahi."
tags: ["docker", "multi-stage", "dockerfile"]
code: none
template: concept
---

## Why it matters

JDK wali single image compiler, source, aur Maven cache ko production container mein chhod deti hai, isliye size badhti hai aur extra tools reh jaate hain. Interviewer do `FROM` aur `COPY --from` poochta hai. Asli job mein build stage compile karti hai aur final stage sirf jar chalati hai. `docker history` final pe `mvn` nahi dikhna chahiye, kyunki compiler runtime pe nahi chahiye. Yeh chapter woh do alag image stacks hai.

## Definition

Multi-stage Dockerfile mein ek se zyada `FROM` hote hain. English mein isko multi-stage build kehte hain. Pehla stage build karta hai. Usme JDK, Maven, aur source ho sakte hain. Aakhri `FROM` nayi image shuru karta hai, aksar sirf JRE. `COPY --from=build` purane stage se sirf jar nikalta hai. Jo aap copy nahi karte, woh final image mein nahi jaata. Stage ka naam `AS build` se milta hai.

Chhota example: pehla `FROM eclipse-temurin:21-jdk AS build`, doosra `FROM eclipse-temurin:21-jre`, phir `COPY --from=build /src/target/app.jar app.jar`. Doosra `FROM` pehle ke upar stack nahi hai. Woh naya stack hai.

## How it works

### Do FROM, do images

`FROM eclipse-temurin:21-jdk AS build` pehli image hai. Uske baad ki `COPY` aur `RUN` isi stage mein hain, jab tak agla `FROM` na aa jaaye. Dusra `FROM eclipse-temurin:21-jre` nayi khaali image hai. Purani stage ki files apne aap nahi aati. Sirf `COPY --from` unhe laata hai. Log bhool kar sochte hain doosra `FROM` pehle ke upar layers jodta hai. Nahi. History mein Maven final image pe nahi dikhna chahiye. Agar dikhe, to aapne use final stage mein install kar diya, ya galat stage copy ki.

`docker build --target build` sirf build stage tak rukta hai. Debug ke liye yeh useful hai jab aap dekhna chahte ho jar bani ya nahi. Final tag `--target` ke bina aakhri stage hai. `--target build` ko production tag mat do. Warna aap JDK wali badi image chala doge. Tag `demo-api:1` sirf final pe lagao. Build stage ka tag alag rakho agar debug chahiye, jaise `demo-api:build`. Bina naam ke stage number use ho sakta hai, `0` pehla. Naam padhne mein saaf hai.

`COPY --from=build /src/target/app.jar app.jar` build stage ke output se final `/app` mein jar lata hai. Path galat ho to build fail, no such file. Maven ka default output tabhi `app.jar` hai jab artifact name `app` ho. Apne `pom` ke `finalName` ko dekho. Source tree, tests, aur `.m2` cache copy mat karo. Fat jar ek file hai. Thin jar alag libs maangta hai. Sample fat jar maanta hai. `COPY --from=build /src /app` poora source le aayega. Sirf jar ka path likho.

### Cache stage ke andar bhi hai

Multi-stage cache ko khatam nahi karta. Build stage ke andar wahi order hai: pehle `pom.xml`, phir dependency goal, phir source. Source edit Maven download ko nahi chalti. Final stage ki `COPY --from` tab tut-ti hai jab jar badle, jo sahi hai. Agar aap build stage mein `COPY . .` pehle kar dete ho, to har edit poori dependency layer todti hai. Multi-stage us galti ko nahi bachata. Dono ideas saath chahiye: stage se tools hatao, aur stage ke andar cache order rakho.

Aakhri stage build stage pe depend karti hai, isliye jar ke baad hi copy hoti hai. Final image tabhi start hoti hai jab build stage ka output maujood ho. Fail build stage pe ho to final `COPY` tak pahunchta hi nahi. Interview mein parallel ko magic mat banao. Dependency graph bolo.

Final stage mein `useradd` aur `chown` tab chalte hain jab jar aa chuki ho. `USER appuser` uske baad. Build stage root reh sakta hai, kyunki woh sirf compile karta hai aur run nahi hota. Final stage non-root hona chahiye. `mvnw` project ke andar pinned wrapper hai to seedha hai. Internet se script kheench kar Maven lena alag risk hai. Sample wrapper use karta hai. `EXPOSE 8080` document hai. `ENTRYPOINT` exec form hai, taaki Java PID 1 bane.

### Kya copy na karo

Build stage tests chala sakti hai. Final image mein test classes ka koi kaam nahi. Unhe copy mat karo. Sample `-DskipTests` dikhata hai taaki shape chhoti rahe. Yeh production pipeline ka rule nahi. Interview mein bolo tests chalte hain, lekin final artifact mein nahi jaate. Artifact woh hai jo aap chalate ho. `.m2` folder Maven ki downloaded jars hai. Woh build stage ke cache ke liye useful hai aur final ke liye nahi. Use `COPY` mat karo. Galat copy se image bina extra feature ke bahut badi ho jaati hai. History mein badi layer ka reason yahi hota hai.

Private repo ka password `ARG` se Dockerfile mein likhna history mein chhod sakta hai. Sample public dependencies maanta hai. Token file mein mat likho. Final stage ka `ENV` sirf `APP_MODE` jaisa non-secret ho. Runtime password `docker run -e` se aaye. Multi-stage is rule ko automatically nahi bachata. Aap final stage mein galat `ENV` likh sakte ho. Review mein final stage alag se padho. Dono stages do images hain.

`docker history demo-api:1` final layers dikhata hai. Aapko `COPY app.jar` aur `USER` dikhna chahiye, `mvn` nahi. Size zero nahi hogi. JRE khud badi hoti hai. Exact megabyte kisi team ka metric nahi. Idea yeh hai ki compiler gayab hai. `jlink` ya distroless aur chhota kar sakte hain. Distroless mein shell nahi hota, isliye `docker exec sh` kaam nahi karta. Pehle normal JRE se chalao. Alpine pe Java musl ki wajah se ajeeb fail kar sakta hai. Jab tak test na ho, Temurin debian-based rakho. Stage sirf yeh hai ki compiler final mein na ho.

Agar jar missing hai to `COPY` fail karega. Pehle `--target build` karke path confirm karo. `docker run --rm --entrypoint ls demo-api:build target` build image ke andar list dikha sakta hai. Production run mein woh override mat chhodna. Sample final `ENTRYPOINT` java hai. Yeh page `docker build` nahi karti.

| | Single-stage JDK | Multi-stage final |
| --- | --- | --- |
| Kya hai | Ek `FROM`, compiler final mein | Build stage alag, final sirf runtime |
| Syntax | `FROM eclipse-temurin:21-jdk` | Do `FROM`, `COPY --from=build` |
| Kab use karo | Chhota demo jisme tools andar chahiye | Jo image aap chalate ho |
| Speed ya memory | JDK, source, aur cache image mein rehte hain | Final mein jar aur JRE, compiler nahi |
| Common pitfall | `javac` production mein chhod dena | `COPY --from` se poora `/src` le aana |

Final stage choose karo jab image chalegi, kyunki compiler aur Maven cache runtime ko chahiye nahi aur image ko bada karte hain.

## Example

Do `FROM` hain. Final image mein Maven nahi aata. `skipTests` is example ki limitation hai, production pipeline ka rule nahi. `app.jar` ka naam `pom` ke `finalName` pe depend karta hai.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY pom.xml pom.xml
COPY src src
RUN ./mvnw -q -DskipTests package
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser && chown appuser:appuser /app/app.jar
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Final history mein `mvn` nahi hona chahiye. Sizes example hain. Neeche ka text example output hai, live server nahi.

```bash history-final.sh
docker history demo-api:1
```

Neeche ka text example output hai, live server nahi.

```output
IMAGE          CREATED BY                                      SIZE
abc123def456   ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   USER appuser                                     0B
456789abcdef   COPY --from=build /src/target/app.jar app.jar    18MB
```

Dockerfile do stacks dikhati hai. History sirf final ki layers dikhati hai. Yeh page build nahi karti.

Khud try karo. Doosra `FROM` pehli stage ki files apne aap kyun nahi lata, aur `--target build` production tag kyun nahi hai?

:::answer
Doosra `FROM` naya stack hai. Sirf `COPY --from` file lata hai. `--target build` JDK wali stage pe rukta hai. Use `demo-api:1` mat do. Final tag aakhri stage pe lagao, jisme JRE aur jar hon.
:::

## Common mistakes

- Doosre `FROM` ko pehli stage ka stack samajhna. Woh nayi image hai. Files `COPY --from` se aati hain.
- `COPY --from=build /src /app` likhna. Poora source aur cache final mein chala jaata hai. Sirf jar ka path likho.
- `--target build` ko production tag de dena. Aap JDK wali badi image chala doge.
- Build stage mein `COPY . .` pehle rakhna. Multi-stage cache order ko nahi bachata. `pom` pehle, source baad.
- Final stage mein password `ENV` likhna. Multi-stage secret ko apne aap nahi hataata. Runtime `-e` use karo.

## Summary

- **Do stacks.** Har `FROM` nayi image hai. Naam `AS build` se milta hai. Number `0` pehla stage hai.
- **COPY --from.** Sirf woh path aata hai jo aap likho. Jar lo. Source, tests, aur `.m2` mat lo.
- **Cache.** Stage ke andar bhi stable file pehle. Source edit dependency download ko nahi chhedti.
- **Final.** JRE, non-root `USER`, exec-form `ENTRYPOINT`. History mein `mvn` nahi dikhna chahiye.
- **Target.** `--target build` debug hai. Production tag aakhri stage pe lagao.

Agle chapter Debugging Containers mein aap logs, exit code, aur `OOMKilled` padhoge.

## Practice

1. Final image mein `mvn` kyun nahi dikhna chahiye?

:::answer
`mvn` build stage mein chalta hai. Final `FROM` nayi JRE image hai. `COPY --from` sirf `app.jar` lata hai. Compiler, source, aur `.m2` copy nahi hote. `docker history demo-api:1` pe `COPY app.jar` aur `USER` dikhte hain. Agar `mvn` dikhe to aapne use final stage mein install kiya, ya bahut wide `COPY` kiya. `--target build` ko production tag mat do.
:::

2. Source edit har baar dependency download kyun chala sakti hai, multi-stage ke baad bhi?

:::answer
Cache stage ke andar ka order dekhti hai. `COPY . .` pehle ho to har file change dependency layer todti hai. Pehle `pom.xml`, phir dependency goal, phir `COPY src`. Final `COPY --from` tab tut-ti hai jab jar badle. Multi-stage tools hataata hai. Woh galat order ko nahi bachata. `.git` ko ignore karo, warna context har commit badalta hai.
:::

## Interview Q&A

:::qa
Multi-stage build kya bachata hai?
---
Do `FROM` do images hain. Build stage JDK aur Maven rakhti hai. Final stage JRE se start hoti hai aur `COPY --from` sirf jar leti hai. Compiler, source, aur `.m2` final mein nahi jaate, isliye image chhoti hoti hai aur extra tools kam hote hain.

Doosra `FROM` pehle ke upar stack nahi hai. Jo copy nahi kiya, woh final history mein nahi dikhta. Size zero nahi hoti. JRE khud badi hoti hai.
:::

:::qa
`COPY --from` galat path pe kya hota hai?
---
Build fail hoti hai, no such file. Maven ka output `pom` ke `finalName` pe depend karta hai. Sample `app.jar` maanta hai. `COPY --from=build /src /app` poora tree le aata hai, sirf jar nahi.

Pehle `--target build` se jar ka path confirm karo. Phir wahi path final stage mein likho. Production tag aakhri stage pe rakho. Build stage ka tag alag rakho.
:::

:::qa
Final stage non-root kyun hai jab build stage root hai?
---
Build stage compile karti hai aur run nahi hoti. Final stage woh image hai jo process start karti hai. `useradd` aur `chown` jar aane ke baad chalte hain. Phir `USER appuser`. Port `8080` non-root sun sakta hai.

`ENTRYPOINT` exec form mein hai taaki Java PID 1 bane. `EXPOSE` publish nahi karta. UID `10001` demo hai. Distroless mein `useradd` nahi hota. Sample JRE mein hota hai.
:::

:::qa
Tests final image mein kyun nahi jaate?
---
Tests build stage ya CI step mein chalte hain. Final artifact woh jar hai jo aap chalate ho. Test classes copy karne se image badi hoti hai bina runtime fayde ke. Sample `-DskipTests` sirf file ko chhota dikhata hai. Production pipeline tests skip nahi karti.

`.m2` bhi final mein nahi jaata. Fat jar ke andar libs hain. Thin jar alag runtime directory maangta hai. Apna packaging jaano, poora cache mat copy karo.
:::

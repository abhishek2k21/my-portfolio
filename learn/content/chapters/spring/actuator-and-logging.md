---
title: Actuator aur logging
slug: actuator-and-logging
section: spring
description: Actuator health aur metrics ke endpoints kholta hai, aur is chapter mein sirf health khula hai.
tags: [actuator, health, logging]
template: concept
code: java
---

## Why it matters

Service chal rahi hai ya nahi, yeh bahar ke kisi system ko pata chalna chahiye, bina cards list jaise business endpoints ko khole. Agar ek chhota health URL na ho, toh aapko poori API ko hi health check ke liye use karna padta hai.

Interviewer aapse `health`, `info`, aur `metrics` endpoints ke beech ka farq poochta hai, aur yeh bhi expect karta hai ki aap bina zaroorat ke baaki endpoints band rakho.

Asli job mein: load balancer sirf `/actuator/health` padhta hai taaki woh traffic usi server instance ko bheje jo jawab de sakta hai. Yahan `HealthLock` `/actuator/health` par `200` aur status `UP` deta hai jabki `/actuator/info` aur `/actuator/metrics` `404` dete hain, aur `DeskLog` ek request par `desk` log karta hai, `Meera` return karta hai, aur counter ko `1` kar deta hai (log pattern mein timestamp nahi hai taaki output stable rahe).

## Definition

Spring Boot Actuator operational endpoints expose karta hai, jaise `health` (process requests ka jawab de sakta hai ya nahi) aur `metrics` (numbers jaise total requests), jabki log ek line hoti hai jo kisi kaam ke hone ka record rakhti hai.

Chhota example: `GET /actuator/health` par `200` aur JSON mein `"status":"UP"` aata hai, jabki is chapter mein `info` aur `metrics` `404` dete hain.

## How it works

### Sirf health

`management.endpoints.web.exposure.include=health` ka matlab hai ki HTTP par sirf `health` endpoint khula hai. Bhale hi `info` aur `metrics` classpath par maujood hon, include list mein na hone ke kaaran unka URL `404` deta hai. `show-details=never` andar ki details chhupata hai, par Spring Boot 4.2 phir bhi body mein probe groups dikhata hai, isliye `HealthLock` yeh text print karta hai:

`{"groups":["liveness","readiness"],"status":"UP"}`

Yahan `liveness` batata hai ki process zinda hai aur `readiness` batata hai ki process ab traffic le sakta hai; kyunki dono `UP` hain, top status `UP` aata hai. `HealthUpTest` isi exact string ko lock karta hai aur assert karta hai ki `info` aur `metrics` dono `404` hain. `heapdump`, `env`, aur `beans` jaise endpoints ko is list se bahar rakha jaata hai kyunki unhe public kholne se passwords, env variables, ya bean names leak ho sakte hain.

Yahan khula hua path `/actuator/health` hai (`/health` nahi), isliye load balancer ko yahi path dein aur baaki Actuator endpoints ko band rakhein.

### Log level

`DeskLog` root log level ko `OFF` kar deta hai taaki Spring Boot ki startup lines na aayein, aur `dev.learn.library` package ko `INFO` par rakhta hai. Pattern `%msg%n` hone ki wajah se timestamp aur thread ka naam stdout par nahi aate, isliye `log.info("desk")` sirf `desk` print karta hai, method `Meera` return karta hai, aur `hits()` `1` dikhata hai (doosri request par counter `2` ho jaata).

`DEBUG` level har SQL statement aur har header likh deta hai, isliye production mein `INFO` ya `WARN` rakho aur `DEBUG` sirf kisi bug ko pakadne ke liye thodi der ke liye chalu karo, jabki `ERROR` fail hue kaam ke liye hota hai. Is sample mein bina timestamp wali `INFO` line hi expected output contract hai.

`HealthLock` mein H2 properties sirf isliye hain kyunki is module ka classpath JPA bhi laata hai; health check un tables ko nahi padhta, aur `DeskLog` toh database kholta hi nahi—uska counter sirf memory mein rehta hai aur agle process start par phir se zero se shuru hota hai.

| | health | info | metrics |
| --- | --- | --- | --- |
| Kya hai | Process jawab de sakta hai ya nahi | Build ka naam ya version | Numbers, jaise request count |
| Syntax | `/actuator/health` | `/actuator/info` | `/actuator/metrics` |
| Kab use karo | Balancer aur uptime | Deploy ka pata, band karke | Dashboard, band karke jab tak lock na ho |
| Speed ya memory | Chhota JSON | Chhota JSON | Zyada series, mehnga ho sakta hai |
| Common pitfall | Details always pe khol dena | Ise health samajh lena | Public pe heap aur threads dikha dena |

Kaun sa chunoon? Load balancer ke liye `health` kholo, aur `info` tatha `metrics` ko tab tak band (`404`) rakho jab tak unke aage authentication ya internal network ki suraksha na ho.

## Example

Pehle health aur do band paths. Phir ek request ki line. Guess: `200`, UP wala JSON, `404`, `404`, phir `desk`, `Meera`, `1`.

```java HealthLock.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HealthLock {
    public static void main(String[] args) throws Exception {
        // Only health is exposed. info stays closed.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:health;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(HealthLock.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> health = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/health")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(health.statusCode());
            System.out.println(health.body());
            HttpResponse<String> info = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/info")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(info.statusCode());
            HttpResponse<String> metrics = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/actuator/metrics")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(metrics.statusCode());
        }
    }
}
```

**Expected output**

```output
200
{"groups":["liveness","readiness"],"status":"UP"}
404
404
```

```java DeskLog.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class LogDesk {
    private static final Logger log = LoggerFactory.getLogger(LogDesk.class);
    private int hits;
    @GetMapping("/desk")
    public String desk() {
        hits++;
        log.info("desk");
        return "Meera";
    }
    public int hits() { return hits; }
}

@SpringBootApplication
public class DeskLog {
    public static void main(String[] args) throws Exception {
        // The log line has no clock. The counter is the same request.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("logging.level.dev.learn.library", "INFO");
        System.setProperty("logging.pattern.console", "%msg%n");
        try (var ctx = SpringApplication.run(DeskLog.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpResponse<String> res = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(res.body());
            System.out.println(ctx.getBean(LogDesk.class).hits());
        }
    }
}
```

**Expected output**

```output
desk
Meera
1
```

`HealthLock` health ki body waisi print karta hai jaisi Boot 4.2 likhta hai. Info `404` hai. Metrics `404` hai. `DeskLog` pehle log line hai, phir response body, phir counter. Pattern mein ghadi nahi hai, isliye `desk` har run wahi hai.

Line by line, `HealthLock` health GET karta hai, phir info, phir metrics, aur status print karta hai. `DeskLog` ek hi GET pe `log.info` chalata hai, body `Meera` return karta hai, aur `hits` badhta hai. Teeno lines usi ek call se aati hain.

Khud try karo. Metrics `404` kyun hai jab actuator classpath pe hai?

:::answer
include list sirf health hai. Classpath pe metrics hone se URL khul nahi jaata. HealthLock GET /actuator/metrics ka status 404 print karta hai. info bhi 404 hai. Balancer ko sirf health chahiye.
:::

## Common mistakes

- `include=*` laga dena. Env aur beans bahar aa jaate hain.
- Health ki poori details hamesha dikha dena. `show-details=never` andar ki list chhupata hai.
- Log pattern mein time rakhna, phir test har run fail hota hai.
- Root ko DEBUG pe chhod dena. Output mein Boot ka shor aa jaata hai.
- Info ko health samajh lena. Info version batata hai, uptime nahi.
- Counter aur log ko alag requests samajhna. Dono isi ek GET se aate hain.

## Summary

- **Health.** `200` hai aur body mein status `UP` hai, groups ke saath.
- **Band.** Info aur metrics `404` hain, kyunki include list sirf health hai.
- **Line.** `DeskLog` `desk` likhta hai, bina ghadi ke.
- **Count.** Usi request pe `hits` `1` hai aur body `Meera` hai.
- **Level.** Root `OFF` hai. Package `INFO` hai. DEBUG yahan nahi hai.

Agla chapter ek jar ko image mein rakhta hai, aur port environment se aata hai.

## Practice

1. `HealthLock` ki body mein status kya hai, aur doosri do lines kya hain?

:::answer
Status UP hai, groups liveness aur readiness ke saath. Agli line 404 info hai. Uske baad 404 metrics hai. Dono include list mein nahi hain.
:::

2. `DeskLog` teen lines kis order mein kyun hain?

:::answer
Pehle log.info desk likhta hai, pattern sirf message hai. Phir response Meera print hota hai. Phir hits 1 hai, kyunki desk method ek baar chali. Doosri call is program mein nahi hai.
:::

## Interview Q&A

:::qa
Health, info, aur metrics alag kyun hain?
---
Health batata hai process traffic le sakti hai ya nahi. HealthLock ki body status UP hai. Info version ya build ka naam hota, aur yahan 404 hai. Metrics numbers hote hain, jaise request count, aur yahan bhi 404 hai. Actuator in endpoints ko kholta hai, lekin include list sirf health rakhti hai. Balancer ko health chahiye. Baaki do tab, jab koi unhe lock kare.
:::

:::qa
groups liveness aur readiness kya kehte hain?
---
liveness ka matlab process zinda hai. readiness ka matlab ab traffic le sakti hai. Boot 4.2 dono ko health JSON mein rakhta hai jab details never ho tab bhi groups dikhte hain. Is sample mein dono UP hain, isliye top status UP hai. Test isi poori string ko lock karta hai, taaki ek naya group chup ke na aa jaye.
:::

:::qa
Log line mein time kyun nahi hai?
---
Time har run badalta hai. DeskLog pattern %msg%n rakhta hai aur root OFF karta hai. Package INFO pe sirf desk likhta hai. Phir body Meera aur count 1 aate hain. Production pattern mein time hota hai, log file ke liye. Is page ka contract message hai, clock nahi.
:::

:::qa
DEBUG production pe kyun nahi?
---
DEBUG har query aur header likh sakta hai, jinme token ya password aa sake. Is chapter ka level INFO hai, ek line per request. Root OFF hai taaki Boot ki startup lines contract mein na aayein. Jab ek bug ho, DEBUG us package pe chalu karo, phir wapas INFO. Use hamesha on mat chhodo.
:::

:::qa
Health ko public rakhna theek kyun hai?
---
Balancer bina token ke yeh path padhta hai. Body mein status aur groups hain, cards nahi, env nahi. HealthLock details never rakhta hai. Info aur metrics band hain. Agar health pe bhi database password aa jaye, to use band karo. Is sample mein waisa text nahi hai.
:::

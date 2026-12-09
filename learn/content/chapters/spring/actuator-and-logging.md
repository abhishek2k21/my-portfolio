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

Service chal rahi hai ya nahi, yeh bahar se pata chalna chahiye, bina cards ki list khole. Bina ek chhote URL ke aap poori API ko probe bana dete ho.

Interviewer health, info, aur metrics alag maangta hai, aur yeh bhi ki har endpoint khula na ho. Endpoint woh URL hai jise client call karta hai.

Asli job mein load balancer sirf health padhta hai. Load balancer woh machine hai jo traffic us process ko bhejti hai jo jawab de sake. `HealthLock` `200` deta hai, body mein status `UP` hai, aur `/actuator/info` aur `/actuator/metrics` `404` hain. `DeskLog` ek request pe `desk` likhta hai, body `Meera` hai, aur counter `1` hai. Log line mein ghadi nahi hai, isliye output stable hai.

## Definition

Actuator health aur metrics ke endpoints kholta hai. Health batata hai ki process jawab de sakta hai. Metrics numbers hain, jaise kitni requests aayi. Log ek line hai jo yaad rakhti hai ki ek kaam hua.

Chhota example: GET `/actuator/health` `200` hai aur JSON mein `"status":"UP"` hai. Info aur metrics is chapter mein `404` hain.

## How it works

### Sirf health

`management.endpoints.web.exposure.include=health` ka matlab sirf health HTTP pe hai. Include list woh naam hain jo URL pe khulte hain. Info aur metrics classpath pe ho sakte hain, phir bhi URL `404` hai. `404` ka matlab woh path mapped nahi hai. `show-details=never` andar ki list chhupata hai, lekin Boot 4.2 ki body phir bhi groups rakhti hai. `HealthLock` poori body print karta hai, kyunki yeh version yeh text deta hai:

`{"groups":["liveness","readiness"],"status":"UP"}`

`liveness` ka matlab process zinda hai. `readiness` ka matlab process ab traffic le sakti hai. Dono is sample mein UP hain, isliye top status `UP` hai. Test `HealthUpTest` isi string ko lock karta hai, aur info aur metrics dono `404` assert karta hai. Heap, env, aur beans is include list mein nahi hain. Unhe kholna galat hai, kyunki woh process ka andar dikhate hain, jaise passwords ya bean names.

Path `/actuator/health` hai. Koi aur path, jaise `/health`, is sample mein mapped nahi hai. Balancer ko yahi path do, aur use public rakho. Baaki actuator ko band rakho.

### Log level

`DeskLog` root level `OFF` karta hai, taaki Boot ki shuruat ki lines na aayein. Package `dev.learn.library` `INFO` hai. Level batata hai ki kitni detail likhni hai. Pattern `%msg%n` hai, isliye time aur thread name stdout pe nahi aate. `log.info("desk")` ek line `desk` likhta hai. Phir method `Meera` return karti hai, aur `hits()` `1` hai. Ek request, ek line, ek count. Doosri request hoti to count `2` hota. Yeh program ek baar bulata hai.

DEBUG har SQL aur har header likh deta hai. Production pe INFO ya WARN rakho. DEBUG tab chalu karo jab ek bug dekh rahe ho, phir wapas band karo. ERROR tab jab kaam fail ho. Is sample mein info line hi contract hai, kyunki woh clock nahi rakhti.

H2 properties `HealthLock` mein isliye hain kyunki actuator wala classpath JPA bhi laata hai. Health un rows ko nahi padhta. `DeskLog` database nahi kholta. Woh sirf web aur log hai. Counter memory mein hai, process ke saath mit jaata hai. Yeh uptime ka store nahi hai. Doosri process apna counter zero se shuru karti hai.

| | health | info | metrics |
| --- | --- | --- | --- |
| Kya hai | Process jawab de sakta hai ya nahi | Build ka naam ya version | Numbers, jaise request count |
| Syntax | `/actuator/health` | `/actuator/info` | `/actuator/metrics` |
| Kab use karo | Balancer aur uptime | Deploy ka pata, band karke | Dashboard, band karke jab tak lock na ho |
| Speed ya memory | Chhota JSON | Chhota JSON | Zyada series, mehnga ho sakta hai |
| Common pitfall | Details always pe khol dena | Ise health samajh lena | Public pe heap aur threads dikha dena |

Kaun sa chunoon? Balancer ke liye health. Info aur metrics is chapter mein `404` hain, jaan bujh kar. Unhe tab kholo jab koi check unke aage ho, jaise token. Yahan include list sirf health hai.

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

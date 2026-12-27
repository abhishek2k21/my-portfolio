---
title: H2 aur PostgreSQL
slug: h2-and-postgres
section: spring
description: H2 memory mein chalta hai, pehli id 1. Asli postgres profile env placeholders, Docker Compose, Flyway, aur Hikari ke saath Postgres se connect karta hai.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

Notebook aur bank locker socho. Notebook (memory mein H2) tez aur private hai, par process ke saath jal jaati hai. Locker (Postgres) bacha rehta hai, kholne mein mehnat lagti hai, aur chaabi kabhi print nahi hoti.

Pichhla chapter H2 par chala tha, bina yeh bataye ki datasource URL ka matlab kya hota hai. Laptop par chalne wala test database aur shared Postgres server dono bilkul alag cheezein hain. Interviewer aapse H2 in-memory properties, Postgres URL, aur un column types ke baare mein poochta hai jo dono mein alag hote hain—khaaskar identity aur Java `String` sach mein kya banta hai. Asli job mein local run in-memory database use karta hai, jabki shared environment apne alag Postgres server par chalta hai. Yahan chalne wala program woh H2 URL print karta hai jo sach mein khulta hai, Meera ko save karta hai, aur id `1` dikhata hai. Postgres wala hissa asli, poora setup hai (profile file, Docker Compose service, Flyway migration, run command) jo tumhari machine par chalane se sach mein connect karta hai; is build mein Postgres server nahi hai, isliye woh hissa setup files ki tarah dikhaya gaya hai, print statement ka natak nahi.

## Definition

H2 is lesson ke liye ek in-memory database hai, jiska data isi Java process ke andar rehta hai aur process band hote hi gayab ho jaata hai. Postgres ek asli database hai jo apne alag server par chalta hai, isliye application band hone ke baad bhi data wahan surakshit rehta hai. Datasource URL Spring Boot ko batata hai ki use kaun sa database kholna hai.

Chhota example: yahan chalne wala URL `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` hai, aur pehli generated id `1` hai.

## How it works

### H2 is process mein

`H2Url` `spring.datasource.url` ko `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` set karta hai. `mem` ka matlab hai ki data JVM ke andar hai, aur `cards` naam fixed hone se har run mein URL wahi rehta hai. `DB_CLOSE_DELAY=-1` database ko tab tak zinda rakhta hai jab tak JVM chal rahi hai, chahe aakhiri connection band bhi ho jaaye—bina iske in-memory database do connections ke beech gayab ho sakta hai. Username `sa` aur khali password is sample ke liye sirf H2 ke defaults hain, inhe production secret mat samajhna. Kyunki H2 jar classpath mein hai, Spring Boot URL se hi driver samajh leta hai; aapko driver class ka naam sirf tab likhna padta hai jab URL se uska pata na chale.

`ddl-auto=create-drop` process shuru hone par tables banata hai aur band hone par delete kar deta hai, jo test ke liye theek hai par shared server par saara data mita dega. `web-application-type=none` isliye set hai kyunki yahan koi HTTP endpoint nahi hai, aur `open-in-view=false` kisi view ko database session pakde rakhne se rokta hai.

Save karne ke baad program teen lines print karta hai: URL, id `1`, aur naam `Meera`. Id `1` isliye hai kyunki `IDENTITY` strategy ke saath yeh pehli insert hai (doosri insert `2` hoti, par yeh program ek hi row likhta hai). Id ko kabhi apne haath se `7` jaisa kuch set mat karo—generator us column ka maalik hota hai.

### Identity aur String columns

`@GeneratedValue(strategy = GenerationType.IDENTITY)` H2 par ek identity column banata hai, aur Postgres par yahi same Java annotation identity ya `bigserial` jaise column se auto-generated number maangta hai. Aapka Java code nahi badalta, sirf database server ka column type badalta hai. Yeh sample sirf number `1` print karta hai, column ka SQL nahi, kyunki Hibernate ka SQL text version ke saath badal sakta hai.

Java ka `String` Hibernate 6 mein H2 aur Postgres dono par `varchar(255)` banta hai. Woh jaadu se Postgres `text` nahi banta. 255 characters se lamba naam dono databases par fail hoga jab tak tum khud na kaho: lambe varchar ke liye `@Column(length = 500)`, ya jab sach mein Postgres `text` chahiye to `@Column(columnDefinition = "text")` (woh definition entity ko Postgres se baandh deti hai). `"Meera"` dono mein fit hai, isliye print mein yeh kabhi dikhta nahi; schema mein dikhta hai.

### Asli Postgres profile

`application-postgres.properties` ek profile file hai (profiles chapter 7 mein thi): woh tabhi load hoti hai jab `SPRING_PROFILES_ACTIVE=postgres` ho. Secrets environment placeholders se aate hain: `${DB_URL:...}` `DB_URL` environment variable use karta hai aur na mile to colon ke baad wala local default, jabki `${DB_PASSWORD}` ka jaan boojh kar koi default nahi, taaki app password guess karne ke bajay start hone se mana kar de. Postgres driver classpath par ho (Example mein pom snippet hai) to Spring Boot startup par us URL se asli connection kholta hai; galat password ya band server boot ko zor se fail karta hai, yahi imaandaar behaviour hai.

Production mein schema badlav Flyway migrations ka kaam hai: `db/migration` ke andar `V1__create_pg_row.sql` jaisi versioned SQL files, ek baar, order mein, history table mein record hokar. Hibernate phir `ddl-auto=validate` par chalta hai: woh sirf check karta hai ki tables entities se match karti hain, badalta kuch nahi. `ddl-auto=update` sirf local-dev ki suvidha hai; production mein woh chup chaap cheezein badal ya gira sakta hai aur koi reviewed history nahi chhodta, isliye shared database par woh kabhi nahi. Boot 4.2 par pom ko `spring-boot-starter-flyway` aur `flyway-database-postgresql` chahiye; interview baseline Boot 3.x par `flyway-core` aur `flyway-database-postgresql`, versions dono mein parent manage karta hai.

### Hikari pool basics

Boot ka default connection pool HikariCP hai. Database connection kholna mehenga hai, isliye pool kuch connections taiyaar rakhta hai aur threads ko udhaar deta hai. `spring.datasource.hikari.maximum-pool-size=10` default cap hai: ek saath zyada se zyada 10 connections, aur 11th thread `connection-timeout` (default 30 seconds) tak ruk kar fail hota hai. Bada pool behtar nahi: har connection database server par memory khata hai, aur aam shuruaati rule database ke (CPU cores x 2) ke aas paas pool rakhna hai, asli load se tune karke. Requests pool par line lagayein to cap badhane se pehle slow queries theek karo (N+1 yaad hai, chapter 19).

| | H2 memory | Postgres |
| --- | --- | --- |
| Kya hai | Database is process ke andar | Apne alag server par chalne wala database |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| Kab use karo | Laptop test, yeh chapter | Shared library, jab server chalu ho |
| Speed ya memory | Process ke saath data chala jaata hai | Process ke baad bhi data rehta hai |
| Common pitfall | Ise shared data samajhna | `create-drop` se us server ka data mitana |

Kaun sa chunoon? Tez local samples ke liye H2, aur jo bhi shared ho uske liye Flyway aur `validate` ke saath `postgres` profile. Shared database par `create-drop` ya `update` kabhi mat lagao. Is build mein sirf `H2Url` chalta hai; neeche wali Postgres files woh asli setup hain jo tum apni machine par Docker Compose se chalate ho (Docker khud chapter 27 hai).

Agla chapter do saves ko ek transaction mein rakhega, jahan kam paise hone par dono rows rollback ho jaayengi, aur URL phir bhi H2 hi rahega.

## Example

Pehle yahan chalne wala H2 program. Guess: URL, `1`, `Meera`. Phir asli Postgres setup files.

```java H2Url.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class H2Row {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public H2Row() {}
    public H2Row(String name, int fee) { this.name = name; this.fee = fee; }
    public Long getId() { return id; }
    public String getName() { return name; }
}

interface H2Repo extends JpaRepository<H2Row, Long> {}

@SpringBootApplication
public class H2Url {
    public static void main(String[] args) {
        // Print the H2 URL that this process actually opens
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(H2Url.class, args)) {
            H2Repo repo = ctx.getBean(H2Repo.class);
            H2Row row = repo.save(new H2Row("Meera", 40));
            System.out.println(ctx.getEnvironment().getProperty("spring.datasource.url"));
            System.out.println(row.getId());
            System.out.println(row.getName());
        }
    }
}
```

**Expected output**

```output
jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1
1
Meera
```

```properties
# src/main/resources/application-postgres.properties
spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/library}
spring.datasource.username=${DB_USER:library}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.connection-timeout=30000
```

```yaml
# compose.yaml - a real Postgres for local work (Docker chapter 27 explains Docker)
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: library
      POSTGRES_USER: library
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

```xml
<!-- pom.xml additions: Postgres driver + Flyway (versions managed by the Boot parent) -->
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-flyway</artifactId>
</dependency>
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
</dependency>
```

```sql illustrative
-- src/main/resources/db/migration/V1__create_pg_row.sql
create table pg_row (
    id bigint generated by default as identity primary key,
    name varchar(255) not null,
    fee integer not null
);
```

```bash
docker compose up -d
DB_PASSWORD=secret SPRING_PROFILES_ACTIVE=postgres ./mvnw spring-boot:run
```

Do chhote plain-Java program wahi do rules gin kar dikhate hain, bina kisi database se connect kiye: placeholder ka default aur bina-default wala password, aur pool size ka hisaab.

```java EnvPlaceholder.java run
import java.util.Map;

public class EnvPlaceholder {
    public static void main(String[] args) {
        // Simulate ${DB_URL:default}, ${DB_USER:library}, and ${DB_PASSWORD} with no default
        Map<String, String> env = Map.of("DB_USER", "library");
        String url = env.getOrDefault("DB_URL", "jdbc:postgresql://localhost:5432/library");
        String user = env.getOrDefault("DB_USER", "library");
        String password = env.get("DB_PASSWORD");
        System.out.println("url=" + url);
        System.out.println("user=" + user);
        System.out.println(password == null
                ? "password=MISSING - app refuses to start"
                : "password=set");
    }
}
```

**Expected output**

```output
url=jdbc:postgresql://localhost:5432/library
user=library
password=MISSING - app refuses to start
```

```java PoolSizeMath.java run
public class PoolSizeMath {
    public static void main(String[] args) {
        // Starting rule: pool near CPU cores x 2; Hikari default cap is 10, wait is 30 seconds
        int cores = 4;
        int suggestedPool = cores * 2;
        int defaultCap = 10;
        int threads = 11;
        System.out.println("cores=" + cores);
        System.out.println("suggested pool=" + suggestedPool);
        System.out.println("default cap=" + defaultCap);
        System.out.println("thread " + threads + " waits up to 30 seconds");
    }
}
```

**Expected output**

```output
cores=4
suggested pool=8
default cap=10
thread 11 waits up to 30 seconds
```

`H2Url` environment se wahi URL padhta hai jo usne set kiya. Id `1` pehli IDENTITY insert hai. Naam `Meera` hai. Postgres files koi program nahi hain: `application-postgres.properties` environment se `DB_URL`, `DB_USER`, aur `DB_PASSWORD` padhti hai, Compose named volume ke saath asli Postgres 17 chalata hai taaki data restarts ke paar bache, Flyway `V1__create_pg_row.sql` ek baar chalata hai, aur Hibernate create karne ke bajay validate karta hai. Apni machine par do bash lines chalao aur wahi entity code sach mein Postgres se connect karega; wahan pehli saved row ko bhi identity column se id `1` milegi.

Khud try karo. App `postgres` profile se start hoti hai par `DB_PASSWORD` set nahi hai. Kya hoga, aur woh achha kyun hai?

:::answer
`${DB_PASSWORD}` ka koi default nahi, isliye placeholder resolution fail hoti hai aur app start nahi hoti. Yeh achha hai: missing secret boot ko zor se rokna chahiye, guessed ya printed password par girna nahi. Environment mein `DB_PASSWORD` set karo aur wahi profile connect karegi.
:::

## Common mistakes

- Postgres password properties mein hardcode karna. Environment se `${DB_PASSWORD}` use karo, bina default ke.
- Shared Postgres par `create-drop` ya `update` lagana. Production Flyway migrations aur `ddl-auto=validate` hai; `update` sirf local-dev hai.
- Yeh maan lena ki `String` Postgres `text` ban jaata hai. Hibernate 6 H2 aur Postgres dono par `varchar(255)` banata hai; matlab ho to `@Column(length = ...)` ya `columnDefinition = "text"` kaho.
- `DB_CLOSE_DELAY` hata dena, phir doosri connection pe memory database gayab.
- Slow queries chhupane ke liye Hikari pool 100 kar dena. Pehle queries theek karo; pool cap database ko bachata hai.
- Identity id khud set karna, phir generator se ladna.

## Summary

- **H2 URL aur pehli id.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` wahi hai jo process kholta hai; IDENTITY pehli insert ko `1` deti hai, naam Meera hai.
- **Postgres profile.** `${DB_URL}`/`${DB_PASSWORD}` placeholders wali `application-postgres.properties`, Compose service, aur Flyway chalane par sach mein connect karte hain.
- **Types.** Dono par identity; `String` Hibernate 6 mein dono par `varchar(255)` hai, kabhi automatic `text` nahi.
- **create-drop.** Sirf is process ke liye. Production schema Flyway aur `validate` hai; `update` sirf local-dev.
- **Hikari.** Default pool cap 10, 30-second wait. Bade pool kuch nahi bachate; pehle slow queries theek karo.

Agla chapter do saves ek transaction mein rakhta hai. Throw pe count `0` hota hai.

## Practice

1. Ek card ka naam 300 characters lamba hai. Entity mein plain `String name` hai, koi `@Column` nahi. H2 aur Postgres par kya hoga, aur do fix kya hain?

:::answer
Insert dono par fail hoga. Hibernate 6 `String` ko H2 aur Postgres dono par `varchar(255)` banata hai; woh automatic `text` kabhi nahi banta. Fix: dono ke liye lambe varchar ke saath `@Column(length = 500)`, ya entity ko Postgres se baandhna manzoor ho to `@Column(columnDefinition = "text")`, saath mein column badalne wali Flyway migration.
:::

2. Tumhari team shared Postgres par deploy karti hai. Ek saathi `spring.jpa.hibernate.ddl-auto=update` set karta hai "taaki tables sync rahein". Tum use kya banaoge, aur tables kaun banayega?

:::answer
`ddl-auto=validate`, taaki Hibernate sirf schema check kare aur kuch badle nahi. Flyway migrations (`db/migration` ke andar `V1__...sql`, `V2__...sql`) tables ek baar, order mein, history table ke saath banati aur badalti hain. `update` local-dev ki suvidha rehta hai; shared data par woh bina reviewed history ke chup chaap schema badal sakta hai.
:::

## Interview Q&A

:::qa
H2 memory aur Postgres mein kya farq hai?
---
H2 mem JVM ke andar rehta hai aur process ke saath mar jaata hai, isliye tez local samples ke liye perfect hai. Postgres apne server par chalta hai, restarts ke paar data rakhta hai, aur URL/password ke environment placeholders wale profile se milta hai.
:::

:::qa
Java String database mein kya banta hai?
---
`varchar(255)`, H2 aur Postgres dono par, Hibernate 6 mein. Woh automatic Postgres `text` kabhi nahi banta; sach mein lamba chahiye to `@Column(length = 500)` ya `columnDefinition = "text"` use karo.
:::

:::qa
Schema badlav production tak kaise pahunchte hain?
---
Flyway migrations se: versioned SQL files ek baar, order mein, history table mein record hokar. Hibernate `ddl-auto=validate` par sirf check karta hai; `update` aur `create-drop` local rehte hain.
:::

:::qa
Secrets datasource tak kaise pahunchte hain?
---
`${DB_PASSWORD}` jaise environment placeholders se, bina default ke, taaki missing secret boot ko zor se fail kare. Git wali properties file mein placeholders rehte hain, asli password kabhi nahi.
:::

:::qa
Hikari pool kya hai aur uska default size kya hai?
---
HikariCP Boot ka default connection pool hai; woh connections taiyaar rakhta hai aur threads ko udhaar deta hai. Default cap 10 hai 30-second wait ke saath, aur slow queries chhupane ke liye use badhana sirf database ko overload karta hai.
:::

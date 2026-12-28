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

Pichhla chapter H2 par chala tha, bina datasource URL samjhaye. Interviewer H2 in-memory properties, Postgres URL, identity, aur Java `String` sach mein kya banta hai, yeh poochta hai. Asli job mein local run in-memory database aur shared environment alag Postgres server use karta hai. Yahan program woh H2 URL print karta hai jo khulta hai, Meera save karta hai, id `1` dikhata hai. Postgres hissa poora setup hai (profile file, Compose service, Flyway migration, run command) jo tumhari machine par connect karta hai; is build mein Postgres server nahi, isliye woh setup files ki tarah hai, print ka natak nahi.

## Definition

H2 is lesson ke liye ek in-memory database hai, jiska data isi Java process ke andar rehta hai aur process band hote hi gayab ho jaata hai. Postgres ek asli database hai jo apne alag server par chalta hai, isliye application band hone ke baad bhi data wahan surakshit rehta hai. Datasource URL Spring Boot ko batata hai ki use kaun sa database kholna hai.

Chhota example: yahan chalne wala URL `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` hai, aur pehli generated id `1` hai.

## How it works

### H2 is process mein

`H2Url` `spring.datasource.url` ko `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` set karta hai, par sirf tab jab `postgres` profile band ho (`main` ka guard pehle `SPRING_PROFILES_ACTIVE` check karta hai). Yeh guard zaroori hai: system properties profile files se upar hoti hain, isliye hamesha set H2 URL chup chaap `application-postgres.properties` ko override kar dega — profile chalu, phir bhi H2, aur `create-drop` bhi `validate` ke upar. Profile ka chunav jeetna chahiye. `mem` matlab data JVM ke andar; `DB_CLOSE_DELAY=-1` database ko JVM chalne tak zinda rakhta hai, aakhiri connection band hone par bhi. Username `sa` aur khali password sirf H2 sample defaults hain, production secret nahi. Jar classpath par ho to Boot driver URL se samajh leta hai.

`ddl-auto=create-drop` shuru par tables banata aur band hone par delete karta hai: test ke liye theek, shared server par data mita dega. `web-application-type=none` web server band karta hai (yahan HTTP endpoint nahi); `open-in-view=false` view ko session pakadne se rokta hai.

Save ke baad program URL, id `1`, naam `Meera` print karta hai. Id `1` pehli IDENTITY insert hai. Id haath se `7` jaisa set mat karo—generator us column ka maalik hai.

### Identity aur String columns

`@GeneratedValue(strategy = GenerationType.IDENTITY)` H2 par identity column banata hai; Postgres par wahi annotation identity ya `bigserial` jaise column se auto-generated number maangta hai. Java code wahi rehta hai, sirf server type badalta hai.

Java ka `String` Hibernate 6 mein dono par `varchar(255)` banta hai, jaadu se Postgres `text` kabhi nahi. 255 characters se lamba dono par fail hoga jab tak `@Column(length = 500)` na kaho, ya asli `text` ke liye `@Column(columnDefinition = "text")` (entity Postgres se bandh jaati hai).

### Asli Postgres profile

`application-postgres.properties` tabhi load hoti hai jab `SPRING_PROFILES_ACTIVE=postgres` ho (chapter 7). `${DB_URL:...}` variable ya colon ke baad wala local default use karta hai; `${DB_PASSWORD}` ka jaan boojh kar koi default nahi, taaki app bina iske start hi na ho. Driver classpath par ho to Boot startup par asli connection kholta hai; galat password ya band server boot ko zor se fail karta hai.

Production mein schema badlav Flyway migrations ka kaam hai: `db/migration` ke andar `V1__create_pg_row.sql` jaisi versioned SQL files (profile file woh folder saaf likhti hai: `spring.flyway.locations=classpath:db/migration`), ek baar, order mein, history table mein record hokar. Hibernate phir `ddl-auto=validate` par chalta hai: woh sirf check karta hai ki tables entities se match karti hain, badalta kuch nahi. Naam bilkul milne chahiye: entity `@Table(name = "pg_row")`, migration `pg_row` banati hai, columns field-by-field milte hain — `id bigint` identity, `name varchar(255) not null`, `fee integer not null`. Table naam na mile to `validate` boot par missing-table error se fail hoga; woh labelled galti hai, chalne wala setup nahi. `ddl-auto=update` sirf local-dev ki suvidha hai; production mein woh chup chaap cheezein badal ya gira sakta hai aur koi reviewed history nahi chhodta, isliye shared database par woh kabhi nahi. Boot 4.2 par pom ko `spring-boot-starter-flyway` aur `flyway-database-postgresql` chahiye; interview baseline Boot 3.x par `flyway-core` aur `flyway-database-postgresql`, versions dono mein parent manage karta hai. Kuch bhi chalne se pehle order bhi matter karta hai: pehle `DB_PASSWORD` set karo, phir `docker compose up`, phir `postgres` profile ke saath app. Is chapter ki Compose file mein `POSTGRES_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD before docker compose up}` hai: `:?` ki wajah se `DB_PASSWORD` na ho to Compose interpolation par hi fail ho jaata hai, koi container banne se pehle, usi error message ke saath. Isliye variable se pehle Compose chalane par interpolation error milta hai, container banta hi nahi, database to door — Postgres ko fresh volume mana karne ka mauka hi nahi milta. Dhyaan do: Compose project ki `.env` file khud padh leta hai par Spring Boot nahi padhta, isliye variable terminal mein export karo (ya `.env` source karo) aur teeno steps usi terminal mein chalao.

### Hikari pool basics

Boot ka default pool HikariCP hai: connection mehenga hai, isliye pool kuch taiyaar rakhkar threads ko udhaar deta hai. `maximum-pool-size=10` default cap hai; 11th thread `connection-timeout` (30 seconds) tak ruk kar fail hota hai. Bada pool behtar nahi — har connection server memory khata hai, shuruaati rule pool (CPU cores x 2) ke aas paas hai. Requests line lagayein to cap se pehle slow queries theek karo (N+1, chapter 19).

| | H2 memory | Postgres |
| --- | --- | --- |
| Kya hai | Database is process ke andar | Apne alag server par chalne wala database |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| Kab use karo | Laptop test, yeh chapter | Shared library, jab server chalu ho |
| Speed ya memory | Process ke saath data chala jaata hai | Process ke baad bhi data rehta hai |
| Common pitfall | Ise shared data samajhna | `DB_PASSWORD` se pehle Compose (interpolation error, container banta hi nahi), ya us server par `create-drop` |

Kaun sa chunoon? Tez local samples ke liye H2, shared ke liye Flyway aur `validate` ke saath `postgres` profile. Shared database par `create-drop`/`update` kabhi nahi. Is build mein sirf `H2Url` chalta hai; Postgres files tum apni machine par Compose se chalate ho (Docker chapter 27).

Agla chapter do saves ko ek transaction mein rakhega, jahan kam paise hone par dono rows rollback ho jaayengi, aur URL phir bhi H2 hi rahega.

## Example

Pehle yahan chalne wala H2 program. Guess: URL, `1`, `Meera`. Phir asli Postgres setup files.

```java H2Url.java run
package dev.learn.library;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
@Table(name = "pg_row") // same table the Flyway migration creates, so validate passes
class H2Row {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) // migration says: name varchar(255) not null
    private String name;
    @Column(nullable = false) // migration says: fee integer not null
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
        // H2 defaults ONLY when the postgres profile is off. System properties
        // beat profile files, so setting them always would silently override
        // application-postgres.properties and the app would never reach Postgres.
        String profiles = System.getProperty("spring.profiles.active",
                System.getenv().getOrDefault("SPRING_PROFILES_ACTIVE", ""));
        boolean postgres = java.util.Arrays.stream(profiles.split(","))
                .map(String::trim).anyMatch("postgres"::equals)
                || java.util.Arrays.stream(args)
                        .anyMatch(a -> a.startsWith("--spring.profiles.active=")
                                && a.contains("postgres"));
        if (!postgres) {
            System.setProperty("spring.datasource.url", "jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1");
            System.setProperty("spring.datasource.username", "sa");
            System.setProperty("spring.datasource.password", "");
            System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        }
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
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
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
      POSTGRES_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD before docker compose up}
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U library -d library"]
      interval: 2s
      timeout: 2s
      retries: 15
volumes:
  pgdata:
```

```xml
<!-- pom.xml additions on top of chapter 19's spring-boot-starter-data-jpa + h2:
     Postgres driver + Flyway (versions managed by the Boot parent) -->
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
# 1) FIRST: password, same terminal for all steps. Without it Compose
#    fails at interpolation and creates no container. Never commit it.
export DB_PASSWORD='local-dev-password'
# 2) ONLY NOW start Postgres; --wait = healthcheck passed, no race.
docker compose up -d --wait
# 3) App with profile; profile file supplies URL/user/Flyway/validate.
SPRING_PROFILES_ACTIVE=postgres ./mvnw spring-boot:run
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

`H2Url` environment se wahi URL padhta hai jo usne set kiya. Id `1` pehli IDENTITY insert hai. Naam `Meera` hai. Postgres files koi program nahi hain: `application-postgres.properties` environment se `DB_URL`, `DB_USER`, aur `DB_PASSWORD` padhti hai, Compose named volume ke saath asli Postgres 17 chalata hai taaki data restarts ke paar bache, Flyway `V1__create_pg_row.sql` ek baar chalakar `pg_row` banata hai, aur Hibernate kuch create karne ke bajay entity ko usi table se validate karta hai. Teen bash steps order mein chalao — `DB_PASSWORD` export, `docker compose up -d --wait`, phir `SPRING_PROFILES_ACTIVE=postgres` ke saath app — aur wahi code Postgres se connect karega: woh Postgres URL print karega (guard profile ko jeetne deta hai), fresh volume par pehli row ko id `1` milegi. Dobara chalao to doosri Meera row id `2` legi; data volume ke saath bachta hai. Yeh Postgres run by-construction expected hai, is build mein chalaya nahi gaya (yahan Postgres/Docker nahi); upar ka output sirf H2 run ka hai. Jaal: `POSTGRES_PASSWORD` sirf pehle volume initialise par lagta hai — baad mein `DB_PASSWORD` badalne se andar ka password nahi badalta, login fail hoga jab tak `ALTER USER` ya volume delete (data ke saath) na karo.

Khud try karo, nayi situation. Ek saathi pehle `docker compose up -d` chalata hai, Compose ko interpolation error `set DB_PASSWORD before docker compose up` par rukta dekhta hai aur koi `db` container banta hi nahi, phir `DB_PASSWORD` export karke `postgres` profile se app start karta hai — Compose dobara chalaye bina. Kya fail hoga, kis order mein theek karoge, aur fresh volume par sab sahi start ho to app kya print karegi?

:::answer
Do failures ek ke upar ek hain. Compose bina `DB_PASSWORD` chala, isliye `${DB_PASSWORD:?...}` interpolation par hi fail ho gaya, koi container banne se pehle — zinda karne ko koi container hai hi nahi, aur baad mein sirf variable export karne se kuch start nahi hota. App phir connect fail karegi kyunki koi server sun hi nahi raha. Order mein theek karo: terminal mein `DB_PASSWORD` export karo, `docker compose up -d --wait` taaki healthcheck pass ho, phir usi terminal mein `SPRING_PROFILES_ACTIVE=postgres` ke saath app. Fresh volume par sahi start hone par woh Postgres URL `jdbc:postgresql://localhost:5432/library`, phir `1`, phir `Meera` print karegi — profile H2 defaults par jeet-ti hai, Flyway `pg_row` bana chuka hai, aur `validate` pass hota hai kyunki `@Table(name = "pg_row")` aur columns migration se milte hain.
:::

## Common mistakes

- Postgres password properties mein hardcode karna, ya use set karne se pehle `docker compose up` chalana. Pehle `DB_PASSWORD` export karo (Compose `${DB_PASSWORD:?...}` par interpolation mein hi fail ho jaata hai, koi container banne se pehle), phir Compose, phir usi terminal mein app; properties mein sirf `${DB_PASSWORD}` rahe, bina default ke.
- Shared Postgres par `create-drop` ya `update` lagana. Production Flyway migrations aur `ddl-auto=validate` hai; `update` sirf local-dev hai.
- Yeh maan lena ki `String` Postgres `text` ban jaata hai. Hibernate 6 H2 aur Postgres dono par `varchar(255)` banata hai; matlab ho to `@Column(length = ...)` ya `columnDefinition = "text"` kaho.
- `DB_CLOSE_DELAY` hata dena, phir doosri connection pe memory database gayab.
- Slow queries chhupane ke liye Hikari pool 100 kar dena. Pehle queries theek karo; pool cap database ko bachata hai.
- Identity id khud set karna, phir generator se ladna. Usi family ki galti: system property se H2 URL hardcode karke `postgres` profile ko override karna, ya migration ka table naam entity ke `@Table` naam se na milna, jisse `validate` boot par fail ho.

## Summary

- **H2 URL aur pehli id.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` wahi hai jo process kholta hai; IDENTITY pehli insert ko `1` deti hai, naam Meera hai.
- **Postgres profile.** Pehle `DB_PASSWORD` export (warna Compose interpolation par fail, container banta hi nahi), phir `docker compose up -d --wait`, phir `SPRING_PROFILES_ACTIVE=postgres` ke saath app: `application-postgres.properties` ke placeholders, Compose service, aur Flyway ka `pg_row` (`@Table(name = "pg_row")` se milta hua, isliye `validate` pass) usi order mein chalane par sach mein connect karte hain. System-property H2 defaults profile ko kabhi override na karein.
- **Types.** Dono par identity; `String` Hibernate 6 mein dono par `varchar(255)` hai, kabhi automatic `text` nahi.
- **create-drop.** Sirf is process ke liye. Production schema Flyway aur `validate` hai; `update` sirf local-dev.
- **Hikari.** Default pool cap 10, 30-second wait. Bade pool kuch nahi bachate; pehle slow queries theek karo.

Agla chapter do saves ek transaction mein rakhta hai. Throw pe count `0` hota hai.

## Practice

1. Ek card ka naam 300 characters lamba hai. Entity mein plain `String name` hai, koi `@Column` nahi. H2 aur Postgres par kya hoga, aur do fix kya hain?

:::answer
Insert dono par fail hoga. Hibernate 6 `String` ko H2 aur Postgres dono par `varchar(255)` banata hai; woh automatic `text` kabhi nahi banta. Fix: dono ke liye lambe varchar ke saath `@Column(length = 500)`, ya entity ko Postgres se baandhna manzoor ho to `@Column(columnDefinition = "text")`, saath mein column badalne wali Flyway migration.
:::

2. Naya deploy, fresh Postgres volume. Ek saathi `spring.jpa.hibernate.ddl-auto=update` set karta hai "taaki tables sync rahein", migration table ka naam `cards` kar deta hai jabki entity ab bhi `@Table(name = "pg_row")` kehti hai, aur `DB_PASSWORD` export karne se pehle Compose start kar deta hai. Teeno failures aur har ek ka fix batao.

:::answer
Pehla, `DB_PASSWORD` se pehle Compose: `${DB_PASSWORD:?set DB_PASSWORD before docker compose up}` Compose ko interpolation par hi fail kar deta hai, koi container banne se pehle, isliye Postgres start hi nahi hota aur zinda karne ko kuch hai hi nahi; pehle variable export karo, phir `docker compose up -d --wait`, phir app. Doosra, `cards` banam `pg_row`: `validate` ke saath Hibernate boot par missing `pg_row` table batayega, isliye migration aur `@Table` naam (aur column naam/types) bilkul milne chahiye. Teesra, shared database par `update` bina reviewed history ke chup chaap schema badal sakta hai; `ddl-auto=validate` use karo aur Flyway migrations (`db/migration` ke andar `V1__...sql`, `V2__...sql`) ko tables ek baar, order mein, history table ke saath banane-badalne do. `update` local-dev ki suvidha rehta hai.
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
Flyway migrations se: versioned SQL files ek baar, order mein, history table mein record hokar. Hibernate `ddl-auto=validate` par sirf check karta hai, isliye migration table aur columns entity se bilkul milne chahiye — yahan SQL aur `@Table(name = "pg_row")` dono mein `pg_row`. `update` aur `create-drop` local rehte hain, aur koi system property H2 URL ko active profile ke upar hardcode na kare.
:::

:::qa
Secrets datasource tak kaise pahunchte hain?
---
`${DB_PASSWORD}` jaise environment placeholders se, bina default ke, taaki missing secret boot ko zor se fail kare. Git wali properties file mein placeholders rehte hain, asli password kabhi nahi. Order bhi matter karta hai: `docker compose up` se pehle `DB_PASSWORD` export karo, kyunki `${DB_PASSWORD:?...}` Compose ko interpolation par hi fail kar deta hai, koi container banne se pehle, aur app usi terminal se start karo taaki use wahi variable mile.
:::

:::qa
Hikari pool kya hai aur uska default size kya hai?
---
HikariCP Boot ka default connection pool hai; woh connections taiyaar rakhta hai aur threads ko udhaar deta hai. Default cap 10 hai 30-second wait ke saath, aur slow queries chhupane ke liye use badhana sirf database ko overload karta hai.
:::

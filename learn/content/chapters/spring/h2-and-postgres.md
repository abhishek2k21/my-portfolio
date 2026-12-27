---
title: H2 aur PostgreSQL
slug: h2-and-postgres
section: spring
description: Hibernate 6 mein String H2 aur Postgres dono par varchar(255) banta hai, production mein Flyway aur ddl-auto=validate chalta hai, aur HikariCP connections manage karta hai.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

Sab kuch in-memory H2 par chalane se yeh chhup jaata hai ki asli database kaise configure, pool, aur migrate hota hai. Interviewer poochta hai ki Hibernate 6 `String` aur `IDENTITY` ko H2 aur Postgres par kaise map karta hai, `ddl-auto=update` production mein unsafe kyun hai, Flyway migrations kaise chalata hai, aur HikariCP connections kaise control karta hai. Asli job mein local tests H2 par chalte hain, jabki staging aur production PostgreSQL par env placeholders, HikariCP pool limits, local Postgres ke liye Docker Compose, aur Flyway + `ddl-auto=validate` ke saath chalte hain.

## Definition

H2 ko ek rough notebook samjho jo band karte hi gayab ho jaati hai, aur PostgreSQL ko ek shared office locker jo apne server par rehta hai aur restart ke baad bhi data safe rakhta hai.

Formally, H2 fast tests ke liye ek embedded in-memory database hai, jabki PostgreSQL production ke liye ek client-server relational database hai. Spring Boot JDBC `DataSource` URL se dono se judta hai, **HikariCP** se connections pool karta hai, aur **Flyway** se schema safely evolve karta hai.

Chhota example: `H2Url` `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` kholta hai aur id `1` deta hai, jabki `PgUrl` asli HikariCP pool settings (`10` max connections, `30000` ms timeout) configure karta hai.

## How it works

### Boot 4.2.0 pom.xml, Flyway, aur Postgres

`spring-boot-starter-parent` `4.2.0` mein (`jakarta.persistence.*` use hota hai), Boot 4 `spring-boot-starter-flyway` deta hai (Boot 3 mein `org.flywaydb:flyway-core` seedha add karna padta tha):

```xml
<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-flyway</artifactId>
  </dependency>
  <dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
  </dependency>
  <dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
  </dependency>
  <dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
  </dependency>
</dependencies>
```

### Hibernate 6 mein column mapping (`String` aur `IDENTITY`)

`@GeneratedValue(strategy = GenerationType.IDENTITY)` H2 par identity column aur Postgres par identity/sequence-backed column banata hai, isliye Java entity same rehti hai.

**Hibernate 6** (jo Spring Boot 3 aur 4.2.0 mein hai) mein plain Java `String` **H2 aur Postgres dono par `varchar(255)`** mein map hota hai—`text` mein nahi. Agar aapko unlimited length chahiye (jaise bio ya JSON), toh explicitly `@Column(columnDefinition = "text")` ya `@Lob` lagayein.

### Flyway vs `ddl-auto`

Production mein kabhi `ddl-auto=create-drop` ya `ddl-auto=update` mat rakhein. `create-drop` shutdown par data uda deta hai, aur `update` columns safely drop, rename, ya backfill nahi kar sakta. `update` sirf local dev ke chhote experiments ke liye rakhein; production mein **Flyway** SQL migrations (`src/main/resources/db/migration/V1__create_cards.sql`) chalayein aur `spring.jpa.hibernate.ddl-auto=validate` rakhein taaki Hibernate bina table badle schema verify kare.

| | H2 (`create-drop`) | Local dev (`update`) | Production (Flyway + `validate`) |
| --- | --- | --- | --- |
| Kahan use ho | Unit / integration tests | Solo local experiments | Staging aur production Postgres |
| Schema owner | Hibernate | Hibernate (best-effort) | Versioned Flyway SQL scripts |
| Data survival | JVM band hote hi gayab | Locally rehta hai, drift risk | Safe, repeatable, audited |
| Common pitfall | Data permanent samajhna | `update` ko prod mein le jaana | Purani `V1__` file edit karna |

### Asli `application-postgres.properties`, HikariCP, aur Docker Compose

Passwords Git mein mat rakhein; environment placeholders (`${DB_URL}`, `${DB_USER}`, `${DB_PASSWORD}`) use karein aur **HikariCP** (Spring Boot ka default pool) tune karein:

```properties
spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/library}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.connection-timeout=30000
```

`maximum-pool-size=10` har app instance ke open connections ko cap karta hai taaki Postgres overload na ho, aur `connection-timeout=30000` 30 seconds mein fail-fast karta hai. Local Postgres chalane ke liye `compose.yaml` use karein:

```yaml
services:
  postgres:
    image: postgres:17
    environment:
      POSTGRES_DB: library
      POSTGRES_USER: library_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
```

## Example

`H2Url` memory mein H2 (`DB_CLOSE_DELAY=-1`) kholta hai aur URL, id `1`, aur `Meera` print karta hai. `PgUrl` asli HikariCP pool properties (`maximum-pool-size=10`, `connection-timeout=30000`) H2 fallback par lagata hai (kyunki is build mein Postgres server nahi chal raha) aur `HikariDataSource` se padhta hai. Guess: H2 URL, `1`, `Meera`, phir `10`, `30000`, `1`.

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

```java PgUrl.java run
package dev.learn.library;

import com.zaxxer.hikari.HikariDataSource;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class PgRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public PgRow() {}
    public PgRow(String name, int fee) { this.name = name; this.fee = fee; }
    public Long getId() { return id; }
}

interface PgRepo extends JpaRepository<PgRow, Long> {}

@SpringBootApplication
public class PgUrl {
    public static void main(String[] args) {
        // Configure real HikariCP pool settings (using H2 fallback when no Postgres server is running)
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:pool;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.datasource.hikari.maximum-pool-size", "10");
        System.setProperty("spring.datasource.hikari.connection-timeout", "30000");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(PgUrl.class, args)) {
            HikariDataSource ds = ctx.getBean(HikariDataSource.class);
            System.out.println(ds.getMaximumPoolSize());
            System.out.println(ds.getConnectionTimeout());
            PgRow row = ctx.getBean(PgRepo.class).save(new PgRow("Meera", 40));
            System.out.println(row.getId());
        }
    }
}
```

**Expected output**

```output
10
30000
1
```

Khud try karo. H2 par `DB_CLOSE_DELAY=-1` aur `HikariDataSource` par `maximum-pool-size` kyun lagate hain?

:::answer
DB_CLOSE_DELAY=-1 in-memory H2 database ko tab tak zinda rakhta hai jab tak JVM chal rahi hai, chahe saare connections band ho jaayein. maximum-pool-size=10 HikariCP pool ko 10 concurrent connections par cap karta hai taaki Postgres ki connection limit khatam na ho.
:::

## Common mistakes

- Production mein Flyway migrations + `ddl-auto=validate` ki jagah `ddl-auto=update` ya `create-drop` lagana.
- Yeh maan lena ki Hibernate 6 Postgres par `String` ko `text` banata hai; woh H2 aur Postgres dono par `varchar(255)` banata hai jab tak `@Column(columnDefinition = "text")` na lagayein.
- `application-postgres.properties` mein `${DB_USER}` / `${DB_PASSWORD}` env placeholders ki jagah passwords hardcode karna.
- H2 memory URL se `DB_CLOSE_DELAY=-1` hata dena aur do connections ke beech tables kho dena.
- HikariCP `maximum-pool-size` bina soche bahut bada rakhna aur Kai pods ke saath Postgres `max_connections` bhar dena.

## Summary

- **H2 vs Postgres.** H2 `mem` JVM ke andar fast tests ke liye hai (`DB_CLOSE_DELAY=-1`); Postgres apne server par chalta hai (jaise Docker Compose `postgres:17`).
- **Hibernate 6 `String`.** Plain `String` H2 aur Postgres dono par `varchar(255)` banta hai; unlimited `text` ke liye `@Column(columnDefinition = "text")` lagayein.
- **Flyway + `validate`.** Production mein `ddl-auto=update` kabhi na chalayein; Flyway migrations (`spring-boot-starter-flyway`) aur `ddl-auto=validate` use karein (`update` sirf local dev ke liye hai).
- **Secrets & profiles.** `application-postgres.properties` mein `${DB_URL}`, `${DB_USER}`, aur `${DB_PASSWORD}` placeholders rakhein.
- **HikariCP.** Postgres connections bachane ke liye `maximum-pool-size` aur `connection-timeout` tune karein.

Agla chapter kai writes ko ek `@Transactional` unit mein rakhta hai taaki failure par sab rollback ho jaaye.

## Practice

1. Aap `PgRow` mein ek `bio` field (`@Column(length = 255) private String bio;`) jodte ho aur Flyway `V2__add_bio.sql` likhe bina `ddl-auto=validate` ke saath production mein deploy karte ho. Startup par kya hoga?

:::answer
Startup Hibernate SchemaManagementException se fail hoga kyunki ddl-auto=validate live Postgres table ko entity se match karta hai aur bio column missing paata hai. Pehle V2__add_bio.sql add karni hogi taaki Flyway ALTER TABLE chalaye aur phir Hibernate validate kare.
:::

2. `PgUrl` mein agar `spring.datasource.hikari.maximum-pool-size` ko `5` aur `connection-timeout` ko `15000` kar dein, toh pehli do lines kya print hongi?

:::answer
5 aur phir 15000, kyunki HikariDataSource startup par seedha in do Spring Boot properties ko padhta hai.
:::

## Interview Q&A

:::qa
Hibernate 6 H2 aur Postgres par String ko kaise map karta hai?
---
Hibernate 6 (Spring Boot 3 aur 4.2.0) mein plain String H2 aur Postgres dono par varchar(255) mein map hota hai, text mein nahi. Postgres par unlimited text chahiye toh @Column(columnDefinition = "text") ya @Lob lagana padta hai.
:::

:::qa
Production mein ddl-auto=update kyun nahi chalana chahiye?
---
Hibernate ka update mode sirf best-effort additive changes karta hai; woh columns ko safely drop, rename, ya backfill nahi kar sakta aur failed schema change ko rollback nahi karta. Production mein Flyway (spring-boot-starter-flyway) se versioned SQL migrations aur ddl-auto=validate chalana chahiye.
:::

:::qa
Spring Boot mein Postgres aur HikariCP safely kaise configure karte hain?
---
Alag application-postgres.properties profile mein env placeholders (${DB_URL}, ${DB_USER}, ${DB_PASSWORD}) rakho, open-in-view=false aur ddl-auto=validate set karo, aur spring.datasource.hikari.maximum-pool-size tatha connection-timeout tune karo.
:::

:::qa
In-memory H2 ke liye DB_CLOSE_DELAY=-1 kyun zaroori hai?
---
Bina DB_CLOSE_DELAY=-1 ke, aakhiri connection band hote hi H2 memory database drop kar deta hai. -1 lagane se tables aur rows JVM ke zinda rehne tak bachi rehti hain.
:::

### Interview me ye bolo:

- "Hibernate 6 mein `String` H2 aur Postgres dono par `varchar(255)` banta hai—agar `text` chahiye toh `@Column(columnDefinition = \"text\")` lagata hoon."
- "Production mein `ddl-auto=update` kabhi use nahi karte; Flyway schema migrations chalata hai aur Hibernate `ddl-auto=validate` se verify karta hai."
- "Postgres credentials env placeholders (`${DB_URL}`, `${DB_USER}`, `${DB_PASSWORD}`) mein rehte hain aur HikariCP (`maximum-pool-size`, `connection-timeout`) connections ko cap karta hai."

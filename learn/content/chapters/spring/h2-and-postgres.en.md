---
title: H2 and PostgreSQL
slug: h2-and-postgres
section: spring
description: Hibernate 6 maps String to varchar(255) on both H2 and Postgres, production uses Flyway with ddl-auto=validate, and HikariCP manages connections.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

Running everything on in-memory H2 hides how a real database is configured, pooled, and migrated. Interviewers ask how Hibernate 6 maps `String` and `IDENTITY` across H2 and Postgres, why `ddl-auto=update` is unsafe in production, how Flyway handles schema migrations, and how HikariCP tunes connections. Where you'll see this in a real job: local tests run on H2, while staging and production run on PostgreSQL using environment-variable placeholders, HikariCP pool limits, Docker Compose for local Postgres, and Flyway + `ddl-auto=validate`.

## Definition

Think of H2 as a scratchpad that disappears when you close the notebook, and PostgreSQL as a shared filing cabinet on its own server that keeps every record safe after restarts.

Formally, H2 is an embedded in-memory database for fast tests, while PostgreSQL is a client-server relational database for production. Spring Boot connects to either one via a JDBC `DataSource` URL, pools connections with **HikariCP**, and evolves schemas safely with **Flyway**.

A tiny example: `H2Url` opens `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` and gets id `1`, while `PgUrl` configures real HikariCP pool settings (`10` max connections, `30000` ms timeout).

## How it works

### Boot 4.2.0 pom.xml, Flyway, and Postgres

With `spring-boot-starter-parent` `4.2.0` (using `jakarta.persistence.*`), Boot 4 introduces `spring-boot-starter-flyway` (unlike Boot 3 where you added `org.flywaydb:flyway-core` directly):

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

### Column mapping in Hibernate 6 (`String` and `IDENTITY`)

`@GeneratedValue(strategy = GenerationType.IDENTITY)` creates an identity column on H2 and an identity/sequence-backed column on Postgres, so your Java entity stays identical.

In **Hibernate 6** (used by Spring Boot 3 and 4.2.0), a plain Java `String` maps to **`varchar(255)` on both H2 and Postgres**—not `text`. If a field needs unlimited length (such as a bio or JSON payload), explicitly annotate `@Column(columnDefinition = "text")` or `@Lob`.

### Flyway vs `ddl-auto`

Never use `ddl-auto=create-drop` or `ddl-auto=update` in production. `create-drop` wipes data on shutdown, and `update` cannot safely drop columns, rename columns, or backfill data. Use `update` only for quick local dev experiments; in production, run **Flyway** SQL migrations (`src/main/resources/db/migration/V1__create_cards.sql`) and set `spring.jpa.hibernate.ddl-auto=validate` so Hibernate verifies the schema without modifying it.

| | H2 (`create-drop`) | Local dev (`update`) | Production (Flyway + `validate`) |
| --- | --- | --- | --- |
| Where used | Unit / integration tests | Solo local experiments | Staging and production Postgres |
| Schema owner | Hibernate | Hibernate (best-effort) | Versioned Flyway SQL scripts |
| Data survival | Gone when JVM exits | Kept locally, risky drift | Safe, repeatable, audited |
| Common pitfall | Assuming data persists | Promoting `update` to prod | Editing an already-applied `V1__` file |

### Real `application-postgres.properties`, HikariCP, and Docker Compose

Keep secrets out of Git using environment placeholders (`${DB_URL}`, `${DB_USER}`, `${DB_PASSWORD}`), and tune **HikariCP** (Spring Boot's default connection pool):

```properties
spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/library}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.connection-timeout=30000
```

`maximum-pool-size=10` caps open database connections per app instance so Postgres is not overwhelmed, and `connection-timeout=30000` fails fast after 30 seconds if all connections are busy. Run Postgres locally with `compose.yaml`:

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

`H2Url` opens H2 in memory with `DB_CLOSE_DELAY=-1` and prints the URL, id `1`, and `Meera`. `PgUrl` applies HikariCP pool properties (`maximum-pool-size=10`, `connection-timeout=30000`) against the live H2 fallback (since no Postgres server runs in this build) and reads them from `HikariDataSource`. Guess: the H2 URL, `1`, `Meera`, then `10`, `30000`, `1`.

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

Try it yourself. Why do we configure `DB_CLOSE_DELAY=-1` on H2 and `maximum-pool-size` on `HikariDataSource`?

:::answer
DB_CLOSE_DELAY=-1 keeps the in-memory H2 database alive while the JVM is running even if all connections close. maximum-pool-size=10 caps the HikariCP pool at 10 concurrent connections so the app does not exhaust Postgres connection limits.
:::

## Common mistakes

- Setting `ddl-auto=update` or `create-drop` in production instead of using Flyway migrations with `ddl-auto=validate`.
- Assuming Hibernate 6 maps `String` to `text` on Postgres; it maps to `varchar(255)` on both H2 and Postgres unless you set `@Column(columnDefinition = "text")`.
- Hardcoding database passwords in `application-postgres.properties` instead of using `${DB_USER}` / `${DB_PASSWORD}` environment placeholders.
- Leaving `DB_CLOSE_DELAY=-1` off an H2 memory URL and losing tables between connections.
- Leaving HikariCP unconfigured or setting `maximum-pool-size` too high across many pods, exhausting Postgres `max_connections`.

## Summary

- **H2 vs Postgres.** H2 `mem` lives inside the JVM for fast tests (`DB_CLOSE_DELAY=-1`); Postgres runs on its own server (e.g., via Docker Compose `postgres:17`).
- **Hibernate 6 `String`.** A plain `String` maps to `varchar(255)` on both H2 and Postgres; use `@Column(columnDefinition = "text")` when you need unbounded `text`.
- **Flyway + `validate`.** Never use `ddl-auto=update` in production; run versioned Flyway migrations (`spring-boot-starter-flyway`) and set `ddl-auto=validate` (`update` is local-dev only).
- **Secrets & profiles.** Keep `application-postgres.properties` safe with `${DB_URL}`, `${DB_USER}`, and `${DB_PASSWORD}` placeholders.
- **HikariCP.** Tune `maximum-pool-size` and `connection-timeout` on Spring Boot's default `HikariDataSource` to protect Postgres connections.

The next chapter puts multiple writes inside a single `@Transactional` unit so failures roll back cleanly.

## Practice

1. You add a `bio` field to `PgRow` (`@Column(length = 255) private String bio;`) and deploy to production with `ddl-auto=validate` before adding a Flyway `V2__add_bio.sql` migration. What happens at startup?

:::answer
Startup fails with a Hibernate SchemaManagementException because ddl-auto=validate checks the live Postgres table against the entity and sees that the bio column is missing. You must add V2__add_bio.sql so Flyway runs the ALTER TABLE before Hibernate validates.
:::

2. In `PgUrl`, if you change `spring.datasource.hikari.maximum-pool-size` to `5` and `connection-timeout` to `15000`, what are the first two lines printed?

:::answer
5 and then 15000, because HikariDataSource reads those two Spring Boot properties directly at startup.
:::

## Interview Q&A

:::qa
How does Hibernate 6 map String on H2 and Postgres?
---
In Hibernate 6 (Spring Boot 3 and 4.2.0), a plain String maps to varchar(255) on both H2 and Postgres—not text. If you need unbounded text on Postgres, annotate the field with @Column(columnDefinition = "text") or @Lob.
:::

:::qa
Why should you never use ddl-auto=update in production?
---
Hibernate's update mode only makes best-effort additive changes; it will not safely drop or rename columns, add non-null constraints with backfills, or roll back failed schema changes. Production should use Flyway (spring-boot-starter-flyway) for versioned SQL migrations paired with ddl-auto=validate.
:::

:::qa
How do you configure Postgres and HikariCP safely in Spring Boot?
---
Use a dedicated application-postgres.properties profile with environment placeholders (${DB_URL}, ${DB_USER}, ${DB_PASSWORD}), set open-in-view=false and ddl-auto=validate, and tune HikariCP properties such as spring.datasource.hikari.maximum-pool-size and connection-timeout.
:::

:::qa
Why is DB_CLOSE_DELAY=-1 needed for in-memory H2?
---
Without DB_CLOSE_DELAY=-1, H2 drops the in-memory database as soon as the last connection closes. Setting -1 keeps the schema and rows alive for the lifetime of the JVM.
:::

### Say this in the interview:

- "In Hibernate 6, `String` maps to `varchar(255)` on both H2 and Postgres—if I need `text`, I add `@Column(columnDefinition = \"text\")`."
- "We never run `ddl-auto=update` in production; Flyway owns schema migrations and Hibernate runs with `ddl-auto=validate`."
- "Production Postgres credentials live in env placeholders (`${DB_URL}`, `${DB_USER}`, `${DB_PASSWORD}`), and we size HikariCP (`maximum-pool-size`, `connection-timeout`) to protect the database."

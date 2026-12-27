---
title: H2 and PostgreSQL
slug: h2-and-postgres
section: spring
description: H2 runs in memory with first id 1. A real postgres profile with env placeholders, Docker Compose, Flyway, and Hikari connects to Postgres.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

Think of a notebook versus a bank locker. The notebook (H2 in memory) is fast and private, but it burns with the process. The locker (Postgres) survives, costs effort to open, and needs a key you never print.

The previous chapter ran on H2 without explaining what the datasource URL actually means. A local test database on your laptop and a shared Postgres server are very different environments. Interviewers often ask about H2 in-memory properties, the Postgres JDBC URL, and the column types that differ between them—specifically identity columns and what a Java `String` really becomes. Where you'll see this in a real job: local runs use an in-memory database, while shared environments run on a dedicated Postgres server. Here, the runnable program prints the H2 URL it actually opens, saves Meera, and prints id `1`. The Postgres part is a real, complete setup (profile file, Docker Compose service, Flyway migration, run command) that actually connects when you run it on your machine; this build has no Postgres server, so that part is shown as setup files, not faked as a print statement.

## Definition

H2 is an in-memory database used for fast local lessons, meaning the data lives inside the Java process and disappears as soon as the process stops. Postgres is a production database that runs on its own server, so your data stays intact after the application stops. The datasource URL tells Spring Boot which database to connect to.

A tiny example: the URL that actually runs here is `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`, and the first generated id is `1`.

## How it works

### H2 inside the process

`H2Url` sets `spring.datasource.url` to `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`. The `mem` part means the database lives inside the JVM, and the fixed name `cards` keeps the URL identical on every run. Adding `DB_CLOSE_DELAY=-1` keeps the in-memory database alive for as long as the JVM is running, even after the last connection closes; without it, the database can vanish between two connections. The username `sa` and empty password are just H2 defaults for this sample—never treat them as production credentials. Because the H2 jar is on the classpath, Spring Boot infers the driver directly from the URL, so you only need to specify a driver class name when the URL does not identify it.

`ddl-auto=create-drop` creates tables when the process starts and drops them on shutdown, which is great for tests but dangerous on a shared server where it would wipe data. `web-application-type=none` disables the web server since there are no HTTP endpoints here, and `open-in-view=false` prevents any view layer from holding a database session open.

After saving, the program prints three lines: the URL, id `1`, and the name `Meera`. The id is `1` because this is the first insert under the `IDENTITY` strategy (a second insert would be `2`, though this program only writes one row). Never manually set the id to a number like `7`—the generator owns that column.

### Identity and String columns

`@GeneratedValue(strategy = GenerationType.IDENTITY)` creates an identity column on H2, and on Postgres the exact same Java annotation asks the database for an auto-generated number using an identity or `bigserial`-style column. Your Java entity stays the same while the underlying server type changes. This sample prints only the number `1` rather than the generated SQL, since exact DDL text can vary by Hibernate version.

A Java `String` maps to `varchar(255)` under Hibernate 6 on both H2 and Postgres. It does not become Postgres `text` by magic. A name longer than 255 characters fails on both databases until you say otherwise: `@Column(length = 500)` for a longer varchar, or `@Column(columnDefinition = "text")` when you truly want Postgres `text` (that definition then ties the entity to Postgres). `"Meera"` fits either way, so the printed output never shows this; the schema does.

### The real Postgres profile

`application-postgres.properties` is a profile file (profiles were chapter 7): it loads only when `SPRING_PROFILES_ACTIVE=postgres`. Secrets come from environment placeholders: `${DB_URL:...}` uses the `DB_URL` environment variable and falls back to the local default after the colon, while `${DB_PASSWORD}` has no default on purpose, so the app refuses to start without it instead of guessing a password. With the Postgres driver on the classpath (pom snippet in the Example), Spring Boot opens a real connection to that URL at startup; a wrong password or a stopped server fails the boot loudly, which is honest behaviour.

Schema changes in production belong to Flyway migrations: versioned SQL files like `V1__create_pg_row.sql` under `db/migration`, applied once, in order, and recorded in a history table. Hibernate then runs with `ddl-auto=validate`: it only checks that tables match the entities and changes nothing. `ddl-auto=update` is a local-dev convenience only; in production it can silently alter or drop things and leaves no reviewed history, so it never belongs on a shared database. On Boot 4.2 the pom needs `spring-boot-starter-flyway` plus `flyway-database-postgresql`; interview baseline Boot 3.x uses `flyway-core` plus `flyway-database-postgresql` instead, with versions managed by the parent in both cases.

### Hikari pool basics

Boot's default connection pool is HikariCP. Opening a database connection is expensive, so the pool keeps a few ready and lends them to threads. `spring.datasource.hikari.maximum-pool-size=10` is the default cap: at most 10 connections at once, and the 11th thread waits up to `connection-timeout` (30 seconds by default) before failing. Bigger is not better: each connection costs memory on the database server, and a common starting rule is pool size near (CPU cores x 2) for the database, tuned from real load. If requests queue on the pool, fix slow queries (remember N+1, chapter 19) before raising the cap.

| | H2 memory | Postgres |
| --- | --- | --- |
| What it is | A database inside this process | A database on its own server |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| When to use | A laptop test, this chapter | The shared library, when the server is up |
| Speed or memory | The data dies with the process | The data stays after the process |
| Common pitfall | Treating it as the shared data | Pointing create-drop at that server |

Which one should you pick? Use H2 for fast local samples, and the `postgres` profile with Flyway and `validate` for anything shared. Never point `create-drop` or `update` at a shared database. In this build only `H2Url` runs; the Postgres files below are the real setup you run on your machine with Docker Compose (Docker itself is chapter 27).

The next chapter puts two saves inside a single transaction so that a failed payment rolls back both rows, while keeping the URL on H2.

## Example

First the H2 program that runs here. Guess: the URL, `1`, `Meera`. Then the real Postgres setup files.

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

Two small plain-Java programs work through those two rules without connecting to any database: the placeholder default and the password with no default, and the pool-size math.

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

`H2Url` reads the URL back from the environment, the same value it set. The id `1` is the first IDENTITY insert. The name is `Meera`. The Postgres files are not a program: `application-postgres.properties` reads `DB_URL`, `DB_USER`, and `DB_PASSWORD` from the environment, Compose starts a real Postgres 17 with a named volume so data survives restarts, Flyway runs `V1__create_pg_row.sql` once, and Hibernate validates instead of creating. Run the two bash lines on your machine and the same entity code connects to Postgres for real; the first saved row there also gets id `1` from the identity column.

Try it yourself. The app starts with the `postgres` profile but `DB_PASSWORD` is not set. What happens, and why is that good?

:::answer
`${DB_PASSWORD}` has no default, so placeholder resolution fails and the app does not start. That is good: a missing secret should stop the boot loudly, not fall back to a guessed or printed password. Set `DB_PASSWORD` in the environment and the same profile connects.
:::

## Common mistakes

- Hardcoding the Postgres password in properties. Use `${DB_PASSWORD}` from the environment, with no default.
- Putting `create-drop` or `update` on a shared Postgres. Production is Flyway migrations plus `ddl-auto=validate`; `update` is local-dev only.
- Assuming `String` becomes Postgres `text`. Hibernate 6 makes `varchar(255)` on H2 and Postgres; say `@Column(length = ...)` or `columnDefinition = "text"` when you mean it.
- Removing `DB_CLOSE_DELAY`, then losing the memory database on the next connection.
- Raising the Hikari pool to 100 to hide slow queries. Fix the queries first; the pool cap protects the database.
- Setting the identity id yourself, then fighting the generator.

## Summary

- **H2 URL and first id.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` is the URL the process opens; IDENTITY gives the first insert `1`, and the name is Meera.
- **Postgres profile.** `application-postgres.properties` with `${DB_URL}`/`${DB_PASSWORD}` placeholders, Compose service, and Flyway actually connect when you run them.
- **Types.** Identity on both; `String` is `varchar(255)` on both under Hibernate 6, never automatic `text`.
- **create-drop.** Only for this process. Production schema is Flyway plus `validate`; `update` is local-dev only.
- **Hikari.** Default pool cap 10, 30-second wait. Bigger pools protect nothing; fix slow queries first.

The next chapter keeps two saves in one transaction. A throw leaves a count of `0`.

## Practice

1. A card name is 300 characters long. The entity has a plain `String name` with no `@Column`. What happens on H2 and on Postgres, and what are two fixes?

:::answer
The insert fails on both. Hibernate 6 maps `String` to `varchar(255)` on H2 and on Postgres; it never becomes `text` automatically. Fix with `@Column(length = 500)` for a longer varchar on both, or `@Column(columnDefinition = "text")` if you accept tying the entity to Postgres, plus a Flyway migration that alters the column.
:::

2. Your team deploys to a shared Postgres. A teammate sets `spring.jpa.hibernate.ddl-auto=update` "so tables stay in sync". What do you change it to, and what creates the tables instead?

:::answer
`ddl-auto=validate`, so Hibernate only checks the schema and changes nothing. Flyway migrations (`V1__...sql`, `V2__...sql` under `db/migration`) create and alter tables once, in order, with a history table. `update` stays a local-dev convenience; on shared data it can silently change schema with no reviewed history.
:::

## Interview Q&A

:::qa
What is the difference between H2 memory and Postgres?
---
H2 mem lives inside the JVM and dies with the process, which makes it perfect for fast local samples. Postgres runs on its own server, keeps data across restarts, and is reached through a profile with environment placeholders for the URL and password.
:::

:::qa
What does a Java String become in the database?
---
`varchar(255)`, on H2 and on Postgres, under Hibernate 6. It never becomes Postgres `text` automatically; use `@Column(length = 500)` or `columnDefinition = "text"` when you really mean longer.
:::

:::qa
How do schema changes reach production?
---
Flyway migrations: versioned SQL files applied once, in order, recorded in a history table. Hibernate runs with `ddl-auto=validate` and only checks; `update` and `create-drop` stay local.
:::

:::qa
How do secrets reach the datasource?
---
Through environment placeholders like `${DB_PASSWORD}` with no default, so a missing secret fails the boot loudly. The properties file in Git holds placeholders, never the real password.
:::

:::qa
What is the Hikari pool and what is its default size?
---
HikariCP is Boot's default connection pool; it keeps connections ready and lends them to threads. The default cap is 10 with a 30-second wait, and raising it to hide slow queries only overloads the database.
:::

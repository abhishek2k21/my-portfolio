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

The previous chapter ran on H2 without explaining the datasource URL. Interviewers ask about H2 in-memory properties, the Postgres JDBC URL, identity columns, and what a Java `String` really becomes. In a real job local runs use an in-memory database and shared environments a dedicated Postgres server. Here the program prints the H2 URL it opens, saves Meera, and prints id `1`. The Postgres part is a complete setup (profile file, Compose service, Flyway migration, run command) that connects on your machine; this build has no Postgres server, so it is shown as setup files, not faked as a print statement.

## Definition

H2 is an in-memory database used for fast local lessons, meaning the data lives inside the Java process and disappears as soon as the process stops. Postgres is a production database that runs on its own server, so your data stays intact after the application stops. The datasource URL tells Spring Boot which database to connect to.

A tiny example: the URL that actually runs here is `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`, and the first generated id is `1`.

## How it works

### H2 inside the process

`H2Url` sets `spring.datasource.url` to `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`, but only when the `postgres` profile is off (the guard in `main` checks `SPRING_PROFILES_ACTIVE` first). That guard matters: system properties beat profile files, so an unconditional H2 URL would silently override `application-postgres.properties` — profile on, still H2, `create-drop` overriding `validate`. Profile selection must win. `mem` means the database lives inside the JVM; `DB_CLOSE_DELAY=-1` keeps it alive while the JVM runs, even after the last connection closes. Username `sa` and empty password are H2 sample defaults, never production credentials. Boot infers the driver from the URL when the jar is on the classpath.

`ddl-auto=create-drop` creates tables at start and drops them on shutdown: fine for tests, dangerous on a shared server. `web-application-type=none` disables the web server (no HTTP endpoints here); `open-in-view=false` stops a view holding a session open.

After saving, the program prints three lines: the URL, id `1`, and the name `Meera`. The id is `1` because this is the first insert under the `IDENTITY` strategy (a second insert would be `2`, though this program only writes one row). Never manually set the id to a number like `7`—the generator owns that column.

### Identity and String columns

`@GeneratedValue(strategy = GenerationType.IDENTITY)` creates an identity column on H2; on Postgres the same annotation asks for an auto-generated number via an identity or `bigserial`-style column. The Java entity stays the same; only the server type changes.

A Java `String` maps to `varchar(255)` under Hibernate 6 on both databases, never Postgres `text` by magic. Longer than 255 characters fails on both until you say `@Column(length = 500)`, or `@Column(columnDefinition = "text")` for real `text` (tying the entity to Postgres).

### The real Postgres profile

`application-postgres.properties` loads only when `SPRING_PROFILES_ACTIVE=postgres` (chapter 7). `${DB_URL:...}` uses the `DB_URL` variable or the local default after the colon; `${DB_PASSWORD}` has no default on purpose, so the app refuses to start without it. With the Postgres driver on the classpath, Boot opens a real connection at startup; a wrong password or stopped server fails the boot loudly.

Schema changes in production belong to Flyway migrations: versioned SQL files like `V1__create_pg_row.sql` under `db/migration` (the profile file names that folder explicitly: `spring.flyway.locations=classpath:db/migration`), applied once, in order, and recorded in a history table. Hibernate then runs with `ddl-auto=validate`: it only checks that tables match the entities and changes nothing. Names must agree exactly: entity `@Table(name = "pg_row")`, migration creates `pg_row`, columns match field by field — `id bigint` identity, `name varchar(255) not null`, `fee integer not null`. A mismatched table name fails `validate` at boot with a missing-table error; that is a labelled mistake, not a working setup. `ddl-auto=update` is a local-dev convenience only; in production it can silently alter or drop things and leaves no reviewed history, so it never belongs on a shared database. On Boot 4.2 the pom needs `spring-boot-starter-flyway` plus `flyway-database-postgresql`; interview baseline Boot 3.x uses `flyway-core` plus `flyway-database-postgresql` instead, with versions managed by the parent in both cases. Order also matters before any of this runs: set `DB_PASSWORD` first, then `docker compose up`, then start the app with the `postgres` profile. This chapter's Compose file writes `POSTGRES_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD before docker compose up}`: the `:?` makes Compose fail during interpolation, before creating any container, with that error message if `DB_PASSWORD` is unset. So starting Compose first gives you an interpolation error and no container at all, not a database — Postgres never even gets the chance to refuse a fresh volume. Note that Compose reads a project `.env` file automatically but Spring Boot does not, so export the variable in the terminal (or source the `.env`) and run all three steps in that same terminal.

### Hikari pool basics

Boot's default pool is HikariCP: connections are expensive, so it keeps a few ready and lends them to threads. `maximum-pool-size=10` is the default cap; the 11th thread waits up to `connection-timeout` (30 seconds) before failing. Bigger is not better — each connection costs server memory, and a starting rule is pool near (CPU cores x 2). If requests queue, fix slow queries (N+1, chapter 19) before raising the cap.

| | H2 memory | Postgres |
| --- | --- | --- |
| What it is | A database inside this process | A database on its own server |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| When to use | A laptop test, this chapter | The shared library, when the server is up |
| Speed or memory | The data dies with the process | The data stays after the process |
| Common pitfall | Treating it as the shared data | Compose before `DB_PASSWORD` (interpolation error, no container created), or create-drop on that server |

Which one should you pick? Use H2 for fast local samples, and the `postgres` profile with Flyway and `validate` for anything shared. Never point `create-drop` or `update` at a shared database. In this build only `H2Url` runs; the Postgres files below are the real setup you run on your machine with Docker Compose (Docker itself is chapter 27).

The next chapter puts two saves inside a single transaction so that a failed payment rolls back both rows, while keeping the URL on H2.

## Example

First the H2 program that runs here. Guess: the URL, `1`, `Meera`. Then the real Postgres setup files.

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

`H2Url` reads the URL back from the environment, the same value it set. The id `1` is the first IDENTITY insert. The name is `Meera`. The Postgres files are not a program: `application-postgres.properties` reads `DB_URL`, `DB_USER`, and `DB_PASSWORD` from the environment, Compose starts a real Postgres 17 with a named volume so data survives restarts, Flyway runs `V1__create_pg_row.sql` once creating `pg_row`, and Hibernate validates the entity against that exact table instead of creating anything. Follow the three bash steps in order — export `DB_PASSWORD`, `docker compose up -d --wait`, app with `SPRING_PROFILES_ACTIVE=postgres` — and the same code connects to Postgres: it prints the Postgres URL (the guard leaves the profile in charge), and on a fresh volume the first row gets id `1`. Run again and a second Meera row gets id `2`; data survives with the volume. That Postgres run is expected by construction, not executed in this build (no Postgres/Docker here); the output above is the H2 run only. Trap: `POSTGRES_PASSWORD` applies only at first volume initialisation — changing `DB_PASSWORD` later does not change the stored password, so login fails until `ALTER USER` or deleting the volume (and its data).

Try it yourself, new situation. A teammate runs `docker compose up -d` first, sees Compose stop with the interpolation error `set DB_PASSWORD before docker compose up` and no `db` container created, then exports `DB_PASSWORD` and starts the app with the `postgres` profile — without re-running Compose. What fails, in what order do you fix it, and what does the app print if instead everything is started correctly on a fresh volume?

:::answer
Two failures stack. Compose started with no `DB_PASSWORD`, so `${DB_PASSWORD:?...}` failed during interpolation before any container was created — there is no container to revive, and exporting the variable afterwards starts nothing by itself. The app then fails to connect because no server is listening. Fix in order: export `DB_PASSWORD` in the terminal, `docker compose up -d --wait` so the healthcheck passes, then start the app with `SPRING_PROFILES_ACTIVE=postgres` in that same terminal. Started correctly on a fresh volume it prints the Postgres URL `jdbc:postgresql://localhost:5432/library`, then `1`, then `Meera` — the profile wins over the H2 defaults, Flyway has created `pg_row`, and `validate` passes because `@Table(name = "pg_row")` and the columns match the migration.
:::

## Common mistakes

- Hardcoding the Postgres password in properties, or running `docker compose up` before setting it. Export `DB_PASSWORD` first (Compose fails during interpolation on `${DB_PASSWORD:?...}`, before any container is created), then Compose, then the app in the same terminal; properties keep only `${DB_PASSWORD}`, with no default.
- Putting `create-drop` or `update` on a shared Postgres. Production is Flyway migrations plus `ddl-auto=validate`; `update` is local-dev only.
- Assuming `String` becomes Postgres `text`. Hibernate 6 makes `varchar(255)` on H2 and Postgres; say `@Column(length = ...)` or `columnDefinition = "text"` when you mean it.
- Removing `DB_CLOSE_DELAY`, then losing the memory database on the next connection.
- Raising the Hikari pool to 100 to hide slow queries. Fix the queries first; the pool cap protects the database.
- Setting the identity id yourself, then fighting the generator. Same family: letting a system property hardcode the H2 URL so it overrides the `postgres` profile, or a migration table name that does not match the entity's `@Table` name, so `validate` fails at boot.

## Summary

- **H2 URL and first id.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` is the URL the process opens; IDENTITY gives the first insert `1`, and the name is Meera.
- **Postgres profile.** Export `DB_PASSWORD` first (otherwise Compose fails at interpolation and creates no container), then `docker compose up -d --wait`, then the app with `SPRING_PROFILES_ACTIVE=postgres`: `application-postgres.properties` placeholders, the Compose service, and Flyway's `pg_row` (matching `@Table(name = "pg_row")`, so `validate` passes) actually connect when run in that order. System-property H2 defaults must never override the profile.
- **Types.** Identity on both; `String` is `varchar(255)` on both under Hibernate 6, never automatic `text`.
- **create-drop.** Only for this process. Production schema is Flyway plus `validate`; `update` is local-dev only.
- **Hikari.** Default pool cap 10, 30-second wait. Bigger pools protect nothing; fix slow queries first.

The next chapter keeps two saves in one transaction. A throw leaves a count of `0`.

## Practice

1. A card name is 300 characters long. The entity has a plain `String name` with no `@Column`. What happens on H2 and on Postgres, and what are two fixes?

:::answer
The insert fails on both. Hibernate 6 maps `String` to `varchar(255)` on H2 and on Postgres; it never becomes `text` automatically. Fix with `@Column(length = 500)` for a longer varchar on both, or `@Column(columnDefinition = "text")` if you accept tying the entity to Postgres, plus a Flyway migration that alters the column.
:::

2. New deploy, fresh Postgres volume. A teammate sets `spring.jpa.hibernate.ddl-auto=update` "so tables stay in sync", renames the migration table to `cards` while the entity still says `@Table(name = "pg_row")`, and starts Compose before exporting `DB_PASSWORD`. Name all three failures and the fix for each.

:::answer
First, Compose before `DB_PASSWORD`: `${DB_PASSWORD:?set DB_PASSWORD before docker compose up}` makes Compose fail during interpolation before creating any container, so Postgres never starts and there is nothing to revive; export the variable first, then `docker compose up -d --wait`, then the app. Second, `cards` versus `pg_row`: with `validate` Hibernate reports the missing `pg_row` table at boot, so migration and `@Table` name (and column names/types) must match exactly. Third, `update` on a shared database can silently change schema with no reviewed history; use `ddl-auto=validate` and let Flyway migrations (`V1__...sql`, `V2__...sql` under `db/migration`) create and alter tables once, in order, with a history table. `update` stays a local-dev convenience.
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
Flyway migrations: versioned SQL files applied once, in order, recorded in a history table. Hibernate runs with `ddl-auto=validate` and only checks, so the migration table and columns must match the entity exactly — `pg_row` in both the SQL and `@Table(name = "pg_row")` here. `update` and `create-drop` stay local, and no system property may hardcode the H2 URL over the active profile.
:::

:::qa
How do secrets reach the datasource?
---
Through environment placeholders like `${DB_PASSWORD}` with no default, so a missing secret fails the boot loudly. The properties file in Git holds placeholders, never the real password. Order matters too: export `DB_PASSWORD` before `docker compose up`, because `${DB_PASSWORD:?...}` makes Compose fail during interpolation before any container is created, and start the app from the same terminal so it sees the same variable.
:::

:::qa
What is the Hikari pool and what is its default size?
---
HikariCP is Boot's default connection pool; it keeps connections ready and lends them to threads. The default cap is 10 with a 30-second wait, and raising it to hide slow queries only overloads the database.
:::

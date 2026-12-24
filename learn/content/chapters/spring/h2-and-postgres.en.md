---
title: H2 and PostgreSQL
slug: h2-and-postgres
section: spring
description: The H2 URL is jdbc:h2:mem:cards and the first id is 1. The Postgres URL is printed and not opened.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

The previous chapter ran on H2 without explaining what the datasource URL actually means. A local test database on your laptop and a shared Postgres server are very different environments. Interviewers often ask about H2 in-memory properties, the Postgres JDBC URL, and the column types that differ between them—specifically identity columns and text columns. Where you'll see this in a real job: local runs use an in-memory database, while shared environments run on a dedicated Postgres server. Here, the first program prints the H2 URL it actually opens, saves Meera, and prints id `1`; the second prints a Postgres URL as text without opening it, because no Postgres server is running in this build environment.

## Definition

H2 is an in-memory database used for fast local lessons, meaning the data lives inside the Java process and disappears as soon as the process stops. Postgres is a production database that runs on its own server, so your data stays intact after the application stops. The datasource URL tells Spring Boot which database to connect to.

A tiny example: the URL that actually runs here is `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`, and the first generated id is `1`.

## How it works

### H2 inside the process

`H2Url` sets `spring.datasource.url` to `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`. The `mem` part means the database lives inside the JVM, and the fixed name `cards` keeps the URL identical on every run. Adding `DB_CLOSE_DELAY=-1` keeps the in-memory database alive for as long as the JVM is running, even after the last connection closes; without it, the database can vanish between two connections. The username `sa` and empty password are just H2 defaults for this sample—never treat them as production credentials. Because the H2 jar is on the classpath, Spring Boot infers the driver directly from the URL, so you only need to specify a driver class name when the URL does not identify it.

`ddl-auto=create-drop` creates tables when the process starts and drops them on shutdown, which is great for tests but dangerous on a shared server where it would wipe data. `web-application-type=none` disables the web server since there are no HTTP endpoints here, and `open-in-view=false` prevents any view layer from holding a database session open.

After saving, the program prints three lines: the URL, id `1`, and the name `Meera`. The id is `1` because this is the first insert under the `IDENTITY` strategy (a second insert would be `2`, though this program only writes one row). Never manually set the id to a number like `7`—the generator owns that column.

### Identity and text

`@GeneratedValue(strategy = GenerationType.IDENTITY)` creates an identity column on H2, and on Postgres the exact same Java annotation asks the database for an auto-generated number using an identity or `bigserial`-style column. Your Java entity stays the same while the underlying server type changes. This sample prints only the number `1` rather than the generated SQL, since exact DDL text can vary by Hibernate version.

A Java `String` typically maps to `varchar` on H2, whereas Postgres schemas commonly use `text`, which has no short length cap. A narrow `varchar` will truncate or reject long names, though `"Meera"` is short enough to fit in both. Again, the difference lives in the table schema rather than in the printed output.

### The Postgres URL, with no connection

`PgUrl` prints `jdbc:postgresql://localhost:5432/library` on its first line using `System.out.println`—it does not actually open a connection. It then configures the same H2 URL, saves Meera, and prints id `1`. In a real `postgres` profile, you would set `spring.datasource.url` to that Postgres URL and remove the H2 configuration. Because this build environment has no running Postgres server, attempting to open that URL would fail with a connection-refused error, so the first line is strictly text and the second line comes from H2.

`localhost:5432` is the standard Postgres port and `library` is the database name. Real usernames and passwords are omitted here—secrets always belong in environment variables, never hardcoded into a chapter.

| | H2 memory | Postgres |
| --- | --- | --- |
| What it is | A database inside this process | A database on its own server |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| When to use | A laptop test, this chapter | The shared library, when the server is up |
| Speed or memory | The data dies with the process | The data stays after the process |
| Common pitfall | Treating it as the shared data | Pointing create-drop at that server |

Which one should you pick? Use H2 for these local samples, and switch to the Postgres URL once an actual server is running—making sure `create-drop` is never enabled against it. In this build, only the URL printed by `H2Url` is opened; the Postgres URL in `PgUrl` is not executed.

The next chapter puts two saves inside a single transaction so that a failed payment rolls back both rows, while keeping the URL on H2.

## Example

First the URL that opens. Then the URL that is only text. Guess: the URL, `1`, `Meera`, then the Postgres text and `1`.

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
        // The Postgres URL is printed and not opened. H2 still runs.
        System.out.println("jdbc:postgresql://localhost:5432/library");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(PgUrl.class, args)) {
            PgRow row = ctx.getBean(PgRepo.class).save(new PgRow("Meera", 40));
            System.out.println(row.getId());
        }
    }
}
```

**Expected output**

```output
jdbc:postgresql://localhost:5432/library
1
```

`H2Url` reads the URL back from the environment, the same value it set. The id `1` is the first IDENTITY insert. The name is `Meera`. `PgUrl` prints the Postgres URL as text first. No socket opens. Then Meera is saved on H2 and the id is `1` again. The two programs are separate processes. Both use memory. Both write a first row.

Try it yourself. Why does the first line of `PgUrl` not open a database?

:::answer
It is System.out.println. spring.datasource.url is set to H2 after that line. This build has no Postgres server. If you made that URL the datasource, the connection would fail. The first line is text, and the id comes from H2.
:::

## Common mistakes

- Making the Postgres URL the datasource in this build. There is no server, so the process fails.
- Putting `create-drop` on a shared Postgres. The tables come down.
- Removing `DB_CLOSE_DELAY`, then losing the memory database on the next connection.
- Treating the empty password as a production secret. It is the default for this H2 sample.
- Setting the identity id yourself, then fighting the generator.
- Printing column-type SQL and making that text the test contract.

## Summary

- **H2 URL.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` is the URL the process opens.
- **First id.** IDENTITY gives the first insert `1`. The name is Meera.
- **Postgres line.** `PgUrl` prints the URL and does not open a socket.
- **Types.** H2 uses identity and varchar. Postgres uses identity or bigserial, and text. The Java annotation stays.
- **create-drop.** Only for this process. Not for a shared server.

The next chapter keeps two saves in one transaction. A throw leaves a count of `0`.

## Practice

1. What are the three lines from `H2Url`?

:::answer
jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1, then 1, then Meera. The URL is the one the program set. The id is the first IDENTITY insert. The name is the name that was saved. Postgres does not open in this program.
:::

2. Why does `PgUrl` print two lines when no server was started?

:::answer
The first line is the Postgres URL as text, so you can see what a profile would hold. The second line is 1, the first H2 id. The build does not start Postgres. The datasource stays H2, so the save works.
:::

## Interview Q&A

:::qa
What is the difference between H2 memory and Postgres?
---
H2 mem lives inside this JVM. The URL is jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1, and H2Url prints that URL. When the process stops, the data is gone. Postgres lives on its own server. The URL is jdbc:postgresql://localhost:5432/library. PgUrl prints it and does not open it, because this build has no server. The Java entity stays the same on both.
:::

:::qa
Why is DB_CLOSE_DELAY=-1 set?
---
A memory H2 database can drop when the last connection closes. -1 keeps it while the JVM is alive. H2Url saves in one connection style, and the delay is still there so a second call does not find the database gone. It does nothing for shared Postgres. There the data belongs to the server, not to the connection.
:::

:::qa
How does identity differ on H2 and Postgres?
---
The Java side stays GenerationType.IDENTITY. H2 builds an identity column. Postgres returns a number through identity or a bigserial-style column. H2Url and PgUrl both print a first id of 1, because both inserts run on H2. The Postgres URL never opened. The column SQL is not printed.
:::

:::qa
Why is a String varchar on H2 and text on Postgres?
---
H2 often maps a Java String to varchar, which has a length. Postgres text has no short cap like that. Meera fits on both. A long name can be cut by a tiny varchar. This sample does not print the type SQL, because that text is not a stable contract. The table states the difference. The output states the id and the name.
:::

:::qa
Why does create-drop not belong on the Postgres URL?
---
That setting builds the tables for the process and drops them on exit. On H2 memory that is fine, because the data dies anyway. On the shared Postgres it deletes cards. The Postgres URL in this chapter never becomes the datasource. When a server exists, put the URL in a profile and set ddl-auto to update or validate, not to create-drop.
:::

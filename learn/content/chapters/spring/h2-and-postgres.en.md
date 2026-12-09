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

The last chapter ran on H2 without saying what the URL means. A laptop test and the shared Postgres are different databases. An interviewer asks for the H2 memory properties, the Postgres URL, and the types that differ: identity and text. Where you'll see this in a real job: a local run uses memory, and the shared Postgres is its own server. This sample prints the URL it actually opens, saves Meera, and shows id `1`. The second program prints the Postgres URL and does not open it. Postgres is not installed for this build, so the database that runs is H2. The image and the server were not started here.

## Definition

H2 is an in-memory database for the lesson. The data lives inside this process. When the process stops, the data is gone. Postgres is the real database. It lives on its own server. The data is still there after the process stops. The datasource URL tells Boot which database to open.

A tiny example: the URL that runs is `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`, and the first id is `1`.

## How it works

### H2 inside the process

`H2Url` sets `spring.datasource.url` to `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1`. `mem` means the data is inside the JVM. The name `cards` is fixed, so the URL is the same on every run. `DB_CLOSE_DELAY=-1` keeps the database alive while the JVM is alive, even after the last connection closes. Without it, a memory database can disappear between two connections. The username is `sa` and the password is empty. That is the H2 default for this sample. Do not treat it as a production secret. The driver comes from the H2 jar. Boot picks the driver from the URL. You write the driver class name only when the URL does not say it. Here the URL is enough.

`ddl-auto=create-drop` builds tables for this process and drops them when the process closes. That is right for a test. On a shared server it deletes data. `web-application-type=none` is set because there is no HTTP here. `open-in-view=false` stops a view from holding a session. This program has no view.

After the save, the program prints three lines: the URL, the id `1`, and the name `Meera`. The id is `1` because this is the first insert and the strategy is `IDENTITY`. A second insert would be `2`. This program writes one row. Do not set the id to `7` yourself. The generator owns that column.

### Identity and text

`@GeneratedValue(strategy = GenerationType.IDENTITY)` builds an identity column on H2. On Postgres the same Java annotation still asks the server for a number, through identity or a bigserial-style column. The Java code does not change. The server type does. The sample prints the number `1`, not the column SQL. That SQL text can move with the version.

A Java `String` often becomes `varchar` on H2. On Postgres people use `text`, which has no short length cap. A tiny `varchar` cuts a long name or fails the insert. Meera is a short name, so it fits on both. This chapter does not print the column-type SQL. The difference is in the table, not in the output.

### The Postgres URL, with no connection

`PgUrl` prints `jdbc:postgresql://localhost:5432/library` as the first line. That is `System.out.println`, not a connection. Then the same H2 URL is set, Meera is saved, and the id `1` is printed. In a profile named `postgres` you would set `spring.datasource.url` to that Postgres URL and remove the H2 line. This chapter does not turn that profile on. The build has no Postgres server. If the URL were really opened, the connection would be refused and the program would fail. The first line is only text. The second line is the H2 id.

`localhost:5432` is the usual Postgres port. The database name is `library`. The user and the password are not in this print. Do not paste them into the chapter. A secret comes from the environment, not from the page.

| | H2 memory | Postgres |
| --- | --- | --- |
| What it is | A database inside this process | A database on its own server |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| When to use | A laptop test, this chapter | The shared library, when the server is up |
| Speed or memory | The data dies with the process | The data stays after the process |
| Common pitfall | Treating it as the shared data | Pointing create-drop at that server |

Which one should you pick? H2 for these samples. The Postgres URL when a server is actually running, and not with `create-drop` on that URL. This build does not open that URL. The URL `H2Url` prints is the one that runs. The first line of `PgUrl` does not run.

The next chapter puts two saves in one transaction. A short payment makes both rows disappear. The URL stays H2.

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

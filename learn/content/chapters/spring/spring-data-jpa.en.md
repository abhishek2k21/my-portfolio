---
title: Spring Data JPA
slug: spring-data-jpa
section: spring
description: An entity is a row. findByName is the query for that name. The page shows the first seat, and the total is two.
tags: [jpa, entity, repository, page]
template: concept
code: java
---

## Why it matters

Think of a translator at a counter. You speak Java objects; the database speaks rows and SQL. JPA is the translator, and Spring Data writes the translator's routine lines for you.

Earlier, the library API kept cards in an in-memory list that disappeared as soon as the process stopped. A real application needs a database table that can save cards and retrieve them later without copying raw SQL strings everywhere. Interviewers expect you to know entities, primary keys, repositories, derived queries, relationships, and pagination. Where you'll see this in a real job: Meera's fee of `40` is saved into a database row, and the next request reads that same row back. This sample uses H2 in memory so the data resets when the process exits, using the exact same JPA API that points to a Postgres URL in the next chapter (SQL text is omitted here because Hibernate's generated SQL can vary by version).

## Definition

JPA maps a Java class to a database table, while Spring Data maps repository method names to database queries. Instead of writing SQL yourself, you declare a method name on an interface and Spring Boot builds the query from that name.

Each table row becomes one Java object, with fields like `name` and `fee` mapped to separate columns.

A tiny example: `save` writes Meera's row, and `findByName("Meera")` returns her fee of `40`.

The pom needs the data-jpa starter (Hibernate and Spring Data come with it) plus a database driver. Versions are managed by the Boot 4.2.0 parent, so no `<version>` lines; the same artifacts work on the Boot 3.x interview baseline:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

## How it works

### The row and the id

`SaveRow` is marked with `@Entity`, telling Hibernate to map it to a database table. An empty constructor is required because Hibernate instantiates the object first and populates its fields afterward. The `id` field uses `@Id` and `@GeneratedValue(strategy = GenerationType.IDENTITY)` so the database assigns the primary key automatically rather than you setting it manually, while `name` and `fee` become regular columns. `JpaSave` saves one row and reads it back with `findByName`, printing `Meera` and `40` (skipping the `id`, since this program's contract focuses on the name and fee).

`SaveRepo` extends `JpaRepository<SaveRow, Long>`, and Spring Data generates the implementations for `save`, `findByName`, and other standard methods at runtime so you never write the class yourself. Method names like `findByName(String name)` follow a strict pattern—`findBy` followed by the exact field name—so a typo like `findByTitle` fails at startup instead of silently returning an empty list.

Who finds the repository? Not component scan: an interface is not a component. Spring Data's auto-configuration (`JpaRepositoriesAutoConfiguration`, switched on by the data-jpa starter) scans for repository interfaces starting from the `@SpringBootApplication` package and creates a proxy bean for each one. That is why `SaveRepo` needs no `@Repository` annotation, and why an interface in a package outside the application package is missed until you widen it with `@EnableJpaRepositories(basePackages = ...)` (ahead of teaching: you only need the mechanism name for interviews). Component scan still finds your `@Service` and `@RestController` classes; repositories and entities are picked up by their own auto-configuration.

### Two tables

`DeskRow` represents a desk named `mess`, and `SeatRow` represents a seat with a holder and a fee. `@ManyToOne` points from each seat to its desk, while `@OneToMany(mappedBy = "desk")` points from the desk back to its seats, with `mappedBy` indicating that the `desk` field on `SeatRow` owns the foreign key. Always set both sides of the relationship (`seat.setDesk(desk)` and `desk.getSeats().add(seat)`), because leaving one side empty can make the collection look empty after saving. Setting `cascade = CascadeType.ALL` ensures that saving the desk also saves its seats, so `JpaPage` can save the desk, reload it with `findWithSeatsByName("mess")`, and print the first seat's fee (`40`).

Fetch defaults matter in interviews: `@ManyToOne` and `@OneToOne` are `EAGER` by default, `@OneToMany` and `@ManyToMany` are `LAZY` by default. This code writes `fetch = FetchType.LAZY` explicitly on both sides, so the text and the code agree and nobody relies on a default. LAZY means the seats load only when you touch `getSeats()` while a session is open. Here `open-in-view` is `false`, so touching seats after the repository call would throw `LazyInitializationException`. The fix in `JpaPage` is a `@Query` with `join fetch`, which loads desk and seats in one query; `@EntityGraph(attributePaths = "seats")` on the repository method does the same job declaratively. EAGER everywhere is the lazy-looking shortcut that loads seats even when you only wanted the desk's name.

### The page

Calling `seats.save(new SeatRow("Asha", 30))` adds a second seat to the table. `PageRequest.of(0, 1, Sort.by("id"))` requests page zero of size one, sorted by `id`, returning `2` from `getTotalElements()` and `Meera` from `getContent().get(0).getHolder()` because Meera was saved first with the smaller id. Without `Sort`, the first row's order is not guaranteed. While `findAll()` as a `List` pulls every row into memory at once, a `Page` fetches only one slice plus a separate total count—use `Page` when there are more cards than fit on a single screen, and `findByName` when you only want one specific record.

### N+1: the query count tells the truth

Load 3 desks with `findAll()`, then touch each desk's LAZY seats inside a transaction (chapter 21 explains `@Transactional`; here it only keeps the session open). Hibernate fires 1 query for the desks plus 1 query per desk for its seats: 4 queries for 3 desks. That is the N+1 problem: 1 + N. With 100 desks it is 101 queries. `JpaNPlusOne` below counts real prepared statements through Hibernate statistics and prints `4`, then `1` for the `join fetch` version. The fix is `JOIN FETCH` in `@Query` or `@EntityGraph`, so related rows arrive in the first query. Never guess: count queries when a screen feels slow.

### Persistence context and dirty checking

Inside one transaction, Hibernate keeps a persistence context: a first-level cache of managed entities. Loading the same id twice returns the same Java object, and Hibernate remembers each entity's original state. If you change a managed entity's field, dirty checking notices at flush time and writes the UPDATE for you; no `save` call is needed (the transaction detail is chapter 21):

```java
@Transactional // chapter 21
public void raiseFee(Long id) {
    SaveRow row = repo.findById(id).orElseThrow();
    row.setFee(50); // dirty checking flushes this UPDATE at commit
}
```

Outside a transaction the entity is detached: changing its fields writes nothing until you `save` (merge) it back. Most "my update did not save" bugs are detached entities or a missing transaction.

### @Query, equals/hashCode, @Version, auditing

Derived names cover simple cases. For joins, aggregates, or updates, write JPQL (object language, not table SQL) with `@Query` and named parameters: `@Query("select s from SeatRow s where s.fee > :min") List<SeatRow> findCostly(@Param("min") int min);`. Native SQL is possible with `nativeQuery = true`, but it ties you to one database dialect.

Entity `equals`/`hashCode`: never base them on a generated id alone, because the id is null before the first save and changes after it, which breaks `HashSet` membership. Use a stable business key (like a unique email) if one exists, or a constant `hashCode` with id-based `equals` only after persist. Never include LAZY collections; touching them inside `hashCode` can fire queries or throw.

`@Version` adds optimistic locking: a version column that Hibernate checks on every update. If two transactions edit the same row, the second commit fails with `OptimisticLockException` instead of silently overwriting the first. Add `@Version private Long version;` to entities that users edit concurrently.

Auditing fills who/when columns for you: put `@EnableJpaAuditing` on a config class (ahead of teaching: config classes were chapter 4), then `@EntityListeners(AuditingEntityListener.class)` on the entity with `@CreatedDate private LocalDateTime createdAt;` and `@LastModifiedDate`. Hibernate/Spring Data set them on save; you never assign them by hand.

| | List | Page |
| --- | --- | --- |
| What it is | Every row in one list | One slice plus a total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| When to use | The table is small | More cards than one screen |
| Speed or memory | Every row sits in the list | One page in memory, the total is a count |
| Common pitfall | A growing table loads everything | Without Sort the first row moves |

Which one should you pick? Use `findByName` for a single record, a `Page` with `Sort.by("id")` for paginated screens, and a `List` only when you know the rows fit in a small handful.

`ddl-auto=create-drop` creates the tables when the process starts and drops them when it exits, so never use it on a shared database. `web-application-type=none` disables the web server since this chapter has no HTTP endpoints, and `jdbc:h2:mem:cards` keeps the database in memory. The next chapter swaps in a Postgres URL in that same slot while still running the sample on H2, and we avoid printing raw SQL because Hibernate's SQL output can change across versions. The contract here is simply `Meera`, `40`, a total of `2`, and a first holder of `Meera`.

## Example

One row by name, then a desk, a seat, and a page. Guess the print before you read it: the name, the fee, then the fee, the total, and the holder.

```java JpaSave.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.util.Optional;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class SaveRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public SaveRow() {}
    public SaveRow(String name, int fee) { this.name = name; this.fee = fee; }
    public String getName() { return name; }
    public int getFee() { return fee; }
}

interface SaveRepo extends JpaRepository<SaveRow, Long> {
    Optional<SaveRow> findByName(String name);
}

@SpringBootApplication
public class JpaSave {
    public static void main(String[] args) {
        // Read the card back by the method name findByName
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(JpaSave.class, args)) {
            SaveRepo repo = ctx.getBean(SaveRepo.class);
            repo.save(new SaveRow("Meera", 40));
            SaveRow row = repo.findByName("Meera").orElseThrow();
            System.out.println(row.getName());
            System.out.println(row.getFee());
        }
    }
}
```

**Expected output**

```output
Meera
40
```

```java JpaPage.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import java.util.ArrayList;
import java.util.List;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

@Entity
class DeskRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @OneToMany(mappedBy = "desk", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SeatRow> seats = new ArrayList<>();
    public DeskRow() {}
    public DeskRow(String name) { this.name = name; }
    public String getName() { return name; }
    public List<SeatRow> getSeats() { return seats; }
}

@Entity
class SeatRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String holder;
    private int fee;
    @ManyToOne(fetch = FetchType.LAZY)
    private DeskRow desk;
    public SeatRow() {}
    public SeatRow(String holder, int fee) { this.holder = holder; this.fee = fee; }
    public String getHolder() { return holder; }
    public int getFee() { return fee; }
    public void setDesk(DeskRow desk) { this.desk = desk; }
}

interface DeskRepo extends JpaRepository<DeskRow, Long> {
    @Query("select d from DeskRow d join fetch d.seats where d.name = :name")
    DeskRow findWithSeatsByName(@Param("name") String name);
}

interface SeatRepo extends JpaRepository<SeatRow, Long> {}

@SpringBootApplication
public class JpaPage {
    public static void main(String[] args) {
        // Page one is the first seat when the rows are sorted by id
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:page;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(JpaPage.class, args)) {
            DeskRepo desks = ctx.getBean(DeskRepo.class);
            SeatRepo seats = ctx.getBean(SeatRepo.class);
            DeskRow desk = new DeskRow("mess");
            SeatRow seat = new SeatRow("Meera", 40);
            seat.setDesk(desk);
            desk.getSeats().add(seat);
            desks.save(desk);
            DeskRow loaded = desks.findWithSeatsByName("mess");
            System.out.println(loaded.getSeats().get(0).getFee());
            seats.save(new SeatRow("Asha", 30));
            Page<SeatRow> page = seats.findAll(PageRequest.of(0, 1, Sort.by("id")));
            System.out.println(page.getTotalElements());
            System.out.println(page.getContent().get(0).getHolder());
        }
    }
}
```

**Expected output**

```output
40
2
Meera
```

`JpaSave` finds Meera by the method name. The fee column is `40`. `JpaPage` saves the desk `mess`, and Meera's seat goes with that save because cascade is on. The loaded desk's first seat has fee `40`. Asha is the second row, so the total is `2`. The sort is by id, so the first holder on the page is Meera, not Asha.

The third program counts queries. Three desks, one seat each: the LAZY loop prints `4` (1 for the desks, 3 for the seats), and the `join fetch` version prints `1`. That gap is N+1, measured, not guessed.
```java JpaNPlusOne.java run
package dev.learn.library;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SessionFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Entity
class DeskRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @OneToMany(mappedBy = "desk", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SeatRow> seats = new ArrayList<>();
    public DeskRow() {}
    public DeskRow(String name) { this.name = name; }
    public List<SeatRow> getSeats() { return seats; }
}

@Entity
class SeatRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String holder;
    @ManyToOne(fetch = FetchType.LAZY)
    private DeskRow desk;
    public SeatRow() {}
    public SeatRow(String holder) { this.holder = holder; }
    public void setDesk(DeskRow desk) { this.desk = desk; }
}

interface DeskRepo extends JpaRepository<DeskRow, Long> {
    @Query("select distinct d from DeskRow d join fetch d.seats")
    List<DeskRow> findAllWithSeats();
}

@Service
class DeskReader {
    private final DeskRepo desks;
    private final SessionFactory sessions;

    DeskReader(DeskRepo desks, EntityManagerFactory emf) {
        this.desks = desks;
        this.sessions = emf.unwrap(SessionFactory.class);
    }

    @Transactional(readOnly = true)
    public long lazyCount() {
        var stats = sessions.getStatistics();
        stats.clear();
        int seats = 0;
        for (DeskRow desk : desks.findAll()) {
            seats += desk.getSeats().size();
        }
        return stats.getPrepareStatementCount();
    }

    @Transactional(readOnly = true)
    public long joinFetchCount() {
        var stats = sessions.getStatistics();
        stats.clear();
        int seats = 0;
        for (DeskRow desk : desks.findAllWithSeats()) {
            seats += desk.getSeats().size();
        }
        return stats.getPrepareStatementCount();
    }
}

@SpringBootApplication
public class JpaNPlusOne {
    public static void main(String[] args) {
        // 3 desks, 1 seat each: lazy loading fires 1 + 3 queries, JOIN FETCH fires 1
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:nplus;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        System.setProperty("spring.jpa.properties.hibernate.generate_statistics", "true");
        try (var ctx = SpringApplication.run(JpaNPlusOne.class, args)) {
            DeskRepo desks = ctx.getBean(DeskRepo.class);
            for (String name : List.of("mess", "hall", "lab")) {
                DeskRow desk = new DeskRow(name);
                SeatRow seat = new SeatRow("Meera");
                seat.setDesk(desk);
                desk.getSeats().add(seat);
                desks.save(desk);
            }
            DeskReader reader = ctx.getBean(DeskReader.class);
            System.out.println(reader.lazyCount());
            System.out.println(reader.joinFetchCount());
        }
    }
}
```

**Expected output**

```output
4
1
```

Try it yourself. What is the total in `JpaPage`, and who is the first holder on the page?

:::answer
The total is 2. The first holder is Meera. Meera is saved with the desk first. Asha is saved after that. The sort is by id, so the smaller id comes first. The size is 1, so the content has one seat.
:::

## Common mistakes

- Setting only one side of the relationship, then seeing an empty list.
- Locking the order of `findAll` without `Sort`, or leaving out the empty constructor Hibernate needs.
- Saying component scan finds repositories. Spring Data auto-configuration does; the interface needs no `@Repository`.
- Leaving `@ManyToOne` on its EAGER default. Write LAZY explicitly on both sides.
- Looping over LAZY collections without `JOIN FETCH` or `@EntityGraph`. That is N+1: count the queries.
- Basing entity `equals`/`hashCode` on the generated id. It is null before save and breaks sets.

## Summary

- **Entity and memory.** `SaveRow` is the table and the database assigns the identity id; H2 is for this process and SQL is not printed.
- **Repository, page, discovery.** `findByName` is the query, the result is Meera and 40; the page total is 2, sorted by id the first holder is Meera; and Spring Data auto-configuration creates repository proxies, component scan does not.
- **Relationship.** The desk and the seat are set on both sides. Cascade saves the seat with the desk.
- **Fetch and N+1.** `@ManyToOne` defaults to EAGER, `@OneToMany` to LAZY; this code writes LAZY on both and loads seats with `join fetch`. 3 desks lazily touched = 4 queries; `JOIN FETCH`/`@EntityGraph` = 1. Count, do not guess.
- **Context.** Managed entities are dirty-checked and flushed; detached changes write nothing. `@Version` guards concurrent edits, `@CreatedDate` audits them.

The next chapter separates the H2 URL from the Postgres URL, and the database that actually runs stays H2.

## Practice

1. `JpaSave` is changed to save Ravi with fee 55 and call `findByName("Ravi")`. What prints, and who created the `SaveRepo` bean that answered?

:::answer
`Ravi` and then `55`. Spring Data's auto-configuration scanned the application package, found the `SaveRepo` interface, and created a proxy bean; component scan did not do it, and the interface carries no `@Repository`. The derived name `findByName` became the query.
:::

2. A screen loads 10 desks with `findAll()` and prints each desk's seat count inside a transaction. How many queries fire, and what one change brings it to 1?

:::answer
11 queries: 1 for the desks plus 1 per desk for its LAZY seats. That is N+1. Add `join fetch d.seats` in a `@Query` (or `@EntityGraph(attributePaths = "seats")`) and the seats arrive in the first query, so the count is 1.
:::

## Interview Q&A

:::qa
Who creates the repository bean: component scan or auto-configuration?
---
Spring Data auto-configuration. The data-jpa starter scans from the `@SpringBootApplication` package for repository interfaces and creates a proxy for each. Component scan finds `@Service` and `@RestController` classes, not repository interfaces.
:::

:::qa
What is a derived query, and when do you switch to @Query?
---
The method name is the query: `findByName` follows the `name` field, and a wrong field name fails at startup. Switch to `@Query` JPQL for joins, aggregates, or `join fetch`, with `@Param` for named parameters.
:::

:::qa
What are the fetch defaults, and what do you write?
---
`@ManyToOne` and `@OneToOne` default to EAGER; `@OneToMany` and `@ManyToMany` default to LAZY. I write `fetch = FetchType.LAZY` explicitly on both sides, then load what a screen needs with `JOIN FETCH` or `@EntityGraph`.
:::

:::qa
What is N+1 and how do you prove it?
---
One query loads N parents, then touching each LAZY collection fires N more queries: 3 desks took 4 queries in `JpaNPlusOne`. Hibernate statistics counted them, and `join fetch` brought the same screen to 1 query.
:::

:::qa
What is dirty checking?
---
Inside a transaction, Hibernate's persistence context tracks managed entities and their original state. Change a field and dirty checking flushes the UPDATE at commit without a `save` call; a detached entity's changes write nothing.
:::

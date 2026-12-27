---
title: Spring Data JPA
slug: spring-data-jpa
section: spring
description: Repositories are registered via @EnableJpaRepositories, @ManyToOne defaults to EAGER so set FetchType.LAZY, and JOIN FETCH or @EntityGraph prevents N+1 queries.
tags: [jpa, entity, repository, page]
template: concept
code: java
---

## Why it matters

Earlier, the library API kept cards in an in-memory list that disappeared as soon as the process stopped. A real application needs a database table that saves rows and loads them back without raw SQL scattered everywhere. Interviewers expect you to know how repositories are discovered, why `@ManyToOne` must be switched to `FetchType.LAZY`, how to stop the N+1 query trap with `JOIN FETCH` or `@EntityGraph`, how dirty checking works inside a persistence context, and how `@Version` and auditing protect concurrent writes. Where you'll see this in a real job: Meera's fee of `40` is saved into a row, updated inside a transaction via dirty checking, and paged cleanly without firing one query per child row.

## Definition

Think of JPA like a translator between your Java objects and database tables, and Spring Data JPA like an assistant who writes the repetitive lookup queries just by reading the method names on your interface.

Formally, JPA maps `@Entity` classes to relational tables, while Spring Data JPA auto-configuration (`@EnableJpaRepositories`) generates repository proxy beans at startup for interfaces extending `JpaRepository`. Each table row maps to one Java object with fields like `name` and `fee` mapped to columns.

A tiny example: `save` writes Meera's row, and `findByName("Meera")` returns her fee of `40`.

## How it works

### Boot 4.2.0 setup and repository discovery

With `spring-boot-starter-parent` `4.2.0` (using `jakarta.persistence.*`, and pairing `spring-boot-starter-webmvc` with `spring-boot-starter-data-jpa` compared to `spring-boot-starter-web` in Boot 3), add the JPA starter and H2:

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>4.2.0</version>
</parent>
<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
  </dependency>
  <dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
  </dependency>
</dependencies>
```

`@ComponentScan` only scans concrete classes (`@Service`, `@RestController`, `@Component`); it does not instantiate interfaces. Instead, `@SpringBootApplication` triggers Spring Data JPA auto-configuration (`@EnableJpaRepositories`), which scans the root package for `JpaRepository` interfaces and generates proxy beans at runtime. If your repositories live outside the `@SpringBootApplication` package, point `@EnableJpaRepositories(basePackages = "...")` (and `@EntityScan`) at them.

`SaveRow` is marked `@Entity` and needs a no-arg constructor so Hibernate can instantiate it. `@Id` with `GenerationType.IDENTITY` lets the database assign the primary key. Method names like `findByName(String name)` are parsed at startup, so a typo like `findByTitle` fails fast when the context boots.

### Relationships, LAZY default, and the N+1 problem

In JPA, `@OneToMany` defaults to `FetchType.LAZY`, **but `@ManyToOne` (and `@OneToOne`) defaults to `FetchType.EAGER`**. Leaving `@ManyToOne` at its default silently loads parent rows on every child query. Always declare `@ManyToOne(fetch = FetchType.LAZY)` so relationships stay lazy. Always set both sides (`seat.setDesk(desk)` and `desk.getSeats().add(seat)`).

Lazy loading alone does not stop the **N+1 problem**: if you fetch `N` desks with `findAll()` (1 query) and loop `desk.getSeats()` inside a transaction, Hibernate runs 1 extra `SELECT` per desk (`1 + N` queries total—for 3 desks, 4 queries; for 100 desks, 101 queries). Fix it by fetching the association in one query with `JOIN FETCH` or `@EntityGraph`:

```java
// 1 query total instead of 1 + N queries
@Query("SELECT DISTINCT d FROM DeskRow d JOIN FETCH d.seats")
List<DeskRow> findAllWithSeats();

@EntityGraph(attributePaths = "seats")
DeskRow findByName(String name);
```

### Persistence context, dirty checking, and @Query

Inside an open transaction (the **persistence context**), Hibernate keeps managed entities in a first-level cache. If you load `SaveRow` and call `row.setFee(50)` inside `@Transactional`, Hibernate's **dirty checking** detects the changed field and emits an `UPDATE` at flush/commit—no extra `repo.save(row)` call is needed.

When derived method names grow too long, write `@Query` with JPQL (entity/field names) or native SQL (table/column names):

```java
@Query("SELECT s FROM SaveRow s WHERE s.fee >= :minFee")
List<SaveRow> findHighFees(@Param("minFee") int minFee);

@Query(value = "SELECT * FROM save_row WHERE fee >= :minFee", nativeQuery = true)
List<SaveRow> findHighFeesNative(@Param("minFee") int minFee);
```

### Entity equals/hashCode, @Version, and auditing

Never put Lombok `@Data` or `@EqualsAndHashCode` on an `@Entity`: generated `equals`/`hashCode` uses all fields, which can trigger lazy collections, break `HashSet` membership when `id` changes from `null` to `1` after `save()`, and fail across Hibernate lazy proxies. Compare entity classes with `Hibernate.getClass(this) == Hibernate.getClass(o)` and match `id != null && id.equals(other.id)`, returning a constant `getClass().hashCode()`.

For concurrent edits, add `@Version private Long version;` so Hibernate checks the version on `UPDATE` and throws `OptimisticLockingFailureException` instead of silently overwriting another user's change. For audit timestamps, enable `@EnableJpaAuditing`, add `@EntityListeners(AuditingEntityListener.class)` on the entity, and annotate `@CreatedDate private Instant createdAt;`.

### Pagination

`PageRequest.of(0, 1, Sort.by("id"))` fetches one slice plus a count query, returning `2` from `getTotalElements()` and `Meera` first. Without `Sort`, row order is not guaranteed.

| | List | Page |
| --- | --- | --- |
| What it is | Every row in one list | One slice plus a total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| When to use | Small lookup tables | Paginated UI screens |
| Memory impact | Loads all rows at once | One page in memory, total is a count |
| Common pitfall | OOM on large tables | Unstable order without `Sort` |

## Example

One row by name, then a desk and seat with `FetchType.LAZY` loaded in one query via `@EntityGraph`, plus a sorted `Page`. Guess the output: `Meera`, `40`, `40`, `2`, `Meera`.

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

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import java.util.ArrayList;
import java.util.List;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class DeskRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @OneToMany(mappedBy = "desk", cascade = CascadeType.ALL)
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
    @EntityGraph(attributePaths = "seats")
    DeskRow findByName(String name);
}

interface SeatRepo extends JpaRepository<SeatRow, Long> {}

@SpringBootApplication
public class JpaPage {
    public static void main(String[] args) {
        // Keep @ManyToOne LAZY and fetch seats in one query with @EntityGraph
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
            DeskRow loaded = desks.findByName("mess");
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

Try it yourself. Why does `loaded.getSeats().get(0).getFee()` print `40` even though `open-in-view` is `false` and `seats` is `LAZY`?

:::answer
DeskRepo.findByName has @EntityGraph(attributePaths = "seats"), which joins and loads the seats collection in the single query that loaded the desk. Without @EntityGraph or JOIN FETCH, accessing a LAZY collection outside a transaction throws LazyInitializationException.
:::

## Common mistakes

- Assuming `@ComponentScan` registers `JpaRepository` interfaces; `@EnableJpaRepositories` auto-configuration creates those proxy beans.
- Leaving `@ManyToOne` without `fetch = FetchType.LAZY` (it defaults to `EAGER`) and causing N+1 queries or extra joins.
- Putting Lombok `@Data` on `@Entity`, breaking lazy proxies and `Set` lookups before/after `save()`.
- Calling `findAll()` and looping child collections inside a transaction, triggering `1 + N` queries instead of using `JOIN FETCH` or `@EntityGraph`.
- Relying on `findAll(PageRequest.of(0, 1))` without `Sort`, or forgetting a no-arg constructor on `@Entity`.

## Summary

- **Repository discovery.** `@EnableJpaRepositories` (auto-configured by `@SpringBootApplication`) creates proxy beans for `JpaRepository` interfaces, not `@ComponentScan`.
- **Lazy by rule.** `@ManyToOne` defaults to `EAGER`; always set `FetchType.LAZY` and load associations with `JOIN FETCH` or `@EntityGraph` to avoid N+1 queries.
- **Dirty checking.** Inside a persistence context (`@Transactional`), mutating a managed entity updates the row at flush without calling `save()`.
- **Entity safety.** Use proxy-safe `id`-based `equals`/`hashCode` (never `@Data`), `@Version` for optimistic locking, and `@CreatedDate` for auditing.
- **Queries & pages.** Use derived methods or `@Query` (JPQL/native), and `PageRequest` with `Sort` for paginated screens.

The next chapter configures PostgreSQL with Flyway migrations and HikariCP while keeping local tests fast on H2.

## Practice

1. Suppose you have 5 `DeskRow` records in the database and run `desks.findAll()`, then call `desk.getSeats().size()` for each desk inside `@Transactional`. How many SQL `SELECT` queries execute, and how do you reduce them to 1?

:::answer
6 queries execute (1 for all 5 desks + 5 queries for each desk's seats — the N+1 problem). Add @Query("SELECT DISTINCT d FROM DeskRow d JOIN FETCH d.seats") or @EntityGraph(attributePaths = "seats") to load all desks and seats in 1 query.
:::

2. In `JpaPage`, if you change `PageRequest.of(0, 1, Sort.by("id"))` to `PageRequest.of(1, 1, Sort.by("id").descending())`, what do `getTotalElements()` and `getContent().get(0).getHolder()` return?

:::answer
getTotalElements() is still 2 (total rows in the table). Sorting descending by id puts Asha (id 2) on page 0 and Meera (id 1) on page 1, so page 1's holder is Meera.
:::

## Interview Q&A

:::qa
How does Spring Boot find and implement JpaRepository interfaces?
---
@SpringBootApplication activates Spring Data JPA auto-configuration (@EnableJpaRepositories), not @ComponentScan. It scans the base package for interfaces extending JpaRepository and generates JDK dynamic proxy beans backed by SimpleJpaRepository at startup.
:::

:::qa
What is the N+1 problem and how do you fix it?
---
Loading N parent entities with 1 query and then accessing a LAZY child collection in a loop fires 1 extra SELECT per parent (1 + N queries total). Fix it by loading the association in a single query using JOIN FETCH in @Query or @EntityGraph(attributePaths = "..."), and always set @ManyToOne(fetch = FetchType.LAZY) since @ManyToOne defaults to EAGER.
:::

:::qa
What is dirty checking in the persistence context?
---
Inside a @Transactional method, Hibernate tracks loaded entities in the persistence context (first-level cache). When you modify a field on a managed entity, Hibernate compares snapshots at flush/commit and automatically issues an UPDATE without needing an explicit save() call.
:::

:::qa
Why should you avoid Lombok @Data on @Entity classes?
---
@Data generates equals, hashCode, and toString across all fields. That can trigger lazy collections outside a transaction, break HashSet/HashMap lookups when an entity's id changes from null to a generated value on save, and fail across Hibernate proxy subclasses.
:::

### Say this in the interview:

- "Spring Data JPA auto-configuration (`@EnableJpaRepositories`) registers repository proxies—`@ComponentScan` only scans concrete classes."
- "`@ManyToOne` defaults to `EAGER` in JPA, so I always set `FetchType.LAZY` and solve N+1 queries with `JOIN FETCH` or `@EntityGraph`."
- "Inside a persistence context, dirty checking flushes changes automatically; I avoid `@Data` on entities and use `@Version` for optimistic locking."

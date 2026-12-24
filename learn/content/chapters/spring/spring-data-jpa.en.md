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

Earlier, the library API kept cards in an in-memory list that disappeared as soon as the process stopped. A real application needs a database table that can save cards and retrieve them later without copying raw SQL strings everywhere. Interviewers expect you to know entities, primary keys, repositories, derived queries, relationships, and pagination. Where you'll see this in a real job: Meera's fee of `40` is saved into a database row, and the next request reads that same row back. This sample uses H2 in memory so the data resets when the process exits, using the exact same JPA API that points to a Postgres URL in the next chapter (SQL text is omitted here because Hibernate's generated SQL can vary by version).

## Definition

JPA maps a Java class to a database table, while Spring Data maps repository method names to database queries. Instead of writing SQL yourself, you declare a method name on an interface and Spring Boot builds the query from that name.

Each table row becomes one Java object, with fields like `name` and `fee` mapped to separate columns.

A tiny example: `save` writes Meera's row, and `findByName("Meera")` returns her fee of `40`.

## How it works

### The row and the id

`SaveRow` is marked with `@Entity`, telling Hibernate to map it to a database table. An empty constructor is required because Hibernate instantiates the object first and populates its fields afterward. The `id` field uses `@Id` and `@GeneratedValue(strategy = GenerationType.IDENTITY)` so the database assigns the primary key automatically rather than you setting it manually, while `name` and `fee` become regular columns. `JpaSave` saves one row and reads it back with `findByName`, printing `Meera` and `40` (skipping the `id`, since this program's contract focuses on the name and fee).

`SaveRepo` extends `JpaRepository<SaveRow, Long>`, and Spring Data generates the implementations for `save`, `findByName`, and other standard methods at runtime so you never write the class yourself. Method names like `findByName(String name)` follow a strict pattern—`findBy` followed by the exact field name—so a typo like `findByTitle` fails at startup instead of silently returning an empty list.

Because `@SpringBootApplication` lives in the same `dev.learn.library` package, Spring's component scan finds the repository interface automatically. An interface placed in a separate package stays hidden unless you explicitly widen the scan, so these samples keep everything in one package.

### Two tables

`DeskRow` represents a desk named `mess`, and `SeatRow` represents a seat with a holder and a fee. `@ManyToOne` points from each seat to its desk, while `@OneToMany(mappedBy = "desk")` points from the desk back to its seats, with `mappedBy` indicating that the `desk` field on `SeatRow` owns the foreign key. Always set both sides of the relationship (`seat.setDesk(desk)` and `desk.getSeats().add(seat)`), because leaving one side empty can make the collection look empty after saving. Setting `cascade = CascadeType.ALL` ensures that saving the desk also saves its seats, so `JpaPage` can save the desk, reload it with `findByName("mess")`, and print the first seat's fee (`40`).

`FetchType.EAGER` loads the seats together with the desk. This sample needs eager loading because `open-in-view` is `false` and the print runs outside the repository call that loaded the desk. The downside of `EAGER` is that even asking only for a desk's name loads every single seat, so in day-to-day code you should keep relationships `LAZY` and read them inside a method that opens a transaction (covered in the transactions chapter). `EAGER` is used here strictly so the fee can be printed cleanly.

### The page

Calling `seats.save(new SeatRow("Asha", 30))` adds a second seat to the table. `PageRequest.of(0, 1, Sort.by("id"))` requests page zero of size one, sorted by `id`, returning `2` from `getTotalElements()` and `Meera` from `getContent().get(0).getHolder()` because Meera was saved first with the smaller id. Without `Sort`, the first row's order is not guaranteed. While `findAll()` as a `List` pulls every row into memory at once, a `Page` fetches only one slice plus a separate total count—use `Page` when there are more cards than fit on a single screen, and `findByName` when you only want one specific record.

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

@Entity
class DeskRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @OneToMany(mappedBy = "desk", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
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
    @ManyToOne
    private DeskRow desk;
    public SeatRow() {}
    public SeatRow(String holder, int fee) { this.holder = holder; this.fee = fee; }
    public String getHolder() { return holder; }
    public int getFee() { return fee; }
    public void setDesk(DeskRow desk) { this.desk = desk; }
}

interface DeskRepo extends JpaRepository<DeskRow, Long> {
    DeskRow findByName(String name);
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

`JpaSave` finds Meera by the method name. The fee column is `40`. `JpaPage` saves the desk `mess`, and Meera's seat goes with that save because cascade is on. The loaded desk's first seat has fee `40`. Asha is the second row, so the total is `2`. The sort is by id, so the first holder on the page is Meera, not Asha.

Try it yourself. What is the total in `JpaPage`, and who is the first holder on the page?

:::answer
The total is 2. The first holder is Meera. Meera is saved with the desk first. Asha is saved after that. The sort is by id, so the smaller id comes first. The size is 1, so the content has one seat.
:::

## Common mistakes

- Printing generated SQL. That text can change with the version.
- Setting only one side of the relationship, then seeing an empty list.
- Locking the order of `findAll` without `Sort`.
- Leaving out the empty constructor. Hibernate cannot build the object.
- Loading a `List` for a large table when the screen needs a `Page`.
- Treating an in-memory H2 row as still there after the process exits.

## Summary

- **Entity.** `SaveRow` is the table. The database assigns the identity id.
- **Repository.** `findByName` is the query. The result is Meera and 40.
- **Relationship.** The desk and the seat are set on both sides. Cascade saves the seat with the desk.
- **Page.** The total is 2. Sorted by id, the first holder is Meera.
- **Memory.** H2 is for this process. SQL is not printed.

The next chapter separates the H2 URL from the Postgres URL, and the database that actually runs stays H2.

## Practice

1. What does `JpaSave` print, and why is the id absent?

:::answer
Meera and then 40. findByName returns the row for that name. The fee column is 40. The id is not printed, because this program's contract is the name and the fee. The database fills the identity. You do not set it.
:::

2. Where is Asha in `JpaPage`, and why is she missing from the page content?

:::answer
Asha is the second seat, so the total is 2. The page size is 1 and the sort is by id. Meera was saved first, so the first holder in the content is Meera. Asha would be on the next page, which this program does not ask for.
:::

## Interview Q&A

:::qa
What is a derived query?
---
The repository method name is the query. findByName with a String follows the name field on SaveRow. JpaSave reads Meera through that method and prints the fee 40. You do not write SQL. A name that points at the wrong field fails at startup. The test locks that contract, not the SQL text.
:::

:::qa
What is the difference between a List and a Page?
---
findAll as a List loads every row. PageRequest.of(0, 1, Sort.by("id")) loads one row, and getTotalElements reports the total. JpaPage prints a total of 2 and a first holder of Meera. Without Sort, the first row is not a promise. Use a Page for a screen. Use findByName for one name.
:::

:::qa
Why do you set both sides of the relationship?
---
The seat's desk and the desk's list are different fields. mappedBy means the owner is the seat's field. JpaPage calls seat.setDesk and list.add, then saves the desk. Cascade takes the seat along. Leave one side empty and the seats can look empty after the save. The printed 40 comes from the seat that loaded with the desk.
:::

:::qa
Why is the fetch EAGER, and why is that not the usual choice?
---
open-in-view is false, and the fee is printed after the call that loaded the desk. EAGER fills the seats in that same query, so getFee returns 40. Keep LAZY for ordinary reads, or a request for the desk name still loads every seat. Keeping the read inside a transaction is the next chapter. EAGER is here only for this print.
:::

:::qa
Why does create-drop not belong on a shared database?
---
That setting builds the tables for this process and drops them when the process closes. It is fine for memory H2, because the row dies with the process anyway. On a shared Postgres database it deletes data. The next chapter's sample shows a Postgres URL and still runs H2. SQL is not printed, because that text is not a stable contract.
:::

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

The library API kept cards in a list that dies with the process. When the process stops, the cards are gone. A job needs a table that can save a card and find it again, without a copied SQL string in every chapter. An interviewer asks for an entity, an id, a repository, a derived query, a relationship, and a page. Where you'll see this in a real job: Meera's fee of 40 is written into a row, and the next request reads that row. This sample uses H2 in memory, so the row is gone when the process stops. The API is the same one the next chapter points at a Postgres URL. The SQL text is not printed, because that text can change with the library version.

## Definition

JPA maps a Java class to a database table. Spring Data maps a method name on that class to a query. You do not write the query text. The name on the interface tells Boot which query to build.

Each row is one object. The name and the fee are separate columns. You say the method name. Spring Data builds the query from that name.

A tiny example: `save` writes Meera. `findByName("Meera")` returns the fee 40.

## How it works

### The row and the id

`SaveRow` is an `@Entity`. Hibernate builds a table from that class. An empty constructor is required, because Hibernate creates the object first and fills the fields after. The `id` has `@Id` and `@GeneratedValue(strategy = GenerationType.IDENTITY)`. The database assigns the number. You do not set the id. `name` and `fee` are columns. `JpaSave` saves one row and reads it with `findByName`. The print is `Meera` and then `40`. The id is not printed, because this program's contract is the name and the fee.

`SaveRepo` extends `JpaRepository<SaveRow, Long>`. Spring Data implements `save`, `findByName`, and the other methods. You do not write the class. The method `findByName(String name)` follows a rule: `findBy` plus the field `name`. A wrong field such as `findByTitle` fails at startup, rather than returning an empty list. That is why the name has to match the field.

`@SpringBootApplication` sits in the same package, `dev.learn.library`. The scan sees the repository interface. An interface in another package stays hidden until you widen the scan. These samples stay in one package.

### Two tables

`DeskRow` is a desk named `mess`. `SeatRow` is a seat with a holder and a fee. `@ManyToOne` points from the seat to the desk. `@OneToMany(mappedBy = "desk")` points from the desk to the seats. `mappedBy` means the owner is the seat's `desk` field. Set both sides: `seat.setDesk(desk)` and `desk.getSeats().add(seat)`. Leave one side empty and the list can look empty after the save. `cascade = CascadeType.ALL` means the seat is saved when the desk is saved. `JpaPage` saves the desk, reads it back with `findByName("mess")`, and prints the first seat's fee, `40`.

`FetchType.EAGER` loads the seats with the desk. This sample needs that because `open-in-view` is false and the print happens after the call that loaded the desk. The pitfall of EAGER is that asking for the desk name still loads every seat. Day to day, keep LAZY, and keep the read inside the method that opens a transaction. That transaction is a later chapter. EAGER is here only so the fee can be printed.

### The page

`seats.save(new SeatRow("Asha", 30))` adds a second row. There are now two seats. `PageRequest.of(0, 1, Sort.by("id"))` asks for page zero, size one, sorted by id. `getTotalElements()` is `2`. `getContent().get(0).getHolder()` is `Meera`, because Meera was saved first and has the smaller id. Without `Sort`, the first row is not a promise. `findAll()` as a `List` pulls every row into memory. A `Page` pulls one screen and keeps the total as a separate count. Use a page when there are more cards than one screen. Use `findByName` when you want one name.

| | List | Page |
| --- | --- | --- |
| What it is | Every row in one list | One slice plus a total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| When to use | The table is small | More cards than one screen |
| Speed or memory | Every row sits in the list | One page in memory, the total is a count |
| Common pitfall | A growing table loads everything | Without Sort the first row moves |

Which one should you pick? `findByName` for one name. A `Page` with `Sort.by("id")` for a screen. A `List` only when you know the rows fit in one handful.

`ddl-auto=create-drop` builds tables for this process and drops them when the process closes. Do not put that on a shared database. `web-application-type=none` is set because this chapter has no HTTP. The URL `jdbc:h2:mem:cards` is memory. The next chapter shows a Postgres URL in that same slot, and the sample still runs on H2. Do not print SQL. Hibernate's SQL text can change. The contract is `Meera`, `40`, a total of `2`, and a first holder of `Meera`.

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

---
title: Spring Data JPA
slug: spring-data-jpa
section: spring
description: Repositories @EnableJpaRepositories se milti hain, @ManyToOne default EAGER hai isliye FetchType.LAZY rakho, aur JOIN FETCH ya @EntityGraph N+1 rokta hai.
tags: [jpa, entity, repository, page]
template: concept
code: java
---

## Why it matters

Pichhle Library API mein cards in-memory list mein rehte the, jo process band hote hi gayab ho jaate the. Asli job mein database table chahiye jo rows save kare aur bina har jagah raw SQL likhe data wapas laaye. Interviewer aapse poochta hai ki repositories kaise discover hoti hain, `@ManyToOne` par `FetchType.LAZY` kyun zaroori hai, N+1 query trap ko `JOIN FETCH` ya `@EntityGraph` se kaise rokein, persistence context mein dirty checking kaise kaam karti hai, aur `@Version` ya auditing concurrent updates ko kaise bachate hain. Asli job mein Meera ki fee `40` save hoti hai, transaction ke andar dirty checking se update hoti hai, aur page bina har child row par alag query chalaye load hota hai.

## Definition

JPA ko ek translator samjho jo Java objects ko database tables se jodta hai, aur Spring Data JPA ko ek assistant jo interface ke method naam padh kar khud lookup queries likh deta hai.

Formally, JPA `@Entity` classes ko tables se map karta hai, jabki Spring Data JPA auto-configuration (`@EnableJpaRepositories`) startup par `JpaRepository` interfaces ke liye proxy beans banata hai. Har table row ek Java object banti hai jisme `name` aur `fee` jaise fields columns hote hain.

Chhota example: `save` Meera ki row likhta hai, aur `findByName("Meera")` uski fee `40` deta hai.

## How it works

### Boot 4.2.0 setup aur repository discovery

`spring-boot-starter-parent` `4.2.0` mein (`jakarta.persistence.*` use hota hai, aur Boot 3 ke `spring-boot-starter-web` ki jagah Boot 4.2.0 mein `spring-boot-starter-webmvc` ke saath `spring-boot-starter-data-jpa` aata hai), JPA starter aur H2 jodein:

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

`@ComponentScan` sirf concrete classes (`@Service`, `@RestController`, `@Component`) scan karta hai; woh interfaces ko bean nahi banata. Asal mein `@SpringBootApplication` Spring Data JPA auto-configuration (`@EnableJpaRepositories`) chalata hai, jo root package mein `JpaRepository` interfaces dhoondh kar runtime par proxy beans banata hai. Agar repositories kisi aur package mein hon toh `@EnableJpaRepositories(basePackages = "...")` (aur `@EntityScan`) lagayein.

`SaveRow` par `@Entity` laga hai aur khali constructor chahiye taaki Hibernate object bana sake. `@Id` aur `GenerationType.IDENTITY` database se id banwate hain. `findByName(String name)` jaisa method naam startup par parse hota hai, isliye `findByTitle` jaisi galti turant startup fail karti hai.

### Relationships, LAZY default, aur N+1 problem

JPA mein `@OneToMany` default `FetchType.LAZY` hai, **lekin `@ManyToOne` (aur `@OneToOne`) default `FetchType.EAGER` hota hai**. Agar `@ManyToOne` par `LAZY` na lagayein toh har child query mein parent apne aap load hota hai. Hamesha `@ManyToOne(fetch = FetchType.LAZY)` likhein aur relationship dono taraf set karein (`seat.setDesk(desk)` aur `desk.getSeats().add(seat)`).

Sirf `LAZY` rakhne se **N+1 problem** nahi rukti: agar aap `findAll()` se `N` desks laate ho (1 query) aur transaction ke andar loop mein `desk.getSeats()` padhte ho, toh Hibernate har desk ke liye 1 alag `SELECT` chalata hai (`1 + N` queries—3 desks ke liye 4 queries, 100 ke liye 101). Ise rokne ke liye `JOIN FETCH` ya `@EntityGraph` se 1 hi query mein load karein:

```java
// 1 + N ki jagah sirf 1 query
@Query("SELECT DISTINCT d FROM DeskRow d JOIN FETCH d.seats")
List<DeskRow> findAllWithSeats();

@EntityGraph(attributePaths = "seats")
DeskRow findByName(String name);
```

### Persistence context, dirty checking, aur @Query

Khule transaction (**persistence context**) ke andar Hibernate managed entities ko first-level cache mein track karta hai. Agar aap `SaveRow` load karke `@Transactional` method mein `row.setFee(50)` karein, toh Hibernate ki **dirty checking** badlav pakad kar flush/commit par khud `UPDATE` chala deti hai—alag se `repo.save(row)` ki zaroorat nahi hoti.

Jab derived method names lambe ho jaayein toh `@Query` mein JPQL (entity/field names) ya native SQL (table/column names) likhein:

```java
@Query("SELECT s FROM SaveRow s WHERE s.fee >= :minFee")
List<SaveRow> findHighFees(@Param("minFee") int minFee);

@Query(value = "SELECT * FROM save_row WHERE fee >= :minFee", nativeQuery = true)
List<SaveRow> findHighFeesNative(@Param("minFee") int minFee);
```

### Entity equals/hashCode, @Version, aur auditing

`@Entity` par kabhi Lombok `@Data` ya `@EqualsAndHashCode` mat lagayein: yeh saare fields par `equals`/`hashCode` banata hai, jo lazy collections trigger kar sakta hai, `save()` par `id` `null` se `1` badalne par `HashSet` tod sakta hai, aur Hibernate proxy classes par fail hota hai. `Hibernate.getClass(this) == Hibernate.getClass(o)` aur `id != null && id.equals(other.id)` check karein, aur `hashCode()` mein constant `getClass().hashCode()` dein.

Concurrent updates se bachne ke liye `@Version private Long version;` lagayein taaki do requests ek row badlein toh Hibernate `OptimisticLockingFailureException` throw kare. Auditing ke liye `@EnableJpaAuditing`, `@EntityListeners(AuditingEntityListener.class)`, aur `@CreatedDate private Instant createdAt;` use karein.

### Pagination

`PageRequest.of(0, 1, Sort.by("id"))` ek slice aur total count laata hai—`getTotalElements()` `2` aur pehli holder `Meera` deta hai. Bina `Sort` ke row order pakka nahi hota.

| | List | Page |
| --- | --- | --- |
| Kya hai | Saari rows ek list | Ek slice aur total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| Kab use karo | Chhoti lookup tables | Paginated UI screens |
| Memory asar | Saari rows ek saath | Ek page memory mein, total count |
| Common pitfall | Badi table par OOM | Bina `Sort` unstable order |

## Example

Pehle naam se ek row, phir `FetchType.LAZY` aur `@EntityGraph` se ek hi query mein desk aur seat, aur sorted `Page`. Guess: `Meera`, `40`, `40`, `2`, `Meera`.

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

Khud try karo. `open-in-view` `false` aur `seats` `LAZY` hone ke baad bhi `loaded.getSeats().get(0).getFee()` `40` kyun print karta hai?

:::answer
DeskRepo.findByName par @EntityGraph(attributePaths = "seats") laga hai, jo desk ke saath ek hi query mein seats ko join karke load kar leta hai. Bina @EntityGraph ya JOIN FETCH ke transaction ke bahar LAZY collection padhne par LazyInitializationException aata hai.
:::

## Common mistakes

- Yeh samajhna ki `@ComponentScan` `JpaRepository` interfaces register karta hai; yeh kaam `@EnableJpaRepositories` auto-configuration karti hai.
- `@ManyToOne` par `fetch = FetchType.LAZY` na lagana (default `EAGER` hota hai), jisse extra joins ya N+1 queries hoti hain.
- `@Entity` par Lombok `@Data` lagana, jo lazy proxies aur `save()` ke baad `Set` lookup tod deta hai.
- Transaction ke andar `findAll()` ke baad loop mein child collection padhna (`1 + N` queries) jab `JOIN FETCH` ya `@EntityGraph` chahiye.
- Bina `Sort` ke `PageRequest` use karna, ya `@Entity` par no-arg constructor bhool jaana.

## Summary

- **Repository discovery.** `@EnableJpaRepositories` (jo `@SpringBootApplication` chalu karta hai) `JpaRepository` ke proxy beans banata hai, `@ComponentScan` nahi.
- **Lazy by rule.** `@ManyToOne` default `EAGER` hai; hamesha `FetchType.LAZY` rakho aur N+1 se bachne ke liye `JOIN FETCH` ya `@EntityGraph` use karo.
- **Dirty checking.** Persistence context (`@Transactional`) mein managed entity badalne par flush par khud `UPDATE` chalta hai, `save()` zaroori nahi.
- **Entity safety.** Proxy-safe `id`-based `equals`/`hashCode` rakho (`@Data` mat lagao), `@Version` optimistic locking ke liye, aur `@CreatedDate` auditing ke liye.
- **Queries & pages.** Derived methods ya `@Query` (JPQL/native) use karo, aur paginated screens par `Sort` ke saath `PageRequest`.

Agla chapter PostgreSQL ko Flyway migrations aur HikariCP ke saath setup karta hai, jabki local tests H2 par hi rehte hain.

## Practice

1. Maan lo database mein 5 `DeskRow` records hain aur `@Transactional` mein `desks.findAll()` ke baad har desk par `desk.getSeats().size()` call hota hai. Kitni SQL `SELECT` queries chalengi, aur unhe 1 kaise karein?

:::answer
6 queries chalengi (1 saari 5 desks ke liye + 5 har desk ki seats ke liye — N+1 problem). @Query("SELECT DISTINCT d FROM DeskRow d JOIN FETCH d.seats") ya @EntityGraph(attributePaths = "seats") lagane se sab 1 query mein load ho jaayega.
:::

2. `JpaPage` mein agar `PageRequest.of(0, 1, Sort.by("id"))` ko `PageRequest.of(1, 1, Sort.by("id").descending())` kar dein, toh `getTotalElements()` aur `getContent().get(0).getHolder()` kya denge?

:::answer
getTotalElements() ab bhi 2 hoga (table ki total rows). Descending id sort par page 0 par Asha (id 2) aur page 1 par Meera (id 1) aayegi, isliye page 1 ki holder Meera hogi.
:::

## Interview Q&A

:::qa
Spring Boot JpaRepository interfaces ko kaise dhoondhta aur implement karta hai?
---
@SpringBootApplication Spring Data JPA auto-configuration (@EnableJpaRepositories) chalata hai, @ComponentScan nahi. Yeh base package mein JpaRepository interfaces scan karke startup par SimpleJpaRepository backed JDK dynamic proxy beans banata hai.
:::

:::qa
N+1 problem kya hai aur ise kaise fix karte hain?
---
1 query se N parents laane ke baad loop mein LAZY child collection padhne par har parent ke liye 1 extra SELECT chalta hai (total 1 + N queries). Ise @Query mein JOIN FETCH ya @EntityGraph(attributePaths = "...") se 1 query mein load karke fix karte hain, aur @ManyToOne par hamesha FetchType.LAZY rakhte hain kyunki uska default EAGER hai.
:::

:::qa
Persistence context mein dirty checking kya hoti hai?
---
@Transactional method ke andar Hibernate loaded entities ko persistence context (first-level cache) mein track karta hai. Agar aap managed entity ka field badalte ho, toh flush/commit par Hibernate snapshot compare karke khud UPDATE chala deta hai, bina save() call kiye.
:::

:::qa
@Entity classes par Lombok @Data kyun nahi lagana chahiye?
---
@Data saare fields par equals, hashCode, aur toString banata hai. Isse transaction ke bahar lazy collections trigger ho sakti hain, save() par id null se generated value badalne par HashSet toot sakta hai, aur Hibernate lazy proxies par equals fail hota hai.
:::

### Interview me ye bolo:

- "Spring Data JPA auto-configuration (`@EnableJpaRepositories`) repository proxies banata hai—`@ComponentScan` sirf concrete classes scan karta hai."
- "`@ManyToOne` default `EAGER` hota hai, isliye main hamesha `FetchType.LAZY` rakhta hoon aur N+1 queries `JOIN FETCH` ya `@EntityGraph` se solve karta hoon."
- "Persistence context mein dirty checking updates khud flush karti hai; main entities par `@Data` avoid karta hoon aur concurrent writes ke liye `@Version` use karta hoon."

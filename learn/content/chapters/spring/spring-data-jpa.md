---
title: Spring Data JPA
slug: spring-data-jpa
section: spring
description: Entity ek row hai. findByName us naam ki query hai. Page pehli seat dikhati hai, total do hai.
tags: [jpa, entity, repository, page]
template: concept
code: java
---

## Why it matters

Counter par khada translator socho. Tum Java objects bolte ho; database rows aur SQL bolta hai. JPA translator hai, aur Spring Data translator ki roz wali lines tumhare liye likh deta hai.

Pichhle Library API mein cards ek in-memory list mein rehte the, jo process band hote hi gayab ho jaate the. Asli job mein ek aisi database table chahiye hoti hai jo data save kare aur dubara dhoondh kar laaye, bina har jagah raw SQL copy kiye. Interviewer aapse entity, id, repository, derived query, relationship, aur pagination ke baare mein poochta hai. Asli job mein Meera ki fee `40` ek row mein save hoti hai, aur agla request wahi row database se padhta hai. Yeh sample H2 in-memory database use karta hai taaki process band hote hi data reset ho jaaye, aur yahi same JPA API agle chapter mein Postgres URL se judegi (yahan SQL text print nahi hota kyunki woh library version ke saath badal sakta hai).

## Definition

JPA ek Java class ko database table se map karta hai, aur Spring Data repository interface ke method naam ko database query se jodta hai. Aapko khud SQL likhne ki zaroorat nahi hoti—aap interface par sirf method ka naam likhte ho aur Spring Boot usse query bana deta hai.

Har table row ek Java object ban jaati hai, aur `name` ya `fee` jaise fields uske alag-alag columns hote hain.

Chhota example: `save` Meera ka data likhta hai, aur `findByName("Meera")` uski fee `40` wapas deta hai.

Pom ko data-jpa starter chahiye (Hibernate aur Spring Data usi ke saath aate hain) aur ek database driver. Versions Boot 4.2.0 parent manage karta hai, isliye `<version>` lines nahi; wahi artifacts Boot 3.x interview baseline par bhi chalte hain:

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

### Row aur id

`SaveRow` par `@Entity` laga hai, jisse Hibernate is class se ek table banata hai. Isme ek khali constructor hona zaroori hai kyunki Hibernate pehle object banata hai aur baad mein uske fields bharta hai. `id` par `@Id` aur `@GeneratedValue(strategy = GenerationType.IDENTITY)` laga hai taaki database khud number assign kare aur aapko id set na karni pade, jabki `name` aur `fee` table ke columns bante hain. `JpaSave` ek row save karta hai aur `findByName` se padh kar `Meera` aur `40` print karta hai—yahan id print nahi hoti kyunki is program ka contract sirf naam aur fee dikhana hai.

`SaveRepo` `JpaRepository<SaveRow, Long>` ko extend karta hai, aur Spring Data runtime par `save`, `findByName`, aur baaki methods khud implement kar deta hai taaki aapko class na likhni pade. `findByName(String name)` ek strict rule follow karta hai: `findBy` ke saath exact field naam `name`. Agar aap `findByTitle` jaisa galat naam likhoge, toh woh khali list dene ke bajay startup par hi fail ho jaayega.

Repository ko kaun dhoondhta hai? Component scan nahi: interface koi component nahi hota. Spring Data ki auto-configuration (`JpaRepositoriesAutoConfiguration`, data-jpa starter se chalu) `@SpringBootApplication` package se shuru karke repository interfaces dhoondhti hai aur har ek ke liye proxy bean banati hai. Isi liye `SaveRepo` ko `@Repository` annotation nahi chahiye, aur application package ke bahar rakha interface tab tak miss hota hai jab tak `@EnableJpaRepositories(basePackages = ...)` se scope na badhao (ahead of teaching: interview ke liye sirf mechanism ka naam chahiye). Component scan ab bhi tumhari `@Service` aur `@RestController` classes dhoondhta hai; repositories aur entities apni auto-configuration se uthte hain.

### Do tables

`DeskRow` ek desk hai jiska naam `mess` hai, aur `SeatRow` ek seat hai jisme holder aur fee hote hain. `@ManyToOne` seat se desk ki taraf point karta hai, aur `@OneToMany(mappedBy = "desk")` desk se seats ki taraf—`mappedBy` batata hai ki foreign key ka owner `SeatRow` ka `desk` field hai. Relationship dono taraf set karo (`seat.setDesk(desk)` aur `desk.getSeats().add(seat)`), warna ek taraf chhod dene par save ke baad list khali dikh sakti hai. `cascade = CascadeType.ALL` ka matlab hai ki desk save karne par uski seats bhi apne aap save ho jaati hain, isliye `JpaPage` desk save karke `findWithSeatsByName("mess")` se use padhta hai aur pehli seat ki fee `40` print karta hai.

Fetch defaults interview mein matter karte hain: `@ManyToOne` aur `@OneToOne` default se `EAGER` hain, `@OneToMany` aur `@ManyToMany` default se `LAZY`. Yeh code dono taraf `fetch = FetchType.LAZY` saaf likhta hai, taaki text aur code ek baat kahein aur koi default par bharosa na kare. LAZY ka matlab seats tabhi load hongi jab session khula ho aur tum `getSeats()` chhuo. Yahan `open-in-view` `false` hai, isliye repository call ke baad seats chhuna `LazyInitializationException` dega. `JpaPage` ka fix `@Query` mein `join fetch` hai, jo desk aur seats ek query mein laata hai; repository method par `@EntityGraph(attributePaths = "seats")` wahi kaam declaratively karta hai. Har jagah EAGER woh shortcut hai jo sirf desk ka naam chahiye ho tab bhi seats kheench laata hai.

### Page

`seats.save(new SeatRow("Asha", 30))` table mein doosri seat jodta hai. `PageRequest.of(0, 1, Sort.by("id"))` id ke hisaab se sort karke page zero aur size ek maangta hai, jisme `getTotalElements()` `2` deta hai aur `getContent().get(0).getHolder()` `Meera` deta hai kyunki Meera pehle save hui thi aur uski id chhoti hai. Bina `Sort` ke pehli row ka order fixed nahi hota. `findAll()` ek `List` ke roop mein saari rows ek saath memory mein le aata hai, jabki `Page` sirf ek slice laata hai aur total count alag rakhta hai—jab cards ek screen se zyada hon toh `Page` use karo, aur jab sirf ek naam dhoondhna ho toh `findByName`.

### N+1: query count sach bolta hai

`findAll()` se 3 desks load karo, phir transaction ke andar har desk ki LAZY seats chhuo (chapter 21 `@Transactional` samjhata hai; yahan woh sirf session khula rakhta hai). Hibernate desks ke liye 1 query aur har desk ki seats ke liye 1-1 query chalata hai: 3 desks par 4 queries. Yahi N+1 problem hai: 1 + N. 100 desks par 101 queries. Neeche `JpaNPlusOne` Hibernate statistics se asli prepared statements gin kar `4` print karta hai, phir `join fetch` version par `1`. Fix `@Query` mein `JOIN FETCH` ya `@EntityGraph` hai, taaki related rows pehli query mein aa jaayein. Andaza mat lagao: screen slow lage to queries gino.

### Persistence context aur dirty checking

Ek transaction ke andar Hibernate persistence context rakhta hai: managed entities ka first-level cache. Ek hi id do baar load karne par wahi Java object milta hai, aur Hibernate har entity ki original state yaad rakhta hai. Managed entity ka field badlo to dirty checking flush time par notice karke UPDATE khud likh deta hai; `save` call nahi chahiye (transaction ki detail chapter 21 hai):

```java
@Transactional // chapter 21
public void raiseFee(Long id) {
    SaveRow row = repo.findById(id).orElseThrow();
    row.setFee(50); // dirty checking flushes this UPDATE at commit
}
```

Transaction ke bahar entity detached hai: uske fields badalne se kuch nahi likhta jab tak use `save` (merge) karke wapas na do. Zyada tar "mera update save nahi hua" bugs detached entity ya missing transaction hote hain.

### @Query, equals/hashCode, @Version, auditing

Derived naam simple cases sambhalte hain. Joins, aggregates, ya updates ke liye `@Query` mein JPQL (object language, table SQL nahi) named parameters ke saath likho: `@Query("select s from SeatRow s where s.fee > :min") List<SeatRow> findCostly(@Param("min") int min);`. Native SQL `nativeQuery = true` se mumkin hai, par woh tumhe ek database dialect se baandh deta hai.

Entity `equals`/`hashCode`: unhe kabhi sirf generated id par mat banao, kyunki pehle save se pehle id null hoti hai aur baad mein badal jaati hai, jo `HashSet` membership tod deta hai. Stable business key (jaise unique email) ho to woh use karo, ya constant `hashCode` rakho aur id-based `equals` sirf persist ke baad. LAZY collections kabhi shamil mat karo; `hashCode` ke andar unhe chhuna queries chala sakta hai ya throw kar sakta hai.

`@Version` optimistic locking jodta hai: ek version column jo Hibernate har update par check karta hai. Do transactions ek hi row edit karein to doosra commit pehle ko chup chaap overwrite karne ke bajay `OptimisticLockException` se fail hota hai. Jin entities ko users saath-saath edit karte hain un par `@Version private Long version;` lagao.

Auditing who/when columns tumhare liye bharta hai: config class par `@EnableJpaAuditing` lagao (ahead of teaching: config classes chapter 4 mein thi), phir entity par `@EntityListeners(AuditingEntityListener.class)` ke saath `@CreatedDate private LocalDateTime createdAt;` aur `@LastModifiedDate`. Save par Spring Data inhe set karta hai; tum haath se kabhi assign nahi karte.

| | List | Page |
| --- | --- | --- |
| Kya hai | Saari rows ek list | Ek slice aur total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| Kab use karo | Table chhoti ho | Ek screen se zyada cards hon |
| Speed ya memory | Har row list mein | Ek page memory mein, total alag count |
| Common pitfall | Badi table sab load karti hai | Bina Sort pehli row hilti hai |

Kaun sa chunoon? Ek record ke liye `findByName`, paginated screen ke liye `Sort.by("id")` ke saath `Page`, aur `List` sirf tab jab aapko pata ho ki rows bahut kam hain.

`ddl-auto=create-drop` process shuru hone par tables banata hai aur band hone par delete kar deta hai, isliye ise shared database par kabhi mat lagana. `web-application-type=none` isliye set hai kyunki is chapter mein koi HTTP endpoint nahi hai, aur `jdbc:h2:mem:cards` database ko memory mein rakhta hai. Agle chapter mein isi jagah Postgres ka URL dikhega jabki sample phir bhi H2 par chalega, aur hum raw SQL print nahi karte kyunki Hibernate ka SQL text versions ke saath badal sakta hai. Yahan ka contract sirf `Meera`, `40`, total `2`, aur pehla holder `Meera` hai.

## Example

Pehle ek row naam se. Phir desk, seat, aur page. Print se pehle guess karo: naam, fee, phir fee, total, holder.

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

`JpaSave` method ke naam se Meera dhoondhta hai. Fee column `40` hai. `JpaPage` desk `mess` save karta hai aur seat Meera usi save mein jaati hai, kyunki cascade on hai. Loaded desk ki pehli seat ka fee `40` hai. Asha doosri row hai, isliye total `2` hai. Sort id pe hai, isliye page ki pehli holder Meera hai, Asha nahi.

Teesra program queries ginta hai. Teen desks, har ek ki ek seat: LAZY loop `4` print karta hai (desks ke liye 1, seats ke liye 3), aur `join fetch` version `1` print karta hai. Yahi farq N+1 hai, naapa hua, andaza nahi.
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

Khud try karo. `JpaPage` ka total kitna hai, aur page ki pehli holder kaun hai?

:::answer
Total 2 hai. Pehli holder Meera hai. Meera desk ke saath pehle save hoti hai. Asha baad mein aati hai. Sort id pe hai, isliye chhoti id pehle aati hai. Size 1 hai, isliye content mein sirf ek seat hai.
:::

## Common mistakes

- Relationship ki ek hi taraf set karna, phir khali list dekhna.
- `findAll` ka order bina `Sort` ke lock karna, ya woh khali constructor chhod dena jo Hibernate ko chahiye.
- Yeh kehna ki component scan repositories dhoondhta hai. Spring Data auto-configuration dhoondhti hai; interface ko `@Repository` nahi chahiye.
- `@ManyToOne` ko uske EAGER default par chhod dena. Dono taraf LAZY saaf likho.
- LAZY collections par bina `JOIN FETCH` ya `@EntityGraph` ke loop chalana. Yahi N+1 hai: queries gino.
- Entity `equals`/`hashCode` generated id par banana. Save se pehle woh null hoti hai aur sets todti hai.

## Summary

- **Entity aur memory.** `SaveRow` table hai, identity id database deti hai; H2 is process ke liye hai aur SQL print nahi hota.
- **Repository, page, discovery.** `findByName` method ka naam hi query hai, result Meera aur 40 hai; page total 2 hai, sort id pe pehli holder Meera hai; aur Spring Data auto-configuration repository proxies banati hai, component scan nahi.
- **Relationship.** Desk aur seat dono taraf jude hain. Cascade seat ko desk ke saath save karta hai.
- **Fetch aur N+1.** `@ManyToOne` default EAGER, `@OneToMany` default LAZY; yeh code dono par LAZY likhta hai aur seats `join fetch` se laata hai. 3 desks lazily chhuo = 4 queries; `JOIN FETCH`/`@EntityGraph` = 1. Gino, andaza mat lagao.
- **Context.** Managed entities dirty-check hokar flush hoti hain; detached badlav kuch nahi likhte. `@Version` concurrent edits bachata hai, `@CreatedDate` unhe audit karta hai.

Agla chapter H2 ka URL aur Postgres ka URL alag karega, aur chalne wala database H2 hi rahega.

## Practice

1. `JpaSave` badal kar Ravi ko fee 55 ke saath save karta hai aur `findByName("Ravi")` call karta hai. Kya print hoga, aur jawab dene wala `SaveRepo` bean kisne banaya?

:::answer
`Ravi` aur phir `55`. Spring Data ki auto-configuration ne application package scan karke `SaveRepo` interface dhoondha aur proxy bean banaya; component scan ne nahi, aur interface par `@Repository` bhi nahi hai. Derived naam `findByName` query ban gaya.
:::

2. Ek screen `findAll()` se 10 desks load karke transaction ke andar har desk ki seat count print karti hai. Kitni queries chalengi, aur kaunsa ek badlav use 1 par laayega?

:::answer
11 queries: desks ke liye 1 aur har desk ki LAZY seats ke liye 1-1. Yahi N+1 hai. `@Query` mein `join fetch d.seats` jodo (ya `@EntityGraph(attributePaths = "seats")`) aur seats pehli query mein aa jaayengi, count 1 ho jaayega.
:::

## Interview Q&A

:::qa
Repository bean kaun banata hai: component scan ya auto-configuration?
---
Spring Data auto-configuration. Data-jpa starter `@SpringBootApplication` package se repository interfaces dhoondhta hai aur har ek ke liye proxy banata hai. Component scan `@Service` aur `@RestController` classes dhoondhta hai, repository interfaces nahi.
:::

:::qa
Derived query kya hai, aur @Query par kab jaate ho?
---
Method ka naam hi query hai: `findByName` `name` field ko follow karta hai, aur galat field naam startup par fail hota hai. Joins, aggregates, ya `join fetch` ke liye `@Query` JPQL par jao, named parameters ke liye `@Param` ke saath.
:::

:::qa
Fetch defaults kya hain, aur tum kya likhte ho?
---
`@ManyToOne` aur `@OneToOne` default EAGER hain; `@OneToMany` aur `@ManyToMany` default LAZY. Main dono taraf `fetch = FetchType.LAZY` saaf likhta hoon, phir screen ko jo chahiye woh `JOIN FETCH` ya `@EntityGraph` se laata hoon.
:::

:::qa
N+1 kya hai aur use saabit kaise karte ho?
---
Ek query N parents laati hai, phir har LAZY collection chhuna N aur queries chalata hai: `JpaNPlusOne` mein 3 desks par 4 queries lagi. Hibernate statistics ne unhe gina, aur `join fetch` wahi screen 1 query par le aaya.
:::

:::qa
Dirty checking kya hai?
---
Transaction ke andar Hibernate ka persistence context managed entities aur unki original state track karta hai. Field badlo to dirty checking commit par bina `save` call ke UPDATE flush kar deta hai; detached entity ke badlav kuch nahi likhte.
:::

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

Pichhle Library API mein cards ek in-memory list mein rehte the, jo process band hote hi gayab ho jaate the. Asli job mein ek aisi database table chahiye hoti hai jo data save kare aur dubara dhoondh kar laaye, bina har jagah raw SQL copy kiye. Interviewer aapse entity, id, repository, derived query, relationship, aur pagination ke baare mein poochta hai. Asli job mein Meera ki fee `40` ek row mein save hoti hai, aur agla request wahi row database se padhta hai. Yeh sample H2 in-memory database use karta hai taaki process band hote hi data reset ho jaaye, aur yahi same JPA API agle chapter mein Postgres URL se judegi (yahan SQL text print nahi hota kyunki woh library version ke saath badal sakta hai).

## Definition

JPA ek Java class ko database table se map karta hai, aur Spring Data repository interface ke method naam ko database query se jodta hai. Aapko khud SQL likhne ki zaroorat nahi hoti—aap interface par sirf method ka naam likhte ho aur Spring Boot usse query bana deta hai.

Har table row ek Java object ban jaati hai, aur `name` ya `fee` jaise fields uske alag-alag columns hote hain.

Chhota example: `save` Meera ka data likhta hai, aur `findByName("Meera")` uski fee `40` wapas deta hai.

## How it works

### Row aur id

`SaveRow` par `@Entity` laga hai, jisse Hibernate is class se ek table banata hai. Isme ek khali constructor hona zaroori hai kyunki Hibernate pehle object banata hai aur baad mein uske fields bharta hai. `id` par `@Id` aur `@GeneratedValue(strategy = GenerationType.IDENTITY)` laga hai taaki database khud number assign kare aur aapko id set na karni pade, jabki `name` aur `fee` table ke columns bante hain. `JpaSave` ek row save karta hai aur `findByName` se padh kar `Meera` aur `40` print karta hai—yahan id print nahi hoti kyunki is program ka contract sirf naam aur fee dikhana hai.

`SaveRepo` `JpaRepository<SaveRow, Long>` ko extend karta hai, aur Spring Data runtime par `save`, `findByName`, aur baaki methods khud implement kar deta hai taaki aapko class na likhni pade. `findByName(String name)` ek strict rule follow karta hai: `findBy` ke saath exact field naam `name`. Agar aap `findByTitle` jaisa galat naam likhoge, toh woh khali list dene ke bajay startup par hi fail ho jaayega.

Kyunki `@SpringBootApplication` usi `dev.learn.library` package mein hai, component scan repository interface ko aasani se dhoondh leta hai. Doosre package mein rakha interface chhup jaata hai jab tak aap scan ka scope na badhao, isliye yeh samples ek hi package mein rakhe gaye hain.

### Do tables

`DeskRow` ek desk hai jiska naam `mess` hai, aur `SeatRow` ek seat hai jisme holder aur fee hote hain. `@ManyToOne` seat se desk ki taraf point karta hai, aur `@OneToMany(mappedBy = "desk")` desk se seats ki taraf—`mappedBy` batata hai ki foreign key ka owner `SeatRow` ka `desk` field hai. Relationship dono taraf set karo (`seat.setDesk(desk)` aur `desk.getSeats().add(seat)`), warna ek taraf chhod dene par save ke baad list khali dikh sakti hai. `cascade = CascadeType.ALL` ka matlab hai ki desk save karne par uski seats bhi apne aap save ho jaati hain, isliye `JpaPage` desk save karke `findByName("mess")` se use padhta hai aur pehli seat ki fee `40` print karta hai.

`FetchType.EAGER` seats ko desk ke saath hi load kar leta hai. Is sample ko iski zaroorat isliye hai kyunki `open-in-view` `false` hai aur print us repository call ke baad hota hai jisne desk load kiya tha. `EAGER` ki dikkat yeh hai ki sirf desk ka naam maangne par bhi saari seats load ho jaati hain, isliye rozmarra ke code mein `LAZY` rakho aur data us method ke andar padho jo transaction kholta hai (jo aage ke chapter mein aayega). Yahan `EAGER` sirf fee print karne ke liye lagaya gaya hai.

### Page

`seats.save(new SeatRow("Asha", 30))` table mein doosri seat jodta hai. `PageRequest.of(0, 1, Sort.by("id"))` id ke hisaab se sort karke page zero aur size ek maangta hai, jisme `getTotalElements()` `2` deta hai aur `getContent().get(0).getHolder()` `Meera` deta hai kyunki Meera pehle save hui thi aur uski id chhoti hai. Bina `Sort` ke pehli row ka order fixed nahi hota. `findAll()` ek `List` ke roop mein saari rows ek saath memory mein le aata hai, jabki `Page` sirf ek slice laata hai aur total count alag rakhta hai—jab cards ek screen se zyada hon toh `Page` use karo, aur jab sirf ek naam dhoondhna ho toh `findByName`.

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

`JpaSave` method ke naam se Meera dhoondhta hai. Fee column `40` hai. `JpaPage` desk `mess` save karta hai aur seat Meera usi save mein jaati hai, kyunki cascade on hai. Loaded desk ki pehli seat ka fee `40` hai. Asha doosri row hai, isliye total `2` hai. Sort id pe hai, isliye page ki pehli holder Meera hai, Asha nahi.

Khud try karo. `JpaPage` ka total kitna hai, aur page ki pehli holder kaun hai?

:::answer
Total 2 hai. Pehli holder Meera hai. Meera desk ke saath pehle save hoti hai. Asha baad mein aati hai. Sort id pe hai, isliye chhoti id pehle aati hai. Size 1 hai, isliye content mein sirf ek seat hai.
:::

## Common mistakes

- Generated SQL print karna. Woh text version ke saath badal sakta hai.
- Relationship ki ek hi taraf set karna, phir khali list dekhna.
- `findAll` ka order bina `Sort` ke lock karna.
- Entity pe khali constructor na rakhna. Hibernate object nahi bana paati.
- Badi table pe `List` laana, jab screen ko `Page` chahiye.
- Memory H2 ki row ko process ke baad bhi maujood samajhna.

## Summary

- **Entity.** `SaveRow` table hai. Identity id database deti hai.
- **Repository.** `findByName` method ka naam hi query hai. Result Meera aur 40 hai.
- **Relationship.** Desk aur seat dono taraf jude hain. Cascade seat ko desk ke saath save karta hai.
- **Page.** Total 2 hai. Sort id pe pehli holder Meera hai.
- **Memory.** H2 is process ke liye hai. SQL print nahi hota.

Agla chapter H2 ka URL aur Postgres ka URL alag karega, aur chalne wala database H2 hi rahega.

## Practice

1. `JpaSave` kya print karta hai, aur id kyun nahi?

:::answer
Meera phir 40. findByName us naam ki row deta hai. Fee column 40 hai. Id print nahi hoti, kyunki is program ka contract naam aur fee hai. Identity database bharti hai, aap use set nahi karte.
:::

2. `JpaPage` mein Asha kahan hai, aur page ke content mein kyun nahi?

:::answer
Asha doosri seat hai, isliye total 2 hai. Page ka size 1 hai aur sort id pe hai. Meera pehle save hui, isliye content ki pehli holder Meera hai. Asha agle page pe hoti, jo yeh program nahi maangta.
:::

## Interview Q&A

:::qa
Derived query kya hai?
---
Repository method ka naam query hai. findByName String name SaveRow ke field name se banta hai. JpaSave us method se Meera padhta hai aur fee 40 print karta hai. Aap SQL nahi likhte. Galat field wala naam start pe fail hota hai. Yahi contract hai jo test lock karta hai, SQL ka text nahi.
:::

:::qa
List aur Page mein farq kya hai?
---
findAll List saari rows laata hai. PageRequest.of(0, 1, Sort.by("id")) ek row laata hai aur getTotalElements total batata hai. JpaPage total 2 print karta hai aur pehli holder Meera. Bina Sort pehli row ka order vaada nahi. Screen pe Page use karo. Ek naam pe findByName use karo.
:::

:::qa
Relationship ki dono taraf kyun set karni hai?
---
Seat ka desk aur desk ki list alag fields hain. mappedBy ka matlab owner seat ka field hai. JpaPage seat.setDesk aur list.add dono karta hai, phir desk save karta hai. Cascade seat ko saath le jaata hai. Ek taraf chhod doge to save ke baad seats khali dikh sakti hain. Print 40 us seat se aata hai jo desk ke saath load hoti hai.
:::

:::qa
EAGER kyun hai, aur roz kyun nahi?
---
open-in-view false hai, aur fee print us call ke baad hota hai jo session khatam kar chuka ho sakta hai. EAGER seats ko desk ke query mein hi bhar deta hai, isliye getFee 40 deta hai. Roz LAZY rakho, varna desk ka naam bhi saari seats kheenchta hai. Read ko transaction ke andar rakhna agle chapter ka kaam hai. Yahan EAGER sirf is print ke liye hai.
:::

:::qa
create-drop shared database pe kyun nahi?
---
Woh setting is process ke tables banati hai aur band hone pe gira deti hai. Memory H2 ke liye yeh theek hai, kyunki row waise bhi process ke saath jaati hai. Shared Postgres pe yeh data mita deta hai. Agle chapter ka sample Postgres ka URL dikhata hai aur H2 chalata hai. SQL print nahi hota, kyunki woh text stable contract nahi hai.
:::

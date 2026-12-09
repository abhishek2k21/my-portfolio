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

Library API ki list process ke saath mar jaati hai. Process band, cards gayab. Job ek table chahti hai jo save aur find kare, bina har chapter mein SQL copy kiye. Interviewer entity, id, repository, derived query, relationship, aur page maangta hai. Asli job mein Meera ka fee 40 ek row mein rehta hai, aur agla request wahi row padhta hai. Yeh sample H2 memory use karta hai, isliye process band hote hi row jaati hai. API wahi hai jo agla chapter Postgres URL se jodega. SQL ka text yahan print nahi hota, kyunki woh text version ke saath badal sakta hai.

## Definition

JPA ek Java class ko database table se map karta hai. Spring Data us class ke method ke naam ko query se jodta hai. Aap query ka text nahi likhte. Interface ka naam Boot ko woh query banane ko kehta hai.

Har row ek object hai. Naam aur fee alag columns hain. Aap method ka naam kehte ho. Spring Data us naam se query banata hai.

Chhota example: `save` Meera ko likhta hai. `findByName("Meera")` fee 40 wapas deta hai.

## How it works

### Row aur id

`SaveRow` pe `@Entity` hai. Hibernate us class se table banata hai. Khali constructor zaroori hai, kyunki Hibernate pehle object banata hai aur baad mein fields bharta hai. `id` pe `@Id` hai aur `@GeneratedValue(strategy = GenerationType.IDENTITY)`. Database number deti hai. Aap id khud set nahi karte. `name` aur `fee` columns hain. `JpaSave` ek row save karta hai aur `findByName` se padhta hai. Print `Meera` phir `40` hai. Id print nahi hoti, kyunki yeh program sirf naam aur fee ka contract dikhata hai.

`SaveRepo` `JpaRepository<SaveRow, Long>` extend karta hai. `save`, `findByName`, aur baaki methods Spring Data implement karta hai. Aap class nahi likhte. Method `findByName(String name)` ka naam rule hai: `findBy` aur field `name`. Galat field `findByTitle` start pe fail hoti hai, khali list nahi. Yahi wajah hai ki naam seedha field se match kare.

`@SpringBootApplication` usi package `dev.learn.library` pe hai. Scan repository interface ko dekh leta hai. Doosre package mein interface chup jati hai jab tak aap scan na badho. Yeh samples ek hi package rakhte hain.

### Do tables

`DeskRow` ek desk hai, naam `mess`. `SeatRow` ek seat hai, holder aur fee. `@ManyToOne` seat se desk ki taraf hai. `@OneToMany(mappedBy = "desk")` desk se seats ki taraf hai. `mappedBy` ka matlab hai owner seat ka field `desk` hai. Dono taraf set karo: `seat.setDesk(desk)` aur `desk.getSeats().add(seat)`. Ek taraf chhod doge to save ke baad list khali dikh sakti hai. `cascade = CascadeType.ALL` ka matlab desk save hone pe seat bhi save hoti hai. `JpaPage` desk save karta hai, phir `findByName("mess")` se desk padhta hai, aur pehli seat ka fee `40` print karta hai.

`FetchType.EAGER` seats ko desk ke saath load karta hai. Is sample ko yeh isliye chahiye kyunki `open-in-view` false hai aur print session ke bahar hota hai. EAGER ka pitfall yeh hai ki desk ka naam chahiye ho to bhi saari seats load hoti hain. Roz ke code mein LAZY rakho, aur read us method ke andar rehta hai jo transaction kholta hai. Woh transaction agle chapters mein hai. Yahan EAGER sirf isliye hai taaki fee print ho sake.

### Page

`seats.save(new SeatRow("Asha", 30))` doosri row hai. Ab do seats hain. `PageRequest.of(0, 1, Sort.by("id"))` page zero, size ek, id se sort. `getTotalElements()` `2` hai. `getContent().get(0).getHolder()` `Meera` hai, kyunki Meera pehle save hui aur id chhoti hai. Bina `Sort` ke pehli row ka order vaada nahi. List `findAll()` saari rows memory mein laati hai. Page ek screen laati hai aur total alag count hai. Cards ek screen se zyada hon to page use karo. Ek naam dhoondna ho to `findByName` use karo.

| | List | Page |
| --- | --- | --- |
| Kya hai | Saari rows ek list | Ek slice aur total |
| Syntax | `findAll()` | `findAll(PageRequest.of(0, 1, Sort.by("id")))` |
| Kab use karo | Table chhoti ho | Ek screen se zyada cards hon |
| Speed ya memory | Har row list mein | Ek page memory mein, total alag count |
| Common pitfall | Badi table sab load karti hai | Bina Sort pehli row hilti hai |

Kaun sa chunoon? Ek naam ke liye `findByName`. Screen ke liye `Page` aur `Sort.by("id")`. `List` tab, jab aap jaante ho rows ek mutthi hain.

`ddl-auto=create-drop` is process ke liye tables banata hai aur band hone pe gira deta hai. Shared database pe yeh mat lagana. `web-application-type=none` isliye hai kyunki is chapter mein HTTP nahi hai. URL `jdbc:h2:mem:cards` memory hai. Agle chapter mein yahi jagah Postgres ka URL dikhega, aur sample phir bhi H2 chalayega. SQL print nahi karte. Hibernate ka SQL text badal sakta hai. Contract `Meera`, `40`, total `2`, aur pehli holder `Meera` hai.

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

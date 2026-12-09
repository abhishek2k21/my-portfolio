---
title: H2 aur PostgreSQL
slug: h2-and-postgres
section: spring
description: H2 ka URL jdbc:h2:mem:cards hai aur pehli id 1 hai. Postgres ka URL print hota hai, khulta nahi.
tags: [h2, postgres, datasource]
template: concept
code: java
---

## Why it matters

Pichhla chapter H2 pe chala, bina yeh kahe ki URL kya hai. Laptop ka test aur shared library ka Postgres alag darwaze hain. Interviewer H2 memory properties, Postgres URL, aur woh types maangta hai jo alag hain: identity aur text. Asli job mein local run memory use karti hai, aur shared desk apna server. Yeh sample woh URL print karta hai jo sach mein khulta hai, Meera save karta hai, aur id `1` dikhata hai. Doosra program Postgres ka URL print karta hai aur use kholta nahi. Build mein Postgres installed nahi hai, isliye chalne wala database H2 hai. Yeh baat seedhi hai. Image ya server yahan start nahi hua.

## Definition

Datasource URL Boot ko batata hai kaun sa database khule. H2 is process ke andar rehta hai. Postgres apne server pe rehta hai.

Do gate socho. Mess ka gate memory hai, jo band hote hi khali ho jata hai. College ka gate ek alag building hai, jo process ke baad bhi khadi rehti hai.

Chhota example: chalne wala URL `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` hai, aur pehli id `1` hai.

## How it works

### H2 is process mein

`H2Url` `spring.datasource.url` ko `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` set karta hai. `mem` ka matlab data JVM ke andar hai. Naam `cards` fixed hai, isliye URL har run wahi hai. `DB_CLOSE_DELAY=-1` database ko zinda rakhta hai jab tak JVM zinda hai, chahe last connection band ho jaye. Bina iske memory database do connections ke beech gayab ho sakta hai. Username `sa` hai aur password khali hai. Yeh is sample ka H2 default hai. Ise production secret mat samajhna. Driver H2 jar se aata hai. Boot URL se driver chunta hai. Aap class ka naam tab likhte ho jab URL se pata na chale. Yahan URL kaafi hai.

`ddl-auto=create-drop` tables is process ke liye banata hai aur band hone pe gira deta hai. Test ke liye yeh theek hai. Shared server pe yeh data mita deta hai. `web-application-type=none` isliye hai kyunki yahan HTTP nahi hai. `open-in-view=false` view ko session pakde nahi rehne deta. Is program mein view hai hi nahi.

Save ke baad program teen lines print karta hai: URL, id `1`, naam `Meera`. Id `1` isliye hai kyunki yeh pehli insert hai aur strategy `IDENTITY` hai. Doosri insert `2` hoti, yeh program ek hi row likhta hai. Id ko apne haath se `7` mat set karna. Generator us column ka maalik hai.

### Identity aur text

`@GeneratedValue(strategy = GenerationType.IDENTITY)` H2 pe identity column banata hai. Postgres pe wahi Java annotation identity ya bigserial jaisa number deta hai. Java code nahi badalta. Badalta hai server ka type. Sample sirf number `1` print karta hai, column ka SQL nahi. SQL ka text version ke saath hil sakta hai.

Java `String` H2 pe aksar `varchar` banta hai. Postgres pe log `text` rakhte hain, jiski chhoti length limit nahi hoti. Bahut chhota `varchar` lamba naam kaat deta hai ya fail karta hai. Meera chhota naam hai, isliye dono pe fit hota hai. Yeh chapter column type ka SQL print nahi karta. Farq table mein hai, output mein nahi.

### Postgres URL, bina connection ke

`PgUrl` pehli line `jdbc:postgresql://localhost:5432/library` print karta hai. Woh `System.out.println` hai, connection nahi. Phir wahi H2 URL set hota hai, Meera save hoti hai, aur id `1` print hoti hai. Profile `postgres` mein aap `spring.datasource.url` ko us Postgres URL pe rakhoge, aur H2 wali line ko hataoge. Yeh chapter woh profile on nahi karta. Build ke paas Postgres server nahi hai. Agar URL sach mein khulta, to connection refuse hota aur program fail. Isliye pehli line sirf text hai, aur doosri line H2 ka id hai.

`localhost:5432` Postgres ka aam port hai. Database ka naam `library` hai. User aur password is print mein nahi hain. Unhe chapter mein mat chhipkana. Secret file ya env se aata hai, page pe nahi.

| | H2 memory | Postgres |
| --- | --- | --- |
| Kya hai | Database is process ke andar | Database apne server pe |
| Syntax | `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` | `jdbc:postgresql://localhost:5432/library` |
| Kab use karo | Laptop test, yeh chapter | Shared library, jab server khada ho |
| Speed ya memory | Process ke saath data jaata hai | Process ke baad data rehta hai |
| Common pitfall | Ise shared data samajhna | create-drop se us server ka data mitana |

Kaun sa chunoon? In samples ke liye H2. Postgres URL tab, jab server sach mein chalu ho, aur `create-drop` us URL pe na ho. Yeh build us URL ko kholta nahi. `H2Url` jo URL print karta hai wahi chalta hai. `PgUrl` ka pehla line chalta nahi.

Agla chapter do saves ko ek transaction mein rakhega. Kam paise pe dono rows gayab hongi. URL phir H2 hi rahega.

## Example

Pehle woh URL jo khulta hai. Phir woh URL jo sirf text hai. Guess: URL, `1`, `Meera`, phir Postgres text aur `1`.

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

`H2Url` environment se wahi URL padhta hai jo usne set kiya. Id `1` pehli IDENTITY insert hai. Naam `Meera` hai. `PgUrl` pehle Postgres URL ko text ki tarah print karta hai. Koi socket nahi khulta. Phir H2 pe Meera save hoti hai aur id phir `1` hai. Dono programs ek hi process style mein alag databases hain, dono memory, dono pehli row.

Khud try karo. `PgUrl` ki pehli line database kyun nahi kholti?

:::answer
Woh System.out.println hai. spring.datasource.url us line ke baad H2 pe set hota hai. Postgres ka server is build mein nahi hai. URL ko sach mein datasource banaoge to connection fail hoga. Isliye pehli line text hai aur id H2 se aati hai.
:::

## Common mistakes

- Postgres URL ko is build mein datasource bana dena. Server nahi hai, process fail hoti hai.
- `create-drop` shared Postgres pe laga dena. Tables gir jaati hain.
- `DB_CLOSE_DELAY` hata dena, phir doosri connection pe memory database gayab.
- Khali password ko production secret samajhna. Woh is H2 sample ka default hai.
- Identity id khud set karna, phir generator se ladna.
- Column type ka SQL print karke use test ka contract bana lena.

## Summary

- **H2 URL.** `jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1` wahi hai jo process kholta hai.
- **Pehli id.** IDENTITY pehli insert ko `1` deti hai. Naam Meera hai.
- **Postgres line.** `PgUrl` URL print karta hai aur socket nahi kholta.
- **Types.** H2 identity aur varchar hain. Postgres identity ya bigserial aur text hain. Java annotation wahi rehta hai.
- **create-drop.** Sirf is process ke liye. Shared server pe nahi.

Agla chapter do saves ek transaction mein rakhta hai. Throw pe count `0` hota hai.

## Practice

1. `H2Url` ki teen lines kya hain?

:::answer
jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1, phir 1, phir Meera. URL woh hai jo program ne set kiya. Id pehli IDENTITY insert hai. Naam save kiya hua naam hai. Postgres is program mein nahi khulta.
:::

2. `PgUrl` do lines kyun print karta hai jab server nahi chala?

:::answer
Pehli line Postgres URL ka text hai, taaki aap profile mein kya rakhoge woh dikhe. Doosri line 1 hai, H2 ki pehli id. Build Postgres start nahi karti. Datasource H2 rehta hai, isliye save chalti hai.
:::

## Interview Q&A

:::qa
H2 memory aur Postgres mein farq kya hai?
---
H2 mem is JVM ke andar hai. URL jdbc:h2:mem:cards;DB_CLOSE_DELAY=-1 hai, aur H2Url wahi print karta hai. Process band, data gayab. Postgres apne server pe rehta hai. URL jdbc:postgresql://localhost:5432/library hai. PgUrl use print karta hai aur kholta nahi, kyunki is build mein server nahi hai. Dono pe Java entity wahi rehti hai.
:::

:::qa
DB_CLOSE_DELAY=-1 kyun hai?
---
Memory H2 last connection band hote hi database gira sakta hai. -1 use tab tak rakhta hai jab tak JVM zinda hai. H2Url ek hi connection style mein save karta hai, phir bhi delay isliye hai taaki doosri call pe database na mita ho. Yeh shared Postgres pe kaam nahi aata. Wahan data server ka hai, connection ka nahi.
:::

:::qa
Identity H2 aur Postgres pe kaise badalti hai?
---
Java pe GenerationType.IDENTITY rehta hai. H2 identity column banata hai. Postgres identity ya bigserial se number deta hai. H2Url aur PgUrl dono pehli id 1 print karte hain, kyunki dono H2 pe pehli insert hain. Postgres URL chala hi nahi. Column ka SQL print nahi hota.
:::

:::qa
String H2 pe varchar aur Postgres pe text kyun?
---
H2 Java String ko aksar varchar banata hai, jis ki length hoti hai. Postgres pe text ki woh chhoti limit nahi hoti. Meera dono pe fit hai. Lamba naam chhote varchar pe kat sakta hai. Yeh sample type ka SQL print nahi karta, kyunki woh text stable contract nahi. Table farq batati hai. Output id aur naam batata hai.
:::

:::qa
create-drop Postgres URL pe kyun nahi?
---
Woh setting process ke tables banati hai aur exit pe gira deti hai. H2 memory pe theek hai, data waise bhi jaata hai. Shared library pe yeh cards mita deta hai. Is chapter ka Postgres URL datasource nahi banta. Jab server ho, URL profile mein rakho aur ddl-auto ko update ya validate pe rakho, create-drop pe nahi.
:::

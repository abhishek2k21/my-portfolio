---
title: Transactions
slug: transactions
section: spring
description: Transaction database writes ka woh group hai jo saath commit hota hai ya saath roll back hota hai.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

Ek `save` database mein reh sakti hai jab doosri `save` fail ho jaye. Pehli row latak jaati hai. Aap chaahte ho ki dono writes saath save hon, ya dono hat jayein. Bina transaction ke aap yeh group nahi bana sakte.

Interviewer `@Transactional`, rollback, aur self-invocation poochta hai. Rollback ka matlab likhi hui rows wapas hat jaana hai. Self-invocation ka matlab usi class ke andar `this` se method call karna hai.

Asli job mein payment ki row aur stock ki row ek group honi chahiye. Ek reh gayi aur doosri nahi, to hisaab galat hai. `TxRoll` do rows likhta hai, `IllegalStateException` phekta hai, aur count `0` hai. `TxSelf` pehle `this.both()` se count `2` chhodta hai, phir bean ke through call se count `0`. Database H2 memory hai. H2 ek chhota database hai jo isi process ki memory mein chalta hai.

## Definition

Transaction yahan database writes ka woh group hai jo saath commit hota hai ya saath roll back hota hai. Commit ka matlab writes database mein reh jaati hain. Rollback ka matlab writes hat jaati hain, jaise throw se pehle kuch likha hi na gaya ho.

Chhota example: do `save` calls aur ek throw. Count `0` hai jab call Spring ke bean ke through jaati hai. Bean woh object hai jo Spring banata hai aur aapko `getBean` se deta hai.

## How it works

### Proxy

`@Transactional` service method pe lagta hai, controller pe nahi. Proxy ek wrapper hai. Spring is wrapper ko bean ke around rakhta hai. Annotation tab chalta hai jab call wrapper ke through aati hai. Seedha `this` pe call wrapper ko chhod deti hai, isliye annotation nahi chalta.

`TxRoll` `getBean(RollBook.class)` se bean leta hai aur `bean.both()` call karta hai. Woh call proxy pe hai. `both` Meera aur Asha save karta hai, phir `IllegalStateException` phekta hai. Runtime exception woh exception hai jise method signature pe `throws` likhna zaroori nahi. Default pe yahi rollback karti hai. Catch isliye hai taaki program count print kar sake. Rollback catch se pehle ho chuka hota hai. `count()` `0` hai. Dono rows gayab hain.

Checked exception woh exception hai jo signature pe `throws` maangti hai. Woh default pe rollback nahi karti, jab tak aap `rollbackFor` na likho. Yeh samples checked exception use nahi karte. `IllegalStateException` runtime hai, isliye rule seedha hai.

Repository ka `save` khud ek chhota transaction hai jab koi bada transaction khula na ho. Proxy wala `both` ek bada transaction kholta hai, isliye andar ke saves usi group mein rehte hain. Throw unhe saath le jaata hai.

### this.both()

`TxSelf.self()` `this.both()` call karta hai. `this` proxy nahi hai. Woh wahi object hai jo class ke andar pada hai. Annotation nahi chalta. Har `save` apna chhota transaction commit kar leta hai, throw se pehle. Catch ke baad count `2` hai. Meera aur Asha dono rehte hain. Yahi galti hai. Method pe annotation likh dena kaafi nahi hai jab call usi class ke andar se aati hai.

`through` pehle `deleteAll` karta hai, taaki pehli ginti saaf ho. Phir `bean.both()` call karta hai. `bean` wahi proxy hai jo `getBean` ne diya. Annotation chalta hai. Throw rollback karta hai. Count `0` hai. Fix yeh hai: kaam us method mein rakho jo proxy se call ho. `this.method()` se rollback ki ummeed mat karo.

### readOnly

`@Transactional(readOnly = true)` Hibernate ko kehta hai ki yeh method likhega nahi. Hibernate woh library hai jo Java object ko table ki row se jodti hai. Dirty check ka matlab yeh dekhna hai ki object badla hai ya nahi. Flush ka matlab pending writes ko database tak bhejna hai. readOnly pe dono ki zaroorat kam ho jaati hai. Sirf `find` wale method pe lagao. `find` sirf row padhta hai, likhta nahi.

`TxRoll` aur `TxSelf` likhte hain, phir throw karte hain, isliye default annotation hai, readOnly nahi. readOnly ke andar `save` karna galti hai. Database pe depend karta hai ki write fail hogi ya chup chap chalegi. Yeh programs woh rasta nahi lete.

| | default | readOnly |
| --- | --- | --- |
| Kya hai | Likhne ki unit, commit ya rollback | Padhne ki unit, flush nahi |
| Syntax | `@Transactional` | `@Transactional(readOnly = true)` |
| Kab use karo | Do saves jo saath hon | Sirf find |
| Speed ya memory | Method ke end tak write transaction | Dirty check kam ho sakta hai |
| Common pitfall | `this.method()` proxy chhod deta hai | readOnly ke andar save |

Kaun sa chunoon? Do saves aur throw ke liye default. Sirf read ke liye readOnly. In programs mein default hai, kyunki woh likhte hain. `TxRoll` count `0` hai. `TxSelf` pehle `2`, phir `0`.

`web-application-type=none` ka matlab HTTP server start nahi hota. H2 memory hai, aur `create-drop` on hai. `create-drop` ka matlab tables is process ke liye banenge aur process band hote hi mitenge. Transaction ka saboot SQL text nahi hai. Saboot count hai. SQL ka text yahan print nahi hota.

## Example

Pehle sirf proxy wali call. Phir self-invocation, aur uske baad fix. Guess: `0`, phir `2` aur `0`.

```java TxRoll.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Entity
class RollRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public RollRow() {}
    public RollRow(String name, int fee) { this.name = name; this.fee = fee; }
}

interface RollRepo extends JpaRepository<RollRow, Long> {}

@Service
class RollBook {
    private final RollRepo repo;
    public RollBook(RollRepo repo) { this.repo = repo; }
    @Transactional
    public void both() {
        repo.save(new RollRow("Meera", 40));
        repo.save(new RollRow("Asha", 30));
        throw new IllegalStateException("short");
    }
}

@SpringBootApplication
public class TxRoll {
    public static void main(String[] args) {
        // Two saves and a throw are one transaction, so the count is zero
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:roll;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(TxRoll.class, args)) {
            RollBook bean = ctx.getBean(RollBook.class);
            try {
                bean.both();
            } catch (IllegalStateException ex) {
                // rollback finished before this catch
            }
            System.out.println(ctx.getBean(RollRepo.class).count());
        }
    }
}
```

**Expected output**

```output
0
```

```java TxSelf.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Entity
class TxRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public TxRow() {}
    public TxRow(String name, int fee) { this.name = name; this.fee = fee; }
}

interface TxRepo extends JpaRepository<TxRow, Long> {}

@Service
class TxBook {
    private final TxRepo repo;
    public TxBook(TxRepo repo) { this.repo = repo; }
    public long self() {
        try {
            this.both();
        } catch (IllegalStateException ex) {
            // same object, so the transaction annotation never runs
        }
        return repo.count();
    }
    public long through(TxBook bean) {
        repo.deleteAll();
        try {
            bean.both();
        } catch (IllegalStateException ex) {
            // the bean proxy started the transaction and rolled it back
        }
        return repo.count();
    }
    @Transactional
    public void both() {
        repo.save(new TxRow("Meera", 40));
        repo.save(new TxRow("Asha", 30));
        throw new IllegalStateException("short");
    }
}

@SpringBootApplication
public class TxSelf {
    public static void main(String[] args) {
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.main.web-application-type", "none");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:tx;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(TxSelf.class, args)) {
            TxBook bean = ctx.getBean(TxBook.class);
            System.out.println(bean.self());
            System.out.println(bean.through(bean));
        }
    }
}
```

**Expected output**

```output
2
0
```

`TxRoll` proxy se `both` chalata hai. Do saves aur ek throw ek group hain. Count `0` hai. `TxSelf` pehle `this.both()` chalata hai. Annotation nahi chalta. Do saves apna chhota transaction commit kar chuki hoti hain. Count `2` hai. `deleteAll` uske baad table saaf karta hai. `bean.both()` proxy se jaata hai. Count `0` hai.

Line by line, `TxRoll` pehle properties set karta hai, phir context start karta hai. `getBean` proxy deta hai. `both` Meera ki row likhta hai, phir Asha ki row, phir exception phekta hai. Proxy group ko rollback karta hai, catch se pehle. `count` `0` print karta hai. `TxSelf` mein `self` usi object pe call karta hai, isliye har save alag commit ho jaati hai aur pehli line `2` hai. `through` pehle rows mitaata hai, phir proxy wali call karta hai, isliye doosri line `0` hai. Main method mein comment nahi hai. Comment `self` aur `through` ke catch blocks mein hai, isliye file ka comment rule poora hai.

Khud try karo. `this.both()` ke baad count kyun `2` hai?

:::answer
this proxy nahi hai. @Transactional nahi chalta. Har save apna transaction commit kar leta hai, throw se pehle. Meera aur Asha rehte hain. Count 2 hai. bean.both() proxy se jaata hai, isliye uske baad count 0 hai.
:::

## Common mistakes

- `this.both()` ko transactional samajhna. Count `2` rehta hai, kyunki call proxy tak nahi pahunchti.
- Checked exception se rollback ki ummeed rakhna. Default sirf runtime exception pe rollback karta hai.
- Annotation controller pe laga dena aur service method ko khula chhod dena.
- `readOnly` method ke andar `save` karna. Woh method likhne ke liye nahi hai.
- Rollback ka saboot SQL print se maangna. Count kaafi hai, kyunki woh rows ginata hai.
- Catch ko rollback se pehle samajhna. Proxy pe rollback catch se pehle ho chuka hota hai.

## Summary

- **Proxy.** `TxRoll` `bean.both()` se jaata hai. Do saves aur throw pe count `0` hai.
- **Self.** `this.both()` annotation chhod deta hai. Count `2` reh jaata hai.
- **Fix.** `bean.both()` proxy hai. `deleteAll` ke baad count `0` hai.
- **Runtime.** `IllegalStateException` rollback karti hai. Checked exception default pe nahi karti.
- **readOnly.** Sirf padhne ke liye. Yeh programs likhte hain, isliye default annotation hai.

Agla chapter database ki row ko response mein nahi bhejta. Response mein naam aur fee hote hain, id nahi.

## Practice

1. `TxRoll` kya print karta hai?

:::answer
0. bean.both() proxy se chalta hai. Meera aur Asha save hote hain, phir IllegalStateException aati hai. Runtime exception rollback karti hai. count dono rows gayab dikhata hai.
:::

2. `TxSelf` ki do lines alag kyun hain?

:::answer
Pehli line 2 hai, kyunki this.both() proxy nahi hai aur dono saves commit ho jaati hain. Doosri line 0 hai, kyunki deleteAll ke baad bean.both() proxy se chalta hai aur throw rollback karta hai.
:::

## Interview Q&A

:::qa
@Transactional rollback kab karta hai?
---
Runtime exception pe, default. TxRoll IllegalStateException phekta hai, jo runtime hai. Do saves usi method mein hain aur call bean.both() se aati hai. Count 0 hai. Checked exception bina rollbackFor ke commit chhod sakti hai. Yeh samples checked use nahi karte. Catch count print karne ke liye hai. Rollback usse pehle ho chuka hota hai jab call proxy se aayi ho.
:::

:::qa
Self-invocation kya todti hai?
---
this.both() usi object pe hai, proxy pe nahi. Annotation nahi chalta. Har repository save apna chhota transaction commit kar leta hai. TxSelf ki pehli line 2 hai, Meera aur Asha dono rehte hain. Annotation method pe likha hona kaafi nahi hai. Call proxy se aani chahiye. through bean.both() se woh call karta hai.
:::

:::qa
Fix kya hai?
---
Kaam us method mein rakho jise bahar se bean pe call karo. TxSelf.through getBean wala bean leta hai aur bean.both() call karta hai. deleteAll pehle purani rows hataata hai. Throw rollback karta hai. Doosri line 0 hai. Andar se this.method() mat bulao jab us method ka transaction chahiye.
:::

:::qa
readOnly kab lagta hai?
---
Jab method sirf padhe. @Transactional(readOnly = true) Hibernate ko flush aur dirty check kam karne deta hai. Flush pending writes ko database tak bhejta hai. Dirty check dekhta hai ki object badla hai ya nahi. TxRoll aur TxSelf likhte hain, isliye default annotation hai. readOnly ke andar save ka result database pe depend karta hai. Sirf find wale method pe readOnly rakho.
:::

:::qa
Count SQL text se saaf saboot kyun hai?
---
Hibernate ka SQL text version ke saath badal sakta hai. count() rows ginata hai. TxRoll 0 print karta hai, matlab dono saves mit gayi. TxSelf 2 phir 0 print karta hai. Wahi numbers test lock karta hai. URL H2 memory hai. Banner aur log band hain, taaki ginti ke alawa kuch print na ho.
:::

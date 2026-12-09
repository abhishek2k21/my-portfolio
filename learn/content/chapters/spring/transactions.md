---
title: Transactions
slug: transactions
section: spring
description: Do saves aur throw pe count 0 hai. this.both() pe count 2 reh jaata hai. Bean ke through call 0 hai.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

Ek save chal gayi aur doosri fail ho gayi, to pehli row desk pe latak jaati hai. Fee kat gayi, card nahi bani, ya card ban gayi aur fee nahi kati. Dono ek saath hon ya dono na hon. Interviewer `@Transactional`, rollback, aur self-invocation maangta hai. Asli job mein mess clerk fee line aur card line ek page pe likhta hai. Page faadna matlab dono lines gayab. `TxRoll` do rows likhta hai, `IllegalStateException` phekta hai, aur count `0` hai. `TxSelf` pehle `this.both()` se count `2` chhodta hai, phir bean ke through call se count `0`. URL phir H2 memory hai.

## Definition

Transaction ek kaam ki ek unit hai. Commit unit ko rakhta hai. Rollback unit ko mita deta hai.

Mess clerk socho. Woh fee aur card ek hi page pe likhta hai. Beech mein rukna page ko faad dena hai, aadha page nahi.

Chhota example: do `save` aur ek throw. Count `0` hai jab call bean ke through jaati hai.

## How it works

### Proxy

`@Transactional` method pe lagta hai, controller pe nahi. Spring bean ko proxy se lapetta hai. Annotation tab chalta hai jab call proxy ke andar aati hai. `TxRoll` `getBean(RollBook.class)` se bean leta hai aur `bean.both()` call karta hai. Woh proxy hai. `both` Meera aur Asha save karta hai, phir `IllegalStateException` phekta hai. Runtime exception default pe rollback karti hai. Catch print se pehle aata hai, rollback catch se pehle ho chuka hota hai. `count()` `0` hai. Dono rows gayab hain.

Checked exception default pe rollback nahi karti, jab tak `rollbackFor` na ho. Yeh samples checked exception use nahi karte. `IllegalStateException` runtime hai, isliye rule seedha hai.

Repository ka `save` khud chhota transaction hai jab koi bada transaction khula na ho. Proxy wala `both` ek bada transaction kholta hai, isliye andar ke saves usi mein rehte hain. Throw unhe saath le jaata hai.

### this.both()

`TxSelf.self()` `this.both()` call karta hai. `this` proxy nahi hai. Woh wahi object hai. Annotation nahi chalta. Har `save` apna chhota transaction commit kar leta hai, throw se pehle. Catch ke baad count `2` hai. Meera aur Asha dono rehte hain. Yahi galti hai. Method pe annotation likh dena kaafi nahi, jab call usi class ke andar se ho.

`through` pehle `deleteAll` karta hai, taaki pehli ginti saaf ho. Phir `bean.both()` call karta hai. `bean` wahi proxy hai jo `getBean` ne diya. Annotation chalta hai. Throw rollback karta hai. Count `0` hai. Fix yeh hai: kaam us method mein rakho jo proxy se call ho. `this.method()` se rollback ki ummeed mat karo.

### readOnly

`@Transactional(readOnly = true)` Hibernate ko kehta hai ki yeh method likhega nahi, isliye dirty check aur flush ki zaroorat nahi. Sirf `find` wale method pe lagao. `TxRoll` aur `TxSelf` likhte hain, phir throw karte hain, isliye default annotation hai, readOnly nahi. readOnly ke andar `save` karna galti hai. Database pe depend karta hai ki write fail hogi ya chup chap chalegi. Yeh programs woh rasta nahi lete.

| | default | readOnly |
| --- | --- | --- |
| Kya hai | Likhne ki unit, commit ya rollback | Padhne ki unit, flush nahi |
| Syntax | `@Transactional` | `@Transactional(readOnly = true)` |
| Kab use karo | Do saves jo saath hon | Sirf find |
| Speed ya memory | Method ke end tak write transaction | Dirty check kam ho sakta hai |
| Common pitfall | `this.method()` proxy chhod deta hai | readOnly ke andar save |

Kaun sa chunoon? Do saves aur throw ke liye default. Sirf read ke liye readOnly. In programs mein default hai, kyunki woh likhte hain. `TxRoll` count `0` hai. `TxSelf` pehle `2`, phir `0`.

`web-application-type=none` hai, HTTP nahi. H2 memory hai, `create-drop` hai. Transaction ka saboot SQL nahi, count hai. SQL ka text yahan print nahi hota.

## Example

Pehle sirf proxy. Phir self-invocation aur fix. Guess: `0`, phir `2` aur `0`.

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

`TxRoll` proxy se `both` chalata hai. Do saves aur throw ek unit hain. Count `0` hai. `TxSelf` pehle `this.both()` chalata hai. Annotation so jaata hai. Do saves commit ho chuki hoti hain. Count `2` hai. `deleteAll` uske baad table saaf karta hai. `bean.both()` proxy se jaata hai. Count `0` hai. `TxSelf` ke main mein comment nahi, kyunki comment `self` aur `through` ke catch mein hai. Woh file comment rakhti hai.

Khud try karo. `this.both()` ke baad count kyun `2` hai?

:::answer
this proxy nahi hai. @Transactional nahi chalta. Har save apna transaction commit kar leta hai, throw se pehle. Meera aur Asha rehte hain. Count 2 hai. bean.both() proxy se jaata hai, isliye uske baad count 0 hai.
:::

## Common mistakes

- `this.both()` ko transactional samajhna. Count `2` rehta hai.
- Checked exception se rollback ki ummeed. Default sirf runtime pe hai.
- Annotation controller pe laga dena aur service ko khula chhod dena.
- `readOnly` method mein save karna.
- Rollback ka saboot SQL print se maangna. Count kaafi hai.
- Catch ko rollback se pehle samajhna. Proxy pe rollback catch se pehle ho chuka hota hai.

## Summary

- **Proxy.** `TxRoll` `bean.both()` se jaata hai. Do saves aur throw pe count `0` hai.
- **Self.** `this.both()` annotation chhod deta hai. Count `2` reh jaata hai.
- **Fix.** `bean.both()` proxy hai. `deleteAll` ke baad count `0` hai.
- **Runtime.** `IllegalStateException` rollback karti hai. Checked default pe nahi.
- **readOnly.** Sirf read ke liye. Yeh programs likhte hain, isliye default hai.

Agla chapter entity ko bahar nahi bhejta. Response mein naam aur fee hain, id nahi.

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
this.both() usi object pe hai, proxy pe nahi. Annotation nahi chalta. Har repository save apna chhota transaction commit kar leta hai. TxSelf ki pehli line 2 hai, Meera aur Asha dono rehte hain. Annotation method pe likha hona kaafi nahi. Call proxy se aani chahiye. through bean.both() se woh call karta hai.
:::

:::qa
Fix kya hai?
---
Kaam us method mein rakho jise bahar se bean pe call karo. TxSelf.through getBean wala bean leta hai aur bean.both() call karta hai. deleteAll pehle purani rows hataata hai. Throw rollback karta hai. Doosri line 0 hai. Andar se this.method() mat bulao agar us method ka transaction chahiye.
:::

:::qa
readOnly kab lagta hai?
---
Jab method sirf padhe. @Transactional(readOnly = true) Hibernate ko flush aur dirty check kam karne deta hai. TxRoll aur TxSelf likhte hain, isliye default annotation hai. readOnly ke andar save ka result database pe depend karta hai. In programs ka contract count hai, readOnly nahi. Sirf find wale method pe readOnly rakho.
:::

:::qa
Count SQL se behtar saboot kyun hai?
---
Hibernate ka SQL text version ke saath badal sakta hai. count() rows ginata hai. TxRoll 0 print karta hai, matlab dono saves mit gayi. TxSelf 2 phir 0 print karta hai. Wahi numbers test lock karta hai. URL H2 memory hai. Banner aur log band hain, taaki ginti ke alawa kuch print na ho.
:::

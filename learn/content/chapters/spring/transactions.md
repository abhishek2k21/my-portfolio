---
title: Transactions
slug: transactions
section: spring
description: Transaction Spring AOP proxy se writes ko saath commit ya roll back karta hai, propagation, isolation, aur rollback rules ke saath.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

Bina transaction ke agar pehla `save` chal jaaye aur agla `save` fail ho jaaye, toh aadha-adhoora data database mein reh jaata hai. Interviewer `@Transactional` par gehrai se poochta hai: AOP proxies (JDK dynamic proxy vs CGLIB), self-invocation, `private` methods, `try/catch` se rollback dab jaana, propagation (`REQUIRED`, `REQUIRES_NEW`, `NESTED`), isolation levels, aur checked vs unchecked rollback rules.

Asli job mein payment row aur stock row ek hi atomic unit mein honi chahiye. `TxRoll` mein do saves aur `IllegalStateException` ke baad count `0` aata hai; `TxSelf` mein `this.both()` `2` rows chhodta hai jabki alag `@Service` bean (`TxWriter`) ko call karna proxy se guzar kar count `0` kar deta hai.

## Definition

Transaction ko ek bank transfer envelope samjho: ya toh debit aur credit dono par stamp lag kar file honge, ya poora envelope phaad diya jaayega aur kuch nahi badlega.

Formally, transaction database writes ka ek atomic unit hai jo ya toh sab saath commit karta hai ya sab roll back karta hai. Spring Boot 4.2.0 mein (`jakarta.persistence.*` aur `spring-boot-starter-parent` `4.2.0` ke saath `spring-boot-starter-data-jpa`, jabki Boot 3 mein `spring-boot-starter-web` pair hota tha), `@Transactional` service method ko ek Spring AOP proxy mein wrap karta hai.

Chhota example: proxy ke through call hone par do `save` ke baad `IllegalStateException` throw karne se count `0` rehta hai.

## How it works

### AOP proxies: JDK dynamic proxy vs CGLIB

Spring har `@Transactional` bean ke chaaron taraf ek proxy wrapper banata hai:
- **JDK dynamic proxy** bean ke interfaces implement karta hai (jab interface ho aur `proxyTargetClass=false` ho).
- **CGLIB proxy** runtime par target class ki subclass banata hai (Spring Boot mein **default** `spring.aop.proxy-target-class=true` ke saath), isliye bina interface wali `@Service` classes bhi proxy hoti hain—aur `final` class ya `final` method proxy nahi ho sakti.

### Self-invocation, `private` methods, aur `try/catch` traps

Kyunki proxy bean ke *bahar* baithti hai:
1. **Self-invocation (`this.both()`):** `TxBook` ke andar `this.both()` call karne se proxy bypass ho jaati hai, `@Transactional` nahi chalta, aur har `save()` alag commit ho jaata hai (`count()` `2` rehta hai). Bean ko parameter mein pass karne ka anti-pattern mat apnayein—**ek alag `@Service` bean** (`TxSelf` mein `TxWriter`) banayein ya `ObjectProvider<TxBook>` inject karein taaki call proxy se aaye.
2. **`private` methods:** `private` method par `@Transactional` kuch nahi karta kyunki proxies sirf `public` external calls intercept karti hain.
3. **`try/catch` inside `@Transactional`:** Agar aap `@Transactional` method ke *andar* hi `RuntimeException` catch karke swallow kar lein (bina rethrow ya `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()` ke), toh Spring normal return maan kar commit kar deta hai.

### Rollback rules, propagation, aur isolation

Default roop se `@Transactional` **unchecked exceptions** (`RuntimeException` aur `Error`) par rollback karta hai aur checked exceptions par **commit** karta hai jab tak `@Transactional(rollbackFor = Exception.class)` na lagayein.

| | `REQUIRED` (default) | `REQUIRES_NEW` | `NESTED` |
| --- | --- | --- | --- |
| Behavior | Outer tx join kare ya naya khole | Outer tx suspend karke naya tx | Outer tx ke andar savepoint |
| Failure asar | Inner throw outer ko rollback-only kare | Inner commit outer rollback se bache | Sirf savepoint tak rollback |
| Kab use ho | Aam service methods | Audit log jo hamesha save ho | Optional step partial undo ke saath |

**Isolation levels** concurrent transactions ki visibility control karti hain: `READ_COMMITTED` (PostgreSQL default, dirty reads rokta hai), `REPEATABLE_READ` (non-repeatable reads rokta hai), aur `SERIALIZABLE` (sabse strict, phantom reads rokta hai par contention badhata hai). Sirf read karne wale methods par `@Transactional(readOnly = true)` lagayein taaki Hibernate dirty checking skip kare.

## Example

Pehle proxy call (`0`), phir self-invocation (`2`) vs alag `@Service` bean `TxWriter` (`0`).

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
class TxWriter {
    private final TxRepo repo;
    public TxWriter(TxRepo repo) { this.repo = repo; }
    @Transactional
    public void writeBoth() {
        repo.save(new TxRow("Meera", 40));
        repo.save(new TxRow("Asha", 30));
        throw new IllegalStateException("short");
    }
}

@Service
class TxBook {
    private final TxRepo repo;
    private final TxWriter writer;
    public TxBook(TxRepo repo, TxWriter writer) {
        this.repo = repo;
        this.writer = writer;
    }
    public long self() {
        try {
            this.both();
        } catch (IllegalStateException ex) {
            // same object, so the transaction annotation never runs
        }
        return repo.count();
    }
    public long throughWriter() {
        repo.deleteAll();
        try {
            writer.writeBoth();
        } catch (IllegalStateException ex) {
            // calling a separate @Service bean enters its proxy and rolls back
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
            System.out.println(bean.throughWriter());
        }
    }
}
```

**Expected output**

```output
2
0
```

Khud try karo. `bean.throughWriter()` `0` aur `bean.self()` `2` kyun print karta hai?

:::answer
self() usi TxBook object par this.both() call karta hai, jisse Spring ka CGLIB proxy bypass hota hai aur dono repo.save() exception se pehle commit ho jaate hain. throughWriter() injected @Service bean writer.writeBoth() call karta hai, jo TxWriter ke proxy se guzar kar dono saves ko 0 par rollback karta hai.
:::

## Common mistakes

- Usi `@Service` mein `this.both()` call karke `@Transactional` chalne ki ummeed rakhna (alag service bean ya `ObjectProvider` use karein).
- `private` ya `final` method par `@Transactional` lagana, jise AOP proxy intercept nahi kar sakti.
- `@Transactional` method ke andar `RuntimeException` catch karke swallow karna, jisse Spring rollback ke bajay commit kar deta hai.
- Bina `rollbackFor = Exception.class` ke checked exception par rollback ki ummeed rakhna.
- `@Transactional(readOnly = true)` ke andar `repo.save()` chalana ya annotation service ki jagah controller par lagana.

## Summary

- **AOP proxies.** Spring Boot default CGLIB proxies (`proxyTargetClass=true`) use karta hai (JDK dynamic proxies ke bajay); call bean ke bahar se aani chahiye.
- **Self-invocation fix.** `this.method()` proxy skip karta hai; alag `@Service` bean (`TxWriter`) ya `ObjectProvider` use karein.
- **Silent traps.** `private` method par `@Transactional` kuch nahi karta, aur andar `try/catch` rollback nigal jaata hai jab tak rethrow na karein.
- **Rollback & propagation.** Unchecked exceptions default rollback karti hain (checked ke liye `rollbackFor`); `REQUIRED` join karta hai, `REQUIRES_NEW` naya tx kholta hai, `NESTED` savepoint banata hai.
- **Isolation & readOnly.** `READ_COMMITTED` / `REPEATABLE_READ` / `SERIALIZABLE` concurrency sambhalte hain; `readOnly = true` reads par dirty checking skip karta hai.

Agla chapter database entities ko service ke andar rakhta hai aur controller boundary par clean DTOs bhejta hai.

## Practice

1. Maan lo `RollBook.both()` dono `repo.save(...)` calls aur `throw new IllegalStateException("short")` ko andar hi `try { ... } catch (IllegalStateException ex) { }` mein pakad le aur rethrow na kare. `repo.count()` kya print karega?

:::answer
2. @Transactional method ke andar RuntimeException pakad lene se AOP proxy ko exception nahi milti, isliye Spring normal return maan kar Meera aur Asha dono ko commit kar deta hai.
:::

2. Agar `RollBook.both()` `new java.io.IOException("disk")` (`throws IOException` ke saath) throw kare aur `@Transactional` par koi attribute na ho, toh dono rows ka kya hoga?

:::answer
Dono rows commit ho jaayengi (count 2), kyunki IOException ek checked exception hai aur @Transactional default roop se sirf unchecked exceptions rollback karta hai jab tak rollbackFor = IOException.class na lagayein.
:::

## Interview Q&A

:::qa
Spring AOP mein JDK dynamic proxy aur CGLIB proxy mein kya farak hai?
---
JDK dynamic proxy target ke interfaces implement karta hai, jabki CGLIB runtime par target class ki subclass banata hai. Spring Boot default CGLIB (spring.aop.proxy-target-class=true) use karta hai taaki bina interface wali @Service classes proxy ho sakein, lekin final classes aur private/final methods proxy nahi ho saktin.
:::

:::qa
Self-invocation @Transactional ko kyun todta hai, aur iska sahi fix kya hai?
---
this.method() seedha raw object par chalta hai aur bahar ke Spring proxy ko bypass karta hai, isliye transaction start hi nahi hota. Sahi fix yeh hai ki transactional method ko alag @Service bean mein rakhein (ya ObjectProvider<Self> inject karein), na ki bean ko parameter mein pass karein.
:::

:::qa
@Transactional kab rollback nahi karta?
---
Chaar aam cases: (1) this.method() self-invocation, (2) private method par @Transactional, (3) transactional method ke andar RuntimeException catch karke swallow karna, aur (4) bina rollbackFor ke checked exception throw karna.
:::

:::qa
REQUIRED, REQUIRES_NEW, aur NESTED propagation mein kya farak hai?
---
REQUIRED (default) chalte hue transaction ko join karta hai ya naya kholta hai. REQUIRES_NEW outer transaction ko suspend karke ek independent transaction chalata hai jo alag commit/rollback hota hai (audit logs ke liye best). NESTED outer transaction ke andar savepoint banata hai.
:::

### Interview me ye bolo:

- "Spring Boot `@Transactional` ke liye default CGLIB proxies use karta hai, isliye `private` methods aur `this.method()` self-invocation proxy bypass kar dete hain."
- "Self-invocation main alag `@Service` bean ya `ObjectProvider` se fix karta hoon, aur transactional method ke andar `RuntimeException` kabhi swallow nahi karta."
- "Unchecked exceptions default rollback hoti hain jabki checked exceptions `rollbackFor` maangti hain; `REQUIRES_NEW` audit logs jaise independent writes ke liye kaam aata hai."

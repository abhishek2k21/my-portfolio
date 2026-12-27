---
title: Transactions
slug: transactions
section: spring
description: A transaction commits or rolls back writes together via Spring AOP proxies, with propagation, isolation, and rollback rules.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

Without a transaction, one `save` can stick in the database after the next `save` throws, leaving half-written state behind. Interviewers test `@Transactional` deeply: AOP proxies (JDK dynamic proxy vs CGLIB), self-invocation, `private` methods, `try/catch` swallowing rollbacks, propagation (`REQUIRED`, `REQUIRES_NEW`, `NESTED`), isolation levels, and checked vs unchecked rollback rules.

Where you'll see this in a real job: a payment row and a stock row belong in one atomic unit. In `TxRoll`, two writes followed by `IllegalStateException` leave `0` rows; in `TxSelf`, `this.both()` leaves `2` rows while calling a separate `@Service` bean (`TxWriter`) goes through its proxy and leaves `0`.

## Definition

Think of a transaction like a bank transfer envelope: either both the debit and the credit are stamped and filed together, or the entire envelope is torn up and nothing changes.

Formally, a database transaction is an atomic unit of work that either commits all writes together or rolls them all back. In Spring Boot 4.2.0 (using `jakarta.persistence.*`, with `spring-boot-starter-data-jpa` under `spring-boot-starter-parent` `4.2.0`, compared to Boot 3's `spring-boot-starter-web` pairing), `@Transactional` wraps a service method in a Spring AOP proxy that opens, commits, or rolls back the transaction.

A tiny example: two `save` calls followed by a thrown `IllegalStateException` leave a count of `0` when called through the proxy.

## How it works

### AOP proxies: JDK dynamic proxy vs CGLIB

Spring creates a proxy wrapper around every `@Transactional` bean:
- **JDK dynamic proxy** implements the bean's interfaces (used when a bean implements an interface and `proxyTargetClass=false`).
- **CGLIB proxy** subclasses the target class at runtime (the **default in Spring Boot** via `spring.aop.proxy-target-class=true`), which is why `@Service` classes without interfaces work seamlessly—and why `final` classes or `final` methods cannot be proxied.

### Self-invocation, `private` methods, and `try/catch` traps

Because the proxy sits *outside* the bean:
1. **Self-invocation (`this.both()`):** Calling `this.both()` inside `TxBook` bypasses the proxy completely, so `@Transactional` never runs and each `save()` commits on its own (`count()` stays `2`). Never pass `this` bean as a method parameter to work around it—instead, **extract a separate `@Service` bean** (like `TxWriter` in `TxSelf`) or inject `ObjectProvider<TxBook>` so the call enters through the proxy.
2. **`private` methods:** `@Transactional` on a `private` method silently does nothing because CGLIB/JDK proxies only intercept `public` external calls.
3. **`try/catch` inside `@Transactional`:** Catching a `RuntimeException` *inside* the transactional method without rethrowing (or calling `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()`) swallows the signal, so Spring commits instead of rolling back.

### Rollback rules, propagation, and isolation

By default, `@Transactional` rolls back on **unchecked exceptions** (`RuntimeException` and `Error`) and **commits** on checked exceptions unless you specify `@Transactional(rollbackFor = Exception.class)`.

| | `REQUIRED` (default) | `REQUIRES_NEW` | `NESTED` |
| --- | --- | --- | --- |
| Behavior | Joins outer tx or starts one | Suspends outer tx, starts new | Savepoint inside outer tx |
| Failure effect | Inner throw marks outer rollback-only | Inner commit survives outer rollback | Rolls back to savepoint only |
| Typical use | Standard service methods | Audit log that must always save | Optional step with partial undo |

**Isolation levels** control what concurrent transactions can see: `READ_COMMITTED` (PostgreSQL default, prevents dirty reads), `REPEATABLE_READ` (prevents non-repeatable reads), and `SERIALIZABLE` (strictest, prevents phantom reads at the cost of contention). Use `@Transactional(readOnly = true)` for query-only methods so Hibernate can skip dirty checking and flushing.

## Example

The proxy call first (`0`), then self-invocation (`2`) vs calling a separate `@Service` bean `TxWriter` (`0`).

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

Try it yourself. Why does `bean.throughWriter()` print `0` while `bean.self()` prints `2`?

:::answer
self() calls this.both() on the raw TxBook instance, bypassing Spring's CGLIB proxy, so each repo.save() commits its own transaction before the exception. throughWriter() calls writer.writeBoth() on an injected @Service bean, entering TxWriter's proxy so @Transactional rolls both saves back to 0.
:::

## Common mistakes

- Calling `this.both()` inside the same `@Service` and expecting `@Transactional` to run (use a separate service bean or `ObjectProvider`).
- Putting `@Transactional` on a `private` or `final` method, where the AOP proxy cannot intercept it.
- Catching a `RuntimeException` inside the `@Transactional` method and swallowing it, causing Spring to commit instead of rolling back.
- Expecting a checked exception to roll back without setting `rollbackFor = Exception.class`.
- Calling `repo.save()` inside `@Transactional(readOnly = true)` or placing `@Transactional` on the controller instead of the service.

## Summary

- **AOP proxies.** Spring Boot defaults to CGLIB proxies (`proxyTargetClass=true`) rather than JDK dynamic proxies; calls must enter from outside the bean.
- **Self-invocation fix.** `this.method()` bypasses the proxy; extract a separate `@Service` bean (`TxWriter`) or use `ObjectProvider`.
- **Silent traps.** `@Transactional` on `private` methods does nothing, and `try/catch` inside a transactional method swallows rollback unless rethrown.
- **Rollback & propagation.** Unchecked exceptions roll back by default (checked need `rollbackFor`); `REQUIRED` joins, `REQUIRES_NEW` isolates, and `NESTED` uses savepoints.
- **Isolation & readOnly.** `READ_COMMITTED` / `REPEATABLE_READ` / `SERIALIZABLE` control concurrency; `readOnly = true` skips dirty checking on reads.

The next chapter keeps database entities inside the service and exposes clean DTOs at the controller boundary.

## Practice

1. Suppose `RollBook.both()` wraps the two `repo.save(...)` calls and `throw new IllegalStateException("short")` inside a `try { ... } catch (IllegalStateException ex) { }` block without rethrowing. What will `repo.count()` print?

:::answer
2. Catching the RuntimeException inside the @Transactional method hides the exception from the AOP proxy, so Spring sees a normal method return and commits both Meera and Asha.
:::

2. You change `RollBook.both()` to throw `new java.io.IOException("disk")` (declared with `throws IOException`) and leave `@Transactional` with no attributes. What happens to the two saved rows?

:::answer
Both rows commit (count is 2), because IOException is a checked exception and @Transactional only rolls back unchecked exceptions by default unless you add rollbackFor = IOException.class (or Exception.class).
:::

## Interview Q&A

:::qa
How do JDK dynamic proxies and CGLIB proxies differ in Spring AOP?
---
JDK dynamic proxies implement the target's interfaces, whereas CGLIB generates a runtime subclass of the target class. Spring Boot enables CGLIB by default (spring.aop.proxy-target-class=true) so concrete @Service classes work without interfaces, though final classes and private/final methods cannot be proxied.
:::

:::qa
Why does self-invocation break @Transactional, and how do you fix it cleanly?
---
Calling this.method() invokes the raw target object directly, bypassing the outer Spring proxy so no transaction is started. Fix it cleanly by moving the transactional method into a separate @Service bean (or injecting ObjectProvider<Self>), rather than passing the bean as a parameter.
:::

:::qa
When does @Transactional fail to roll back?
---
Four common cases: (1) self-invocation via this.method(), (2) @Transactional on a private method, (3) catching and swallowing a RuntimeException inside the transactional method without rethrowing, and (4) throwing a checked exception without rollbackFor.
:::

:::qa
What is the difference between REQUIRED, REQUIRES_NEW, and NESTED propagation?
---
REQUIRED (default) joins an active transaction or creates one. REQUIRES_NEW suspends the outer transaction and runs an independent transaction that commits or rolls back on its own (useful for audit logs). NESTED creates a savepoint inside the outer transaction so an inner rollback does not undo outer work.
:::

### Say this in the interview:

- "Spring Boot uses CGLIB proxies by default for `@Transactional`, so `private` methods and `this.method()` self-invocation bypass the proxy completely."
- "I fix self-invocation by extracting a separate `@Service` bean or using `ObjectProvider`, and I never swallow `RuntimeException` inside a transactional method."
- "Unchecked exceptions roll back by default while checked exceptions commit unless `rollbackFor` is set; `REQUIRES_NEW` isolates independent writes like audit logs."

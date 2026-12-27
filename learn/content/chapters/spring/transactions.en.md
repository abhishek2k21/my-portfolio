---
title: Transactions
slug: transactions
section: spring
description: A transaction is a group of database writes that commit or roll back together.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

Think of a bank transfer. Money leaves one account and enters another; if the second half fails, the first half must undo itself. Half a transfer is worse than no transfer.

Without a transaction, one `save` can remain in the database even after the next `save` fails, leaving behind a half-finished update. You need both writes to succeed together or disappear together.

Interviewers commonly ask about `@Transactional`, rollback behavior, and self-invocation—where a class calls its own method via `this`.

Where you'll see this in a real job: a payment row and a stock row belong in the same unit of work, because if one persists without the other, your numbers no longer match. In this chapter, `TxRoll` writes two rows, throws an `IllegalStateException`, and ends with a count of `0`, while `TxSelf` demonstrates how calling `this.both()` leaves a count of `2` before fixing it with an `ObjectProvider` self-call through the proxy that brings the count back to `0` (running against H2 in memory).

## Definition

A transaction is a group of database writes that either commit together or roll back together. A commit permanently saves the writes, whereas a rollback undoes all of them as if the method had never written anything before throwing.

A tiny example: two `save` calls followed by a thrown exception leave a count of `0` when invoked through the Spring bean (the managed object Spring creates and returns from `getBean`).

## How it works

### The proxy

`@Transactional` belongs on the service method rather than the controller. Spring wraps that service bean in a proxy, and the transaction logic only runs when a call enters through the proxy wrapper; calling a method directly on `this` bypasses the wrapper, so `@Transactional` never activates.

`TxRoll` fetches the `RollBook` bean from `getBean(RollBook.class)` and calls `bean.both()`, which goes through the proxy. `both` saves Meera and Asha and then throws `IllegalStateException`. Because `IllegalStateException` is a runtime (unchecked) exception—one you do not have to declare with `throws`—Spring rolls the entire transaction back by default. The `try/catch` block in `main` is only there so the program can print the final count; the rollback has already completed before `catch` runs, leaving `count()` at `0`.

Rollback rules, exactly: by default Spring rolls back on `RuntimeException` and `Error`, and commits on checked exceptions (those a method must declare with `throws`). To change that, write `@Transactional(rollbackFor = IOException.class)` so that checked exception also rolls back; `noRollbackFor` does the opposite for one runtime type. These samples use `IllegalStateException`, so the default rule applies directly. One more trap: catching the exception inside the transactional method and returning normally swallows the rollback, because the proxy sees a normal return and commits. If you must catch, rethrow, or mark the transaction rollback-only. The same surprise appears when an inner method throws, the outer method catches it, and the commit then fails with `UnexpectedRollbackException` because the inner call already marked the shared transaction rollback-only.

On its own, each repository `save` runs in a tiny individual transaction when no outer transaction is open. When the proxied `both()` starts a larger transaction, both `save` calls join that single group, so the exception rolls them both back together.

### this.both()

`TxSelf.self()` calls `this.both()` from inside the same class. Because `this` is the raw object rather than the Spring proxy, the `@Transactional` annotation does not run, and each `save` commits its own small transaction before the exception is thrown. After catching the exception, `count()` is `2`—both Meera and Asha remain in the database. That is the classic self-invocation bug: putting `@Transactional` on a method is not enough if you call it from inside the same class.

`through()` clears the earlier rows with `deleteAll()`, then calls `self.getObject().both()`. `self` is an `ObjectProvider<TxBook>` injected in the constructor; `getObject()` hands back the Spring proxy, so the call enters through the wrapper and `@Transactional` activates. The exception rolls back both writes and `count()` returns `0`. The cleanest fix in real code is a separate service bean: put `both()` in another `@Service` and call it from here, so every call naturally crosses a proxy. `ObjectProvider` self-injection is the accepted fix when the method must stay in the same class. Never pass the bean in as a method parameter from `main`; that is a demo trick, not a design.

### Propagation: join, start new, or savepoint

Propagation decides what happens when a transactional method calls another one. `REQUIRED` (the default) joins the current transaction if one exists, else starts one; both methods then commit or roll back together, and an inner failure marks the shared transaction rollback-only. `REQUIRES_NEW` suspends the current transaction and runs in a fresh one that commits or rolls back on its own: use it for audit logs that must survive even when the main work rolls back, and remember it needs a second connection from the pool (chapter 20). `NESTED` runs inside the current transaction behind a savepoint, so the inner part can roll back alone; honest limit: with JPA/Hibernate this is usually not supported (`NestedTransactionNotSupportedException`), because savepoints are a JDBC-level feature of `DataSourceTransactionManager`. Interview answer: REQUIRED joins, REQUIRES_NEW separates, NESTED savepoints.

### Isolation: what other transactions may see

Isolation decides which half-finished work other transactions can read. `READ_UNCOMMITTED` allows dirty reads of uncommitted rows. `READ_COMMITTED` (the Postgres default) reads only committed rows, but the same query twice can return different results if another transaction commits in between (non-repeatable read). `REPEATABLE_READ` keeps rows you read stable for your transaction. `SERIALIZABLE` is the strictest: transactions behave as if run one after another, at the highest cost and with more failures to retry. Set it with `@Transactional(isolation = Isolation.REPEATABLE_READ)` only when a real race demands it; the database default is right for most CRUD. H2 and Postgres defaults differ in detail, so name the level you depend on.

### Private methods and the proxy's limits

`@Transactional` on a `private` method does nothing: the proxy cannot intercept a call it cannot see, and self-invocation inside the class skips the proxy anyway. The same applies to `final` methods on a class-based (CGLIB) proxy. Keep transactional methods `public`, on the service bean, and call them from outside that bean (or through `ObjectProvider` as above). No error is printed when you get this wrong; the writes simply commit one by one, which is why the count in `TxSelf` is the proof.

### readOnly

`@Transactional(readOnly = true)` signals to Hibernate (the library mapping Java objects to database rows) that the method will not modify data. This allows Hibernate to skip dirty checking (scanning objects for changes) and flushing pending writes to the database. Put `readOnly = true` on methods that only query data with `find`, never on methods that write.

Because `TxRoll` and `TxSelf` write rows before throwing, they use the default `@Transactional` rather than `readOnly`. Putting a `save` inside a `readOnly` transaction is a mistake whose exact failure mode depends on the database, so these samples avoid it.

| | default | readOnly |
| --- | --- | --- |
| What it is | A write unit that commits or rolls back | A read unit that does not flush |
| Syntax | `@Transactional` | `@Transactional(readOnly = true)` |
| When to use | Two saves that must land together | A find only |
| Speed or memory | The write transaction lasts until the method returns | Dirty checking can be skipped |
| Common pitfall | `this.method()` skips the proxy | A save inside readOnly |

Which one should you pick? Use the default `@Transactional` when multiple writes must succeed or roll back together, and `readOnly = true` when a method only reads data. These programs use the default because they write rows: `TxRoll` prints `0`, and `TxSelf` prints `2` followed by `0`.

`web-application-type` is set to `none` so no HTTP server starts, and H2 runs in memory with `create-drop` enabled so tables exist only for the lifetime of this process. The row count—rather than printed SQL text—is what proves the transaction rolled back.

## Example

The proxy call first. Then self-invocation, and then the fix. Guess: `0`, then `2` and `0`.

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
import org.springframework.beans.factory.ObjectProvider;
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
    private final ObjectProvider<TxBook> self;
    public TxBook(TxRepo repo, ObjectProvider<TxBook> self) {
        this.repo = repo;
        this.self = self;
    }
    public long self() {
        try {
            this.both();
        } catch (IllegalStateException ex) {
            // same object, so the transaction annotation never runs
        }
        return repo.count();
    }
    public long through() {
        repo.deleteAll();
        try {
            self.getObject().both();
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
            System.out.println(bean.through());
        }
    }
}
```

**Expected output**

```output
2
0
```

`TxRoll` runs `both` through the proxy. Two saves and a throw are one group. The count is `0`. `TxSelf` first runs `this.both()`. The annotation does not run. The two saves have already committed their own small transactions. The count is `2`. `deleteAll` then clears the table. `self.getObject().both()` goes through the proxy. The count is `0`.

Line by line, `TxRoll` sets the properties and then starts the context. `getBean` returns the proxy. `both` writes Meera's row, then Asha's row, then throws. The proxy rolls the group back before the catch. `count` prints `0`. In `TxSelf`, `self` calls the same object, so each save commits on its own and the first line is `2`. `through` deletes the rows and then uses the proxy, so the second line is `0`. The `main` method has no comment. The comments sit in the catch blocks of `self` and `through`, so the file still has a comment.

Try it yourself. Why is the count `2` after `this.both()`?

:::answer
this is not the proxy. @Transactional does not run. Each save commits its own transaction before the throw. Meera and Asha remain. The count is 2. self.getObject().both() goes through the proxy, so the count after that call is 0.
:::

## Common mistakes

- Treating `this.both()` as transactional. The count stays `2`, because the call never enters the proxy.
- Putting `@Transactional` on a `private` (or `final`) method. The proxy cannot intercept it, so it silently does nothing.
- Expecting a checked exception to roll back. The default rolls back `RuntimeException` and `Error` only; add `rollbackFor` when you mean it.
- Catching the exception inside the transactional method and returning normally. The proxy sees success and commits; rethrow instead.
- Passing the bean in as a method parameter to reach the proxy. Use a separate service bean, or `ObjectProvider` self-injection.
- Saving inside a `readOnly` method. That method is for a read.

## Summary

- **Proxy and self.** `TxRoll` goes through `bean.both()`: two saves and a throw leave a count of `0`. `this.both()` skips the annotation, so the count stays `2`.
- **Fix.** A separate service bean, or `ObjectProvider` self-call `self.getObject().both()`. After `deleteAll` the count is `0`.
- **Propagation and isolation.** REQUIRED joins, REQUIRES_NEW separates (audit logs), NESTED savepoints (JDBC only, not JPA). READ_COMMITTED is the Postgres default; raise it only for a real race.
- **Traps and runtime.** Private methods, catch-and-return, and checked exceptions all skip rollback silently. `IllegalStateException` rolls back; a checked exception does not, by default.
- **readOnly.** For a read only. These programs write, so they use the default.

The next chapter does not send the database row out in the response. The response has the name and the fee, not the id.

## Practice

1. `orderService.place()` is `@Transactional` (REQUIRED) and saves an order, then calls `auditService.log()` marked `REQUIRES_NEW`, which saves an audit row and commits. Then `place()` throws a `RuntimeException`. Which rows remain?

:::answer
Only the audit row. `REQUIRES_NEW` suspended the order transaction and committed the audit row in its own transaction. The order save was in the outer transaction, so the runtime exception rolls it back. That separation is exactly why audit logging uses `REQUIRES_NEW`.
:::

2. A method is `@Transactional` and saves Ravi's row, then throws a checked `IOException` that it declares with `throws`. No `rollbackFor` is set. Does the row stay, and what one change flips the answer?

:::answer
The row stays: the default rule commits on checked exceptions and rolls back only on `RuntimeException` and `Error`. Add `@Transactional(rollbackFor = IOException.class)` and the same throw rolls the save back.
:::

## Interview Q&A

:::qa
When does @Transactional roll back?
---
By default on `RuntimeException` and `Error`, not on checked exceptions. `TxRoll` throws `IllegalStateException` through the proxy and the count is 0; add `rollbackFor = IOException.class` when a checked exception must also roll back.
:::

:::qa
REQUIRED, REQUIRES_NEW, NESTED: what is the difference?
---
REQUIRED joins the current transaction or starts one, so everything commits or rolls back together. REQUIRES_NEW suspends it and commits separately, which suits audit logs. NESTED uses a savepoint inside the current transaction, but JPA/Hibernate usually does not support it.
:::

:::qa
What is self-invocation and what is the real fix?
---
`this.both()` calls the raw object, not the proxy, so `@Transactional` never runs and each save commits alone; `TxSelf` first prints 2. Move the method to a separate service bean, or inject `ObjectProvider` and call `self.getObject().both()` so the call crosses the proxy.
:::

:::qa
Why does @Transactional on a private method do nothing?
---
The proxy cannot intercept a private call, and calls inside the class skip the proxy anyway. Keep transactional methods public on the service bean and call them from outside; no error warns you, the writes just commit one by one.
:::

:::qa
Which isolation level do you use?
---
The database default, `READ_COMMITTED` on Postgres, for normal CRUD. I raise it to `REPEATABLE_READ` or `SERIALIZABLE` only when a named race (non-repeatable or phantom reads) demands it, because stricter levels cost concurrency and retries.
:::

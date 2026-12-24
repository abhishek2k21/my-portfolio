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

Without a transaction, one `save` can remain in the database even after the next `save` fails, leaving behind a half-finished update. You need both writes to succeed together or disappear together.

Interviewers commonly ask about `@Transactional`, rollback behavior, and self-invocation—where a class calls its own method via `this`.

Where you'll see this in a real job: a payment row and a stock row belong in the same unit of work, because if one persists without the other, your numbers no longer match. In this chapter, `TxRoll` writes two rows, throws an `IllegalStateException`, and ends with a count of `0`, while `TxSelf` demonstrates how calling `this.both()` leaves a count of `2` before fixing it with a bean call that brings the count back to `0` (running against H2 in memory).

## Definition

A transaction is a group of database writes that either commit together or roll back together. A commit permanently saves the writes, whereas a rollback undoes all of them as if the method had never written anything before throwing.

A tiny example: two `save` calls followed by a thrown exception leave a count of `0` when invoked through the Spring bean (the managed object Spring creates and returns from `getBean`).

## How it works

### The proxy

`@Transactional` belongs on the service method rather than the controller. Spring wraps that service bean in a proxy, and the transaction logic only runs when a call enters through the proxy wrapper; calling a method directly on `this` bypasses the wrapper, so `@Transactional` never activates.

`TxRoll` fetches the `RollBook` bean from `getBean(RollBook.class)` and calls `bean.both()`, which goes through the proxy. `both` saves Meera and Asha and then throws `IllegalStateException`. Because `IllegalStateException` is a runtime (unchecked) exception—one you do not have to declare with `throws`—Spring rolls the entire transaction back by default. The `try/catch` block in `main` is only there so the program can print the final count; the rollback has already completed before `catch` runs, leaving `count()` at `0`.

Checked exceptions (those a method must declare with `throws`) do not trigger a rollback by default unless you configure `rollbackFor`. These samples use `IllegalStateException`, so the default rollback rule applies directly.

On its own, each repository `save` runs in a tiny individual transaction when no outer transaction is open. When the proxied `both()` starts a larger transaction, both `save` calls join that single group, so the exception rolls them both back together.

### this.both()

`TxSelf.self()` calls `this.both()` from inside the same class. Because `this` is the raw object rather than the Spring proxy, the `@Transactional` annotation does not run, and each `save` commits its own small transaction before the exception is thrown. After catching the exception, `count()` is `2`—both Meera and Asha remain in the database. That is the classic self-invocation bug: putting `@Transactional` on a method is not enough if you call it from inside the same class.

`through()` clears the earlier rows with `deleteAll()`, then calls `bean.both()` using the proxy returned by `getBean`. This time the proxy activates `@Transactional`, the exception rolls back both writes, and `count()` returns `0`. Always route transactional calls through the Spring bean rather than expecting `this.method()` to roll back.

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

`TxRoll` runs `both` through the proxy. Two saves and a throw are one group. The count is `0`. `TxSelf` first runs `this.both()`. The annotation does not run. The two saves have already committed their own small transactions. The count is `2`. `deleteAll` then clears the table. `bean.both()` goes through the proxy. The count is `0`.

Line by line, `TxRoll` sets the properties and then starts the context. `getBean` returns the proxy. `both` writes Meera's row, then Asha's row, then throws. The proxy rolls the group back before the catch. `count` prints `0`. In `TxSelf`, `self` calls the same object, so each save commits on its own and the first line is `2`. `through` deletes the rows and then uses the proxy, so the second line is `0`. The `main` method has no comment. The comments sit in the catch blocks of `self` and `through`, so the file still has a comment.

Try it yourself. Why is the count `2` after `this.both()`?

:::answer
this is not the proxy. @Transactional does not run. Each save commits its own transaction before the throw. Meera and Asha remain. The count is 2. bean.both() goes through the proxy, so the count after that call is 0.
:::

## Common mistakes

- Treating `this.both()` as transactional. The count stays `2`, because the call never enters the proxy.
- Expecting a checked exception to roll back. The default rolls back a runtime exception only.
- Putting the annotation on the controller and leaving the service method open.
- Saving inside a `readOnly` method. That method is for a read.
- Asking the SQL text to prove the rollback. The count is enough, because it counts rows.
- Thinking the catch happens before the rollback. On the proxy, the rollback is already done.

## Summary

- **Proxy.** `TxRoll` goes through `bean.both()`. Two saves and a throw leave a count of `0`.
- **Self.** `this.both()` skips the annotation. The count stays `2`.
- **Fix.** `bean.both()` is the proxy. After `deleteAll` the count is `0`.
- **Runtime.** `IllegalStateException` rolls back. A checked exception does not, by default.
- **readOnly.** For a read only. These programs write, so they use the default.

The next chapter does not send the database row out in the response. The response has the name and the fee, not the id.

## Practice

1. What does `TxRoll` print?

:::answer
0. bean.both() runs through the proxy. Meera and Asha are saved, then IllegalStateException is thrown. The runtime exception rolls the group back. count shows that both rows are gone.
:::

2. Why are the two lines of `TxSelf` different?

:::answer
The first line is 2, because this.both() is not the proxy and both saves commit. The second line is 0, because after deleteAll, bean.both() runs through the proxy and the throw rolls the group back.
:::

## Interview Q&A

:::qa
When does @Transactional roll back?
---
On a runtime exception, by default. TxRoll throws IllegalStateException, which is a runtime exception. Both saves are in that method, and the call is bean.both(). The count is 0. A checked exception can leave a commit unless you set rollbackFor. These samples do not use a checked exception. The catch exists so the count can be printed. The rollback has already finished when the call came through the proxy.
:::

:::qa
What does self-invocation break?
---
this.both() is on the same object, not on the proxy. The annotation does not run. Each repository save commits its own small transaction. The first line of TxSelf is 2, so Meera and Asha both remain. Writing the annotation on the method is not enough. The call has to enter through the proxy. through makes that call with bean.both().
:::

:::qa
What is the fix?
---
Keep the work in a method you call on the bean from outside. TxSelf.through takes the bean from getBean and calls bean.both(). deleteAll removes the earlier rows first. The throw rolls the group back. The second line is 0. Do not call this.method() from inside the class when you need that method's transaction.
:::

:::qa
When does readOnly belong?
---
When the method only reads. @Transactional(readOnly = true) lets Hibernate skip a flush and a dirty check. A flush sends pending writes to the database. A dirty check looks for an object that changed. TxRoll and TxSelf write, so they use the default annotation. A save inside readOnly depends on the database. Keep readOnly on a method that only finds.
:::

:::qa
Why does the count prove the rollback more clearly than the SQL text?
---
Hibernate's SQL text can change with the version. count() counts rows. TxRoll prints 0, which means both saves were removed. TxSelf prints 2 and then 0. Those numbers are what a test can lock. The URL is H2 memory. The banner and the log are off, so nothing prints besides the count.
:::

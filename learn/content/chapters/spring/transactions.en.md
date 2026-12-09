---
title: Transactions
slug: transactions
section: spring
description: Two saves and a throw leave a count of 0. this.both() leaves a count of 2. The call through the bean leaves 0.
tags: [transaction, rollback, proxy]
template: concept
code: java
---

## Why it matters

One save can succeed while the next one fails, and the first row stays on the desk. The fee was taken and the card was not written, or the card was written and the fee was not taken. Both must land, or neither. An interviewer asks for `@Transactional`, rollback, and self-invocation. Where you'll see this in a real job: the mess clerk writes the fee line and the card line on one page. Tearing up the page means both lines are gone. `TxRoll` writes two rows, throws `IllegalStateException`, and the count is `0`. `TxSelf` first leaves a count of `2` through `this.both()`, then a count of `0` through the bean. The URL is still H2 memory.

## Definition

A transaction is one unit of work. A commit keeps the unit. A rollback removes the unit.

Think of the mess clerk. The clerk writes the fee and the card on one page. Stopping in the middle means tearing up the page, not keeping half of it.

A tiny example: two `save` calls and one throw. The count is `0` when the call goes through the bean.

## How it works

### The proxy

`@Transactional` belongs on the service method, not on the controller. Spring wraps the bean in a proxy. The annotation runs when the call enters through that proxy. `TxRoll` takes the bean from `getBean(RollBook.class)` and calls `bean.both()`. That is the proxy. `both` saves Meera and Asha, then throws `IllegalStateException`. A runtime exception rolls back by default. The catch exists so the program can print, and the rollback has already finished before the catch. `count()` is `0`. Both rows are gone.

A checked exception does not roll back by default unless you set `rollbackFor`. These samples do not throw a checked exception. `IllegalStateException` is a runtime exception, so the rule is direct.

`save` on the repository is its own small transaction when no larger transaction is open. The proxied `both` opens one larger transaction, so the saves inside it stay in that unit. The throw takes them all.

### this.both()

`TxSelf.self()` calls `this.both()`. `this` is not the proxy. It is the same object. The annotation does not run. Each `save` commits its own small transaction before the throw. After the catch, the count is `2`. Meera and Asha both remain. That is the mistake. Writing the annotation on the method is not enough when the call comes from inside the same class.

`through` calls `deleteAll` first, so the earlier count is cleared. Then it calls `bean.both()`. `bean` is the proxy from `getBean`. The annotation runs. The throw rolls back. The count is `0`. The fix is to keep the work in a method that is called through the proxy. Do not expect a rollback from `this.method()`.

### readOnly

`@Transactional(readOnly = true)` tells Hibernate this method will not write, so a flush and a dirty check are not needed. Put it on a method that only calls `find`. `TxRoll` and `TxSelf` write, then throw, so they use the default annotation, not readOnly. A `save` inside readOnly is a mistake. Whether the write fails depends on the database. These programs do not take that path.

| | default | readOnly |
| --- | --- | --- |
| What it is | A write unit that commits or rolls back | A read unit that does not flush |
| Syntax | `@Transactional` | `@Transactional(readOnly = true)` |
| When to use | Two saves that must land together | A find only |
| Speed or memory | The write transaction lasts until the method returns | Dirty checking can be skipped |
| Common pitfall | `this.method()` skips the proxy | A save inside readOnly |

Which one should you pick? The default for two saves and a throw. readOnly when the method only reads. These programs use the default, because they write. `TxRoll` prints `0`. `TxSelf` prints `2` and then `0`.

`web-application-type` is `none`. There is no HTTP. H2 is memory, and `create-drop` is on. The proof of the transaction is the count, not SQL. The SQL text is not printed.

## Example

The proxy alone, then self-invocation and the fix. Guess: `0`, then `2` and `0`.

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

`TxRoll` runs `both` through the proxy. Two saves and a throw are one unit. The count is `0`. `TxSelf` first runs `this.both()`. The annotation stays asleep. The two saves have already committed. The count is `2`. `deleteAll` then clears the table. `bean.both()` goes through the proxy. The count is `0`.

Try it yourself. Why is the count `2` after `this.both()`?

:::answer
this is not the proxy. @Transactional does not run. Each save commits its own transaction before the throw. Meera and Asha remain. The count is 2. bean.both() goes through the proxy, so the count after that call is 0.
:::

## Common mistakes

- Treating `this.both()` as transactional. The count stays `2`.
- Expecting a checked exception to roll back. The default is runtime only.
- Putting the annotation on the controller and leaving the service open.
- Saving inside a `readOnly` method.
- Asking SQL text to prove the rollback. The count is enough.
- Thinking the catch happens before the rollback. On the proxy, the rollback is already done.

## Summary

- **Proxy.** `TxRoll` goes through `bean.both()`. Two saves and a throw leave a count of `0`.
- **Self.** `this.both()` skips the annotation. The count stays `2`.
- **Fix.** `bean.both()` is the proxy. After `deleteAll` the count is `0`.
- **Runtime.** `IllegalStateException` rolls back. A checked exception does not, by default.
- **readOnly.** For a read only. These programs write, so they use the default.

The next chapter does not send the entity out. The response has the name and the fee, not the id.

## Practice

1. What does `TxRoll` print?

:::answer
0. bean.both() runs through the proxy. Meera and Asha are saved, then IllegalStateException is thrown. The runtime exception rolls the unit back. count shows that both rows are gone.
:::

2. Why are the two lines of `TxSelf` different?

:::answer
The first line is 2, because this.both() is not the proxy and both saves commit. The second line is 0, because after deleteAll, bean.both() runs through the proxy and the throw rolls the unit back.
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
Keep the work in a method you call on the bean from outside. TxSelf.through takes the bean from getBean and calls bean.both(). deleteAll removes the earlier rows first. The throw rolls the unit back. The second line is 0. Do not call this.method() from inside the class when you need that method's transaction.
:::

:::qa
When does readOnly belong?
---
When the method only reads. @Transactional(readOnly = true) lets Hibernate skip a flush and a dirty check. TxRoll and TxSelf write, so they use the default annotation. A save inside readOnly depends on the database. The contract of these programs is the count, not readOnly. Keep readOnly on a method that only finds.
:::

:::qa
Why is the count a better proof than SQL?
---
Hibernate's SQL text can change with the version. count() counts rows. TxRoll prints 0, which means both saves were removed. TxSelf prints 2 and then 0. Those numbers are what the test locks. The URL is H2 memory. The banner and the log are off, so nothing prints besides the count.
:::

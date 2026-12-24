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

Bina transaction ke agar ek `save` chal jaaye aur agla `save` fail ho jaaye, toh pehli row database mein hi reh jaati hai. Aap chahte ho ki ya toh dono writes saath save hon, ya phir dono hat jaayein.

Interviewer aapse `@Transactional`, rollback, aur self-invocation ke baare mein poochta hai—jahan rollback ka matlab likhi hui rows ko wapas hatana hai aur self-invocation ka matlab usi class ke andar `this` se method call karna hai.

Asli job mein: payment ki row aur stock ki row ek hi group mein honi chahiye, kyunki agar ek save ho jaaye aur doosri na ho toh hisaab bigad jaata hai. Is chapter mein `TxRoll` do rows likhta hai, `IllegalStateException` throw karta hai, aur final count `0` aata hai; jabki `TxSelf` dikhata hai ki `this.both()` se count `2` reh jaata hai, aur bean ke through call karne par count phir se `0` ho jaata hai (H2 in-memory database par).

## Definition

Transaction database writes ka ek aisa group hai jo ya toh saath commit hota hai ya saath roll back hota hai. Commit ka matlab hai writes database mein pakki tarah save ho jaati hain, jabki rollback un sabko hata deta hai jaise throw se pehle kuch likha hi na gaya ho.

Chhota example: do `save` calls ke baad ek exception throw hone par count `0` rehta hai, basharte call Spring bean ke through aaye (`bean` woh object hai jo Spring banata hai aur aapko `getBean` se deta hai).

## How it works

### Proxy

`@Transactional` controller par nahi, balki service method par lagta hai. Spring us service bean ke chaaron taraf ek proxy wrapper lagata hai, aur `@Transactional` tabhi chalta hai jab call us wrapper ke through aaye—seedha `this` par ki gayi call wrapper ko bypass kar deti hai, isliye annotation kaam nahi karta.

`TxRoll` `getBean(RollBook.class)` se bean leta hai aur `bean.both()` call karta hai, jo proxy ke through jaata hai. `both` Meera aur Asha ko save karta hai aur phir `IllegalStateException` throw karta hai. Kyunki `IllegalStateException` ek runtime (unchecked) exception hai—jise method par `throws` likh kar declare nahi karna padta—Spring default roop se poore group ko rollback kar deta hai. `main` mein `try/catch` sirf isliye hai taaki program count print kar sake; `catch` chalne se pehle hi rollback poora ho chuka hota hai aur `count()` `0` aata hai.

Checked exceptions (jinhe signature par `throws` se likhna padta hai) default roop se rollback nahi kartin jab tak aap `rollbackFor` na lagao. Yeh samples `IllegalStateException` use karte hain, isliye default rollback rule seedha laagu hota hai.

Jab koi bada transaction khula na ho, toh repository ka har `save` apne aap mein ek chhota transaction hota hai. Lekin proxy ke through `both()` ek bada transaction khol deta hai, isliye andar ke dono saves usi group mein jud jaate hain aur exception un dono ko saath rollback kar deti hai.

### this.both()

`TxSelf.self()` usi class ke andar se `this.both()` call karta hai. Kyunki `this` asli object hai na ki Spring proxy, `@Transactional` activate nahi hota aur har `save` exception throw hone se pehle hi apna chhota transaction commit kar deta hai. Exception catch karne ke baad `count()` `2` milta hai—Meera aur Asha dono database mein reh jaati hain. Yahi self-invocation ki galti hai: agar call usi class ke andar se aa rahi hai toh sirf method par annotation likhna kaafi nahi hota.

`through()` pehle `deleteAll()` se purana count saaf karta hai, aur phir `getBean` se mile proxy `bean.both()` ko call karta hai. Is baar proxy annotation ko chalata hai, exception dono writes ko rollback karti hai, aur `count()` `0` aata hai. Hamesha transactional kaam Spring bean ke through call karo, `this.method()` se rollback ki ummeed mat rakho.

### readOnly

`@Transactional(readOnly = true)` Hibernate (jo Java objects ko table rows se jodta hai) ko batata hai ki yeh method kuch likhega nahi. Isse Hibernate dirty checking (objects mein badlav check karna) aur pending writes ko database mein flush karna skip kar sakta hai. Ise sirf un methods par lagao jo sirf `find` se data padhte hain, likhne wale methods par nahi.

Kyunki `TxRoll` aur `TxSelf` rows likhne ke baad throw karte hain, woh default `@Transactional` use karte hain, `readOnly` nahi. `readOnly` ke andar `save` karna galti hai aur iska asar database par depend karta hai, isliye yeh programs woh rasta nahi lete.

| | default | readOnly |
| --- | --- | --- |
| Kya hai | Likhne ki unit, commit ya rollback | Padhne ki unit, flush nahi |
| Syntax | `@Transactional` | `@Transactional(readOnly = true)` |
| Kab use karo | Do saves jo saath hon | Sirf find |
| Speed ya memory | Method ke end tak write transaction | Dirty check kam ho sakta hai |
| Common pitfall | `this.method()` proxy chhod deta hai | readOnly ke andar save |

Kaun sa chunoon? Jab kai writes ko saath commit ya rollback hona ho toh default `@Transactional` chuno, aur jab method sirf data padh raha ho toh `readOnly = true`. Yeh programs default use karte hain kyunki yeh likhte hain: `TxRoll` `0` print karta hai aur `TxSelf` pehle `2` aur phir `0`.

`web-application-type=none` se koi HTTP server start nahi hota, aur H2 memory mein `create-drop` ke saath chalta hai taaki tables sirf is process ke dauran rahein. Transaction rollback hone ka saboot SQL text nahi balki final row count hai.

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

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

Bank transfer socho. Paisa ek account se nikalta hai aur doosre mein jaata hai; doosra hissa fail ho to pehla hissa khud ko undo kare. Aadha transfer, koi transfer na hone se bura hai.

Bina transaction ke agar ek `save` chal jaaye aur agla `save` fail ho jaaye, toh pehli row database mein hi reh jaati hai. Aap chahte ho ki ya toh dono writes saath save hon, ya phir dono hat jaayein.

Interviewer aapse `@Transactional`, rollback, aur self-invocation ke baare mein poochta hai—jahan rollback ka matlab likhi hui rows ko wapas hatana hai aur self-invocation ka matlab usi class ke andar `this` se method call karna hai.

Asli job mein: payment ki row aur stock ki row ek hi group mein honi chahiye, kyunki agar ek save ho jaaye aur doosri na ho toh hisaab bigad jaata hai. Is chapter mein `TxRoll` do rows likhta hai, `IllegalStateException` throw karta hai, aur final count `0` aata hai; jabki `TxSelf` dikhata hai ki `this.both()` se count `2` reh jaata hai, aur `ObjectProvider` se proxy ke through self-call karne par count phir se `0` ho jaata hai (H2 in-memory database par).

## Definition

Transaction database writes ka ek aisa group hai jo ya toh saath commit hota hai ya saath roll back hota hai. Commit ka matlab hai writes database mein pakki tarah save ho jaati hain, jabki rollback un sabko hata deta hai jaise throw se pehle kuch likha hi na gaya ho.

Chhota example: do `save` calls ke baad ek exception throw hone par count `0` rehta hai, basharte call Spring bean ke through aaye (`bean` woh object hai jo Spring banata hai aur aapko `getBean` se deta hai).

## How it works

### Proxy

`@Transactional` controller par nahi, balki service method par lagta hai. Spring us service bean ke chaaron taraf ek proxy wrapper lagata hai, aur `@Transactional` tabhi chalta hai jab call us wrapper ke through aaye—seedha `this` par ki gayi call wrapper ko bypass kar deti hai, isliye annotation kaam nahi karta.

`TxRoll` `getBean(RollBook.class)` se bean leta hai aur `bean.both()` call karta hai, jo proxy ke through jaata hai. `both` Meera aur Asha ko save karta hai aur phir `IllegalStateException` throw karta hai. Kyunki `IllegalStateException` ek runtime (unchecked) exception hai—jise method par `throws` likh kar declare nahi karna padta—Spring default roop se poore group ko rollback kar deta hai. `main` mein `try/catch` sirf isliye hai taaki program count print kar sake; `catch` chalne se pehle hi rollback poora ho chuka hota hai aur `count()` `0` aata hai.

Rollback rules, bilkul saaf: default mein Spring `RuntimeException` aur `Error` par rollback karta hai, aur checked exceptions (jinhe `throws` se declare karna padta hai) par commit kar deta hai. Badalna ho to `@Transactional(rollbackFor = IOException.class)` likho taaki woh checked exception bhi rollback kare; `noRollbackFor` ek runtime type ke liye ulta karta hai. Yeh samples `IllegalStateException` use karte hain, isliye default rule seedha laagu hota hai. Ek aur jaal: transactional method ke andar exception catch karke normal return kar dena rollback ko nigal jaata hai, kyunki proxy ko normal return dikhta hai aur woh commit kar deta hai. Catch karna hi hai to rethrow karo, ya transaction ko rollback-only mark karo. Wahi hairani tab aati hai jab inner method throw kare, outer catch kar le, aur commit `UnexpectedRollbackException` se fail ho jaaye kyunki inner call shared transaction ko pehle hi rollback-only mark kar chuki thi.

Jab koi bada transaction khula na ho, toh repository ka har `save` apne aap mein ek chhota transaction hota hai. Lekin proxy ke through `both()` ek bada transaction khol deta hai, isliye andar ke dono saves usi group mein jud jaate hain aur exception un dono ko saath rollback kar deti hai.

### this.both()

`TxSelf.self()` usi class ke andar se `this.both()` call karta hai. Kyunki `this` asli object hai na ki Spring proxy, `@Transactional` activate nahi hota aur har `save` exception throw hone se pehle hi apna chhota transaction commit kar deta hai. Exception catch karne ke baad `count()` `2` milta hai—Meera aur Asha dono database mein reh jaati hain. Yahi self-invocation ki galti hai: agar call usi class ke andar se aa rahi hai toh sirf method par annotation likhna kaafi nahi hota.

`through()` pehle `deleteAll()` se purana count saaf karta hai, phir `self.getObject().both()` call karta hai. `self` constructor mein inject hua `ObjectProvider<TxBook>` hai; `getObject()` Spring proxy wapas deta hai, isliye call wrapper se ghusti hai aur `@Transactional` chalta hai. Exception dono writes rollback karti hai aur `count()` `0` aata hai. Asli code mein sabse saaf fix alag service bean hai: `both()` doosri `@Service` mein rakho aur yahan se call karo, taaki har call khud proxy paar kare. `ObjectProvider` self-injection tab ka maana hua fix hai jab method usi class mein rehna hi hai. Bean ko `main` se method parameter bana kar kabhi mat bhejo; woh demo trick hai, design nahi.

### Propagation: join, naya, ya savepoint

Propagation tay karta hai ki transactional method doosre ko call kare to kya ho. `REQUIRED` (default) maujooda transaction join karta hai agar ho, varna naya shuru karta hai; dono methods saath commit ya rollback hote hain, aur inner failure shared transaction ko rollback-only mark kar deti hai. `REQUIRES_NEW` maujooda transaction ko rok kar taaze transaction mein chalta hai jo apne aap commit ya rollback hota hai: audit logs ke liye use karo jo main kaam rollback hone par bhi bachne chahiye, aur yaad rakho use pool se doosri connection chahiye (chapter 20). `NESTED` maujooda transaction ke andar savepoint ke peeche chalta hai, taaki inner hissa akela rollback ho sake; imaandaar limit: JPA/Hibernate ke saath yeh aam taur par supported nahi (`NestedTransactionNotSupportedException`), kyunki savepoints `DataSourceTransactionManager` ki JDBC-level cheez hain. Interview jawab: REQUIRED join karta hai, REQUIRES_NEW alag karta hai, NESTED savepoint hai.

### Isolation: doosre transactions kya dekh sakte hain

Isolation tay karta hai ki aadha-adhoora kaam doosre transactions kitna padh sakte hain. `READ_UNCOMMITTED` uncommitted rows ki dirty reads deta hai. `READ_COMMITTED` (Postgres default) sirf committed rows padhta hai, par wahi query do baar alag jawab de sakti hai agar beech mein doosra transaction commit kar de (non-repeatable read). `REPEATABLE_READ` padhi hui rows ko tumhare transaction ke liye stable rakhta hai. `SERIALIZABLE` sabse sakht hai: transactions aise behave karte hain jaise ek ke baad ek chale hon, sabse zyada cost aur zyada retries ke saath. Use `@Transactional(isolation = Isolation.REPEATABLE_READ)` se tabhi lagao jab asli race maange; zyada tar CRUD ke liye database default sahi hai. H2 aur Postgres defaults detail mein alag hain, isliye jis level par nirbhar ho uska naam lo.

### Private methods aur proxy ki limits

`private` method par `@Transactional` kuch nahi karta: proxy woh call rok hi nahi sakta jo use dikhti nahi, aur class ke andar ki self-invocation waise bhi proxy chhod deti hai. Class-based (CGLIB) proxy par `final` methods ka bhi yahi haal hai. Transactional methods `public` rakho, service bean par, aur unhe us bean ke bahar se call karo (ya upar ki tarah `ObjectProvider` se). Galti par koi error print nahi hota; writes bas ek-ek karke commit ho jaati hain, isliye `TxSelf` ka count hi saboot hai.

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

`TxRoll` proxy se `both` chalata hai. Do saves aur ek throw ek group hain. Count `0` hai. `TxSelf` pehle `this.both()` chalata hai. Annotation nahi chalta. Do saves apna chhota transaction commit kar chuki hoti hain. Count `2` hai. `deleteAll` uske baad table saaf karta hai. `self.getObject().both()` proxy se jaata hai. Count `0` hai.

Line by line, `TxRoll` pehle properties set karta hai, phir context start karta hai. `getBean` proxy deta hai. `both` Meera ki row likhta hai, phir Asha ki row, phir exception phekta hai. Proxy group ko rollback karta hai, catch se pehle. `count` `0` print karta hai. `TxSelf` mein `self` usi object pe call karta hai, isliye har save alag commit ho jaati hai aur pehli line `2` hai. `through` pehle rows mitaata hai, phir `self.getObject().both()` se proxy wali call karta hai, isliye doosri line `0` hai. Main method mein comment nahi hai. Comment `self` aur `through` ke catch blocks mein hai, isliye file ka comment rule poora hai.

Khud try karo. `this.both()` ke baad count kyun `2` hai?

:::answer
this proxy nahi hai. @Transactional nahi chalta. Har save apna transaction commit kar leta hai, throw se pehle. Meera aur Asha rehte hain. Count 2 hai. self.getObject().both() proxy se jaata hai, isliye uske baad count 0 hai.
:::

## Common mistakes

- `this.both()` ko transactional samajhna. Count `2` rehta hai, kyunki call proxy tak nahi pahunchti.
- `@Transactional` `private` (ya `final`) method par lagana. Proxy use rok nahi sakta, isliye woh chup chaap kuch nahi karta.
- Checked exception se rollback ki ummeed rakhna. Default sirf `RuntimeException` aur `Error` pe rollback karta hai; matlab ho to `rollbackFor` jodo.
- Transactional method ke andar exception catch karke normal return karna. Proxy ko success dikhta hai aur woh commit kar deta hai; rethrow karo.
- Proxy tak pahunchne ke liye bean ko method parameter bana kar bhejna. Alag service bean use karo, ya `ObjectProvider` self-injection.
- `readOnly` method ke andar `save` karna. Woh method padhne ke liye hai.

## Summary

- **Proxy aur self.** `TxRoll` `bean.both()` se jaata hai: do saves aur throw pe count `0` hai. `this.both()` annotation chhod deta hai, count `2` reh jaata hai.
- **Fix.** Alag service bean, ya `ObjectProvider` self-call `self.getObject().both()`. `deleteAll` ke baad count `0` hai.
- **Propagation aur isolation.** REQUIRED join karta hai, REQUIRES_NEW alag karta hai (audit logs), NESTED savepoint hai (sirf JDBC, JPA nahi). READ_COMMITTED Postgres default hai; asli race ho tabhi badhao.
- **Jaal aur runtime.** Private methods, catch-and-return, aur checked exceptions teeno rollback chup chaap chhod dete hain. `IllegalStateException` rollback karti hai; checked exception default pe nahi karti.
- **readOnly.** Sirf padhne ke liye. Yeh programs likhte hain, isliye default annotation hai.

Agla chapter database ki row ko response mein nahi bhejta. Response mein naam aur fee hote hain, id nahi.

## Practice

1. `orderService.place()` `@Transactional` (REQUIRED) hai aur order save karta hai, phir `REQUIRES_NEW` marked `auditService.log()` call karta hai, jo audit row save karke commit karta hai. Phir `place()` `RuntimeException` throw karta hai. Kaunsi rows bachengi?

:::answer
Sirf audit row. `REQUIRES_NEW` ne order transaction ko rok kar audit row apne transaction mein commit ki. Order save outer transaction mein tha, isliye runtime exception use rollback kar deti hai. Yahi alagav hai jis ke liye audit logging `REQUIRES_NEW` use karti hai.
:::

2. Ek method `@Transactional` hai aur Ravi ki row save karta hai, phir checked `IOException` throw karta hai jo woh `throws` se declare karta hai. `rollbackFor` set nahi hai. Row bachegi kya, aur kaunsa ek badlav jawab palat dega?

:::answer
Row bachegi: default rule checked exceptions par commit karta hai aur sirf `RuntimeException` aur `Error` par rollback. `@Transactional(rollbackFor = IOException.class)` jodo aur wahi throw save ko rollback kar dega.
:::

## Interview Q&A

:::qa
@Transactional kab rollback karta hai?
---
Default mein `RuntimeException` aur `Error` par, checked exceptions par nahi. `TxRoll` proxy se `IllegalStateException` throw karta hai aur count 0 hai; checked exception bhi rollback kare to `rollbackFor = IOException.class` jodo.
:::

:::qa
REQUIRED, REQUIRES_NEW, NESTED mein kya farq hai?
---
REQUIRED maujooda transaction join karta hai ya naya shuru karta hai, isliye sab saath commit ya rollback hota hai. REQUIRES_NEW use rok kar alag commit karta hai, jo audit logs ke kaam aata hai. NESTED maujooda transaction ke andar savepoint use karta hai, par JPA/Hibernate aam taur par use support nahi karta.
:::

:::qa
Self-invocation kya hai aur asli fix kya hai?
---
`this.both()` asli object ko call karta hai, proxy ko nahi, isliye `@Transactional` kabhi chalta nahi aur har save akela commit hota hai; `TxSelf` pehle 2 print karta hai. Method ko alag service bean mein le jao, ya `ObjectProvider` inject karke `self.getObject().both()` call karo taaki call proxy paar kare.
:::

:::qa
Private method par @Transactional kuch kyun nahi karta?
---
Proxy private call rok nahi sakta, aur class ke andar ki calls waise bhi proxy chhod deti hain. Transactional methods service bean par public rakho aur bahar se call karo; koi error chetaavni nahi deta, writes bas ek-ek karke commit ho jaati hain.
:::

:::qa
Kaunsa isolation level use karte ho?
---
Database default, Postgres par `READ_COMMITTED`, normal CRUD ke liye. `REPEATABLE_READ` ya `SERIALIZABLE` tabhi badhata hoon jab naam wali race (non-repeatable ya phantom reads) maange, kyunki sakht levels concurrency aur retries khate hain.
:::

---
title: "Factory and builder"
slug: creational-patterns
section: lld
description: "A factory builds a plate from a kind, a builder adds parts in separate calls, and an unknown soup is refused."
tags: [factory, builder, creational]
---

## Introduction

Creational patterns decide where new is written. A factory means the caller says a kind, such as veg or egg, and one class builds the right plate. A builder means the parts arrive in separate calls: bun, patty, sauce, then build. In this chapter's dry run a veg thali and an egg thali print, soup is refused, and a burger is sesame bean mint or sesame bean none. This is not private menu code from Swiggy. The names are lesson names. Singleton is not a program here, because one global maker hands tests a shared state.

Keep this order. First see why new on every screen is a weak idea. Then run MealDesk: veg, egg, soup. Then run BurgerOrder: a full burger and one without sauce. At the end, the case where a factory is unnecessary, only one class and two fields. The edges are the refusal of soup and the none of a skipped sauce. If an unknown kind quietly became veg, the caller would not learn that soup is not on the menu. If the builder printed null for a missing part, the order slip would look broken. The words none and refused are clear on purpose.

## 1. Where new lives

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Where new lives
subtitle: Like Swiggy showing a screen that does not know the class name
nodes: Kind | Maker | Plate
captions: veg or egg | one class | thali
pill: ok | focus
step: 1. Kind | The caller says veg or egg. | focus: 0
step: 2. Maker | MealMaker does new here. | focus: 1
step: 3. Plate | The plate name prints as a thali. | focus: 2
:::

When every screen writes new VegPlate, a new plate type forces every screen to change. A factory keeps new in one place. The caller only passes the string veg or egg. This is not a live class list from a Swiggy kitchen. Before the dry run, ask one question: how many places write the class name? One place is sound. The same if on five screens is not. A builder arrives when parts are optional and a long constructor list makes the order easy to mix up.

### 1.1 new in one place

:::steps
title: new in one place
subtitle: Like Swiggy and new in one place
nodes: Kind | Maker | Plate
captions: veg or egg | one class | thali
pill: ok | focus
step: 1. Kind | The caller says veg or egg. | focus: 0
step: 2. Maker | MealMaker does new here. | focus: 1
step: 3. Plate | The plate name prints as a thali. | focus: 2
:::

The dry run is in words for now, and the program is in the next section. The caller passes kind veg. The maker builds a VegPlate. plate() returns veg thali. A second call on egg returns egg thali. The screen does not write the name VegPlate. The edge is a copy-paste if. If three screens keep their own if on kind egg and one screen is not updated, egg becomes a veg thali there too. The factory stops that drift inside one method. An app like Swiggy can have many kitchens, and here there are only two kinds.

A constructor is fine when there is one class and two parts, such as a name and a price. new PlateItem(idli, 40) does not need a factory. Start the factory dry run when a second class exists. The edge is over-design. A MealMaker for only one VegPlate is an extra class, not a decision. In an interview, say: use a factory when the caller should not know the subclass name. Use a builder when parts are optional and order matters. The two are not always required together.

### 1.2 Optional parts

:::steps
title: Optional parts
subtitle: Like Swiggy and Optional parts
nodes: List | Call | Blank
captions: three parts | chain | none
pill: ok | focus
step: 1. List | Bun, patty, and sauce are separate. | focus: 0
step: 2. Call | Each part is one call. | focus: 1
step: 3. Blank | A missing call stays none. | focus: 2
:::

The builder idea, before the program, is this. A burger has three parts. You set bun sesame, patty bean, and sauce mint in separate calls. build() returns one object whose describe is sesame bean mint. If the sauce call is skipped, sauce stays none, not null. The edge is a long constructor list: new Burger(sesame, bean, mint) can swap arguments, and the compiler will not stop a string from sitting where another string was expected. Named calls reduce that swap. This is not a copy of a combo builder from Swiggy.

A default value is a design choice too. plain bun, missing patty, and none sauce are the lesson defaults. In the dry run we set the patty to bean so missing does not show. The edge is build() still returning an object when the patty is missing. A kitchen should not receive that as a confirmed burger. This program does not refuse inside build. It prints none or missing so you can see which part was skipped. A version two can refuse a missing patty inside build(). Version one shows the gap. It does not hide it.

## 2. Factory

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Factory
subtitle: Like Swiggy showing veg, egg, and a refused soup
nodes: Veg | Egg | Soup
captions: veg thali | egg thali | refused
pill: ok | focus
step: 1. Veg | make veg, and the plate is veg thali. | focus: 0
step: 2. Egg | make egg, and the plate is egg thali. | focus: 1
step: 3. Soup | make soup is null, and the line is refused soup. | focus: 2
:::

The factory method here is MealMaker.make. The string veg returns a VegPlate, egg returns an EggPlate, and any other string returns null. The desk prints refused soup for that null. This is not a menu API from Swiggy. Adding a second class changes a branch inside make, not the screens. O shows up here, and not fully, because make itself is edited. A map is better when the kinds grow. With two kinds, the if is fine.

### 2.1 Veg and egg

:::steps
title: Veg and egg
subtitle: Like Swiggy and Veg and egg
nodes: Veg | Egg | Soup
captions: veg thali | egg thali | refused
pill: ok | focus
step: 1. Veg | make veg, and the plate is veg thali. | focus: 0
step: 2. Egg | make egg, and the plate is egg thali. | focus: 1
step: 3. Soup | make soup is null, and the line is refused soup. | focus: 2
:::

The MealDesk dry run is three lines. MealMaker.make(veg).plate() prints veg thali. make(egg).plate() prints egg thali. make(soup) is null, so the desk does not call plate() and prints refused soup. Calling plate() on null would crash, and that is the edge the program avoids. If soup became a veg thali, the third line would be veg thali and the bug would hide. The refusal line shows the bug. The caller learns that the kind is wrong.

The order inside equals is an edge too. kind.equals(egg) crashes when kind is null. The program uses the idea of egg.equals(kind): the constant comes first, so a null kind does not crash, and the method returns a null plate. In the dry run soup is not a null reference. soup is an unknown string. The two edges differ: an unknown string, and a null string. In an interview, say the factory will not crash on either a null kind or an unknown kind. Unknown is refused. Treating a null input as refused as well can be version two. Here soup is the unknown sample.

This factory prints a veg thali, an egg thali, and refused soup.

```java MealDesk.java run
interface MealPlate {
    String plate();
}

class VegPlate implements MealPlate {
    public String plate() {
        return "veg thali";
    }
}

class EggPlate implements MealPlate {
    public String plate() {
        return "egg thali";
    }
}

class MealMaker {
    static MealPlate make(String kind) {
        if ("egg".equals(kind)) {
            return new EggPlate();
        }
        if ("veg".equals(kind)) {
            return new VegPlate();
        }
        return null;
    }
}

public class MealDesk {
    public static void main(String[] args) {
        // Factory picks the class. An unknown kind is refused.
        System.out.println(MealMaker.make("veg").plate());
        System.out.println(MealMaker.make("egg").plate());
        MealPlate missing = MealMaker.make("soup");
        System.out.println(missing == null ? "refused soup" : missing.plate());
    }
}
```

**Expected output**

```output
veg thali
egg thali
refused soup
```

### 2.2 When a map fits

:::steps
title: When a map fits
subtitle: Like Swiggy and When a map fits
nodes: If | Map | Grow
captions: two kinds | many kinds | one edit
pill: ok | focus
step: 1. If | An if is easy to read for two kinds. | focus: 0
step: 2. Map | A map stays clearer for ten kinds. | focus: 1
step: 3. Grow | A new class is one entry, not the screens. | focus: 2
:::

The dry run for two kinds already works with an if: veg thali, egg thali, refused soup. At ten kinds that if becomes long and one branch will return the wrong plate. A map can hold kind to class. That growth is the edge. In an interview, do not say an if is always wrong. Say: an if for two, a map for more, and never new on the screens. A menu in an app like Swiggy can be long. The lesson has three inputs so you can see the refusal. The map's code is not in this file. The idea is.

Do not turn the factory into a database. The dry run is three strings in memory. The edge is reading the kind from SQL, then returning a veg thali when the connection fails. That hides the failure. The lesson factory is pure: an input string, and a plate or null. There is no network. If you later read kinds from a file, unknown should still be refused, not defaulted to veg. The refusal is the expected result of the test. Do not turn soup into veg just to look green.

## 3. Builder

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Builder
subtitle: Like Swiggy showing bun, patty, and sauce as separate calls
nodes: Bun | Patty | Sauce
captions: sesame | bean | mint or none
pill: ok | focus
step: 1. Bun | bun is set to sesame. | focus: 0
step: 2. Patty | patty is set to bean. | focus: 1
step: 3. Sauce | sauce is mint or none. | focus: 2
:::

A builder makes one object in steps. BurgerMaker methods for bun, patty, and sauce return this, so the calls can chain. build() returns that same object. The full dry run is sesame bean mint. The partial dry run is sesame bean none. This is not code for a burger SKU at Swiggy. The chain helps because the argument's role is in the method name. none without sauce is clear. null would look strange on a slip.

### 3.1 Chain and build

:::steps
title: Chain and build
subtitle: Like Swiggy and Chain and build
nodes: Bun | Patty | Sauce
captions: sesame | bean | mint or none
pill: ok | focus
step: 1. Bun | bun is set to sesame. | focus: 0
step: 2. Patty | patty is set to bean. | focus: 1
step: 3. Sauce | sauce is mint or none. | focus: 2
:::

BurgerOrder runs two builders. The first sets bun sesame, patty bean, sauce mint, then build. describe() prints sesame bean mint. The second sets bun sesame, patty bean, skips sauce, then build. describe() prints sesame bean none, because the default sauce is none. Read both dry-run lines together. The edge is calling build() twice on one builder and changing sauce in between. You get the same object both times, and the earlier line changes too. A new burger needs a new BurgerMaker.

Returning this is the chain. bun() returns the maker, so .patty() can run on it. The mint line of the dry run is built from that chain. The edge is a void method when you still try to chain. That will not compile. In this program all three methods return the maker. In an interview, do not call the builder only pretty syntax. Say: optional part, named step, a default that is not null, and a new maker for each order. sesame bean none proves that default.

This builder prints a full burger and a burger with no sauce.

```java BurgerOrder.java run
class BurgerStack {
    String bun = "plain";
    String patty = "missing";
    String sauce = "none";

    String describe() {
        return bun + " " + patty + " " + sauce;
    }
}

class BurgerMaker {
    private final BurgerStack burger = new BurgerStack();

    BurgerMaker bun(String bun) {
        burger.bun = bun;
        return this;
    }

    BurgerMaker patty(String patty) {
        burger.patty = patty;
        return this;
    }

    BurgerMaker sauce(String sauce) {
        burger.sauce = sauce;
        return this;
    }

    BurgerStack build() {
        return burger;
    }
}

public class BurgerOrder {
    public static void main(String[] args) {
        // Builder sets parts one call at a time. A skipped sauce stays none.
        BurgerStack full = new BurgerMaker().bun("sesame").patty("bean").sauce("mint").build();
        BurgerStack bare = new BurgerMaker().bun("sesame").patty("bean").build();
        System.out.println(full.describe());
        System.out.println(bare.describe());
    }
}
```

**Expected output**

```output
sesame bean mint
sesame bean none
```

### 3.2 A missing patty

:::steps
title: A missing patty
subtitle: Like Swiggy and A missing patty
nodes: Default | See | Refuse
captions: missing | print | later
pill: ok | focus
step: 1. Default | The patty starts as missing. | focus: 0
step: 2. See | build prints it and does not hide it. | focus: 1
step: 3. Refuse | Version two can refuse a missing patty. | focus: 2
:::

If someone sets only bun sesame and calls build, describe is not a finished burger. It is sesame missing none. The bun was set, the patty stayed at the default missing, and the sauce stayed at the default none. This dry run is not the program's second line, because the program does set the patty. You can still run it on paper. The kitchen edge is that a ticket with a missing patty should not reach a cook. Version one shows the string so the bug is visible. Version two can make build() return no object when the patty is missing. Say the difference.

Keep validation in the builder or in the caller, in one place. The dry run sesame bean none shows the caller a missing sauce, not a missing patty. The edge is checking in two places. If the maker refuses and the desk also refuses, the error arrives twice and the messages can differ. Choose one rule. In this lesson the maker fills defaults and prints. The desk refuses soup on its own, not the burger. Do not mix one pattern's error with the other pattern's error.

## 4. When plain new is enough

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: When plain new is enough
subtitle: Like Swiggy showing one class that does not need a factory
nodes: Name | Price | New
captions: idli | 40 | constructor
pill: ok | focus
step: 1. Name | The name is idli. | focus: 0
step: 2. Price | The price 40 is a lesson number. | focus: 1
step: 3. New | A direct new is enough. | focus: 2
:::

Not every object comes from a factory. A name and a price, as on a PlateItem, can come from a constructor directly. A factory is for choosing a subclass. A builder is for optional parts. This is not a request to put a pattern on every DTO in an app like Swiggy. A dry run of idli 40 can use a constructor, with no MealMaker. The edge is saying a pattern name without showing where new lives. An interviewer will ask for the place.

### 4.1 Two fields

:::steps
title: Two fields
subtitle: Like Swiggy and Two fields
nodes: Name | Price | New
captions: idli | 40 | constructor
pill: ok | focus
step: 1. Name | The name is idli. | focus: 0
step: 2. Price | The price 40 is a lesson number. | focus: 1
step: 3. New | A direct new is enough. | focus: 2
:::

Dry run: new PlateItem(idli, 40). There are two fields and no subclass. A factory would not choose anything here. Picture the output order 12 idli 40, which is close to a later program, and the point here is creation. The edge is creating IdliItem and DosaItem as separate classes when the only difference is a string. That is a wrong use of a factory. One class, one name field. A separate class belongs when the behaviour differs, such as veg thali and egg thali returning different text from plate().

Tests stay small with the same rule. A constructor test: name idli, price 40. A factory test: veg, egg, refused soup. A builder test: sesame bean mint and sesame bean none. Three tests, three questions. The edge is proving all three patterns in one test. On failure you will not know which new was wrong. Keep them apart. That split helps a review in a delivery app like Swiggy. The names here belong to the lesson.

### 4.2 A caution about singleton

:::steps
title: A caution about singleton
subtitle: Like Swiggy and A caution about singleton
nodes: Global | Share | Test
captions: one maker | shared | hard to reset
pill: ok | focus
step: 1. Global | One MealMaker for the whole app. | focus: 0
step: 2. Share | Two orders see the same state. | focus: 1
step: 3. Test | A test can forget to reset it. | focus: 2
:::

A singleton means one object and global access. Picture a dry run: the first order builds a veg thali and the maker keeps last kind as veg. The second order reads last kind without passing a kind and gets a veg thali again, even though it asked for egg. That shared state is the edge. MealMaker in this chapter is a static method and does not store last kind, so it is not a singleton. Each call sees its own input. It becomes global when you keep the last result.

A singleton is awkward in tests because order starts to matter. If the veg test runs first, the egg test might see veg. The three dry-run lines veg, egg, and refused soup stay stable only when there is no last kind. The edge is forgetting a reset. In an interview, mention a singleton sometimes for config, not for a meal. Factory and builder are the working patterns in this chapter. Keep their output ready: veg thali, egg thali, refused soup, sesame bean mint, and sesame bean none.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The caller says veg or egg, and the factory picks the class. | The screen does not write new VegPlate.
line: An unknown soup is refused, not turned into a veg thali. | Show the bug.
line: A builder sets bun, patty, and sauce in named steps. | The role is in the method name.
line: A skipped sauce prints none, not null. | Default is a word you can read.
line: A direct new is enough for one class with two fields. | Do not add a factory for idli and 40.
line: A singleton meal maker can leak the last kind into the next order. | Tests then depend on order.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Where new lives.** The dry run is in words for now, and the program is in the next section. The caller passes kind veg. The maker builds a VegPlate. plate() returns veg thali. A second call on egg returns egg thali. The screen does not write the name VegPlate. The edge is a copy-paste if. If three screens keep their own if on kind egg and one screen is not updated, egg becomes a veg thali there too. The factory stops that drift inside one method. An app like Swiggy can have many kitchens, and here there are only two kinds.
- **2. Factory.** The MealDesk dry run is three lines. MealMaker.make(veg).plate() prints veg thali. make(egg).plate() prints egg thali. make(soup) is null, so the desk does not call plate() and prints refused soup. Calling plate() on null would crash, and that is the edge the program avoids. If soup became a veg thali, the third line would be veg thali and the bug would hide. The refusal line shows the bug. The caller learns that the kind is wrong.
- **3. Builder.** BurgerOrder runs two builders. The first sets bun sesame, patty bean, sauce mint, then build. describe() prints sesame bean mint. The second sets bun sesame, patty bean, skips sauce, then build. describe() prints sesame bean none, because the default sauce is none. Read both dry-run lines together. The edge is calling build() twice on one builder and changing sauce in between. You get the same object both times, and the earlier line changes too. A new burger needs a new BurgerMaker.
- **4. When plain new is enough.** Dry run: new PlateItem(idli, 40). There are two fields and no subclass. A factory would not choose anything here. Picture the output order 12 idli 40, which is close to a later program, and the point here is creation. The edge is creating IdliItem and DosaItem as separate classes when the only difference is a string. That is a wrong use of a factory. One class, one name field. A separate class belongs when the behaviour differs, such as veg thali and egg thali returning different text from plate().

## Practice Questions

1. What do make(veg), make(egg), and make(soup) return?

:::answer
**Answer:** veg thali, egg thali, and refused soup.

1. Take a VegPlate from veg.
2. Take an EggPlate from egg.
3. Do not call plate() on soup.
4. Write refused soup.

**Edges:** Turning unknown into veg hides the bug.
:::

2. What does the burger print when sauce is skipped?

:::answer
**Answer:** sesame bean none. The default sauce is none, not null.

1. Make a new maker.
2. Set bun sesame and patty bean.
3. Do not set sauce.
4. Write sesame bean none.

**Edges:** Two builds on one maker return the same object.
:::

3. When does the difference between a factory and a constructor show up?

:::answer
**Answer:** When there are two subclasses. With one class and two fields, a direct new is enough.

1. Give idli 40 to a constructor.
2. Give veg and egg to the factory.
3. Do not write the class name on the screen.
4. Do not write a factory for a single class.

**Edges:** IdliItem and DosaItem are a wrong split when only the string differs.
:::

4. What is the difference between a null kind and an unknown string?

:::answer
**Answer:** Neither crashes in this factory. Unknown soup is refused. A null input is a separate edge.

1. Keep the constant on the left of equals.
2. Call soup an unknown string.
3. Do not call plate() on a null plate.
4. Write the refused line.

**Edges:** kind.equals crashes when kind is null.
:::

5. Why does a builder chain fail with a void method?

:::answer
**Answer:** A chain needs the maker returned. The next call does not compile on void.

1. Let bun return the maker.
2. Call patty on it.
3. Set sauce mint.
4. Write sesame bean mint.

**Edges:** A void chain is a compile error, not a runtime bug.
:::

6. How does a singleton meal maker break a test?

:::answer
**Answer:** Last kind stays. After a veg test, an egg test can see veg.

1. Do not store last kind.
2. Let each call see its own input.
3. Keep veg, egg, and refused soup stable.
4. Think about a singleton separately for config.

**Edges:** Forgetting a reset lets test order change the result.
:::

## Assignment

Write a MealMaker that returns a veg thali for veg, an egg thali for egg, and null for soup. The desk prints refused soup for null and does not call plate(). Separately, write a BurgerMaker that returns sesame bean mint for sesame, bean, and mint, and sesame bean none when sauce is skipped. Use a new maker for each burger. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a Swiggy menu.

## Q&A

:::qa
When do you use a factory?
---
When the caller should not write the subclass name. The caller says veg or egg. MealMaker builds a VegPlate or an EggPlate. soup is unknown, so refused soup prints, and plate() is not called on null.

When there is only one class, a direct new is enough, such as idli 40. A factory there is an extra class.
:::

:::qa
When is a builder better than a constructor?
---
When parts are optional and string arguments can be swapped. bun sesame, patty bean, and sauce mint are named calls. With no sauce, sesame bean none appears, not null.

Two builds on one maker return the same object. A new order needs a new maker. Do not write a builder for two fields.
:::

:::qa
Why not default an unknown kind to veg?
---
Because the caller would not learn that soup is not on the menu. The third line of the dry run is refused soup. That line shows the bug.

Returning a veg thali when a connection fails is hiding. The lesson factory is pure: string in, plate or null out. There is no network.
:::

:::qa
Why does O not apply fully to this factory?
---
Because a new kind still asks for a branch inside MealMaker.make. The screens do not change, which is the useful part. make itself is edited, so O is not complete.

A map brings that edit down to one entry when there are ten kinds. An if is easy to read for two kinds. Do not say an if is always wrong.
:::

:::qa
Why not make the meal maker a singleton?
---
Because last kind can survive between two orders. After veg, egg can still become a veg thali. Test order starts to change the result.

The maker in this chapter does not store last kind. Each call sees its own input. Consider a singleton sometimes for config, not for a meal.
:::

:::qa
What is the output of the two patterns in this chapter?
---
Factory: veg thali, egg thali, refused soup. Builder: sesame bean mint and sesame bean none. Both mains run real classes, not a bare print.

plate() does not run on soup. A skipped sauce is not null. Say those two edges in the interview. This is not a Swiggy menu.
:::


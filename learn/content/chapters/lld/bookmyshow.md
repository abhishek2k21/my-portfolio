---
title: "Ek seat book karna"
slug: bookmyshow
section: lld
description: "A1 Neha ke naam pe booked hai. Ravi ko taken milta hai. A2 free rehta hai, aur B9 seat hai hi nahi."
tags: ["booking", "seat", "hall"]
code: java
template: concept
---

## Why it matters

Seat ka rule parking spot jaisa hai: ya to free hai, ya ek booking hai. Extra rule yeh hai ki jo code kabhi seat tha hi nahi, use book karke bana nahi sakte. Interviewer poochta hai doosra naam taken kyun hai, padosi seat kyun nahi badli, aur B9 ko no seat kyun milta hai. Asli job mein hall map ka maalik hota hai. Unknown code nayi seat insert nahi karta.

## Definition

Ek seat ya free hoti hai, ya ek insaan ke naam pe booked. English mein is rule ko seat invariant kehte hain. Doosri book usi code pe `taken` kehti hai aur naam replace nahi karti. Jo code map mein hai hi nahi, woh `no seat` hai.

Chhota example: Neha `A1` book karti hai. Ravi ko `A1 taken` milta hai. Hall mein `A2` `free` rehta hai. `B9` `no seat B9` sunta hai.

## How it works

### Boolean sirf mana karta hai, naam nahi rakhta

`MovieSeat` ke paas `code` hai aur `booked` boolean hai. Boolean `false` se shuru hota hai. `book` pehle `booked` dekhta hai. True ho to `code + " taken"` return hota hai. False ho to `booked = true` aur return `code + " booked for " + user` hota hai. User ka naam field nahi hai. Woh sirf pehli return string mein hai.

`main` pehle `book("Neha")` karta hai. Line `A1 booked for Neha` hai. Phir `book("Ravi")`. Flag true hai, isliye `A1 taken` hai. Ravi ka naam store nahi hua. Neha ka naam bhi doosri baar padhne ko kahin nahi hai, kyunki pehli string print ho kar gayi. Boolean itna hi kehta hai ki doosri book mana hai. Woh yeh nahi kehta ki pehli book kiski thi. Ek seat ka refusal yahi se poora hai. Hall ka sawal, padosi aur naam, is class mein hai hi nahi.

Flag ko baad mein false kiye bina doosri book kabhi pass nahi hoti. Yeh file unbook nahi karti. Taken final hai jab tak koi aur method flag na giraaye. Aisa method yahan nahi hai.

### Map ek value mein free ya naam rakhta hai

`SmallHall` `LinkedHashMap` rakhta hai. Constructor `A1` aur `A2` ko `"free"` se put karta hai. `B9` put nahi hota. `book` pehle `containsKey` dekhta hai. Key na ho to `"no seat "` + code return hota hai. Put nahi hota. Key ho aur value `"free"` na ho to `code + " taken"` return hota hai. Value free ho to `put(code, user)` hota hai aur return `code + " " + user` hota hai.

`main` `book("A1", "Neha")` karta hai. Line `A1 Neha` hai. `row` `A1=` + value + ` A2=` + value jodta hai. Print `A1=Neha A2=free` hai. Phir `book("B9", "Ravi")`. Key nahi hai. Line `no seat B9` hai. Map mein `B9` bana hi nahi. `A2` ab bhi `free` hai, kyunki `A1` ki booking ne doosri key nahi chhui.

Ek value isliye kaafi hai kyunki `"free"` aur naam ek hi slot hain. Boolean alag aur naam alag hon to ek true ho sakta hai jab naam null ho, ya naam ho jab flag false ho. Map woh split nahi karta. Value ya `free` hai ya insaan ka naam. `row` seedha wahi value print karta hai. `LinkedHashMap` insertion order rakhta hai. `row` keys ko naam se maangta hai, loop se nahi, isliye line `A1` phir `A2` fixed hai.

### Unknown code nayi seat nahi hai

`containsKey` pehle isliye hai kyunki missing aur taken alag jawab hain. `B9` taken nahi hai. Taken ka matlab seat thi aur kisi ne le li. `B9` thi hi nahi. Agar missing pe `put` kar do, hall badh jaayega aur galat code asli seat ban jaayega. Invariant yeh hai ki seats wahi hain jo constructor ne daali. `book` size nahi badhata.

Doosri book `A1` pe `taken` hogi, kyunki value `Neha` hai aur `"free".equals` false hai. Sample woh doosri book hall pe nahi chalaata. Pehli file wahi refusal boolean se dikhati hai. Hall wali file padosi aur missing code dikhati hai. Interview mein dono lines bolo: same seat `taken`, unknown code `no seat`.

| | Boolean flag | Map value |
| --- | --- | --- |
| Kya hai | Booked hai ya nahi, naam store nahi | `free` ya insaan ka naam |
| Syntax | `booked = true` | `seats.put(code, user)` |
| Kab use karo | Ek seat sirf doosri book roke | Hall naam aur padosi dikhaye |
| Speed ya memory | Ek boolean | Ek lookup, ek string |
| Common pitfall | Baad mein naam print na ho | Missing key pe nayi seat `put` ho |

Ek seat ka sirf refusal ho to boolean chuno. Hall ko naam, padosi, aur `no seat` chahiye to map chuno. `B9` ko `put` mat karo.

## Example

Neha `A1` book karti hai. Ravi usi seat pe kya sunega? Dono lines output se pehle guess karo.

```java BookSeat.java run
class MovieSeat {
    final String code;
    boolean booked;

    MovieSeat(String code) {
        this.code = code;
    }

    String book(String user) {
        if (booked) {
            return code + " taken";
        }
        booked = true;
        return code + " booked for " + user;
    }
}

public class BookSeat {
    public static void main(String[] args) {
        // Book seat A1 for Neha. A second book on A1 is refused.
        MovieSeat seat = new MovieSeat("A1");
        System.out.println(seat.book("Neha"));
        System.out.println(seat.book("Ravi"));
    }
}
```

**Expected output**

```output
A1 booked for Neha
A1 taken
```

Pehli call flag false paati hai, use true karti hai, aur Neha ka naam sirf is string mein hai. Doosri call flag true paati hai. Line `A1 taken` hai. Ravi store nahi hota. Flag wapas false nahi hota.

Hall mein `A1` aur `A2` hain. `B9` nahi hai. Teen lines kya hongi? Output se pehle guess karo.

```java OneSeat.java run
class SmallHall {
    private final java.util.Map<String, String> seats = new java.util.LinkedHashMap<>();

    SmallHall() {
        seats.put("A1", "free");
        seats.put("A2", "free");
    }

    String book(String code, String user) {
        if (!seats.containsKey(code)) {
            return "no seat " + code;
        }
        if (!"free".equals(seats.get(code))) {
            return code + " taken";
        }
        seats.put(code, user);
        return code + " " + user;
    }

    String row() {
        return "A1=" + seats.get("A1") + " A2=" + seats.get("A2");
    }
}

public class OneSeat {
    public static void main(String[] args) {
        // One seat is booked. The neighbour stays free. An unknown code is refused.
        SmallHall hall = new SmallHall();
        System.out.println(hall.book("A1", "Neha"));
        System.out.println(hall.row());
        System.out.println(hall.book("B9", "Ravi"));
    }
}
```

**Expected output**

```output
A1 Neha
A1=Neha A2=free
no seat B9
```

`A1` ki value `free` thi, ab `Neha` hai. Return `A1 Neha` hai. `row` `A2` ko nahi chhuta, isliye `free` rehta hai. `B9` key nahi hai. Method put nahi karta. Line `no seat B9` hai. Map ka size ab bhi `2` hai.

Khud try karo. Hall pe `A1` Neha ke paas hai. `book("A1", "Ravi")` kya return karega?

:::answer
`A1 taken`. Value `Neha` hai, `"free"` nahi. `put` nahi hota. Ravi `A1` ka holder nahi banta. `A2` is call se nahi badalta. `no seat` tab hota jab key missing ho. `A1` missing nahi hai.
:::

## Common mistakes

- Doosri book pe naam replace kar dena. `taken` purana holder chhodta hai.
- `B9` missing hone pe `put` kar dena. Galat code nayi seat ban jaata hai.
- Boolean aur naam dono rakhna, jo alag ho sakein. Map ek value rakhta hai.
- `taken` aur `no seat` ko ek shabd bana dena. Ek seat thi, doosri thi hi nahi.
- `row` ko sirf booked seat dikhana. Sample `A2=free` bhi bolta hai.

## Summary

- **Ek seat.** `MovieSeat` pehli book pe flag true karta hai. Doosri `A1 taken` hai.
- **Naam.** Neha sirf pehli return string mein hai. Boolean use baad mein nahi rakhta.
- **Hall.** `A1` `Neha` banta hai. `A2` `free` rehta hai. Row `A1=Neha A2=free` hai.
- **Missing.** `B9` `no seat B9` hai. `book` nayi key insert nahi karta.
- **Ek value.** Map `free` ya naam rakhta hai, taaki flag aur naam alag na hon.

Agla chapter Ek lift hai, jahan floor range ke bahar ka press reject hota hai.

## Practice

1. `MovieSeat` pe Neha ke baad aap object se naam kaise padhoge? Kyun nahi padh sakte?

:::answer
Padh nahi sakte. `booked` sirf true hai. `Neha` field mein likha nahi gaya. Woh pehli return string mein tha, aur woh string store nahi hui. Doosri call `A1 taken` deti hai, bina kisi naam ke. Naam chahiye ho to hall wali map value use karo, jahan `A1` ki value `Neha` rehti hai.
:::

2. `SmallHall` pe `book("A2", "Ravi")` `A1` Neha ke baad kya karega, aur `row` kya hogi?

:::answer
Return `A2 Ravi` hai. `A2` ki value `free` thi, isliye `put` use `Ravi` kar deta hai. `A1` `Neha` rehti hai. `row` `A1=Neha A2=Ravi` hogi. `B9` jaisa missing code yeh nahi hai. `A2` constructor mein thi.
:::

## Interview Q&A

:::qa
Doosri book taken kyun hai?
---
`MovieSeat` ka `booked` pehli call pe true ho jaata hai. Doosri call, Ravi ki, flag true paati hai aur `A1 taken` return karti hai. `booked = true` us branch mein hai hi nahi. Naam replace nahi hota, kyunki naam field hai hi nahi. Hall pe bhi rule wahi hai: value `free` na ho to `taken`, aur `put` nahi hota.
:::

:::qa
B9 taken kyun nahi hai?
---
`taken` ka matlab seat maujood thi aur koi use le chuka hai. `B9` constructor mein put hi nahi hui. `containsKey` false hai, isliye line `no seat B9` hai. `book` us branch pe `put` nahi karta. Missing ko taken kehoge to galat code asli seat ban jaayegi. Dono refusals alag hain.
:::

:::qa
Boolean aur map value mein kya farak hai?
---
Boolean sirf booked ya nahi kehta. Neha ka naam pehli string ke baad gayab hai. Map ki value `free` se shuru hoti hai aur book pe insaan ka naam ban jaati hai. `row` `A1=Neha A2=free` print kar sakti hai. Boolean aur naam alag fields hon to ek true ho sakta hai jab naam null ho. Ek value woh split nahi karti.
:::

:::qa
A2 free kyun rehti hai jab A1 book ho?
---
`book` sirf us key ko `put` karta hai jo argument mein aayi. `A1` `Neha` banti hai. `A2` ki value `free` rehti hai, kyunki us key pe koi call nahi hui. `row` dono keys ko alag padhta hai. Ek seat ki booking padosi ko nahi chhuti. `B9` is row mein hai hi nahi, kyunki woh key bani nahi.
:::

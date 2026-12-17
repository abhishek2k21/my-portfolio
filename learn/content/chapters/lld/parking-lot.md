---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Spot par koi plate nahi hoti, ya exactly ek plate hoti hai. Doosri plate full sunti hai."
tags: ["parking", "spot", "invariant"]
code: java
template: concept
---

## Why it matters

Do cars ek spot par hon to yeh nahi pata kaun si car bahar nikalegi. Spot khud yeh rule pakde, lot ki alag string nahi. Interviewer poochta hai doosri plate purani plate ki jagah likhti hai ya mana karti hai, aur galat leave plate ko hatati hai ya chhodti hai. Asli job mein spot plate ka maalik hota hai. Lot sirf code se us spot tak pahunchta hai, aur status ka ek hi shabd `full` hota hai.

## Definition

Ek parking spot ek plate rakhta hai, ya kuch nahi. English mein is rule ko invariant kehte hain. Invariant ek aisa rule hai jo har method ke baad bhi sach rehta hai. Yahan rule yeh hai ki spot par koi plate nahi hai, ya exactly ek plate hai. `park` plate tabhi likhta hai jab field khaali ho. Bhara spot `full` return karta hai. `leave` field tabhi clear karta hai jab argument stored plate ke `equals` ho.

Chhota example: `KA01AB1234` spot `A1` par `parked` hota hai. Agla plate `full` sunta hai. Field pehli plate par rehta hai.

## How it works

### Ek field, ek fact

`Spot` ke paas `code` hai aur `car` hai. `car` shuru mein `null` hai, kyunki constructor use set nahi karta. `null` ka matlab koi plate nahi. `park` pehle `car != null` dekhta hai. Agar plate pehle se hai, method `"full"` return karta hai. Assignment nahi hoti. Agar field khaali hai, `car = plate` hota hai aur return `"parked "` + plate + `" at "` + code hota hai.

`main` pehle `KA01AB1234` park karta hai. Line `parked KA01AB1234 at A1` hai. Phir `KA02CD5678` park karta hai. Field null nahi hai, isliye line `full` hai. Doosri plate field mein gayi hi nahi. `A1` ab bhi `KA01AB1234` hai. Overwrite isliye mana hai kyunki do plates ek spot par hon to leave ko pata nahi chalta kaun si car bahar hai. Invariant ek string mein rehta hai: `null` ya ek plate. Teesri state, jaise do plates ki list, is class mein hai hi nahi.

`full` ek status word hai. Code us word ke saath nahi judta. `full A1` aur `busy` do alag boliyan hain, aur woh split is chapter mein nahi hai. Dono programs bhare spot par `full` hi kehte hain. Ek hi shabd isliye hai taaki caller doosri file mein doosra matlab na dhoonde. `A1` park ki safal line mein hai, `parked KA01AB1234 at A1`. Mana ki line sirf `full` hai.

### Leave tabhi clear karta hai jab plate mile

`Bay` leave ka rule dikhata hai, aur `park` wahi `full` return karta hai. Khaali spot par return `"parked "` + plate + `" at "` + code hai. Dono classes ka bhara jawab ek hai. `leave` do checks ek condition mein karta hai: `car == null` ya `!car.equals(plate)`. Dono par return `"missing"` hai. Field nahi badalti. Sahi plate par `car = null` hota hai aur return `"left "` + plate hai. `equals` letters dekhta hai. `==` do string objects ko dekhta hai. Plates text hain, isliye `equals` hai.

`main` pehle `MH12XY1001` park karta hai, spot `B2` par. Phir `MH99ZZ0000` se leave. Letters nahi milte, isliye `missing`. Field ab bhi `MH12XY1001` hai. Phir `MH12XY1002` park hota hai. Field null nahi hai, isliye line `full` hai. Doosri plate andar nahi gayi. Phir sahi plate se leave. Line `left MH12XY1001` hai. Field `null` hai. Phir `MH12XY1002` park hota hai, kyunki khaali check pass hota hai. Line `parked MH12XY1002 at B2` hai.

Har call ke baad rule sach rehta hai. Park ke baad ek plate hai. Galat leave ke baad wahi ek plate hai. `full` ke baad bhi wahi ek plate hai, kyunki assignment nahi hui. Sahi leave ke baad koi plate nahi hai. Agla park phir se exactly ek plate rakhta hai. Koi call do plates nahi banati, aur koi call galat plate ko `null` nahi karti.

### Spot maalik hai, lot nahi

Agar lot ek alag string mein "A1 free" likhe aur spot ke `car` mein plate ho, dono facts alag ho sakte hain. Is chapter mein fact spot ke field mein hai. Code spot ka naam hai, plate nahi. Kai spots baad mein code se spot ka map ho sakte hain. Rule us map par nahi chadhta. Har spot apna `car` khud check karta hai. Map sirf spot dhoondhta hai. Woh agla growth hai. Yahan ek spot kaafi hai, kyunki invariant ek object par dikh jaata hai.

Same letters dubara park karna bhi `full` hai. `park` doosri call par `equals` nahi dekhta. Woh sirf `null` dekhta hai. Pehli plate ab bhi field mein hai, chahe doosri call wahi text ho. Leave hi field ko `null` karta hai, aur woh bhi tab jab letters milen. Isliye `full` overwrite nahi hai. Woh mana hai.

| | Khaali spot | Bhara spot |
| --- | --- | --- |
| Kya hai | `car` `null` hai | `car` exactly ek plate hai |
| Syntax | `car = plate` aur `parked` | `full`, assignment nahi |
| Kab use karo | Pehli car aaye | Doosri car usi spot par aaye |
| Speed ya memory | Ek null check | Wahi ek check, koi list nahi |
| Common pitfall | Leave ke baad null bhoolna | Doosri plate se purani plate replace ho jaaye |

Khaali ho to `park` likho, aur bhara ho to `full` do, kyunki spot par koi plate nahi hoti ya exactly ek plate hoti hai.

## Example

`A1` par pehli plate aur doosri plate kya sunenge? Dono lines output se pehle guess karo.

```java ParkCar.java run
class Spot {
    final String code;
    String car;

    Spot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full";
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // The second plate does not replace the first. The status word is full.
        Spot spot = new Spot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full
```

Pehli call field khaali paati hai. `car` `KA01AB1234` ban jaata hai. Line code bhi bolti hai. Doosri call `car != null` paati hai. Assignment nahi hoti. Line `full` hai. `KA02CD5678` field mein nahi hai. Rule ab bhi ek plate hai.

Ab leave. Galat plate, bhara park, sahi leave, phir nayi plate. Paanch lines output se pehle guess karo.

```java LeaveSpot.java run
class Bay {
    final String code;
    String car;

    Bay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full";
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }

    String leave(String plate) {
        if (car == null || !car.equals(plate)) {
            return "missing";
        }
        car = null;
        return "left " + plate;
    }
}

public class LeaveSpot {
    public static void main(String[] args) {
        // A wrong plate stays. full means the spot still holds one plate.
        Bay bay = new Bay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.park("MH12XY1002"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001 at B2
missing
full
left MH12XY1001
parked MH12XY1002 at B2
```

Pehli line park hai. Doosri `missing` hai, kyunki `MH99ZZ0000` stored plate se `equals` nahi. Field nahi hati. Teesri line `full` hai, kyunki doosri plate assignment nahi karti. Chauthi line sahi plate hai, `car` `null` hota hai. Paanchvi line nayi plate hai, kyunki spot phir khaali tha. `full` dono programs ka bhara status hai.

Khud try karo. `Bay` par `MH12XY1001` parked hai aur aap `leave("MH12XY1001")` se pehle `park("MH12XY1002")` karte ho. Woh park kya return karega?

:::answer
`full`. Field ab bhi `MH12XY1001` hai, `null` nahi. `park` assignment nahi karta. `MH12XY1002` andar nahi jaati. Sahi `leave` ke baad hi agla `park` `parked` sunta hai. Rule us call ke baad bhi exactly ek plate hai.
:::

## Common mistakes

- Doosri plate se `car` ko overwrite kar dena. Sample `full` kehta hai aur purani plate rehti hai.
- Galat plate par `car = null` kar dena. `missing` field ko nahi chhoota.
- Plate compare `==` se karna. Letters ke liye `equals` hai.
- Lot ki alag string mein free ya full likhna, jab fact spot ke `car` mein hai.
- Bhare spot ke liye `full` aur `busy` do shabd rakhna. Dono programs ek shabd `full` use karti hain.

## Summary

- **Invariant.** Har method ke baad spot par koi plate nahi hoti, ya exactly ek plate hoti hai.
- **Park.** `KA01AB1234` `parked` hai. `KA02CD5678` `full` sunta hai aur field nahi badalti.
- **Galat leave.** `MH99ZZ0000` `missing` hai. `MH12XY1001` field mein rehti hai.
- **Sahi leave.** `left MH12XY1001` field ko `null` karta hai. Tab `MH12XY1002` park hoti hai.
- **Ek shabd.** Bhara spot `full` kehta hai. `full A1` aur `busy` is chapter ke jawab nahi hain.

Agla chapter Ek seat book karna hai, jahan seat khaali rehti hai ya ek naam par booked rehti hai.

## Practice

1. `Spot` `A1` par `KA01AB1234` ke baad `park("KA01AB1234")` dubara kya return karega? Field kya rahegi?

:::answer
`full`. Pehli call ke baad `car` null nahi hai, chahe plate wahi letters hon. Method doosri baar assign nahi karta. Field `KA01AB1234` rehti hai. Same letters bhi doosri booking nahi hain. Khaali check `equals` nahi dekhta. Woh sirf `null` dekhta hai.
:::

2. Khaali `Bay` par `leave("MH12XY1001")` kya return karta hai, aur field kyun nahi badalti?

:::answer
`missing`. Condition `car == null` true hai, isliye `equals` tak pahunchne se pehle return ho jaata hai. `car = null` wali line chalti hi nahi, aur field pehle se null hai. Leave tabhi `left` kehta hai jab stored plate argument se `equals` ho.
:::

## Interview Q&A

:::qa
Is spot ka invariant kya hai?
---
Invariant ek aisa rule hai jo har method ke baad bhi sach rehta hai. Yahan spot par koi plate nahi hai, ya exactly ek plate hai. `park` tabhi likhta hai jab field null ho. Doosri call `full` return karti hai, aur purani plate rehti hai. Do plates ki list is class mein hai hi nahi. `leave` tabhi `null` karta hai jab letters milen.
:::

:::qa
Galat leave missing kyun hai, aur field kyun rehti hai?
---
`leave` `car == null` ya `!car.equals(plate)` par `missing` return karta hai. `MH99ZZ0000` `MH12XY1001` se letters mein nahi milta. Assignment `car = null` us branch mein hai hi nahi. Sahi plate `left MH12XY1001` deti hai aur field clear karti hai. Uske baad `MH12XY1002` park ho sakti hai. Galat leave ke baad agla park `full` hota hai.
:::

:::qa
equals kyun hai, == kyun nahi?
---
Plate ek `String` hai. `==` dekhta hai ki dono variables ek object hain ya nahi. `equals` letters dekhta hai. Do alag string objects same plate ka text rakh sakte hain. Leave ko text chahiye, identity nahi. `MH12XY1001` tabhi `left` hai jab letters milen. Galat letters `missing` hain.
:::

:::qa
Spot plate ka maalik kyun hai, lot kyun nahi?
---
Fact ek field mein rehta hai, `car`. Agar lot alag string mein free likhe aur spot plate pakde rahe, dono alag ho jaate hain. Code spot ka naam hai. Kai spots ka map baad mein code se spot dhoondh sakta hai. Rule har spot ka `park` aur `leave` hi rehta hai. Bhara jawab dono programs mein `full` hai, taaki doosra shabd doosra matlab na banaye.
:::

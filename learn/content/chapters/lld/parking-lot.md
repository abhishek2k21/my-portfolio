---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Spot A1 ek plate leta hai aur doosra plate full sunta hai. Sahi plate chhodti hai, galat plate missing sunti hai."
tags: ["parking", "spot", "invariant"]
code: java
template: concept
---

## Why it matters

Parking lot ka rule ek saans mein bolna aana chahiye: spot ya to khaali hai, ya ek plate rakhta hai. Do cars ek code pe hon to baaki drawing kaam ki nahi. Interviewer poochta hai doosra park overwrite karta hai ya mana, aur galat leave plate ko hatata hai ya chhodta hai. Asli job mein spot khud plate ka maalik hota hai. Lot sirf code se us spot tak pahunchta hai.

## Definition

Ek parking spot ek plate rakhta hai, ya kuch nahi. English mein is rule ko invariant kehte hain. `park` plate tabhi likhta hai jab field khaali ho. `leave` field tabhi clear karta hai jab argument stored plate ke `equals` ho.

Chhota example: `KA01AB1234` spot `A1` pe `parked` hota hai. Agla plate `full A1` sunta hai. Field pehli plate pe rehta hai. Doosri plate purani plate ki jagah nahi likhi jaati.

## How it works

### Ek field, ek fact

`ParkSpot` ke paas `code` hai aur `car` hai. `car` shuru mein `null` hai, kyunki constructor use set nahi karta. `park` pehle `car != null` dekhta hai. Agar plate pehle se hai, method `"full "` aur code return karta hai. Assignment nahi hoti. Agar field khaali hai, `car = plate` hota hai aur return `"parked "` + plate + `" at "` + code hota hai.

`main` pehle `KA01AB1234` park karta hai. Line `parked KA01AB1234 at A1` hai. Phir `KA02CD5678` park karta hai. Field null nahi hai, isliye line `full A1` hai. Doosri plate field mein gayi hi nahi. `A1` ab bhi `KA01AB1234` hai. Overwrite isliye mana hai kyunki do plates ek spot pe hon to pata nahi chalta kaun si car bahar nikalegi. Invariant ek string mein rehta hai: `null` ya ek plate. Teesri state, jaise do plates ki list, is class mein hai hi nahi.

### Leave tabhi clear karta hai jab plate mile

`LeaveBay` alag class hai, taaki leave ka rule alag file mein dikhe. `park` yahan busy spot pe `"busy"` return karta hai, `"full "` + code nahi. Khaali spot pe return `"parked "` + plate hai, bina `at` aur code ke. Sample pehli line `parked MH12XY1001` hai.

`leave` do checks ek condition mein karta hai: `car == null` ya `!car.equals(plate)`. Dono pe return `"missing"` hai. Field nahi badalti. Sahi plate pe `car = null` aur return `"left "` + plate hai. `equals` letters dekhta hai. `==` do string objects ko dekhta. Plates text hain, isliye `equals` hai.

`main` pehle `MH12XY1001` park karta hai. Phir `MH99ZZ0000` se leave. Letters nahi milte, isliye `missing`. Field ab bhi `MH12XY1001` hai. Phir sahi plate se leave. Line `left MH12XY1001` hai. Field `null` hai. Phir `MH12XY1002` park hota hai, kyunki khaali check pass hota hai. Line `parked MH12XY1002` hai. Galat leave ke baad agla park `busy` hota, kyunki purani plate ab bhi wahan hai. Sample woh line nahi dikhata. Woh sahi leave ke baad wala park dikhata hai.

### Spot maalik hai, lot nahi

Agar lot ek alag string mein "A1 free" likhe aur spot ke `car` mein plate ho, dono facts alag ho sakte hain. Is chapter mein fact spot ke field mein hai. Code spot ka naam hai, plate nahi. Kai spots baad mein code se spot ka map ho sakte hain. Rule us map pe nahi chadhta. Har spot apna `car` khud check karta hai. Map sirf spot dhoondhta hai. Woh agla growth hai. Yahan ek spot kaafi hai, kyunki invariant ek object pe dikh jaata hai.

Do classes ke messages jaan-bujh kar alag hain. `ParkSpot` full pe code bolta hai, `full A1`. `LeaveBay` full pe sirf `busy` kehta hai. Dono yeh kehte hain ki doosri plate andar nahi gayi. Interview mein ek hi shabd chuno aur har spot use use kare. Yeh files alag isliye hain taaki park-only rule aur leave rule alag padhe jaayein.

| | Khaali spot | Bhara spot |
| --- | --- | --- |
| Kya hai | `car` `null` hai | `car` ek plate hai |
| Syntax | `car = plate` aur `parked` | `full` ya `busy`, assignment nahi |
| Kab use karo | Pehli car aaye | Doosri car usi code pe aaye |
| Speed ya memory | Ek null check | Wahi ek check, koi list nahi |
| Common pitfall | Leave ke baad null bhoolna | Doosri plate se purani plate replace ho jaaye |

Khaali ho to `park` likho. Bhara ho to mana karo aur purani plate chhodo. Doosri plate ko field mein mat likho.

## Example

`A1` pe pehli plate aur doosri plate kya sunenge? Dono lines output se pehle guess karo.

```java ParkCar.java run
class ParkSpot {
    final String code;
    String car;

    ParkSpot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full " + code;
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // Park one car in spot A1. A second car on the same spot is refused.
        ParkSpot spot = new ParkSpot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full A1
```

Pehli call field khaali paati hai. `car` `KA01AB1234` ban jaata hai. Line code bhi bolti hai. Doosri call `car != null` paati hai. Assignment nahi hoti. Line `full A1` hai. `KA02CD5678` field mein nahi hai.

Ab leave. Galat plate, sahi plate, phir nayi plate. Char lines output se pehle guess karo.

```java LeaveSpot.java run
class LeaveBay {
    final String code;
    String car;

    LeaveBay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "busy";
        }
        car = plate;
        return "parked " + plate;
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
        // Leave frees the bay so the next car can park. A wrong plate does not.
        LeaveBay bay = new LeaveBay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001
missing
left MH12XY1001
parked MH12XY1002
```

Pehli line park hai. Doosri `missing` hai, kyunki `MH99ZZ0000` stored plate se `equals` nahi. Field nahi hata. Teesri line sahi plate hai, `car` `null` hota hai. Chauthi line nayi plate hai, kyunki spot phir khaali tha. `busy` is run mein nahi aata.

Khud try karo. `LeaveBay` pe `MH12XY1001` parked hai aur aap `leave("MH12XY1001")` se pehle `park("MH12XY1002")` karte ho. Woh park kya return karega?

:::answer
`busy`. Field ab bhi `MH12XY1001` hai, `null` nahi. `park` assignment nahi karta. `MH12XY1002` andar nahi jaati. Sahi `leave` ke baad hi agla `park` `parked` sunta hai.
:::

## Common mistakes

- Doosri plate se `car` ko overwrite kar dena. Sample `full A1` kehta hai aur purani plate rehti hai.
- Galat plate pe `car = null` kar dena. `missing` field ko nahi chhuta.
- Plate compare `==` se karna. Letters ke liye `equals` hai.
- Lot ki alag string mein free ya full likhna, jab fact spot ke `car` mein hai.
- `full A1` aur `busy` ko ek hi class ke do messages bana dena. Yeh do files hain, messages alag hain.

## Summary

- **Ek plate.** Spot `null` hai ya ek `car`. Doosri plate assignment nahi karti.
- **A1.** `KA01AB1234` `parked` hai. `KA02CD5678` `full A1` sunta hai.
- **Galat leave.** `MH99ZZ0000` `missing` hai. `MH12XY1001` field mein rehti hai.
- **Sahi leave.** `left MH12XY1001` field ko `null` karta hai. Tab `MH12XY1002` park hoti hai.
- **Maalik.** Plate spot ke field mein hai. Code sirf spot ka naam hai.

Agla chapter Ek seat book karna hai, jahan seat free hai ya ek insaan ke naam pe booked hai.

## Practice

1. `ParkSpot` `A1` pe `KA01AB1234` ke baad `park("KA01AB1234")` dubara kya return karega? Field kya rahegi?

:::answer
`full A1`. Pehli call ke baad `car` null nahi hai, chahe plate wahi letters hon. Method doosri baar assign nahi karta. Field `KA01AB1234` rehti hai. Same letters bhi doosri booking nahi hain. Khaali check `equals` nahi dekhta. Woh sirf `null` dekhta hai.
:::

2. Khaali `LeaveBay` pe `leave("MH12XY1001")` kya return karta hai, aur field kyun nahi badalti?

:::answer
`missing`. Condition `car == null` true hai, isliye `equals` tak pahunchne se pehle return ho jaata hai. `car = null` wali line chalti hi nahi, aur field pehle se null hai. Leave tabhi `left` kehta hai jab stored plate argument se `equals` ho.
:::

## Interview Q&A

:::qa
Is spot ka invariant kya hai?
---
`car` ya to `null` hai ya ek plate. `park` tabhi likhta hai jab field null ho. Doosri call `ParkSpot` pe `full` aur code return karti hai, jaise `full A1`, aur purani plate rehti hai. List of plates is class mein hai hi nahi. Do cars ek code pe hon to yeh nahi pata kaun si car leave karegi.
:::

:::qa
Galat leave missing kyun hai, aur field kyun rehti hai?
---
`leave` `car == null` ya `!car.equals(plate)` pe `missing` return karta hai. `MH99ZZ0000` `MH12XY1001` se letters mein nahi milta. Assignment `car = null` us branch mein hai hi nahi. Sahi plate `left MH12XY1001` deti hai aur field clear karti hai. Uske baad `MH12XY1002` park ho sakti hai. Galat leave ke baad agla park `busy` hota.
:::

:::qa
equals kyun hai, == kyun nahi?
---
Plate ek `String` hai. `==` dekhta hai ki dono variables ek object hain ya nahi. `equals` letters dekhta hai. Do alag string objects same plate ka text rakh sakte hain. Leave ko text chahiye, identity nahi. `MH12XY1001` tabhi `left` hai jab letters milen. Galat letters `missing` hain.
:::

:::qa
Spot plate ka maalik kyun hai, lot kyun nahi?
---
Fact ek field mein rehta hai, `car`. Agar lot alag string mein free likhe aur spot plate pakde rahe, dono alag ho jaate hain. Code spot ka naam hai. Kai spots ka map baad mein code se spot dhoondh sakta hai. Rule har spot ka `park` aur `leave` hi rehta hai. Map plate ko overwrite nahi karta.
:::

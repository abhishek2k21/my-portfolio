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

Agar do cars ek hi spot par aa jaayein, to yeh pata hi nahi chalega ki kaun si car bahar nikalni hai. Yeh rule spot ko khud enforce karna chahiye, lot ki kisi alag status string par depend nahi rehna chahiye. Interviewer aksar poochta hai ki doosri plate pehli ko replace karegi ya reject hogi, aur galat `leave` call par spot clear hoga ya waisa hi rahega. Asli systems mein `Spot` khud apni `car` ka maalik hota hai, lot sirf code se spot tak pahunchta hai, aur bhare hue spot ka status hamesha `full` hota hai.

## Definition

Ek parking spot par ya to koi plate nahi hoti, ya phir sirf ek plate hoti hai—English mein is rule ko invariant kehte hain, yaani aisi condition jo har method chalne ke baad bhi sach rahe. Yahan `park` tabhi plate store karta hai jab field khaali ho aur warna `full` return karta hai, jabki `leave` tabhi field clear karta hai jab di gayi plate stored plate se `equals` ho.

Chhota example: `KA01AB1234` spot `A1` par `parked` hota hai, agli car ko `full` milta hai, aur spot par pehli hi plate bani rehti hai.

## How it works

### Ek field, ek fact

`Spot` mein `code` aur `car` do fields hain, jismein `car` shuru mein `null` rehta hai kyunki constructor use set nahi karta—`null` ka matlab hai spot khaali hai. `park` pehle `car != null` check karta hai: agar koi car pehle se khadi hai, to woh bina assignment kiye `"full"` return kar deta hai; warna `car = plate` set karke `"parked " + plate + " at " + code` return karta hai.

`main` pehle `KA01AB1234` park karta hai jisse `parked KA01AB1234 at A1` print hota hai, aur phir `KA02CD5678` park karne par `car != null` milne se `full` print hota hai aur `A1` par ab bhi `KA01AB1234` rehta hai. Overwrite ko mana karne se `leave` ke waqt confusion nahi hota ki kaun si car andar hai, aur ek hi `car` field hone se sirf do hi states possible hain (`null` ya ek plate)—do plates ki list kabhi nahi banti.

Dhyan dein ki `"full"` ek single status word hai jiske saath spot code nahi joda gaya. Dono classes (`Spot` aur `Bay`) mein ek hi shabd rakhne se (alag-alag `"full A1"` aur `"busy"` ki jagah) caller ko kabhi do alag refusal strings nahi dhoondhni padti: spot code `A1` sirf success line (`parked KA01AB1234 at A1`) mein dikhta hai, aur refusal sirf `full` hai.

### Leave tabhi clear karta hai jab plate match kare

`Bay` `leave` ka rule dikhata hai aur `park` par wahi `"full"` return karta hai. `leave` ek hi condition mein do checks karta hai: `car == null || !car.equals(plate)`—agar spot khaali hai ya plate match nahi karti, to woh `"missing"` return karke `car` ko bina chhue chhod deta hai; plate match hone par `car = null` karke `"left " + plate` return karta hai. Kyunki plates strings hain, letters match karne ke liye `equals` use hota hai, `==` nahi (jo sirf object reference compare karta hai).

`main` pehle `B2` par `MH12XY1001` park karta hai, phir `MH99ZZ0000` se `leave` karne par letters match na hone se `missing` milta hai aur `MH12XY1001` wahin rehta hai. Uske baad `MH12XY1002` park karne par `full` milta hai. Jab sahi plate `MH12XY1001` leave karti hai (`left MH12XY1001`), tab `car` `null` hota hai aur uske baad `MH12XY1002` aaram se park ho jaati hai (`parked MH12XY1002 at B2`).

Har call ke baad invariant sach rehta hai: park ke baad ek plate hoti hai, galat leave ya `full` refusal ke baad bhi wahi plate rehti hai, aur sahi leave ke baad spot phir se khaali ho jaata hai. Koi bhi call do plates nahi bana sakti aur na hi galat plate se spot ko `null` kar sakti hai.

### Spot maalik hai, lot nahi

Agar lot ek alag string mein `"A1 free"` likh le jabki spot ke `car` mein koi plate khadi ho, to dono jaankariyan aapas mein mismatch ho sakti hain. Isliye state seedha har spot ke `car` field mein rehti hai—aage chal kar jab bada `ParkingLot` code se spot dhoondhne ke liye `Map<String, Spot>` use karega, tab bhi map sirf spot dhundega aur invariant har `Spot` khud enforce karega.

Yahan tak ki bilkul wahi plate string dubara park karne par bhi `full` hi milta hai, kyunki `park` sirf `car != null` dekhta hai, `equals` nahi. Sirf matching `leave` hi `car` ko `null` karta hai, isliye `full` overwrite nahi balki ek strict refusal hai.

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

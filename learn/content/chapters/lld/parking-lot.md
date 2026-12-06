---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Car KA01AB1234 spot A1 pe park hoti hai, doosri car ko full milta hai, aur leave ke baad agla plate aa sakta hai."
tags: [parking-lot, spot, lld]
---

## Introduction

Parking lot ka version one ek spot aur ek car hai. Spot ka code A1 hai. Pehli car KA01AB1234 park hoti hai aur line parked KA01AB1234 at A1 aati hai. Doosri car KA02CD5678 ko full A1 milta hai. Leave wale dry run mein galat plate missing hai, sahi plate left hai, aur agla plate park ho jata hai. Yeh Ola ka live parking yard nahi hai. Plates lesson ke hain. Bike, hourly fee, aur kai floors version two ke naam hain. Abhi ek floor, ek spot, ek string plate.

Classes chhoti rakho. Spot code aur car plate rakhta hai. park method khali spot pe plate likhta hai aur bhari spot pe full bolta hai. leave method plate match kare to spot khali karta hai, warna missing. Ticket class is version mein alag file nahi, kyunki spot khud plate yaad rakhta hai. Edge double park hai aur edge wrong plate hai. Agar aap leave ko bina check ke null kar doge to koi bhi doosri car nikal dega. Match zaroori hai.

## 1. Version one

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Version one
subtitle: Jaise Ola ek spot ek car dikhaye
nodes: Spot | Plate | Free
captions: A1 | string | null
pill: ok | focus
step: 1. Spot | Code A1 hai. | focus: 0
step: 2. Plate | Car ek string hai. | focus: 1
step: 3. Free | Shuru mein plate null hai. | focus: 2
:::

Requirement ek line mein: a car parks in a free spot, and the same car can leave. Isse class Spot banti hai, method park aur leave. Car ka plate string hai, alag Car class tab jab colour ya size aaye. Yeh Ola ke fleet object ka design nahi hai. Version one mein colour nahi hai. Isliye plate kaafi hai. Doosri requirement mat jodna jab tak pehli trace na chale.

### 1.1 Spot aur plate

:::steps
title: Spot aur plate
subtitle: Jaise Ola aur Spot aur plate
nodes: Spot | Plate | Free
captions: A1 | string | null
pill: ok | focus
step: 1. Spot | Code A1 hai. | focus: 0
step: 2. Plate | Car ek string hai. | focus: 1
step: 3. Free | Shuru mein plate null hai. | focus: 2
:::

Dry run shuru hone se pehle state likho. Spot A1, car null, matlab free. park KA01AB1234 ke baad car wahi string hai. Edge yeh hai ki free ko boolean alag se rakho aur plate bhi rakho, phir dono alag ho jayein: free false aur plate null. Ek hi field kaafi hai. null matlab free, string matlab busy. Do fields do sach banate hain. Ola jaisi app kai spots rakhti hai. Lesson ek spot se rule dikhata hai.

Code A1 field hai kyunki leave ke message mein spot ka naam chahiye. Dry run full A1 us code ko bolta hai. Edge code ko print na karna. Caller ko pata nahi chalega kaun sa spot full hai jab kai spots hon. Version one mein ek hi spot hai, phir bhi code print karo, taaki format version two mein na toote. String compare exact hai. KA01AB1234 aur ka01ab1234 alag hain. Normalise version two hai.

### 1.2 Jo nahi hai

:::steps
title: Jo nahi hai
subtitle: Jaise Ola aur Jo nahi hai
nodes: Fee | Floor | Bike
captions: later | later | later
pill: ok | focus
step: 1. Fee | Hourly fee version two hai. | focus: 0
step: 2. Floor | Kai floors version two hain. | focus: 1
step: 3. Bike | Bike alag size version two hai. | focus: 2
:::

Interview mein yeh list bolo, class mat banao. Fee, floor, bike, payment. Dry run inke bina parked aur full dikhata hai. Edge yeh hai ki aap Fee class shuru kar do aur park trace adhoora chhod do. Ola jaisi app fee leti hai. Aap bolo version two, amount guess mat karo. Lesson ka koi rupee amount parking mein nahi hai. Plate aur spot code hi data hain.

Ticket tab class banega jab spot ke alawa kuch yaad rakhna ho, jaise entry time. Dry run mein entry time nahi hai, isliye ticket spot ke andar plate hai. Edge alag Ticket object bina time ke, jo sirf plate copy kare. Do copies hain, ek spot pe aur ek ticket pe, aur leave ek ko update kare doosre ko nahi. Version one ek copy rakhta hai. Jab time aaye, tab ticket banao aur spot us ticket ko hold kare.

## 2. Park

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Park
subtitle: Jaise Ola KA01AB1234 at A1 dikhaye
nodes: Empty | Write | Busy
captions: null | plate | full
pill: ok | focus
step: 1. Empty | Spot khali hai. | focus: 0
step: 2. Write | KA01AB1234 likha jata hai. | focus: 1
step: 3. Busy | Doosri car ko full A1 milta hai. | focus: 2
:::

ParkCar program pehli call pe parked KA01AB1234 at A1 print karta hai aur doosri call pe full A1. Spot ek hi hai. Doosri car KA02CD5678 andar nahi likhi jati. Yeh Ola ka slot API nahi hai, kyunki yeh lesson ka spot hai. Trace ka matlab hai state change dikhe: null se plate, phir plate same.

### 2.1 Pehli car

:::steps
title: Pehli car
subtitle: Jaise Ola aur Pehli car
nodes: Empty | Write | Busy
captions: null | plate | full
pill: ok | focus
step: 1. Empty | Spot khali hai. | focus: 0
step: 2. Write | KA01AB1234 likha jata hai. | focus: 1
step: 3. Busy | Doosri car ko full A1 milta hai. | focus: 2
:::

Dry run ki pehli line parked KA01AB1234 at A1 hai. Method ne null dekha, plate assign ki, string return ki. Doosri line full A1 hai. Method ne plate non-null dekhi aur assign nahi ki. Edge yeh hai ki full pe bhi plate overwrite ho jaye. Phir KA02CD5678 A1 pe aa jayegi aur pehli car gayab ho jayegi bina leave ke. Program overwrite nahi karta. Output full A1 is rule ka proof hai. Interview mein dono lines ek saath bolo.

Return string state ka snapshot hai. Dry run print ke baad aap field ko directly nahi dekhte, line dekhte ho. Edge silent boolean hai: true ya false, bina plate ke. Caller ko pata nahi chalega kaun park hua. Isliye line mein plate aur code dono hain. Ola jaisi app UI pe spot number dikhati hai. Lesson wahi information string mein rakhta hai. Boolean sirf andar ka if hai, bahar ka message nahi.

Yeh program KA01AB1234 ko A1 pe park karta hai aur doosri car ko full bolta hai.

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

### 2.2 Same plate dobara

:::steps
title: Same plate dobara
subtitle: Jaise Ola aur Same plate dobara
nodes: Busy | Again | Stay
captions: filled | same plate | still full
pill: ok | focus
step: 1. Busy | A1 pe KA01AB1234 hai. | focus: 0
step: 2. Again | Wahi plate dubara park maange. | focus: 1
step: 3. Stay | full A1 aata hai, do entry nahi. | focus: 2
:::

Program doosri car alag plate hai. Paper pe same plate dubara bhejo: park(KA01AB1234) jab woh already A1 pe hai. Result phir bhi full A1 hona chahiye, kyunki spot khali nahi hai. Dry run yeh third line print nahi karta. Edge yeh hai ki same plate ko idempotent success bana do aur parked dubara print karo. Caller sochega do spots use ho gaye. Version one full bolta hai. Idempotent success version two ka alag shabd ho sakta hai, jaise already.

Null plate bhi edge hai. park(null) is code mein null assign kar dega agar spot khali ho, aur spot phir se free dikhega. Dry run null plate nahi bhejta. Interview mein bolo reject a null plate before assign. Version one yeh guard nahi dikhata, isliye aap use bolo. Ola jaisi app khali string ko plate nahi maanegi. Lesson ke plates non-empty hain. Guard likhna version two hai, chhupana nahi.

## 3. Leave

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Leave
subtitle: Jaise Ola galat plate missing, sahi plate left dikhaye
nodes: Ask | Match | Clear
captions: plate | equals | null
pill: ok | focus
step: 1. Ask | Leave ek plate kehta hai. | focus: 0
step: 2. Match | Galat plate missing hai. | focus: 1
step: 3. Clear | Sahi plate spot ko null karti hai. | focus: 2
:::

LeaveSpot char lines print karta hai. parked MH12XY1001, phir missing kyunki MH99ZZ0000 match nahi karti, phir left MH12XY1001, phir parked MH12XY1002. Spot B2 hai. Yeh Ola ka exit gate nahi hai, yeh lesson ka spot hai. Match ke bina leave spot ko khali kar deta agar hum else hata dein. Program else rakhta hai taaki galat plate car na nikaale.

### 3.1 Match

:::steps
title: Match
subtitle: Jaise Ola aur Match
nodes: Ask | Match | Clear
captions: plate | equals | null
pill: ok | focus
step: 1. Ask | Leave ek plate kehta hai. | focus: 0
step: 2. Match | Galat plate missing hai. | focus: 1
step: 3. Clear | Sahi plate spot ko null karti hai. | focus: 2
:::

Dry run order se padho. park MH12XY1001 success hai. leave MH99ZZ0000 missing hai aur spot ab bhi pehli plate hai. leave MH12XY1001 left print karta hai aur spot null ho jata hai. park MH12XY1002 tabhi success hai kyunki spot free hua. Edge missing ke baad bhi agla park kar dena hai. Woh galat hoga, kyunki pehli car ab bhi hai. Program missing pe clear nahi karta. Char lines yahi order prove karti hain.

Khali spot pe leave bhi missing hona chahiye. Code null plate ko missing kehta hai, kyunki car == null. Dry run yeh call print nahi karta, char lines ke baad spot khali hai. Paper pe ek aur leave(MH12XY1002) chalao to missing aana chahiye. Edge double leave ko left dubara print karna hai. Woh jhoot hai, car do baar nahi nikli. Interview mein bolo leave is safe to repeat: the second one is missing, the spot stays empty.

Yeh program galat plate pe missing deta hai, sahi plate leave karti hai, aur agla car park hota hai.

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

### 3.2 Kaun nikal sakta hai

:::steps
title: Kaun nikal sakta hai
subtitle: Jaise Ola aur Kaun nikal sakta hai
nodes: Owner | Other | Keep
captions: right plate | wrong plate | still parked
pill: ok | focus
step: 1. Owner | Jis plate ne park kiya wahi leave kare. | focus: 0
step: 2. Other | Doosri plate missing hai. | focus: 1
step: 3. Keep | Spot busy rehta hai. | focus: 2
:::

Authorization is lesson mein plate match hai, login nahi. Dry run MH99ZZ0000 ko missing deta hai. Edge yeh hai ki koi bhi leave() bina argument ke spot khali kar de. Phir ownership khatam. Ola jaisi app user id rakhegi. Lesson user id nahi rakhta, plate hi identity hai. Jab user id aaye, match plate aur user dono pe hoga. Abhi ek string kaafi hai. Doosri string add karke use check na karna wapas wahi bug hai.

Case bhi identity ka hissa hai. Dry run plates upper case hain. leave ka01ab1234 match nahi karega KA01AB1234 se, agar hum use is spot pe rakhte. Program B2 pe upper case hi use karta hai. Edge lower case ko missing samajhna user ke liye bura ho sakta hai, phir bhi version one exact hai. Bolo: version one is case sensitive. Version two can trim and upper-case before compare. Chup chaap equalsIgnoreCase mat laga dena bina expected lines badle.

## 4. Kai spots

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Kai spots
subtitle: Jaise Ola list baad mein, rule abhi dikhaye
nodes: Scan | Take | None
captions: A1 busy | A2 free | full
pill: ok | focus
step: 1. Scan | A1 busy hai to aage badho. | focus: 0
step: 2. Take | A2 khali ho to wahi lo. | focus: 1
step: 3. None | Koi khali na ho to full. | focus: 2
:::

Kai spots version two hain, lekin rule wahi rahega: pehla free spot, full jab koi free na ho, leave pe match. Dry run ek spot pe ho chuka hai. List mein A1 aur A2 socho. A1 busy ho to A2 pe park. Yeh Ola ka lot map nahi hai. Pehle ek spot ka trace perfect rakho, phir loop likho.

### 4.1 Pehla free

:::steps
title: Pehla free
subtitle: Jaise Ola aur Pehla free
nodes: Scan | Take | None
captions: A1 busy | A2 free | full
pill: ok | focus
step: 1. Scan | A1 busy hai to aage badho. | focus: 0
step: 2. Take | A2 khali ho to wahi lo. | focus: 1
step: 3. None | Koi khali na ho to full. | focus: 2
:::

Paper dry run do spots ka. A1 pe KA01AB1234 hai. Nayi car KA02CD5678 aati hai. Scan A1 busy, A2 null, park A2. Line parked KA02CD5678 at A2 honi chahiye. Program yeh list nahi chalata. Edge pehla busy spot return kar dena hai, jaise full A1, jab A2 khali ho. Loop ko poora chalna chahiye. Interview mein bolo first free, not first spot. Ola jaisi app nearest spot de sakti hai. Lesson nearest nahi, first free hai.

Full tab hai jab scan khatam aur koi null na mile. Dry run ek spot pe full A1 wahi idea hai. Edge exception throw karna full ki jagah. Caller ko line chahiye, crash nahi. Version one string return karta hai. Kai spots pe bhi string rakho, jaise full lot. Exception tab jab programming bug ho, jaise null list. Business full exception nahi hai.

### 4.2 Interview close

:::steps
title: Interview close
subtitle: Jaise Ola aur Interview close
nodes: Trace | Edge | Later
captions: four lines | wrong plate | version two
pill: ok | focus
step: 1. Trace | Park aur full ki lines bolo. | focus: 0
step: 2. Edge | Galat plate missing bolo. | focus: 1
step: 3. Later | Fee aur floors ko version two kaho. | focus: 2
:::

Close script. parked KA01AB1234 at A1. full A1. missing for the wrong plate. left, then the next car parks. Dry run yahi hai. Edge overwrite aur null plate ka naam lo. Fee mat ginao. Ola ka private yard mat describe karo. Aapne ek spot ka state machine dikhaya: free, busy, free. Teen state kaafi hain version one ke liye.

Agar interviewer do spots maange, paper pe A1 busy A2 free karke pehla free dikhao. Code tab likho jab ek spot ka output match kare. Dry run ke plates change mat karna beech interview mein. Expected lines hi contract hain. Naya plate lao to nayi lines likho. Purani lines ko roughly same mat bolo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: KA01AB1234 parks at A1, and the next car gets full A1. | Pehli car A1, doosri full.
line: A wrong plate gets missing, and the spot stays busy. | Galat plate missing, spot busy.
line: After the right plate leaves, the next plate can park. | Sahi leave ke baad agla park.
line: One field is enough. Null means free and a string means busy. | Ek field. Null free hai.
line: A fee and extra floors are version two. I will not guess an amount. | Fee aur floors baad mein. Amount guess nahi.
line: Many spots use the first free spot, not the first busy one. | Kai spots pe pehla free.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Version one.** Dry run shuru hone se pehle state likho. Spot A1, car null, matlab free. park KA01AB1234 ke baad car wahi string hai. Edge yeh hai ki free ko boolean alag se rakho aur plate bhi rakho, phir dono alag ho jayein: free false aur plate null. Ek hi field kaafi hai. null matlab free, string matlab busy. Do fields do sach banate hain. Ola jaisi app kai spots rakhti hai. Lesson ek spot se rule dikhata hai.
- **2. Park.** Dry run ki pehli line parked KA01AB1234 at A1 hai. Method ne null dekha, plate assign ki, string return ki. Doosri line full A1 hai. Method ne plate non-null dekhi aur assign nahi ki. Edge yeh hai ki full pe bhi plate overwrite ho jaye. Phir KA02CD5678 A1 pe aa jayegi aur pehli car gayab ho jayegi bina leave ke. Program overwrite nahi karta. Output full A1 is rule ka proof hai. Interview mein dono lines ek saath bolo.
- **3. Leave.** Dry run order se padho. park MH12XY1001 success hai. leave MH99ZZ0000 missing hai aur spot ab bhi pehli plate hai. leave MH12XY1001 left print karta hai aur spot null ho jata hai. park MH12XY1002 tabhi success hai kyunki spot free hua. Edge missing ke baad bhi agla park kar dena hai. Woh galat hoga, kyunki pehli car ab bhi hai. Program missing pe clear nahi karta. Char lines yahi order prove karti hain.
- **4. Kai spots.** Paper dry run do spots ka. A1 pe KA01AB1234 hai. Nayi car KA02CD5678 aati hai. Scan A1 busy, A2 null, park A2. Line parked KA02CD5678 at A2 honi chahiye. Program yeh list nahi chalata. Edge pehla busy spot return kar dena hai, jaise full A1, jab A2 khali ho. Loop ko poora chalna chahiye. Interview mein bolo first free, not first spot. Ola jaisi app nearest spot de sakti hai. Lesson nearest nahi, first free hai.

## Practice Questions

1. KA01AB1234 aur doosri car A1 pe kya deti hain?

:::answer
**Jawab:** Pehli parked KA01AB1234 at A1. Doosri full A1.

1. Spot khali se shuru karo.
2. Pehli plate likho.
3. Doosri plate pe assign mat karo.
4. full A1 likho.

**Edges:** Overwrite se pehli car gayab ho jati hai.
:::

2. Galat plate leave pe kya hota hai?

:::answer
**Jawab:** missing aata hai aur spot pe purani plate rehti hai.

1. MH12XY1001 park karo.
2. MH99ZZ0000 se leave karo.
3. missing likho.
4. Sahi plate se left likho.

**Edges:** missing ke baad agla park karna galat hai jab tak leave na ho.
:::

3. Leave ke baad agla plate kyun park ho jata hai?

:::answer
**Jawab:** Sahi leave spot ko null karta hai. Null free hai.

1. left MH12XY1001 ke baad state dekho.
2. null ko free kaho.
3. MH12XY1002 park karo.
4. Boolean free alag mat rakho.

**Edges:** Do fields, free aur plate, ek dusre se alag ho sakte hain.
:::

4. Same plate dubara park pe kya hona chahiye?

:::answer
**Jawab:** full A1, kyunki spot khali nahi hai. Dubara parked mat chhapna.

1. Pehli park success rakho.
2. Wahi plate dubara bhejo.
3. full likho.
4. already ko version two ka shabd rakho.

**Edges:** Idempotent success caller ko do spots ka bhram de sakta hai.
:::

5. Do spots pe first free kya hai?

:::answer
**Jawab:** A1 busy ho to A2 pe park. Pehla busy spot return mat karo.

1. A1 ko busy rakho.
2. A2 ko null rakho.
3. Scan poora chalao.
4. parked at A2 likho.

**Edges:** A2 khali ho aur full A1 dena galat scan hai.
:::

6. Fee is version mein kyun nahi hai?

:::answer
**Jawab:** Sentence mein fee nahi thi. Amount guess nahi karna.

1. Plate aur code ko data rakho.
2. Fee ka naam version two mein likho.
3. Rupee mat jodo.
4. Pehle trace match karo.

**Edges:** Fee class shuru karoge to park trace adhoora reh jayega.
:::

## Assignment

Spot A1 likho. KA01AB1234 park karke parked line print karo. Doosri car pe full A1 print karo, overwrite mat karo. Phir B2 pe MH12XY1001 park karo, galat plate pe missing, sahi plate pe left, aur agle plate ko park karo. Fee class mat banao. Keyboard se mat padho. Public class file jaisi ho. Yeh Ola ka yard nahi hai.

## Q&A

:::qa
Park ka trace kya hai?
---
Spot A1 khali hai. KA01AB1234 park hoti hai: parked KA01AB1234 at A1. KA02CD5678 aati hai: full A1. Plate overwrite nahi hoti.

Same plate dubara bhi full honi chahiye. Yeh Ola ka live slot nahi hai. Plates lesson ke hain.
:::

:::qa
Leave galat plate pe kya karta hai?
---
missing return karta hai aur spot pe purani plate rehti hai. MH99ZZ0000 MH12XY1001 ko nahi hataati. Sahi plate left ke baad spot null hota hai aur agla plate park ho sakta hai.

Bina match ke null karna kisi aur ki car nikal deta hai. Match hi authorization hai is lesson mein.
:::

:::qa
Free ko alag boolean kyun nahi rakhte?
---
Kyunki plate null hi free hai. Do fields alag ho sakti hain: free false aur plate null. Ek field ek sach rakhti hai.

Message mein plate aur code dono chahiye. Sirf true ya false caller ko kaun park hua yeh nahi batata.
:::

:::qa
Ticket class abhi kyun nahi?
---
Kyunki entry time nahi hai. Spot khud plate yaad rakhta hai. Alag ticket sirf copy hai aur leave ek copy ko update karke doosri ko chhod sakta hai.

Jab time aaye, ticket banao aur spot us ticket ko hold kare. Tab ek hi source rahega.
:::

:::qa
Kai spots ka rule kya hai?
---
Pehla free spot lo. A1 busy aur A2 free ho to A2 pe park. Koi free na ho to full lot, exception nahi.

Nearest spot Ola jaisi app de sakti hai. Lesson first free hai. Pehle ek spot ka trace match karo.
:::

:::qa
Version two mein kya chhodoge?
---
Fee, floors, bike size, user id, aur case normalise. Unka amount guess nahi karna. Version one ka proof char leave lines aur do park lines hain.

Null plate ka guard bhi version two hai, lekin interview mein use bolo. Chhupana nahi.
:::


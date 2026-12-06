---
title: "Postman Collections"
slug: postman-collections
section: api-testing
description: "Collection requests ka folder hai. Lesson mein login, create, fetch. Postman UI nahi khulti."
tags: [postman, collection, requests]
---

## Introduction

Postman collection requests ka named folder hai. Lesson collection ka naam lesson-orders hai. Usme teen requests hain: login, create, fetch. PostmanCount yahi print karta hai, requests 3 ke saath. FolderOrder auth, orders, aur negative ko 1 2 3 print karta hai. Dono concept-model hain kyunki Postman app yahan nahi chalti. Yeh Paytm ka private collection export nahi hai. Yeh classroom folder hai. Koi request network pe nahi jaati. Aap naam aur order seekhte ho. UI baad mein khud khologe jab tool install ho.

Fresher collection ko test plan samajh leta hai. Collection requests ka group hai. Plan scope hai. Dono alag hain. Login pehle isliye hai kyunki create ko token chahiye ho sakta hai. Fetch create ke baad hai kyunki id create se aati hai. Yeh order data dependency hai, company ka secret flow nahi. Paytm jaisi wallet API mein bhi pehle auth hota hoga. Aap unka order claim nahi karte. Aap classroom order rakhte ho taaki output stable rahe. Environment variable ka naam baad mein aayega. Abhi request ke naam.

## 1. Naam

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Naam
subtitle: Jaise Paytm lesson-orders dikhaye
nodes: Login | Create | Fetch | Count
captions: auth | post | get | three
pill: ok | focus
step: 1. Login | Pehli request login hai. | focus: 0
step: 2. Create | Doosri create hai. | focus: 1
step: 3. Fetch | Teesri fetch hai. | focus: 2
step: 4. Count | Count 3 print hota hai. | focus: 3
:::

### 1.1 Teen requests

:::steps
title: Teen requests
subtitle: Jaise Paytm aur Teen requests
nodes: Login | Create | Fetch | Count
captions: auth | post | get | three
pill: ok | focus
step: 1. Login | Pehli request login hai. | focus: 0
step: 2. Create | Doosri create hai. | focus: 1
step: 3. Fetch | Teesri fetch hai. | focus: 2
step: 4. Count | Count 3 print hota hai. | focus: 3
:::

PostmanCount pehle collection lesson-orders print karta hai, phir requests 3, phir har naam. Array ka length count hai, hard-coded 3 nahi, taaki naam badalne pe count saath badle. Aap chaarva naam jodoge to line requests 4 ho jayegi aur expected badlega. Isliye sample locked hai. Paytm jaisi collection mein darjan requests ho sakti hain. Aap teen se seekhte ho. Har request ka method alag ho sakta hai: login POST, create POST, fetch GET. Program method print nahi karta. Woh agla detail hai. Abhi naam aur count.

Naam behaviour se rakho. login, create, fetch. request1 kharab hai. Paytm ke real endpoint names copy mat karo. Classroom naam kaafi hain. Collection ka naam bhi lesson-orders hai, production orders nahi. Galat naam se koi live host samajh baithta hai. Aap comment mein likho yeh model hai. Concept-model comment program mein hai. Report mein bhi likho Postman did not run. Jhooth mein collection run green mat dikhao. Print hi aapka run hai.

Postman yahan nahi chal raha. Collection ka naam aur teen request names print hote hain.

```java PostmanCount.java run
public class PostmanCount {
    public static void main(String[] args) {
        // concept-model
        String[] names = {"login", "create", "fetch"};
        System.out.println("collection lesson-orders");
        System.out.println("requests " + names.length);
        for (String name : names) {
            System.out.println("request " + name);
        }
    }
}
```

**Expected output**

```output
collection lesson-orders
requests 3
request login
request create
request fetch
```

### 1.2 Folders

:::steps
title: Folders
subtitle: Jaise Paytm aur Folders
nodes: Auth | Orders | Negative | Num
captions: 1 | 2 | 3 | order
pill: ok | focus
step: 1. Auth | Folder 1 auth hai. | focus: 0
step: 2. Orders | Folder 2 orders hai. | focus: 1
step: 3. Negative | Folder 3 negative hai. | focus: 2
step: 4. Num | Number fixed order dikhata hai. | focus: 3
:::

FolderOrder teen folders ko number deta hai. Auth pehle kyunki token. Orders beech mein kyunki happy path. Negative aakhir mein kyunki woh happy path ke baad padha jata hai, pehle nahi. Yeh Postman UI ka tree hai, model ke roop mein. Paytm jaisi app mein negative folder alag rakhna useful hai taaki koi use smoke na samajhe. Smoke chhota hota hai. Negative poora folder ho sakta hai. Dono ko ek folder mat banao. Program order print karta hai, request nahi bhejta. UI nahi khulti.

Folder ke andar request ka order bhi likho. Auth mein sirf login. Orders mein create phir fetch. Negative mein khali amount aur bad type, jo baad ke chapter mein hain. Paytm ka real negative set claim nahi karte. Aap do names rakhte ho. Collection tab samajh aati hai jab aap kisi aur ko tree dikha sako bina app khole. Print wahi tree hai. Agar order badalna ho to array badlo aur expected badlo, chupke nahi. Chupka hua order doosre machine pe alag dikhega.

Collection ke andar folder ka order fixed hai: auth, orders, negative. Postman UI nahi khulti.

```java FolderOrder.java run
public class FolderOrder {
    public static void main(String[] args) {
        // concept-model
        String[] folders = {"auth", "orders", "negative"};
        for (int i = 0; i < folders.length; i++) {
            System.out.println((i + 1) + " " + folders[i]);
        }
    }
}
```

**Expected output**

```output
1 auth
2 orders
3 negative
```

## 2. Variable ka naam

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Variable ka naam
subtitle: Jaise Paytm token aur id dikhaye
nodes: Token | Id | Name | Not
captions: auth | create | lesson | secret
pill: ok | focus
step: 1. Token | Login token ka naam rakhta hai. | focus: 0
step: 2. Id | Create id ka naam rakhta hai. | focus: 1
step: 3. Name | Naam lesson-token hai. | focus: 2
step: 4. Not | Value real key nahi hai. | focus: 3
:::

### 2.1 Kya store hota hai

:::steps
title: Kya store hota hai
subtitle: Jaise Paytm aur Kya store hota hai
nodes: Token | Id | Name | Not
captions: auth | create | lesson | secret
pill: ok | focus
step: 1. Token | Login token ka naam rakhta hai. | focus: 0
step: 2. Id | Create id ka naam rakhta hai. | focus: 1
step: 3. Name | Naam lesson-token hai. | focus: 2
step: 4. Not | Value real key nahi hai. | focus: 3
:::

Collection variables ka idea: login ke baad token ka naam save hota hai, create ke baad id. Agli request wahi naam padhti hai. Value classroom mein demo-token aur 10 hain. Paytm ki live token yahan nahi aayegi. Aap variable ka naam likhte ho, value ko secret manager mein chhodte ho jab woh sachchi ho. Lesson value print ho sakti hai kyunki woh jhoothi hai. Real value print nahi honi chahiye. Program abhi variable print nahi karta. Aap notebook mein likho: lesson-token, lesson-id. Naam stable, value badal sakti hai.

Hard-coded id 10 har run pe toot sakta hai agar create naya id de. Isliye variable. Data-driven UI jaisa: flow ek, value badle. Paytm jaisa order id har baar naya hota hoga. Aap 10 ko sirf tab lock karte ho jab body example ho, live create nahi. Is chapter mein create chalta hi nahi. Id 10 ek label hai. Jab aap Postman tests likhoge, tab aap id=10 ko body mein dhundhoge, network pe nahi. Agle chapter ka program yahi karega. Collection pehle structure hai. Test baad mein assert hai.

### 2.2 Environment

:::steps
title: Environment
subtitle: Jaise Paytm aur Environment
nodes: Local | Lesson | Prod | Pick
captions: name | host | no | one
pill: ok | focus
step: 1. Local | Local ek environment naam hai. | focus: 0
step: 2. Lesson | Host lesson-host hai. | focus: 1
step: 3. Prod | Production default nahi. | focus: 2
step: 4. Pick | Ek waqt pe ek environment. | focus: 3
:::

Postman environment variables ka set hota hai: baseUrl, token. Lesson baseUrl lesson-host hai, https real domain nahi. Production ko default mat banao. Paytm ka real host yahan nahi likhna. Ek waqt pe ek environment choose karo warna aap sochte ho local chal raha hai aur request kahin aur jaati hai. Yahan request jaati nahi, phir bhi habit. Program host print nahi karta is chapter mein. Aap notebook mein ek line likho: environment lesson, baseUrl lesson-host. Collection se environment alag hota hai. Collection requests hain. Environment values hain.

Environment file ko git mein tab commit karo jab values lesson hon. Real token commit mat karo. Paytm ki key history mein reh jayegi. Classroom file mein sirf lesson-host aur demo-token shabd ho sakte hain. Agar file share karni ho to pehle values padho. Yeh UI framework wala secret rule hai. Collection JSON bhi share hota hai. Usme token value nahi, sirf variable ka naam {{lesson-token}}. Naam safe hai. Value nahi. Model mein aap double brace nahi print karte, concept simple rakhte ho.

## 3. Chalana nahi

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Chalana nahi
subtitle: Jaise Paytm print hi run hai dikhaye
nodes: App | Print | Say | Later
captions: closed | lines | model | install
pill: ok | focus
step: 1. App | Postman app band hai. | focus: 0
step: 2. Print | Java print collection dikhati hai. | focus: 1
step: 3. Say | Interview mein model bolo. | focus: 2
step: 4. Later | Install baad ka kaam hai. | focus: 3
:::

### 3.1 Sach

:::steps
title: Sach
subtitle: Jaise Paytm aur Sach
nodes: App | Print | Say | Later
captions: closed | lines | model | install
pill: ok | focus
step: 1. App | Postman app band hai. | focus: 0
step: 2. Print | Java print collection dikhati hai. | focus: 1
step: 3. Say | Interview mein model bolo. | focus: 2
step: 4. Later | Install baad ka kaam hai. | focus: 3
:::

Sach yeh hai ki aapne Postman ki window nahi kholi. Aapne Java mein naam print kiye. Paytm ke collection runner ka claim nahi karte. Interview mein bolo: I modeled a collection with three requests and three folders. I did not send them. Jab aap tool install karoge, tab yahi naam bana lena. Order mat badalna bina reason ke. Reason ho to expected output bhi badlega, kyunki yahan order hi test hai. Collection ka test yahi hai ki naam aur count stable hon.

Agar koi kahe collection export bhejo, to classroom JSON ka shape notebook mein likh sakte ho, file mein secret nahi. Name, item names, folder names. Paytm ka exported file mat maango aur mat bhejo. Woh unka data ho sakta hai. Aapka data teen strings hain. Program wahi strings deta hai. Aap unhe copy karke apni note mein rakho. Phir agle chapter mein unhi names pe status check lagao. Collection bina test ke list hai. Test agla page hai.

### 3.2 Review

:::steps
title: Review
subtitle: Jaise Paytm aur Review
nodes: Names | Order | Secret | Model
captions: clear | fixed | out | comment
pill: ok | focus
step: 1. Names | Naam behaviour hain. | focus: 0
step: 2. Order | Auth pehle, negative baad. | focus: 1
step: 3. Secret | Token value bahar. | focus: 2
step: 4. Model | Comment concept-model hai. | focus: 3
:::

Review ke char sawal. Kya naam request1 se better hain? Kya negative smoke mein to nahi ghus gaya? Kya token value file mein hai? Kya comment batata hai ki Postman nahi chala? Char haan ke bina collection share mat karo. Paytm jaisi team yahi review karti hogi. Aap classroom mein khud karo. PostmanCount aur FolderOrder dono chalao. Output match karo. Match na ho to aapne array badal diya hai. Wapas locked sample pe aao.

Collection ko test plan ki jagah mat use karo. Plan mein scope aur exit hote hain. Collection mein requests hote hain. Aap plan mein likh sakte ho: this round runs the lesson-orders collection. Poora JSON plan mein paste mat karo. Link kaafi hai. Paytm ka plan aapka plan nahi hai. Aapka plan pehle track mein seekha hua page hai. Collection us page ka ek tool hai. Tool page ko replace nahi karta.

## 4. Agla test

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Agla test
subtitle: Jaise Paytm status assert dikhaye
nodes: Status | Body | Name | Model
captions: 200 | id | request | print
pill: ok | focus
step: 1. Status | 200 pass hoga. | focus: 0
step: 2. Body | id=10 pass hoga. | focus: 1
step: 3. Name | Request ka naam same rahega. | focus: 2
step: 4. Model | Phir bhi Postman nahi chalegi. | focus: 3
:::

### 4.1 Kya check hoga

:::steps
title: Kya check hoga
subtitle: Jaise Paytm aur Kya check hoga
nodes: Status | Body | Name | Model
captions: 200 | id | request | print
pill: ok | focus
step: 1. Status | 200 pass hoga. | focus: 0
step: 2. Body | id=10 pass hoga. | focus: 1
step: 3. Name | Request ka naam same rahega. | focus: 2
step: 4. Model | Phir bhi Postman nahi chalegi. | focus: 3
:::

Agle chapter mein aap status aur body check karoge, collection ke request names pe. 200 pass, 500 fail. Body mein id=10 pass, bina id fail. Yeh pm.test ka model hai. Paytm ka script editor nahi khulega. Java if khulega. Aap collection ko pehle samajh chuke ho, isliye test ka ghar pata hai: kaun si request, kaun sa folder. Bina ghar ke assert ek number hai. Ghar ke saath woh ek case hai.

Abhi ka assignment collection ka tree likhna hai, teen folders aur teen requests, aur ek line ki environment lesson-host. Java nayi class tab likho jab aap chaarva folder ka number print karna chahein. FolderOrder mat badalna. Paytm ka export mat lagana. Concept-model comment rakhna. Output fixed. Network nahi. Yahi pattern baaki API chapters ka hai.

### 4.2 Ek minute

:::steps
title: Ek minute
subtitle: Jaise Paytm aur Ek minute
nodes: Folder | Order | Secret | Truth
captions: names | auth | out | model
pill: ok | focus
step: 1. Folder | Collection requests ka folder hai. | focus: 0
step: 2. Order | Auth, orders, negative. | focus: 1
step: 3. Secret | Token value bahar hai. | focus: 2
step: 4. Truth | App nahi chali. | focus: 3
:::

Ek minute: a collection is a folder of requests, not the test plan. My lesson has login, create, and fetch, inside auth, orders, and negative. I keep token values out. I did not open Postman. Paytm is the story, not the export. Phir PostmanCount ki pehli do lines dikhao. Itna kaafi hai. Lamba JSON whiteboard pe mat likho. Naam likho. Naam yaad rahe to JSON baad mein ban jayega.

Jab naam stable hon, agla sawal assert hai. Status kya expected hai. Body mein kaun si key hai. Dono agle chapter mein Java se print honge, phir bhi bina network. Aap collection ko assert se pehle rakhte ho kyunki bina request ke naam ke assert ka ghar nahi hota. Paytm jaisa dashboard assert dikha sakta hai. Aap pehle ghar dikhate ho. Ghar ka naam lesson-orders hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A collection is a folder of requests, not the test plan. | Collection requests ka folder hai, plan nahi.
line: The lesson requests are login, create, and fetch. | Lesson requests login, create, aur fetch hain.
line: Auth comes before the happy path. | Auth happy path se pehle aata hai.
line: I keep the token value out of the file. | Token ki value file se bahar hai.
line: I did not open Postman. | Maine Postman nahi khola.
line: The print is the run. | Print hi run hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Naam.** PostmanCount pehle collection lesson-orders print karta hai, phir requests 3, phir har naam. Array ka length count hai, hard-coded 3 nahi, taaki naam badalne pe count saath badle. Aap chaarva naam jodoge to line requests 4 ho jayegi aur expected badlega. Isliye sample locked hai. Paytm jaisi collection mein darjan requests ho sakti hain. Aap teen se seekhte ho. Har request ka method alag ho sakta hai: login POST, create POST, fetch GET. Program method print nahi karta. Woh agla detail hai. Abhi naam aur count.
- **2. Variable ka naam.** Collection variables ka idea: login ke baad token ka naam save hota hai, create ke baad id. Agli request wahi naam padhti hai. Value classroom mein demo-token aur 10 hain. Paytm ki live token yahan nahi aayegi. Aap variable ka naam likhte ho, value ko secret manager mein chhodte ho jab woh sachchi ho. Lesson value print ho sakti hai kyunki woh jhoothi hai. Real value print nahi honi chahiye. Program abhi variable print nahi karta. Aap notebook mein likho: lesson-token, lesson-id. Naam stable, value badal sakti hai.
- **3. Chalana nahi.** Sach yeh hai ki aapne Postman ki window nahi kholi. Aapne Java mein naam print kiye. Paytm ke collection runner ka claim nahi karte. Interview mein bolo: I modeled a collection with three requests and three folders. I did not send them. Jab aap tool install karoge, tab yahi naam bana lena. Order mat badalna bina reason ke. Reason ho to expected output bhi badlega, kyunki yahan order hi test hai. Collection ka test yahi hai ki naam aur count stable hon.
- **4. Agla test.** Agle chapter mein aap status aur body check karoge, collection ke request names pe. 200 pass, 500 fail. Body mein id=10 pass, bina id fail. Yeh pm.test ka model hai. Paytm ka script editor nahi khulega. Java if khulega. Aap collection ko pehle samajh chuke ho, isliye test ka ghar pata hai: kaun si request, kaun sa folder. Bina ghar ke assert ek number hai. Ghar ke saath woh ek case hai.

## Practice Questions

1. Collection aur test plan mein farq kya hai?

:::answer
**Jawab:** Collection requests ka folder hai. Plan scope aur exit hai.

1. Lesson naam lesson-orders hai.
2. Teen requests login create fetch hain.
3. Postman app nahi chali.
4. Paytm export claim nahi hai.

**Edges:** Plan mein poora JSON paste mat karo.
:::

2. Folder order kyun auth, orders, negative hai?

:::answer
**Jawab:** Token pehle, happy path beech, negative baad. Smoke aur negative alag hain.

1. Program 1 2 3 print karta hai.
2. Order chupke mat badlo.
3. Negative ko smoke mat banao.
4. Request send nahi hoti.

**Edges:** UI nahi khulti.
:::

3. Variable mein value kyun nahi commit karte?

:::answer
**Jawab:** Real token history mein reh jayega. Lesson-token naam safe hai. demo-token sirf classroom hai.

1. Live Paytm token nahi aayega.
2. Id 10 label hai jab tak create na chale.
3. Environment collection se alag hai.
4. baseUrl lesson-host hai.

**Edges:** Production default nahi.
:::

4. PostmanCount requests 3 kahan se aata hai?

:::answer
**Jawab:** Array ki length se, hard-coded number se nahi.

1. Chaarva naam expected badal dega.
2. Sample locked hai.
3. Naam behaviour hain.
4. request1 kharab hai.

**Edges:** Method is program mein print nahi hota.
:::

5. Aapne Postman chalaya, sach kya hai?

:::answer
**Jawab:** Nahi chalaya. Teen requests aur teen folders model kiye. Send nahi kiya.

1. Install baad mein.
2. Report mein Postman did not run likho.
3. Green collection run mat dikhao.
4. Print hi run hai.

**Edges:** Exported company file mat bhejo.
:::

6. Environment aur collection alag kyun hain?

:::answer
**Jawab:** Collection requests hain. Environment values hain. Ek waqt pe ek environment.

1. Galat host ka khatra habit se rukta hai.
2. Program host print nahi karta.
3. lesson-host shabd kaafi hai.
4. Real domain mat likho.

**Edges:** Values lesson hon tab hi commit karo.
:::

## Assignment

Notebook pe collection tree likho: auth/login, orders/create, orders/fetch, negative ke do naam. Environment line lesson-host. Phir nayi Java class jo chaarva folder reports ko number 4 print kare, pehle teen ke saath. Concept-model, no network. FolderOrder.java mat badalna. Paytm export mat lagana.

## Q&A

:::qa
Postman collection kya hai?
---
Requests ka named folder. Lesson-orders mein login, create, fetch hain. Yeh test plan nahi hai.

App yahan nahi chalti. Java print karta hai. Paytm ka export nahi hai. Network pe kuch nahi jata.
:::

:::qa
Folder order ka kya matlab hai?
---
Auth pehle token ke liye. Orders happy path. Negative baad mein taaki smoke na bane. Numbers 1 2 3 fixed hain.

Chupke order badalne se doosri machine pe farq dikhta hai. Expected ke saath badlo.
:::

:::qa
Token variable mein kaise rakhte ho?
---
Naam lesson-token likho. Real value secret manager mein. Classroom demo-token print ho sakta hai kyunki woh jhoothi hai.

Id 10 label hai jab tak create chalta nahi. Hard-coded id naya id aane pe tootega.
:::

:::qa
Environment collection se alag kyun hai?
---
Requests ek jagah, values doosri. baseUrl lesson-host. Production default nahi. Ek waqt pe ek environment.

Real Paytm host nahi likhte. Galat host ka khatra tab bhi hai jab call na ho, habit ke roop mein.
:::

:::qa
Aapne collection run kiya?
---
Nahi. Maine naam print kiye. Postman did not run yeh report ki line hai. Green run ka jhooth nahi dikhata.

Install ke baad yahi naam banaunga. Order bina reason ke nahi badlega.
:::

:::qa
Collection bina assert ke kya hai?
---
Ek list. Assert agle chapter mein status aur body pe aayega, phir bhi bina network. Ghar pehle, test baad mein.

Bina request ke naam ke assert ka ghar nahi hota. Isliye collection pehle hai.
:::


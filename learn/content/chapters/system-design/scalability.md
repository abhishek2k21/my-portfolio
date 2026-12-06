---
title: Scalability
slug: scalability
section: system-design
description: "Scalability ka matlab hai load badhne pe system kaam karta rahe. Vertical ek machine badi karti hai, horizontal aur machines jodti hai, kyunki ek box ki ceiling hoti hai."
tags: [scalability, vertical-scaling, horizontal-scaling, capacity]
---

## Introduction

Scalability ka matlab hai ki users badhen to system unka kaam karta rahe, page blank na ho. Is chapter mein do raaste hain. Vertical scaling ek hi machine ko bada karti hai, zyada CPU ya RAM ke saath. Horizontal scaling aur machines jodti hai taaki kaam bat jaaye. Dono ke beech farak samajhna interview ka pehla sawal hai, kyunki galat raasta choose karoge to baad ka design hil jayega.

Numbers is chapter mein lesson assumption hain, kisi company ka private traffic nahi. Maan lo sale mein 2500 orders per second chahiye, aur ek badi machine 800 tak hi jaati hai. Shortfall 1700 hai. Agar har nayi machine 400 orders per second karti hai, to 2500 ko 400 se divide karke upar round karna padta hai. Woh hisaab aage program chalata hai, taaki aap paper pe bhi wahi number laa sako.

Ek aur baat shuru mein clear rakho. Machines jodna tab kaam karta hai jab request ke beech shared state kam ho. Agar har order ek hi disk pe lock maange, to dusri machine idle baithegi. Isliye scaling sirf 'aur server kharid lo' nahi hai. Pehle dekhna hota hai kaam bat sakta hai ya nahi. Aage ke sections wahi split karte hain: ceiling, count, state, aur jo line aap interview mein bol sakte ho.

## 1. Ek machine ki ceiling

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Ek machine ki ceiling
subtitle: Jaise Flipkart sale mein ek machine ki limit dikhaye
nodes: One box | More CPU | Ceiling
captions: same host | resize | 800
pill: ok | focus
step: 1. One box | Abhi saara order ek hi machine pe hai, isliye uska address simple hai. | focus: 0
step: 2. More CPU | Aap RAM aur CPU badhate ho, lekin process aksar restart hota hai. | focus: 1
step: 3. Ceiling | Lesson assumption mein ceiling 800 orders per second hai, uske baad queue hai. | focus: 2
:::

Vertical scaling ka seedha matlab hai wahi server rakho, uske andar zyada CPU, zyada RAM, ya tez disk daal do. Chhota team yeh pasand karti hai kyunki address wahi rehta hai, code mein doosra host nahi likhna padta. Limit yeh hai ki ek box ki sabse badi size bhi ek number pe rukti hai. Is lesson assumption mein woh number 800 orders per second hai. Uske baad CPU queue banati hai aur naya order intezaar karta hai.

### 1.1 Box ko bada karna

:::steps
title: Box ko bada karna
subtitle: Jaise Flipkart aur Box ko bada karna
nodes: One box | More CPU | Ceiling
captions: same host | resize | 800
pill: ok | focus
step: 1. One box | Abhi saara order ek hi machine pe hai, isliye uska address simple hai. | focus: 0
step: 2. More CPU | Aap RAM aur CPU badhate ho, lekin process aksar restart hota hai. | focus: 1
step: 3. Ceiling | Lesson assumption mein ceiling 800 orders per second hai, uske baad queue hai. | focus: 2
:::

Resize ke time jo restart hota hai, woh interview mein bolna chahiye. Machine band hoti hai, naya process uthta hai, aur un seconds mein order fail ho sakta hai ya retry mein do baar lag sakta hai. Vertical plan isliye tab theek hai jab load ceiling ke andar ho aur aap thodi downtime le sako. Jaise hi sale ka number ceiling ke bahar nikal jaaye, bada box akela jawab nahi hai. Aap shortfall nikaalte ho, taaki pata chale kitna kaam bacha hai.

Cost bhi seedhi line mein nahi badhti. Pehli upgrade sasti lag sakti hai, agli upgrade usi kaam ke liye zyada paisa maangti hai, kyunki badi machine kam banti hain. Isliye 'jab tak chal jaaye, box badhaate raho' ek plan nahi hai. Aap ceiling likhte ho, needed likhte ho, aur dono ka farak nikaalte ho. Agle subsection ka program yahi karta hai: 2500 minus 800. Result 1700 hai, aur yeh Flipkart ka andar ka number nahi hai.

### 1.2 Shortfall ka hisaab

:::steps
title: Shortfall ka hisaab
subtitle: Jaise Flipkart aur Shortfall ka hisaab
nodes: Needed | Ceiling | Shortfall
captions: 2500 | 800 | 1700
pill: ok | focus
step: 1. Needed | Lesson assumption 2500 orders per second maanti hai, yeh private traffic nahi hai. | focus: 0
step: 2. Ceiling | Ek machine 800 pe rukti hai, isliye wahi vertical limit hai. | focus: 1
step: 3. Shortfall | 2500 minus 800 barabar 1700 hai, yeh bacha hua load hai. | focus: 2
:::

Shortfall woh orders hain jo is ek machine pe fit nahi ho rahe. Agar aap shortfall ko ignore karke sirf 'hum scale kar lenge' bolte ho, to interviewer poochega kitna. 1700 ek clear jawab hai. Iska matlab yeh nahi ki 1700 alag customers hain. Matlab itni extra rate chahiye har second. Units same rakhni hai: orders per second minus orders per second. Alag unit jod doge to number khoobsurat lagega aur galat hoga.

Program chhota hai taaki aap use paper se match kar sako. Woh scanner se input nahi leta, fixed lesson numbers use karta hai, aur ek integer print karta hai. Aap khud 2500 ke neeche 800 likho, subtract karo, aur 1700 dekho. Agar aapka dimagh 17000 bole, to aapne ek zero badha diya. Wahi galti estimation mein hoti hai jab log zeros ko jaldi mein count karte hain. Isliye program ka output aapka checkpoint hai.

Yeh program vertical ceiling ka shortfall nikalta hai. Lesson assumption yeh hai ki ek machine 800 orders per second karti hai aur sale ko 2500 chahiye, isliye bacha hua load 1700 hai. Yeh Flipkart ka private traffic nahi hai. Aap wahi subtraction paper pe karo, phir output se milao. Scanner nahi hai, numbers source mein fixed hain, taaki har run pe wahi integer aaye.

```java VerticalLimit.java run
public class VerticalLimit {
    public static void main(String[] args) {
        // lesson assumption: one machine tops out at 800 orders per second
        int oneMachine = 800;
        int needed = 2500;
        int shortfall = needed - oneMachine;
        System.out.println(shortfall);
    }
}
```

**Expected output**

```output
1700
```

## 2. Aur machines jodna

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Aur machines jodna
subtitle: Jaise Flipkart kaam ko kai machines pe baant-te hue dikhaye
nodes: Arrival | Split | Machine
captions: orders | share | 400 each
pill: ok | focus
step: 1. Arrival | Orders ek saath aate hain, isliye ek hi box pe mat girao. | focus: 0
step: 2. Split | Koi load balancer, ya us jaisa splitter, request ko machine chunta hai. | focus: 1
step: 3. Machine | Har machine is lesson mein 400 orders per second karti hai. | focus: 2
:::

Horizontal scaling ka matlab hai ek box ko aur bada karne ki jagah aur boxes jodna. Har machine apna hissa leti hai. Is lesson assumption mein har nayi machine 400 orders per second finish karti hai, jo vertical wali badi machine se chhota number hai, kyunki yeh ordinary servers hain. Fayda yeh hai ki aap ek-ek karke jod sakte ho, aur ek machine ke restart pe saara sale nahi rukta. Shart yeh hai ki koi aage khada ho jo request baante.

### 2.1 Kaam ka hissa

:::steps
title: Kaam ka hissa
subtitle: Jaise Flipkart aur Kaam ka hissa
nodes: Arrival | Split | Machine
captions: orders | share | 400 each
pill: ok | focus
step: 1. Arrival | Orders ek saath aate hain, isliye ek hi box pe mat girao. | focus: 0
step: 2. Split | Koi load balancer, ya us jaisa splitter, request ko machine chunta hai. | focus: 1
step: 3. Machine | Har machine is lesson mein 400 orders per second karti hai. | focus: 2
:::

Split tabhi sach hai jab do machines same order ko do baar na likhen. Agar request mein user ka poora cart hai aur woh kisi bhi machine pe chal sakta hai, to horizontal asaan hai. Agar request ek local file pe depend karti hai jo sirf ek disk pe hai, to doosri machine kaam nahi kar paati. Isliye pehle sawal yeh hai: kya yeh request kahin bhi chal sakti hai? Haan, to machines jodna meaningful hai. Nahi, to pehle state ko bahar nikalna hoga.

400 ka number jaan boojh kar 800 se alag hai. Badi machine aur chhoti machine ki capacity same nahi maanni chahiye. Interview mein bolo: 'I am using ordinary machines at 400, and the single large box was 800, and both are lesson assumptions.' Isse sunne wala yeh nahi samjhega ki aapne Flipkart ke andar ka size dekh liya. Aapne assumption likhi, phir uspe divide kiya. Agle program mein wahi divide upar ki taraf round hota hai.

### 2.2 Kitni machines

:::steps
title: Kitni machines
subtitle: Jaise Flipkart aur Kitni machines
nodes: Needed | Per machine | Count
captions: 2500 | 400 | 7
pill: ok | focus
step: 1. Needed | Phir se 2500 hai, kyunki yahi lesson ka target rate hai. | focus: 0
step: 2. Per machine | Har machine 400 karti hai, isliye divide ka divisor yahi hai. | focus: 1
step: 3. Count | 2500 ko 400 se divide karke upar round karo, jawab 7 hai. | focus: 2
:::

2500 divided by 400 is 6.25. Aadhi machine nahi kharid sakte, isliye upar round karke 7 aata hai. 6 machines sirf 2400 karti hain, aur 100 orders har second bahar reh jaate. Woh 100 hi wajah hai saatvi machine ki. Integer math mein ceil (needed + per - 1) / per se aata hai. 2500 + 400 - 1 = 2899, aur 2899 / 400 integer division mein 7 hai. Program yahi formula chalata hai.

Edge yaad rakho. Agar needed exactly 2400 hota, to 2400 / 400 = 6, aur round up ki zarurat nahi. Formula phir bhi 6 deta hai, kyunki 2400 + 400 - 1 = 2799, aur 2799 / 400 = 6. Galat formula needed / per without round up 6 dega 2500 pe bhi, jo short hai. Isliye aap output 7 ko tab hi trust karo jab remainder ho. Practice section mein exact multiple alag se poocha gaya hai.

Yeh program batata hai kitni ordinary machines chahiye. Lesson assumption: 2500 orders per second, har machine 400. Integer ceil formula (needed + per - 1) / per chalti hai, isliye output 7 hai. 6 machines 2400 hi karti hain, 100 bach jaate hain. Yeh kisi company ka kharida hua server count nahi hai. Paper pe 6.25 ko upar round karke milao.

```java HorizontalCount.java run
public class HorizontalCount {
    public static void main(String[] args) {
        // lesson assumption: each added machine finishes 400 orders per second
        int needed = 2500;
        int perMachine = 400;
        int machines = (needed + perMachine - 1) / perMachine;
        System.out.println(machines);
    }
}
```

**Expected output**

```output
7
```

## 3. State alag sawal hai

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: State alag sawal hai
subtitle: Jaise Flipkart app server aur database ka farak dikhaye
nodes: Request | Any app | Shared store
captions: cart | no local disk | one truth
pill: ok | focus
step: 1. Request | Request ke andar woh data hai jo is call ko chahiye, local file nahi. | focus: 0
step: 2. Any app | Koi bhi app machine jawab bana sakti hai, kyunki uske paas private disk state nahi hai. | focus: 1
step: 3. Shared store | Jo yaad rakhna hai woh shared store mein hai, isliye doosri machine use padh sakti hai. | focus: 2
:::

Log machines gin kar ruk jaate hain. Asli atkaav state pe hota hai, matlab woh data jo request ke baad bhi yaad rehna chahiye. App process jo sirf request padhe aur jawab likhe, use aap copy kar sakte ho. Database jo order row rakhta hai, use copy karna alag kaam hai, kyunki do copies ko agree karna padta hai. Isliye '7 machines' tabhi poora jawab hai jab aap batao kaun sa hissa stateless hai aur kaun sa nahi.

### 3.1 Jo request kahin bhi chale

:::steps
title: Jo request kahin bhi chale
subtitle: Jaise Flipkart aur Jo request kahin bhi chale
nodes: Request | Any app | Shared store
captions: cart | no local disk | one truth
pill: ok | focus
step: 1. Request | Request ke andar woh data hai jo is call ko chahiye, local file nahi. | focus: 0
step: 2. Any app | Koi bhi app machine jawab bana sakti hai, kyunki uske paas private disk state nahi hai. | focus: 1
step: 3. Shared store | Jo yaad rakhna hai woh shared store mein hai, isliye doosri machine use padh sakti hai. | focus: 2
:::

Stateless ka matlab yeh nahi ki system kuch yaad nahi rakhta. Matlab app machine khud order ko apni local disk pe nahi rakhti. Cart id, user id, aur item list request ya shared store se aati hai. Isliye machine number 3 aur machine number 6 same code chala sakti hain. Agar aap session file local disk pe likhte ho, to agli request usi machine pe jaani chahiye, warna user ka session gayab hai. Woh sticky rule horizontal ko kamzor karta hai.

Interview mein ek line kaafi hai: app tier ko copy karna sasta hai, data tier ko copy karna agreement maangta hai. Aap abhi replication ka poora chapter nahi padha rahe. Aap sirf yeh maan rahe ho ki 7 app machines ke peeche ek shared jagah honi chahiye. Warna har machine apna alag order number shuru kar degi aur do customers ko same id mil sakti hai. Isliye scaling diagram mein app box alag hai aur store box alag hai.

### 3.2 Database free mein nahi badhta

:::steps
title: Database free mein nahi badhta
subtitle: Jaise Flipkart aur Database free mein nahi badhta
nodes: App copies | One store | Lock
captions: easy | shared rows | contention
pill: ok | focus
step: 1. App copies | Saat app machines jodna tab asaan hai jab woh sirf compute karti hain. | focus: 0
step: 2. One store | Order ki row ek shared store mein hai, isliye wahan load ikattha hota hai. | focus: 1
step: 3. Lock | Agar har likhai ek hi row lock kare, to extra app machines wait karti hain. | focus: 2
:::

Socho 7 app machines har second 2500 orders likhna chahti hain, aur store ek hi row counter badha raha hai. Woh counter ek bottleneck ban jaata hai. Machines toh hain, lekin unka CPU khali hai kyunki woh lock ka wait kar rahi hain. Isliye horizontal count tab successful dikhta hai jab aap likhai ko bhi baant sako. Baantne ka ek tarika aage sharding chapter mein hai. Abhi itna jaan lo ki app ko scale karna aur data ko scale karna alag sentences hain.

Failure bhi alag dikhti hai. Ek app machine gir jaaye to baaki chhe 2400 orders per second kar sakti hain, is lesson ke 400 ke hisaab se. Ek store gir jaaye to saari likhai rukti hai, chahe app machines kitni bhi hon. Isliye aap interview mein spare ka naam tab lete ho jab poochha jaaye, aur aap maan lete ho ki yeh 7 mein spare shamil nahi hai. Spare alag assumption hai. Use chupke se 7 ke andar mat gino.

## 4. Interview mein kaise bolo

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Flipkart ek clear scaling sentence dikhaye
nodes: Define | Assume | Compute
captions: two paths | lesson numbers | 7
pill: ok | focus
step: 1. Define | Vertical ek box hai, horizontal aur boxes hain, yeh pehle bolo. | focus: 0
step: 2. Assume | Numbers ko lesson assumption bolo, kyunki yeh company ka private data nahi hai. | focus: 1
step: 3. Compute | Tab 7 bolo, warna definition adhuri lagti hai. | focus: 2
:::

Interviewer ko kahani nahi, order chahiye. Pehle bolo vertical kya hai, phir horizontal kya hai, phir assumption, phir number. Is chapter ki line yeh ho sakti hai: ek machine 800 pe rukti hai, zarurat 2500 hai, ordinary machine 400 karti hai, isliye 7 machines. Phir ek sentence state ka: app copy ho sakta hai, store ko alag se sochna hai. Itna bol ke ruko. Aur detail tab do jab woh poochhe ki 7 mein database shamil hai ya nahi.

### 4.1 Pehli line

:::steps
title: Pehli line
subtitle: Jaise Flipkart aur Pehli line
nodes: Define | Assume | Compute
captions: two paths | lesson numbers | 7
pill: ok | focus
step: 1. Define | Vertical ek box hai, horizontal aur boxes hain, yeh pehle bolo. | focus: 0
step: 2. Assume | Numbers ko lesson assumption bolo, kyunki yeh company ka private data nahi hai. | focus: 1
step: 3. Compute | Tab 7 bolo, warna definition adhuri lagti hai. | focus: 2
:::

Pehli line chhoti rakho. 'Vertical scaling increases one machine. Horizontal scaling adds machines.' Uske baad hi number. Bahut se log seedha microservices bol dete hain, jabki sawal capacity ka tha. Microservices ek alag topic hai. Yahan aap capacity ka jawab de rahe ho. Agar aap 7 se pehle definition nahi bolte, to 7 ek yaad kiya hua number lagta hai. Definition ke baad 7 usi assumption se nikalta hai, isliye sunne wala follow kar paata hai.

Rukna bhi hissa hai. Jab aap 7 bol chuke aur state wala sentence bol chuke, to agla sawal unka hai. Aap khud se sharding, cache, aur queue mat khol do ek hi saans mein. Woh topics is course mein aage hain, aur wahan unka number alag hai. Yahan scope itna hai: ceiling, count, aur yeh maan lena ki store free mein 7 guna nahi ho jaata. Itna tight jawab strong lagta hai, kyunki aapne assume kiya, compute kiya, aur limit bata di.

### 4.2 Jo number mat banao

:::steps
title: Jo number mat banao
subtitle: Jaise Flipkart aur Jo number mat banao
nodes: Public idea | Lesson math | No secret
captions: like a sale | 800 and 400 | not internal
pill: ok | focus
step: 1. Public idea | Aap ek system jaise Flipkart ki sale ki baat kar sakte ho, andar ka design nahi. | focus: 0
step: 2. Lesson math | 800, 2500, aur 400 lesson assumption hain, isliye unhe wahi bolo. | focus: 1
step: 3. No secret | Aap company ka QPS, budget, ya server brand invent nahi karte. | focus: 2
:::

Company box isliye hai taaki idea yaad rahe, na ki taaki aap andar ki kahani banao. Aap keh sakte ho ki ek badi sale mein ek machine ki ceiling aa sakti hai. Aap yeh nahi keh sakte ki unka asal peak itna hai ya unhone itne server kharide. Woh fact aapke paas nahi hai. Interviewer bhi aapse company ka raaz nahi maang raha. Woh yeh dekh raha hai ki aap assumption likhte ho ya number hawa se laate ho. Lesson assumption wali line aapko safe rakhti hai.

Jab aap practice karo, output ko cheat sheet mat banao. 1700 aur 7 isliye yaad rehte hain kyunki subtraction aur ceil aapne khud kiye. Kal assumption badal kar 5000 aur 500 de den, to naya shortfall 4200 hai aur machines ceil(5000/500) = 10 hain. Method wahi hai. Agar aap sirf 7 yaad rakhoge, naya number aate hi atak jaoge. Isliye assignment mein assumption badal kar dobara ginna hai, program ko copy karke numbers change karke.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Vertical scaling makes one machine bigger. Horizontal scaling adds machines. | Vertical ek machine badhati hai, horizontal aur machines jodti hai.
line: These are lesson assumptions, not a private traffic number. | Yeh lesson assumption hai, kisi company ka private number nahi hai.
line: One machine stops at 800, and the need is 2500, so the shortfall is 1700. | Ek machine 800 pe rukti hai aur zarurat 2500 hai, isliye shortfall 1700 hai.
line: I divide 2500 by 400 and round up, which gives 7 machines. | Main 2500 ko 400 se divide karke upar round karta hoon, matlab 7 machines.
line: Copying the app is not the same as copying the database. | App ko copy karna database ko copy karna nahi hai, kyunki store ko agreement chahiye.
line: I will not invent an internal server count for the company. | Main company ka andar ka server count invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ek machine ki ceiling.** Resize ke time jo restart hota hai, woh interview mein bolna chahiye. Machine band hoti hai, naya process uthta hai, aur un seconds mein order fail ho sakta hai ya retry mein do baar lag sakta hai. Vertical plan isliye tab theek hai jab load ceiling ke andar ho aur aap thodi downtime le sako. Jaise hi sale ka number ceiling ke bahar nikal jaaye, bada box akela jawab nahi hai. Aap shortfall nikaalte ho, taaki pata chale kitna kaam bacha hai.
- **2. Aur machines jodna.** Split tabhi sach hai jab do machines same order ko do baar na likhen. Agar request mein user ka poora cart hai aur woh kisi bhi machine pe chal sakta hai, to horizontal asaan hai. Agar request ek local file pe depend karti hai jo sirf ek disk pe hai, to doosri machine kaam nahi kar paati. Isliye pehle sawal yeh hai: kya yeh request kahin bhi chal sakti hai? Haan, to machines jodna meaningful hai. Nahi, to pehle state ko bahar nikalna hoga.
- **3. State alag sawal hai.** Stateless ka matlab yeh nahi ki system kuch yaad nahi rakhta. Matlab app machine khud order ko apni local disk pe nahi rakhti. Cart id, user id, aur item list request ya shared store se aati hai. Isliye machine number 3 aur machine number 6 same code chala sakti hain. Agar aap session file local disk pe likhte ho, to agli request usi machine pe jaani chahiye, warna user ka session gayab hai. Woh sticky rule horizontal ko kamzor karta hai.
- **4. Interview mein kaise bolo.** Pehli line chhoti rakho. 'Vertical scaling increases one machine. Horizontal scaling adds machines.' Uske baad hi number. Bahut se log seedha microservices bol dete hain, jabki sawal capacity ka tha. Microservices ek alag topic hai. Yahan aap capacity ka jawab de rahe ho. Agar aap 7 se pehle definition nahi bolte, to 7 ek yaad kiya hua number lagta hai. Definition ke baad 7 usi assumption se nikalta hai, isliye sunne wala follow kar paata hai.

## Practice Questions

1. Ek machine 800 orders per second karti hai aur zarurat 2500 hai. Shortfall kitna hai?

:::answer
**Jawab:** Dono rates same unit mein hain, isliye seedha subtract karo.

1. Needed line pe 2500 likho, neeche ceiling 800.
2. 2500 minus 800 karo.
3. Farq 1700 orders per second hai.
4. Yeh extra customers nahi, extra rate hai.

**Edges:** Agar needed 800 hi ho to shortfall 0 hai. Negative mat likhna. Unit alag ho to pehle convert karo.
:::

2. Har machine 400 karti hai aur zarurat 2500 hai. Kitni machines, upar round karke?

:::answer
**Jawab:** Divide karo, phir fraction ko upar round karo kyunki aadhi machine nahi milti.

1. 2500 / 400 = 6.25.
2. 6 machines sirf 2400 karti hain.
3. 100 bachta hai, isliye saatvi chahiye.
4. Jawab 7 hai. Formula (2500 + 400 - 1) / 400 = 7.

**Edges:** Agar zarurat 2400 ho to jawab 6 hai, 7 nahi. Spare machine is 7 mein shamil nahi hai.
:::

3. Agar zarurat exactly 2400 ho aur har machine 400 kare, to count kya hai?

:::answer
**Jawab:** Exact multiple pe remainder nahi bachta, isliye round up kuch nahi badalta.

1. 2400 / 400 = 6 exactly.
2. 6 * 400 = 2400, koi leftover nahi.
3. Ceil formula: (2400 + 400 - 1) / 400 = 6.
4. Jawab 6 machines hai.

**Edges:** Agar 2401 ho jaye to phir 7, kyunki ek order bhi bahar nahi rehna chahiye is sawal mein.
:::

4. 7 machines plan hain, ek gir gayi. Bachi hui capacity kitni hai, 400 ke hisaab se?

:::answer
**Jawab:** Ek machine hatao, bachi hui ko 400 se multiply karo.

1. 7 minus 1 = 6 machines zinda hain.
2. 6 * 400 = 2400 orders per second.
3. Target 2500 tha, isliye 100 ka gap hai.
4. Yeh tab hai jab har machine sach mein 400 kar rahi ho.

**Edges:** Agar giri hui machine store ho, app nahi, to capacity 0 maan ke chalna, kyunki likhai rukti hai.
:::

5. Sirf vertical plan hai aur ceiling 800 hai. Kya 2500 ho sakta hai?

:::answer
**Jawab:** Ceiling se upar vertical plan nahi jaata, chahe aap kitni baar restart karo.

1. Maximum rate 800 orders per second hai.
2. 2500 minus 800 = 1700 jo fit nahi hota.
3. Restart se ceiling nahi badhti, sirf rukawati aati hai.
4. Isliye jawab nahi hai, jab tak horizontal ya koi aur split na ho.

**Edges:** Agar needed 700 ho, jo 800 se kam hai, to vertical plan numbers ke hisaab se kaafi hai.
:::

6. Agar har machine sirf 200 kare aur zarurat 2500 ho, naya count kya hai?

:::answer
**Jawab:** Divisor badla, isliye pura divide dobara karo. Purana 7 mat rakho.

1. 2500 / 200 = 12.5.
2. 12 machines 2400 karti hain.
3. 100 bachta hai, isliye 13 chahiye.
4. (2500 + 200 - 1) / 200 = 13.

**Edges:** Agar 2500 exactly 200 se divide ho, jaise 2400 / 200 = 12, to round up mat badhana.
:::

## Assignment

Apni copy mein VerticalLimit aur HorizontalCount ke numbers badlo: ceiling 1000, needed 4500, per machine 500. Shortfall aur machine count paper pe nikalo, phir program chala kar milao. Neeche ek line likho ki yeh lesson assumption hai, kisi company ka traffic nahi, aur yeh bhi likho ki  store is count mein shamil nahi hai kyunki state alag sawal hai.

## Q&A

:::qa
Vertical scaling aur horizontal scaling mein farak kya hai?
---
Vertical scaling ek hi machine ko bada karti hai, zyada CPU ya RAM ke saath. Address wahi rehta hai, isliye shuruaat mein simple lagta hai. Horizontal scaling aur machines jodti hai aur kaam unke beech baantti hai. Dono ka maqsad load sehna hai, lekin tarika alag hai.

Vertical ki ceiling hoti hai, kyunki ek box ki sabse badi size bhi ek rate pe rukti hai. Horizontal tab kaam karta hai jab request kahin bhi chal sake. Agar state ek local disk pe atki hai, to doosri machine madad nahi karti. Interview mein pehle yeh farak bolo, phir number.
:::

:::qa
Hamesha vertical kyun nahi karte?
---
Ek machine ki ceiling hoti hai. Is lesson assumption mein woh 800 orders per second hai, aur zarurat 2500 hai, isliye 1700 ka shortfall rehta hai. Usse bada box ho hi nahi, ya itna mehnga ho ki agli upgrade pehle wali se kai guna bhaari pade. Restart ke dauran naya order rukta hai.

Jab load ceiling ke andar ho aur team chhoti ho, vertical theek hai. Jab sale us ceiling ko cross kare, aapko aur machines chahiye. Hamesha vertical bolna uss shortfall ko chhupana hai. Number dikha do, phir decision lo.
:::

:::qa
Machines jodte hi kya toot sakta hai?
---
Agar session local disk pe hai, to agli request doosri machine pe jaakar user ko gayab session dikhayegi. Agar do machines ek hi order id khud se banati hain, to duplicate id mil sakti hai. Aur agar saari likhai ek hi database row lock karti hai, to nayi machines CPU khali rakh kar wait karti hain.

Isliye 7 ka count sirf app machines ka hai is lesson mein. Store us count mein shamil nahi hai. Aap yeh maan ke chalte ho ki shared state ko alag se design karna hoga. Warna horizontal diagram sirf boxes ka group hai, system nahi.
:::

:::qa
Kya 2500 Flipkart ka asal traffic hai?
---
Nahi. 800, 2500, aur 400 lesson assumption hain, taaki aap subtraction aur ceil practice kar sako. Ek system jaise Flipkart sale ke din ek machine ki ceiling chhoo sakta hai, yeh idea hai. Unka private QPS, server count, ya budget is chapter mein nahi hai aur aap use invent nahi karte.

Interview mein bhi yahi bolo. Assumption likho, uska unit bolo, phir compute karo. Sunne wala yeh check kar raha hai ki aap number ko source dete ho ya nahi. Lesson assumption ek saaf source hai. Company ka naam sirf example ke liye hai.
:::

:::qa
Load balancer is picture mein kahan aata hai?
---
Woh arrival aur app machines ke beech baithta hai, taaki har request kisi ek machine ko mile. Bina uske saare orders ek hi box pe girenge aur baaki boxes khali rahenge. Is chapter mein uske algorithms ka detail nahi hai. Agle chapters mein round robin aur least connections aate hain.

Abhi itna kaafi hai ki horizontal count tabhi sach hai jab koi splitter ho. 7 machines ka matlab 7 alag addresses ko user ke hawale kar dena nahi hai. Ek saamne wala hissa baantta hai. Uske bina ceil wala number paper pe theek hai aur production mein ek machine par hi load hai.
:::

:::qa
Aap kaise decide karte ho ki scale karna hai?
---
Pehle ceiling likho aur needed likho, dono same unit mein. Agar needed ceiling se chhota hai, vertical plan numbers pe kaafi ho sakta hai. Agar needed bada hai, shortfall dikhao, phir horizontal count nikalo. Is lesson mein 2500 > 800, isliye vertical akela kaafi nahi, aur 400 wali machines ka count 7 hai.

Decision ke saath limit bhi bolo. App copy ho sakta hai, store lock ho sakta hai, aur spare is 7 mein nahi hai. Scale karna ek feeling nahi hai. Yeh comparison hai do rates ka. Jab tak woh comparison paper pe nahi, tab tak 'we should scale' ek adhoori line hai.
:::


---
title: "Load Balancers"
slug: load-balancers
section: system-design
description: "Load balancer aage baith kar request ko machines mein baantta hai. Round robin order se deta hai, least connections sabse khali machine chunta hai, kyunki ek machine pe saara load health ke liye bura hai."
tags: [load-balancer, round-robin, least-connections, health-check]
---

## Introduction

Load balancer woh hissa hai jo request ko ek machine tak pahunchata hai, user ko har machine ka address diye bina. Scalability chapter mein humne 7 machines gin thi. Woh count tab tak kaam nahi karta jab tak koi saamne baant na de. Is chapter mein do algorithms hain, concept level pe: round robin aur least connections. Teesra idea health check hai, matlab jo machine jawab nahi de rahi use list se hata do. Yeh Swiggy ka andar ka traffic map nahi hai.

Numbers chhote hain taaki aap ungli pe gin sako. Round robin ke liye 10 requests aur 3 servers hain. Counts 4, 3, aur 3 aate hain. Least connections ke liye open jobs 2, 0, aur 1 hain, isliye pick server index 1 hai, jiske paas 0 open jobs hain. Dono programs asli integer logic hain, koi cluster ka natak nahi. Aap paper pe wahi loop chalaoge jo code chalata hai.

## 1. Balancer kahan baithta hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Balancer kahan baithta hai
subtitle: Jaise Swiggy orders ko machines tak pahunchate hue dikhaye
nodes: Client | Balancer | App
captions: one address | choice | work
pill: ok | focus
step: 1. Client | Client ek hi address jaanta hai, isliye use machine list yaad nahi rakhni. | focus: 0
step: 2. Balancer | Balancer machine chunta hai, kyunki wahi is chapter ka kaam hai. | focus: 1
step: 3. App | App request ka asli kaam karti hai, jaise order validate karna. | focus: 2
:::

User ek address dekhta hai. Us address ke peeche balancer hai, aur balancer ke peeche app machines hain. Request ka body balancer ke liye aksar sirf aage bhejne ki cheez hai. Woh order ka khana nahi banata. Woh yeh decide karta hai kaun si machine is request ko legi. Agar balancer na ho, to ya to ek machine pe sab girta hai, ya client ko khud machine chunni padti hai. Client ke hawale machine list karna brittle hai, kyunki machine aati-jaati rehti hai.

### 1.1 Ek darwaza, kai machines

:::steps
title: Ek darwaza, kai machines
subtitle: Jaise Swiggy aur Ek darwaza, kai machines
nodes: Client | Balancer | App
captions: one address | choice | work
pill: ok | focus
step: 1. Client | Client ek hi address jaanta hai, isliye use machine list yaad nahi rakhni. | focus: 0
step: 2. Balancer | Balancer machine chunta hai, kyunki wahi is chapter ka kaam hai. | focus: 1
step: 3. App | App request ka asli kaam karti hai, jaise order validate karna. | focus: 2
:::

Is split ko L4 aur L7 ke naam se bhi sunoge. L4 connection dekhta hai, jaise IP aur port, aur bytes ko aage dhakel deta hai. L7 request ka path dekh sakta hai, jaise /orders alag pool pe jaaye aur /menu alag pool pe. Interview mein itna kaafi hai. Aap packet format ya kisi vendor ka model number mat yaad karo. Aap yeh bolo ki choice kis information pe based hai: sirf connection, ya request ka path bhi.

Balancer khud ek machine hai, isliye woh bhi fail ho sakta hai. Ek hi balancer single point of failure hai. Production mein log ek se zyada rakhte hain, lekin is lesson ka program woh redundancy nahi gin raha. Aap jawab mein ek line jod sakte ho: 'the algorithm below assumes the balancer itself is up.' Uske bina 4, 3, 3 wala count tabhi sach hai jab choice karne wala zinda ho. Machine list aur balancer ki apni health alag sawal hain.

### 1.2 Galat split kya karta hai

:::steps
title: Galat split kya karta hai
subtitle: Jaise Swiggy aur Galat split kya karta hai
nodes: All to one | Idle boxes | Queue
captions: server 0 | wasted | latency
pill: ok | focus
step: 1. All to one | Agar har request server 0 pe jaaye, to baaki servers ka CPU khali hai. | focus: 0
step: 2. Idle boxes | Idle box ka bill chalta hai, lekin woh order finish nahi karta, isliye paisa waste hai. | focus: 1
step: 3. Queue | Server 0 pe line banegi, matlab latency badhegi jabki total machines zyada hain. | focus: 2
:::

Latency yahan usi meaning mein hai jo pichhle chapter mein thi: ek request ka wait. Agar balancer sab kuch ek machine pe daal de, to aapne machines kharidi hain aur wait phir bhi us ek machine ki queue se aata hai. Throughput, matlab ek second mein finish hone wala kaam, bhi us ek machine ki ceiling pe atak jaata hai. Doosri machines us ceiling ko upar nahi le jaatin. Isliye algorithm koi decoration nahi hai. Woh hi horizontal count ko sach karta hai.

Ek aur galat split sticky hota hai jab stickiness ki zarurat na ho. Sticky ka matlab hai ek user ki saari requests ek hi machine pe jaayein. Yeh tab chahiye jab session local memory mein ho. Agar session shared store mein hai, sticky sirf load ko tedha karta hai, kyunki ek busy user ek machine ko bhar deta hai. Is chapter ke numbers sticky nahi maante. Round robin har request ko next server deta hai, user ko yaad rakhe bina.

## 2. Round robin

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Round robin
subtitle: Jaise Swiggy teen servers pe das requests dikhaye
nodes: Request | Index | Count
captions: 1 to 10 | mod 3 | 4 3 3
pill: ok | focus
step: 1. Request | Das requests ek ke baad ek aati hain, kyunki loop i = 0 se 9 tak hai. | focus: 0
step: 2. Index | Server index i % 3 hai, isliye sequence 0, 1, 2 repeat hoti hai. | focus: 1
step: 3. Count | Aakhir mein counts 4, 3, 3 hain, yahi program ki ek line hai. | focus: 2
:::

Round robin ka rule ek line hai: agli request agli machine ko, phir agli ko, aur aakhri ke baad wapas pehli ko. Koi machine kitni busy hai, yeh rule nahi dekhta. Isliye yeh sasta hai aur predict karna asaan hai. Is lesson assumption mein 10 requests aur 3 servers hain. Index 0, 1, 2, 0, 1, 2, 0, 1, 2, 0 chalte hain. Server 0 ko request number 1, 4, 7, aur 10 milti hai, matlab 4. Server 1 ko 3. Server 2 ko 3.

### 2.1 Order se gino

:::steps
title: Order se gino
subtitle: Jaise Swiggy aur Order se gino
nodes: Request | Index | Count
captions: 1 to 10 | mod 3 | 4 3 3
pill: ok | focus
step: 1. Request | Das requests ek ke baad ek aati hain, kyunki loop i = 0 se 9 tak hai. | focus: 0
step: 2. Index | Server index i % 3 hai, isliye sequence 0, 1, 2 repeat hoti hai. | focus: 1
step: 3. Count | Aakhir mein counts 4, 3, 3 hain, yahi program ki ek line hai. | focus: 2
:::

Paper pe teen khane banao, 0, 1, aur 2. Har request pe agli khane mein ek danda lagao, teesri ke baad wapas pehli pe. Das dande ke baad 4, 3, 3 dikhega. Agar aapko 5, 5, 0 aaye, aapne do servers ko alternate kiya aur teesre ko bhool gaye. Program wahi danda lagata hai, HashMap se nahi, ek int array se. Output mein spaces hain: 4 space 3 space 3. Extra word mat expect karo.

10 ko 3 se divide karo to 3 poore rounds hote hain aur 1 request bachti hai. Woh bachi hui request server 0 ko milti hai, isliye woh 4 pe pahunchta hai aur baaki 3 pe. Yeh remainder wala sochna interview mein accha lagta hai, kyunki aap loop ko samajh kar bol rahe ho. Agar requests 9 hoti, teeno 3 hote, remainder 0. Program 10 hi chalata hai. Nayi request count practice mein hai, jahan aap remainder khud nikaloge.

### 2.2 Program kya print karta hai

:::steps
title: Program kya print karta hai
subtitle: Jaise Swiggy aur Program kya print karta hai
nodes: Loop | Array | Line
captions: i % 3 | counts | 4 3 3
pill: ok | focus
step: 1. Loop | Loop das baar chalti hai, kyunki requests 10 fixed hain. | focus: 0
step: 2. Array | Array ki teen jagah badhti hain, isliye har server ka apna count hai. | focus: 1
step: 3. Line | Print ek line hai, 4 3 3, bina label ke. | focus: 2
:::

Yeh program concept-model nahi hai. Woh sach mein modulo karta hai aur array badhata hai. Koi network socket nahi khulta, isliye yeh distributed system ka stand-in nahi hai. Yeh wahi hisaab hai jo aap whiteboard pe karoge. Comment kehta hai round robin next request ko next server deta hai. Output exact '4 3 3' hona chahiye. Agar aapke paper pe commas hain, unhe hata kar spaces se milao, kyunki stdout mein comma nahi hai.

Round robin tab unfair ho jaata hai jab ek request 10 ms le aur doosri 2 second. Dono ko 'ek request' ginna count ko barabar dikhata hai, lekin busy machine woh hai jiske paas lambi request gayi. Is lesson ki 10 requests same size maani gayi hain. Jab size alag ho, least connections zyada sense banata hai, kyunki woh open jobs dekhta hai, sirf arrival ka order nahi. Agle section mein wahi pick hai. Yahan equal size ka assumption bolo, chhupao mat.

Yeh program 10 requests ko 3 servers pe round robin se ginta hai. Index i % 3 hai, isliye counts 4, 3, aur 3 hain. Output ek line hai: 4 3 3. Yeh Swiggy ka live traffic nahi hai. Requests ko same size maana gaya hai. Agar aap 9 requests socho to teeno counts 3 honge, lekin source mein 10 hi hai.

```java RoundRobin.java run
public class RoundRobin {
    public static void main(String[] args) {
        // round robin hands the next request to the next server in order
        int servers = 3;
        int requests = 10;
        int[] counts = new int[servers];
        for (int i = 0; i < requests; i++) counts[i % servers]++;
        System.out.println(counts[0] + " " + counts[1] + " " + counts[2]);
    }
}
```

**Expected output**

```output
4 3 3
```

## 3. Least connections

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Least connections
subtitle: Jaise Swiggy sabse kam open jobs wali machine dikhaye
nodes: Open 2 | Open 0 | Pick 1
captions: server 0 | server 1 | winner
pill: ok | focus
step: 1. Open 2 | Server 0 pe 2 jobs hain, isliye woh abhi quiet nahi hai. | focus: 0
step: 2. Open 0 | Server 1 pe 0 hai, kyunki yahi minimum hai. | focus: 1
step: 3. Pick 1 | Index 1 choose hota hai, server 2 ka 1 bhi 0 se bada hai. | focus: 2
:::

Least connections woh machine chunta hai jiske paas abhi sabse kam open kaam hai. Round robin order dekhta hai. Yeh load dekhta hai. Is lesson mein teen servers ke open jobs 2, 0, aur 1 hain. Sabse chhota 0 hai, jo index 1 pe hai. Program wahi index print karta hai. Agar do servers ka open count barabar ho, yeh loop pehla wala rakhta hai, kyunki woh tabhi update karta hai jab naya count strictly chhota ho.

### 3.1 Open jobs padho

:::steps
title: Open jobs padho
subtitle: Jaise Swiggy aur Open jobs padho
nodes: Open 2 | Open 0 | Pick 1
captions: server 0 | server 1 | winner
pill: ok | focus
step: 1. Open 2 | Server 0 pe 2 jobs hain, isliye woh abhi quiet nahi hai. | focus: 0
step: 2. Open 0 | Server 1 pe 0 hai, kyunki yahi minimum hai. | focus: 1
step: 3. Pick 1 | Index 1 choose hota hai, server 2 ka 1 bhi 0 se bada hai. | focus: 2
:::

Dry run seedha hai. pick = 0 se shuru karo, open 2. i = 1 pe open 0 hai, jo 2 se chhota hai, isliye pick = 1. i = 2 pe open 1 hai, jo 0 se chhota nahi hai, isliye pick 1 hi rehta hai. Print 1. Agar aapne 2 print kiya, aapne last index return kar diya, minimum nahi. Agar aapne 0 print kiya, aapne pehli machine ko hamesha jeetne diya. Dono galatiyan loop ki condition bhoolne se aati hain.

Open job ka matlab yahan ek aisi request hai jo abhi khatam nahi hui. Count tabhi sahi hai jab machine yeh number wapas batati hai, ya balancer connection count rakhta hai. Purana number, jaise 5 second pehle ka 0, galat pick kara sakta hai. Is lesson ka array current maan kar chalta hai. Interview mein ek line bolo: 'I assume the open counts are fresh.' Bina uske least connections ek stale leaderboard hai, jo quiet machine ko busy dikha sakta hai.

### 3.2 Index hi jawab hai

:::steps
title: Index hi jawab hai
subtitle: Jaise Swiggy aur Index hi jawab hai
nodes: Scan | Min | Index
captions: left to right | strict < | 1
pill: ok | focus
step: 1. Scan | Loop left se right chalti hai, kyunki array ka order yahi hai. | focus: 0
step: 2. Min | Update tabhi hota hai jab naya open strictly chhota ho, isliye tie pe purana pick rehta hai. | focus: 1
step: 3. Index | Print open count nahi, index 1 hai, wahi output hai. | focus: 2
:::

Log aksar 0 print kar dete hain kyunki unhe minimum value yaad rehti hai, index nahi. Program value nahi, jagah batata hai. Jis machine ko request deni hai uska index chahiye. Value 0 yeh batati hai kitna khali hai. Index 1 yeh batata hai kahan bhejna hai. Dono ko sentence mein alag rakho: 'the minimum is 0 open jobs, at server index 1.' Output sirf 1 hai, taaki aap index bhool na jao.

Tie ka rule yaad rakho. Agar open array 1, 1, 1 ho, pick 0 rehta hai, kyunki koi later value strictly smaller nahi hai. Yeh deterministic hai, jo lesson ke liye accha hai. Production mein tie pe koi aur rule ho sakta hai, jaise last pick ke baad wala. Aap us rule ko invent karke Swiggy ka mat kehna. Yahan rule code mein hai: strict less-than. Practice mein ek tie array diya gaya hai taaki aap yeh edge chhod na do.

Yeh program un servers mein se index chunta hai jinke open jobs 2, 0, aur 1 hain. Sabse chhota strictly smaller rule se index 1 hai. Output sirf 1 hai, open count 0 nahi. Yeh live connection table nahi hai. Counts ko fresh lesson numbers maana gaya hai. Tie pe pehla index rehta hai, kyunki barabar pe update nahi hota.

```java LeastConn.java run
public class LeastConn {
    public static void main(String[] args) {
        // least connections picks the server with the fewest open jobs
        int[] open = {2, 0, 1};
        int pick = 0;
        for (int i = 1; i < open.length; i++) {
            if (open[i] < open[pick]) pick = i;
        }
        System.out.println(pick);
    }
}
```

**Expected output**

```output
1
```

## 4. Health aur stickiness

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Health aur stickiness
subtitle: Jaise Swiggy mari hui machine ko list se hataate hue dikhaye
nodes: Probe | Fail | Skip
captions: small call | no answer | other servers
pill: ok | focus
step: 1. Probe | Health check chhoti call hai, asli order nahi, isliye yeh sasti honi chahiye. | focus: 0
step: 2. Fail | Agar jawab nahi aata, machine ko choice list se hatao, kyunki woh abhi kaam nahi karegi. | focus: 1
step: 3. Skip | Agli request bachi hui machines pe jaati hai, matlab dead index skip hai. | focus: 2
:::

Algorithm tab hi sahi machine chun sakta hai jab list mein zinda machines hon. Health check ek chhoti request hai jo poochti hai ki machine jawab de rahi hai ya nahi. Jo fail ho, use round robin ke next index se hata do, warna aap uske hisse ki requests ko error mein bhejoge. Jo wapas aa jaye, use list mein lao. Yeh check ka interval is lesson mein fixed nahi hai. Idea yeh hai ki choice ki list aur poori fleet alag ho sakti hain.

### 4.1 Dead machine hatao

:::steps
title: Dead machine hatao
subtitle: Jaise Swiggy aur Dead machine hatao
nodes: Probe | Fail | Skip
captions: small call | no answer | other servers
pill: ok | focus
step: 1. Probe | Health check chhoti call hai, asli order nahi, isliye yeh sasti honi chahiye. | focus: 0
step: 2. Fail | Agar jawab nahi aata, machine ko choice list se hatao, kyunki woh abhi kaam nahi karegi. | focus: 1
step: 3. Skip | Agli request bachi hui machines pe jaati hai, matlab dead index skip hai. | focus: 2
:::

Socho round robin ki teen machines mein se index 1 dead ho. 10 requests ab 0 aur 2 pe bantengi. 5 aur 5, ya 6 aur 4, is baat pe depend karega ki aap dead index ko loop mein skip kaise karte ho. Is chapter ka program dead machine nahi ginta, taaki 4 3 3 wala output saaf rahe. Aap practice mein skip khud karoge. Interview mein bolo: 'I remove unhealthy targets before I apply round robin.' Warna aap healthy count ko full fleet count se milaa doge.

Health check khud load hai. Agar aap har 10 ms pe bhari request bhejo, aapne machines ko check ke naam pe thaka diya. Ek halka path, jaise /health jo sirf process zinda hai yeh bataye, kaafi hai is concept ke liye. Woh path database ki poori table mat gine, warna check hi outage ban jaati hai. Yahan koi Swiggy health URL invent nahi karna. Naam /health ek common pattern hai, unka private route nahi.

### 4.2 Kab sticky theek hai

:::steps
title: Kab sticky theek hai
subtitle: Jaise Swiggy aur Kab sticky theek hai
nodes: Local session | Same machine | Shared store
captions: memory | sticky | any machine
pill: ok | focus
step: 1. Local session | Agar session sirf us machine ki memory mein hai, to agli request wahin chahiye. | focus: 0
step: 2. Same machine | Sticky us user ko usi machine pe rakhta hai, isliye session milta hai. | focus: 1
step: 3. Shared store | Agar session shared store mein hai, sticky ki zarurat nahi, kyunki koi bhi machine padh sakti hai. | focus: 2
:::

Sticky ek algorithm kam aur ek constraint zyada hai. Round robin ke upar aap yeh rule laga dete ho ki user U hamesha server S pe jaaye. Jab tak U active hai, S ka load U ke hisaab se badhta hai, baaki users ke hisaab se nahi. Ek bahut active user ek machine ko garam kar deta hai jabki doosri machines khali dikhti hain. Isliye sticky ko default mat banao. Use tab bolo jab aapke paas local session ho aur aap use shared store pe le jaane ka time nahi rakhte.

Bolne ka order yeh rakho. Pehle balancer kahan baithta hai. Phir round robin, 10 requests, counts 4 3 3, equal size ki assumption. Phir least connections, open 2 0 1, pick index 1, fresh count ki assumption. Phir health check list se dead ko hatata hai. Phir sticky tab, jab session local ho. Phir ruko. Vendor ka naam, packet diagram, aur company ka private QPS is jawab mein nahi aata. Lesson numbers kaafi hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A load balancer chooses one machine for each request. | Load balancer har request ke liye ek machine chunta hai.
line: Round robin on 10 requests and 3 servers prints 4 3 3. | 10 requests aur 3 servers pe round robin 4 3 3 print karta hai.
line: Least connections picks index 1 when the open jobs are 2, 0, and 1. | Open jobs 2, 0, aur 1 hon to least connections index 1 chunta hai.
line: I remove a dead machine before I count the split. | Main split ginne se pehle dead machine hata deta hoon, kyunki warna error bhi count ho jaata hai.
line: Sticky is for a local session, not the default. | Sticky local session ke liye hai, default nahi.
line: These counts are a lesson assumption, not a private traffic split. | Yeh counts lesson assumption hain, koi private traffic split nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Balancer kahan baithta hai.** Is split ko L4 aur L7 ke naam se bhi sunoge. L4 connection dekhta hai, jaise IP aur port, aur bytes ko aage dhakel deta hai. L7 request ka path dekh sakta hai, jaise /orders alag pool pe jaaye aur /menu alag pool pe. Interview mein itna kaafi hai. Aap packet format ya kisi vendor ka model number mat yaad karo. Aap yeh bolo ki choice kis information pe based hai: sirf connection, ya request ka path bhi.
- **2. Round robin.** Paper pe teen khane banao, 0, 1, aur 2. Har request pe agli khane mein ek danda lagao, teesri ke baad wapas pehli pe. Das dande ke baad 4, 3, 3 dikhega. Agar aapko 5, 5, 0 aaye, aapne do servers ko alternate kiya aur teesre ko bhool gaye. Program wahi danda lagata hai, HashMap se nahi, ek int array se. Output mein spaces hain: 4 space 3 space 3. Extra word mat expect karo.
- **3. Least connections.** Dry run seedha hai. pick = 0 se shuru karo, open 2. i = 1 pe open 0 hai, jo 2 se chhota hai, isliye pick = 1. i = 2 pe open 1 hai, jo 0 se chhota nahi hai, isliye pick 1 hi rehta hai. Print 1. Agar aapne 2 print kiya, aapne last index return kar diya, minimum nahi. Agar aapne 0 print kiya, aapne pehli machine ko hamesha jeetne diya. Dono galatiyan loop ki condition bhoolne se aati hain.
- **4. Health aur stickiness.** Socho round robin ki teen machines mein se index 1 dead ho. 10 requests ab 0 aur 2 pe bantengi. 5 aur 5, ya 6 aur 4, is baat pe depend karega ki aap dead index ko loop mein skip kaise karte ho. Is chapter ka program dead machine nahi ginta, taaki 4 3 3 wala output saaf rahe. Aap practice mein skip khud karoge. Interview mein bolo: 'I remove unhealthy targets before I apply round robin.' Warna aap healthy count ko full fleet count se milaa doge.

## Practice Questions

1. 10 requests aur 3 servers pe round robin counts kya hain?

:::answer
**Jawab:** i % 3 se dande lagao, phir teeno khane gin lo.

1. Indexes 0,1,2 repeat hote hain.
2. Server 0 ko 4 requests milti hain, kyunki 10 = 3*3 + 1.
3. Server 1 ko 3 milti hain.
4. Server 2 ko 3 milti hain. Line 4 3 3 hai.

**Edges:** Agar requests 9 hon to 3 3 3. Agar 11 hon to 4 4 3.
:::

2. Open jobs 2, 0, 1 hain. Least connections kaun sa index chunta hai?

:::answer
**Jawab:** Strictly smaller value pe pick update karo, value ko print mat karo.

1. pick 0 se shuru, value 2.
2. Index 1 ki value 0 chhoti hai, pick 1 ho jaata hai.
3. Index 2 ki value 1, 0 se chhoti nahi, pick rehta hai.
4. Output 1 hai.

**Edges:** Agar array 0, 0, 1 ho to pick 0 rehta hai, kyunki doosra 0 strictly smaller nahi hai.
:::

3. Open jobs 1, 1, 1 hon to pick kya hai?

:::answer
**Jawab:** Tie pe pehla index jeetta hai, kyunki update strict less-than pe hai.

1. pick = 0, value 1.
2. Index 1 barabar hai, update nahi.
3. Index 2 bhi barabar hai, update nahi.
4. Jawab 0 hai.

**Edges:** Agar rule <= hota to last index 2 jeetta. Is lesson ka rule < hai.
:::

4. Round robin mein server 1 dead hai. 6 requests ko server 0 aur 2 pe kaise gino, dead ko skip karke?

:::answer
**Jawab:** Sirf zinda indexes ki list banao, phir us list pe round robin chalao.

1. Live list 0, 2 hai.
2. Chhe requests is do-length list pe alternate hongi.
3. Server 0 ko 3, server 2 ko 3.
4. Server 1 ko 0, kyunki woh list mein nahi hai.

**Edges:** Agar aap dead ko skip kiye bina 4 3 3 gino, to aap errors ko bhi requests maan rahe ho.
:::

5. Session local memory mein hai. Kya sticky chahiye?

:::answer
**Jawab:** Haan, warna agli request doosri machine pe session nahi dhundhegi.

1. Session usi process ki memory mein hai.
2. Doosri machine ke paas woh memory nahi hai.
3. Sticky user ko usi machine pe rakhta hai.
4. Jawab haan hai, jab tak session shared store pe na jaaye.

**Edges:** Agar session shared store mein shift ho jaye, sticky hata dena, warna load tedha rahega.
:::

6. 9 requests, 3 servers, round robin. Counts kya hain?

:::answer
**Jawab:** Remainder 0 hai, isliye teeno barabar hain.

1. 9 / 3 = 3 exactly.
2. Koi extra request nahi bachti.
3. Har server ko 3 milte hain.
4. Line 3 3 3 hai.

**Edges:** 10th request aate hi line 4 3 3 ho jaati hai, jo program ka case hai.
:::

## Assignment

RoundRobin ki requests ko 11 kar ke naya count paper pe likho, phir code chala kar milao. LeastConn ka array 3, 1, 1 kar ke pick likho aur tie rule ek line mein samjhao. Neeche likho ki yeh lesson numbers hain, Swiggy ka connection table nahi, aur dead server is program mein shamil nahi hai.

## Q&A

:::qa
Load balancer kya karta hai?
---
Woh client ke ek address ke peeche baith kar har request ke liye ek app machine chunta hai. Woh order ka business kaam nahi karta. Uske bina horizontal machines ka count paper pe rehta hai aur load ek box pe girta hai.

Is chapter mein choice do tarah se hoti hai. Round robin order se deta hai. Least connections sabse kam open jobs wali machine deta hai. Health check dead machine ko list se hataata hai. Yeh Swiggy ka private diagram nahi hai.
:::

:::qa
Round robin aur least connections mein farak kya hai?
---
Round robin agli request agli machine ko deta hai aur busy hone ko nahi dekhta. 10 requests aur 3 servers pe counts 4, 3, 3 hain, agar sab requests same size hon. Yeh sasta aur predictable hai.

Least connections open jobs dekhta hai. Array 2, 0, 1 mein pick index 1 hai. Jab request ki lambai alag ho, yeh fair zyada hai, lekin counts fresh hone chahiye. Barabar open jobs pe is lesson ka rule pehla index rakhta hai.
:::

:::qa
L4 aur L7 ka matlab kya hai, itna hi batao?
---
L4 connection ki information pe choice karta hai, jaise IP aur port, aur bytes aage bhej deta hai. Use path ka pata nahi hota. L7 request ka path dekh sakta hai, isliye /orders aur /menu alag pools pe jaa sakte hain.

Interview mein packet ka header yaad karne ki zarurat nahi. Yeh bolo ki choice kis cheez pe based hai. Vendor ka product name mat jodo. Yahan koi company ka asli balancer model claim nahi hai.
:::

:::qa
Health check kyun chahiye?
---
Algorithm list ke indexes pe chalta hai. Agar list mein dead machine hai, uske hisse ki requests error banengi. Check ek chhoti call hai jo yeh poochti hai ki process jawab de raha hai ya nahi. Fail pe us index ko skip karo.

Check khud bhari nahi honi chahiye, warna check hi load ban jaati hai. /health jaisa halka path concept ke liye kaafi hai. Yeh kisi company ka private URL nahi hai. Program 4 3 3 tabhi dikhata hai jab teeno servers choice list mein hon.
:::

:::qa
Sticky session kab use karoge?
---
Jab session sirf us machine ki local memory mein ho, agli request ko wahi jaana chahiye, warna user ko session nahi milega. Sticky yeh constraint hai ki user U server S pe rahe.

Jab session shared store mein ho, sticky ki zarurat nahi. Woh load ko tedha karta hai, kyunki ek active user ek machine bhar deta hai. Default round robin rakho, sticky ko exception bolo. Company ka session design invent mat karo.
:::

:::qa
Kya 4 3 3 Swiggy ka measured split hai?
---
Nahi. Yeh 10 requests aur 3 servers ki lesson assumption hai, taaki modulo haath se ho sake. Ek system jaise Swiggy kai machines pe orders baant sakta hai, yeh idea hai. Unka asal request mix, server count, ya balancer product is number mein nahi hai.

Aap yahi disclaimer interview mein do. Chhota number isliye hai taaki aap 4, 3, 3 khud gin sako. Bada secret QPS bolna is sawal ko strong nahi banata, kyunki source phir bhi assumption hi hai.
:::


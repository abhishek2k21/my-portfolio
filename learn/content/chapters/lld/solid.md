---
title: "SOLID ke paanch letters"
slug: solid
section: lld
description: "S single responsibility hai, O open closed hai, L Liskov hai, I interface segregation hai, aur D dependency inversion hai."
tags: [solid, single-responsibility, dependency-inversion]
---

## Introduction

SOLID paanch rules ka naam hai, aur har letter ka matlab alag hai. S single responsibility hai: ek class ka ek reason to change. O open closed hai: naya behaviour extend se aaye, purani class roz edit na ho. L Liskov substitution hai: child wahan baith sake jahan parent baithta tha, bina surprise ke. I interface segregation hai: mota interface mat banao, chhote contracts alag rakho. D dependency inversion hai: high-level class concrete new pe atki na rahe, woh abstraction maange. Yeh Razorpay ka private charge flow nahi hai. Numbers lesson ke hain, jaise amount 100 aur order-12.

Is chapter ka dry run do programs mein hai. ReceiptSplit zero ko reject karta hai aur 100 ko order-12 ki receipt pe bhejta hai. CheckoutPort card 100 aur wallet 100 print karta hai, aur CheckoutDesk ke andar new CardLane nahi likha. Edge har letter pe alag hai. Do jobs ek class mein hon to mail ka bug total ko tod sakta hai. Har naye type pe if badhana O todta hai. Child jo negative fare de, L todta hai. Mota interface print-only class ko khali pay karne pe majboor karta hai. Concrete new test ko fake dene nahi deta.

## 1. S: ek reason

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: S: ek reason
subtitle: Jaise Razorpay check alag aur receipt alag dikhaye
nodes: Amount | Gate | Line
captions: 0 or 100 | reject or ok | order-12
pill: ok | focus
step: 1. Amount | Pehle amount 0 hai, phir 100. | focus: 0
step: 2. Gate | 0 reject hota hai aur 100 ok hota hai. | focus: 1
step: 3. Line | ok ke saath order-12 100 print hota hai. | focus: 2
:::

S ka matlab single responsibility hai, yaani ek class ek wajah se badle. AmountGate sirf yeh poochta hai ki amount zero se bada hai ya nahi. ReceiptLine sirf naam aur amount ki line banati hai. order-12 aur 100 is lesson ke numbers hain. Yeh Razorpay ke kisi live receipt ka format nahi hai. Agar dono kaam ek class mein hon to receipt ke layout ka change amount ke rule ko bhi chhed sakta hai. Isliye hum unhe alag rakhte hain, chahe file chhoti lage.

### 1.1 Check aur receipt

:::steps
title: Check aur receipt
subtitle: Jaise Razorpay aur Check aur receipt
nodes: Amount | Gate | Line
captions: 0 or 100 | reject or ok | order-12
pill: ok | focus
step: 1. Amount | Pehle amount 0 hai, phir 100. | focus: 0
step: 2. Gate | 0 reject hota hai aur 100 ok hota hai. | focus: 1
step: 3. Line | ok ke saath order-12 100 print hota hai. | focus: 2
:::

ReceiptSplit ka dry run do lines hai. check(0) reject return karta hai, kyunki amount zero se bada nahi hai. check(100) ok return karta hai, aur ReceiptLine order-12 100 banati hai. Program pehle reject print karta hai, phir ok order-12 100. Gate ko receipt ke shabd nahi pata. Receipt ko yeh nahi pata ki zero illegal hai. Edge yeh hai ki koi dono ko ek method mein jod de: validate and print. Phir layout badalte waqt comparison hat sakta hai, aur zero bhi receipt pe chhap jayega.

Reason to change alag se bolo. Amount rule tab badlega jab business zero ko allow kare. Receipt tab badlegi jab order id ka format badle. Yeh do alag reasons hain, isliye do classes hain. Dry run ke numbers 0 aur 100 in reasons ko chhote rakhte hain. Edge ka doosra roop mail hai. Agar yahi class email bhi bheje to teesra reason aa jayega: subject line. Interview mein S ko teen kaamon ki list se mat samjhao. Do kaam dikhao jo ek bug mein ek saath toot-te hain, phir unhe alag karo.

Yeh program zero ko reject karta hai aur 100 ko order-12 ki receipt pe bhejta hai.

```java ReceiptSplit.java run
class AmountGate {
    String check(int amount) {
        if (amount <= 0) {
            return "reject";
        }
        return "ok";
    }
}

class ReceiptLine {
    String line(String name, int amount) {
        return name + " " + amount;
    }
}

public class ReceiptSplit {
    public static void main(String[] args) {
        // One class checks the amount. Another class prints the receipt line.
        AmountGate gate = new AmountGate();
        ReceiptLine receipt = new ReceiptLine();
        System.out.println(gate.check(0));
        System.out.println(gate.check(100) + " " + receipt.line("order-12", 100));
    }
}
```

**Expected output**

```output
reject
ok order-12 100
```

### 1.2 Ek bug, ek class

:::steps
title: Ek bug, ek class
subtitle: Jaise Razorpay aur Ek bug, ek class
nodes: Bug | Owner | Other
captions: zero printed | gate | receipt safe
pill: ok | focus
step: 1. Bug | Zero receipt pe chhap gaya. | focus: 0
step: 2. Owner | Bug AmountGate ka hai, layout ka nahi. | focus: 1
step: 3. Other | ReceiptLine ko mat chhedo. | focus: 2
:::

Socho bug yeh hai ki amount 0 ki receipt nikal gayi. Sahi owner AmountGate hai, kyunki wahi reject karta hai. ReceiptLine ko is bug mein edit nahi karna chahiye, warna layout bigad sakta hai jo pehle theek tha. Dry run sahi code mein reject pe ruk jata hai aur order-12 100 tabhi banta hai jab ok aaye. Edge yeh hai ki log file chhoti rakhne ke liye dono classes jod dete hain. Chhoti file ka matlab sahi design nahi hota. Chhoti responsibility hoti hai.

Test bhi isi split se seedha hota hai. AmountGate ke test mein sirf reject aur ok hain. ReceiptLine ke test mein sirf order-12 100 jaisi line hai. Dry run ko test ka expected samajh sakte ho. Edge tab aata hai jab ek test dono expect kare: zero reject bhi ho aur line ka font bhi sahi ho. Fail hone pe pata nahi chalega kaun sa reason toota. S test ko bhi ek sawal tak rakhta hai. Razorpay jaisi payment app mein yeh idea roz kaam aata hai, lekin yahan ka amount 100 lesson ka hai.

## 2. O: extend, edit nahi

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: O: extend, edit nahi
subtitle: Jaise Razorpay naya lane bina desk edit kiye dikhaye
nodes: Desk | Port | Lane
captions: charge | interface | card or wallet
pill: ok | focus
step: 1. Desk | Desk sirf port.pay(100) call karta hai. | focus: 0
step: 2. Port | PayPort contract hai, concrete class nahi. | focus: 1
step: 3. Lane | Card aur wallet alag classes hain. | focus: 2
:::

O ka matlab open closed hai. Open for extension: naya payment lane nayi class ho. Closed for modification: CheckoutDesk ka charge method har lane pe edit na ho. Card 100 aur wallet 100 dono PayPort se aate hain. Yeh Razorpay ka live routing nahi hai. Agar desk ke andar if type card, if type wallet likha ho to teesra type aate hi woh if badlega. Wahi O ka tootna hai. Extension ka matlab naya class aur purana method jo interface ko call kare.

### 2.1 Nayi class

:::steps
title: Nayi class
subtitle: Jaise Razorpay aur Nayi class
nodes: Desk | Port | Lane
captions: charge | interface | card or wallet
pill: ok | focus
step: 1. Desk | Desk sirf port.pay(100) call karta hai. | focus: 0
step: 2. Port | PayPort contract hai, concrete class nahi. | focus: 1
step: 3. Lane | Card aur wallet alag classes hain. | focus: 2
:::

Dry run O ko chhota dikhata hai. CheckoutDesk ko CardLane do to charge(100) card 100 return karta hai. Wahi desk WalletLane se wallet 100 return karta hai. Desk ka source dono calls mein same hai. Naya lane, jaise UpiLane, tab O manega jab woh PayPort implement kare aur desk ko edit na karna pade. Edge purana switch hai. type.equals card wala if har naye product pe badhta hai, aur ek din wallet ki line card ke block mein chali jati hai. 100 dono pe same hai taaki farq text mein dikhe, amount mein nahi.

Open closed ka matlab yeh nahi ki purani class kabhi edit na ho. Bug fix edit hai. O naye type ke liye edit ko rokta hai. Dry run mein card 100 aur wallet 100 bug fix nahi, extension hain. Edge yeh hai ki log O ka naam lekar copy-paste class bana dete hain jo 90 percent same ho. Agar farq sirf ek shabd card ya wallet hai to strategy ya chhota subclass kaafi hai. Bees classes jinka body same ho, extension nahi, duplication hai. Interview mein ek naya type batao jo purani file ko nahi chhedta.

### 2.2 Switch ka khatra

:::steps
title: Switch ka khatra
subtitle: Jaise Razorpay aur Switch ka khatra
nodes: Type | If | Miss
captions: string | grows | wrong arm
pill: ok | focus
step: 1. Type | String card ya wallet aati hai. | focus: 0
step: 2. If | Har type ka apna if hota hai. | focus: 1
step: 3. Miss | Naya type purane if mein gir sakta hai. | focus: 2
:::

Switch wala dry run galat design dikhane ke liye hai. Input string wallet hai. Pehla if card check karta hai aur fail hota hai. Doosra if wallet check karta hai aur wallet 100 return karta hai. Yeh kaam karta hai, lekin teesra type upi aate hi teesra if chahiye, aur woh if CheckoutDesk ke andar hai. O toot gaya kyunki purani class badli. Edge default arm hai. Agar default card 100 return kare to upi bhi card ban jayega, aur customer ko galat lane dikhega.

String type ka aur ek edge spelling hai. wallet aur Wallet alag honge agar equals case sensitive ho. Dry run mein hum concrete classes use karte hain, string nahi, isliye spelling ka bug interface pe compile time pe pakda ja sakta hai. Galat string runtime pe default mein girti hai. Interview mein bolo: O ka proof yeh hai ki naya lane add karte waqt git diff mein CheckoutDesk ki charge method nahi khulti. Agar woh method har release mein badle, O abhi tak nahi lag raha.

## 3. L: bina surprise

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: L: bina surprise
subtitle: Jaise Razorpay child jo parent ka result na tode dikhaye
nodes: Parent | Child | Total
captions: 30 | minus 5 | broken sum
pill: ok | focus
step: 1. Parent | Parent fare 30 hai, zero se bada. | focus: 0
step: 2. Child | FreeRide -5 return karta hai. | focus: 1
step: 3. Total | 30 aur -5 ka sum 25 ban kar rule todta hai. | focus: 2
:::

L ka matlab Liskov substitution hai. Jahan parent chal sakta hai, child bhi chal sake, aur caller ka rule na toote. Parent fare kabhi negative nahi hota. Bike 30 deta hai, cab 88 deta hai, dono zero se bade hain. FreeRide jo -5 return kare, caller ke total ko ghata dega. Yeh surprise hai, isliye L toot-ta hai. Yeh Razorpay ka refund rule nahi hai. Lesson ka assumption yeh hai ki fare add hone ke liye zero ya positive hona chahiye.

### 3.1 Negative fare

:::steps
title: Negative fare
subtitle: Jaise Razorpay aur Negative fare
nodes: Parent | Child | Total
captions: 30 | minus 5 | broken sum
pill: ok | focus
step: 1. Parent | Parent fare 30 hai, zero se bada. | focus: 0
step: 2. Child | FreeRide -5 return karta hai. | focus: 1
step: 3. Total | 30 aur -5 ka sum 25 ban kar rule todta hai. | focus: 2
:::

Dry run caller ke hisaab se socho. Caller do fares jodta hai aur expect karta hai ki sum kam se kam pehli fare jitni ho. Parent 30 aur doosra parent 88, sum 118, jo theek hai. Ab doosri jagah FreeRide -5 de deta hai. 30 plus -5 = 25, jo 30 se chhota hai. Caller ka rule toot gaya bina caller ke code ke badle. Edge yahi substitution hai. Child parent ki jagah tabhi baith sakta hai jab woh yeh inequality na tode. Free trip chahiye to 0 return karo, negative nahi.

Exception bhi surprise hai. Parent fare() kabhi throw nahi karta. Child jo fare() mein crash throw kare, caller ke try ke bina gir jayega. Dry run ke happy numbers 30 aur 88 throw nahi karte. Edge yeh hai ki unsupported operation ka exception L ko todta hai jab parent ne woh method promise kiya ho. Method hatao, interface se, usse better hai throw karna. Interview mein L ko inheritance ke synonym mat bolo. Ek parent promise bolo, phir ek child dikhao jo woh promise todta hai, jaise -5.

### 3.2 Promise likho

:::steps
title: Promise likho
subtitle: Jaise Razorpay aur Promise likho
nodes: Promise | Hold | Break
captions: fare >= 0 | 30 and 88 | -5
pill: ok | focus
step: 1. Promise | Fare zero se chhoti nahi hogi. | focus: 0
step: 2. Hold | 30 aur 88 promise rakhte hain. | focus: 1
step: 3. Break | -5 promise todta hai. | focus: 2
:::

L tab clear hota hai jab promise ek line mein likha ho. Yahan promise yeh hai: fare() >= 0. 30 promise rakhta hai. 88 promise rakhta hai. -5 todta hai. Dry run ko is line ke saath bolo, warna L ek slogan reh jata hai. Edge zero ka hai. 0 free trip ho sakta hai aur sum ko nahi ghatata, isliye 0 allow hai agar promise >= 0 hai. Agar promise > 0 hota to 0 bhi todta. Shabd kam se kam aur se zyada alag hain. Unhe code se pehle likho.

Precondition ko tight mat karo child mein. Parent fare har non-negative kilometre pe chalti hai, 0 km pe bhi base fee de sakti hai. Child jo 0 km pe throw kare, parent se zyada maang raha hai. Dry run: 0 km pe bike 10 + 5*0 = 10, jo >= 0 hai. Edge yahi throw hai. Liskov kehte hain child precondition ko relax kar sakta hai, tighten nahi. Interview mein poora theorem mat ratna. Ek example kaafi hai: 0 km parent pe chal jata hai aur child pe gir jata hai.

## 4. I aur D

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: I aur D
subtitle: Jaise Razorpay chhota interface aur bahar se diya hua port dikhaye
nodes: Fat | Print | Empty
captions: pay and print | only print | fake pay
pill: ok | focus
step: 1. Fat | Ek interface pay aur print dono rakhta hai. | focus: 0
step: 2. Print | Receipt class sirf print karna chahti hai. | focus: 1
step: 3. Empty | Khali pay jhoot bolta hai ki pay ho gaya. | focus: 2
:::

I interface segregation hai: ek interface mein pay aur print dono mat daalo. Print-only class ko khali pay likhna padega, jo jhoot hai. D dependency inversion hai: CheckoutDesk PayPort maange, andar new CardLane na likhe. Program card 100 aur wallet 100 dikhata hai. Yeh Razorpay ka SDK nahi hai. Edge I ka hai fat interface. Edge D ka hai constructor ke bajaye method ke andar new. Dono letters ek hi checkout story pe baithe hain, taaki aap alag alag posters na ratna pado.

### 4.1 Mota interface

:::steps
title: Mota interface
subtitle: Jaise Razorpay aur Mota interface
nodes: Fat | Print | Empty
captions: pay and print | only print | fake pay
pill: ok | focus
step: 1. Fat | Ek interface pay aur print dono rakhta hai. | focus: 0
step: 2. Print | Receipt class sirf print karna chahti hai. | focus: 1
step: 3. Empty | Khali pay jhoot bolta hai ki pay ho gaya. | focus: 2
:::

Dry run socho: ReceiptLine ko sirf order-12 100 print karna hai. Pay karna uska kaam nahi. Agar interface CheckoutAll mein pay(int) aur print() dono hon to ReceiptLine ko pay bhi likhna padega. Woh khali method ok return kar dega, aur caller samjhega payment ho gayi. Edge yahi jhoot hai. I kehta hai do interface banao: PayPort aur PrintLine. Receipt sirf PrintLine implement kare. 100 wala charge PayPort pe rahe, receipt pe nahi.

Chhote interface ka matlab ek method ka interface hi ho, yeh zaroori nahi. Do methods tab ek saath reh sakte hain jab har implementer dono karta ho. CardLane pay karta hai aur shayad reference id bhi de. Woh theek hai. Dry run card 100 sirf pay dikhata hai. Edge tab aata hai jab aap future methods pehle se interface mein daal do, jaise refund, aur har lane ko khali refund dena pade. Jo method aaj koi nahi call karta, use contract mein mat rakho. I aaj ke callers se banta hai.

### 4.2 Port bahar se

:::steps
title: Port bahar se
subtitle: Jaise Razorpay aur Port bahar se
nodes: Ask | Pass | Charge
captions: PayPort | card or wallet | 100
pill: ok | focus
step: 1. Ask | Constructor PayPort maangta hai. | focus: 0
step: 2. Pass | Caller CardLane ya WalletLane deta hai. | focus: 1
step: 3. Charge | charge(100) usi port ko call karta hai. | focus: 2
:::

CheckoutPort program D ka dry run hai. CheckoutDesk constructor PayPort leta hai. new CheckoutDesk(new CardLane()).charge(100) card 100 print karta hai. new CheckoutDesk(new WalletLane()).charge(100) wallet 100 print karta hai. Desk ke method ke andar new nahi hai. Edge ulta design hai: charge() ke andar hamesha new CardLane(). Phir wallet dena ho to method edit karna padega, jo O bhi todta hai aur test ko fake port dene nahi deta. D aur O yahan ek hi galti se toot-te hain.

Test ka dry run alag class se socho. FakePort.pay(100) fake 100 return kare. CheckoutDesk us fake se charge kare aur aap assert karo ki result fake 100 hai. Network nahi khulti. Edge yeh hai ki fake bhi PayPort ka jhoot bol sakta hai, jaise hamesha ok, aur amount ignore kar de. Test ko amount 100 string mein dikhna chahiye, warna aap galat port se bhi green ho jaoge. D injection deta hai. Sahi fake assert ko amount se baandhta hai. Yeh Razorpay ka test suite nahi hai, lesson ka chhota port hai.

Yeh program desk ko PayPort deta hai. Card aur wallet dono 100 charge karte hain.

```java CheckoutPort.java run
interface PayPort {
    String pay(int amount);
}

class CardLane implements PayPort {
    public String pay(int amount) {
        return "card " + amount;
    }
}

class WalletLane implements PayPort {
    public String pay(int amount) {
        return "wallet " + amount;
    }
}

class CheckoutDesk {
    private final PayPort port;

    CheckoutDesk(PayPort port) {
        this.port = port;
    }

    String charge(int amount) {
        return port.pay(amount);
    }
}

public class CheckoutPort {
    public static void main(String[] args) {
        // The desk depends on PayPort. The concrete lane is passed in.
        System.out.println(new CheckoutDesk(new CardLane()).charge(100));
        System.out.println(new CheckoutDesk(new WalletLane()).charge(100));
    }
}
```

**Expected output**

```output
card 100
wallet 100
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: S means one class and one reason to change. | S ek class, ek reason.
line: Zero is rejected, and 100 becomes the line order-12 100. | Zero reject, 100 receipt pe.
line: O means a new lane is a new class, not a new if. | Naya lane nayi class hai, naya if nahi.
line: A child fare of -5 breaks the promise that fare stays at least zero. | -5 promise todta hai.
line: A fat interface forces an empty pay on a class that only prints. | Mota interface khali pay likhwata hai.
line: The desk asks for a PayPort and does not construct the lane itself. | Desk port maangta hai, new andar nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. S: ek reason.** ReceiptSplit ka dry run do lines hai. check(0) reject return karta hai, kyunki amount zero se bada nahi hai. check(100) ok return karta hai, aur ReceiptLine order-12 100 banati hai. Program pehle reject print karta hai, phir ok order-12 100. Gate ko receipt ke shabd nahi pata. Receipt ko yeh nahi pata ki zero illegal hai. Edge yeh hai ki koi dono ko ek method mein jod de: validate and print. Phir layout badalte waqt comparison hat sakta hai, aur zero bhi receipt pe chhap jayega.
- **2. O: extend, edit nahi.** Dry run O ko chhota dikhata hai. CheckoutDesk ko CardLane do to charge(100) card 100 return karta hai. Wahi desk WalletLane se wallet 100 return karta hai. Desk ka source dono calls mein same hai. Naya lane, jaise UpiLane, tab O manega jab woh PayPort implement kare aur desk ko edit na karna pade. Edge purana switch hai. type.equals card wala if har naye product pe badhta hai, aur ek din wallet ki line card ke block mein chali jati hai. 100 dono pe same hai taaki farq text mein dikhe, amount mein nahi.
- **3. L: bina surprise.** Dry run caller ke hisaab se socho. Caller do fares jodta hai aur expect karta hai ki sum kam se kam pehli fare jitni ho. Parent 30 aur doosra parent 88, sum 118, jo theek hai. Ab doosri jagah FreeRide -5 de deta hai. 30 plus -5 = 25, jo 30 se chhota hai. Caller ka rule toot gaya bina caller ke code ke badle. Edge yahi substitution hai. Child parent ki jagah tabhi baith sakta hai jab woh yeh inequality na tode. Free trip chahiye to 0 return karo, negative nahi.
- **4. I aur D.** Dry run socho: ReceiptLine ko sirf order-12 100 print karna hai. Pay karna uska kaam nahi. Agar interface CheckoutAll mein pay(int) aur print() dono hon to ReceiptLine ko pay bhi likhna padega. Woh khali method ok return kar dega, aur caller samjhega payment ho gayi. Edge yahi jhoot hai. I kehta hai do interface banao: PayPort aur PrintLine. Receipt sirf PrintLine implement kare. 100 wala charge PayPort pe rahe, receipt pe nahi.

## Practice Questions

1. Amount 0 aur 100 pe gate kya karta hai?

:::answer
**Jawab:** 0 reject hota hai. 100 ok hota hai aur receipt order-12 100 ban sakti hai.

1. 0 ko gate mein do.
2. reject likho.
3. 100 ko gate mein do.
4. ok order-12 100 likho.

**Edges:** Validate aur print ek method mein hon to zero bhi chhap sakta hai.
:::

2. S ka reason to change kya hota hai?

:::answer
**Jawab:** Ek class ek wajah se badle. Amount rule aur receipt layout do wajah hain.

1. Amount rule ka reason likho.
2. Layout ka reason alag likho.
3. Mail ko teesra reason mat jodna isi class mein.
4. Bug ka owner ek class rakho.

**Edges:** Chhoti file ke liye do reasons jod doge to bug dono ko todega.
:::

3. Wallet lane add karte waqt desk kyun nahi badalta?

:::answer
**Jawab:** Kyunki desk PayPort ko call karta hai. WalletLane naya class hai.

1. Desk charge(100) rakho.
2. CardLane se card 100 lo.
3. WalletLane se wallet 100 lo.
4. Desk ka source same dikhao.

**Edges:** String switch ka default upi ko card bana sakta hai.
:::

4. FreeRide -5 L kyun todta hai?

:::answer
**Jawab:** Parent fare negative nahi hoti. 30 plus -5 sum ko 25 kar deta hai.

1. Promise likho: fare >= 0.
2. 30 aur 88 ko pass rakho.
3. -5 ko fail rakho.
4. Free trip ke liye 0 use karo.

**Edges:** Child 0 km pe throw kare to precondition tight ho gayi.
:::

5. Fat interface receipt ko kya karne pe majboor karta hai?

:::answer
**Jawab:** Khali pay likhne pe. Caller use payment samajh sakta hai.

1. pay aur print ko alag karo.
2. Receipt sirf print kare.
3. order-12 100 print rakho.
4. Khali pay hatao.

**Edges:** Future refund method har lane pe khali pad jayega.
:::

6. D ka proof is program mein kya hai?

:::answer
**Jawab:** Constructor port leta hai. charge ke andar new CardLane nahi hai.

1. Card se card 100 chalao.
2. Wallet se wallet 100 chalao.
3. Desk ka method same rakho.
4. Fake 100 se test socho.

**Edges:** Method ke andar new ho to fake port pass nahi hoga.
:::

## Assignment

Do classes likho: AmountGate aur ReceiptLine. Gate 0 pe reject aur 100 pe ok de. Receipt order-12 aur 100 se ek line banaye. Phir CheckoutDesk likho jo PayPort le aur charge(100) kare. Card aur wallet alag classes hon. Desk ke andar new mat likho. Keyboard se mat padho. Public class ka naam file jaisa rakho. Yeh Razorpay ka live code nahi hai.

## Q&A

:::qa
SOLID ka S kya hai?
---
S single responsibility hai. Ek class ka ek reason to change hona chahiye. AmountGate zero ko reject karta hai. ReceiptLine order-12 100 print karti hai. Layout badalne se comparison nahi tutna chahiye.

Agar dono ek class mein hon to ek bug dono ko chhedta hai. Chhoti file iska ilaj nahi hai. Yeh Razorpay ka private design nahi hai.
:::

:::qa
Open closed ka matlab kya hai?
---
O open for extension aur closed for modification hai. Naya lane nayi class hai. CheckoutDesk ka charge method card aur wallet dono ke liye same rehta hai, aur 100 charge hota hai.

Bug fix ke liye edit allowed hai. Naye type ke liye if badhana O todta hai. Default arm upi ko card bana sakta hai, yeh edge bolo.
:::

:::qa
Liskov ko ek example se kaise samjhaoge?
---
Parent fare negative nahi hoti. 30 aur 88 promise rakhte hain. FreeRide -5 caller ka sum 30 se 25 kar deta hai, bina caller ko badle. Yahi surprise L todta hai.

Free trip 0 hona chahiye. Child jo 0 km pe throw kare, precondition tight kar raha hai. Theorem ratne se better yeh numbers hain.
:::

:::qa
Interface segregation kyun chahiye?
---
I ka matlab hai mota interface mat banao. pay aur print ek saath hon to receipt class ko khali pay likhna padta hai. Woh khali pay caller ko jhoot bol sakti hai ki 100 charge ho gaya.

Do contracts rakho. Jo method aaj koi call nahi karta, jaise future refund, use abhi interface pe mat rakho.
:::

:::qa
Dependency inversion checkout mein kahan dikhta hai?
---
D ka matlab hai high-level class abstraction maange. CheckoutDesk constructor PayPort leta hai. CardLane charge pe card 100 deta hai aur WalletLane wallet 100. Desk ke andar new nahi hai.

Agar charge() khud new CardLane kare to test fake nahi bhej sakta. Injection aur ek honest fake, jaise fake 100, D ka proof hai.
:::

:::qa
Paanch definitions ratna kaafi kyun nahi?
---
Kyunki interviewer ek code change maangta hai. Aap amount 0 ka reject, order-12 100 ki line, card 100 aur wallet 100, aur -5 wali surprise dikha sakte ho. Letters un examples pe latke hain.

Poster yaad ho aur example na ho to jawab adhoora lagega. Ek checkout story pe S, O, L, I, aur D ko alag lines mein bolo.
:::


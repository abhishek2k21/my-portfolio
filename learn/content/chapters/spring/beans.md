---
title: "Bean scope aur lifecycle"
slug: beans
section: spring
description: "Bean ka scope aur lifecycle order 12 aur amount 100 se samjho, kyunki ek shared object aur ek naya object alag behave karte hain."
tags: [bean, scope, lifecycle]
---

## Introduction

Bean scope aur lifecycle woh rule hai jo backend interview mein zor se bolna chahiye. Bean scope batata hai kitne object banenge, aur lifecycle batati hai object construct hone ke baad use kab hoga aur close kab hoga. Ek tasveer jo madad karti hai: ek cashier poore din counter pe rehta hai, aur har parcel ke liye naya packet liya jata hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Singleton scope, Prototype aur request, Lifecycle callbacks, Banane ka order. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: shared bean pe mutable counter ho to do request ek doosre ka count badal deti hain. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Singleton scope

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Singleton scope
subtitle: Jaise Zomato order 12 wahi shared bean dekhe dikhaye
nodes: Ask | Same | Count
captions: first call | same object | hits grow
pill: ok | focus
step: 1. Ask | Order 12 aur amount 100 is node Ask pe rakho. Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. | focus: 0
step: 2. Same | Ab Same pe jao aur sample chalao. Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Singleton scope ka matlab hai container us type ka ek hi object banata hai aur har maang pe wahi object deta hai. Execution chhoti hai: order 12, amount 100. Order 12 pehli baar counter 1 karta hai, doosri call amount 100 ke baad counter 2 dikhati hai, kyunki object wahi hai. Uske baad Singleton scope woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Agar singleton pe list ya counter mutate ho, to doosri request purana data dekh leti hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Singleton scope kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Ek shared instance

:::steps
title: Ek shared instance
subtitle: Jaise Zomato aur Ek shared instance
nodes: Ask | Same | Count
captions: first call | same object | hits grow
pill: ok | focus
step: 1. Ask | Order 12 aur amount 100 is node Ask pe rakho. Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. | focus: 0
step: 2. Same | Ab Same pe jao aur sample chalao. Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi. | focus: 2
:::

Ek shared instance ka matlab yeh hai. Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Ek shared instance poora nahi hota.

Yeh program Ek shared instance ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java ScopeShare.java run
public class ScopeShare {
    static class Hits {
        int n;
        int next() { n += 1; return n; }
    }
    public static void main(String[] args) {
        // concept-model singleton shares one object, a new object starts again at 1
        Hits shared = new Hits();
        int a = shared.next();
        int b = shared.next();
        Hits fresh = new Hits();
        int c = fresh.next();
        System.out.println("shared " + a + " " + b + " fresh " + c + " order 12");
    }
}
```

**Expected output**

```output
shared 1 2 fresh 1 order 12
```

### 1.2 Mutable singleton

:::steps
title: Mutable singleton
subtitle: Jaise Zomato aur Mutable singleton
nodes: State | Request | Leak
captions: field changes | next caller | stale data
pill: ok | focus
step: 1. State | Order 12 aur amount 100 is node State pe rakho. Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai. | focus: 0
step: 2. Request | Ab Request pe jao aur sample chalao. Order 12 amount 100 set kar de shared field pe, to agla order wahi 100 padh sakta hai bhale uska amount alag ho. | focus: 1
step: 3. Leak | Akhiri node Leak pe boundary check karo. Isliye request ka data method ke local variable mein rakho, singleton field mein nahi, jab tak woh data sach mein global na ho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 set kar de shared field pe, to agla order wahi 100 padh sakta hai bhale uska amount alag ho. Is walk ka naam Mutable singleton hai. Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Isliye request ka data method ke local variable mein rakho, singleton field mein nahi, jab tak woh data sach mein global na ho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Mutable singleton ko edge ke bina chhodna nahi chahiye.

## 2. Prototype aur request

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Prototype aur request
subtitle: Jaise Zomato order 12 ko naya object mile dikhaye
nodes: Lookup | New | Again
captions: ask once | fresh object | ask again
pill: ok | focus
step: 1. Lookup | Order 12 aur amount 100 is node Lookup pe rakho. Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. | focus: 0
step: 2. New | Ab New pe jao aur sample chalao. Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai. | focus: 2
:::

Ek hi order ki kahani rakho. Prototype har lookup pe naya object deta hai, aur request scope ek HTTP request ke dauran ek object rakhta hai. Hisaab ya status check zor se bolo. Order 12 ke do lookup do alag object dete hain, dono amount 100 se apna hisaab alag rakhte hain. Amount 100 wala yeh concrete line hi Prototype aur request padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Request scope ko web request ke bahar maangoge to container ke paas current request nahi hogi. Phir success sample dobara bolo: order 12, amount 100, naam Prototype aur request. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Prototype lookup

:::steps
title: Prototype lookup
subtitle: Jaise Zomato aur Prototype lookup
nodes: Lookup | New | Again
captions: ask once | fresh object | ask again
pill: ok | focus
step: 1. Lookup | Order 12 aur amount 100 is node Lookup pe rakho. Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. | focus: 0
step: 2. New | Ab New pe jao aur sample chalao. Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. Safe walk mein order 12 aur amount 100 hai. Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai. Yahi Prototype lookup hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai. Amount 100 ko Prototype lookup ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Request scope

:::steps
title: Request scope
subtitle: Jaise Zomato aur Request scope
nodes: Request | Bean | End
captions: one http call | one object | then gone
pill: ok | focus
step: 1. Request | Order 12 aur amount 100 is node Request pe rakho. Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane. | focus: 0
step: 2. Bean | Ab Bean pe jao aur sample chalao. Order 12 ki request amount 100 ko usi bean pe rakhti hai jab tak response na chala jaye. | focus: 1
step: 3. End | Akhiri node End pe boundary check karo. Background thread pe request scope maangna fail hota hai, kyunki us thread pe current request bind nahi hoti. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki request amount 100 ko usi bean pe rakhti hai jab tak response na chala jaye. Right side pe naam Request scope likho. Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Background thread pe request scope maangna fail hota hai, kyunki us thread pe current request bind nahi hoti. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Request scope samjha rahe ho.

## 3. Lifecycle callbacks

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Lifecycle callbacks
subtitle: Jaise Zomato order 12 construct use close dekhe dikhaye
nodes: Construct | Ready | Use
captions: object born | callback | amount 100
pill: ok | focus
step: 1. Construct | Order 12 aur amount 100 is node Construct pe rakho. Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. | focus: 0
step: 2. Ready | Ab Ready pe jao aur sample chalao. Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai. | focus: 1
step: 3. Use | Akhiri node Use pe boundary check karo. Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ke bean pe log construct, phir use 100, phir close kehta hai. Is walk ka naam Lifecycle callbacks hai. Lifecycle teen bade stop hain: construct, use, aur close. Close pe resource chhodna hota hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Agar close method exception pe skip ho jaye, to connection pool leak karta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Lifecycle callbacks ko edge ke bina chhodna nahi chahiye.

### 3.1 Construct phir use

:::steps
title: Construct phir use
subtitle: Jaise Zomato aur Construct phir use
nodes: Construct | Ready | Use
captions: object born | callback | amount 100
pill: ok | focus
step: 1. Construct | Order 12 aur amount 100 is node Construct pe rakho. Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. | focus: 0
step: 2. Ready | Ab Ready pe jao aur sample chalao. Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai. | focus: 1
step: 3. Use | Akhiri node Use pe boundary check karo. Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga. | focus: 2
:::

Reviewer poochta hai ki Construct phir use ek request pe kya badalta hai. Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Construct phir use ka happy path hai. Phir yeh break lagao: Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga. Dono check boli hui answer mein hone chahiye.

### 3.2 Close pe resource

:::steps
title: Close pe resource
subtitle: Jaise Zomato aur Close pe resource
nodes: Use | Close | Free
captions: work done | callback | resource gone
pill: ok | focus
step: 1. Use | Order 12 aur amount 100 is node Use pe rakho. Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye. | focus: 0
step: 2. Close | Ab Close pe jao aur sample chalao. Order 12 amount 100 use hone ke baad log mein close aata hai, iska matlab resource wapas ho chuka hai. | focus: 1
step: 3. Free | Akhiri node Free pe boundary check karo. Sirf object ko null kar dena close nahi hai. Pool tab tak connection rakhega jab tak close call na ho. | focus: 2
:::

Rule ko ek baar chala kar seekho. Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 use hone ke baad log mein close aata hai, iska matlab resource wapas ho chuka hai. Uske baad Close pe resource woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Sirf object ko null kar dena close nahi hai. Pool tab tak connection rakhega jab tak close call na ho. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Close pe resource kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program Close pe resource ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java LifeCycleLog.java run
public class LifeCycleLog {
    public static void main(String[] args) {
        // concept-model of construct, then use amount 100, then close
        StringBuilder log = new StringBuilder();
        log.append("construct ");
        int amount = 100;
        log.append("use ").append(amount).append(" ");
        log.append("close order 12");
        System.out.println(log);
    }
}
```

**Expected output**

```output
construct use 100 close order 12
```

## 4. Banane ka order

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Banane ka order
subtitle: Jaise Zomato order 12 se pehle dependency bane dikhaye
nodes: Tax | Billing | Call
captions: built first | needs tax | then 100
pill: ok | focus
step: 1. Tax | Order 12 aur amount 100 is node Tax pe rakho. Creation order dependency se aata hai: jisko koi nahi maangta woh baad mein ban sakta hai, jisko maanga gaya hai woh pehle banta hai. | focus: 0
step: 2. Billing | Ab Billing pe jao aur sample chalao. Order 12 se pehle tax bean banta hai, phir billing, phir amount 100 pe method chalti hai. | focus: 1
step: 3. Call | Akhiri node Call pe boundary check karo. Agar do bean ek doosre pe depend karein bina clear order ke, to startup circular error degi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki billing tab banti hai jab tax bean pehle ban chuka ho, taaki amount 100 ke paas rate ho. Right side pe naam Banane ka order likho. Container pehle woh bean banata hai jinpe doosre depend karte hain, phir unke baad wale bean. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Lazy bean pehli request tak nahi banta, isliye startup tez dikhti hai aur pehli call slow ho sakti hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Banane ka order samjha rahe ho.

### 4.1 Dependency pehle

:::steps
title: Dependency pehle
subtitle: Jaise Zomato aur Dependency pehle
nodes: Tax | Billing | Call
captions: built first | needs tax | then 100
pill: ok | focus
step: 1. Tax | Order 12 aur amount 100 is node Tax pe rakho. Creation order dependency se aata hai: jisko koi nahi maangta woh baad mein ban sakta hai, jisko maanga gaya hai woh pehle banta hai. | focus: 0
step: 2. Billing | Ab Billing pe jao aur sample chalao. Order 12 se pehle tax bean banta hai, phir billing, phir amount 100 pe method chalti hai. | focus: 1
step: 3. Call | Akhiri node Call pe boundary check karo. Agar do bean ek doosre pe depend karein bina clear order ke, to startup circular error degi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Dependency pehle hai. Creation order dependency se aata hai: jisko koi nahi maangta woh baad mein ban sakta hai, jisko maanga gaya hai woh pehle banta hai. Order 12 se pehle tax bean banta hai, phir billing, phir amount 100 pe method chalti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Agar do bean ek doosre pe depend karein bina clear order ke, to startup circular error degi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Dependency pehle ko handle karna hai. Naam Dependency pehle ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Lazy bean

:::steps
title: Lazy bean
subtitle: Jaise Zomato aur Lazy bean
nodes: Startup | First | Later
captions: skipped | order 12 | then cached
pill: ok | focus
step: 1. Startup | Order 12 aur amount 100 is node Startup pe rakho. Lazy bean startup pe nahi banta. Pehli baar koi use maange tab container use banata hai. | focus: 0
step: 2. First | Ab First pe jao aur sample chalao. Pehli request order 12 amount 100 lazy tax ko banati hai, uske baad wahi object reuse hota hai agar scope singleton ho. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. Lazy error ko startup se chhupa deta hai, isliye galat config production ki pehli request pe phategi. | focus: 2
:::

Ek hi order ki kahani rakho. Lazy bean startup pe nahi banta. Pehli baar koi use maange tab container use banata hai. Hisaab ya status check zor se bolo. Pehli request order 12 amount 100 lazy tax ko banati hai, uske baad wahi object reuse hota hai agar scope singleton ho. Amount 100 wala yeh concrete line hi Lazy bean padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Lazy error ko startup se chhupa deta hai, isliye galat config production ki pehli request pe phategi. Phir success sample dobara bolo: order 12, amount 100, naam Lazy bean. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A singleton means one instance for the whole app, unless you deliberately. | Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao.
line: A mutable singleton is a shared bean whose field changes during a. | Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai.
line: Prototype scope means each lookup, such as a getBean style call, returns. | Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota.
line: Request scope means every lookup inside one HTTP request returns the same. | Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane.
line: After construction an init callback runs to make the bean ready, and. | Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye.
line: The close callback runs when the container is shutting down, and that. | Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Singleton scope.** Ek shared instance ka matlab yeh hai. Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Prototype aur request.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. Safe walk mein order 12 aur amount 100 hai. Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai. Yahi Prototype lookup hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Lifecycle callbacks.** Reviewer poochta hai ki Construct phir use ek request pe kya badalta hai. Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Banane ka order.** Shabd aur asar alag karo. Shabd Dependency pehle hai. Creation order dependency se aata hai: jisko koi nahi maangta woh baad mein ban sakta hai, jisko maanga gaya hai woh pehle banta hai. Order 12 se pehle tax bean banta hai, phir billing, phir amount 100 pe method chalti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Ek shared instance ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. Sample: Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe.

1. Inputs likho: order id 12 aur amount 100. Node Ask yahi sample hai.
2. Rule lagao: Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao.
3. Sample ka result nikaalo: Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe.
4. Uske baad boundary likho: Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi.

**Edges:** Boundary: Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Mutable singleton ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai. Sample: Order 12 amount 100 set kar de shared field pe, to agla order wahi 100 padh sakta hai bhale uska amount alag ho.

1. Inputs likho: order id 12 aur amount 100. Node State yahi sample hai.
2. Rule lagao: Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai.
3. Sample ka result nikaalo: Order 12 amount 100 set kar de shared field pe, to agla order wahi 100 padh sakta hai bhale uska amount alag ho.
4. Uske baad boundary likho: Isliye request ka data method ke local variable mein rakho, singleton field mein nahi, jab tak woh data sach mein global na ho.

**Edges:** Boundary: Isliye request ka data method ke local variable mein rakho, singleton field mein nahi, jab tak woh data sach mein global na ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Prototype lookup amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. Sample: Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai.

1. Inputs likho: order id 12 aur amount 100. Node Lookup yahi sample hai.
2. Rule lagao: Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota.
3. Sample ka result nikaalo: Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai.
4. Uske baad boundary likho: Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai.

**Edges:** Boundary: Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Request scope ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane. Sample: Order 12 ki request amount 100 ko usi bean pe rakhti hai jab tak response na chala jaye.

1. Inputs likho: order id 12 aur amount 100. Node Request yahi sample hai.
2. Rule lagao: Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane.
3. Sample ka result nikaalo: Order 12 ki request amount 100 ko usi bean pe rakhti hai jab tak response na chala jaye.
4. Uske baad boundary likho: Background thread pe request scope maangna fail hota hai, kyunki us thread pe current request bind nahi hoti.

**Edges:** Boundary: Background thread pe request scope maangna fail hota hai, kyunki us thread pe current request bind nahi hoti. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Construct phir use ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. Sample: Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai.

1. Inputs likho: order id 12 aur amount 100. Node Construct yahi sample hai.
2. Rule lagao: Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye.
3. Sample ka result nikaalo: Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai.
4. Uske baad boundary likho: Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga.

**Edges:** Boundary: Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Close pe resource sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye. Sample: Order 12 amount 100 use hone ke baad log mein close aata hai, iska matlab resource wapas ho chuka hai.

1. Inputs likho: order id 12 aur amount 100. Node Use yahi sample hai.
2. Rule lagao: Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye.
3. Sample ka result nikaalo: Order 12 amount 100 use hone ke baad log mein close aata hai, iska matlab resource wapas ho chuka hai.
4. Uske baad boundary likho: Sirf object ko null kar dena close nahi hai. Pool tab tak connection rakhega jab tak close call na ho.

**Edges:** Boundary: Sirf object ko null kar dena close nahi hai. Pool tab tak connection rakhega jab tak close call na ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Bean scope aur lifecycle pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Zomato ka koi private number mat likhna.

## Q&A

:::qa
Prototype lookup kya hai, ek aisi definition mein jo fresher dohra sake?
---
Prototype scope ka matlab hai har baar getBean jaisa lookup naya object deta hai, purana share nahi hota. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki pehli lookup amount 100 apne object pe rakhti hai, doosri lookup doosre object pe 100 rakhti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar prototype bean ko singleton ke constructor mein sirf ek baar inject karoge, to woh naya nahi banta, wahi ek object reh jata hai. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Request scope ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Request scope ka matlab hai ek HTTP request ke andar jitni baar maango, wahi object mile, agle request pe naya bane. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki request amount 100 ko usi bean pe rakhti hai jab tak response na chala jaye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Background thread pe request scope maangna fail hota hai, kyunki us thread pe current request bind nahi hoti. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Construct phir use ki boundary ignore kare to kaun sa bug ship hota hai?
---
Construct ke baad ek init callback chalti hai jisme bean ready hota hai, usse pehle amount use nahi karna chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka bean construct hota hai, init mein rate load hoti hai, phir amount 100 pe tax nikalta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar init fail ho aur aap use phir bhi call karo, to amount 100 adhoori rate pe calculate hoga. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Close pe resource ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Close callback tab chalti hai jab container band ho raha ho, aur yahi jagah file ya client ko band karna chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 use hone ke baad log mein close aata hai, iska matlab resource wapas ho chuka hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf object ko null kar dena close nahi hai. Pool tab tak connection rakhega jab tak close call na ho. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Ek shared instance samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Singleton ka matlab hai poori app ke liye ek instance, jab tak aap khud naya object na banao. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki pehli call hit 1 likhti hai, amount 100 wali doosri call hit 2 likhti hai, dono same object pe. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar aap naya object banaoge to counter 1 se shuru hoga, shared counter se nahi. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Mutable singleton ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Mutable singleton woh shared bean hai jiska field request ke dauran badalta hai, isliye agla caller woh change dekh leta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 set kar de shared field pe, to agla order wahi 100 padh sakta hai bhale uska amount alag ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Isliye request ka data method ke local variable mein rakho, singleton field mein nahi, jab tak woh data sach mein global na ho. Zomato ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zomato could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::


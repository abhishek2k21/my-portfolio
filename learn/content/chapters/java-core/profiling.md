---
title: "Profiling"
slug: profiling
section: java-core
description: "Profiler chalte program ka sample leta hai aur dikhata hai kaun si method ne time liya."
tags: ["profiler", "jfr", "sampling"]
code: java
template: concept
---

## Why it matters

Slow page pe koi bhi method badal sakta hai, aur aksar woh method slow hoti hi nahi. Profiler chalte program ke samples leta hai aur dikhata hai kaun si method stack pe thi, isliye aap usi method ko badalte ho. Bina sample ke aap andaza lagate ho. Asli job mein profile pehle aata hai, phir edit. Laptop ka profile production load nahi hai, kyunki wahan kai requests ek saath aati hain aur hot method badal sakti hai.

## Definition

Profiler chalte program ko beech beech mein rok kar dekhta hai kaun si method chal rahi thi. English mein is tool ko profiler kehte hain. Jo method samples mein zyada dikhe, usne time zyada liya. Aap usi ko badalte ho. Andaza us method pe time barbaad karta hai jo stack pe thi hi nahi.

Chhota example: `80` samples ka label `add` hai aur `20` ka label `io` hai. Pehla program wahi fixed list ginta hai aur `add:80` phir `io:20` print karta hai. Yeh live process ko sample nahi karta. Numbers har run same rehte hain.

## How it works

### Sample stack pe kaun hai yeh likhta hai

Sampling profiler program ko ek second mein kai baar rokta hai aur stack pe jo method hai use likh leta hai. Woh likhai sample hai. `add` `80` samples mein ho aur `io` `20` mein, to time `add` pe zyada gaya. Aap `add` badalte ho, `io` pe andaza nahi lagate. Java Flight Recorder, jise JFR bhi kehte hain, aisa sampler hai aur events bhi likh sakta hai. async-profiler process ko interrupt karke sample leta hai. VisualVM, `jcmd`, aur Java Flight Recorder woh tools hain jo aap is page ke bahar chalate ho. `jcmd` us process pe JFR recording shuru kar sakta hai jo aapki hai. Yeh page un tools ko start nahi karta.

Pehla program live process se nahi judta. Woh `80` baar label `add` aur `20` baar label `io` ek list mein rakhta hai, phir ginta hai. Yeh sample report jaisa fixed hisaab hai. Asli sampler chalti method dekhta. Yahan list pehle se likhi hai, isliye output nahi badalta.

### Chhoti method samples ke beech chhup sakti hai

Sampler do samples ke beech soya rehta hai. Jo method un dono ke beech shuru ho kar khatam ho jaaye, woh report mein nahi aati. Isliye sample bahut chhoti method ko miss kar sakta hai. `cold` ek baar chalti hai. Woh invisible reh sakti hai. `hot` ek hazaar baar chalti hai, isliye stack pe dikhne ka mauka bahut zyada hai. Doosra program un calls ko ginta hai. Loop `0` se `999` tak hai, har call `1` jodti hai, isliye `hot` `1000` hai. `cold` ek baar `1` jodti hai. Yeh time nahi napta. Raw `nanoTime` isliye print nahi hota kyunki woh number har run badalta hai aur output fence toot jaata.

### Instrumentation aur haath ka timer

Instrumentation method ko aisa likhta hai ki har entry aur exit record ho. Chhoti method miss nahi hoti, kyunki agle sample ka intezaar nahi hai. Keemat yeh hai ki rewrite khud time leti hai. Jo numbers aap padhte ho, woh untouched program ke numbers nahi hain. Use tab lo jab har call ka count chahiye aur extra time maan sake.

Hand timer woh code hai jo aap khud daalte ho, aksar ek hisse ke aas paas `nanoTime`. Woh sirf woh interval batata hai jise aapne wrap kiya. Jo method aap bhool gaye, woh report mein hai hi nahi. Yeh page raw number nahi deta. Programs call counts dete hain, jo har run same rehte hain.

### Laptop production load nahi hai

Laptop ek machine hai, ek user, aur ek shant program. Production load ka matlab hai kai requests ek saath. Jo method laptop pe hot dikhe, woh us load pe shant ho sakti hai, aur jo method wait karti hai woh hot ho sakti hai. Report us run ki hai jise aapne naapa. Woh har machine ka fact nahi. VisualVM, `jcmd`, aur Java Flight Recorder ko usi machine pe chalao jiska load sawal ho, aur unhe is page ke bahar chalao.

| | Sampling profiler | Instrumentation | Hand timer |
| --- | --- | --- | --- |
| Kya hai | Beech beech mein stack likhta hai. JFR aur async-profiler yahi hain | Har entry aur exit record karne ke liye method rewrite | Ek interval jo aapne khud wrap kiya |
| Syntax | JFR, async-profiler, VisualVM, `jcmd` | Method ke andar record | Count, raw `nanoTime` nahi |
| Kab use karo | Kaun si method ne time liya, program rewrite kiye bina | Har call ka count chahiye | Ek chuna hua hissa |
| Speed ya memory | Chhoti rukavat, chhoti method miss ho sakti hai | Har call likhta hai, apna time jodta hai | Sirf wrapped hissa |
| Common pitfall | Miss ko "kabhi chali hi nahi" padhna | Numbers ko untouched program samajhna | Bhooli method, ya raw `nanoTime` print karna |

Kaun sa chunoon? Time kis method ne liya yeh dekhna ho to sampling profiler chuno, kyunki program rewrite nahi hota. Is page ke programs hand count hain, kyunki yahan JFR start nahi hota aur raw `nanoTime` print nahi hota.

## Example

List mein `80` label `add` hain aur `20` label `io`. Output se pehle guess karo: do lines kya hongi?

```java SampleCount.java run
import java.util.ArrayList;
import java.util.List;

public class SampleCount {
    public static void main(String[] args) {
        // count a fixed list of eighty add labels and twenty io labels
        List<String> labels = new ArrayList<>();
        for (int i = 0; i < 80; i = i + 1) {
            labels.add("add");
        }
        for (int i = 0; i < 20; i = i + 1) {
            labels.add("io");
        }
        int add = 0;
        int io = 0;
        for (String label : labels) {
            if (label.equals("add")) {
                add = add + 1;
            } else {
                io = io + 1;
            }
        }
        System.out.println("add:" + add);
        System.out.println("io:" + io);
    }
}
```

**Expected output**

```output
add:80
io:20
```

Pehle loop `add` `80` baar list mein daalta hai. Doosra loop `io` `20` baar daalta hai. Teesra loop `equals` se ginta hai. `add:80` pehli line hai. `io:20` doosri hai. Yeh live sample nahi hai. List fixed hai, isliye numbers nahi badalte. Asli report VisualVM, `jcmd`, ya Java Flight Recorder se aati hai, is page ke bahar.

`hot` ek hazaar baar `1` jodti hai. `cold` ek baar. Output se pehle guess karo: `hot` ki line kya hogi?

```java HotCold.java run
public class HotCold {
    public static void main(String[] args) {
        // hot adds one a thousand times; cold adds once
        int hot = 0;
        for (int i = 0; i < 1000; i = i + 1) {
            hot = hot(hot);
        }
        int cold = cold(0);
        System.out.println("hot:" + hot);
        System.out.println("cold:" + cold);
    }

    static int hot(int value) {
        return value + 1;
    }

    static int cold(int value) {
        return value + 1;
    }
}
```

**Expected output**

```output
hot:1000
cold:1
```

Loop `1000` baar chalta hai. Har baar `hot` `1` jodti hai, isliye pehli line `hot:1000` hai. `cold` ek baar chalti hai, isliye `cold:1` hai. Aap loop gin sakte ho. Yahan `nanoTime` nahi hai. Count time nahi hai. Sampler `cold` ko miss kar sakta hai kyunki woh bahut chhoti aur ek baar hai. `hot` itni baar chalti hai ki sample use dekh sake. Yeh program woh mauka ginta hai, time nahi.

Khud try karo. Loop `3` baar chale to `hot` ki line kya hogi, aur `cold` kya rahegi?

:::answer
`hot` ki line `hot:3` hogi, kyunki har call `1` jodti hai aur loop teen baar hai. `cold:1` waisi hi rahegi, kyunki `cold` ek baar hi chalti hai. Yeh count hai, time nahi. Raw `nanoTime` is run mein print nahi hota, kyunki woh har baar badalta hai.
:::

## Common mistakes

- Bina profile ke jo method shaq pe ho use badal dena. Sample pehle dikhao kaun stack pe thi.
- Miss hui chhoti method ko aisi method padhna jo kabhi chali hi nahi.
- Instrumentation ke numbers ko untouched program ka time samajhna. Rewrite khud time leti hai.
- Raw `nanoTime` print karna. Woh har run badalta hai, isliye yeh page count print karta hai.
- Laptop ke profile ko production load maan lena. Kai requests ek saath hot method badal sakti hain.

## Summary

- **Sample.** Profiler chalte program ko rok kar stack likhta hai, taaki aap us method ko badlo jisne time liya.
- **Counts.** Fixed list `add:80` aur `io:20` deti hai, aur yeh live sampler nahi hai.
- **Miss.** Sample bahut chhoti method ko chhod sakta hai. `hot` `1000` baar chalti hai, `cold` ek baar.
- **Do aur tools.** Instrumentation har call likhta hai aur time jodta hai. Hand timer sirf wrapped hissa dekhta hai, raw `nanoTime` nahi.
- **Bahar chalao.** VisualVM, `jcmd`, aur Java Flight Recorder is page ke bahar chalte hain, aur laptop production load nahi hai.

Agla chapter Spring Boot course ka hai, Spring kya hai.

## Practice

1. `SampleCount` ki do lines kya hain, aur yeh program live process ko sample kyun nahi karta?

:::answer
Lines `add:80` aur `io:20` hain. List mein pehle `add` assi baar hai aur phir `io` bees baar. Program un labels ko ginta hai. Yeh live process se nahi judta, isliye numbers har run same rehte hain. Asli sample VisualVM, jcmd, ya Java Flight Recorder se aata hai, aur woh tools is page ke bahar chalte hain.
:::

2. `cold` ek baar chalti hai aur `hot` ek hazaar baar. Sampler inme se kise miss kar sakta hai, aur kyun?

:::answer
Sampler `cold` ko miss kar sakta hai. Woh do samples ke beech shuru ho kar khatam ho sakti hai, aur report mein nahi aati. `hot` ek hazaar baar chalti hai, isliye stack pe dikhne ka mauka zyada hai. Doosra program time nahi napta. Woh calls ginta hai: `hot:1000` aur `cold:1`. Raw nanoTime yahan print nahi hota.
:::

## Interview Q&A

:::qa
Profiler kya karta hai, aur aap method andaze se kyun nahi badalte?
---
Profiler chalte program ko kai baar rokta hai aur stack pe jo method hai use sample mein likhta hai. Jis method ke samples zyada hon, usne time zyada liya. Aap usi ko badalte ho. Bina sample ke aap us method ko chhoo sakte ho jo slow hai hi nahi. Pehla program 80 add labels aur 20 io labels ginta hai, taaki yeh hisaab fixed rahe.
:::

:::qa
Sample chhoti method ko miss kaise kar sakta hai?
---
Sampler do samples ke beech soya rehta hai. Jo method un dono samples ke beech shuru ho kar khatam ho, woh report mein nahi aati. cold ek baar chalti hai, isliye miss ho sakti hai. hot ek hazaar baar chalti hai, isliye dikhne ka mauka zyada hai. Yeh page un calls ko ginta hai aur time nahi napta. Raw nanoTime har run badalta hai, isliye print nahi hota.
:::

:::qa
Sampling profiler, instrumentation, aur hand timer alag kaise hain?
---
Sampling profiler, jaise JFR ya async-profiler, beech beech mein stack likhta hai aur chhoti method miss kar sakta hai. Instrumentation har entry record karta hai, par rewrite apna time jodta hai. Hand timer sirf woh hissa dekhta hai jise aapne wrap kiya, aur bhooli method dikhti hi nahi. Is page ka timer count hai, raw nanoTime nahi. VisualVM, jcmd, aur Java Flight Recorder is page ke bahar chalte hain.
:::

:::qa
Laptop ka profile production load kyun nahi hai?
---
Laptop ek user aur ek shant program hai. Production load kai requests ek saath hai. Jo method laptop pe hot dikhe, woh us load pe shant ho sakti hai, aur wait wali method hot ho sakti hai. Report usi run ki hai jise aapne naapa. VisualVM, jcmd, ya Java Flight Recorder usi machine pe chalao jiska load sawal ho. Yeh page un tools ko start nahi karta.
:::

---
title: "WebSockets, SSE and long polling"
slug: realtime-transports
section: system-design
description: "Das second mein har 2 second ka poll 4 requests waste karta hai, aur 3 events long poll pe 3 holds hain jab SSE pe response 1 hai."
tags: ["websocket","sse","polling"]
template: concept
code: java
---

## Why it matters

Fresher ne fee jama kar di aur receipt ka status dekhta rehta hai. Server ko nayi khabar client tak pahunchani hai. Client khud baar baar poochhe, ya connection khuli rahe, yeh alag designs hain. Short polling har 2 second pe poochti hai. Is lesson ki 10 second window mein 5 requests jaati hain, aur sirf 1 mein event hota hai, isliye 4 waste hain. Long polling request ko tab tak rok kar rakhti hai jab tak event ya timeout na aa jaye, phir client phir poochhta hai. 3 events ka matlab 3 held requests hai. SSE ek HTTP response khula rakhta hai. WebSocket dono taraf bolne deta hai. Interviewer poochta hai ki khali response kaun sa design mitaata hai. Asli job mein order status, receipt ready, ya class chat ka naya message isi sawal pe aata hai. Yeh kisi app ka naapa hua traffic nahi hai.

## Definition

Realtime transport woh tarika hai jisse server client ko naya event batata hai, bina user ke refresh ke. Short polling har thodi der pe naya HTTP request bhejti hai. Long polling us request ko hold pe rakhti hai. SSE, poora naam Server-Sent Events, ek response khola rakhta hai aur server usi pe text likhta hai. WebSocket HTTP se shuru hota hai aur phir do-tarfa frame channel ban jaata hai. Frame ek chhota message hai.

Darwaze pe khade clerk ko socho. Har do minute pe jaakar poochna short poll hai. Darwaze pe rukna, jab tak clerk bole, long poll hai. Khuli khidki se clerk chillata rahe, yeh SSE hai. Dono taraf baat karne wala phone WebSocket hai.

Chhota example: 10 second mein har 2 second ka poll 5 requests banata hai. Useful 1 hai. `PollWaste` 4 print karta hai.

## How it works

### Short poll pe 4 waste kyun hain

Short poll sabse seedha HTTP hai. Client har interval pe GET bhejta hai. Server turant jawab deta hai, chahe kuch naya na ho. Is lesson mein window 10 second hai aur interval 2 second hai. Integer division `10 / 2` 5 deta hai. Un 5 mein se ek response event le kar aata hai. Baaki 4 khali hain. `PollWaste` `requests - useful` karta hai aur 4 print karta hai. Event window mein ek baar hota hai. Baaki poochne wale us waqt kuch nahi paate.

Interval chhota karo to user kam intezar karta hai aur waste badhta hai. Interval bada karo to waste ghatta hai aur status der se dikhta hai. Window 20 second ho aur interval 2 hi rahe, to requests 10 hoti hain. Useful phir 1 maan lo to waste 9 hai. File ke numbers 10 aur 2 hain, isliye file 4 hi print karti hai. 4 ko production metric mat kaho.

Do second ka gap bhi ek daam hai. Event poll ke beech mein aaye to user agle poll tak andha rehta hai. Is lesson mein woh wait 2 second tak ja sakta hai.

### Long poll har event pe naya hold kyun kholta hai

Long polling khali jawab mitaane ke liye request ko rok kar rakhti hai. Server tab tak response nahi likhta jab tak event na aaye, ya timeout na ho. Timeout ka matlab hai hold event ke bina bhi khatam ho jata hai. Event aate hi hold khatam hota hai. HTTP ka request tab complete hota hai jab response khatam ho. Client ko agla event sunne ke liye naya hold kholna padta hai. Isliye 3 events ka matlab 3 held requests hai. `HoldCount` `longPolls = events` likhta hai aur 3 print karta hai.

Timeout wala khali hold bhi ek request hai. Is file ka code timeout nahi jodta. Woh sirf events ginta hai, isliye print 3 rehta hai.

Hold khatam hone aur naya hold khulne ke beech ek chhota gap hota hai. Us gap mein aaya event tab tak nahi dikhta jab tak server use buffer na kare. Buffer na ho to event gir sakta hai. Long poll "hamesha connected" nahi hai. Woh ek ke baad ek hold hai.

### SSE ek response pe kyun rehta hai

SSE ek HTTP response ko khula rakhta hai. Server us response pe text events likhta hai, jaise `data:` se shuru hone wali line, aur response ko finish nahi karta. 3 events usi ek response pe nikalte hain. `HoldCount` `sseResponses = 1` likhta hai. Print `3 1` hai: long poll 3, SSE 1.

Client usi response pe event wapas nahi bhej sakta. HTTP request tab khatam ho chuka hota hai jab response shuru hota hai. Keystroke, jaise chat ka ek akshar, us response pe upar nahi chadh sakta. Keystroke ke liye doosra HTTP request chahiye, aur woh alag design hai. SSE tab theek hai jab server sirf text push kare. Receipt ready, order shipped, score badla: yeh server se client ki taraf hain. Client sirf sunta hai.

### WebSocket tab jab client bhi bheje

WebSocket HTTP request se shuru hota hai, taaki jo proxy HTTP jaanti hai woh use pehle se guzarne de. Phir Upgrade hota hai. Upgrade usi connection ko doosre protocol pe le jaata hai. Uske baad dono taraf frames bhejte hain. Chat ka keystroke upar jaata hai. Naya message neeche aata hai. Ek channel dono kaam karta hai. SSE yeh upar wala rasta nahi deta.

WebSocket ka daam yeh hai ki yeh khaas protocol hai. Kuch proxy upgrade ko buffer karti hain ya time pe kaat deti hain. Connection tootne pe client ko khud dubara judna padta hai. Server ko pata chalna chahiye ki purana socket gayab hai, warna woh message ek band channel pe likhta rahega.

Long polling tab lo jab khaas protocol hold nahi kar sakte. Purana client, ya aisi proxy jo sirf normal HTTP request khatam hone deti hai, SSE aur upgrade ko nahi nibhaati. Short polling tab fallback hai jab kuch aur allowed hi nahi. Us fallback pe waste ka bill aata hai. Is lesson mein woh bill 4 hai.

:::diagram
title: Hold event pe khatam hota hai
caption: Client request ko hold pe rakhta hai jab tak server event na likhe, aur agla event naya hold maangta hai.
lane: client | hold | server event
:::

| | short poll | long poll | SSE | WebSocket |
| --- | --- | --- | --- | --- |
| Kya hai | Har interval pe naya GET | Request event ya timeout tak ruki rehti hai | Ek khula HTTP response, text events | HTTP se upgrade, phir frames |
| Direction | Client poochta hai | Client poochta hai, server der se jawab deta hai | Server se client, wapas nahi | Dono taraf |
| Is lesson ki requests | 10 second mein 5, waste 4 | 3 events pe 3 holds | 3 events pe 1 response | Dono taraf ek channel |
| Kab use karo | Jab aur kuch allowed na ho | Jab khaas protocol na rakh sako | Jab server sirf text push kare | Jab client bhi bheje, jaise keystroke |
| Common pitfall | 4 khali requests ko useful kehna | Hold ke gap mein event gira dena | Keystroke usi response pe bhejna | Sirf push ke liye upgrade ka daam dena |

Kaun sa chunoon? Server sirf text bole to SSE. Client bhi keystroke bheje to WebSocket. Khaas protocol na ho sake to long poll. Kuch aur allowed na ho to short poll, aur waste 4 chukaao.


## Example

Pehle waste. Phir holds. Guess: 4, phir 3 1.

```java PollWaste.java run
public class PollWaste {
    public static void main(String[] args) {
        // 10 seconds, a poll every 2 seconds, and one useful response
        int window = 10;
        int interval = 2;
        int requests = window / interval;
        int useful = 1;
        System.out.println(requests - useful);
    }
}
```

**Expected output**

```output
4
```

`window` 10 hai aur `interval` 2 hai. `requests` `10 / 2` hai, matlab 5. `useful` 1 hai. `5 - 1` 4 hai. `println` 4 likhta hai. Woh 4 khali polls hain. Event wala ek response is subtraction mein hat gaya hai.

```java HoldCount.java run
public class HoldCount {
    public static void main(String[] args) {
        // three events: long polling opens one hold each, SSE stays on one response
        int events = 3;
        int longPolls = events;
        int sseResponses = 1;
        System.out.println(longPolls + " " + sseResponses);
    }
}
```

**Expected output**

```output
3 1
```

`events` 3 hai. `longPolls` usi 3 ko copy karta hai, kyunki har event ek hold khatam karta hai. `sseResponses` 1 hai, kyunki wahi response khula rehta hai. Print `3 1` hai, beech mein ek space. Code timeout nahi jodta.

Khud try karo. Window 20 second ho aur interval 2 hi rahe, to waste kya hoga?

:::answer
9. 20 / 2 = 10 requests, useful 1, waste 9. File mein window 10 hai, isliye `PollWaste` 4 hi print karta hai. Naya window file mein likho tab print badlega.
:::


## Common mistakes

- Paanch polls ko sab useful kehna. Useful 1 hai, waste 4 hai.
- Long poll ko SSE samajhna. 3 events pe long poll 3 holds kholta hai, SSE 1 response pe rehta hai.
- SSE ke khule response pe client ka keystroke bhejna. Woh rasta upar nahi jaata.
- Sirf server push pe WebSocket kholna, jab SSE text ke liye kaafi hai.
- 4 ko kisi app ka measured waste kehna. Window 20 pe waste 9 hota, file 4 print karti hai.

## Summary

- **Short poll.** 10 second mein har 2 second ka sawal 5 requests banata hai, aur 4 waste hain.
- **Long poll.** Har event hold khatam karta hai, isliye 3 events ka matlab 3 held requests hai.
- **SSE.** Ek response khula rehta hai, server text likhta hai, aur client usi pe wapas nahi bhej sakta.
- **WebSocket.** HTTP upgrade ke baad dono taraf frames chalte hain, jaise chat ka keystroke.
- **Fallback.** Khaas protocol na ho to long poll. Aur kuch allowed na ho to short poll, waste ke saath.

Agla chapter Idempotency hai. Dobara bheja hua real-time send do baar lag sakta hai, jab tak key wahi na rahe.

## Practice

1. `PollWaste` 4 kyun print karta hai?

:::answer
Window 10 hai aur interval 2 hai, isliye requests 5 hain. Useful response 1 hai. 5 minus 1 = 4. Woh 4 khali polls hain. Window 20 ho to yahi rule 9 dega, lekin file 4 print karti hai.
:::


2. 3 events pe long poll 3 aur SSE 1 kyun hai?

:::answer
Long poll har event pe hold khatam karta hai, phir client naya hold kholta hai. SSE ek response khula rakhta hai aur teen events usi pe likhta hai. `HoldCount` `3 1` print karta hai. Timeouts is ginti mein nahi hain.
:::


## Interview Q&A

:::qa
Short polling ke 4 requests waste kyun kehte ho?
---
Das second ki window mein poll har 2 second pe jaata hai, isliye 5 requests banti hain. Event ek response mein aata hai. Baaki 4 khali hain. `PollWaste` 5 minus 1 karke 4 print karta hai. Interval ghatane se wait kam hota hai aur khali requests badhti hain. Yeh kisi app ka naapa hua traffic nahi hai.
:::


:::qa
Long polling 3 events pe 3 requests kyun kholta hai?
---
Server request ko tab tak hold karta hai jab tak event ya timeout na ho. Event aate hi response khatam hota hai. Agle event ke liye client naya hold kholta hai. Isliye 3 events ka matlab 3 held requests hai. SSE unhi 3 events ko ek khule response pe likhta hai, isliye uski ginti 1 hai. `HoldCount` dono ko `3 1` print karta hai.
:::


:::qa
SSE pe chat ka keystroke kyun nahi jaata?
---
SSE server se client ki taraf text likhta hai. Jab response shuru hota hai, HTTP request khatam ho chuka hota hai. Client usi response pe frame upar nahi bhej sakta. Keystroke ke liye doosra request chahiye. WebSocket upgrade ke baad dono taraf bhejta hai, isliye chat ka akshar usi channel pe ja sakta hai. Sirf receipt status ho to SSE kaafi hai.
:::


:::qa
Long poll kab WebSocket se behtar jagah hai?
---
Jab aap khaas protocol hold nahi kar sakte. Kuch proxy sirf normal HTTP ko khatam hone deti hai, aur upgrade ya khule SSE ko kaat deti hai. Tab har event pe ek held request theek hai. Short poll usse bhi peeche ka fallback hai, jab hold bhi allowed na ho, aur uspe is lesson ka waste 4 hai. Dono ko chat ke keystroke pe mat utaar do.
:::

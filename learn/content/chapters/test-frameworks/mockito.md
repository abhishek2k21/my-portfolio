---
title: "Mockito"
slug: mockito
section: test-frameworks
description: "Fake notifier send ki calls ginta hai. Ek send pe count 1 hota hai. Jo send chhoot gaya woh miss kehta hai. Stub 40 lautaata hai."
tags: ["mockito", "fake", "verify"]
code: java
template: concept
---

## Why it matters

Asli mailer network kholta hai. Server band ho to test fail ho jata hai, chahe code ne `send` call kiya ho. Count ko network nahi chahiye, sirf call ka hisaab chahiye. Interviewer `Mockito.when` aur `verify` poochta hai, aur yeh bhi ki stub aur fake alag kyun hain. Asli job mein ek `send` count ko 1 karta hai, aur jo raasta `send` bhool gaya woh `miss` print karta hai, shopper ko bataye bina.

## Definition

Test double padosi ki jagah khada hota hai. Fake notifier calls ginta hai. Stub fixed value lautaata hai, jaise 40. Mockito woh doubles banata hai. `Mockito.when` return value set karta hai. `verify` poochta hai ki call hui ya nahi. English mein inhe test double, fake, stub, aur Mockito kehte hain. Is page pe chhoti class hai, kyunki Mockito ka jar classpath pe nahi hai.

Chhota example: `send()` ek baar, count 1. `send()` kabhi nahi, print `miss`. Fee wala stub hamesha 40 deta hai.

## How it works

### Asli mailer is test ka subject nahi

Asli mailer socket kholta hai aur letter bhejta hai. Woh dheema hai aur tab bhi fail hota hai jab aapka logic theek ho aur server down ho. Is test ka fact yeh hai ki `send` ek baar hua, yeh nahi ki mail server zinda hai. Isliye padosi ko double se badal do. Jo class aap test kar rahe ho, use double mat banao. Use asli chalne do, aur padosi ko fake do. Agar aap khud usi class ko stub kar do, aap stub ko test kar rahe ho, logic ko nahi. Shopper ko batana logic hai. Letter ka server padosi hai.

### Fake count karta hai, `verify` yahi poochta hai

Fake ke paas `calls` hai. `send()` use ek se badhata hai. Ek call ke baad count 1 hai. Agar code `send` bhool gaya, count 0 rehta hai aur print `miss` hai. Wajah yeh hai ki shopper ko pata hi nahi chala. Baaki numbers theek dikhen to bhi yeh miss hai. Asli line `verify(notifier).send()` hai. Woh test ko fail karti hai jab call nahi hui. Hamara `if` wahi sawal hai, word `miss` ke saath, taaki `main` na mare. Text fence mein `verify` hai. Java file Mockito import nahi karti. Ek fake, ek fact. Email ka text, time, aur fee isi check mein mat jodna. Yeh page count aur miss print karta hai.

### Stub 40 lautaata hai, `Mockito.when` yahi set karta hai

Stub count nahi rakhta. Woh jawab deta hai. `fee()` hamesha 40 deta hai. Asli line `Mockito.when(rate.fee()).thenReturn(40)` hai. Use tab karo jab test ko number chahiye aur yeh matter nahi karta ki method kitni baar chali. Fee page ka hisaab 40 maangta hai. Asli rate service dheemi hai ya band hai. Stub woh number de deta hai. Fake tab hai jab fact call khud hai. Stub tab hai jab fact kisi aur number pe tikta hai aur padosi sirf jawab hai. Dono ko ek object mein mila doge to sawal dhundhlane lagta hai: kya aap calls gin rahe ho, ya 40 dekh rahe ho. Alag rakho.

### Miss alag line hai

Ek `send` wali line `1` print karti hai. Doosri line naye notifier pe hai, jisme `send` hua hi nahi, isliye `miss`. Dono ek saath isliye hain taaki aap dekh sako ki count tabhi badhta hai jab call ho. `verify` bhi yahi do sawal pooch sakta hai: call hui, ya call nahi honi chahiye thi. Yahan doosra sawal `miss` hai. Real network wala test alag, dheema check hai. Use is chapter ke program mein mat milaao. Woh server maangta hai. Yeh program sirf yaad rakhta hai ki call hui ya nahi, aur stub kya number deta hai.

| | Asli mailer | Fake jo ginta hai | Stub jo 40 deta hai |
| --- | --- | --- | --- |
| Kya hai | Sach mein letter bhejta hai | `send` ki calls ka count | Fixed number, count nahi |
| Syntax | Network call | `verify(notifier).send()` | `Mockito.when(rate.fee()).thenReturn(40)` |
| Kab use karo | Jab server khud fact ho | Jab fact yeh ho ki call hui | Jab fact ko 40 chahiye |
| Speed ya memory | Dheema, server pe tikta hai | Ek int, network nahi | Ek return, network nahi |
| Common pitfall | Server down ko logic ki galti maan lena | Text, time, aur fee ek hi check mein | Jis class ko test kar rahe ho use stub kar dena |

Fake chuno jab fact yeh ho ki `send` hua. Stub chuno jab 40 chahiye aur padosi subject nahi. Asli mailer is check mein mat kholo, kyunki network is sawal ka hissa nahi hai.

## Example

Pehla program ek send ginta hai aur ek miss dikhata hai. Output se pehle guess karo: do lines kya hongi.

```java FakeNotifier.java run
public class FakeNotifier {
    static class Notifier {
        int calls;

        void send() {
            calls = calls + 1;
        }
    }

    public static void main(String[] args) {
        // a fake counts send calls; a missed send prints miss
        Notifier sent = new Notifier();
        sent.send();
        System.out.println(sent.calls);
        Notifier missed = new Notifier();
        if (missed.calls == 0) {
            System.out.println("miss");
        } else {
            System.out.println(missed.calls);
        }
    }
}
```

**Expected output**

```output
1
miss
```

Pehla notifier `send` ek baar karta hai, isliye `1`. Doosra `send` kabhi nahi karta, isliye `miss`. Dono alag objects hain. Count share nahi hota. Asli lines text mein yeh hain.

```text
Mockito.when(rate.fee()).thenReturn(40);
verify(notifier).send();
```

Doosra program stub hai. Output se pehle guess karo: kaun sa number print hoga.

```java FeeStub.java run
public class FeeStub {
    static class Rate {
        int fee() {
            return 40;
        }
    }

    public static void main(String[] args) {
        // a stub returns a fixed fee instead of calling a real service
        Rate rate = new Rate();
        System.out.println(rate.fee());
    }
}
```

**Expected output**

```output
40
```

`fee()` hamesha 40 deta hai. Calls nahi ginta. Yahi stub hai. `Mockito.when` asli code mein wahi 40 set karta hai. Is class ko test mat samajhna. Yeh padosi ka jawab hai.

Khud try karo. `sent.send()` do baar ho aur `missed` pe `send` na ho. Pehli line kya hogi?

:::answer
Pehli line `2` hogi, kyunki har `send` count mein ek jodta hai. Doosri line phir bhi `miss` hai, kyunki doosra object alag hai aur uspe call nahi hui. `verify` bhi poochta hai call hui ya nahi. Woh network nahi kholta.
:::

## Common mistakes

- Asli mailer ko is test mein kholna, taaki server down logic ki tarah dikhe.
- Jis class ko test kar rahe ho use hi stub kar dena.
- Fake se text, time, aur fee ek saath maang lena.
- Do notifiers ka count share kar lena, taaki miss wale pe 1 dikhe.
- `Mockito.when` aur `verify` ko Java file mein import karna jab jar nahi hai.

## Summary

- **Fake.** `send` calls ginta hai. Ek call pe count 1 hai.
- **Miss.** Call na ho to print `miss` hai. `verify` yahi sawal hai.
- **Stub.** `fee()` 40 deta hai. `Mockito.when` wahi number set karta hai.
- **Padosi.** Double padosi ki jagah hai. Subject ki class stub nahi hoti.
- **Network.** Asli mailer is check mein nahi khulta. Server is fact ka hissa nahi.

Agla course Performance Testing hai. Wahan load, stress, soak, aur spike ka sawal shuru hota hai.

## Practice

1. Code ne `send` nahi kiya. Fake kya print kare, aur `verify` kya poochta hai?

:::answer
Print `miss` hai, kyunki `calls` 0 hai. `verify(notifier).send()` yahi poochta hai ki call hui. Nahi hui to test fail hota hai. Asli mailer yahan nahi khulta, isliye server down is line ko nahi badalta.
:::

2. Fee ka hisaab 40 maangta hai aur rate service band hai. Fake count chahiye ya stub?

:::answer
Stub. `Mockito.when(rate.fee()).thenReturn(40)` number de deta hai. Fact yeh nahi ki rate kitni baar chali. Fact hisaab hai. Count wala fake tab hai jab `send` hua ya nahi, yahi sawal ho. Dono ko ek object mein mat milao.
:::

## Interview Q&A

:::qa
Fake notifier kya ginta hai?
---
Woh `send` ki calls ginta hai. Ek `send` ke baad count 1 hai. Call na ho to count 0 rehta hai aur yeh page `miss` print karta hai. Asli line `verify(notifier).send()` hai. Woh network nahi kholti. Server down ko logic ki galti nahi banne deti, kyunki server is fact mein hai hi nahi.
:::

:::qa
`Mockito.when` aur `verify` alag kya karte hain?
---
`Mockito.when(rate.fee()).thenReturn(40)` return set karta hai. Yeh stub hai. `verify(notifier).send()` poochta hai ki call hui. Yeh fake wala sawal hai. Stub tab hai jab test ko number chahiye. Verify tab hai jab fact khud call hai. Dono ek object pe ek saath ho sakte hain, par is page pe alag programs hain taaki sawal alag dikhe.
:::

:::qa
Asli mailer is test mein kyun nahi?
---
Asli mailer socket kholta hai. Woh dheema hai aur server down pe fail hota hai chahe `send` call sahi ho. Is chapter ka fact call hai, server nahi. Fake count rakhta hai. Jo test sach mein letter bhejta hai, woh alag dheema check hai. Use yahan mat milao.
:::

:::qa
Subject ki class ko stub kyun nahi karte?
---
Stub padosi ka jawab hai. Subject woh class hai jiska logic aap dekh rahe ho. Use stub kar doge to aap stub ko pass karoge, logic ko nahi. Fee 40 padosi de. `send` ka count padosi gine. Shopper ko batane wala faisla asli code kare, aur miss tab dikhe jab woh faisla call bhool jaye.
:::

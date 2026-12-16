---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "Bug new, open, fixed, retest, aur closed se guzarta hai. Fixed tab tak closed nahi hota jab tak koi check na kare. Severity aur priority alag hain."
tags: ["bug", "severity", "priority"]
code: java
template: concept
---

## Why it matters

Bug ka note likh dena usse khatam nahi karta. Koi change aaya, yeh bhi khatam nahi. Koi us change ko wahi steps pe check kare, tab closed sach hota hai. Severity aur priority ek shabd nahi hain. Interviewer state ka order aur in dono ka farq poochta hai. Asli job mein galat total high severity ho sakta hai aur phir bhi aaj ki pehli fix nahi, kyunki checkout ab bhi chal raha hai.

## Definition

Bug life cycle woh named states hain jinme se ek bug guzarta hai. English mein ise bug life cycle kehte hain. Path yeh hai: new, open, fixed, retest, closed. New ka matlab note likha gaya hai. Open ka matlab koi uspe kaam kar raha hai. Fixed ka matlab change aa gaya hai. Retest ka matlab koi us change ko check kar raha hai. Closed ka matlab woh check expected se mila.

Severity yeh hai ki bug kitna bura hai. Priority yeh hai ki aap use kab theek karoge. Dono alag hain. Chhota example: galat total high severity hai, aur aaj checkout nahi rukta, isliye priority medium hai.

## How it works

### Naam emotion nahi hain

States isliye named hain kyunki "ho gaya" har insaan ke liye alag hota hai. New pe sirf note hai. Kaam shuru nahi hua. Open pe koi owner usse dekh raha hai. Fixed pe code ka change aa chuka hai. Fixed ka matlab bug mar gaya, yeh nahi. Change rule ko miss kar sakta hai. Isliye agla state retest hai. Retest wahi steps, wahi data, nayi build pe chalta hai. Closed tab hota hai jab woh retest expected result dekhe. Beech mein retest chhod doge to closed andaza hai. Andaza release ka record nahi hai.

Retest fail ho to closed mat likho. Bug wapas kaam pe jaata hai. Naya bug tab kholo jab symptom alag ho. Wahi galat total phir dikhe to wahi bug zinda hai. Kuch teams in paanch naam ke beech aur naam rakhte hain. Is lesson ke paanch kaafi hain, kyunki farq yahi hai: change aana aur change ka check alag states hain. Model poora path ek line mein print karta hai, taaki koi fixed ke baad seedha closed na bol de.

### Fixed closed nahi hai

Fixed aur closed ko ek shabd dene se trust toot-ta hai. Developer ne change de diya, tester ne abhi chalaaya nahi, aur report closed dikhti hai. Agla release sochta hai woh total theek hai. Phir wahi galat total wapas aata hai aur koi nahi jaanta kis build pe retest hua tha. Retest ka expected wahi hai jo bug note mein tha. Naya number andaze se mat laao. Data bhi wahi rakho. Data badal gaya to aap doosra rule check kar baithoge aur purana bug chhoot jayega.

Path seedha tab hai jab har state ka matlab alag ho. New se open ka matlab hai koi kaam dekh raha hai. Open se fixed ka matlab hai change aaya. Fixed se retest ka matlab hai check shuru hua. Retest se closed ka matlab hai check expected se mila. Koi state skip ho to report mein likho kaun si skip hui. Chup chap closed likhna path ko jhootha bana deta hai.

### Severity aur priority

Severity impact hai. Galat total high severity hai kyunki user ko jhootha fee dikhta hai. Woh bura hai, chahe checkout ka button kaam kare. Priority order hai. Aaj checkout nahi rukta, isliye yeh pehli fix nahi. Medium priority ka matlab hai ise theek karna hai, par jo bug checkout ko aaj rok de woh pehle aayega. Severity calendar se nahi badalti. Priority badal sakti hai. Kal wahi galat total launch ka blocker ban sakta hai, aur priority high ho sakti hai. Severity high hi rahegi, kyunki fee phir bhi jhooth hai.

Ulta bhi hota hai. Ek chhota typo low severity hai, kyunki kaam nahi rukta. Launch ke din wahi typo banner pe ho to priority high ho sakti hai, kyunki aaj wahi dikhega. Dono numbers ek form pe alag lines hain. Ek number se dono ka kaam nahi chalta. Model `high-severity medium-priority` tab print karta hai jab galat total checkout ko aaj nahi rokta. `blocksCheckout` true hota to priority high hoti. Severity high us if se nahi badalti.

| | Severity | Priority |
| --- | --- | --- |
| Kya hai | Bug kitna bura hai | Use kab theek karna hai |
| Syntax | `high-severity` | `medium-priority` |
| Kab use karo | Impact likhna ho | Aaj ka order likhna ho |
| Speed ya memory | Fact, calendar se nahi hilta | Order, aaj ke blocker se hil sakta hai |
| Common pitfall | Checkout chalta hai isliye severity low bolna | High severity ko hamesha aaj ki pehli fix maan lena |

Impact likhna ho to severity chuno, kyunki woh batati hai bug kitna bura hai. Aaj kis order mein theek karna hai, yeh priority hai. Galat total pe dono alag rehte hain.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh state ka path aur do ranks print karte hain. Koi bug tracker yahan nahi chalta.

## Example

Pehla model paanch states ko ek path mein print karta hai. Order guess karo.

```java StatePath.java run
public class StatePath {
    public static void main(String[] args) {
        // lesson model: a bug is not closed until retest follows fixed
        System.out.println("new -> open -> fixed -> retest -> closed");
    }
}
```

Fixed ke baad closed aata hai ya retest? Guess karke output padho.

```output
new -> open -> fixed -> retest -> closed
```

Path `new` se shuru hota hai, jab note likha gaya ho. Phir `open`, phir `fixed`, phir `retest`, phir `closed`. `fixed` aur `closed` ke beech `retest` hai. Us beech ko hataoge to closed bina check ke reh jayega. Yeh ek line labels hain. Yeh kisi ticket ko khud move nahi karti.

Doosra model galat total ki do ranks print karta hai. Severity aur priority guess karo.

```java SeverityRank.java run
public class SeverityRank {
    public static void main(String[] args) {
        // lesson model: a wrong total is high severity and medium priority when checkout still works
        boolean blocksCheckout = false;
        String severity = "high-severity";
        String priority = blocksCheckout ? "high-priority" : "medium-priority";
        System.out.println(severity + " " + priority);
    }
}
```

Checkout aaj nahi rukta. Priority high hogi ya medium? Guess karke output padho.

```output
high-severity medium-priority
```

Severity `high-severity` hai kyunki total galat hai. Priority `medium-priority` hai kyunki `blocksCheckout` false hai. Checkout aaj chal raha hai, isliye yeh pehli fix nahi. Severity us false se low nahi hoti. Dono shabd ek line pe hain taaki aap unhe ek rank na bana do.

Khud try karo. Wahi galat total aaj checkout ko rok deta hai. Severity kya rahegi, aur priority kya hogi?

:::answer
Severity high rahegi, kyunki fee phir bhi jhooth hai. Priority high ho jayegi, kyunki checkout aaj ruk gaya. Severity calendar se nahi hilti. Priority order hai, isliye blocker aate hi woh aage badhti hai.
:::

## Common mistakes

- Fixed ko closed bol dena, bina retest ke.
- Retest pe naya data le aana aur purana total chhoot jaana.
- Galat total ko low severity bolna sirf isliye ki checkout chal raha hai.
- High severity ko hamesha aaj ki pehli fix maan lena.
- Retest fail hone pe bhi closed likh dena.

## Summary

- **States.** Bug new, open, fixed, retest, closed se guzarta hai.
- **Retest.** Fixed closed nahi hota jab tak koi change ko check na kare.
- **Severity.** Yeh batati hai bug kitna bura hai. Galat total high hai.
- **Priority.** Yeh batati hai fix kab aayegi. Checkout aaj chale to medium ho sakti hai.
- **Model.** Yeh programs path aur ranks dikhate hain. Yeh test tool nahi hain.

Agla chapter Bug Report hai. Wahan note aisa hoga ki doosra insaan use dobara chala sake.

## Practice

1. Developer ne change de diya aur aapne abhi chalaaya nahi. State fixed hai ya closed?

:::answer
State fixed hai. Closed tab hota hai jab retest wahi steps pe expected dekhe. Change aana aur change ka check alag hain. Beech ki retest hataoge to closed andaza ban jayega.
:::

2. Galat total checkout ko aaj nahi rokta. Severity aur priority kya likhoge?

:::answer
Severity high, kyunki fee jhooth hai. Priority medium, kyunki checkout aaj chal raha hai aur blocker pehle aayega. Dono ek number nahi hain. Kal yahi total blocker bane to priority badal sakti hai, severity nahi.
:::

## Interview Q&A

:::qa
Bug kis order mein states se guzarta hai?
---
Path new, open, fixed, retest, closed hai. New pe note hai. Open pe koi kaam dekh raha hai. Fixed pe change aa gaya hai. Retest us change ko check karta hai. Closed tab hota hai jab woh check expected se mile. Fixed ke baad seedha closed mat bolo.
:::

:::qa
Fixed aur closed alag kyun hain?
---
Fixed ka matlab change aa gaya. Closed ka matlab retest ne expected dekha. Change rule ko miss kar sakta hai, isliye beech mein check zaroori hai. Retest fail ho to closed mat likho. Wahi symptom phir dikhe to wahi bug zinda hai.
:::

:::qa
Severity aur priority mein farq kya hai?
---
Severity batati hai bug kitna bura hai. Priority batati hai use kab theek karna hai. Galat total high severity hai kyunki fee jhooth hai. Checkout aaj chale to priority medium ho sakti hai. Severity calendar se nahi hilti. Priority aaj ke blocker se hil sakti hai.
:::

:::qa
Retest pe data kyun nahi badalte?
---
Expected wahi hota hai jo bug note mein tha. Naya data doosra rule chhu sakta hai aur purana total chhoot sakta hai. Wahi steps, wahi data, nayi build. Data badla ho to aap alag case chala rahe ho, retest nahi.
:::

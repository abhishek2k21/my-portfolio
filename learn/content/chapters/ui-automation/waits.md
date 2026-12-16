---
title: "Waits"
slug: waits
section: ui-automation
description: "Wait tab rukta hai jab condition sach ho, ya jab timeout poora ho. Fixed sleep dono mein galat padta hai."
tags: ["wait", "timeout", "visible"]
code: java
template: concept
---

## Why it matters

Fixed sleep tab bhi rukta hai jab element pehle se aa chuka ho, aur machine dheemi ho to phir bhi jaldi kaam kar jaata hai. Condition wait tab tak rukta hai jab state sach ho, ya jab timeout poora ho jaaye. Interviewer poochta hai ki sleep suite ko dheela kyun banata hai aur phir bhi fail kyun chhod deta hai. Asli job mein login button kabhi jaldi dikhta hai aur kabhi timeout tak chhupa rehta hai. Is chapter mein koi browser start nahi hota, aur koi fixed sleep call bhi nahi chalti.

## Definition

Wait woh rukaav hai jo tab tak rukti hai jab ek condition sach ho jaaye, ya jab timeout poora ho jaaye. English mein isi rukaav ko wait kehte hain. Condition sach ka matlab yahan visible hai. Timeout ka matlab ticks khatam ho gaye aur element phir bhi chhupa hai.

Chhota example do alag checks hain. Pehli check mein element tick 2 par visible hota hai aur timeout 5 hai, isliye print `visible` hai. Doosri check mein element chhupa rehta hai aur timeout 3 hai, isliye print `timeout` hai. Dono mein sleep nahi hai.

## How it works

### Tick ek ginti hai, ghadi nahi

Is lesson mein tick ek number hai jo loop khud badhati hai. Yeh wall clock nahi hai aur yeh pause nahi hai. Program `visible` ya `timeout` print karta hai. Beech ke seconds print nahi hote, kyunki output fixed rehna chahiye. Asli suite mein har look ke beech thoda time hota hai. Yahan woh time gaya nahi, kyunki koi browser start nahi hota aur koi command output nahi hai. Chrome khulta hi nahi. Jo print hai woh program ka fixed result hai.

Loop ka shape seedha hai. Result pehle `timeout` rakho. Tick 1 se timeout tak chalo. Har tick par poocho ki element dikh raha hai ya nahi. Dikhe to result `visible` karo aur loop tod do. Na dikhe to agla tick. Loop khatam ho aur result ab bhi `timeout` ho to element kabhi nahi dikha. Yeh if hai, magic pause nahi. Aap state dete ho. Program state se faisla karta hai.

### Tick 2 par visible, timeout 5

Pehli check mein element tick 2 par visible hota hai. Timeout 5 hai. Tick 1 par abhi hidden hai, isliye loop aage badhta hai. Tick 2 par condition sach ho jaati hai. Result `visible` ban jaata hai aur `break` baaki ticks ko chhod deta hai. Tick 3, 4, aur 5 chalte hi nahi. Wahi wajah hai ki condition wali wait sasti padti hai jab element jaldi aa jaaye. Aapne limit 5 rakhi thi, par kaam 2 par khatam ho gaya. Limit sirf ceiling hai. Woh har baar poori kharch nahi hoti.

Agar element tick 1 par hi dikh jaaye to loop pehli look par ruk jaata hai. Timeout 5 phir bhi source mein likha rehta hai, par use kharch nahi hota. Yeh baat fixed sleep ke ult hai. Sleep ko jaldi khatam hone ka koi signal nahi milta. Woh apna poora number kharch karta hai, chahe button pehli look par hi maujood ho.

### Chhupa element, timeout 3

Doosri check mein element kabhi visible nahi hota. Flag false rehta hai. Timeout 3 hai. Tick 1, 2, aur 3 teeno par condition jhooth rehti hai. Break nahi chalta. Loop apni limit par khatam hota hai. Result wahi rehta hai jo shuru mein rakha tha, `timeout`. Teen looks ke baad check ruk jaati hai. Woh promise hai. Bina timeout ke loop hamesha ke liye ghoom sakta hai, aur suite kabhi aage nahi badhti. Timeout isliye failure ka cap hai, success ka number nahi.

Timeout bahut chhota ho to dheemi machine par sachcha button bhi fail dikhta hai. Timeout bahut bada ho to missing element der tak chhupa rehta hai aur log wait karte rehte hain. Condition success decide karti hai. Timeout sirf yeh decide karta hai ki kitni der tak poochte rahna hai. Dono numbers alag kaam karte hain. Unhe ek hi number mat banao.

### Fixed sleep dono taraf se galat hai

Fixed sleep ek number ke liye rukta hai, state ke liye nahi. Sleep 5 tab bhi 5 kharch karta hai jab element tick 2 par aa chuka ho. Suite dheeli ho jaati hai, kyunki har check bekaar ke ticks bhi jeeti hai. Ulti taraf yeh hai. Machine ko 6 chahiye aur sleep 5 hai to click tab hota hai jab element abhi chhupa hai. Check fail ho jaati hai, chahe thodi der baad button aa jaata. Sleep ne na time bachaya, na dheemi machine ko cover kiya. Isliye woh dono complaints ek saath laata hai.

Condition wali wait in dono ko alag rakhti hai. Jaldi visible ho to jaldi rukti hai. Dheemi machine par timeout tak poochti rehti hai. Is lesson ka pehla program wahi pehli complaint dikhata hai, bina sleep ke. Visible tick 2 hai, timeout 5 hai, print `visible` hai. Doosra program doosri sima dikhata hai. Element chhupa hai, timeout 3 hai, print `timeout` hai. Koi sleep call source mein nahi hai. Agla chapter page object hai. Wahan yeh wait action ke andar rahega. Yahan sirf faisla hai.

Explicit wait ek element ki ek condition hai. Yahi model hai. Implicit wait driver par ek default hota hai jo har find par lagta hai. Interview mein dono naam aate hain. Default har find ko dheela kar sakta hai, chahe us find ko wait chahiye hi na ho. Is lesson mein aap ek condition aur ek timeout dekhte ho. Wahi explicit soch hai.

| | Condition wait | Fixed sleep |
| --- | --- | --- |
| Kya hai | State sach ho ya timeout aaye | Ek fixed number tak rukna |
| Syntax | Tick par visible check, phir break | Poora number hamesha kharch |
| Kab use karo | Element late aa sakta hai | Is lesson mein use mat karo |
| Speed ya memory | Tick 2 par ruk jaati hai | Poora pause, dheemi machine par bhi fail |
| Common pitfall | Timeout itna chhota ki sachcha button fail ho | Jaldi element par bhi poora wait |

Condition wait chuno. Woh tab rukti hai jab element visible ho, aur tab bhi rukti hai jab timeout aa jaaye aur element na dikhe.

## Example

Pehla program tick 2 aur timeout 5 leta hai. Print se pehle guess karo.

```java EarlyVisible.java run
public class EarlyVisible {
    public static void main(String[] args) {
        // visible at tick 2, timeout 5, so the wait ends as visible
        int visibleAt = 2;
        int timeout = 5;
        String result = "timeout";
        int tick = 1;
        while (tick <= timeout) {
            if (tick == visibleAt) {
                result = "visible";
                break;
            }
            tick = tick + 1;
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
visible
```

Tick 1 par `visibleAt` se match nahi hota. Tick 2 par match hota hai. Result `visible` ban jaata hai aur break loop chhod deta hai. Tick 3 se 5 tak ka code chalta hi nahi. Isliye print `visible` hai, `timeout` nahi. Koi browser start nahi hua. Yeh command output nahi hai.

Doosra program element ko chhupa rakhta hai. Timeout 3 hai. Print se pehle guess karo.

```java StayHidden.java run
public class StayHidden {
    public static void main(String[] args) {
        // the element stays hidden, so timeout 3 ends the wait
        int timeout = 3;
        boolean shown = false;
        String result = "timeout";
        int tick = 1;
        while (tick <= timeout) {
            if (shown) {
                result = "visible";
                break;
            }
            tick = tick + 1;
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
timeout
```

`shown` false rehta hai, isliye if kabhi nahi chalta. Tick 1, 2, aur 3 khatam hote hain. Result shuru wala `timeout` hi rehta hai. Limit ne check ko rok diya. Element missing nahi bola gaya, kyunki yeh lesson sirf visible ya timeout print karti hai. Koi sleep call nahi hai. Koi browser start nahi hota.

Khud try karo. Visible tick 6 ho aur timeout 5 ho. Pehla program kya print karega?

:::answer
`timeout`. Tick 6 timeout 5 ke baad aata hai. Loop tick 5 par ruk jaata hai, aur `visibleAt` se match kabhi nahi hota. Bada sleep isko nahi bachata. Condition timeout ke andar sach honi chahiye.
:::

## Common mistakes

- Fixed sleep lagana aur sochna ki bada number dheemi machine ko bhi cover kar lega.
- Element tick 2 par aa chuka ho aur phir bhi poora pause kharch karna.
- Timeout ko success ka number samajhna. Woh sirf cap hai.
- Timeout itna chhota rakhna ki sachcha late button bhi fail ho jaaye.
- Hidden aur missing ko ek shabd bol dena, phir developer ko galat jagah bhej dena.

## Summary

- **Condition.** Wait tab rukti hai jab state sach ho, ya jab timeout poora ho jaaye.
- **Jaldi visible.** Tick 2 par element aa jaaye aur timeout 5 ho to baaki ticks chalte hi nahi.
- **Timeout.** Element chhupa rahe aur limit 3 ho to print timeout hai, loop hamesha nahi ghoomta.
- **Fixed sleep.** Woh poora number kharch karta hai, aur dheemi machine par phir bhi jaldi fail ho jaata hai.
- **Koi browser nahi.** Yeh chapter ticks ginta hai. Koi sleep call nahi, koi Chrome nahi.

Agla chapter Page Object hai. Wahan locator aur action ek class mein rahenge, aur test sirf action ko call karega.

## Practice

1. Element tick 2 par visible hota hai aur timeout 5 hai. Result kya hai, aur tick 4 kyun nahi chalta?

:::answer
Result `visible` hai. Tick 2 par condition sach ho jaati hai aur break loop tod deta hai. Tick 3, 4, aur 5 chalte hi nahi. Timeout 5 ceiling hai. Woh tabhi poora chalta hai jab element usse pehle na dikhe.
:::

2. Element har tick par chhupa hai aur timeout 3 hai. Fixed sleep 3 se yeh alag kyun hai?

:::answer
Print `timeout` hai, kyunki condition kabhi sach nahi hui. Fixed sleep 3 bhi teen ticks kharch karta, par woh state nahi poochta. Agar element tick 1 par dikh jaaye to condition wait ruk jaati hai aur sleep phir bhi poora number kharch karta hai.
:::

## Interview Q&A

:::qa
Wait aur fixed sleep mein farak kya hai?
---
Wait tab rukti hai jab condition sach ho, ya jab timeout aa jaaye. Fixed sleep ek number kharch karta hai, chahe element pehle se wahan ho. Machine us number se dheemi ho to sleep phir bhi jaldi kaam kar jaata hai aur check fail ho jaati hai. Isliye sleep suite ko dheela bhi banata hai aur galat bhi.
:::

:::qa
Timeout success kyun nahi hai?
---
Timeout sirf yeh cap hai ki loop kitni der tak poochta rahe. Success tab hai jab element visible ho. Pehle program mein timeout 5 hai aur result visible hai, kyunki tick 2 par condition sach ho gayi. Doosre program mein timeout 3 result khud hai, kyunki element chhupa hi raha. Dono numbers ka kaam alag hai.
:::

:::qa
Explicit wait kya hai?
---
Explicit wait ek element ki ek condition hai, ek timeout ke saath. Is lesson ka loop wahi model hai. Implicit wait driver par default hota hai aur har find par lag sakta hai, chahe us find ko rukaav chahiye na ho. Interview mein bolo ki aap condition ko us element par lagate ho jise aap dekhna chahte ho.
:::

:::qa
Yeh chapter browser kyun nahi kholta?
---
Ticks source mein likhe hain, isliye result har run par same rehta hai. Koi Chrome start nahi hota aur koi sleep call nahi chalti. Print visible ya timeout hai. Yeh command output nahi hai. Asli driver baad mein yahi faisla karega, lekin yeh page us jar ko import nahi karti.
:::

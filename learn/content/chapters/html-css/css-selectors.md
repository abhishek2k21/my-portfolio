---
title: "CSS selectors"
slug: css-selectors
section: html-css
code: none
description: "Selector, declaration, cascade, aur specificity zero se."
tags: [css, selector, cascade, specificity]
---

## Introduction

CSS woh language hai jo HTML elements ko dikhti hai, unka matlab nahi badalti. Ek selector batata hai kaun se elements pe rule lagega. Selector ka matlab hai pattern jo tree ke nodes se match karta hai. Is chapter mein aap type, class, aur id selectors seekhoge, phir cascade aur specificity. Cascade woh process hai jisse browser ek hi property ke kai rules mein se ek winner chunta hai. Specificity us winner ko tai karne ka ek hissa hai, poora cascade nahi.

Browser pehle se ek user agent stylesheet lata hai. Isi liye h1 bada dikhta hai aur link neela, chahe aapne CSS na likhi ho. Aapki file un defaults ko override karti hai jab aapka selector match kare aur aap wahi property set karo. Agar aap color set nahi karte, to dusra rule color nahi jeetta. Har property alag decide hoti hai. Yeh idea abhi pakad lo, taaki baad mein flex aur grid mein confusion na ho.

## 1. Selector kya hota hai

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Selector kya hota hai
subtitle: Jaise Myntra ek price rule dikhaye
nodes: Selector | Property | Value
captions: who | what | how
pill: ok | focus
step: 1. Who matches | Selector elements ko chunta hai. | focus: 0
step: 2. Which property | Property woh cheez hai jo badal rahi hai, jaise color. | focus: 1
step: 3. The value | Value naya setting hai. | focus: 2
:::

### 1.1 Rule ke hisse

:::steps
title: Rule ke hisse
subtitle: Jaise Myntra aur Rule ke hisse
nodes: Selector | Property | Value
captions: who | what | how
pill: ok | focus
step: 1. Who matches | Selector elements ko chunta hai. | focus: 0
step: 2. Which property | Property woh cheez hai jo badal rahi hai, jaise color. | focus: 1
step: 3. The value | Value naya setting hai. | focus: 2
:::

Ek CSS rule selector se shuru hota hai aur curly braces mein declarations hoti hain. Declaration `property: value;` hoti hai. `p { color: #222222; }` ka matlab hai har paragraph ka text color yeh dark gray ho. Selector `p` hai, property `color` hai, value `#222222` hai. Semicolon declaration khatam karta hai. Ek rule mein kai declarations ho sakti hain. Woh ek saath jeetti ya haarti nahi. Color alag decide hota hai, margin alag. Isliye ek hi rule ka half apply ho sakta hai agar doosri property kahin aur se strong ho.

Selector tabhi kaam karta hai jab tree mein koi element match kare. Galat naam, jaise `prize` ki jagah class `price`, kisi pe nahi lagta aur error bhi loudly nahi aata. Browser use skip kar deta hai. Isliye HTML ki class aur CSS ka selector same spelling hone chahiye. CSS case-sensitive hoti hai class aur id ke liye HTML documents mein. `.Price` aur `.price` alag hain. Comments `/* like this */` hote hain. Double slash comment CSS mein nahi chalta.

### 1.2 Kahan likha jata hai

:::steps
title: Kahan likha jata hai
subtitle: Jaise Myntra aur Kahan likha jata hai
nodes: File | link | style
captions: sheet | head | avoid
pill: ok | focus
step: 1. A separate file | Zyadatar CSS apni file mein rehti hai. | focus: 0
step: 2. Link it | head ka link tag us file ko jodta hai. | focus: 1
step: 3. Avoid inline | style attribute chhoti jagah pe hi socho. | focus: 2
:::

Sabse saaf jagah ek alag `.css` file hai. HTML ke head mein `<link rel="stylesheet" href="ShirtCard.css">` us file ko jodta hai. Browser HTML parse karta hai, link dekhta hai, aur CSS apply karta hai. Ek hi file kai pages share kar sakti hai. `<style>` block bhi head mein chalega, lekin badi site pe woh mix ho jata hai. `style` attribute element pe inline declaration hai. Woh selector nahi hai. Woh normal author selectors se strong hota hai, isliye baad mein override karna mushkil hai. Shuruat mein alag file rakho.

User agent stylesheet pehli layer hai. Aapki author stylesheet uske baad aati hai. Jab dono same property set karte hain aur aapka selector match karta hai, aapki normal declaration user agent ki normal declaration ko hara deti hai. Link ka blue color isi tarah override hota hai. Agar aap kuch nahi likhte, user agent ka rule dikhta hai. Yeh cascade ka pehla practical hissa hai: origin. Author origin aapka CSS hai. User agent origin browser ka default hai.

Yeh ek product card hai jisme id, class, aur do paragraphs hain. CSS file inhi ko select karegi. Yeh run nahi hoti.

```html ShirtCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Linen shirt</title>
  <link rel="stylesheet" href="ShirtCard.css">
</head>
<body>
  <article id="hero" class="card">
    <h1>Linen shirt</h1>
    <p class="price">₹999</p>
    <p>Teaching price, not a live offer.</p>
  </article>
</body>
</html>
```

## 2. Type, class, aur id

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Type, class, aur id
subtitle: Jaise Myntra ek shirt card dikhaye
nodes: Name | All | Broad
captions: p | every | careful
pill: ok | focus
step: 1. The tag name | Type selector element ke naam se match karta hai. | focus: 0
step: 2. Every match | p har paragraph pe lagta hai. | focus: 1
step: 3. Often too broad | Poore page ka p tabhi likho jab sach mein sab same hon. | focus: 2
:::

### 2.1 Type selector

:::steps
title: Type selector
subtitle: Jaise Myntra aur Type selector
nodes: Name | All | Broad
captions: p | every | careful
pill: ok | focus
step: 1. The tag name | Type selector element ke naam se match karta hai. | focus: 0
step: 2. Every match | p har paragraph pe lagta hai. | focus: 1
step: 3. Often too broad | Poore page ka p tabhi likho jab sach mein sab same hon. | focus: 2
:::

Type selector tag name hota hai: `p`, `h1`, `article`, `a`. Yeh har us naam ke element se match karta hai, page ke kisi bhi hisse mein, jab tak aap use combinator se narrow na karo. `p { color: #222222; }` hero card ke price paragraph pe bhi lagta hai aur neeche wale teaching line pe bhi. Yeh tab theek hai jab har paragraph ka base color same ho. Yeh tab galat hai jab aap sirf price ka color badalna chahte ho. Uske liye class hai. Type selector specificity mein sabse halka hota hai.

Universal selector `*` har element se match karta hai. Iska specificity weight zero hai, combinators ki tarah. `* { box-sizing: border-box; }` ek common reset hai, jo agle chapter mein aayega. Use rang dene ke liye mat use karo, kyunki woh buttons aur inputs sab ko rang de dega. Attribute selector bhi hota hai, jaise `a[href]` sirf un anchors pe jo href rakhte hain. Woh class jitna weight rakhta hai. Abhi type aur class se kaam chalao, attribute selector yaad rakho jab input type se select karna ho.

### 2.2 class aur id

:::steps
title: class aur id
subtitle: Jaise Myntra aur class aur id
nodes: class | id | Many
captions: group | one | reuse
pill: ok | focus
step: 1. A group | class kai elements pe lag sakti hai. | focus: 0
step: 2. One name | id page pe ek element ka hona chahiye. | focus: 1
step: 3. Reuse the class | Naya look ho to nayi class, naya id nahi. | focus: 2
:::

Class selector dot se likha jata hai: `.price`. Woh har element se match karta hai jiski class list mein price ho. HTML mein `class="card price"` do classes hain. CSS mein `.card` aur `.price` alag selectors hain. Ek element kai classes le sakta hai. Id selector hash se likha jata hai: `#hero`. Id page pe unique hona chahiye. Do elements ko same id dena HTML ki galti hai, chahe CSS phir bhi pehle wale ko pakad le. Styling ke liye class prefer karo. Id tab rakho jab page ko us ek jagah pe jump karna ho, jaise `href="#hero"`.

Class ka naam kaam bataye, rang nahi. `.price` theek hai. `.green` kal ko tab toot jayega jab design brown ho jaye. Ek class ek kaam kare. Agar price bold bhi hai aur green bhi, woh ek hi component class mein reh sakte hain jab woh hamesha saath aate hain. Id selector bahut strong hota hai. `#hero p` ko override karne ke liye aapko aur id chahiye ya !important, jo dono mehnge hain. Isliye card ke andar ke hisse class se select karo, id se poora tree nahi.

## 3. Combinators

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Combinators
subtitle: Jaise Myntra ek card ke andar ka p dikhaye
nodes: Space | Child | Group
captions: inside | direct | comma
pill: ok | focus
step: 1. Anywhere inside | Space descendant hai, kitni bhi gehrai. | focus: 0
step: 2. Direct child only | Greater-than sirf seedha child hai. | focus: 1
step: 3. Same declarations | Comma kai selectors ko ek rule deta hai. | focus: 2
:::

### 3.1 Descendant aur child

:::steps
title: Descendant aur child
subtitle: Jaise Myntra aur Descendant aur child
nodes: Space | Child | Group
captions: inside | direct | comma
pill: ok | focus
step: 1. Anywhere inside | Space descendant hai, kitni bhi gehrai. | focus: 0
step: 2. Direct child only | Greater-than sirf seedha child hai. | focus: 1
step: 3. Same declarations | Comma kai selectors ko ek rule deta hai. | focus: 2
:::

`article p` descendant combinator hai. Beech ka space matlab hai p article ke andar kahin bhi ho. `article > p` child combinator hai. Yeh sirf woh p hai jo article ka seedha child ho, pote nahi. Card ke structure mein price paragraph seedha child hai, isliye dono match karte hain. Agar aap price ko ek div ke andar daal do, to `article > p` usse miss kar dega aur `article p` phir bhi pakdega. Combinator khud specificity nahi badhata. Weight un selectors ka hai jo uske dono taraf hain.

`h1, h2 { font-family: Georgia, serif; }` grouping hai. Comma ka matlab hai yeh declarations dono selectors pe lagti hain. Yeh ek selector nahi hai jo h1 aur h2 dono ko ek saath mangta ho. Har hissa alag match karta hai. Adjacent sibling `h1 + p` woh p hai jo h1 ke turant baad ho. General sibling `h1 ~ p` woh p hai jo h1 ke baad ho, beech mein kuch aur ho sakta hai. Yeh tab kaam aate hain jab aap class na lagana chahein. Class aksar clearly hoti hai. Sibling selectors structure ke tootne pe toot jaate hain.

### 3.2 Pseudo-class

:::steps
title: Pseudo-class
subtitle: Jaise Myntra aur Pseudo-class
nodes: :hover | :focus-visible | Weight
captions: pointer | keyboard | like a class
pill: ok | focus
step: 1. Pointer | :hover tab match karta hai jab pointer upar ho. | focus: 0
step: 2. Keyboard focus | :focus-visible keyboard focus pe match karta hai. | focus: 1
step: 3. Same weight as a class | Pseudo-class class jitna count hota hai. | focus: 2
:::

Pseudo-class element ki state ya position batati hai. `:hover` tab match karta hai jab pointer element ke upar ho. `:focus-visible` tab jab element keyboard se focus ho aur browser ko ring dikhana chahiye. Yeh accessibility chapter mein gehra hai. Abhi itna jaano ki `:focus-visible` ek class jitni specificity rakhta hai. `a:hover` ka tuple ek type aur ek pseudo-class hai, yaani class wale column mein ek. Pseudo-element `::before` type wale column mein count hota hai. Dono ko mix mat karo. Ek colon pseudo-class, do colon pseudo-element.

`:first-child` apne parent ka pehla child hone pe match karta hai. Yeh pehla p nahi, pehla element. Agar article ka pehla child h1 hai, to `p:first-child` match nahi karega. `p:first-of-type` pehla p hai. Yeh farak bugs banata hai. State selectors ko layout ke liye mat use karo. Hover se size itna mat badlao ki page jump kare. Aur :hover akela mobile pe unreliable hai, kyunki touch pe hover atak sakta hai. Keyboard focus ko hover se replace mat karo.

## 4. Cascade aur specificity

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Cascade aur specificity
subtitle: Jaise Myntra ek color ka winner dikhaye
nodes: Origin | Specificity | Order
captions: layer | tuple | later
pill: ok | focus
step: 1. Origin and importance | Pehle yeh dekho kaun si layer hai, author ya user agent. | focus: 0
step: 2. Specificity | Phir matching rules ka tuple compare karo. | focus: 1
step: 3. Source order | Tuple same ho to jo rule baad mein hai woh jeetta hai. | focus: 2
:::

### 4.1 Cascade winner chunta hai

:::steps
title: Cascade winner chunta hai
subtitle: Jaise Myntra aur Cascade winner chunta hai
nodes: Origin | Specificity | Order
captions: layer | tuple | later
pill: ok | focus
step: 1. Origin and importance | Pehle yeh dekho kaun si layer hai, author ya user agent. | focus: 0
step: 2. Specificity | Phir matching rules ka tuple compare karo. | focus: 1
step: 3. Source order | Tuple same ho to jo rule baad mein hai woh jeetta hai. | focus: 2
:::

Cascade ka matlab hai ek element ki ek property ke liye ek computed winner. Kai declarations match kar sakti hain. Browser unhe sort karta hai. Pehle origin aur importance. Aapki normal author style user agent ki normal style ko hara deti hai. `!important` importance badal deta hai. Yeh specificity ka point nahi hai. Author stylesheet ka !important normal inline style ko bhi hara sakta hai. Isliye !important rare rakho. Woh agli file ko band kar deta hai. Normal inline `style` attribute normal selectors ko hara deta hai. Shuruat mein inline style mat likho.

Jab origin aur importance same hon, specificity compare hoti hai. Jab woh bhi same ho, jo declaration stylesheet mein baad mein aati hai woh jeetti hai. Link tag ka order bhi source order hai. Jo file baad mein link hai, uski same-specificity declaration pehle wali file ko hara deti hai. Har property alag cascade chalti hai. Sample CSS mein `.price` color set karta hai aur `#hero .price` letter-spacing set karta hai. Id wala rule color ke winner ko nahi badalta, kyunki woh color declare hi nahi karta. Jo property likhi hi nahi, woh race mein nahi hai.

### 4.2 Specificity ek tuple hai

:::steps
title: Specificity ek tuple hai
subtitle: Jaise Myntra aur Specificity ek tuple hai
nodes: Id | Class | Type
captions: first | second | third
pill: ok | focus
step: 1. Count ids | Pehla number id selectors ka hai. | focus: 0
step: 2. Count classes | Doosra number class, attribute, aur pseudo-class ka hai. | focus: 1
step: 3. Count types | Teesra number type aur pseudo-element ka hai. | focus: 2
:::

Specificity teen numbers ka tuple hai, left se compare hota hai, add karke ek score nahi. Pehla number id selectors ka count hai. Doosra number class selectors, attribute selectors, aur pseudo-classes ka count hai. Teesra number type selectors aur pseudo-elements ka count hai. `p` hai (0, 0, 1). `.price` hai (0, 1, 0). `#hero .price` hai (1, 1, 0). Ek id kitni bhi classes ko hara deta hai. Gyarah classes ek id ko nahi hara tin. Isliye ise 100, 10, 1 ke points mat sikho. Woh base-ten hisaab galat ho jata hai.

Sample mein price paragraph pe `p` aur `.price` dono color set karte hain. `.price` jeetta hai, isliye text green hai, gray nahi. `article p` margin set karta hai. Uski specificity (0, 0, 2) hai, do type selectors. Woh color ki race mein nahi hai. Inheritance alag step hai. color inherit hota hai, margin nahi. Agar child pe koi color declaration match na kare, to parent ka color dikh sakta hai. Parent ke selector ki specificity child pe add nahi hoti. Jo rule match hi nahi karta, uski specificity zero nahi, woh list mein hai hi nahi.

In rules mein type, class, aur id selectors hain. Color sirf un declarations se aata hai jo color set karti hain. Yeh file execute nahi hoti.

```css ShirtCard.css
p {
  color: #222222;
}
.price {
  color: #0a7a28;
  font-weight: 700;
}
#hero .price {
  letter-spacing: 0.02em;
}
article p {
  margin-bottom: 0.5rem;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A selector is a pattern that matches elements. | Selector pattern hai.
line: A declaration sets one property. | Declaration ek property set karti hai.
line: The cascade picks one winner for each property. | Cascade har property ka ek winner chunta hai.
line: Specificity is a tuple, not a pile of points. | Specificity tuple hai, points nahi.
line: One id beats any number of classes. | Ek id kitni bhi classes se aage hai.
line: If specificity ties, the later rule wins. | Specificity same ho to baad wala rule jeetta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Selector kya hota hai.** Ek CSS rule selector se shuru hota hai aur curly braces mein declarations hoti hain. Declaration `property: value;` hoti hai. `p { color: #222222; }` ka matlab hai har paragraph ka text color yeh dark gray ho. Selector `p` hai, property `color` hai, value `#222222` hai. Semicolon declaration khatam karta hai. Ek rule mein kai declarations ho sakti hain. Woh ek saath jeetti ya haarti nahi. Color alag decide hota hai, margin alag. Isliye ek hi rule ka half apply ho sakta hai agar doosri property kahin aur se strong ho.
- **2. Type, class, aur id.** Type selector tag name hota hai: `p`, `h1`, `article`, `a`. Yeh har us naam ke element se match karta hai, page ke kisi bhi hisse mein, jab tak aap use combinator se narrow na karo. `p { color: #222222; }` hero card ke price paragraph pe bhi lagta hai aur neeche wale teaching line pe bhi. Yeh tab theek hai jab har paragraph ka base color same ho. Yeh tab galat hai jab aap sirf price ka color badalna chahte ho. Uske liye class hai. Type selector specificity mein sabse halka hota hai.
- **3. Combinators.** `article p` descendant combinator hai. Beech ka space matlab hai p article ke andar kahin bhi ho. `article > p` child combinator hai. Yeh sirf woh p hai jo article ka seedha child ho, pote nahi. Card ke structure mein price paragraph seedha child hai, isliye dono match karte hain. Agar aap price ko ek div ke andar daal do, to `article > p` usse miss kar dega aur `article p` phir bhi pakdega. Combinator khud specificity nahi badhata. Weight un selectors ka hai jo uske dono taraf hain.
- **4. Cascade aur specificity.** Cascade ka matlab hai ek element ki ek property ke liye ek computed winner. Kai declarations match kar sakti hain. Browser unhe sort karta hai. Pehle origin aur importance. Aapki normal author style user agent ki normal style ko hara deti hai. `!important` importance badal deta hai. Yeh specificity ka point nahi hai. Author stylesheet ka !important normal inline style ko bhi hara sakta hai. Isliye !important rare rakho. Woh agli file ko band kar deta hai. Normal inline `style` attribute normal selectors ko hara deta hai. Shuruat mein inline style mat likho.

## Practice Questions

1. Selector aur declaration mein farak kya hai?

:::answer
**Jawab:** Selector elements chunta hai. Declaration ek property aur uski value hai.

1. Rule mein kai declarations ho sakti hain.
2. Har property alag cascade hoti hai.
3. Semicolon declaration khatam karta hai.

**Edges:** Jo property likhi hi nahi, woh race mein nahi hai.
:::

2. class aur id styling mein kaun prefer karte ho?

:::answer
**Jawab:** Class prefer karo. Id bahut strong hai aur page pe unique hona chahiye.

1. Ek element pe kai classes ho sakti hain.
2. Do elements ka same id HTML ki galti hai.
3. Id jump ke liye rakho, jaise #hero.

**Edges:** .Price aur .price alag selectors hain.
:::

3. article p aur article > p mein kya farak hai?

:::answer
**Jawab:** Space kahin bhi andar ka descendant hai. > sirf seedha child hai.

1. Combinator khud weight add nahi karta.
2. Beech mein div aane pe child selector toot sakta hai.
3. Comma grouping alag selectors ko ek rule deta hai.

**Edges:** h1 + p sirf turant baad wale sibling ko pakadta hai.
:::

4. Cascade mein pehle kya compare hota hai?

:::answer
**Jawab:** Pehle origin aur importance, phir specificity, phir source order.

1. Author normal user agent normal ko hara deta hai.
2. !important importance hai, specificity point nahi.
3. Same tuple pe baad wala rule jeetta hai.

**Edges:** Normal inline style normal selectors ko hara deta hai.
:::

5. .price aur p dono color set karein to kaun jeetta hai?

:::answer
**Jawab:** .price jeetta hai kyunki class type se strong hai.

1. p ki specificity (0, 0, 1) hai.
2. .price ki specificity (0, 1, 0) hai.
3. Left se compare karo, points add mat karo.

**Edges:** #hero .price color set nahi karta to color ki race mein nahi hai.
:::

6. Ek id gyarah classes se kyun nahi haarata?

:::answer
**Jawab:** Specificity tuple hai. Id wala number pehle compare hota hai, classes ka total usse aage nahi badhta.

1. Pehla number ids ka hai.
2. Doosra number classes ka hai.
3. Base-ten 100 plus 10 galat model hai.

**Edges:** * aur combinator weight zero rakhte hain.
:::

## Assignment

ShirtCard.html mein ek article rakho jiska id hero ho aur class card ho. Usme h1, ek p.price, aur ek normal p ho. ShirtCard.css mein p ka color dark gray rakho, .price ka color green aur font-weight 700, aur article p ka margin-bottom rakho. #hero .price se sirf letter-spacing set karo, color nahi. Browser mein dekho ki price green hai aur dusra paragraph gray. Phir .price ko p se pehle likh kar bhi green rehta hai ya nahi, yeh note karo. Specificity tuple teen numbers mein likho, points mein nahi.

## Q&A

:::qa
CSS selector kya hota hai?
---
Selector ek pattern hai jo HTML tree ke elements se match karta hai. Rule ka baki hissa declarations hain, property aur value. Selector yeh chunta hai ki declaration kahan lagegi.

Agar koi element match na kare to rule chupchap skip ho jata hai. Class ki spelling HTML aur CSS mein same honi chahiye. Galat selector aksar loud error nahi deta.
:::

:::qa
User agent stylesheet kyun dikhti hai?
---
Browser ek default CSS lekar aata hai. Isi se h1 bada hai aur link neela hai. Yeh user agent origin hai. Aapki file author origin hai.

Jab aap same property set karte ho aur selector match karta hai, aapki normal declaration us default ko hara deti hai. Kuch na likho to default dikhta hai.
:::

:::qa
Cascade kis order mein decide karta hai?
---
Pehle origin aur importance, phir specificity, phir source order. !important importance badalta hai. Woh specificity ka extra point nahi hai. Normal inline style normal selectors se strong hota hai.

Same specificity pe jo declaration baad mein aati hai woh jeetti hai. Link files ka order bhi isi mein shamil hai. Har property ki apni race hoti hai.
:::

:::qa
Specificity ko points kyun nahi maanna chahiye?
---
Yeh teen numbers ka tuple hai: ids, phir classes, phir types. Left wala number pehle compare hota hai. Ek id kitni bhi classes ko hara deta hai.

100, 10, aur 1 wala hisaab gyarah classes ko ek id se bada dikha deta hai, jo galat hai. * aur combinators weight nahi jodte.
:::

:::qa
Inheritance cascade se alag kaise hai?
---
Cascade matching declarations mein se winner chunta hai. Inheritance tab aati hai jab us element pe us property ki koi declaration na ho aur property inherit karti ho. color inherit hota hai. margin nahi.

Parent ke selector ki specificity child pe add nahi hoti. Child pe apni declaration ho to parent ka inherited color use nahi hota. Sample mein .price apna color jeetta hai.
:::

:::qa
#hero .price color kyun nahi jeetta jab woh letter-spacing set karta hai?
---
Woh rule color declare nahi karta. Cascade sirf un declarations ko dekhta hai jo us property ko set karti hain. Letter-spacing ki race alag hai.

Color ki race mein p aur .price hain. Class type se strong hai, isliye green jeetta hai. Id wala selector us race mein tab aata jab woh color likhe.
:::


---
title: "Semantic HTML"
slug: semantic-html
section: html-css
code: none
description: "div ki jagah sahi naam: landmarks, article, aur button versus link."
tags: [html, semantic, landmarks, button]
---

## Introduction

Semantic ka matlab hai ki tag ka naam uske kaam se milta ho. div ek khali dabba hai. Woh block banata hai, lekin yeh nahi kehta ki yeh navigation hai ya train ki row. Jab aap sahi naam chunte ho, browser, search tools, aur screen reader us hisse ko pehchaan sakte hain. CSS us hisse ko rang de sakti hai, lekin rang naam nahi banata. Is chapter mein aap landmarks aur chhote content tags seekhoge.

Galat naam se page dikhta to hai, samajhta nahi. Ek link jo button jaisa paint hai phir bhi link hai, agar uspe href hai. Ek div jisme click listener hai button nahi banta jab tak aap button na likho. Shuruat mein paanch landmarks yaad rakho: header, nav, main, aur footer, aur zarurat pe aside. Phir article aur section ka farak. Naam pehle, class baad mein.

## 1. Naam kyun matter karta hai

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Naam kyun matter karta hai
subtitle: Jaise IRCTC ek train ki row dikhaye
nodes: div | span | Name
captions: block box | inline box | meaning
pill: ok | focus
step: 1. Generic block | div ka koi khud ka matlab nahi hota. | focus: 0
step: 2. Generic inline | span ek line ke andar ka khali tukda hai. | focus: 1
step: 3. Prefer a real name | Jab koi semantic tag fit ho, div mat chuno. | focus: 2
:::

### 1.1 div aur span

:::steps
title: div aur span
subtitle: Jaise IRCTC aur div aur span
nodes: div | span | Name
captions: block box | inline box | meaning
pill: ok | focus
step: 1. Generic block | div ka koi khud ka matlab nahi hota. | focus: 0
step: 2. Generic inline | span ek line ke andar ka khali tukda hai. | focus: 1
step: 3. Prefer a real name | Jab koi semantic tag fit ho, div mat chuno. | focus: 2
:::

div ek generic block container hai. Usme koi built-in meaning nahi hai. span generic inline container hai, jo ek sentence ke andar chhote tukde ke liye hai. Dono tab theek hain jab koi semantic element fit na ho, jaise sirf layout ke liye ek wrapper. Agar tukda navigation hai, nav likho. Agar tukda page ka mukhya content hai, main likho. Class se styling karo, matlab class se mat banao. `class="nav"` wala div screen reader ke liye navigation landmark nahi banta.

Har cheez ko div banana aasan hai aur baad mein mehnga padta hai. Aap khud bhool jaate ho ki kaun sa dabba kya tha. CSS selectors lambi ho jati hain. Assistive tech ko jump karne ke landmarks nahi milte. Isliye pehle sawal yeh hai: kya is tukde ka HTML mein naam hai? Agar haan, woh tag use karo. Agar nahi, tab div ya span. Semantic tags extra nahi hain. Woh document ko padhne layak banate hain bina kisi script ke.

### 1.2 Heading ab bhi level hai

:::steps
title: Heading ab bhi level hai
subtitle: Jaise IRCTC aur Heading ab bhi level hai
nodes: section | h2 | Order
captions: group | name | no skip
pill: ok | focus
step: 1. Group with section | section ek topic ka group hai. | focus: 0
step: 2. Name it with a heading | Us group mein ek heading honi chahiye. | focus: 1
step: 3. Keep the order | Browsers section se outline khud nahi banate. | focus: 2
:::

Purane HTML5 outline algorithm ka idea yeh tha ki section nesting se heading level khud ban jayega. Browsers ne use implement nahi kiya. Isliye aaj bhi aap h1, h2, h3 ko document order mein likho aur level skip mat karo. section ek thematic group hai aur usme aksar ek heading hoti hai. Heading group ka naam hai. Bina heading ke section sirf ek div jaisa ho jata hai, bas naam alag hai. Section ko sirf border ke liye mat kholo.

Article ke andar bhi heading honi chahiye jo us article ka title ho. Page ka h1 aksar main topic hota hai. Agar page pe kai articles hain, har article ka title h2 ho sakta hai aur page ka h1 board ka naam. Yeh practical pattern hai. Har article mein naya h1 daal dena outline ko flat nahi banata browsers ke liye, kyunki woh nesting se level nahi nikalte. Ranked headings likho, section sirf group ke liye.

## 2. Landmarks

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Landmarks
subtitle: Jaise IRCTC ek board ka header dikhaye
nodes: header | main | footer
captions: top | primary | end
pill: ok | focus
step: 1. Top of the page | Body ka header banner jaisa landmark ho sakta hai. | focus: 0
step: 2. Primary content | main page ka mukhya hissa hai, ek baar. | focus: 1
step: 3. End matter | Body ka footer contentinfo ho sakta hai. | focus: 2
:::

### 2.1 header nav main footer

:::steps
title: header nav main footer
subtitle: Jaise IRCTC aur header nav main footer
nodes: header | main | footer
captions: top | primary | end
pill: ok | focus
step: 1. Top of the page | Body ka header banner jaisa landmark ho sakta hai. | focus: 0
step: 2. Primary content | main page ka mukhya hissa hai, ek baar. | focus: 1
step: 3. End matter | Body ka footer contentinfo ho sakta hai. | focus: 2
:::

header introductory content hai. Body ka seedha header aksar page ka banner hota hai: site ka naam aur navigation. Article ke andar ka header us article ka hota hai, poore page ka banner nahi. nav major navigation links ka hissa hai. Har chhoti link list ko nav mat banao. Footer page ke aakhir ka content hai, jaise ek short note. Body ka footer contentinfo landmark ban sakta hai. Article ke andar ka footer us article ka hota hai, poore site ka copyright block nahi.

main page ka dominant content hai. Ek page pe ek hi visible main rakho. main ko header, nav, footer, article, ya aside ke andar mat rakho. Spec yeh mana karta hai. Main ke andar articles ho sakte hain. Screen reader user landmarks ki list se seedha main pe kood sakta hai, poora header sunne ke bina. Isliye banner, navigation, main, aur contentinfo ko sahi tags se banao. Div se yeh jumps nahi bante.

Yeh landmark tags ka chhota board hai: header, nav, main, article, time, aur footer. Yeh IRCTC ka asli page nahi hai aur yahan run nahi hota.

```html TrainBoard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Train board</title>
</head>
<body>
  <header>
    <p>Public train board</p>
    <nav>
      <a href="#trains">Trains</a>
    </nav>
  </header>
  <main id="trains">
    <article>
      <h1>12627 Karnataka Express</h1>
      <p>A teaching row, not a live timetable.</p>
      <p>Departs <time datetime="2026-12-06T20:00">6 Dec, 8:00 pm</time>.</p>
    </article>
  </main>
  <footer>
    <p>Times on a public board can change.</p>
  </footer>
</body>
</html>
```

### 2.2 aside

:::steps
title: aside
subtitle: Jaise IRCTC aur aside
nodes: Main point | aside | Related
captions: primary | side | not required
pill: ok | focus
step: 1. The primary point | Pehle main content likho. | focus: 0
step: 2. The side note | aside woh baat hai jo related hai par mukhya nahi. | focus: 1
step: 3. Keep it optional | Aside hatane pe article phir bhi samajh aaye. | focus: 2
:::

aside tangentially related content hai. Train ki row ke bagal mein 'platform can change' ek aside ho sakta hai. Agar woh note hata do aur article phir bhi samajh aaye, to aside sahi choice thi. Agar note ke bina article adhoora hai, to woh aside nahi, article ka hissa hai. Page level aside complementary landmark ban sakta hai. Article ke andar ka aside us article se related side note hai. Ise sirf sidebar layout ke liye mat use karo. Layout CSS ka kaam hai. Aside ka matlab side note hai.

Landmarks ko ek doosre mein mat ghuma do. Nav ke andar main nahi aata. Footer ke andar doosra page banner nahi aata. Ek chhote teaching page pe structure seedha rakho: header with nav, phir main, phir footer. Zyada wrappers se landmark list noisy ho jati hai. Do nav tab theek hain jab ek primary ho aur ek footer links, lekin dono ko alag accessible name chahiye warna screen reader dono ko sirf navigation kehta hai. Woh naam aria-label se aata hai, jo agle topics mein gehra hai. Abhi ek nav kaafi hai.

## 3. article aur section

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: article aur section
subtitle: Jaise IRCTC ek train article dikhaye
nodes: Whole | article | Heading
captions: reusable | one item | title
pill: ok | focus
step: 1. Could stand alone | Article akela bhi samajh aana chahiye. | focus: 0
step: 2. One item | Ek train ki row ek article ho sakti hai. | focus: 1
step: 3. Give it a title | Article ke andar heading rakho. | focus: 2
:::

### 3.1 article kab

:::steps
title: article kab
subtitle: Jaise IRCTC aur article kab
nodes: Whole | article | Heading
captions: reusable | one item | title
pill: ok | focus
step: 1. Could stand alone | Article akela bhi samajh aana chahiye. | focus: 0
step: 2. One item | Ek train ki row ek article ho sakti hai. | focus: 1
step: 3. Give it a title | Article ke andar heading rakho. | focus: 2
:::

article ek self-contained composition hai. Use alag se padha ja sake, jaise ek train ki row, ek news item, ya ek comment. Poora page article nahi hota jab tak woh khud ek composition na ho. Ek list of trains mein har row article ho sakti hai kyunki har row ka apna number aur time hai. Sirf ek div of text jo page ke beech mein hai article nahi, jab tak woh akela distribute na ho sake. Article ke andar header, p, aur footer ho sakte hain. Unka matlab us article tak limited hai.

section thematic group hai jo article jitna independent nahi hota. Ek article ke andar 'timings' aur 'coach position' do sections ho sakte hain, dono ke apne headings. Section ko article mat keh do sirf isliye ki aapko naya box chahiye. Sawal yeh hai: kya yeh tukda akela feed mein ja sakta hai? Agar haan, article. Agar yeh sirf usi page ke hisse ka group hai, section. Agar koi naam hi nahi hai, div. Yeh teen sawal zyadatar choices cover kar dete hain.

### 3.2 time aur address

:::steps
title: time aur address
subtitle: Jaise IRCTC aur time aur address
nodes: time | datetime | address
captions: human | machine | contact
pill: ok | focus
step: 1. Human text | time ke andar woh text hai jo aap padhte ho. | focus: 0
step: 2. Machine value | datetime attribute machine-readable time hai. | focus: 1
step: 3. Contact only | address sirf contact information ke liye hai. | focus: 2
:::

time element ek time ya date hai. Andar ka text insaan ke liye hai, jaise '6 Dec, 8:00 pm'. datetime attribute machine ke liye hai, jaise `2026-12-06T20:00`. Dono alag ho sakte hain. Browser text dikhata hai. Scripts aur tools datetime padh sakte hain. Har number ko time mat banao. Train number time nahi hai. Platform number time nahi hai. Departure time time hai. Agar exact machine value nahi pata, to datetime chhod sakte ho aur text rakh sakte ho, lekin jab value pata ho to attribute likho.

address element contact information hai, us article ya page ka. Ek help email ya phone isme ho sakta hai. Yeh har postal address ke liye nahi hai. Passenger ka ghar ka pata form ka data hai, address tag nahi. Spec clearly kehta hai ki arbitrary postal addresses is element mein na daalo jab tak woh relevant contact na hon. Footer mein chhota contact address theek hai. Train ke coach ka location address tag nahi hai. Sahi tag chhota hota hai aur galat jagah pe bada nuksan karta hai.

## 4. Button aur link

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Button aur link
subtitle: Jaise IRCTC ek search action dikhaye
nodes: URL | a | href
captions: place | element | address
pill: ok | focus
step: 1. A new place | Agar click se URL badle, yeh navigation hai. | focus: 0
step: 2. Use a | Navigation ke liye a likho. | focus: 1
step: 3. Keep href | href ke bina a link nahi hai. | focus: 2
:::

### 4.1 Navigation link hai

:::steps
title: Navigation link hai
subtitle: Jaise IRCTC aur Navigation link hai
nodes: URL | a | href
captions: place | element | address
pill: ok | focus
step: 1. A new place | Agar click se URL badle, yeh navigation hai. | focus: 0
step: 2. Use a | Navigation ke liye a likho. | focus: 1
step: 3. Keep href | href ke bina a link nahi hai. | focus: 2
:::

Agar control visitor ko naye URL pe le jata hai, to woh link hai. Trains section ka jump `#trains` ek link hai. Doosri file `coaches.html` bhi link hai. a element isi ke liye hai, aur href zaroori hai. Bina href ke a sirf ek placeholder hai, focusable link nahi. Link ko button jaisa CSS se paint kar sakte ho, lekin tag a hi rehna chahiye. Middle click aur open in new tab links pe kaam karte hain. Button pe yeh expectation nahi hoti. Isliye navigation ko button mat banao.

Link ka text destination bataye, jaise pichhle chapter mein tha. Nav ke andar kai a ho sakte hain. Unhe list mein rakhna bhi theek hai: nav > ul > li > a. List zaroori nahi, lekin kai links ko group karna clear hai. Current page ke link pe `aria-current="page"` lagaya ja sakta hai, taaki assistive tech ko pata ho ki yeh wahi page hai. Yeh chhota attribute hai. Use tab likho jab link isi page ko point kare. Galat current se user confuse hota hai.

### 4.2 Action button hai

:::steps
title: Action button hai
subtitle: Jaise IRCTC aur Action button hai
nodes: Action | button | Keyboard
captions: on this page | element | built in
pill: ok | focus
step: 1. No new URL | Agar URL nahi badalta, yeh action hai. | focus: 0
step: 2. Use button | Action ke liye button likho. | focus: 1
step: 3. Keyboard comes free | Button Enter aur Space dono se chalta hai. | focus: 2
:::

Agar click isi page pe kuch karta hai, jaise search results ko filter karna ya dialog kholna, to woh button hai. Button keyboard se default mein chalta hai: Enter aur Space. Div pe click tab tak button nahi banta jab tak aap role, tabindex, aur keyboard khud na jodo, aur woh kaam aksar adhoora reh jata hai. Isliye native button likho. Form submit pichhle chapter ka button hai. Yahan wahi idea hai bina form ke: action ke liye button, navigation ke liye a.

Button ke andar 'click here' mat likho. 'Show coaches' likho. Disabled tab use karo jab action abhi available na ho, use CSS se sirf fade karke nahi. Disabled button focus se hat jata hai, isliye use carefully karo. Agar user ko pata hona chahiye ki button kyun band hai, to use disabled mat karo. Use enable rakho aur message dikhao. Neeche CSS article ko border deti hai. Border se article nahi banta. Article tag se banta hai. CSS sirf us naam ko dikhati hai.

Yeh CSS main ko center karti hai aur article ko halka border deti hai. Meaning HTML mein hai, CSS mein nahi.

```css TrainBoard.css
main {
  max-width: 40rem;
  margin-inline: auto;
}
nav a {
  margin-right: 1rem;
}
article {
  padding: 1rem;
  border: 1px solid #ddd;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Use a tag whose name matches the job. | Naam kaam se milna chahiye.
line: A div has no meaning of its own. | div ka matlab nahi hota.
line: Keep one main landmark on the page. | Ek hi main rakho.
line: An article should still make sense alone. | article akela samajh aana chahiye.
line: If the URL changes, use a link. | URL badle to link.
line: If the action stays on the page, use a button. | Page pe action ho to button.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Naam kyun matter karta hai.** div ek generic block container hai. Usme koi built-in meaning nahi hai. span generic inline container hai, jo ek sentence ke andar chhote tukde ke liye hai. Dono tab theek hain jab koi semantic element fit na ho, jaise sirf layout ke liye ek wrapper. Agar tukda navigation hai, nav likho. Agar tukda page ka mukhya content hai, main likho. Class se styling karo, matlab class se mat banao. `class="nav"` wala div screen reader ke liye navigation landmark nahi banta.
- **2. Landmarks.** header introductory content hai. Body ka seedha header aksar page ka banner hota hai: site ka naam aur navigation. Article ke andar ka header us article ka hota hai, poore page ka banner nahi. nav major navigation links ka hissa hai. Har chhoti link list ko nav mat banao. Footer page ke aakhir ka content hai, jaise ek short note. Body ka footer contentinfo landmark ban sakta hai. Article ke andar ka footer us article ka hota hai, poore site ka copyright block nahi.
- **3. article aur section.** article ek self-contained composition hai. Use alag se padha ja sake, jaise ek train ki row, ek news item, ya ek comment. Poora page article nahi hota jab tak woh khud ek composition na ho. Ek list of trains mein har row article ho sakti hai kyunki har row ka apna number aur time hai. Sirf ek div of text jo page ke beech mein hai article nahi, jab tak woh akela distribute na ho sake. Article ke andar header, p, aur footer ho sakte hain. Unka matlab us article tak limited hai.
- **4. Button aur link.** Agar control visitor ko naye URL pe le jata hai, to woh link hai. Trains section ka jump `#trains` ek link hai. Doosri file `coaches.html` bhi link hai. a element isi ke liye hai, aur href zaroori hai. Bina href ke a sirf ek placeholder hai, focusable link nahi. Link ko button jaisa CSS se paint kar sakte ho, lekin tag a hi rehna chahiye. Middle click aur open in new tab links pe kaam karte hain. Button pe yeh expectation nahi hoti. Isliye navigation ko button mat banao.

## Practice Questions

1. div aur nav mein farak kya hai?

:::answer
**Jawab:** div ka koi matlab nahi hota. nav major navigation ka landmark hai.

1. class nav landmark nahi banata.
2. Har link list nav nahi hoti.
3. Styling class pe rakho, matlab tag pe.

**Edges:** span inline generic hai, div block generic hai.
:::

2. main ko header ke andar kyun nahi rakhte?

:::answer
**Jawab:** Spec main ko header, nav, footer, article, aur aside ke andar mana karta hai.

1. Ek visible main rakho.
2. Articles main ke andar ho sakte hain.
3. Landmarks se user seedha main pe kood sakta hai.

**Edges:** Do visible main landmarks ko confuse karte hain.
:::

3. article aur section kaun sa chuno?

:::answer
**Jawab:** Jo tukda akela feed mein ja sake woh article hai. Jo sirf isi page ka group hai woh section hai.

1. Dono mein heading honi chahiye.
2. Bina naam ke div better hai.
3. Section sirf border ke liye mat kholo.

**Edges:** Browsers section nesting se heading level nahi banate.
:::

4. time tag mein datetime kyun hota hai?

:::answer
**Jawab:** Andar ka text insaan padhta hai. datetime machine-readable value hai.

1. Train number time nahi hai.
2. Departure time time hai.
3. Value pata ho to attribute likho.

**Edges:** Text aur datetime alag format mein ho sakte hain.
:::

5. Link kab button nahi hota?

:::answer
**Jawab:** Jab click URL badle, control link hai, chahe woh button jaisa dikhe.

1. a ko href chahiye.
2. Middle click links pe expected hai.
3. CSS paint ko tag mat samajhna.

**Edges:** Bina href ke a focusable link nahi banta.
:::

6. Action ke liye div kyun nahi?

:::answer
**Jawab:** Native button Enter aur Space se chalta hai. Div ko yeh behavior khud dena padta hai.

1. Filter ya dialog button hai.
2. Navigation a hai.
3. Disabled ko sirf fade se mat banao.

**Edges:** Disabled button focus order se hat jata hai.
:::

## Assignment

TrainBoard.html banao jo teaching sketch ho, asli timetable nahi. Body mein header, uske andar nav with ek link, phir main, phir footer ho. Main ke andar do article hon. Har article mein heading, ek p, aur ek time with datetime ho. Ek aside rakho jisme platform note ho, article ke bahar ya uske andar, aur likh kar decide karo ki note hataoge to article bachega ya nahi. TrainBoard.css mein main ko max-width do aur article ko border. Page pe sirf ek main hai, yeh check karo. Kisi bhi action ko div mat banana. Jo URL badle use a rakho.

## Q&A

:::qa
Semantic HTML ka matlab kya hai?
---
Semantic ka matlab hai tag ka naam us tukde ke kaam se milta hai. nav navigation hai, main mukhya content hai, button action hai. div aur span tab hain jab koi naam fit na ho.

Class se dikhawa badalta hai, landmark nahi banta. Sahi naam se screen reader jump kar sakta hai aur aap khud file padh sakte ho. CSS baad mein us naam ko style karti hai.
:::

:::qa
Page landmarks kaun se hain?
---
Body ka header banner ho sakta hai, nav navigation, main mukhya content, aur body ka footer contentinfo. Ek visible main rakho. main ko header ya footer ke andar mat rakho.

Article ke andar ka header page banner nahi hota. Har chhoti link list nav nahi hoti. Aside tab jab content side note ho, sidebar dikhane ke liye nahi.
:::

:::qa
article aur section ka farak kya hai?
---
article self-contained hota hai. Use akela padha ja sake, jaise ek train ki row. section usi page ke andar ek thematic group hai, jaise timings.

Dono ko heading chahiye. Browsers section nesting se heading levels nahi banate, isliye h1 h2 h3 khud order mein likho. Naam na ho to div use karo.
:::

:::qa
time aur address galat kaise ho jate hain?
---
time sirf date ya time ke liye hai. Train number ya platform number time nahi hai. datetime machine value hai aur andar ka text insaan ke liye hai.

address contact information hai, har postal pata nahi. Passenger ka ghar ka address form data hai. Footer ka help email address ho sakta hai.
:::

:::qa
Button aur link ka rule kya hai?
---
URL badle to a with href. Isi page pe action ho to button. CSS se unka dikhawa swap kar sakte ho, tag nahi. Bina href ke a link nahi hai.

Div ko click se button mat banao. Native button keyboard laata hai. Navigation pe middle-click ki ummeed hoti hai, isliye use button mat banao.
:::

:::qa
Heading levels section se kyun nahi bante?
---
HTML5 outline algorithm browsers mein implement nahi hua. Section ke andar h1 likh dena use h2 nahi bana deta. Aapko ranked headings khud likhni hoti hain.

Section ka kaam group aur naam dena hai, level calculate karna nahi. Heading skip mat karo. Section ko sirf style hook mat banao.
:::


---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "Tests, pages, data, aur config alag folders hain. Url config mein, user data mein, locator pages mein."
tags: [framework, folders, config]
---

## Introduction

Framework ka shape char folders hai: tests, pages, data, config. Tests sirf call aur expected rakhte hain. Pages locator aur wait rakhte hain. Data rows rakhte hain, jaise size S aur price 100. Config url aur timeout rakhta hai, password nahi. FolderMap in char ko ok print karta hai. ConfigSplit batata hai url config mein hai, user data mein, locator pages mein. Yeh Myntra ki private repo nahi hai. Yeh classroom layout hai. Koi file disk pe nahi banti. Program sirf naam print karta hai. Concept-model comment hai kyunki asli test runner nahi chal raha.

Fresher sab kuch ek file mein likh deta hai. Woh file kal kisi aur ke liye padhi nahi jati. Split isliye hai taaki button badle to pages badle, user badle to data badle, host badle to config badle. Test tab tak na badle jab tak expected na badle. Myntra jaisi catalogue pe size aur url alag cheezein hain. Aap unhe ek constant mein mat milao. Program yahi faisla print karta hai. Aap output ko apne folder tree se match karo. Tree abhi imaginary hai. Naam sachche hain.

## 1. Char naam

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Char naam
subtitle: Jaise Myntra folder ka kaam dikhaye
nodes: Tests | Pages | Data | Config
captions: call | locator | row | url
pill: ok | focus
step: 1. Tests | Tests action aur expected rakhte hain. | focus: 0
step: 2. Pages | Pages locator aur wait rakhte hain. | focus: 1
step: 3. Data | Data size aur price rakhti hai. | focus: 2
step: 4. Config | Config url rakhta hai. | focus: 3
:::

### 1.1 Kaun kya rakhta hai

:::steps
title: Kaun kya rakhta hai
subtitle: Jaise Myntra aur Kaun kya rakhta hai
nodes: Tests | Pages | Data | Config
captions: call | locator | row | url
pill: ok | focus
step: 1. Tests | Tests action aur expected rakhte hain. | focus: 0
step: 2. Pages | Pages locator aur wait rakhte hain. | focus: 1
step: 3. Data | Data size aur price rakhti hai. | focus: 2
step: 4. Config | Config url rakhta hai. | focus: 3
:::

FolderMap char lines print karta hai: tests ok, pages ok, data ok, config ok. Har line ek folder ka wada hai. Tests ok ka matlab yahan koi css string nahi. Pages ok ka matlab yahan koi user password nahi. Data ok ka matlab yahan koi host name nahi. Config ok ka matlab yahan koi locator nahi. Myntra jaisi repo mein aur folders ho sakte hain, jaise reports. Aap unhe baad mein jod sakte ho. Char se shuru karo. Paanch khali folders se shuru mat karo. Har folder ka ek sawal hona chahiye: is file ka change kis wajah se hoga?

Sawal ka jawab change ka type hai. Button id badli to pages. Naya size add hua to data. Staging host badla to config. Expected text badla to tests. Agar ek change do folders chhue to aapne split galat kiya. Myntra jaisa size chip pages mein locator hai aur data mein value S hai. Dono alag edits hain. Program folders ko alag print karta hai taaki aap unhe ek doosre mein mat ghusaao. Disk pe mkdir nahi hota. Aap notebook mein tree banao. Naam wahi hon jo program ne print kiye.

Framework ke char folders print hote hain: tests, pages, data, config. Disk pe kuch nahi banta.

```java FolderMap.java run
public class FolderMap {
    public static void main(String[] args) {
        // concept-model
        String[] folders = {"tests", "pages", "data", "config"};
        for (String folder : folders) {
            System.out.println(folder + " ok");
        }
    }
}
```

**Expected output**

```output
tests ok
pages ok
data ok
config ok
```

### 1.2 Cheez kahan jaati hai

:::steps
title: Cheez kahan jaati hai
subtitle: Jaise Myntra aur Cheez kahan jaati hai
nodes: Url | User | Locator | Test
captions: config | data | pages | tests
pill: ok | focus
step: 1. Url | url config mein jaata hai. | focus: 0
step: 2. User | user data mein jaata hai. | focus: 1
step: 3. Locator | locator pages mein jaata hai. | focus: 2
step: 4. Test | Baaki tests mein rehta hai. | focus: 3
:::

ConfigSplit teen kinds print karta hai: url config, user data, locator pages. Unknown kind tests mein chala jata hai, kyunki test hi default ghar hai jab aap sure na ho. Default ko secret ka ghar mat banao. Password kisi folder mein plain text nahi. Woh team note mein rehta hai. Myntra jaisi site ka login is rule se bahar nahi hai. Classroom user demo-buyer hai, password nahi. Url lesson host ka naam ho sakta hai, production nahi. Aap real domain invent karke config mein mat daalo.

Agar timeout config mein hai aur test mein bhi hard-coded hai to do sach hain. Ek rakho. Config wala jeetta hai kyunki environment badalne pe test nahi badalna chahiye. Lesson limit 1000 ms config ki ek key ho sakti hai. Use test ke andar number mat likho. Myntra ke real timeout ka claim nahi hai. 1000 classroom hai, wait chapter se. Program abhi timeout kind nahi jaanta. Aap assignment mein us kind ko config return kara sakte ho, nayi class mein. Purani file mat badalna.

Url config mein, user data mein, locator pages mein. Yeh batata hai file kahan rakhi jaye.

```java ConfigSplit.java run
public class ConfigSplit {
    static String where(String kind) {
        if (kind.equals("url")) {
            return "config";
        }
        if (kind.equals("user")) {
            return "data";
        }
        if (kind.equals("locator")) {
            return "pages";
        }
        return "tests";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("url " + where("url"));
        System.out.println("user " + where("user"));
        System.out.println("locator " + where("locator"));
    }
}
```

**Expected output**

```output
url config
user data
locator pages
```

## 2. Ek file ka rule

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Ek file ka rule
subtitle: Jaise Myntra change ek folder chhue dikhaye
nodes: Css | Pass | Host | Fix
captions: test | page | data | move
pill: ok | focus
step: 1. Css | Test mein css galat ghar hai. | focus: 0
step: 2. Pass | Page mein password galat ghar hai. | focus: 1
step: 3. Host | Data mein production host galat hai. | focus: 2
step: 4. Fix | Use sahi folder mein le jao. | focus: 3
:::

### 2.1 Misplace

:::steps
title: Misplace
subtitle: Jaise Myntra aur Misplace
nodes: Css | Pass | Host | Fix
captions: test | page | data | move
pill: ok | focus
step: 1. Css | Test mein css galat ghar hai. | focus: 0
step: 2. Pass | Page mein password galat ghar hai. | focus: 1
step: 3. Host | Data mein production host galat hai. | focus: 2
step: 4. Fix | Use sahi folder mein le jao. | focus: 3
:::

Misplace tab dikhta hai jab ek chhota change bahut si files chhue. Aapne locator test mein chhoda, isliye har test badla. Use pages mein le jao. Aapne password page class mein chhoda, isliye review mein secret dikha. Use hatao. Aapne production url data row mein chhoda, isliye koi lesson row live site pe chali gayi. Use config se bahar rakho aur production ko default mat banao. Myntra jaisi catalogue pe yeh galti mehngi hai. Classroom mein bhi wahi rule hai. Program aapko sahi ghar batata hai. Aap file ko us ghar mein socho.

Review ka sawal: is pull request mein kitne folders badle aur kyun? Agar sirf data badla aur aapne size S add kiya, theek hai. Agar data aur pages dono badle bina naye control ke, sawal karo. Myntra jaisi team yeh sawal karti hogi. Aap classroom mein khud se karo. FolderMap ki char lines aapki checklist hain. Ek line jisme aap kuch rakh nahi sakte, use khali mat chhodo. Khali folder logon ko confuse karta hai. Ya use hatao ya usme ek example file rakho jiska naam sach ho.

### 2.2 Naam

:::steps
title: Naam
subtitle: Jaise Myntra aur Naam
nodes: File | Class | Row | Key
captions: LoginPage | match | size | baseUrl
pill: ok | focus
step: 1. File | File ka naam screen ya kaam hai. | focus: 0
step: 2. Class | Public class file se match kare. | focus: 1
step: 3. Row | Data row ka naam value hai. | focus: 2
step: 4. Key | Config key ka naam saaf hai. | focus: 3
:::

LoginPage.java pages mein rahe. Class ka naam LoginPage ho. Data file sizes.csv ya sizes.json ho, lesson ke liye, real catalogue export nahi. Config keys baseUrl aur timeoutMs hon. baseUrl ki value https lesson host ho, production domain nahi. Myntra ka real domain yahan mat likho. Aap example.com jaisa reserved naam bhi tabhi lo jab aap jaante ho woh aapka nahi hai. Behtar: baseUrl ko lesson-host bolo aur program mein sirf folder naam print karo. ConfigSplit yahi karta hai. Woh url ki value print nahi karta, ghar print karta hai.

Test file ka naam behaviour se rakho. cart-shows-size-s theek hai. test1 kharab hai. Yeh case quality wala niyam file pe lagta hai. Myntra jaisi listing pe size S ek sachcha behaviour hai. File naam wahi bole. Andar expected bhi wahi bole. Naam aur expected alag hon to reader atak jayega. Framework shape tab kaam karta hai jab naam sach ho. Folder sahi ho aur naam jhootha ho to aap phir bhi kho jaoge. Dono saath chahiye.

## 3. Secret aur host

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Secret aur host
subtitle: Jaise Myntra password folder mein nahi dikhaye
nodes: Pass | Card | Prod | Note
captions: no | no | no | team
pill: ok | focus
step: 1. Pass | Password kisi bhi folder mein nahi. | focus: 0
step: 2. Card | Real card data mein nahi. | focus: 1
step: 3. Prod | Production url default nahi. | focus: 2
step: 4. Note | Team note secret ka ghar hai. | focus: 3
:::

### 3.1 Kya bahar hai

:::steps
title: Kya bahar hai
subtitle: Jaise Myntra aur Kya bahar hai
nodes: Pass | Card | Prod | Note
captions: no | no | no | team
pill: ok | focus
step: 1. Pass | Password kisi bhi folder mein nahi. | focus: 0
step: 2. Card | Real card data mein nahi. | focus: 1
step: 3. Prod | Production url default nahi. | focus: 2
step: 4. Note | Team note secret ka ghar hai. | focus: 3
:::

Framework ke andar secret rakhna sabse mehngi galti hai. Git history use bhoolti nahi. Classroom mein demo-buyer kaafi hai. Password mat likho. Real card mat likho. Myntra jaisi checkout pe yeh rule roz ka hai. Aap unke vault claim nahi karte. Aap apni file ko saaf rakhte ho. ConfigSplit user ko data mein bhejta hai, lekin user ka matlab naam hai, secret nahi. Agar aap kind password doge to woh tests mein gir jayega, jo aur bura hai. Isliye password ko kind hi mat banao. Use program se bahar rakho.

Host ko lesson rakho. Agar aapko sach mein remote chahiye to woh agla course hai aur yahan nahi. Is chapter ka program network call nahi karta. Folder naam print karta hai. Myntra ka server yahan target nahi hai. Aap localhost ya lesson-host shabd likh sakte ho config ke note mein, code mein URL open mat karo. HttpURLConnection mana hai. Concept-model bhi network nahi kholta. Yeh line yaad rakho. Framework shape files ki baat hai, sockets ki nahi.

### 3.2 Example tree

:::steps
title: Example tree
subtitle: Jaise Myntra aur Example tree
nodes: Root | Four | One | Stop
captions: lesson | dirs | file | enough
pill: ok | focus
step: 1. Root | Root ka naam lesson-ui hai. | focus: 0
step: 2. Four | Uske neeche char folders. | focus: 1
step: 3. One | Har folder mein ek example. | focus: 2
step: 4. Stop | Usse zyada abhi nahi. | focus: 3
:::

Tree chhota rakho. lesson-ui/tests, lesson-ui/pages, lesson-ui/data, lesson-ui/config. Har ek mein ek file. Tests mein cart-shows-size-s. Pages mein DressPage. Data mein size S aur price 100. Config mein baseUrl lesson-host aur timeoutMs 1000. Myntra ka real tree isse bada hoga. Aapka pehla tree itna hai. Bada tree tab jab doosra test aaye. Pehle se reports, utils, helpers, common, base mat banao. Khali naam se design nahi banta. FolderMap char ok isliye print karta hai. Paanchva ok tab jab paanchva sawal ho.

Jab doosra test aaye, dekho kya share hota hai. Agar sirf DressPage share ho to pages kaafi hai. Agar naya helper chahiye to tab folder socho. Myntra jaisi team helpers rakhti hogi. Aap unhe copy nahi karte. Aap zaroorat se banate ho. Yahi flaky chapter se pehle ka ghar hai. Flaky tests aksar galat folder ki wajah se aate hain: shared data tests mein chhupa, ya timeout test mein hard-coded. Sahi ghar flaky ko kam karta hai. Agle chapter mein causes hain. Ghar pehle theek karo.

## 4. Bolna

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Bolna
subtitle: Jaise Myntra char folders ek saans dikhaye
nodes: Four | Change | Secret | Model
captions: names | one | out | print
pill: ok | focus
step: 1. Four | tests pages data config. | focus: 0
step: 2. Change | Ek change ek folder. | focus: 1
step: 3. Secret | Password bahar. | focus: 2
step: 4. Model | Program sirf naam print karta hai. | focus: 3
:::

### 4.1 Interview

:::steps
title: Interview
subtitle: Jaise Myntra aur Interview
nodes: Four | Change | Secret | Model
captions: names | one | out | print
pill: ok | focus
step: 1. Four | tests pages data config. | focus: 0
step: 2. Change | Ek change ek folder. | focus: 1
step: 3. Secret | Password bahar. | focus: 2
step: 4. Model | Program sirf naam print karta hai. | focus: 3
:::

Interview line: I split tests, pages, data, and config so one kind of change touches one folder. Locators live in pages, rows in data, the host in config, and the expected result in tests. Passwords stay out. This is a classroom layout, not a Myntra repo. Phir ConfigSplit ki teen lines bolo. Itna kaafi hai. Tree ka diagram whiteboard pe char boxes ka hai. Bees boxes mat banao. Chhote tree se aap control dikhate ho. Bade tree se aap copy dikhate ho.

Agar woh poochein runner kaun sa hai, to bolo is chapter mein koi runner nahi chala. Main folders ka naam print karta hoon. Real project mein team ka runner aayega, JUnit ya TestNG, agle track mein model ke saath. Myntra ka pipeline claim nahi karte. Aap shape pehle pakka karte ho. Runner shape ke bina sirf ek button hai jo galat files chalata hai. Shape ke saath runner useful hai. Order yahi hai.

### 4.2 Aaj ka tree

:::steps
title: Aaj ka tree
subtitle: Jaise Myntra aur Aaj ka tree
nodes: Draw | Place | Check | Stop
captions: four | files | one | done
pill: ok | focus
step: 1. Draw | Char folders likho. | focus: 0
step: 2. Place | Har ek mein ek file ka naam. | focus: 1
step: 3. Check | Ek change socho, ek folder chhue. | focus: 2
step: 4. Stop | Password mat likho. | focus: 3
:::

Aaj notebook pe tree banao jo upar diya hai. Phir ek change likho: size M add hua. Sirf data file badlegi. Doosra change: cart button ki id badli. Sirf pages badlega. Teesra: lesson host badla. Sirf config. Agar aapka mann do files badalne ka kare to split dobara dekho. Myntra ka real PR yahan nahi hai. Aapka sochna yahan hai. Program chala kar char ok aur teen ghar match karo. Phir ruko. Aur folders mat jodo.

Agle chapter flaky hai. Wahan timing, animation, aur shared data hain. Shared data aksar isliye hota hai kyunki data folder ki jagah test ne row chhupayi. Aaj ka shape us bug ko kam karega. Myntra jaisi site pe shared coupon flaky ban sakta hai. Aap agle program mein woh dekho ge. Pehle ghar theek hai, yeh jaan lo. Framework shape boring lagta hai aur bahut se bugs yahin se rukte hain. Boring theek hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I keep tests, pages, data, and config apart. | Tests, pages, data, aur config alag rehte hain.
line: A locator lives in pages. A row lives in data. | Locator pages mein hai. Row data mein hai.
line: The password stays out of the repo. | Password repo se bahar rehta hai.
line: One change should touch one folder. | Ek change ek folder chhue.
line: I will not open a network connection from config. | Config se network nahi kholunga.
line: An empty folder is not a design. | Khali folder design nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Char naam.** FolderMap char lines print karta hai: tests ok, pages ok, data ok, config ok. Har line ek folder ka wada hai. Tests ok ka matlab yahan koi css string nahi. Pages ok ka matlab yahan koi user password nahi. Data ok ka matlab yahan koi host name nahi. Config ok ka matlab yahan koi locator nahi. Myntra jaisi repo mein aur folders ho sakte hain, jaise reports. Aap unhe baad mein jod sakte ho. Char se shuru karo. Paanch khali folders se shuru mat karo. Har folder ka ek sawal hona chahiye: is file ka change kis wajah se hoga?
- **2. Ek file ka rule.** Misplace tab dikhta hai jab ek chhota change bahut si files chhue. Aapne locator test mein chhoda, isliye har test badla. Use pages mein le jao. Aapne password page class mein chhoda, isliye review mein secret dikha. Use hatao. Aapne production url data row mein chhoda, isliye koi lesson row live site pe chali gayi. Use config se bahar rakho aur production ko default mat banao. Myntra jaisi catalogue pe yeh galti mehngi hai. Classroom mein bhi wahi rule hai. Program aapko sahi ghar batata hai. Aap file ko us ghar mein socho.
- **3. Secret aur host.** Framework ke andar secret rakhna sabse mehngi galti hai. Git history use bhoolti nahi. Classroom mein demo-buyer kaafi hai. Password mat likho. Real card mat likho. Myntra jaisi checkout pe yeh rule roz ka hai. Aap unke vault claim nahi karte. Aap apni file ko saaf rakhte ho. ConfigSplit user ko data mein bhejta hai, lekin user ka matlab naam hai, secret nahi. Agar aap kind password doge to woh tests mein gir jayega, jo aur bura hai. Isliye password ko kind hi mat banao. Use program se bahar rakho.
- **4. Bolna.** Interview line: I split tests, pages, data, and config so one kind of change touches one folder. Locators live in pages, rows in data, the host in config, and the expected result in tests. Passwords stay out. This is a classroom layout, not a Myntra repo. Phir ConfigSplit ki teen lines bolo. Itna kaafi hai. Tree ka diagram whiteboard pe char boxes ka hai. Bees boxes mat banao. Chhote tree se aap control dikhate ho. Bade tree se aap copy dikhate ho.

## Practice Questions

1. Char folders kaun se hain aur unme kya hai?

:::answer
**Jawab:** tests expected, pages locator, data rows, config url. Password kisi mein nahi.

1. FolderMap char ok print karta hai.
2. Ek change ek folder chhue.
3. Khali folders se shuru mat karo.
4. Disk pe mkdir nahi hota.

**Edges:** Reports folder tab jab sawal ho.
:::

2. ConfigSplit teen kinds kahan bhejta hai?

:::answer
**Jawab:** url config, user data, locator pages. Unknown tests mein girta hai.

1. User ka matlab naam hai, secret nahi.
2. Password ko kind mat banao.
3. Production url default nahi.
4. Timeout baad mein config key ho sakta hai.

**Edges:** Do sach mat rakho, config wala jeetta hai.
:::

3. Test file ka naam kaisa ho?

:::answer
**Jawab:** Behaviour, jaise cart-shows-size-s. test1 kharab hai.

1. Expected bhi wahi bole.
2. LoginPage pages mein rahe.
3. Class naam file se match kare.
4. Real domain mat likho.

**Edges:** Naam jhootha ho to folder sahi hone se kaam nahi chalta.
:::

4. Secret framework mein kyun nahi rakhte?

:::answer
**Jawab:** Git history bhoolti nahi. demo-buyer kaafi hai. Password team note mein hai.

1. Real card data mein nahi.
2. password kind tests mein gir jayega.
3. Myntra ka vault claim nahi hai.
4. Network call nahi hai.

**Edges:** HttpURLConnection mana hai.
:::

5. Doosra test aaye to naya folder kab banate ho?

:::answer
**Jawab:** Jab share sirf pages se zyada ho aur naya helper sach mein chahiye. Pehle se helpers mat banao.

1. DressPage share ho to pages kaafi hai.
2. Khali naam design nahi hai.
3. Myntra ke helpers copy mat karo.
4. Zaroorat se banao.

**Edges:** Paanchva folder paanchve sawal ka intezaar kare.
:::

6. Size M add hone pe kaun si file badalti hai?

:::answer
**Jawab:** Sirf data. Pages tab badle jab naya control aaye. Config tab jab host badle.

1. Do files bekaar chhuen to split dekho.
2. Program ke ghar se match karo.
3. Real PR claim nahi hai.
4. Char ok aur teen lines kaafi hain.

**Edges:** Password tree mein mat likho.
:::

## Assignment

Notebook pe lesson-ui tree banao: tests, pages, data, config, har ek mein ek file ka naam. Teen changes likho aur har ek ka sirf ek folder. Phir nayi Java class likho jo timeout kind pe config print kare, url user locator ke saath. Concept-model, no network. ConfigSplit.java mat badalna. Myntra ka domain mat likhna.

## Q&A

:::qa
Framework ke char folders kyun hain?
---
Taaki ek tarah ka change ek jagah chhue. Locator pages mein, row data mein, host config mein, expected tests mein.

Password kisi mein nahi. Yeh Myntra ki repo nahi, classroom layout hai. Program char ok print karta hai. Disk pe folder nahi banta.
:::

:::qa
User data mein hai to password bhi?
---
Nahi. User naam hai. Password team note mein hai. password kind banaoge to woh tests mein gir jayega, jo aur galat hai.

Real card bhi data mein nahi. Production url default nahi. Git history secret ko nahi bhoolti.
:::

:::qa
Timeout test aur config dono mein ho to kya karte ho?
---
Ek sach rakho. Config jeetta hai kyunki environment badalne pe test nahi badalna chahiye. 1000 classroom ms hai.

Assignment mein timeout kind config return kar sakta hai, nayi class mein. Purani file mat badalna.
:::

:::qa
Khali helpers folder kyun nahi banate?
---
Khali naam design nahi hai. Doosra test aaye aur sach mein share ho tab socho. Pehle pages kaafi hai agar DressPage share hai.

Myntra ke helpers ki list copy nahi karte. Zaroorat se banate hain.
:::

:::qa
Test file ka naam test1 kyun kharab hai?
---
Woh behaviour nahi bolta. cart-shows-size-s bolta hai. Expected bhi wahi bolna chahiye warna reader atakta hai.

Folder sahi ho aur naam jhootha ho to aap phir bhi kho jaate ho. Dono saath chahiye.
:::

:::qa
Runner is chapter mein kyun nahi chala?
---
Kyunki sawal shape ka hai, button ka nahi. Runner galat files ko tez chala deta hai. Shape ke baad runner useful hai.

JUnit aur TestNG agle track mein model honge. Myntra ka pipeline claim nahi hai. Yahan sirf naam print hote hain.
:::


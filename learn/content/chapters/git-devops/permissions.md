---
title: Permissions
slug: permissions
section: git-devops
code: none
description: "Linux rwx bits, numeric chmod, directory execute, sticky bit, aur umask ka matlab."
tags: [linux, chmod, umask, permissions]
---

## Introduction

Har file ka ek mode hota hai. Mode batata hai kaun read, write, ya execute kar sakta hai. Teen slots hain: user, group, aur other. User owner hai. Group woh group hai jo file pe likha hai, saare groups nahi. Other baaki sab log hain jo owner nahi aur us group mein nahi. Har slot mein teen bits hain: r, w, aur x. ls -l in bits ko dikhata hai, aur sabse pehle ek type character hota hai. Minus normal file hai, d directory, l symlink. Permissions Git ka object nahi hain. Yeh kernel ka check hai jab koi process file kholti hai.

Numbers yaad rakhna easy hai. r 4 hai, w 2 hai, x 1 hai. Slot ka number inka sum hai. 7 rwx hai, 5 r-x hai, 4 r-- hai, 6 rw- hai, 0 kuch nahi. 644 ka matlab hai owner read write, group read, other read. 755 owner ke paas execute bhi hai. 600 sirf owner read write, jo private key jaisa file ke liye theek hai. chmod yeh bits badalta hai. chown owner badalta hai. Directory pe x ka matlab alag hai: andar jaana, list nahi. Is chapter mein hum yahi farq, sticky bit, aur umask dekhenge. Kisi company ki asli key file yahan nahi hai.

## 1. Teen slots

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Teen slots
subtitle: Jaise Razorpay Teen slots dikhaye
nodes: User | Group | Other
captions: owner | file-group | rest
pill: ok | focus
step: 1. User | Pehla slot owner ka hai. | focus: 0
step: 2. Group | Doosra slot file ke group ka hai. | focus: 1
step: 3. Other | Teesra slot baaki logon ka hai. | focus: 2
:::

### 1.1 rwx ka order

:::steps
title: rwx ka order
subtitle: Jaise Razorpay aur rwx ka order
nodes: User | Group | Other
captions: owner | file-group | rest
pill: ok | focus
step: 1. User | Pehla slot owner ka hai. | focus: 0
step: 2. Group | Doosra slot file ke group ka hai. | focus: 1
step: 3. Other | Teesra slot baaki logon ka hai. | focus: 2
:::

ls -l ki pehli string das characters jaisi dikhti hai. Pehla type hai. Agla teen user, agla teen group, aakhri teen other. -rw-r--r-- ka matlab hai regular file, owner read write, group read, other read. Execute kahin nahi hai. rwxr-xr-x ka matlab owner sab kuch, group aur other read aur execute. Agar koi bit na ho to us jagah minus dikhta hai. Yeh minus type wale minus se alag hai. Type sabse pehle hai. Bits uske baad hain. Interview mein string ko left se padho, beech se nahi.

Process ka effective user aur file ka owner compare hota hai. Match ho to user slot lagta hai. Nahi, to process ke groups mein file ka group hai ya nahi. Hai to group slot. Nahi to other. Sirf ek slot choose hota hai, teeno mix nahi hote. Isliye agar other ke paas read hai aur owner ke paas nahi, to owner read nahi kar payega. Yeh ajeeb lagta hai lekin rule yahi hai. Aksar aap aisa mode nahi rakhte. 644 aur 755 isliye common hain kyunki owner zyada kar sakta hai, baaki kam. Root normal server pe mode ko bypass kar sakta hai. Extra security modules aur rules jod sakte hain.

### 1.2 Numbers aur symbols

:::steps
title: Numbers aur symbols
subtitle: Jaise Razorpay aur Numbers aur symbols
nodes: Four | Two | One
captions: read | write | exec
pill: ok | focus
step: 1. Four | 4 read hai. | focus: 0
step: 2. Two | 2 write hai. | focus: 1
step: 3. One | 1 execute hai. | focus: 2
:::

chmod 644 file teeno slots ek saath set karta hai. 6 owner ke liye 4+2 hai, read aur write. 4 group ke liye sirf read. 4 other ke liye sirf read. chmod 755 directory ya program ke liye hai: owner 7, baaki 5, yaani read aur execute. chmod 600 file sirf owner ko read write deta hai. Private key aur token file isi ke kareeb honi chahiye. chmod u+x file sirf owner ka execute jodta hai, baaki bits nahi chhedta. u user hai, g group, o other, a all. Plus jodta hai, minus hatata hai, equals exact set karta hai. Symbolic form tab acchi hai jab aap ek bit badalna chahte ho.

Teen digits ke aage kabhi fourth digit hoti hai, jaise 1755. Woh special bits hain: setuid, setgid, aur sticky. Abhi 1755 ko yaad rakhne ki zaroorat nahi. Pehle teen digit wala mode pakka karo. chmod folder pe recursive -R se chalta hai aur har cheez badal deta hai. Galat -R se aap saari tree ko world-readable bana sakte ho. Pehle bina -R ke ek file pe try karo. ls -l se result padho. Sample mein 754 rwxr-xr-- hai: owner sab, group read execute, other sirf read. Script tabhi chalegi jab uspe x ho aur aap use invoke karo.

## 2. Directory bits

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Directory bits
subtitle: Jaise Razorpay Directory bits dikhaye
nodes: List | Enter | Change
captions: read | exec | write
pill: ok | focus
step: 1. List | Directory pe r naam list karta hai. | focus: 0
step: 2. Enter | Directory pe x andar jaane deta hai. | focus: 1
step: 3. Change | Directory pe w naam create ya delete karta hai. | focus: 2
:::

### 2.1 x ka matlab traverse

:::steps
title: x ka matlab traverse
subtitle: Jaise Razorpay aur x ka matlab traverse
nodes: List | Enter | Change
captions: read | exec | write
pill: ok | focus
step: 1. List | Directory pe r naam list karta hai. | focus: 0
step: 2. Enter | Directory pe x andar jaane deta hai. | focus: 1
step: 3. Change | Directory pe w naam create ya delete karta hai. | focus: 2
:::

Directory ki file nahi hai, naam ki table hai. r ka matlab hai aap ls kar sakte ho. x ka matlab hai aap us directory ko path ka hissa bana sakte ho, yaani cd ya uske andar ki known file ko open. w ka matlab hai aap us table mein naam jod ya hata sakte ho. Sirf r ho aur x na ho, to aap names dekh sakte ho lekin files open nahi kar sakte. Sirf x ho aur r na ho, to aap known name se file open kar sakte ho lekin ls nahi chala sakte. Yeh interview ka classic sawal hai. File ka x program chalane ke liye hai. Directory ka x gate hai.

Directory pe write hone se aap uske andar ki file ko delete kar sakte ho, chahe file aapki na ho. Delete naam hatana hai, file ke bytes ko write karna nahi. Isliye directory ka w file ke w se zyada power rakhta hai. Sticky bit is power ko limit karta hai. /tmp aksar drwxrwxrwt dikhata hai. Aakhri t sticky bit hai. Sticky directory mein aap apna naam hata sakte ho, doosre user ka nahi, root aur owner ke alawa. Bina sticky ke shared folder mein koi bhi member doosre ki file unlink kar sakta hai. Team folder pe is bit ko jaan kar lagao.

### 2.2 Execute file pe

:::steps
title: Execute file pe
subtitle: Jaise Razorpay aur Execute file pe
nodes: Bit | Shebang | Path
captions: run | interp | invoke
pill: ok | focus
step: 1. Bit | x ke bina kernel script ya binary start nahi karta. | focus: 0
step: 2. Shebang | Script ki pehli line interpreter batati hai. | focus: 1
step: 3. Path | Aap file ko path se invoke karte ho. | focus: 2
:::

chmod u+x deploy.sh owner ko execute deta hai. Phir bhi ./deploy.sh tabhi chalta hai jab aap use command ki tarah chalao. bash deploy.sh kabhi kabhi x ke bina bhi chal jaata hai, kyunki bash file padh kar interpret karta hai, kernel use directly execute nahi karta. Farq yaad rakho. Kernel ka exec bit alag hai. Interpreter se padhna alag hai. Shebang, jaise #!/bin/sh, kernel ko batati hai ki kaun sa program is file ko padhe. Galat shebang se permission theek hone pe bhi command fail hoti hai. Pehle ls -l, phir pehli line.

PATH woh directories hain jahan shell command dhundhti hai. Current directory PATH mein nahi honi chahiye. Isliye aap ./deploy.sh likhte ho, sirf deploy.sh nahi. Dot-slash ka matlab hai is folder ki file. Bina dot-slash ke shell PATH dhundhti hai aur aapki local file nahi chalti. Yeh security choice hai, taaki current folder ki file system command ka naam na chura le. Interview mein bolo ki x bit aur PATH dono chahiye jab aap program ko naam se chalana chahte ho.

## 3. Owner aur umask

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Owner aur umask
subtitle: Jaise Razorpay Owner aur umask dikhaye
nodes: Owner | Group | Root
captions: user | colon | give
pill: ok | focus
step: 1. Owner | chown user file owner badalta hai. | focus: 0
step: 2. Group | chown user:group dono badal sakta hai. | focus: 1
step: 3. Root | Normal user file kisi aur ko nahi de sakta. | focus: 2
:::

### 3.1 chown

:::steps
title: chown
subtitle: Jaise Razorpay aur chown
nodes: Owner | Group | Root
captions: user | colon | give
pill: ok | focus
step: 1. Owner | chown user file owner badalta hai. | focus: 0
step: 2. Group | chown user:group dono badal sakta hai. | focus: 1
step: 3. Root | Normal user file kisi aur ko nahi de sakta. | focus: 2
:::

chown dev:dev file owner aur group dono ko dev kar deta hai. Sirf group badalna chgrp ya chown :dev se hota hai. Normal user apni file ka group un groups mein badal sakta hai jinme woh khud hai, lekin owner ko doosre user pe set nahi kar sakta. Woh root ka kaam hai. Isliye shared server pe aap sudo chown ko casually mat chalao. Galat owner se baad mein aap khud file nahi padh paoge agar mode tight ho. Pehle id command se apna user aur groups dekho. Phir ls -l se file ka owner dekho. Dono match karo.

Process nayi file banati hai to owner process ka user hota hai, group aksar process ka primary group. Directory ka setgid bit nayi files ko directory ka group de sakta hai. Yeh team folders mein useful hai. Detail yeh hai ki inheritance mode se alag hai. Mode umask se aata hai. Group setgid se aa sakta hai. Dono ko ek sawal mein mix mat karo. Interview mein pehle owner, group, other bolo. Phir bolo ki chown ownership hai aur chmod mode hai. Phir umask, jo nayi file ka starting mode decide karta hai.

### 3.2 umask subtract karta hai

:::steps
title: umask subtract karta hai
subtitle: Jaise Razorpay aur umask subtract karta hai
nodes: Base | Mask | 022
captions: start | remove | common
pill: ok | focus
step: 1. Base | File 666 se start hoti hai, directory 777 se. | focus: 0
step: 2. Mask | umask woh bits hatata hai. | focus: 1
step: 3. 022 | 022 files ko 644 aur directories ko 755 banata hai. | focus: 2
:::

Program aksar file 666 ke saath banane ko kehta hai aur directory 777 ke saath. Kernel umask hata kar final mode rakhta hai. umask 022 ka matlab hai group aur other ki write bit hatao. 666 minus write for group and other 644 ban jaata hai. 777 minus wahi write 755 ban jaata hai. Isliye nayi file mein execute khud nahi aata. Base 666 mein x hai hi nahi. Aapko chmod +x alag se karna padta hai. umask 077 files ko 600 aur directories ko 700 banata hai. Woh tighter default hai jab aap private kaam kar rahe ho. umask command current value dikhati hai.

umask process ka property hai, file ka nahi. Aap shell mein umask badlo to us shell ki nayi files badalti hain. Doosri shell purani value rakhti hai. Cron job ka umask alag ho sakta hai, isliye wahi script do jagah alag mode ki file bana sakti hai. Script mein umask ko explicitly set karo agar mode matter karta hai. Baad mein chmod se exact mode do agar aap sure hona chahte ho. umask ko chmod ka ulta mat samjho. chmod existing file ko set karta hai. umask future create ko shape deta hai.

## 4. Galat mode ke nateeje

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Galat mode ke nateeje
subtitle: Jaise Razorpay Galat mode ke nateeje dikhaye
nodes: Wide | Tight | Dir
captions: read | 600 | 700
pill: ok | focus
step: 1. Wide | 644 other ko read deta hai. | focus: 0
step: 2. Tight | 600 sirf owner ko padhne deta hai. | focus: 1
step: 3. Dir | Private directory aksar 700 hoti hai. | focus: 2
:::

### 4.1 Secret aur 644

:::steps
title: Secret aur 644
subtitle: Jaise Razorpay aur Secret aur 644
nodes: Wide | Tight | Dir
captions: read | 600 | 700
pill: ok | focus
step: 1. Wide | 644 other ko read deta hai. | focus: 0
step: 2. Tight | 600 sirf owner ko padhne deta hai. | focus: 1
step: 3. Dir | Private directory aksar 700 hoti hai. | focus: 2
:::

Token ya private key ko 644 pe chhod dena common galti hai. Other users us machine pe file padh sakte hain. SSH baad ke chapter mein private key ko 600 maangta hai aur loose mode pe key ko reject kar deta hai. Wahi idea har secret file pe lagu karo, SSH ho ya na ho. Directory 755 hai to naam list ho sakta hai. Secret ka naam bhi information hai. Private folder 700 rakho, taaki other na list kar sake na enter. Yeh demo advice hai. Kisi company ke asli token ka mode yahan measure nahi kiya gaya.

World-writable file, 666 ya 777, aur bhi kharab hai. Koi bhi user content badal sakta hai. Script 777 ho to koi aur aapka command badal kar aapke naam se chala sakta hai, jab aap use run karo. Isliye 755 program ke liye kaafi hai: log chala sakein, likh na sakein. Data file 644. Secret 600. Shared team directory 2775 jaisa setgid plus group write ho sakta hai, lekin woh tab jab aap group samajh chuke ho. Shuru mein 755 aur 644 se kaam chalao. 777 ko copy-paste mat karo.

### 4.2 Kaise check karte hain

:::steps
title: Kaise check karte hain
subtitle: Jaise Razorpay aur Kaise check karte hain
nodes: Look | Name | Fix
captions: ls | stat | chmod
pill: ok | focus
step: 1. Look | ls -l mode dikhata hai. | focus: 0
step: 2. Name | stat thoda zyada detail dikhata hai. | focus: 1
step: 3. Fix | chmod exact mode set karta hai. | focus: 2
:::

ls -l pehli nazar hai. stat file numeric mode aur owner ek saath dikha sakta hai. namei -l bhi symbolic form dikhata hai. Interview mein aapko tool ka naam kam, bits ka matlab zyada chahiye. Ek minute mein 644, 755, aur 600 ko bolo, phir directory wale r, w, x ko file wale r, w, x se alag karo. Phir sticky bit ka /tmp wala example do. Phir umask 022 ka result bolo. Itna ek SDE ya SDET se expect hota hai jab woh server pe log ya script dekhte hain. Kernel source yaad rakhne ki zaroorat nahi.

Galat mode ka fix chmod hai, rm nahi. Pehle socho kaun padhega. Phir number likho. Phir ls -l se confirm karo. Recursive change se pehle find se list dekho. Production server pe experiment mat karo. Apne home ke demo-notes pe 644 se 754 tak jao aur bits ko khud padho. Company box is idea ko dikhata hai, unki asli file ka mode nahi. Agar aapko SSH key ka mode yaad rakhna hai, agla related chapter ssh hai. Wahan 700 directory aur 600 key dobara aayenge.

## 5. Commands aur config

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay key files ko tight permissions se lock kar sakti hai. Yeh Razorpay ka private secret nahi hai, sirf Linux mode bits ka idea hai.
en: A team like Razorpay can lock key files with tight permissions. This is not a private secret from Razorpay. It is the ordinary Linux mode-bit idea.
:::

:::steps
title: Config
subtitle: Jaise Razorpay config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Razorpay config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

754 ka matlab rwxr-xr-- hai. Pehle 644 dikhega. Owner aur time aapki machine pe alag honge. Yeh kisi key file ka mode nahi hai.

```bash chmod-demo.sh
mkdir -p "$HOME/demo-notes"
printf '#!/bin/sh\necho demo\n' > "$HOME/demo-notes/deploy.sh"
chmod 644 "$HOME/demo-notes/deploy.sh"
ls -l "$HOME/demo-notes/deploy.sh"
chmod 754 "$HOME/demo-notes/deploy.sh"
ls -l "$HOME/demo-notes/deploy.sh"
```

Example output, CI mein nahi chalta:

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo-notes/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo-notes/deploy.sh
```

umask process ka hai. 022 common hai. Output sirf mask dikhata hai, file ka mode nahi.

```bash show-umask.sh
umask
```

Example output, CI mein nahi chalta:

```output
0022
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Razorpay ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: 644 is owner read and write, and everyone else can read. | 644 owner ko read write deta hai, aur baaki sab read kar sakte hain.
line: On a directory, x means enter. On a file, x means run. | Directory pe x andar jaane ka matlab hai. File pe x chalane ka matlab hai.
line: Write on a directory can delete a name, unless the sticky bit is set. | Directory pe write naam delete kar sakta hai, jab tak sticky bit na ho.
line: umask removes bits from the default. chmod sets an existing file. | umask default se bits hatata hai. chmod existing file set karta hai.
line: A secret file should be 600, not 644. | Secret file 600 honi chahiye, 644 nahi.
line: I check ls -l after chmod, and I do not practice on a company server. | chmod ke baad main ls -l dekhta hoon, aur company server pe practice nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen slots.** ls -l ki pehli string das characters jaisi dikhti hai. Pehla type hai. Agla teen user, agla teen group, aakhri teen other. -rw-r--r-- ka matlab hai regular file, owner read write, group read, other read. Execute kahin nahi hai. rwxr-xr-x ka matlab owner sab kuch, group aur other read aur execute. Agar koi bit na ho to us jagah minus dikhta hai. Yeh minus type wale minus se alag hai. Type sabse pehle hai. Bits uske baad hain. Interview mein string ko left se padho, beech se nahi.
- **2. Directory bits.** Directory ki file nahi hai, naam ki table hai. r ka matlab hai aap ls kar sakte ho. x ka matlab hai aap us directory ko path ka hissa bana sakte ho, yaani cd ya uske andar ki known file ko open. w ka matlab hai aap us table mein naam jod ya hata sakte ho. Sirf r ho aur x na ho, to aap names dekh sakte ho lekin files open nahi kar sakte. Sirf x ho aur r na ho, to aap known name se file open kar sakte ho lekin ls nahi chala sakte. Yeh interview ka classic sawal hai. File ka x program chalane ke liye hai. Directory ka x gate hai.
- **3. Owner aur umask.** chown dev:dev file owner aur group dono ko dev kar deta hai. Sirf group badalna chgrp ya chown :dev se hota hai. Normal user apni file ka group un groups mein badal sakta hai jinme woh khud hai, lekin owner ko doosre user pe set nahi kar sakta. Woh root ka kaam hai. Isliye shared server pe aap sudo chown ko casually mat chalao. Galat owner se baad mein aap khud file nahi padh paoge agar mode tight ho. Pehle id command se apna user aur groups dekho. Phir ls -l se file ka owner dekho. Dono match karo.
- **4. Galat mode ke nateeje.** Token ya private key ko 644 pe chhod dena common galti hai. Other users us machine pe file padh sakte hain. SSH baad ke chapter mein private key ko 600 maangta hai aur loose mode pe key ko reject kar deta hai. Wahi idea har secret file pe lagu karo, SSH ho ya na ho. Directory 755 hai to naam list ho sakta hai. Secret ka naam bhi information hai. Private folder 700 rakho, taaki other na list kar sake na enter. Yeh demo advice hai. Kisi company ke asli token ka mode yahan measure nahi kiya gaya.

## Practice Questions

1. 644 ko bits mein kaise padoge?

:::answer
**Jawab:** 6 owner ka rw- hai, 4 group ka r-- hai, 4 other ka r-- hai.

1. 4 read hai, 2 write, 1 execute.
2. 6 matlab 4+2, execute nahi.
3. ls -l mein yeh -rw-r--r-- dikhta hai.
4. Pehla minus type hai, permission nahi.

**Edges:** Sirf ek slot choose hota hai. Owner ke bina read, other ke read se owner ko read nahi milta.
:::

2. Directory pe x file pe x se alag kyun hai?

:::answer
**Jawab:** File pe x program start karta hai. Directory pe x path ke through andar jaane deta hai.

1. Directory pe r names list karta hai.
2. Directory pe w names create ya delete karta hai.
3. r bina x ke names dikhta hai, open nahi.
4. x bina r ke known name open hota hai, ls nahi.

**Edges:** Directory ka w file delete kar sakta hai chahe file aapki na ho, jab tak sticky bit na ho.
:::

3. umask 022 nayi file ko 644 kyun banata hai?

:::answer
**Jawab:** File 666 se start hoti hai. 022 group aur other ki write bit hatata hai.

1. Directory 777 se start hoti hai aur 755 ban jaati hai.
2. Base 666 mein execute hai hi nahi.
3. x ke liye alag chmod chahiye.
4. umask process ka hai, file ka nahi.

**Edges:** umask 077 files ko 600 banata hai. Cron ka umask aapki shell se alag ho sakta hai.
:::

4. 600 aur 644 mein secret ke liye kaun sa choose karoge?

:::answer
**Jawab:** 600, kyunki 644 other ko read de deta hai.

1. Private key isi tarah tight honi chahiye.
2. Directory 700 list aur enter dono rokta hai.
3. 777 script ko koi bhi badal sakta hai.
4. 755 program chalne deta hai, likhne nahi.

**Edges:** SSH loose private key ko reject kar deta hai. Woh agle chapter ka rule hai, idea yahi hai.
:::

5. Sticky bit /tmp pe kya rokta hai?

:::answer
**Jawab:** Woh doosre user ki file unlink karna rokta hai, chahe directory world-writable ho.

1. ls mein aakhri t sticky dikhata hai.
2. Bina sticky ke directory w bahut power hai.
3. Delete file content write nahi hai.
4. Root aur directory owner phir bhi hata sakte hain.

**Edges:** drwxrwxrwt mein pehla d directory hai aur aakhri t sticky hai.
:::

6. chmod u+x aur chmod 755 mein kya farq hai?

:::answer
**Jawab:** u+x sirf owner ka execute jodta hai. 755 teeno slots ko exact mode pe set kar deta hai.

1. Symbolic plus baaki bits nahi mitata.
2. Numeric mode poori string replace karta hai.
3. -R tree ki har cheez badal deta hai.
4. Pehle ek file pe try karo.

**Edges:** bash file ko x ke bina bhi padh sakta hai. Kernel ka ./ path exec bit maangta hai.
:::

## Assignment

Home ke demo-notes mein deploy.sh banao jiski pehli line #!/bin/sh ho aur woh echo demo karti ho. ls -l se shuru ka mode likho. chmod 644 karo, phir chmod 754, aur dono ls -l lines ko bits mein translate karo: kaun sa slot read, write, ya execute hai. ./deploy.sh try karo. Phir chmod 600 karke dekho ki group read gayab hai. umask print karo aur ek nayi file bana kar uska mode umask se match karo. Kisi server ki asli key ya company file ka mode mat badalna.

## Q&A

:::qa
ls -l ki permission string ko kaise padhte ho?
---
Pehla character type hai: minus file, d directory, l symlink. Uske baad nau bits teen teen ke slots mein hain: user, group, other. Har slot rwx hai. Minus ka matlab woh bit off hai. -rw-r--r-- 644 hai. rwxr-xr-x 755 hai.

Kernel ek hi slot choose karta hai. Owner match kare to user slot, warna group, warna other. Bits mix nahi hoti. Root normal server pe mode bypass kar sakta hai. Security modules aur rules jod sakte hain. Interview mein left se padho.
:::

:::qa
4, 2, aur 1 ko mode number kaise banate hain?
---
Read 4 hai, write 2, execute 1. Slot ka digit unka sum hai. 7 sab hai, 6 read write, 5 read execute, 4 sirf read, 0 kuch nahi. Teen digits user, group, other hain. chmod 644 poora mode set karta hai. chmod u+x sirf ek bit jodta hai.

Chautha digit setuid, setgid, ya sticky ho sakta hai. Use baad mein seekho. Pehle 644, 755, aur 600 pakke karo. -R se pehle socho, kyunki woh saari tree badal deta hai.
:::

:::qa
Directory permissions ko file permissions se kaise alag yaad rakhen?
---
Directory naam ki table hai. r list hai, x enter hai, w naam jodna ya hatana hai. File pe r content padhna hai, w content badalna, x program start karna. Sirf directory r se aap names dekhte ho lekin open nahi karte. Sirf x se known path open hota hai, ls nahi.

Directory write file delete kar sakta hai chahe aap owner na ho. Sticky bit, /tmp ka t, yeh rokta hai. Delete bytes ko edit nahi karta. Woh directory entry hatata hai.
:::

:::qa
umask chmod se kaise alag hai?
---
chmod existing file ka mode set karta hai. umask future create se bits hatata hai. Programs file ko 666 aur directory ko 777 maangte hain. umask 022 write bit group aur other se hata kar file 644 aur directory 755 banata hai. Execute base 666 mein hota hi nahi, isliye script ko alag se +x chahiye.

umask process ka hai. Do shells alag ho sakti hain. Cron alag ho sakta hai. Important script mein umask set karo ya baad mein chmod karo. 077 private default hai, 600 aur 700.
:::

:::qa
Secret file ka mode kya rakhoge?
---
600, taaki sirf owner read aur write kar sake. 644 other ko read de deta hai. Directory 700 rakho taaki naam bhi list na ho. 777 ya 666 mat rakhna, kyunki koi bhi content badal sakta hai. Script ke liye 755 kaafi hai: chalao, likho mat.

Yeh demo rule hai. Kisi company ki file ka mode maine measure nahi kiya. SSH private key loose mode pe reject hoti hai. Wahi instinct har token pe use karo. Mode theek karna chmod hai, file delete karna nahi.
:::

:::qa
chown normal user kyun nahi kar paata?
---
Owner badalna file ko doosre user ke haath de deta hai. Normal user yeh nahi kar sakta, warna woh quota ya access ko doosre pe daal sakta hai. Root chown kar sakta hai. Group ko aap un groups mein badal sakte ho jinme aap khud ho, chown :group ya chgrp se.

Pehle id aur ls -l dekho. Galat sudo chown aapko file se lock kar sakta hai. Setgid directory nayi files ko folder ka group de sakti hai. Woh umask se alag cheez hai. Ownership aur mode ko alag bolo.
:::


---
title: "Linux Files"
slug: linux-files
section: git-devops
code: none
description: "Absolute aur relative path, roz ke file commands, aur inode, hard link, symlink ka farq."
tags: [linux, files, inode, find]
---

## Introduction

Linux pe sab kuch ek path hai. Path folders ki list hai jo ek file ya directory tak le jaati hai. Root ka naam sirf / hai. Absolute path / se shuru hota hai aur hamesha same jagah dikhata hai, chahe aap kisi bhi directory mein khade ho. Relative path current directory se shuru hota hai. . ka matlab yahi folder hai aur .. ka matlab parent folder. ~ aapke home ka short form hai, lekin use shell expand karti hai, har program nahi. Is chapter mein hum paths, copy, move, remove, read, search, aur inode ko dekhenge. Yeh Git nahi hai. Yeh disk ka tree hai.

Server pe recycle bin nahi hota. rm file ko trash mein nahi bhejta. Woh naam hata deta hai. Agar woh last name thi aur koi process file ko open nahi rakhe, to data bhi ja sakta hai. Isliye commands ko pehle echo ya ls se dekho, phir asli remove chalao. Demo folder apne home ke andar banao, root ke andar nahi. Sample commands sirf example output dikhate hain. Yeh site unhe CI mein nahi chalati. Kisi company ki asli disk listing yahan nahi hai. dev user aur demo-notes folder tutorial hain.

## 1. Paths

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Paths
subtitle: Jaise Amazon Paths dikhaye
nodes: Root | Absolute | Relative
captions: slash | from-root | from-here
pill: ok | focus
step: 1. Root | Root / hai, koi drive letter nahi. | focus: 0
step: 2. Absolute | Absolute path / se shuru hota hai. | focus: 1
step: 3. Relative | Relative path current directory se chalta hai. | focus: 2
:::

### 1.1 Absolute aur relative

:::steps
title: Absolute aur relative
subtitle: Jaise Amazon aur Absolute aur relative
nodes: Root | Absolute | Relative
captions: slash | from-root | from-here
pill: ok | focus
step: 1. Root | Root / hai, koi drive letter nahi. | focus: 0
step: 2. Absolute | Absolute path / se shuru hota hai. | focus: 1
step: 3. Relative | Relative path current directory se chalta hai. | focus: 2
:::

pwd current directory ka absolute path print karta hai. cd us directory mein le jaata hai. cd bina argument ke home pe le jaata hai. cd - pichhli directory pe wapas jaata hai. Path ke beech / separator hai. Aakhir mein extra / aksar directory ke liye optional hota hai, lekin rm jaise command mein khali variable ke saath yeh khatarnak ho sakta hai. Spaces wale naam ko quotes mein rakho, jaise "my notes". Bina quotes ke shell use do arguments samajhti hai. Tab completion seekho, lekin exam mein path ko khud likhna aana chahiye.

Kuch directories convention se fixed hain. /etc config rakhta hai. /var badalne wala data aur logs rakhta hai. /tmp temporary files ke liye hai. /home users ke folders hain. /usr programs ka share hota hai. Yeh layout Filesystem Hierarchy Standard ka idea hai, har company ka private map nahi. Aapka app /opt ya home ke niche bhi ho sakta hai. Interview mein yeh mat bolo ki har log file /var/log/app.log pe hi hoti hai. Path project decide karta hai. Pehle pwd aur ls se dekho, phir assume karo.

### 1.2 Dot aur tilde

:::steps
title: Dot aur tilde
subtitle: Jaise Amazon aur Dot aur tilde
nodes: Dot | Parent | Tilde
captions: here | up | home
pill: ok | focus
step: 1. Dot | . current directory hai. | focus: 0
step: 2. Parent | .. parent directory hai. | focus: 1
step: 3. Tilde | ~ shell ke liye home hai. | focus: 2
:::

Hidden file ka naam dot se shuru hota hai, jaise .gitignore. ls use nahi dikhata. ls -la dikhata hai. -l long format hai, owner, size, aur time ke saath. -a all hai, hidden samet. . aur .. har directory ki entries hain. .gitignore Git ka file hai, Linux ka hidden rule nahi. Dono ko mix mat karo. Sirf dot se shuru hone se file secret nahi hoti. Permissions alag chapter mein hain. Koi bhi user jise directory read hai, naam dekh sakta hai. Secret ke liye mode aur jagah dono matter karte hain.

Tilde ko shell expand karti hai, cron ya koi program jo shell se nahi chalta, use expand nahi karega. Script mein $HOME use karo. Woh variable hai. ~ shortcut hai. find aur kuch tools ko absolute path do jab aap sure hona chahte ho. Relative path tab badal jaati hai jab aap cd karte ho. Script ke andar pehle cd karo ya absolute path likho, warna aap galat folder mein file bana doge. Yeh bug tab dikhta hai jab wahi script do directories se chalao. Output alag hota hai. pwd se confirm karo.

## 2. Copy, move, remove

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Copy, move, remove
subtitle: Jaise Amazon Copy, move, remove dikhaye
nodes: Copy | Move | Make
captions: new | name | parents
pill: ok | focus
step: 1. Copy | cp naya file banata hai, purana rehta hai. | focus: 0
step: 2. Move | mv naam ya directory badalta hai. | focus: 1
step: 3. Make | mkdir -p missing parents bhi bana deta hai. | focus: 2
:::

### 2.1 cp, mv, mkdir

:::steps
title: cp, mv, mkdir
subtitle: Jaise Amazon aur cp, mv, mkdir
nodes: Copy | Move | Make
captions: new | name | parents
pill: ok | focus
step: 1. Copy | cp naya file banata hai, purana rehta hai. | focus: 0
step: 2. Move | mv naam ya directory badalta hai. | focus: 1
step: 3. Make | mkdir -p missing parents bhi bana deta hai. | focus: 2
:::

cp source dest file ki nayi copy banata hai. Alag inode, alag bytes, jab tak aap hard link na banao. cp -r directory ko recursive copy karta hai. mv same filesystem pe aksar sirf naam badalta hai, data copy nahi karta. Doosre filesystem pe mv copy karke purana naam hata deta hai. Isliye badi file ka mv same disk pe sasta hai. mkdir -p tmp/demo/notes beech ke folders bana deta hai aur error nahi deta agar woh pehle se hon. Bina -p ke missing parent pe mkdir fail hota hai. Yeh flags roz ke kaam hain.

Overwrite se pehle socho. cp aur mv dest ko replace kar sakte hain. cp -i aur mv -i poochte hain. Alias se aapki machine pe -i lagaa ho sakta hai, server pe nahi. Assume mat karo. Destination path ko ls se dekho. Agar aap directory ke andar rakhna chahte ho to dest ke aakhir mein slash ya existing directory do. Galat dest se aap file ko us naam ki file bana dete ho, folder ke andar nahi. Yeh common slip hai. Command ko ek baar dry tarike se padho: source kaun hai, dest kaun hai.

### 2.2 rm aur trash nahi

:::steps
title: rm aur trash nahi
subtitle: Jaise Amazon aur rm aur trash nahi
nodes: Name | Recursive | Empty
captions: unlink | tree | danger
pill: ok | focus
step: 1. Name | rm naam hataata hai, trash nahi bharta. | focus: 0
step: 2. Recursive | rm -r directory ke andar jaata hai. | focus: 1
step: 3. Empty | Khali variable ke saath rm -rf root tak ja sakta hai. | focus: 2
:::

rm file naam unlink karta hai. Agar link count zero ho jaaye aur koi process file open na rakhe, to blocks free ho sakte hain. rm -r directory tree hatata hai. rm -f force hai, missing file pe error nahi. rm -rf dono ko jodta hai aur bahut khatarnak hai. Classic bug yeh hai: dir khali hai aur aap rm -rf "$dir/" chala dete ho. Khali dir plus slash / ban jaata hai, yaani root. Poori disk hat sakti hai agar aapke paas permission ho. Variable ko pehle check karo. Demo folder ka poora path likho. Kabhi bhi root pe practice mat karo.

rm -i har file pe poochta hai. Badi directory mein yeh slow hai, lekin pehli baar safe hai. Pehle find se list nikalo ki kya hate ga. Phir command chalao. sudo rm aur bhi khatarnak hai kyunki woh root ke rights se chalta hai. sudo ko is chapter ka habit mat banao. Apne home ke demo folder mein kaam karo. Agar file busy hai, process use open rakhe ho sakta hai. Tab naam hat jaaye lekin disk tab tak free na ho jab tak process band na ho. Woh inode wala idea agle section mein khulega.

## 3. Read aur search

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Read aur search
subtitle: Jaise Amazon Read aur search dikhaye
nodes: Cat | Less | Tail
captions: short | page | end
pill: ok | focus
step: 1. Cat | cat chhoti file poori dikhata hai. | focus: 0
step: 2. Less | less lambi file ko page karke dikhata hai. | focus: 1
step: 3. Tail | tail -f badhti hui file ke end pe rehta hai. | focus: 2
:::

### 3.1 cat, less, tail

:::steps
title: cat, less, tail
subtitle: Jaise Amazon aur cat, less, tail
nodes: Cat | Less | Tail
captions: short | page | end
pill: ok | focus
step: 1. Cat | cat chhoti file poori dikhata hai. | focus: 0
step: 2. Less | less lambi file ko page karke dikhata hai. | focus: 1
step: 3. Tail | tail -f badhti hui file ke end pe rehta hai. | focus: 2
:::

cat file poori file stdout pe likhta hai. Chhoti config ke liye theek hai. Lambi log pe terminal beh jaata hai. less file page karta hai. Space aage badhta hai, q quit karta hai. head -n 20 pehli lines dikhata hai. tail -n 20 aakhri lines. tail -f file ko follow karta hai jab koi process use likh raha ho. Ctrl-C use rokta hai. Yeh log dekhne ka roz ka tareeka hai. Binary file ko cat mat karo. Terminal par control characters aa sakte hain. file command pehle batati hai ki yeh text hai ya binary.

Output ko file mein bhejna redirection hai. command > out.txt stdout replace kar deta hai. >> append karta hai. 2> errors alag file mein bhejta hai. Yeh shell karta hai, command khud nahi. Isliye > ko rm jitna careful use karo, kyunki woh file ko truncate kar deta hai. Galat redirect se aap apni config mita sakte ho. Pehle echo se dekho ki command kya print karegi. Phir redirect. Sample output is chapter mein example hai. Aapki machine ka time aur owner alag honge.

### 3.2 find aur grep

:::steps
title: find aur grep
subtitle: Jaise Amazon aur find aur grep
nodes: Find | Grep | Both
captions: names | text | pipe
pill: ok | focus
step: 1. Find | find naam, type, aur time se files dhundhta hai. | focus: 0
step: 2. Grep | grep file ke andar text dhundhta hai. | focus: 1
step: 3. Both | Dono ko alag rakho. Ek path dhundhta hai, doosra text. | focus: 2
:::

find . -name '*.txt' current tree mein txt files dhundhta hai. -type f sirf files, -type d sirf directories. -mtime -1 last ek din mein badli files. Quotes isliye hain taaki shell star ko pehle expand na kare. find khud pattern dekhe. grep -R 'dal' . current tree ki files mein dal dhundhta hai. -n line number dikhata hai. -i case ignore karta hai. grep binary mein bhi ja sakta hai, isliye -I ya --binary-files=without-match useful hai. Dono tools search hain. find path choose karta hai. grep content choose karta hai.

ls ko script mein parse mat karo. Naam mein space aur newline ho sakte hain. find -print0 aur xargs -0 safe combination hai, lekin woh agle shell chapter ke baad aata hai. Abhi itna yaad rakho ki ls insaan ke liye hai. Machine ke liye find ya glob use karo. locate naam ka index use karta hai jo purana ho sakta hai. updatedb ke bina locate aaj ki file nahi dikhata. Interview mein find aur grep ka farq bolo. Dono ko ek command mat bana dena.

## 4. Inodes

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Inodes
subtitle: Jaise Amazon Inodes dikhaye
nodes: Dir | Inode | Data
captions: map | meta | blocks
pill: ok | focus
step: 1. Dir | Directory naam ko inode number se jodti hai. | focus: 0
step: 2. Inode | Inode mode, owner, size, aur data pointers rakhta hai. | focus: 1
step: 3. Data | Bytes data blocks mein rehte hain. | focus: 2
:::

### 4.1 Naam aur inode

:::steps
title: Naam aur inode
subtitle: Jaise Amazon aur Naam aur inode
nodes: Dir | Inode | Data
captions: map | meta | blocks
pill: ok | focus
step: 1. Dir | Directory naam ko inode number se jodti hai. | focus: 0
step: 2. Inode | Inode mode, owner, size, aur data pointers rakhta hai. | focus: 1
step: 3. Data | Bytes data blocks mein rehte hain. | focus: 2
:::

File ka naam directory ke andar ek entry hai. Asli metadata inode mein hai: mode, owner, group, size, timestamps, aur pointers jo data blocks tak jaate hain. ls -i inode number dikhata hai. Do alag naam same inode ko point kar sakte hain. Use hard link kehte hain. ln existing newlink hard link banata hai. Dono naam equal hain. Koi original nahi. rm ek naam hatata hai aur link count kam karta hai. Data tab jaata hai jab count zero ho aur koi open file handle na bache. Isliye delete karne ke baad bhi process file padh sakta hai.

Hard link directory pe normally allowed nahi hota, cycles se bachne ke liye. Hard link same filesystem ke andar hi banta hai, kyunki inode number us filesystem ka hai. Doosri disk pe ln fail hoga aur aapko cp use karna padega. Yeh detail interview mein accha lagta hai jab aap mv ko copy se alag karte ho. Same filesystem pe mv naam directory se directory mein badalta hai, inode wahi rehta hai. Alag filesystem pe inode naya banta hai. ls -i se pehle aur baad ka number compare karo.

### 4.2 Symlink

:::steps
title: Symlink
subtitle: Jaise Amazon aur Symlink
nodes: Link | Broken | Mode
captions: path | miss | type
pill: ok | focus
step: 1. Link | Symlink ek path ko text ki tarah store karta hai. | focus: 0
step: 2. Broken | Agar target na ho to link toot jaata hai. | focus: 1
step: 3. Mode | ls mein type character l hota hai. | focus: 2
:::

ln -s target link symbolic link banata hai. Woh inode alag hota hai. Uske data mein target path ka text hota hai. Jab aap link kholte ho, kernel us path ko follow karta hai. Agar target delete ho jaaye to link broken reh jaata hai. ls -l arrow se target dikhata hai. Relative symlink us directory ke hisaab se resolve hota hai jahan link khud baitha hai, aapke current directory ke hisaab se nahi. Yeh bug tab aata hai jab aap link ko doosri jagah move kar do. Absolute symlink stable rehta hai jab tak target ka absolute path na badle.

cp aur ls ke flags follow ya no-follow choose karte hain. cp -a archive mode hai jo links aur modes ko jitna ho sake preserve karta hai. Bina soche cp se aap link ki jagah target ki copy bana sakte ho, ya link ki copy. man page dekho jab doubt ho. Interview mein hard link aur symlink ka farq ek sentence mein bolo. Hard link doosra naam hai, same inode. Symlink ek path string hai, alag inode, jo toot sakta hai. Dono ko shortcut mat kaho. Shortcut sirf symlink ke kareeb hai.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon server pe files ko paths se dhoondh sakti hai. Yeh Amazon ka private disk layout nahi hai, sirf Linux files ka idea hai.
en: A team like Amazon can find files on a server by their paths. This is not a private disk layout from Amazon. It is the ordinary Linux file idea.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Folder apne home mein banao. Output ka owner, size, aur time example hain. Aapki machine pe yeh numbers alag honge.

```bash list-demo.sh
mkdir -p "$HOME/demo-notes"
printf 'rice\n' > "$HOME/demo-notes/menu.txt"
ls -la "$HOME/demo-notes"
```

Example output, CI mein nahi chalta:

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

Quotes star ko shell se bachate hain. find khud *.txt pattern dekhta hai. Yeh company ki disk ki listing nahi hai.

```bash find-txt.sh
find "$HOME/demo-notes" -type f -name '*.txt'
```

Example output, CI mein nahi chalta:

```output
/home/dev/demo-notes/menu.txt
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
line: An absolute path starts at the root. A relative path starts where I am. | Absolute path root se shuru hota hai. Relative path wahan se jahan main hoon.
line: rm removes a name. A server does not have a trash bin. | rm naam hataata hai. Server pe trash bin nahi hota.
line: I print the path before rm, and I never use an empty variable. | Main rm se pehle path print karta hoon, aur khali variable kabhi use nahi karta.
line: find selects paths. grep selects text inside files. | find paths choose karta hai. grep files ke andar text choose karta hai.
line: A hard link is another name for the same inode. | Hard link same inode ka doosra naam hai.
line: A symlink stores a path. It breaks if the target is gone. | Symlink path store karta hai. Target gayab ho to woh toot jaata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Paths.** pwd current directory ka absolute path print karta hai. cd us directory mein le jaata hai. cd bina argument ke home pe le jaata hai. cd - pichhli directory pe wapas jaata hai. Path ke beech / separator hai. Aakhir mein extra / aksar directory ke liye optional hota hai, lekin rm jaise command mein khali variable ke saath yeh khatarnak ho sakta hai. Spaces wale naam ko quotes mein rakho, jaise "my notes". Bina quotes ke shell use do arguments samajhti hai. Tab completion seekho, lekin exam mein path ko khud likhna aana chahiye.
- **2. Copy, move, remove.** cp source dest file ki nayi copy banata hai. Alag inode, alag bytes, jab tak aap hard link na banao. cp -r directory ko recursive copy karta hai. mv same filesystem pe aksar sirf naam badalta hai, data copy nahi karta. Doosre filesystem pe mv copy karke purana naam hata deta hai. Isliye badi file ka mv same disk pe sasta hai. mkdir -p tmp/demo/notes beech ke folders bana deta hai aur error nahi deta agar woh pehle se hon. Bina -p ke missing parent pe mkdir fail hota hai. Yeh flags roz ke kaam hain.
- **3. Read aur search.** cat file poori file stdout pe likhta hai. Chhoti config ke liye theek hai. Lambi log pe terminal beh jaata hai. less file page karta hai. Space aage badhta hai, q quit karta hai. head -n 20 pehli lines dikhata hai. tail -n 20 aakhri lines. tail -f file ko follow karta hai jab koi process use likh raha ho. Ctrl-C use rokta hai. Yeh log dekhne ka roz ka tareeka hai. Binary file ko cat mat karo. Terminal par control characters aa sakte hain. file command pehle batati hai ki yeh text hai ya binary.
- **4. Inodes.** File ka naam directory ke andar ek entry hai. Asli metadata inode mein hai: mode, owner, group, size, timestamps, aur pointers jo data blocks tak jaate hain. ls -i inode number dikhata hai. Do alag naam same inode ko point kar sakte hain. Use hard link kehte hain. ln existing newlink hard link banata hai. Dono naam equal hain. Koi original nahi. rm ek naam hatata hai aur link count kam karta hai. Data tab jaata hai jab count zero ho aur koi open file handle na bache. Isliye delete karne ke baad bhi process file padh sakta hai.

## Practice Questions

1. Absolute path relative path se kaise alag hai?

:::answer
**Jawab:** Absolute path / se shuru hota hai aur current directory pe depend nahi karta. Relative path aapke pwd se chalta hai.

1. pwd absolute path batata hai.
2. . current folder hai aur .. parent.
3. ~ shell home expand karta hai, har program nahi.
4. Script mein $HOME ya absolute path safer hai.

**Edges:** cd ke baad relative path doosri jagah point kar sakti hai. pwd se confirm karo.
:::

2. ls aur ls -la mein kya farq hai?

:::answer
**Jawab:** ls simple names dikhata hai. -l details dikhata hai aur -a hidden names bhi.

1. Dot se shuru naam hidden hota hai.
2. . aur .. directory entries hain.
3. .gitignore Git ka file hai, Linux secret nahi.
4. Hidden hone se permissions nahi badalti.

**Edges:** Long format owner, size, aur time dikhata hai. Mode bits agle chapter mein hain.
:::

3. rm trash kyun nahi hai?

:::answer
**Jawab:** rm naam unlink karta hai. Last name aur koi open handle na ho to data ja sakta hai.

1. Server pe recycle bin assume mat karo.
2. rm -r directory tree hatata hai.
3. Pehle find ya ls se list dekho.
4. Khali variable ke saath rm -rf / ban sakta hai.

**Edges:** sudo rm root rights se chalta hai. Home ke demo folder mein practice karo.
:::

4. find aur grep ka kaam alag kaise hai?

:::answer
**Jawab:** find path, type, aur time se files choose karta hai. grep un files ke andar text choose karta hai.

1. find . -name '*.txt' names dhundhta hai.
2. Quotes star ko shell se bachati hain.
3. grep -R 'dal' . text dhundhta hai.
4. ls ko script mein parse mat karo.

**Edges:** locate index purana ho sakta hai. Aaj ki file ke liye find use karo.
:::

5. Hard link aur symlink mein kya farq hai?

:::answer
**Jawab:** Hard link same inode ka doosra naam hai. Symlink alag inode hai jisme target path ka text hai.

1. ln hard link banata hai, ln -s symlink.
2. rm hard link pe sirf ek naam hatata hai.
3. Symlink target delete hone pe toot jaata hai.
4. Hard link same filesystem tak limited hai.

**Edges:** Same disk pe mv aksar inode nahi badalta. Doosri disk pe naya inode banta hai.
:::

6. tail -f aur cat mein kab kaun sa choose karoge?

:::answer
**Jawab:** cat chhoti poori file ke liye hai. tail -f badhti hui log ke end ke liye hai.

1. Lambi file pe less use karo.
2. head -n shuru ki lines dikhata hai.
3. Ctrl-C follow ko rokta hai.
4. Binary pe cat mat chalao.

**Edges:** file command pehle text ya binary batati hai. Galat redirect file ko truncate kar deta hai.
:::

## Assignment

Apne home ke andar demo-notes folder banao. menu.txt mein ek line likho. pwd, ls -la, aur ls -i chalao. Phir ln se hard link aur ln -s se symlink banao. ls -li se inode numbers compare karo. Hard link ka ek naam rm karo aur doosre naam se file ab bhi padho. Symlink ka target hata kar dekho ki link broken dikhta hai. find se txt files ki list nikalo. rm -rf ko sirf is poore demo path pe soch kar use karo, kabhi khali variable ke saath nahi. Company server pe yeh practice mat karna.

## Q&A

:::qa
Path ke teen roop kaun se hain?
---
Absolute path / se shuru hota hai aur current directory se independent hai. Relative path pwd se chalti hai. . current hai, .. parent hai. ~ home ka shell shortcut hai. Script mein ~ pe bharosa mat karo, $HOME ya absolute path likho.

/etc, /var, /tmp, /home, aur /usr conventions hain, kisi ek company ka secret map nahi. App ka log path project decide karta hai. Pehle pwd aur ls chalao. Spaces wale naam ko quotes mein do, warna shell unhe do arguments bana deti hai.
:::

:::qa
cp, mv, aur rm disk pe kya badalte hain?
---
cp naya inode aur naye bytes banata hai, hard link ke alawa. mv same filesystem pe aksar sirf directory entry ko naye naam pe le jaata hai, inode wahi rehta hai. Doosre filesystem pe mv copy plus remove ban jaata hai. rm naam unlink karta hai.

Server pe trash nahi hota. rm -rf khali variable ke saath root ban sakta hai, jaise dir empty ho aur command "$dir/" ho. Pehle path print karo. sudo rm ko habit mat banao. Demo sirf home folder mein karo.
:::

:::qa
Log file ko kaise padhte ho?
---
Chhoti file ke liye cat theek hai. Lambi file ke liye less, taaki terminal na bahre. head shuru dikhata hai aur tail aakhir. tail -f tab use karo jab process file likh rahi ho. Ctrl-C follow band karta hai. Binary ko cat mat karo. file command type batati hai.

> file ko truncate karta hai. Galat redirect config mita sakta hai. Pehle command ko bina redirect ke dekho. Sample listing ka owner dev tutorial hai. Aapki machine ka owner alag hoga. Company ki asli log yahan paste nahi karni.
:::

:::qa
find aur grep ko interview mein kaise alag karoge?
---
find filesystem walk karta hai aur naam, type, ya time se paths choose karta hai. grep file content mein string ya regex dhundhta hai. find . -name '*.txt' names hai. grep -R 'dal' . text hai. Dono ko pipe kar sakte ho, lekin kaam alag hai.

ls ko parse mat karo kyunki names mein space hota hai. locate index purana ho sakta hai. Quotes star ko shell expansion se bachate hain taaki find khud pattern dekhe. Yeh Linux search hai, git log nahi.
:::

:::qa
Inode, hard link, aur symlink ko ek saath samjhao.
---
Directory naam ko inode number se map karti hai. Inode metadata aur data pointers rakhta hai. Hard link doosra naam hai jo same inode number rakhta hai. rm ek naam hatata hai. Data tab jaata hai jab link count zero ho aur koi process file open na rakhe.

Symlink alag inode hai. Usme target path ka text hota hai. Target gayab ho to link toot jaata hai. Hard link same filesystem tak hai. Relative symlink us directory se resolve hota hai jahan link baitha hai. ls -i number dikhata hai aur ls -l symlink ka arrow dikhata hai.
:::

:::qa
Hidden file aur private file same kyun nahi hain?
---
Dot se shuru naam ls se chhupta hai, ls -la se nahi. Yeh convention hai. Jo user directory read kar sakta hai, woh naam dekh sakta hai. Private ka matlab mode bits hain: kaun read, write, ya execute kar sakta hai. Woh agla chapter hai.

.gitignore bhi dot file hai, lekin woh Git ko batati hai ki kaun se names ignore karne hain. Linux use automatically secret nahi banata. Secret ko sahi directory aur tight mode chahiye, aur use repo mein commit nahi karna.
:::


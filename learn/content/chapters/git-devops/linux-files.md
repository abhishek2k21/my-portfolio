---
title: "Linux Files"
slug: linux-files
section: git-devops
description: "Path file tak le jaata hai, rm naam hataata hai, aur inode data rakhta hai jabki directory sirf naam rakhti hai."
tags: ["linux", "files", "inode", "find"]
code: none
template: concept
---

## Why it matters

Server pe galat path galat file kholti hai, aur `rm` trash mein nahi bhejta. Bina iske aap relative path se doosri directory mein file bana doge, ya khali variable se root chhu jaoge. Interviewer absolute aur relative, `find` aur `grep`, aur hard link aur symlink ka farq poochta hai. Asli job mein log aur config ka path pehle `pwd` se confirm hota hai, assume nahi. Yeh chapter disk ka tree hai, Git ka object nahi.

## Definition

Path folders ki list hai jo ek file ya directory tak le jaati hai. Absolute path `/` se shuru hota hai aur hamesha same jagah dikhata hai. Relative path current directory se shuru hota hai. Naam directory ki entry hai. Asli metadata inode mein hai: mode, owner, size, timestamps, aur data blocks ke pointers. Do naam ek hi inode ko point kar sakte hain.

Chhota example: `~/demo/menu.txt` home ke andar ek file hai. `menu.txt` sirf tab wahi file hai jab aap `~/demo` mein khade ho. `cd` ke baad wahi relative naam doosri jagah dikha sakta hai.

## How it works

### Absolute, relative, dot, aur tilde

`pwd` current directory ka absolute path print karta hai. `cd` us directory mein le jaata hai. Bina argument ke `cd` home pe jaata hai. `cd -` pichhli directory pe lautata hai. `.` yahi folder hai aur `..` parent. Path ke beech `/` separator hai. Space wale naam ko quotes mein rakho, jaise `"my notes"`. Bina quotes ke shell do arguments bana deti hai.

`/etc` config rakhta hai, `/var` badalne wala data aur logs, `/tmp` temporary files, `/home` users, aur `/usr` shared programs. Yeh Filesystem Hierarchy Standard ka idea hai, kisi ek project ka private map nahi. App `/opt` ya home ke niche bhi ho sakti hai. Har log file `/var/log/app.log` pe hi hoti hai, yeh mat kaho. Pehle `pwd` aur `ls` dekho.

Hidden file ka naam dot se shuru hota hai, jaise `.gitignore`. `ls` use nahi dikhata. `ls -la` dikhata hai. `-l` owner, size, aur time dikhata hai. `-a` hidden samet. Dot se shuru hone se file secret nahi hoti. Mode agle chapter ka topic hai. `~` shell expand karti hai. Cron ya koi program jo shell se nahi chalta, tilde nahi kholta. Script mein `$HOME` likho. Relative path `cd` ke baad badal jaati hai. Script ke andar pehle `cd` karo ya absolute path likho, warna do directories se wahi script do jagah file bana deti hai.

### Copy, move, aur remove

`cp` nayi copy banata hai, alag inode, jab tak aap hard link na banao. `cp -r` directory ko recursive copy karta hai. `mv` same filesystem pe aksar sirf naam badalta hai, data copy nahi karta. Doosre filesystem pe `mv` copy karke purana naam hata deta hai. Badi file ka `mv` same disk pe sasta isliye hai. `mkdir -p ~/demo/notes` beech ke folders bana deta hai aur pehle se hon to error nahi deta. Bina `-p` ke missing parent pe `mkdir` fail hota hai.

`cp` aur `mv` destination replace kar sakte hain. `-i` poochta hai. Aapki laptop pe alias `-i` laga ho sakta hai, server pe nahi. Destination directory honi chahiye to existing directory do. Galat dest file ko us naam ki file bana deta hai, folder ke andar nahi.

`rm` naam unlink karta hai. Link count zero ho aur koi process file open na rakhe, to blocks free ho sakte hain. Server pe recycle bin nahi hota. `rm -r` tree hatata hai. `rm -f` missing file pe error nahi deta. `rm -rf` dono jodta hai. Classic bug: variable khali hai aur aap `rm -rf "$dir/"` chala dete ho. Khali value plus slash `/` ban jaata hai, yaani root. Pehle path print karo. `~/demo` ka poora path likho. Root pe practice mat karo. `sudo rm` root ke rights se chalta hai, isliye aur khatarnak hai. Busy file ka naam hat sakta hai, lekin disk tab tak free nahi jab tak process band na ho.

### Padhna, dhundhna, aur inode

`cat` chhoti file stdout pe likhta hai. Lambi log pe `less` use karo. Space aage badhta hai, `q` quit. `head -n 20` pehli lines, `tail -n 20` aakhri. `tail -f` likhi ja rahi file ko follow karta hai. Ctrl-C use rokta hai. Binary ko `cat` mat karo. `file` pehle batati hai text hai ya binary. `>` stdout replace karta hai aur file kaat deta hai. `>>` append karta hai. `2>` errors alag bhejta hai. Redirect shell karti hai. Galat `>` config mita sakta hai.

`find ~/demo -name '*.txt'` tree mein txt files dhundhta hai. Quotes isliye hain taaki shell star pehle expand na kare. `-type f` sirf files. `grep -R -n 'dal' ~/demo` files ke andar text dhundhta hai aur line number dikhata hai. `find` path choose karta hai. `grep` content choose karta hai. `ls` ko script mein parse mat karo. Naam mein space ho sakta hai. `locate` purana index use karta hai. `updatedb` ke bina aaj ki file nahi dikhti.

`ls -i` inode number dikhata hai. `ln existing newlink` hard link banata hai. Dono naam equal hain. Koi original nahi. `rm` ek naam hatata hai aur count kam karta hai. Data tab jaata hai jab count zero ho aur koi open handle na bache. Hard link same filesystem ke andar hi banta hai, kyunki inode number us filesystem ka hai. Directory pe normally hard link allowed nahi, cycles se bachne ke liye. Same disk pe `mv` inode wahi rakhta hai. Alag disk pe naya inode banta hai.

`ln -s target link` symlink banata hai. Inode alag hota hai. Uske data mein target path ka text hota hai. Target delete ho to link toot jaati hai. Relative symlink us directory ke hisaab se resolve hoti hai jahan link khud baitha hai, aapke current directory ke hisaab se nahi. Link ko move karoge to relative target toot sakta hai. Absolute symlink tab tak stable hai jab tak target ka absolute path na badle. `cp -a` links aur modes jitna ho sake preserve karta hai. Bina soche `cp` target ki copy bana sakta hai, link ki nahi.

| | Hard link | Symlink |
| --- | --- | --- |
| Kya hai | Doosra naam, same inode | Alag inode jisme target path ka text hai |
| Syntax | `ln existing newlink` | `ln -s target link` |
| Kab use karo | Same filesystem pe doosra equal naam | Doosri disk, ya aisa shortcut jo toot sake |
| Speed ya memory | Extra naam, data blocks share | Chhoti path string, follow karne pe target padhta hai |
| Common pitfall | Doosri disk pe `ln` fail ho jaata hai | Link move karne pe relative target toot jaata hai |

Same disk pe doosra equal naam chahiye to hard link choose karo, aur path badal sakta ho ya disk alag ho to symlink, kyunki hard link inode number share karta hai aur symlink sirf text rakhti hai.

## Example

Commands `~/demo` ke andar chalti hain. Owner, size, aur time aapki machine pe alag honge. Neeche ka text example output hai, live server nahi.

```bash list-demo.sh
mkdir -p ~/demo
printf 'rice\n' > ~/demo/menu.txt
ls -la ~/demo
```

Neeche ka text example output hai, live server nahi.

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

Quotes star ko shell se bachate hain. Neeche ka text example output hai, live server nahi.

```bash find-txt.sh
find ~/demo -type f -name '*.txt'
```

Neeche ka text example output hai, live server nahi.

```output
/home/dev/demo/menu.txt
```

`ls -la` type, mode, owner, aur naam dikhata hai. `find` sirf matching path print karta hai. Yeh kisi company ki disk listing nahi hai.

Khud try karo. `rm` data turant kab tak nahi mitata, aur `find` aur `grep` ka kaam kahan alag hai?

:::answer
`rm` naam hataata hai. Data tab jaata hai jab link count zero ho aur koi process file open na rakhe. `find` path choose karta hai. `grep` file ke andar text choose karta hai.
:::

## Common mistakes

- Relative path ko absolute maan lena. `cd` ke baad wahi naam doosri file khol sakta hai.
- `rm -rf "$dir/"` jab `dir` khali ho. Slash root ban jaata hai.
- `~` ko script mein likhna jab command shell se nahi chalti. `$HOME` likho.
- `ls` ko script mein parse karna. Naam mein space hota hai. `find` use karo.
- Symlink ko hard link bolna. Symlink path string hai aur toot sakti hai.

## Summary

- **Path.** Absolute path `/` se shuru hota hai. Relative path current directory se, aur `~` shell expand karti hai.
- **Remove.** `rm` naam unlink karta hai. Server pe trash nahi hota. Khali variable se pehle path print karo.
- **Read.** `less` aur `tail -f` lambi file ke liye hain. `>` file kaat deta hai.
- **Search.** `find` path choose karta hai. `grep` content choose karta hai. Quotes star ko shell se bachate hain.
- **Inode.** Hard link same inode ka doosra naam hai. Symlink alag inode hai jisme path ka text hai.

Agle chapter Permissions mein aap `rwx` bits, directory ka `x`, aur umask padhoge.

## Practice

1. Same filesystem pe `mv` inode kyun nahi badalta, aur doosri disk pe kyun badalta hai?

:::answer
Inode number us filesystem ka hai. Same disk pe `mv` directory entry ka naam badalta hai aur data blocks wahi rehte hain. Doosri disk pe woh number valid nahi, isliye `mv` copy karke naya inode banata hai aur purana naam hata deta hai. Hard link bhi isi wajah se doosri disk pe fail hota hai.
:::

2. `find ~/demo -name *.txt` bina quotes ke galat kyun ho sakta hai?

:::answer
Shell star ko command se pehle expand karti hai. `~/demo` mein koi txt file ho to `find` ko pattern ki jagah ready naam milta hai. Quotes pattern ko `find` tak pahunchate hain, taaki `find` khud match kare. Koi match na ho to shell literal `*.txt` bhi bhej sakti hai, jo aapka matlab nahi hota.
:::

## Interview Q&A

:::qa
Absolute path aur relative path mein kya farq hai?
---
Absolute path `/` se shuru hota hai aur current directory se independent hai. Relative path wahan se shuru hota hai jahan aap khade ho. `.` yahi folder hai, `..` parent. `~` home ka shortcut hai, lekin shell use expand karti hai. Cron jaise program tilde nahi kholta, isliye script mein `$HOME` likho. `pwd` se confirm karo, warna wahi script do directories se do jagah file bana deti hai.
:::

:::qa
`rm` file ko trash mein kyun nahi bhejta?
---
`rm` directory se naam unlink karta hai. Link count zero ho aur koi process file open na rakhe, to blocks free ho sakte hain. Server pe recycle bin nahi hota. `rm -rf` aur khali variable mil kar `/` ban sakte hain, jo root hai. Pehle poora path print karo, `~/demo` ke andar practice karo, aur root pe experiment mat karo. Busy file ka naam hat sakta hai jabki process data ab bhi padh raha ho.
:::

:::qa
Hard link aur symlink mein kya farq hai?
---
Hard link doosra naam hai, same inode, same filesystem. Koi original nahi. `rm` ek naam hatata hai aur count kam karta hai. Data tab jaata hai jab count zero ho. Symlink alag inode hai jisme target path ka text likha hai. Target delete ho to link toot jaati hai. Relative symlink us directory se resolve hoti hai jahan link baitha hai. Link move karoge to woh target galat ho sakta hai. Dono ko ek hi shortcut mat kaho.
:::

:::qa
`find` aur `grep` ka kaam kahan alag hai?
---
`find` path, type, aur naam choose karta hai, jaise `find ~/demo -type f -name '*.txt'`. Quotes star ko shell se bachate hain. `grep` file ke andar text choose karta hai, jaise `grep -R -n 'dal' ~/demo`. Dono search hain, sawal alag hai. `ls` insaan ke liye hai. Script mein `ls` parse mat karo, kyunki naam mein space ho sakta hai. `locate` purana index dikha sakta hai, aaj ki file nahi.
:::

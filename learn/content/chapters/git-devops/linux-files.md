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

Server par galat path dene se galat file khul jaati hai, aur `rm` kuch bhi trash bin mein nahi bhejta. Agar yeh clear na ho, to relative path doosri directory mein file bana dega ya khali variable root `/` ko chhu lega. Interviews mein absolute aur relative path, `find` aur `grep`, aur hard link aur symlink ka farq poocha jaata hai. Asli kaam mein kisi log ya config path ko maan lene ke bajay pehle `pwd` aur `ls` se confirm kiya jaata hai—yeh chapter disk ke filesystems ko samjhata hai.

## Definition

*Path* folders ki woh list hai jo kisi file ya directory tak jaati hai: *absolute path* `/` se shuru hota hai aur hamesha ek hi jagah dikhata hai, jabki *relative path* aapki current directory se shuru hota hai. File ka naam directory ki ek entry hota hai, jabki asli metadata—mode, owner, size, timestamps, aur data blocks ke pointers—*inode* mein rehta hai, jisse ek hi inode par do naam point kar sakte hain.

Chhote example se samjhein: `~/demo/menu.txt` home directory ki file dikhata hai, jabki `menu.txt` sirf tab wahi file hai jab aap `~/demo` ke andar khade hon; `cd` karne ke baad wahi relative naam kisi aur jagah ko point karega.

## How it works

### Absolute, relative, dot, aur tilde

`pwd` current directory ka absolute path print karta hai, aur `cd` directory badalta hai (bina argument ke `cd` home par jaata hai, aur `cd -` pichhli directory par lautata hai). `.` current folder hai, `..` parent folder hai, aur `/` separator hai; space wale naamon ko hamesha `"my notes"` jaise quotes mein rakhein taaki shell unhein do arguments na bana de.

Linux mein `/etc` config rakhta hai, `/var` logs aur badalne wala data, `/tmp` temporary files, `/home` users, aur `/usr` shared programs. Yeh standard layout hai, par har project alag ho sakta hai isliye pehle `pwd` aur `ls` dekhein.

Dot se shuru hone wali hidden files (jaise `.gitignore`) `ls` mein nahi dikhtin, par `ls -la` mein dikhti hain (`-l` metadata aur `-a` hidden files ke liye)—dot sirf listing se chhupata hai, file ko secret nahi banata. Shell `~` ko expand karta hai par `cron` jaise non-shell programs nahi karte, isliye scripts mein `$HOME` likhein aur `cd` ya absolute path use karein.

### Copy, move, aur remove

`cp` ek nayi copy aur alag inode banata hai (jab tak hard link na ho), aur `cp -r` directory ko recursively copy karta hai. Ek hi filesystem par `mv` sirf naam badalta hai aur data copy nahi karta, isliye badi file move karna tez hota hai; alag filesystem par `mv` copy kar ke purana naam hatata hai. `mkdir -p ~/demo/notes` beech ke missing folders khud bana deta hai aur pehle se hone par error nahi deta.

`cp` aur `mv` destination ko overwrite kar sakte hain (`-i` poochta hai, jo laptop alias mein ho sakta hai par server par nahi). File ko folder ke andar rakhne ke liye ensure karein ki destination directory pehle se maujood ho.

`rm` file ka naam unlink karta hai, aur disk blocks tabhi free hote hain jab link count zero ho jaaye aur koi process us file ko open na rakhe—server par recycle bin nahi hota. `rm -r` tree hatata hai, `rm -f` missing file par error nahi deta, aur `rm -rf` dono milata hai. Classic galti tab hoti hai jab `$dir` khali ho aur `rm -rf "$dir/"` chal kar `rm -rf /` ban jaaye—isliye hamesha pehle path print karein, sirf `~/demo` mein practice karein, aur `sudo rm` par extra dhyan dein. Busy file ka naam hat sakta hai par disk space tabhi khali hoti hai jab process band ho.

### Padhna, dhundhna, aur inode

`cat` chhoti file stdout par dikhata hai, jabki lambi logs ke liye `less` aur live stream ke liye `tail -f` (Ctrl-C se rokne ke liye) use karein—binary file ko kabhi `cat` na karein. Redirection mein `>` file ko overwrite karta hai, `>>` append karta hai, aur `2>` errors alag bhejta hai.

`find ~/demo -name '*.txt'` tree mein paths dhoondhta hai (quotes `*` ko shell se bachate hain aur `-type f` sirf files chunta hai), jabki `grep -R -n 'dal' ~/demo` files ke andar text dhoondh kar line numbers dikhata hai. `find` path chunta hai aur `grep` content; scripts mein `ls` parse na karein kyunki naamon mein space ho sakta hai.

`ls -i` inode number dikhata hai. `ln existing newlink` ek *hard link* banata hai—same inode par ek aur equal naam—isliye `rm` sirf ek naam hatata hai aur data tab jaata hai jab aakhri link hate aur koi handle open na ho. Hard link sirf same filesystem par banta hai aur directories par allow nahi hota (`mv` bhi same disk par inode wahi rakhta hai aur doosri disk par naya inode banata hai).

Wahin `ln -s target link` ek *symlink* banata hai jiska apna alag inode hota hai aur woh target path ko text ke roop mein rakhta hai. Target delete hone par symlink toot jaata hai; relative symlink us directory se resolve hota hai jahan link rakha hai, jabki absolute symlink tab tak chalta hai jab tak target ka path na badle. Links aur modes bachane ke liye `cp -a` use karein.

| | Hard link | Symlink |
| --- | --- | --- |
| Kya hai | Doosra naam, same inode | Alag inode jisme target path ka text hai |
| Syntax | `ln existing newlink` | `ln -s target link` |
| Kab use karo | Same filesystem pe doosra equal naam | Doosri disk, ya aisa shortcut jo toot sake |
| Speed ya memory | Extra naam, data blocks share | Chhoti path string, follow karne pe target padhta hai |
| Common pitfall | Doosri disk pe `ln` fail ho jaata hai | Link move karne pe relative target toot jaata hai |

Same disk pe doosra equal naam chahiye to hard link choose karo, aur path badal sakta ho ya disk alag ho to symlink, kyunki hard link inode number share karta hai aur symlink sirf text rakhti hai.

## Example

Commands `~/demo` ke andar chalti hain. Owner, size, aur time aapki machine pe alag honge.

```bash list-demo.sh
mkdir -p ~/demo
printf 'rice\n' > ~/demo/menu.txt
ls -la ~/demo
```

```output
total 12
drwxr-xr-x 2 dev dev 4096 Dec  6 10:00 .
drwxr-xr-x 3 dev dev 4096 Dec  6 10:00 ..
-rw-r--r-- 1 dev dev    5 Dec  6 10:00 menu.txt
```

Quotes star ko shell se bachate hain. 

```bash find-txt.sh
find ~/demo -type f -name '*.txt'
```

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

---
title: "Permissions"
slug: permissions
section: git-devops
description: "Mode batata hai kaun read, write, ya execute kar sakta hai, aur directory ka x andar jaane ka matlab hai, chalane ka nahi."
tags: ["linux", "chmod", "umask", "permissions"]
code: none
template: concept
---

## Why it matters

Galat file mode rakhne se koi aur user aapka secret padh sakta hai, ya aap khud apni script nahi chala paate. Agar aap sirf `chmod 777` use karte hain, to script world-writable ho jaati hai aur koi bhi use badal sakta hai. Interviews mein `644`, `755`, aur directory par `x` ka matlab poocha jaata hai. Asli kaam mein loose permissions par SSH private key reject ho jaati hai, aur bina sticky bit wale shared folder mein koi bhi doosre ki file delete kar sakta hai—yeh chapter kernel ke usi check ko samjhata hai.

## Definition

File ka *mode* batata hai ki *user* (owner), *group* (file ka assigned group), aur *other* (baaki sab) mein se kaun read (`r`), write (`w`), ya execute (`x`) kar sakta hai. `ls -l` pehle file type dikhata hai aur phir yeh nau bits, jisme kernel teeno ko milane ke bajay sirf ek matching slot check karta hai.

Chhote example se samjhein: `-rw-r--r--` ek regular file hai jahan owner read-write (`4+2=6`) kar sakta hai, aur group wa other sirf read (`4`), isliye iska mode `644` hai.

## How it works

### Numbers aur ek slot

Har permission ka ek number hota hai: `r` = `4`, `w` = `2`, aur `x` = `1`, jinhein jod kar `7` (`rwx`), `6` (`rw-`), `5` (`r-x`), `4` (`r--`), aur `0` (`---`) banta hai. `644` owner ko read-write aur baaki sab ko read deta hai, `755` sab ko execute bhi deta hai, aur `600` sirf owner ko access deta hai—secrets ke liye yahi sahi hai. `chmod 644 file` teeno slots ek saath set karta hai, jabki `chmod u+x file` sirf owner ke liye execute jodta hai (`u` user, `g` group, `o` other, `a` all).

`ls -l` ka pehla character type batata hai (`-` regular file, `d` directory, `l` symlink). Kernel left se right check karta hai aur pehle match par ruk jaata hai: agar aap owner hain to sirf user slot lagega; nahi to group match hone par group slot; warna other slot. Isliye agar owner ke paas `r` na ho aur other ke paas ho, tab bhi owner file nahi padh sakta (`root` is check se upar hota hai). `chmod -R` chalane se pehle ek file par test karein aur pehle in teen digits ko pakka karein.

### Directory ka x, aur file ka x

Directory naamon ki ek table hai: `r` se aap `ls` kar sakte hain, `x` se aap directory ke andar aa sakte hain (`cd` ya known file open), aur `w` se naam jod ya hata sakte hain. Sirf `r` hone par naam dikhte hain par file nahi khulti; sirf `x` hone par known file khul jaati hai par `ls` nahi chalta. File par `x` program chalane ke liye hai, jabki directory par `x` andar jaane ka gate hai.

Directory par `w` hone se aap kisi doosre ki file ka naam bhi delete kar sakte hain. *Sticky bit* (`t`, jaise `/tmp` par `drwxrwxrwt`) is par rok lagata hai taaki sirf file owner, directory owner, ya `root` hi naam hata sake.

`chmod u+x ~/demo/deploy.sh` ke baad kernel shebang (`#!/bin/sh`) ke zariye `./deploy.sh` chala sakta hai, jabki `bash deploy.sh` bina `x` ke bhi chal jaata hai kyunki bash file ko padhta hai. `./deploy.sh` isliye likhte hain kyunki `PATH` current directory ko nahi dhoondhta taaki local file kisi system command ki jagah na le le.

### Owner aur umask

`chown dev:dev file` owner aur group dono set karta hai (`chown :dev` sirf group), aur owner badalne ka haq sirf `root` ke paas hota hai. Permissions debug karte waqt `id` ko `ls -l` se milayein.

Jab programs nayi file banate hain to woh base mode `666` (aur directory `777`) maangte hain, jisme se kernel `umask` ghata deta hai: `umask 022` group aur other ki write bit hata kar files ko `644` aur directories ko `755` banata hai (nayi file mein `x` khud nahi aata), jabki `umask 077` `600` aur `700` deta hai. Kyunki `umask` har process ki apni setting hai aur `cron` mein alag ho sakti hai, isliye scripts mein `umask` set karein ya baad mein `chmod` chalayein.

Data files ke liye `644`, programs ke liye `755`, aur secrets ke liye `600` rakhein—kabhi `777` na lagayein, aur galat mode ko `rm` ke bajay `chmod` se theek karein.

| | File | Directory |
| --- | --- | --- |
| Kya hai | Bytes ka mode | Naam ki table ka mode |
| Syntax | `chmod 644 file` ya `chmod u+x file` | `chmod 755 dir`, sticky ke liye aakhri `t` |
| Kab use karo | Padhna, likhna, ya program chalana | List, enter, ya naam jodna aur hatana |
| Speed ya memory | `x` kernel ko exec deta hai | `x` path traverse karta hai, list nahi |
| Common pitfall | `777` se koi aur script badal sakta hai | `w` doosri file ka naam hata sakta hai |

Data file pe `644` choose karo, program pe `755`, aur secret pe `600`, kyunki directory ka `x` chalana nahi, andar jaana hai, aur `777` likhne ka darwaza khol deta hai.

## Example

`~/demo` mein script pehle `644` dikhegi, phir `754`. Owner aur time aapki machine pe alag honge. Yeh kisi key file ka mode nahi hai.

```bash chmod-demo.sh
mkdir -p ~/demo
printf '#!/bin/sh\necho demo\n' > ~/demo/deploy.sh
chmod 644 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
chmod 754 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
```

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
```

`umask` process dikhata hai, file ka mode nahi. 

```bash show-umask.sh
umask
```

```output
0022
```

`754` ka matlab `rwxr-xr--` hai. `0022` ka matlab group aur other ki write bit nayi file se hat-ti hai. Pehli line `644` hai, doosri owner ko execute deti hai.

Khud try karo. Directory pe sirf `x` aur sirf `r` ka farq kya hai, aur `022` nayi file ko `644` kyun banata hai?

:::answer
Sirf `x` known name se enter karta hai, `ls` nahi. Sirf `r` names dikhata hai, file open nahi. Base `666` mein `x` nahi hai. `022` group aur other ki write hatata hai, isliye `644` bachta hai.
:::

## Common mistakes

- `chmod 777` ko safe default maan lena. Koi bhi file badal sakta hai.
- Directory ke `x` ko program chalana samajhna. Woh path pe enter hai.
- Owner slot ko other se mix karna. Kernel sirf ek slot choose karta hai.
- `umask` ko existing file ka `chmod` samajhna. Umask future create ko shape deta hai.
- Secret ko `644` pe chhod dena. Other users us machine pe file padh sakte hain.

## Summary

- **Slots.** User, group, aur other mein se sirf ek slot lagta hai. `r` 4 hai, `w` 2, `x` 1.
- **Numbers.** `644` data hai, `755` program, `600` secret. `u+x` baaki bits nahi chhedta.
- **Directory.** `r` list hai, `x` enter hai, `w` naam jodta ya hatata hai. Sticky bit doosre ka naam rokta hai.
- **Run.** Kernel `x` maangta hai. `bash file` padh kar chala sakta hai. `./` PATH se alag hai.
- **Umask.** `022` nayi file ko `644` aur directory ko `755` banata hai. Yeh process ka property hai.

Agle chapter Processes mein aap PID, background job, aur SIGTERM aur SIGKILL padhoge.

## Practice

1. `-rwxr-xr--` ko number mein kaise likhoge, aur other kya nahi kar sakta?

:::answer
Owner `7` hai, group `5`, other `4`, isliye `754`. Other read kar sakta hai. Woh write nahi kar sakta aur execute nahi kar sakta. Group read aur execute kar sakta hai, write nahi. Type character is number mein shamil nahi hota.
:::

2. `/tmp` pe sticky bit na ho to kya ho sakta hai?

:::answer
Directory ka `w` naam hatane deta hai, file ke bytes ko write kiye bina. Bina sticky bit ke koi member doosre user ki file unlink kar sakta hai. `t` yeh limit karta hai: aap apna naam hata sakte ho, doosre ka nahi, owner aur root ke alawa.
:::

## Interview Q&A

:::qa
`644`, `755`, aur `600` ka matlab kya hai?
---
`r` 4 hai, `w` 2, aur `x` 1. `644` owner ko read aur write deta hai, group aur other ko sirf read. `755` owner ko execute bhi deta hai, aur baaki ko read aur execute. `600` sirf owner ko read aur write deta hai. Data file `644` rakho, program `755`, secret `600`. `777` mat chhodna, kyunki koi bhi content badal sakta hai. Kernel user, group, aur other mein se sirf ek slot choose karta hai.
:::

:::qa
Directory pe `r`, `w`, aur `x` file se kaise alag hain?
---
Directory naam ki table hai. `r` list karta hai, `x` path pe enter karta hai, aur `w` naam jodta ya hatata hai. Sirf `r` names dikhata hai aur file open nahi karta. Sirf `x` known name se file kholta hai aur `ls` nahi chalne deta. File ka `x` program chalane ke liye hai. Directory ka write delete hai, bytes ka edit nahi. Sticky bit doosre user ka naam hatane se rokta hai.
:::

:::qa
`umask 022` nayi file ko `644` kyun banata hai?
---
Program aksar file `666` se banane ko kehta hai aur directory `777` se. Kernel umask ki bits hata deta hai. `022` group aur other ki write bit hai. `666` minus woh write `644` hai. `777` minus wahi write `755` hai. Base `666` mein execute hai hi nahi, isliye nayi file ko `chmod +x` alag se chahiye. Umask process ka hai. Doosri shell ya cron alag value rakh sakte hain.
:::

:::qa
`./deploy.sh` aur `bash deploy.sh` permission mein kaise alag hain?
---
`./deploy.sh` kernel se exec maangta hai, isliye `x` bit chahiye. Shebang batati hai kaun sa interpreter file padhe. `bash deploy.sh` bash ko chalata hai, aur bash file ko padh sakta hai jab read ho, chahe `x` na ho. PATH current directory nahi dhundhti, isliye sirf `deploy.sh` local file nahi chalti. Dot-slash yeh kehta hai ki program isi folder mein hai. Yeh isliye hai taaki local naam system command na chura le.
:::

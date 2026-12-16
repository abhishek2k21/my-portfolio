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

File ka mode galat ho to doosra user secret padh leta hai, ya aap khud script chala nahi paate. Sirf `chmod 777` yaad ho to aap world-writable script chhod doge. Interviewer `644`, `755`, aur directory ke `x` ka matlab poochta hai. Asli job mein private key loose mode pe tool se reject ho jaati hai, aur shared folder bina sticky bit ke doosre ka naam hata deta hai. Yeh chapter kernel ka woh check hai.

## Definition

Mode batata hai kaun read, write, ya execute kar sakta hai. Teen slots hain: user, group, aur other. User owner hai. Group woh group hai jo file pe likha hai, aapke saare groups nahi. Other baaki log hain. Har slot mein `r`, `w`, aur `x` hain. `ls -l` pehle type dikhata hai, phir yeh nau bits. Sirf ek slot choose hota hai, teeno mix nahi hote.

Chhota example: `-rw-r--r--` regular file hai. Owner read aur write kar sakta hai. Group aur other sirf read. Isi ko `644` kehte hain, kyunki `r` 4 hai, `w` 2, aur `x` 1.

## How it works

### Numbers aur ek slot

`r` 4 hai, `w` 2, `x` 1. Slot ka number inka sum hai. `7` `rwx` hai, `6` `rw-`, `5` `r-x`, `4` `r--`, `0` kuch nahi. `644` owner ko read write deta hai, group aur other ko read. `755` owner ko execute bhi deta hai, baaki ko read aur execute. `600` sirf owner ko read write deta hai. Private file isi ke kareeb honi chahiye. `chmod 644 file` teeno slots ek saath set karta hai. `chmod u+x file` sirf owner ka execute jodta hai. `u` user hai, `g` group, `o` other, `a` all. Plus jodta hai, minus hatata hai, equals exact set karta hai.

`ls -l` ki pehli string type se shuru hoti hai. Minus regular file hai, `d` directory, `l` symlink. Uske baad user, group, other. String ko left se padho. Process ka user file ke owner se match kare to user slot lagta hai. Nahi, to process ke groups mein file ka group hai ya nahi. Hai to group slot. Nahi to other. Sirf ek slot. Agar other ke paas read hai aur owner ke paas nahi, to owner read nahi kar payega. Aisa mode roz nahi rakhte. Root kai checks bypass kar sakta hai. Extra security modules aur rules jod sakte hain.

`chmod -R` har cheez badal deta hai. Galat recursive change saari tree ko world-readable bana sakta hai. Pehle ek file pe try karo, `ls -l` se padho. Fourth digit special bits hain: setuid, setgid, aur sticky. Pehle teen digit pakka karo.

### Directory ka x, aur file ka x

Directory naam ki table hai. `r` ka matlab `ls` kar sakte ho. `x` ka matlab path ka hissa bana sakte ho, yaani `cd` ya known file open. `w` ka matlab table mein naam jod ya hata sakte ho. Sirf `r` ho aur `x` na ho, to names dikhte hain aur files open nahi hoti. Sirf `x` ho aur `r` na ho, to known name se file khul sakti hai aur `ls` nahi chalta. File ka `x` program chalane ke liye hai. Directory ka `x` gate hai.

Directory pe write hone se aap andar ki file ka naam hata sakte ho, chahe file aapki na ho. Delete bytes ko write karna nahi, naam hatana hai. Sticky bit is power ko limit karta hai. `/tmp` aksar `drwxrwxrwt` dikhata hai. Aakhri `t` sticky hai. Us directory mein aap apna naam hata sakte ho, doosre user ka nahi, owner aur root ke alawa. Bina sticky ke shared folder mein koi member doosri file unlink kar sakta hai.

`chmod u+x ~/demo/deploy.sh` owner ko execute deta hai. `./deploy.sh` tab chalta hai jab kernel use program maane. `bash deploy.sh` kabhi `x` ke bina bhi chal jaata hai, kyunki bash file padh kar interpret karta hai. Shebang, jaise `#!/bin/sh`, kernel ko batati hai kaun sa program file padhe. Galat shebang permission theek hone pe bhi fail karti hai. PATH current directory ko nahi dhundhti. Isliye `./deploy.sh` likhte ho, sirf `deploy.sh` nahi. Yeh isliye hai taaki local file system command ka naam na chura le.

### Owner aur umask

`chown dev:dev file` owner aur group dono set karta hai. Sirf group `chown :dev` se badalta hai. Normal user owner ko doosre user pe set nahi kar sakta. Woh root ka kaam hai. `id` apna user aur groups dikhata hai. `ls -l` file ka owner. Dono match karo, phir mode padho. `chown` ownership hai. `chmod` mode hai.

Program aksar file `666` se banane ko kehta hai aur directory `777` se. Kernel umask hata kar final mode rakhta hai. `umask 022` group aur other ki write bit hatata hai. `666` se woh write hate to `644` banta hai. `777` se `755`. Nayi file mein execute khud nahi aata, kyunki base `666` mein `x` hai hi nahi. `chmod +x` alag se chahiye. `umask 077` files ko `600` aur directories ko `700` banata hai. `umask` process ka property hai, file ka nahi. Doosri shell purani value rakhti hai. Cron ka umask alag ho sakta hai. Script mein umask explicitly set karo jab mode matter kare. Exact mode ke liye baad mein `chmod` karo.

`644` data file ke liye common hai. `755` program ke liye, taaki log chala sakein aur likh na sakein. `600` secret ke liye. `777` copy-paste mat karo. World-writable script koi aur badal kar aapke naam se chala sakta hai. Directory `755` naam list karne deti hai. Private folder `700` rakho. Secret ka naam bhi information hai. Galat mode ka fix `chmod` hai, `rm` nahi. Production server pe experiment mat karo. `~/demo` pe `644` se `754` tak jao aur bits khud padho.

| | File | Directory |
| --- | --- | --- |
| Kya hai | Bytes ka mode | Naam ki table ka mode |
| Syntax | `chmod 644 file` ya `chmod u+x file` | `chmod 755 dir`, sticky ke liye aakhri `t` |
| Kab use karo | Padhna, likhna, ya program chalana | List, enter, ya naam jodna aur hatana |
| Speed ya memory | `x` kernel ko exec deta hai | `x` path traverse karta hai, list nahi |
| Common pitfall | `777` se koi aur script badal sakta hai | `w` doosri file ka naam hata sakta hai |

Data file pe `644` choose karo, program pe `755`, aur secret pe `600`, kyunki directory ka `x` chalana nahi, andar jaana hai, aur `777` likhne ka darwaza khol deta hai.

## Example

`~/demo` mein script pehle `644` dikhegi, phir `754`. Owner aur time aapki machine pe alag honge. Yeh kisi key file ka mode nahi hai. Neeche ka text example output hai, live server nahi.

```bash chmod-demo.sh
mkdir -p ~/demo
printf '#!/bin/sh\necho demo\n' > ~/demo/deploy.sh
chmod 644 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
chmod 754 ~/demo/deploy.sh
ls -l ~/demo/deploy.sh
```

Neeche ka text example output hai, live server nahi.

```output
-rw-r--r-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
-rwxr-xr-- 1 dev dev 21 Dec  6 10:10 /home/dev/demo/deploy.sh
```

`umask` process dikhata hai, file ka mode nahi. Neeche ka text example output hai, live server nahi.

```bash show-umask.sh
umask
```

Neeche ka text example output hai, live server nahi.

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

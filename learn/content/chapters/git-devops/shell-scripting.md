---
title: "Shell Scripting"
slug: shell-scripting
section: git-devops
description: "Shebang kernel ko bash batati hai, set -euo pipefail chhupi hui failure rokta hai, aur quotes space ko ek argument rakhte hain."
tags: ["bash", "shell", "script", "exit-code"]
code: none
template: concept
---

## Why it matters

Chhoti script bhi `rm` ya `cp` ko galat target de deti hai jab variable khali ho ya space split ho jaaye. Bina strict mode ke agli line chalti rehti hai aur pehli failure chhup jaati hai. Interviewer `set -euo pipefail`, quotes, aur exit status poochta hai. Asli job mein deploy script khali path pe chup chaap delete kar sakti hai. Yeh chapter us text file ko line by line safe chalana sikhata hai.

## Definition

Shell script ek text file hai jise shell line by line chalati hai. Pehli line shebang ho sakti hai, jaise `#!/usr/bin/env bash`. Kernel is line se samajhta hai ki file ko bash se padhna hai. Har command ek exit status chhodti hai. `0` success hai. Non-zero failure hai. `set -euo pipefail` teen alag rukne ke rules ek saath lagata hai. Quotes variable ko ek argument banaye rakhte hain.

Chhota example: `name="dal fry"` ke baad `echo $name` do arguments ban sakta hai. `echo "$name"` ek argument hai. Space wala file naam isi split se galat `cp` tak pahunchta hai.

## How it works

### Shebang aur strict mode

Shebang file ki bilkul pehli line honi chahiye, usse pehle space bhi nahi. Warna kernel use shebang nahi maanta. `env bash` bash ko PATH se dhundhta hai, isliye hard-coded path se kam tootta hai. `#!/bin/sh` kai systems pe dash hoti hai, bash nahi. Arrays aur `[[ ]]` tab safe hain jab interpreter bash ho. Extension `.sh` insaan ke liye hai. Kernel extension nahi dekhta. `chmod +x` tab chahiye jab aap `./script.sh` chalao. `bash script.sh` interpreter ko seedha bulata hai, isliye us case mein `x` zaroori nahi.

`set -e` non-zero status pe rukta hai. Bina `-e` ke agli line chalti hai aur aapko pata nahi chalta ki pehli command fail hui. `set -u` unset variable ko error banata hai. Khali string set hai, bas empty hai. Unset ka matlab variable bani hi nahi. `set -o pipefail` pipeline ko tab fail maanta hai jab koi bhi hissa fail ho, sirf aakhri command nahi. `false | true` bina pipefail ke success hai, kyunki `true` success hai. pipefail ke saath pipeline fail hai. Teeno ko `set -euo pipefail` likhna common habit hai.

`set -e` har failure pe nahi rukta. `if`, `while`, ya `until` ki condition mein failure expected hai. `cmd1 && cmd2` mein `cmd1` ka fail poori script ko nahi girata, kyunki `&&` us fail ko handle kar raha hai. Interview mein yeh mat bolo ki `-e` har error pe hamesha exit karta hai. Pipe ke andar `-e` bina pipefail ke aakhri command dekhta hai. Dono flags saath rakho. Pipe ke dono taraf alag processes ho sakti hain. Loop ke andar ki assignment pipe ke baad gayab ho sakti hai, kyunki woh subshell mein hoti hai.

### Quotes, arguments, aur status

Hamesha `"$var"` likho jab tak aap jaan bujh kar split na chahte ho. Single quotes mein `$name` expand nahi hota. Woh tab useful hai jab dollar sign text rehna chahiye. Glob bhi unquoted value pe lag sakta hai. `"$name_file"` `name_file` variable dhundhta hai. `"${name}_file"` `name` ki value ke baad `_file` jodta hai. `${1:-demo}` pehla argument unset ya empty ho to `demo` use karta hai. `${1-demo}` sirf unset pe default deta hai, empty string pe nahi.

`$0` script ka path hai. `$1` pehla argument hai. `$#` count hai. `"$@"` sab arguments ko unki boundaries ke saath pass karta hai. `"$*"` unhe ek string mein jodta hai. Wrapper mein `tool "$@"` likho. `shift` pehla argument hata deta hai. Galat shift data ko flag bana deta hai. Usage stderr pe likho, `echo ... >&2`, aur `exit 2` karo. `2` galat usage ki convention hai. `0` success hai, `1` general failure. `$?` turant save karo, `status=$?`, kyunki agli command use overwrite kar deti hai. `echo` ke baad `$?` aksar `0` ho jaata hai.

`[[ -z "$name" ]]` true hai jab string khali ho. `-n` non-empty, `-f` file, `-d` directory. `[[ ]]` bash builtin hai. `[` ek command hai aur uske andar spaces zaroori hain. `>` file kaat deta hai. `>>` append karta hai. `2>&1` stderr ko wahin bhejta hai jahan stdout ab ja raha hai. Order matter karta hai: pehle stdout file ko do, phir `2>&1`. Khali destination pe `cp` ya `rm` mat chalao. `[[ -n "$dest" ]]` jaisa guard likho, phir command.

### Loop

`for file in *.txt; do echo "$file"; done` matches pe chalta hai. Echo pe quotes honi chahiye. Glob for ke hisse mein unquoted hai, kyunki aap expand chahte ho. Koi txt file na ho to bash default mein literal `*.txt` ek baar loop karta hai. `shopt -s nullglob` khali match ko khali list bana deta hai. Lambi tree pe `find` use karo. `while IFS= read -r line; do ...; done < file` line by line padhta hai aur leading space rakhta hai. Pipe se `while` ko input dena subshell bana sakta hai, isliye andar ki ginti bahar zero dikhti hai. Redirect `< file` yeh bug nahi karta. `ls | while read` se bacho.

Function `name() { ... }` se banta hai. `local` keyword ke bina variable global reh jaata hai. Function ka status last command hai. `return` number deta hai, text nahi. Text ke liye stdout pe echo karo aur debug stderr pe. Order yeh rakho: shebang, strict mode, argument check, phir asli kaam. Aakhir mein last command ka status hi script ka status banta hai, jab tak aap `exit 0` na likho.

| | `"$var"` | Bina quotes `$var` |
| --- | --- | --- |
| Kya hai | Ek argument, space ke saath | Shell split aur glob |
| Syntax | `cp "$src" "$dest"` | `cp $src $dest` |
| Kab use karo | Path, naam, ya koi bhi value jo ek rehni ho | Jaan bujh kar kai arguments |
| Speed ya memory | Ek string, extra copy nahi | Kai arguments, galat target sasta nahi padta |
| Common pitfall | `"$name_file"` alag variable dhundhta hai | Khali value `rm` ko galat path de deti hai |

Path aur naam pe quotes choose karo, kyunki space aur khali string bina quotes ke doosri file ya root tak pahunch sakte hain.

## Example

`~/demo/hello.sh` bina argument ke default `demo` print karti hai. Yeh file yahan execute nahi hoti. Neeche ka text example output hai, live server nahi.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

Neeche ka text example output hai, live server nahi.

```output
hello demo
```

Pehli line mein pipefail nahi hai. Doosri line lagati hai. `set -e` yahan nahi hai, taaki echo chal sake. Neeche ka text example output hai, live server nahi.

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

Neeche ka text example output hai, live server nahi.

```output
no-pipefail:0
pipefail:1
```

Bina pipefail ke status `true` ka hai, yaani `0`. pipefail beech ke `false` ko count karta hai, isliye `1`.

Khud try karo. `set -e` if ke andar kyun nahi rukta, aur `"$@"` `"$*"` se kaise alag hai?

:::answer
`if` ki condition mein failure expected hai, isliye `-e` script nahi girata. `"$@"` arguments alag rakhta hai. `"$*"` unhe ek string mein jod deta hai.
:::

## Common mistakes

- Shebang ke upar khali line chhod dena. Kernel use ignore kar deta hai.
- `set -e` ko har error ka guarantee maan lena. Condition aur `&&` exception hain.
- pipefail bhool kar pipeline ko strict samajhna. Beech ka `false` chhup jaata hai.
- Path ko bina quotes ke `rm` ya `cp` mein daalna. Space do arguments ban jaate hain.
- `$?` ko echo ke baad padhna. Echo use `0` se overwrite kar deta hai.

## Summary

- **Shebang.** `#!/usr/bin/env bash` kernel ko bash batati hai. `.sh` extension kernel nahi dekhta.
- **Strict.** `-e` command error pe rukta hai, `-u` unset pe, pipefail beech ki failure ko count karta hai.
- **Quotes.** `"$var"` ek argument hai. `${name}_file` boundary clear karta hai. `"$@"` alag rakhta hai.
- **Status.** `0` success hai. Usage `exit 2` stderr pe jaati hai. `$?` turant save karo.
- **Loop.** Unquoted glob expand hota hai. `while read < file` subshell nahi banata. Pipe bana sakti hai.

Agle chapter Network Commands mein aap address, port, `ss`, aur `curl` padhoge.

## Practice

1. `false | true` bina pipefail ke `0` kyun deta hai?

:::answer
Pipeline ka default status aakhri command ka hota hai. `true` success hai, isliye `0`. Beech ka `false` chhup jaata hai. `set -o pipefail` kisi bhi hisse ki failure ko pipeline ka status bana deta hai, isliye `1`. `set -e` is pipe ko tabhi pakadta hai jab pipefail saath ho.
:::

2. `${1:-demo}` aur `${1-demo}` mein kya farq hai?

:::answer
Colon wala form tab default deta hai jab pehla argument unset ho ya khali string ho. Bina colon ke form sirf unset pe default deta hai. Khali string usme khali hi rehti hai. Roz ki script mein colon wala form isliye useful hai kyunki caller ne `""` pass kiya ho to bhi demo chahiye hota hai.
:::

## Interview Q&A

:::qa
`set -euo pipefail` ke teen hisse kya karte hain?
---
`-e` un commands pe rukta hai jo non-zero status deti hain aur condition ka hissa nahi. `if` aur `&&` exception hain. `-u` unset variable ko error banata hai. Khali string unset nahi hai. `pipefail` pipeline ko tab fail maanta hai jab koi bhi hissa fail ho, sirf aakhri command nahi. `false | true` bina pipefail ke `0` hai aur pipefail ke saath `1`. Teeno ko saath likho, warna beech ki failure chhup jaati hai.
:::

:::qa
Quotes variable ko kaise bachate hain?
---
Bina quotes ke shell space pe split karti hai aur glob laga sakti hai. `name="dal fry"` par `echo $name` do arguments ban sakta hai. `"$name"` ek argument hai. Path isi wajah se quotes mein rakho, warna `cp` aur `rm` galat target dekhte hain. `"$@"` arguments ki boundaries rakhta hai. `"$*"` unhe ek string mein jodta hai. `"${name}_file"` naam ki value ke baad text jodta hai. `"$name_file"` alag variable dhundhta hai.
:::

:::qa
Exit status `0`, `1`, aur `2` ka kya matlab hai?
---
`0` success hai. Non-zero failure hai. `1` general failure ki common choice hai. `2` galat usage ki convention hai, kernel ka law nahi. Usage stderr pe likho, `>&2`, taaki pipe data mein na mile. `$?` agali command overwrite kar deti hai, isliye turant save karo. `echo` ke baad status aksar `0` ho jaata hai. Script ka status last command ka hota hai, jab tak aap `exit` na likho.
:::

:::qa
`for *.txt` khali directory mein kya karta hai?
---
Bash default mein literal string `*.txt` ek baar loop karta hai jab koi match na ho. Aap us naam ki file process karte ho jo exist nahi karti. `shopt -s nullglob` khali match ko khali list bana deta hai. Echo pe quotes rakho taaki naam ka space ek argument rahe. Lambi tree pe `find` use karo. `ls | while read` subshell bana sakta hai, isliye loop ki ginti bahar nahi dikhti. Redirect `< file` yeh bug nahi karta.
:::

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

Chhoti si shell script bhi `rm` ya `cp` ko galat target de sakti hai agar variable khali ho ya uske andar ka space use do arguments mein tod de. Bina strict mode ke script pehli galti ke baad bhi chalti rehti hai aur asal failure chhup jaati hai. Interviews mein `set -euo pipefail`, quoting, aur exit status ke baare mein poocha jaata hai. Asli kaam mein deploy script ke andar khali path chupchaap galat files delete kar sakta hai—yeh chapter scripts ko safely chalana sikhata hai.

## Definition

*Shell script* ek plain text file hai jise shell line by line chalata hai. Pehli line par `#!/usr/bin/env bash` jaisa *shebang* kernel ko batata hai ki file ko `bash` se chalana hai, aur har command ek exit status chhodti hai (`0` matlab success, non-zero matlab failure). `set -euo pipefail` teen safety checks on karta hai, jabki double quotes variable ki value ko ek hi argument banaye rakhte hain.

Chhote example se samjhein: `name="dal fry"` ke baad bina quotes ke `echo $name` do arguments ban jaata hai, jabki `echo "$name"` ek hi rehta hai—isse space wale filenames `cp` ko nahi todte.

## How it works

### Shebang aur strict mode

Shebang bilkul pehli line par hona chahiye aur usse pehle koi space ya khali line nahi honi chahiye, warna kernel use ignore kar deta hai. `#!/usr/bin/env bash` `PATH` se `bash` dhoondhta hai (fixed path se zyada reliable), jabki `#!/bin/sh` kai Linux systems par `dash` hota hai jisme arrays aur `[[ ]]` nahi chalte. `.sh` extension sirf insaanon ke liye hai; `./script.sh` ke liye `chmod +x` chahiye, jabki `bash script.sh` bina `x` ke bhi chal jaata hai.

Strict mode mein teen flags hain: `set -e` kisi bhi non-zero status par script rok deta hai; `set -u` unset variable par error deta hai (khali string `""` set maani jaati hai, unset nahi); aur `set -o pipefail` poori pipeline ko fail maanta hai agar beech ka koi bhi command fail ho (`false | true` bina `pipefail` ke `0` aur `pipefail` ke saath `1` deta hai).

Yaad rakhein ki `set -e` `if`, `while`, `until` ki condition mein ya `cmd1 && cmd2` par nahi rukta kyunki wahan failure expected hota hai. Saath hi pipe ke dono hisse alag subshell mein chalte hain, isliye piped loop ke andar set kiya variable loop ke baad gayab ho jaata hai.

### Quotes, arguments, aur status

Variables ko hamesha `"$var"` ki tarah quote karein jab tak aap jaan-boojh kar splitting na chahte hon; single quotes tab lagayein jab `$name` ko literal text rakhna ho. `"${name}_file"` likhein taaki Bash `name_file` variable na dhoondhe, aur `${1:-demo}` use karein jo `$1` unset ya empty hone par `demo` de (`${1-demo}` sirf unset par deta hai).

Special variables: `$0` script ka path hai, `$1` pehla argument, `$#` count, `"$@"` har argument ko alag rakhta hai (wrappers mein hamesha `tool "$@"` likhein), aur `"$*"` sab ko ek string mein jodta hai. Usage errors stderr (`echo ... >&2`) par likh kar `exit 2` karein, aur `$?` ko turant `status=$?` mein save karein warna `echo` jaisi agli command use `0` kar degi.

Checks ke liye Bash ka `[[ -z "$name" ]]` use karein (`-n` non-empty, `-f` file, `-d` directory). Redirection mein order zaroori hai: `> file 2>&1` pehle stdout ko file mein bhejta hai aur phir stderr ko wahan jodta hai (`>>` append karta hai). `cp` ya `rm` se pehle hamesha `[[ -n "$dest" ]]` jaisa guard lagayein.

### Loop

`for file in *.txt; do echo "$file"; done` mein glob ko expand hone ke liye unquoted rakhein aur andar `"$file"` ko quote karein (`shopt -s nullglob` match na milne par literal `*.txt` par loop hone se rokta hai, aur bade trees ke liye `find` use karein). File ko line by line padhne ke liye `ls | while read` ke bajay `while IFS= read -r line; do ...; done < file` use karein taaki subshell bug na aaye aur leading spaces bache rahein.

Functions `name() { ... }` se bante hain—andar variables par `local` lagayein taaki woh global na banein, aur yaad rakhein ki `return` sirf number status deta hai jabki text stdout par print hota hai. Script mein hamesha yeh order rakhein: shebang, strict mode, argument check, aur phir main kaam.

| | `"$var"` | Bina quotes `$var` |
| --- | --- | --- |
| Kya hai | Ek argument, space ke saath | Shell split aur glob |
| Syntax | `cp "$src" "$dest"` | `cp $src $dest` |
| Kab use karo | Path, naam, ya koi bhi value jo ek rehni ho | Jaan bujh kar kai arguments |
| Speed ya memory | Ek string, extra copy nahi | Kai arguments, galat target sasta nahi padta |
| Common pitfall | `"$name_file"` alag variable dhundhta hai | Khali value `rm` ko galat path de deti hai |

Path aur naam pe quotes choose karo, kyunki space aur khali string bina quotes ke doosri file ya root tak pahunch sakte hain.

## Example

`~/demo/hello.sh` bina argument ke default `demo` print karti hai. Yeh file yahan execute nahi hoti.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

```output
hello demo
```

Pehli line mein pipefail nahi hai. Doosri line lagati hai. `set -e` yahan nahi hai, taaki echo chal sake. 

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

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

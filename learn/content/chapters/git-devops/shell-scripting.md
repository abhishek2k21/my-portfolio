---
title: "Shell Scripting"
slug: shell-scripting
section: git-devops
code: none
description: "Bash shebang, set -euo pipefail, quotes, exit status, aur loop ki common galtiyan."
tags: [bash, shell, script, exit-code]
---

## Introduction

Shell script ek text file hai jise shell line by line chalati hai. Pehli line shebang ho sakti hai, jaise #!/usr/bin/env bash. Kernel is line se samajhta hai ki file ko bash se padhna hai. env bash ko PATH se dhundhta hai, isliye path hard-code karne se behtar hai. Script ko chmod +x chahiye agar aap use ./script.sh se chalaoge. bash script.sh interpreter ko seedha bulata hai, isliye x bit us case mein zaroori nahi. Yeh chapter bash ki baat karta hai. sh aur bash same nahi hain. [[ ]] bash ka test hai. Portable sh mein [ ] hota hai.

Chhoti script bhi nuksan kar sakti hai agar variable khali ho aur aap use rm ya cp mein bina quotes ke daal do. Isliye strict mode seekho: set -euo pipefail. -e error pe ruko. -u unset variable pe ruko. pipefail pipeline ko tab fail maanta hai jab koi bhi hissa fail ho, sirf aakhri command nahi. Quotes variable ko ek argument banaye rakhte hain. Exit status 0 success hai. Non-zero failure hai. $? pichhli command ka status hai. Sample script CI mein nahi chalti. Yeh example hai. Kisi company ka production script yahan nahi hai.

## 1. Shebang aur strict mode

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Shebang aur strict mode
subtitle: Jaise Paytm Shebang aur strict mode dikhaye
nodes: Shebang | Env | Run
captions: first | path | invoke
pill: ok | focus
step: 1. Shebang | Pehli line interpreter batati hai. | focus: 0
step: 2. Env | env bash ko PATH se dhundhta hai. | focus: 1
step: 3. Run | ./ tab chalta hai jab x bit ho. | focus: 2
:::

### 1.1 Kaun si shell

:::steps
title: Kaun si shell
subtitle: Jaise Paytm aur Kaun si shell
nodes: Shebang | Env | Run
captions: first | path | invoke
pill: ok | focus
step: 1. Shebang | Pehli line interpreter batati hai. | focus: 0
step: 2. Env | env bash ko PATH se dhundhta hai. | focus: 1
step: 3. Run | ./ tab chalta hai jab x bit ho. | focus: 2
:::

#!/usr/bin/env bash ko file ki bilkul pehli line rakho, usse pehle space bhi nahi. Warna kernel use shebang nahi maanta. Bash features, jaise arrays aur [[ ]], tabhi safe hain jab interpreter bash ho. Agar shebang /bin/sh hai, to kai systems pe sh bash nahi hoti. Ubuntu pe sh aksar dash hai, jo bashisms pe fail hoti hai. Isliye bash likhna ho to bash likho. Script ka extension .sh sirf insaan ke liye hai. Kernel extension nahi dekhta. Woh shebang ya aapka command dekhta hai.

set -e script ko rok deta hai jab koi command non-zero status de. Bina -e ke script agli line pe chali jaati hai aur aapko pata nahi chalta ki pehli command fail hui. set -u unset variable ko error banata hai. Yeh khali string se alag hai. Khali string set hai, bas empty hai. Unset ka matlab variable bani hi nahi. set -o pipefail pipeline ka status last command tak seemit nahi karta. false | true bina pipefail ke success hai, kyunki true success hai. pipefail ke saath pipeline fail hai, kyunki false fail hua. Teeno ko ek saath set -euo pipefail likhna common habit hai.

### 1.2 set -e ke exceptions

:::steps
title: set -e ke exceptions
subtitle: Jaise Paytm aur set -e ke exceptions
nodes: If | And | Read
captions: test | chain | status
pill: ok | focus
step: 1. If | if ki condition fail ho sakti hai, script nahi rukti. | focus: 0
step: 2. And | and-or chain ke beech ki failure bhi test ho sakti hai. | focus: 1
step: 3. Read | Status message padho, sirf set pe bharosa mat karo. | focus: 2
:::

set -e har failure pe nahi rukta. if, while, ya until ki condition mein failure expected hai, isliye script wahin nahi marti. cmd1 && cmd2 mein cmd1 ka fail poori script ko nahi girata, kyunki && us fail ko handle kar raha hai. Yeh exception useful hai aur confusing bhi. Interview mein yeh mat bolo ki set -e har error pe hamesha exit karta hai. Bolo ki woh un commands pe exit karta hai jo condition ka hissa nahi hain. Important command ke baad aap khud status check kar sakte ho. Strict mode insurance hai, sochne ka replacement nahi.

Pipe ke andar set -e bina pipefail ke aakhri command dekhta hai. Isliye pipefail ke bina aap soch sakte ho ki script strict hai, lekin beech ka false chhup jaata hai. Dono flags saath rakho. Aur pipeline ko variable mein tab carefully lo. mapfile ya read ke saath pipe subshell bana sakti hai, isliye variable bahar nahi dikhta. Yeh advanced bug hai. Abhi itna yaad rakho ki pipe ke dono taraf alag processes ho sakti hain. Loop ke andar ki assignment pipe ke baad gayab ho sakti hai. Agar value chahiye to pipe ke bina process substitution ya temporary file socho.

## 2. Quotes

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Quotes
subtitle: Jaise Paytm Quotes dikhaye
nodes: Double | Single | None
captions: expand | literal | split
pill: ok | focus
step: 1. Double | Double quotes variable expand karte hain aur spaces rakhte hain. | focus: 0
step: 2. Single | Single quotes lagbhag sab kuch literal rakhte hain. | focus: 1
step: 3. None | Bina quotes ke shell words todti hai. | focus: 2
:::

### 2.1 Double, single, aur kuch nahi

:::steps
title: Double, single, aur kuch nahi
subtitle: Jaise Paytm aur Double, single, aur kuch nahi
nodes: Double | Single | None
captions: expand | literal | split
pill: ok | focus
step: 1. Double | Double quotes variable expand karte hain aur spaces rakhte hain. | focus: 0
step: 2. Single | Single quotes lagbhag sab kuch literal rakhte hain. | focus: 1
step: 3. None | Bina quotes ke shell words todti hai. | focus: 2
:::

name="dal fry" ke baad echo $name do arguments ban sakta hai, dal aur fry. echo "$name" ek argument hai. File naam mein space ho to yahi bug cp aur rm ko galat target de deta hai. Hamesha "$var" likho jab tak aap jaan bujh kar split na chahte ho. Single quotes mein $name expand nahi hota. Woh tab useful hai jab aap dollar sign ko text ki tarah rakhna chahte ho, jaise kisi remote command mein. Single quotes ke andar single quote daalna mushkil hai. Beech mein quote band karke concatenation karo, ya double quotes use karo agar expand chahiye.

Glob bhi unquoted variable pe lag sakta hai. Agar value *.txt ho aur aap use bina quotes ke use karo, shell matching files ke naam laga deti hai. Quotes glob ko rokte hain. Dollar curly, jaise ${name}, variable ka end clearly batata hai jab aap uske baad letters jodte ho. "$name_file" name_file variable dhundhta hai. "${name}_file" name ki value ke baad _file jodta hai. Default ${1:-demo} tab demo use karta hai jab pehla argument unset ya empty ho. ${1-demo} sirf unset pe default deta hai, empty string pe nahi. Colon wala form roz zyada useful hai.

### 2.2 Arguments aur shift

:::steps
title: Arguments aur shift
subtitle: Jaise Paytm aur Arguments aur shift
nodes: Zero | One | All
captions: script | first | list
pill: ok | focus
step: 1. Zero | $0 script ka naam hai. | focus: 0
step: 2. One | $1 pehla argument hai. | focus: 1
step: 3. All | "$@" har argument ko alag rakhta hai. | focus: 2
:::

$0 script ka path hai, jaise user ne type kiya. $1, $2 aage ke arguments hain. $# count hai. "$@" sab arguments ko unki original boundaries ke saath pass karta hai. "$*" unhe ek string mein jod deta hai. Loop ya aage ki command ko forward karte waqt "$@" sahi hai. Bina quotes ke $@ split ho jaata hai. Isliye wrapper script mein aap likhte ho: tool "$@". Yahi tarika hai doosre command ko wahi arguments dene ka jo aapko mile. $* ko log mix karte hain. Interview mein bolo ki star jodta hai aur at quotes alag rakhta hai.

shift $1 ko hata deta hai aur baaki arguments ek kadam aage aa jaate hain. Use tab karo jab aap pehla flag consume kar chuke ho. Galat shift se aap data argument ko flag samajh baithte ho. getopts optional hai. Chhoti script mein $1 aur ek usage message kaafi hai. Usage ko stderr pe likho, echo ... >&2, aur exit 2 karo. Exit 2 ka matlab galat usage hai, yeh convention hai, kernel ka law nahi. 0 success, 1 general failure. Apni script mein yeh do numbers consistent rakho taaki doosri script aapke status ko samajh sake.

## 3. Exit status

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Exit status
subtitle: Jaise Paytm Exit status dikhaye
nodes: Zero | Other | Ask
captions: ok | fail | dollar
pill: ok | focus
step: 1. Zero | 0 success hai. | focus: 0
step: 2. Other | 1 se 255 tak failure hai. | focus: 1
step: 3. Ask | $? pichhli command ka status hai. | focus: 2
:::

### 3.1 Zero aur baaki

:::steps
title: Zero aur baaki
subtitle: Jaise Paytm aur Zero aur baaki
nodes: Zero | Other | Ask
captions: ok | fail | dollar
pill: ok | focus
step: 1. Zero | 0 success hai. | focus: 0
step: 2. Other | 1 se 255 tak failure hai. | focus: 1
step: 3. Ask | $? pichhli command ka status hai. | focus: 2
:::

Har command ek chhota integer chhod kar jaati hai. Shell use $? mein rakhti hai, lekin agali command use overwrite kar deti hai. Isliye status turant save karo: status=$? . Phir us variable ko check karo. if command; then success branch hai. if command ke fail ko failure samajhta hai, aur set -e is if ko script-ending error nahi maanta. [[ -z "$name" ]] true hota hai jab string khali ho. -n non-empty check karta hai. -f file exist karti hai. -d directory hai. In tests ko [ ] mein bhi likha ja sakta hai, lekin [ ke andar spaces zaroori hain, kyunki [ ek command hai.

[[ ]] bash builtin hai aur quotes ke saath safer hai. [ ] ya test purana command hai. Unke andar > redirect ban sakta hai agar aap careful na hon. Is course ki scripts [[ ]] use karti hain, isliye shebang bash hai. Status ko echo ke saath mix mat karo. echo hamesha lagbhag success hota hai, isliye echo "$status" ke baad $? 0 ho jaata hai. Pehle save, phir print. Pipeline ka status pipefail pe depend karta hai. Sample do alag bash -c lines dikhata hai: bina pipefail ke 0, pipefail ke saath 1. Apni machine pe wahi command chala kar compare karo.

### 3.2 Stderr aur stdout

:::steps
title: Stderr aur stdout
subtitle: Jaise Paytm aur Stderr aur stdout
nodes: Out | Err | Both
captions: 1 | 2 | redirect
pill: ok | focus
step: 1. Out | 1 stdout hai, normal result. | focus: 0
step: 2. Err | 2 stderr hai, error aur usage. | focus: 1
step: 3. Both | 2>&1 errors ko stdout ke saath jodta hai. | focus: 2
:::

echo hello stdout pe jaata hai. echo hello >&2 stderr pe jaata hai. Usage aur error stderr pe honi chahiye taaki result ko pipe karne wala program unhe data na samjhe. > file stdout ko file mein bhejta hai aur purani file kaat deta hai. >> append karta hai. 2> errors ko alag file mein bhejta hai. 2>&1 ka matlab hai stderr ko wahin bhejo jahan stdout ab ja raha hai. Order matter karta hai. Pehle stdout ko file do, phir 2>&1, warna error terminal pe reh sakta hai. Yeh wahi redirect hai jo file chapter mein tha, ab script ke andar.

set -e redirection ko magic nahi banata. Galat > ab bhi file truncate kar sakta hai, aur woh truncate khud success ho sakta hai. Isliye destination variable ko pehle check karo. [[ -n "$dest" ]] && cp "$src" "$dest" jaise guard likho. Khali dest pe cp ya rm mat chalao. Pichhle chapter ka rm -rf "$dir/" wala bug yahin se aata hai. Script mein dir ko required argument banao aur empty pe exit 2 karo. Silent success se zyada dangerous silent delete hai.

## 4. Loops

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Loops
subtitle: Jaise Paytm Loops dikhaye
nodes: Glob | Empty | Body
captions: names | literal | do
pill: ok | focus
step: 1. Glob | for file in *.txt naam ki list pe chalta hai. | focus: 0
step: 2. Empty | Bina nullglob ke no-match pe literal *.txt reh jaata hai. | focus: 1
step: 3. Body | do aur done body ko band karte hain. | focus: 2
:::

### 4.1 for aur glob

:::steps
title: for aur glob
subtitle: Jaise Paytm aur for aur glob
nodes: Glob | Empty | Body
captions: names | literal | do
pill: ok | focus
step: 1. Glob | for file in *.txt naam ki list pe chalta hai. | focus: 0
step: 2. Empty | Bina nullglob ke no-match pe literal *.txt reh jaata hai. | focus: 1
step: 3. Body | do aur done body ko band karte hain. | focus: 2
:::

for file in *.txt; do echo "$file"; done current directory ke matches pe chalta hai. Quotes echo pe honi chahiye. Glob khud for ke hisse mein unquoted hai, kyunki aap chahte ho ki shell use expand kare. Agar koi txt file na ho, bash default mein literal string *.txt ek baar loop karta hai. Phir aap ek aisi file process karte ho jo exist nahi karti. shopt -s nullglob khali match ko khali list bana deta hai. nullglob ko script mein tab on karo jab aap yeh behavior chahte ho, aur yaad rakho ki yeh shell option hai. Find tab better hai jab tree lambi ho.

while read -r line; do ...; done < file file ko line by line padhta hai. -r backslash ko escape nahi banne deta. IFS= read leading space rakhta hai. Pipe se while ko input dena subshell bana sakta hai, isliye loop ke andar ki ginti bahar zero dikhti hai. Redirect < file yeh bug nahi karta. ls | while read se bacho. Naam mein space aur newline hote hain. find -print0 aur read -d '' advanced safe pattern hai. Abhi while read file redirect ke saath seekh lo. Output ko line maano, naam ko nahi, jab tak aap null delimiter na use karo.

### 4.2 Chhoti script ka shape

:::steps
title: Chhoti script ka shape
subtitle: Jaise Paytm aur Chhoti script ka shape
nodes: Top | Check | Work
captions: strict | args | last
pill: ok | focus
step: 1. Top | Upar shebang aur set rakho. | focus: 0
step: 2. Check | Phir arguments check karo. | focus: 1
step: 3. Work | Kaam uske baad, exit status clear rakho. | focus: 2
:::

Ek readable script ka order yeh hai. Shebang. set -euo pipefail. Phir argument check, usage stderr pe, exit 2. Phir variables ko quotes ke saath use karo. Phir asli kaam. Aakhir mein exit 0 tab likho jab aap success ko explicit rakhna chahte ho. Warna last command ka status hi script ka status ban jaata hai. set -e ke saath last command fail hone pe script fail hi hogi. Demo hello script sirf naam print karti hai. Use apne home mein chalao. Production path, password, ya customer file is sample mein mat daalna.

Functions script ke andar function name() { ... } se bante hain. Local variables ke liye local keyword use karo, warna woh global reh jaate hain aur agli call ko bigaad dete hain. Function ka status uski last command hai. Return number se aap status de sakte ho, lekin return text nahi deta. Text ke liye echo karo aur caller use capture kare. Echo debug ko stderr pe rakho taaki result saaf rahe. Yeh itna kaafi hai ek SDE ke liye jo deploy script padhta hai. Poori bash manual yaad rakhne ki zaroorat nahi. Strict mode, quotes, aur exit codes roz ka kaam hain.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh script tab hello demo print karti hai jab aap use bina argument ke chalate ho, kyunki default demo hai. CI is file ko execute nahi karti.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

Example output, CI mein nahi chalta:

```output
hello demo
```

Pehli line mein pipefail nahi hai, isliye status true ka hai, yaani 0. Doosri line pipefail lagati hai, isliye false ka 1 dikhta hai. set -e yahan nahi hai, taaki echo chal sake.

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

Example output, CI mein nahi chalta:

```output
no-pipefail:0
pipefail:1
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: The shebang tells the kernel to run this file with bash. | Shebang kernel ko batati hai ki is file ko bash se chalao.
line: set -e stops on a real command error, not on an if test. | set -e asli command error pe rukta hai, if test pe nahi.
line: pipefail makes a failure in the middle count. | pipefail beech ki failure ko count karta hai.
line: I quote variables so spaces stay one argument. | Main variables ko quote karta hoon taaki spaces ek argument rahein.
line: Exit zero is success. I save dollar-question before the next command. | Exit zero success hai. Main agle command se pehle dollar-question save karta hoon.
line: A glob with no match can become the literal star pattern. | Bina match ka glob literal star pattern ban sakta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Shebang aur strict mode.** #!/usr/bin/env bash ko file ki bilkul pehli line rakho, usse pehle space bhi nahi. Warna kernel use shebang nahi maanta. Bash features, jaise arrays aur [[ ]], tabhi safe hain jab interpreter bash ho. Agar shebang /bin/sh hai, to kai systems pe sh bash nahi hoti. Ubuntu pe sh aksar dash hai, jo bashisms pe fail hoti hai. Isliye bash likhna ho to bash likho. Script ka extension .sh sirf insaan ke liye hai. Kernel extension nahi dekhta. Woh shebang ya aapka command dekhta hai.
- **2. Quotes.** name="dal fry" ke baad echo $name do arguments ban sakta hai, dal aur fry. echo "$name" ek argument hai. File naam mein space ho to yahi bug cp aur rm ko galat target de deta hai. Hamesha "$var" likho jab tak aap jaan bujh kar split na chahte ho. Single quotes mein $name expand nahi hota. Woh tab useful hai jab aap dollar sign ko text ki tarah rakhna chahte ho, jaise kisi remote command mein. Single quotes ke andar single quote daalna mushkil hai. Beech mein quote band karke concatenation karo, ya double quotes use karo agar expand chahiye.
- **3. Exit status.** Har command ek chhota integer chhod kar jaati hai. Shell use $? mein rakhti hai, lekin agali command use overwrite kar deti hai. Isliye status turant save karo: status=$? . Phir us variable ko check karo. if command; then success branch hai. if command ke fail ko failure samajhta hai, aur set -e is if ko script-ending error nahi maanta. [[ -z "$name" ]] true hota hai jab string khali ho. -n non-empty check karta hai. -f file exist karti hai. -d directory hai. In tests ko [ ] mein bhi likha ja sakta hai, lekin [ ke andar spaces zaroori hain, kyunki [ ek command hai.
- **4. Loops.** for file in *.txt; do echo "$file"; done current directory ke matches pe chalta hai. Quotes echo pe honi chahiye. Glob khud for ke hisse mein unquoted hai, kyunki aap chahte ho ki shell use expand kare. Agar koi txt file na ho, bash default mein literal string *.txt ek baar loop karta hai. Phir aap ek aisi file process karte ho jo exist nahi karti. shopt -s nullglob khali match ko khali list bana deta hai. nullglob ko script mein tab on karo jab aap yeh behavior chahte ho, aur yaad rakho ki yeh shell option hai. Find tab better hai jab tree lambi ho.

## Practice Questions

1. set -euo pipefail ka har hissa kya karta hai?

:::answer
**Jawab:** -e error pe rukta hai, -u unset pe rukta hai, pipefail beech ki failure ko bhi pipeline ka status banata hai.

1. Bina -e ke script agli line pe chali jaati hai.
2. Empty string unset nahi hai.
3. false | true bina pipefail ke success hai.
4. if ki condition set -e se script nahi girati.

**Edges:** Yeh mat bolo ki set -e har possible failure pe hamesha exit karta hai. Conditions exception hain.
:::

2. "$name" aur $name mein kya farq hai?

:::answer
**Jawab:** Quotes ek argument rakhte hain. Bina quotes ke space split karta hai aur glob lag sakta hai.

1. dal fry do words ban sakte hain.
2. Single quotes expand nahi karti.
3. ${name}_file name ke baad text jodta hai.
4. ${1:-demo} unset ya empty pe demo deta hai.

**Edges:** rm aur cp mein bina quotes ke khali ya spaced naam galat target ban jaata hai.
:::

3. "$@" aur "$*" alag kyun hain?

:::answer
**Jawab:** Quoted at har argument ko alag rakhta hai. Quoted star unhe ek string mein jodta hai.

1. $0 script ka naam hai.
2. $# count hai.
3. Wrapper mein tool "$@" likho.
4. shift pehla argument hata deta hai.

**Edges:** Bina quotes ke $@ bhi split ho jaata hai. Quotes hatao mat.
:::

4. Exit status 0 ka matlab kya hai?

:::answer
**Jawab:** 0 success hai. Koi bhi non-zero failure hai. $? turant save karo.

1. Agli command $? ko overwrite kar deti hai.
2. echo ke baad $? aksar 0 ho jaata hai.
3. exit 2 usage error ki convention hai.
4. [[ -z ]] khali string pe true hai.

**Edges:** pipefail ke bina pipeline ka status last command ka hota hai.
:::

5. Glob loop khali directory mein kya karta hai?

:::answer
**Jawab:** Default bash literal *.txt ko ek item maan leta hai. nullglob khali list banata hai.

1. for file in *.txt expand chahta hai.
2. echo "$file" quotes rakho.
3. shopt -s nullglob option hai.
4. Lambi tree pe find better hai.

**Edges:** ls | while read naam ke liye unsafe hai. File redirect wala while read safer hai.
:::

6. Usage message kahan likhte ho?

:::answer
**Jawab:** stderr pe, echo >&2, aur exit 2. stdout result ke liye chhod do.

1. > file truncate karta hai.
2. 2>&1 tab lagao jab stdout pehle file pe ho.
3. Khali dest pe copy mat chalao.
4. local functions ke andar global leak rokta hai.

**Edges:** return status de sakta hai, text nahi. Text ke liye echo use karo.
:::

## Assignment

Apne home mein hello.sh likho. Pehli line shebang rakho, phir set -euo pipefail. Agar $1 khali ya missing ho to usage stderr pe likho aur exit 2 karo. Warna hello aur argument ko quotes ke saath print karo. Script ko ek normal argument, ek spaced argument, aur bina argument ke chalao. Phir bash -c se false | true ka status bina pipefail aur pipefail ke saath compare karo. Koi company script copy mat karna. rm ya production path is file mein mat likhna.

## Q&A

:::qa
Shebang kyun likhte hain?
---
Shebang kernel ko batati hai ki is file ko kaun sa interpreter padhe. #!/usr/bin/env bash PATH se bash dhundhta hai. /bin/sh aksar bash nahi hoti, jaise Ubuntu pe dash. Bash features ke liye bash likho. Extension .sh kernel nahi padhta.

./script.sh ke liye x bit chahiye. bash script.sh seedha interpreter chalata hai. Pehli line se pehle koi character nahi hona chahiye. Yahi reason hai ki script do machines pe same chale, jab bash install ho.
:::

:::qa
set -euo pipefail ko simple shabdon mein samjhao.
---
-e non-zero command pe script rokta hai, siwaye if jaise conditions ke. -u aise variable pe error deta hai jo set hi nahi. pipefail pipeline ko fail karta hai agar usme koi bhi command fail ho, sirf last nahi. false | true is farq ko dikhata hai: bina flag ke status 0, flag ke saath 1.

Yeh poori safety nahi hai. Galat redirect phir bhi file kaat sakta hai. Khali variable ko quotes aur ek explicit check chahiye. Strict mode insurance hai.
:::

:::qa
Quotes kab chhodna mehnga padta hai?
---
Bina quotes ke space word split karta hai aur * glob ban sakta hai. cp aur rm galat files ko chhoo lete hain. "$var" ek argument rakhta hai. Single quotes expand band karte hain. ${name}_file boundary clear karta hai.

"$@" arguments ko alag rakhta hai. "$*" jodta hai. Wrapper mein quoted at use karo. ${1:-demo} missing argument ko demo bana deta hai. Default se required check ko replace mat karo jab khali value khatarnak ho.
:::

:::qa
Exit code ko script mein kaise use karte ho?
---
0 success hai. 1 general failure. 2 usage error ki convention hai. $? agle command se overwrite ho jaata hai, isliye status=$? turant likho. echo ke baad $? 0 ho jaata hai, isliye pehle save karo.

if command failure ko test ki tarah leta hai aur set -e use script ka end nahi banata. [[ -z "$name" ]] empty check hai. [ ] ek command hai, spaces chahiye. Apni script ka last command hi status ban jaata hai agar aap exit na likho.
:::

:::qa
for *.txt loop ki kya galti hai?
---
Jab koi file match na ho, bash literal *.txt ko ek naam maan leta hai. Aap missing file ko process kar baithte ho. shopt -s nullglob khali list deta hai. echo pe quotes rakho, glob ko for list mein unquoted rakho kyunki expand chahiye.

ls ko parse mat karo. while read < file line ke liye theek hai. Pipe wala while subshell mein ja sakta hai aur counter bahar nahi aata. Lambi directory mein find use karo. nullglob ko jaan kar on karo.
:::

:::qa
Function se text kaise nikalte ho?
---
return sirf status number de sakta hai. Text ke liye function echo kare aur caller use command substitution se pakde. Debug echo ko stderr pe rakho, warna woh result mein mil jaata hai. Variables ke liye local likho, warna woh global reh kar agli call ko badal dete hain.

Script ka order rakho: shebang, strict mode, argument check, kaam, clear status. Sample hello script yahi shape dikhati hai. Company ka script paste mat karo. Secret aur rm is lesson ke demo mein nahi aate.
:::


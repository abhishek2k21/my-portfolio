---
title: "SSH"
slug: ssh
section: git-devops
description: "SSH encrypted remote login hai. Public key server pe rehti hai, private key aapki machine pe, aur loose mode key ko reject kar deta hai."
tags: ["ssh", "keys", "linux", "bastion"]
code: none
template: concept
---

## Why it matters

Password login mein har baar aapka password server tak jaata hai, jabki key login mein server ko private key kabhi nahi milti. Agar yeh farq clear na ho, to log private key ko chat mein paste kar dete hain ya `644` mode par chhod dete hain jisse SSH bina login kiye key ko reject kar deta hai. Interviews mein public vs private key, `700` vs `600`, aur jump host ke baare mein poocha jaata hai. Asli kaam mein aap bastion ke zariye private servers tak pahunchte hain aur private key aapke laptop par hi rehti hai—yeh chapter usi session ko samjhata hai.

## Definition

*SSH* ek encrypted remote shell hai jahan client yeh prove karta hai ki uske paas woh *private key* hai jo server ke `authorized_keys` mein rakhi *public key* ki jodi hai. Private key hamesha aapki machine par rehti hai aur ek line ki public key server par jaati hai (default port `22`). Pehli baar server ki host key `known_hosts` mein save hoti hai, aur agar baad mein woh badle to SSH ruk jaata hai.

Chhote example se samjhein: `ssh dev@203.0.113.10` us host par `dev` user se login maangta hai (`203.0.113.10` sirf ek documentation IP hai, koi live company server nahi).

## How it works

### Session, host key, aur password

User na likhne par aapka local username chala jaata hai jo server par shayad ho hi nahi, isliye hamesha `user@host` likhein aur alag port ke liye lowercase `-p 2222` lagayein (`exit` ya Ctrl-D session band karta hai). Remote par chalayi gayi command usi server par chalti hai, aapke laptop par nahi.

Pehli baar connect karne par SSH fingerprint dikhata hai aur aapke haan kehne par use `known_hosts` mein save karta hai. Agar kabhi warning aaye ki host identification badal gayi hai, to server rebuild hua hoga ya koi beech mein intercept kar raha hai—bina admin se confirm kiye `known_hosts` ki line delete na karein.

Key authentication mein private key kabhi network par nahi jaati. Asli private keys par hamesha passphrase rakhein (taaki sirf file padhne se koi login na kar sake), unhein kabhi Git mein commit na karein, aur empty passphrase (`-N ""`) sirf `~/demo` practice ke liye rakhein.

### Key files aur mode

`ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""` ek pair banata hai: `demo_key` (private) aur `demo_key.pub` (`ssh-ed25519` se shuru hone wali ek public line). Server ke `~/.ssh/authorized_keys` mein sirf `.pub` wali line jodein—kabhi `-----BEGIN` wali private key nahi; agar private key kahin paste ho jaaye to use leak maan kar turant replace karein.

Key rotate karte waqt pehle nayi public key jodein, purana session khula rakh kar naya session test karein, aur tabhi purani key hatayein. `Permission denied (publickey)` ka matlab hai ki server ne key accept nahi ki.

SSH kisi bhi aisi private key ko ignore kar deta hai jise group ya others padh sakein (`UNPROTECTED PRIVATE KEY FILE`), isliye private key aur `authorized_keys` par `chmod 600`, `~/.ssh` par `700` lagayein, aur home directory ko others ke liye writable na rakhein. `644` public key ke liye sahi hai par private key ke liye galat—`cp` ke baad `ls -l` zaroor check karein kyunki `umask 022` nayi file ko `644` bana deta hai.

### Config aur jump host

`~/.ssh/config` mein `Host demo` ke neeche `HostName`, `User`, `IdentityFile`, aur `Port` likh dene se sirf `ssh demo` chalana kaafi hota hai. Specific `Host` blocks ko `Host *` se upar rakhein kyunki SSH pehle match ko chunta hai; auth fail hone par `ssh -v` se dekhein kaun si key try hui.

Kyunki app servers ke private IPs seedha nahi khulte, isliye `ssh -J bastion dev@10.0.0.8` ya config mein `ProxyJump` se pehle *bastion* (jump host) par connect karte hain. Dono jagah auth hota hai aur encryption seedhe final host tak jaati hai—private key aapke laptop par hi rehti hai, bastion par copy nahi hoti (`10.0.0.8` ek example private IP hai). Agent forwarding (`ssh -A`) ke bajay `ProxyJump` chunein taaki remote server aapki local keys use na kar sake.

| | Password | Key pair |
| --- | --- | --- |
| Kya hai | Server account ka secret, har login pe check | Private file aapke paas, public line server pe |
| Syntax | Prompt pe password | `ssh-keygen -t ed25519` aur `authorized_keys` |
| Kab use karo | Chhota demo jahan key abhi nahi | Roz ka login, taaki password server pe store na ho |
| Speed ya memory | Har session naya secret bhejta hai | Ek baar setup, phir signature |
| Common pitfall | Password chat mein reh jaata hai | Private file `644` pe SSH use ignore kar deta hai |

Roz ke login ke liye key choose karo, passphrase ke saath, kyunki server ko private key milti nahi aur loose mode us file ko practically public bana deta hai.

## Example

Empty passphrase sirf is demo ke liye hai. Private file share mat karna. Fingerprint aapki machine pe alag hoga.

```bash make-key.sh
mkdir -p ~/demo
ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""
ls -l ~/demo/demo_key ~/demo/demo_key.pub
```

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo/demo_key
Your public key has been saved in /home/dev/demo/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo/demo_key.pub
```

Yeh file `~/demo` mein banti hai. Asli `~/.ssh/config` overwrite nahi hoti. 

```bash ssh-config-demo.sh
cat > ~/demo/ssh-config-demo <<'EOF'
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/demo/demo_key
  Port 22
EOF
cat ~/demo/ssh-config-demo
```

```output
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/demo/demo_key
  Port 22
```

Private file `600` dikhti hai, public `644`. `203.0.113.10` documentation address hai, live host nahi. Single quotes heredoc mein tilde expand nahi hota, isliye path text hi rehta hai.

Khud try karo. Private key `authorized_keys` mein kyun nahi jaati, aur `644` pe SSH use kyun chhod deta hai?

:::answer
Server ko sirf public line chahiye. Private file se koi login bana sakta hai. Group ya other read kar sakein to SSH key ignore karta hai. `chmod 600` lagao aur directory `700` rakho.
:::

## Common mistakes

- Private key chat, ticket, ya repo mein paste karna. Use leak maano aur naya pair banao.
- Private file ko `644` pe chhod dena. SSH unprotected key ignore karta hai.
- Host key warning bina confirm kiye delete karna. Beech ka host ho sakta hai.
- Purani key hatane se pehle naya session test na karna. Galat file aapko bahar kar deti hai.
- Bastion ko private key de dena, ya `ssh -A` ko default bana dena. Key laptop pe rehti hai.

## Summary

- **Session.** `ssh user@host` encrypted shell hai. Host key `known_hosts` mein match honi chahiye.
- **Pair.** Public line server ki `authorized_keys` mein jaati hai. Private file aapki machine pe rehti hai.
- **Mode.** Directory `700`, private key `600`. `644` private key SSH chhod deta hai.
- **Config.** `Host` alias `HostName`, `User`, aur `IdentityFile` rakhta hai. Specific block pehle likho.
- **Jump.** `ssh -J` bastion se hota hua final host tak jaata hai. Private key bastion pe mat rakho.

Agle course Docker mein image aur container aayenge. SSH se container ke andar jaana tab seekhna jab image ka matlab clear ho.

## Practice

1. `authorized_keys` mein kaun si file ki line jaati hai, aur galat paste ka kya matlab hai?

:::answer
`.pub` ki ek line jaati hai, jo `ssh-ed25519` se shuru hoti hai. Private file `-----BEGIN` se shuru hoti hai aur us file mein nahi aani chahiye. Private paste ho gaya ho to key leak hai. Use `authorized_keys` se hatao aur naya pair banao. Purana session khula rakho jab tak naya login test na ho.
:::

2. Jump host private key kyun nahi maangta?

:::answer
`ssh -J` bastion se tunnel banata hai. Final session ka encryption final host tak jaata hai. Auth aapke laptop ki private key se hota hai. Bastion hop hai, key store nahi. `ssh -A` remote ko aapki agent use karne deta hai, isliye use default mat banao. ProxyJump us forwarding se alag hai.
:::

## Interview Q&A

:::qa
Password login aur key login mein kya farq hai?
---
Password encrypted channel ke andar server tak jaata hai, aur server use check karta hai. Key login mein server sirf public key rakhta hai, `authorized_keys` ki ek line. Client private key se prove karta hai, private file server ko nahi milti. Passphrase key file ka password hai, account ka password nahi. Bina passphrase ke jo file padh le, login kar sakta hai. Private key repo ya chat mein paste mat karo.
:::

:::qa
SSH private key ko `644` pe kyun reject karta hai?
---
Group ya other file padh sakein to key practically public hai. SSH warning deta hai, UNPROTECTED PRIVATE KEY FILE, aur key ignore kar deta hai. `chmod 600` private file pe lagao. `~/.ssh` `700` hona chahiye, aur `authorized_keys` bhi `600`. Home others ke liye writable nahi honi chahiye. `umask 022` nayi file ko `644` banata hai. `cp` ke baad `ls -l` dekho, kyunki copy mode loose chhod sakti hai. Public `.pub` pe `644` theek hai.
:::

:::qa
Host key badalne ki warning ka matlab kya hai?
---
Pehli connection pe fingerprint `known_hosts` mein save hoti hai. Agli baar saved key aur aaj ki key alag hon to SSH rukta hai. Server reinstall hua ho sakta hai, ya koi beech mein ho sakta hai. Line bina confirm kiye delete mat karo. Admin se naya fingerprint lo. `ssh -v` batata hai kaun si key offer hui. Demo address `203.0.113.10` documentation range hai, live host nahi, isliye wahan connection fail hona expected hai.
:::

:::qa
ProxyJump kya karta hai, aur private key kahan rehti hai?
---
`ssh -J bastion user@host` pehle bastion se connect karta hai, phir final host tak tunnel banata hai. Config mein `ProxyJump` wahi kaam karta hai. Aap bastion pe bhi auth karte ho aur final host pe bhi. Encryption final host tak jaati hai. Private key laptop pe rehti hai. Bastion ko key mat do. `10.0.0.8` private range ka example hai, kisi company ka asal server nahi. Pehle bastion alag test karo, phir final host, phir jump. Agent forwarding is hop se zyada risk hai.
:::

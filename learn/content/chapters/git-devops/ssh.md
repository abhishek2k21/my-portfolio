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

Password har login pe server tak jaata hai. Key login mein server ko private key milti hi nahi. Bina is farq ke aap private file chat mein paste kar doge, ya `644` mode pe key ko tool chup chaap ignore kar dega. Interviewer public aur private, `700` aur `600`, aur jump host poochta hai. Asli job mein bastion ke through final host tak jaate hain, aur private key laptop pe hi rehti hai. Yeh chapter wahi session hai.

## Definition

SSH encrypted remote shell hai. Client prove karta hai ki private key usi public key ki jodi hai jo server `authorized_keys` mein rakhta hai. Private key aapki machine pe rehti hai. Public key ek line hai jo server pe jaati hai. Default port `22` hai. Pehli baar server ki host key `known_hosts` mein save hoti hai. Agli baar key badli ho to SSH rukta hai.

Chhota example: `ssh dev@203.0.113.10` user `dev` se us host pe login maangta hai. `203.0.113.10` documentation range ka address hai, kisi company ka live server nahi.

## How it works

### Session, host key, aur password

User na do to local user name chala jaata hai, jo server pe exist kare yeh zaroori nahi. Hamesha user likho. Port badalne ke liye `ssh -p 2222 user@host`. SSH ka flag chhota `-p` hai. `exit` ya Ctrl-D session band karta hai. Remote command us machine ka process hai, aapke laptop ka nahi.

Pehli connection pe SSH fingerprint dikhata hai. Yes karne pe key `known_hosts` mein save hoti hai. Agli baar match hona chahiye. Warning ki host identification badal gayi, iska matlab saved key aur aaj ki key alag hain. Server dubara bana ho sakta hai, ya koi beech mein ho sakta hai. Line bina soche delete mat karo. Admin se naya fingerprint confirm karo. Demo address pe connection fail hoga. Failure bhi seekhne layak hai.

Password encrypted channel ke andar server ko milta hai, aur server use check karta hai. Key authentication mein server private key nahi rakhta. Client private key se prove karta hai. Private file gayab ho to naya login nahi banta, jab tak doosri key authorized na ho. Private key ko git mein commit mat karo. `.pub` public hai. Passphrase key file ka password hai, server ka account password nahi. Bina passphrase ke jo file padh le, login kar sakta hai. `ssh-agent` passphrase ek baar rakhta hai. Agent ko poora din unlocked chhodna risk hai. Demo mein empty passphrase isliye hai taaki command sawal na pooche. Asli key pe passphrase rakho, aur file `~/demo` mein rakho, asli `~/.ssh/id_ed25519` ki jagah mat.

### Key files aur mode

`ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""` pair banata hai. `-C` comment hai. `-f` path hai. `-N` passphrase hai. Empty `-N` sirf demo ke liye hai. Do files banti hain: `demo_key` aur `demo_key.pub`. Pub ek line hoti hai jo `ssh-ed25519` se shuru hoti hai. Wahi line server ke `~/.ssh/authorized_keys` mein append hoti hai. Poori private file kabhi append nahi hoti. Private paste ho gaya ho to use leak maano, key hatao, aur naya pair banao.

Nayi key ed25519 rakho jab server use accept kare. Purani key tab tak mat todo jab tak doosra login na ho. Pehle nayi public key add karo, naya session test karo, purana session khula rakho, phir purani key hatao. Galat `authorized_keys` aapko bahar kar deta hai. File us user ki home mein honi chahiye jispe login hoga, jaise `/home/dev/.ssh/authorized_keys`. Ek line mein poori pub rakho. Private key `-----BEGIN` se shuru hoti hai. Woh line `authorized_keys` mein nahi aani chahiye. `Permission denied (publickey)` ka matlab key accept nahi hui.

SSH private key ko tab ignore karta hai jab group ya other use padh sakein. Warning UNPROTECTED PRIVATE KEY FILE yahi hai. `chmod 600` key pe lagao. `~/.ssh` ko `700` karo. `authorized_keys` bhi `600`. Home directory others ke liye writable nahi honi chahiye, warna koi `.ssh` replace kar sakta hai. `644` public key pe theek hai. `644` private key pe galat hai. `umask 022` nayi file ko `644` banata hai. `ssh-keygen` aksar private key ko `600` kar deta hai. `cp` ke baad mode `644` ho sakta hai. Copy ke baad `ls -l` dekho.

### Config aur jump host

`~/.ssh/config` alias rakhti hai. `Host demo` ke neeche `HostName`, `User`, `IdentityFile`, aur `Port`. Phir `ssh demo` kaafi hai. Specific `Host` blocks pehle rakho, `Host *` baad mein. SSH pehli match use karti hai. Sample `~/demo` mein file likhta hai, asli config overwrite nahi karta. Galat `IdentityFile` pe SSH doosri keys try karti hai. `ssh -v` batata hai kaun si key offer hui aur auth kyun fail hua. Verbose log mein private key ka content nahi hona chahiye. Dikhe to share mat karo.

Kai networks mein app server ka private address seedha nahi khulta. Bastion, ya jump host, aisi machine hai jo aapke network se reachable hai. `ssh -J bastion dev@10.0.0.8` pehle bastion se connect karta hai, phir final host tak. Config mein `ProxyJump` wahi kaam karta hai. Aap dono jagah auth karte ho. Final session ka encryption final host tak jaata hai. Bastion ko private key mat do. Key laptop pe rehti hai. `10.0.0.8` private range ka example hai, kisi company ka asal IP nahi. `203.0.113.10` documentation range hai. In numbers ko scan target mat banao.

ProxyJump tab fail hota hai jab bastion ka login fail ho, ya bastion se final host ka port `22` band ho. Pehle bastion pe ssh karo, phir final host, phir `-J`. Agent forwarding, `ssh -A`, remote machine ko aapki local agent use karne deta hai. Remote host aapki keys se aage connect kar sakta hai. Is chapter mein `-A` default mat banao. ProxyJump prefer karo. Log aur description se private key aur passphrase hatao. Public key theek hai.

| | Password | Key pair |
| --- | --- | --- |
| Kya hai | Server account ka secret, har login pe check | Private file aapke paas, public line server pe |
| Syntax | Prompt pe password | `ssh-keygen -t ed25519` aur `authorized_keys` |
| Kab use karo | Chhota demo jahan key abhi nahi | Roz ka login, taaki password server pe store na ho |
| Speed ya memory | Har session naya secret bhejta hai | Ek baar setup, phir signature |
| Common pitfall | Password chat mein reh jaata hai | Private file `644` pe SSH use ignore kar deta hai |

Roz ke login ke liye key choose karo, passphrase ke saath, kyunki server ko private key milti nahi aur loose mode us file ko practically public bana deta hai.

## Example

Empty passphrase sirf is demo ke liye hai. Private file share mat karna. Fingerprint aapki machine pe alag hoga. Neeche ka text example output hai, live server nahi.

```bash make-key.sh
mkdir -p ~/demo
ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""
ls -l ~/demo/demo_key ~/demo/demo_key.pub
```

Neeche ka text example output hai, live server nahi.

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo/demo_key
Your public key has been saved in /home/dev/demo/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo/demo_key.pub
```

Yeh file `~/demo` mein banti hai. Asli `~/.ssh/config` overwrite nahi hoti. Neeche ka text example output hai, live server nahi.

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

Neeche ka text example output hai, live server nahi.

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

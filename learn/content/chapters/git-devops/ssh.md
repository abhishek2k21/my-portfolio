---
title: SSH
slug: ssh
section: git-devops
code: none
description: "SSH session, ed25519 key, file modes jo SSH maanta hai, aur ProxyJump se bastion."
tags: [ssh, keys, linux, bastion]
---

## Introduction

SSH encrypted remote shell hai. ssh dev@203.0.113.10 us host pe user dev ke taur pe login karta hai. Default port 22 hai. -p se port badalta hai. Pehli baar server ki host key known_hosts mein save hoti hai. Agli baar key badli ho to SSH ruk jaata hai, kyunki woh doosri machine ho sakti hai, ya server reinstall hua ho. Host key ko bina soche delete mat karo. 203.0.113.10 documentation range TEST-NET-3 ka address hai. Woh kisi company ka live server nahi hai. Is chapter mein aap key, permissions, aur config seekhte ho.

Password se behtar ek key pair hai. ssh-keygen -t ed25519 private key aur .pub file banata hai. Public key server ke authorized_keys mein jaati hai. Private key aapki machine pe rehti hai. Use chat, ticket, ya repo mein paste mat karo. Passphrase private key file ko encrypt karti hai. Demo mein -N empty hai taaki command rukhe nahi. Asli key pe passphrase rakho. SSH private key tab ignore karta hai jab mode loose ho, jaise 644. Directory ~/.ssh 700 honi chahiye aur key 600. Yeh wahi permission chapter hai, ab ek tool usse enforce karta hai.

## 1. Session

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Session
subtitle: Jaise IRCTC Session dikhaye
nodes: User | Host | Port
captions: login | addr | 22
pill: ok | focus
step: 1. User | User woh account hai jispe aap login karte ho. | focus: 0
step: 2. Host | Host naam ya address hai. | focus: 1
step: 3. Port | Default port 22 hai. | focus: 2
:::

### 1.1 User, host, port

:::steps
title: User, host, port
subtitle: Jaise IRCTC aur User, host, port
nodes: User | Host | Port
captions: login | addr | 22
pill: ok | focus
step: 1. User | User woh account hai jispe aap login karte ho. | focus: 0
step: 2. Host | Host naam ya address hai. | focus: 1
step: 3. Port | Default port 22 hai. | focus: 2
:::

ssh user@host command hai. User na do to aapka local user name chala jaata hai, jo server pe exist kare yeh zaroori nahi. Hamesha user likho jab demo ho. Port badalna ho to ssh -p 2222 user@host. SCP aur dusre tools ka -P capital ho sakta hai. SSH ka chhota -p yaad rakho. Connection ke baad aapko remote shell milti hai. exit ya Ctrl-D session band karta hai. Jo command aap remote pe chalate ho, woh us machine ka process hai, aapke laptop ka nahi. ps wahan alag hoga.

Pehli connection pe SSH host key fingerprint dikhata hai aur poochta hai. Yes karne pe key known_hosts mein save hoti hai. Agli baar fingerprint match hona chahiye. WARNING REMOTE HOST IDENTIFICATION HAS CHANGED ka matlab saved key aur aaj ki key alag hain. Ho sakta hai server dubara bana ho. Ho sakta hai koi beech mein ho. Blindly known_hosts se line delete mat karo. Admin se naya fingerprint confirm karo. Demo address 203.0.113.10 real host nahi hai, isliye wahan connection fail hoga. Failure bhi seekhne layak hai.

### 1.2 Password aur key

:::steps
title: Password aur key
subtitle: Jaise IRCTC aur Password aur key
nodes: Pass | Key | Agent
captions: once | pair | memory
pill: ok | focus
step: 1. Pass | Password har login pe poochha ja sakta hai. | focus: 0
step: 2. Key | Key pair public aur private file hai. | focus: 1
step: 3. Agent | ssh-agent passphrase ko thodi der yaad rakhta hai. | focus: 2
:::

Password server ko bheja jaata hai, encrypted channel ke andar, lekin server use check karta hai. Key authentication mein server ko private key nahi milti. Server public key rakhta hai. Aapka client private key se prove karta hai ki aap wahi ho. Private key file gayab ho to koi naya login nahi bana sakta, jab tak doosri key authorized na ho. Isliye private key ko backup encrypted rakho, aur use git mein commit mat karo. .pub file commit ho sakti hai, kyunki woh public hai. Phir bhi use company repo mein tabhi daalo jab team ka rule ho.

Passphrase key file ka password hai, server ka account password nahi. Bina passphrase ke jo bhi file padh le, login kar sakta hai. ssh-agent aapko passphrase ek baar daalne deta hai aur uske baad key memory mein rakhta hai. Agent ko poore din ke liye unlocked chhodna convenient hai aur risk bhi, agar koi aapki screen use kare. Laptop lock karo. Demo key empty passphrase isliye hai taaki generator ruk na jaaye. Use demo-notes folder mein rakho, asli ~/.ssh/id_ed25519 ki jagah mat. Asli key pe passphrase lagao.

## 2. Keys

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Keys
subtitle: Jaise IRCTC Keys dikhaye
nodes: Type | Pub | Priv
captions: ed25519 | share | keep
pill: ok | focus
step: 1. Type | ed25519 aaj ka practical choice hai. | focus: 0
step: 2. Pub | .pub server pe jaati hai. | focus: 1
step: 3. Priv | Bina extension wali file private hai. | focus: 2
:::

### 2.1 ssh-keygen

:::steps
title: ssh-keygen
subtitle: Jaise IRCTC aur ssh-keygen
nodes: Type | Pub | Priv
captions: ed25519 | share | keep
pill: ok | focus
step: 1. Type | ed25519 aaj ka practical choice hai. | focus: 0
step: 2. Pub | .pub server pe jaati hai. | focus: 1
step: 3. Priv | Bina extension wali file private hai. | focus: 2
:::

ssh-keygen -t ed25519 -C "you@example.com" -f demo_key -N "" ek pair banata hai. -C comment hai, email hona zaroori nahi. -f path hai. -N passphrase hai. Empty -N sirf demo ke liye hai. Command do files banati hai: demo_key aur demo_key.pub. pub ek line hoti hai jo ssh-ed25519 se shuru hoti hai. Wahi line server ki ~/.ssh/authorized_keys mein append hoti hai. Poori private file kabhi append nahi hoti. Agar aapne private file paste kar di, to use leak maano, key hatao, aur naya pair banao. Purani public key authorized_keys se delete karo.

RSA ab bhi kai jagah hai. Nayi key ed25519 rakho jab server use accept kare. Purani RSA key ko tab tak mat todo jab tak aapke paas doosra login na ho. Ek hi key se apne aap ko lock kar lena common accident hai. Pehle nayi public key add karo, naye session se test karo, purana session khula rakho, phir purani key hatao. Do sessions isliye, kyunki galat authorized_keys aapko bahar kar deta hai. Recovery tab console ya doosra admin hai. Demo pe yeh practice karo, production pe akela mat karo.

### 2.2 authorized_keys

:::steps
title: authorized_keys
subtitle: Jaise IRCTC aur authorized_keys
nodes: Line | File | Perm
captions: one | server | strict
pill: ok | focus
step: 1. Line | Har public key ek line hai. | focus: 0
step: 2. File | File server ke us user ki home mein hoti hai. | focus: 1
step: 3. Perm | Loose mode pe SSH file ko ignore kar sakta hai. | focus: 2
:::

authorized_keys server pe rehti hai, aapke laptop pe nahi, siwaye jab aap khud us server pe ho. Path ~/.ssh/authorized_keys us user ka hai jispe login hoga. dev user ke liye /home/dev/.ssh/authorized_keys. Root ka alag home hota hai. Galat user ki file mein key daalne se login us user se nahi hoga. File ki har line ek key hai. Extra spaces ya toot gayi line key ko tod deti hai. Ek line mein poori pub rakho. Comment aakhir mein ho sakta hai. Private key ki shuruat -----BEGIN se hoti hai. Woh line authorized_keys mein nahi aani chahiye.

Server sshd config PasswordAuthentication no karke passwords band kar sakta hai. Tab sirf key chalengi. Yeh team policy hai. Aap sshd_config ko is chapter mein production pe mat chhedna. Local demo pe padhna kaafi hai. AllowUsers aur PermitRootLogin bhi usi file ke ideas hain. Root login band rakhna common hardening hai. Detail yaad rakhne se zyada yahi yaad rakho ki server decide karta hai kaun si method allowed hai. Client sirf offer karta hai. Error Permission denied (publickey) ka matlab key accept nahi hui, password zaroori nahi.

## 3. Modes jo SSH maanta hai

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Modes jo SSH maanta hai
subtitle: Jaise IRCTC Modes jo SSH maanta hai dikhaye
nodes: Dir | Key | Pub
captions: 700 | 600 | 644
pill: ok | focus
step: 1. Dir | ~/.ssh directory 700 honi chahiye. | focus: 0
step: 2. Key | Private key 600 honi chahiye. | focus: 1
step: 3. Pub | Public key 644 ho sakti hai. | focus: 2
:::

### 3.1 700 aur 600

:::steps
title: 700 aur 600
subtitle: Jaise IRCTC aur 700 aur 600
nodes: Dir | Key | Pub
captions: 700 | 600 | 644
pill: ok | focus
step: 1. Dir | ~/.ssh directory 700 honi chahiye. | focus: 0
step: 2. Key | Private key 600 honi chahiye. | focus: 1
step: 3. Pub | Public key 644 ho sakti hai. | focus: 2
:::

SSH private key ko tab ignore karta hai jab group ya other use padh sakein. Warning UNPROTECTED PRIVATE KEY FILE yahi hai. Fix chmod 600 key hai. Directory ~/.ssh ko 700 karo, taaki koi aur us folder ki listing ya files na khol sake. authorized_keys bhi 600 rakho. Home directory others ke liye writable nahi honi chahiye, warna koi aapka .ssh replace kar sakta hai. Yeh checks isliye hain kyunki loose permission key ko practically public bana deti hai. chmod ke baad naya ssh try karo. Purana error tab tak rahega jab tak mode tight na ho.

644 public key pe theek hai, kyunki woh secret nahi. 644 private key pe galat hai. Dono files ka naam milta-julta hai, isliye ls -l se type dekho. Private file lambi hoti hai aur BEGIN line rakhti hai. Pub ek chhoti line hai. Galat file pe chmod 644 chhod dena wahi bug hai. umask 022 nayi file ko 644 banata hai. ssh-keygen aksar khud private key ko 600 kar deta hai. Agar aap file ko cp karke le jao, mode 644 ho sakta hai. Copy ke baad ls -l zaroor dekho.

### 3.2 Config file

:::steps
title: Config file
subtitle: Jaise IRCTC aur Config file
nodes: Host | Name | File
captions: alias | real | key
pill: ok | focus
step: 1. Host | Host ek short naam hai jo aap type karte ho. | focus: 0
step: 2. Name | HostName asli address hai. | focus: 1
step: 3. File | IdentityFile private key ka path hai. | focus: 2
:::

~/.ssh/config text file hai. Host demo ek alias hai. Uske neeche HostName 203.0.113.10, User dev, IdentityFile, aur Port likhte ho. Phir ssh demo kaafi hai. Indent space se hota hai. Galat Host block doosre hosts ko bhi pakad sakta hai agar aap Host * upar rakh do. Specific Host blocks pehle rakho, generic baad mein. SSH pehli match use karti hai. Config ko 600 ya 644 rakho, directory 700. Yahan ka sample demo-notes mein file likhta hai, aapki asli config ko overwrite nahi karta. Use padh kar samjho, apni config mein tab jodo jab address sach ho.

IdentityFile galat ho to SSH doosri keys try karta hai aur aap sochte ho password maang raha hai. ssh -v extra log dikhata hai: kaun si key offer hui, host key kya thi, auth kyun fail hua. -v debug ka pehla step hai. -vvv aur zyada hai. Log mein private key ka content nahi hona chahiye. Agar dikhe to use share mat karo. Verbose output ko ticket mein paste karne se pehle host names aur user names hatao agar woh sensitive hon. Demo address paste karna theek hai, kyunki woh documentation range hai.

## 4. Jump host

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Jump host
subtitle: Jaise IRCTC Jump host dikhaye
nodes: Bastion | Jump | End
captions: hop | -J | auth
pill: ok | focus
step: 1. Bastion | Bastion beech ki machine hai jahan aapka laptop seedha ja sakta hai. | focus: 0
step: 2. Jump | -J ya ProxyJump us hop ko use karta hai. | focus: 1
step: 3. End | Aakhir ke host pe aap phir bhi apni key se auth karte ho. | focus: 2
:::

### 4.1 ProxyJump

:::steps
title: ProxyJump
subtitle: Jaise IRCTC aur ProxyJump
nodes: Bastion | Jump | End
captions: hop | -J | auth
pill: ok | focus
step: 1. Bastion | Bastion beech ki machine hai jahan aapka laptop seedha ja sakta hai. | focus: 0
step: 2. Jump | -J ya ProxyJump us hop ko use karta hai. | focus: 1
step: 3. End | Aakhir ke host pe aap phir bhi apni key se auth karte ho. | focus: 2
:::

Kai networks mein app server ka private address laptop se seedha nahi khulta. Bastion, ya jump host, ek aisi machine hai jiska address aapke network se reachable hai. ssh -J bastion dev@10.0.0.8 pehle bastion se connect karta hai, phir uske through final host tak tunnel banata hai. ProxyJump config mein wahi kaam karta hai. Aap bastion pe bhi auth karte ho aur final host pe bhi. Final session ka encryption final host tak jaata hai. Bastion ko aapka private key mat do. Key aapke laptop pe rehti hai. Bastion sirf hop hai.

10.0.0.8 private range ka example hai, documentation ke liye theek hai, kisi company ka asal IP nahi. 203.0.113.10 public documentation range hai. In numbers ko scan target mat banao. ProxyJump tab fail hota hai jab bastion ka login fail ho, ya bastion se final host ka port 22 band ho. Dono errors alag hain. -v dikhata hai kahan ruka. Pehle bastion pe ssh karke dekho. Phir final host. Phir -J. Ek saath teeno ko debug mat karo. Yahi chhota order interview mein accha lagta hai.

### 4.2 Kya share nahi karna

:::steps
title: Kya share nahi karna
subtitle: Jaise IRCTC aur Kya share nahi karna
nodes: Priv | Pass | Host
captions: never | phrase | ask
pill: ok | focus
step: 1. Priv | Private key kabhi paste nahi hoti. | focus: 0
step: 2. Pass | Passphrase bhi share nahi hoti. | focus: 1
step: 3. Host | Host key change ko admin se confirm karo. | focus: 2
:::

Log, screenshot, aur PR description se private key aur passphrase hatao. Public key theek hai. known_hosts ki ek line bhi host identify karti hai. Use zaroorat ke bina public mat karo. Agent forwarding, ssh -A, aapki local agent ko remote machine ko use karne deta hai. Convenient hai aur dangerous bhi, kyunki remote host aapki keys se aage connect kar sakta hai jab session khula ho. Is chapter mein -A ko default mat banao. ProxyJump ko prefer karo. Forwarding tab hi jab aap risk samajhte ho.

Is poore Git aur Linux course ka practical yahi hai. Objects se history, branch se review, files se permissions, process se signal, script se quotes, network se port, aur SSH se key. Har tool ka demo number fake hai. Kisi company ka server, key, ya process list yahan nahi hai. Aap apne laptop pe commands chala sakte ho. Production pe wahi commands soch kar chalte hain: pehle read, phir write, private cheez share nahi. Agle course Docker mein image aur container aayenge. SSH se container ke andar jaana tab seekhna jab image ka matlab clear ho.

## 5. Commands aur config

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Config
subtitle: Jaise IRCTC config file padhe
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
subtitle: Jaise IRCTC config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Empty passphrase sirf is demo ke liye hai taaki command sawal na pooche. Asli key pe passphrase rakho. Output mein fingerprint line alag ho sakti hai. Private file kabhi share mat karna.

```bash make-key.sh
mkdir -p "$HOME/demo-notes"
ssh-keygen -t ed25519 -C "you@example.com" -f "$HOME/demo-notes/demo_key" -N ""
ls -l "$HOME/demo-notes/demo_key" "$HOME/demo-notes/demo_key.pub"
```

Example output, CI mein nahi chalta:

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo-notes/demo_key
Your public key has been saved in /home/dev/demo-notes/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo-notes/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo-notes/demo_key.pub
```

Yeh file demo-notes mein banti hai. Yeh aapki asli ~/.ssh/config ko overwrite nahi karti. 203.0.113.10 documentation address hai, live host nahi.

```bash ssh-config-demo.sh
cat > "$HOME/demo-notes/ssh-config-demo" <<'EOF'
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/.ssh/id_ed25519
  Port 22
EOF
cat "$HOME/demo-notes/ssh-config-demo"
```

Example output, CI mein nahi chalta:

```output
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/.ssh/id_ed25519
  Port 22
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise IRCTC ek command chalaye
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
line: SSH logs me in with a key. The private key stays on my machine. | SSH mujhe key se login karta hai. Private key meri machine pe rehti hai.
line: I never paste a private key into a chat or a repository. | Main private key ko chat ya repository mein paste nahi karta.
line: If SSH says the key is unprotected, I chmod it to 600. | Agar SSH kahe key unprotected hai, to main use 600 kar deta hoon.
line: A changed host key is a stop sign until an admin confirms it. | Badli hui host key tab tak stop sign hai jab tak admin confirm na kare.
line: ProxyJump uses a bastion as a hop. My key does not sit on the bastion. | ProxyJump bastion ko hop banata hai. Meri key bastion pe nahi baithti.
line: I test the new key from a second session before I remove the old one. | Purani key hatane se pehle main nayi key ko doosre session se test karta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Session.** ssh user@host command hai. User na do to aapka local user name chala jaata hai, jo server pe exist kare yeh zaroori nahi. Hamesha user likho jab demo ho. Port badalna ho to ssh -p 2222 user@host. SCP aur dusre tools ka -P capital ho sakta hai. SSH ka chhota -p yaad rakho. Connection ke baad aapko remote shell milti hai. exit ya Ctrl-D session band karta hai. Jo command aap remote pe chalate ho, woh us machine ka process hai, aapke laptop ka nahi. ps wahan alag hoga.
- **2. Keys.** ssh-keygen -t ed25519 -C "you@example.com" -f demo_key -N "" ek pair banata hai. -C comment hai, email hona zaroori nahi. -f path hai. -N passphrase hai. Empty -N sirf demo ke liye hai. Command do files banati hai: demo_key aur demo_key.pub. pub ek line hoti hai jo ssh-ed25519 se shuru hoti hai. Wahi line server ki ~/.ssh/authorized_keys mein append hoti hai. Poori private file kabhi append nahi hoti. Agar aapne private file paste kar di, to use leak maano, key hatao, aur naya pair banao. Purani public key authorized_keys se delete karo.
- **3. Modes jo SSH maanta hai.** SSH private key ko tab ignore karta hai jab group ya other use padh sakein. Warning UNPROTECTED PRIVATE KEY FILE yahi hai. Fix chmod 600 key hai. Directory ~/.ssh ko 700 karo, taaki koi aur us folder ki listing ya files na khol sake. authorized_keys bhi 600 rakho. Home directory others ke liye writable nahi honi chahiye, warna koi aapka .ssh replace kar sakta hai. Yeh checks isliye hain kyunki loose permission key ko practically public bana deti hai. chmod ke baad naya ssh try karo. Purana error tab tak rahega jab tak mode tight na ho.
- **4. Jump host.** Kai networks mein app server ka private address laptop se seedha nahi khulta. Bastion, ya jump host, ek aisi machine hai jiska address aapke network se reachable hai. ssh -J bastion dev@10.0.0.8 pehle bastion se connect karta hai, phir uske through final host tak tunnel banata hai. ProxyJump config mein wahi kaam karta hai. Aap bastion pe bhi auth karte ho aur final host pe bhi. Final session ka encryption final host tak jaata hai. Bastion ko aapka private key mat do. Key aapke laptop pe rehti hai. Bastion sirf hop hai.

## Practice Questions

1. SSH default port kya hai aur use kaise badalte ho?

:::answer
**Jawab:** Default 22 hai. ssh ka flag chhota -p hai.

1. User@host mein user likhna demo mein safer hai.
2. scp ka port flag capital ho sakta hai.
3. Remote command us machine ka process hai.
4. exit session band karta hai.

**Edges:** 203.0.113.10 documentation address hai. Wahan real login expect mat karo.
:::

2. Host key badalne pe SSH kyun rukta hai?

:::answer
**Jawab:** Saved key aur aaj ki key alag hain. Woh doosri machine ya reinstall ho sakta hai.

1. Pehli baar key known_hosts mein save hoti hai.
2. Warning ko blindly delete se mat hatao.
3. Naya fingerprint admin se confirm karo.
4. Beech ka attacker bhi key badal sakta hai.

**Edges:** Demo address connect nahi hoga. Failure ko bhi samajhna useful hai.
:::

3. Private key aur public key kahan jaati hain?

:::answer
**Jawab:** Private key aapki machine pe rehti hai. Public key server ki authorized_keys mein ek line hoti hai.

1. ed25519 nayi key ke liye practical hai.
2. .pub file ssh-ed25519 se shuru hoti hai.
3. BEGIN line private file ki hai.
4. Leak ho to naya pair banao aur purani pub hatao.

**Edges:** Purani key hatane se pehle naya session test karo, warna aap lock ho jaate ho.
:::

4. SSH loose private key ko kyun ignore karta hai?

:::answer
**Jawab:** Agar group ya other key padh sakein, to woh practically public hai. chmod 600 fix hai.

1. ~/.ssh 700 hona chahiye.
2. authorized_keys bhi tight rakho.
3. Public .pub 644 ho sakti hai.
4. cp ke baad mode badal sakta hai.

**Edges:** umask 022 nayi file ko 644 banata hai. Private key pe woh galat hai.
:::

5. ProxyJump private key bastion pe kyun nahi rakhta?

:::answer
**Jawab:** Key laptop pe rehti hai. Bastion sirf hop hai. Final host tak encryption aapka client karta hai.

1. -J bastion user@final command hai.
2. Aap bastion aur final dono pe auth karte ho.
3. Pehle bastion alag se test karo.
4. -A agent forwarding default nahi hai.

**Edges:** 10.0.0.8 example private address hai, kisi company ka IP nahi.
:::

6. ssh -v kab chalaoge?

:::answer
**Jawab:** Jab login fail ho aur aap dekhna chahte ho kaun si key offer hui aur host key kya thi.

1. -v pehla debug level hai.
2. Private key ka content log mein nahi hona chahiye.
3. Verbose paste se pehle names hatao.
4. Permission denied (publickey) key accept nahi hone ka message hai.

**Edges:** Config mein specific Host blocks generic Host star se pehle aate hain.
:::

## Assignment

demo-notes mein ssh-keygen se ed25519 pair banao, passphrase demo ke liye empty rakh sakte ho, lekin note mein likho ki asli key pe passphrase honi chahiye. ls -l se private key 600 dikhao. chmod 644 karke ssh -i se us key ko use karne ki koshish ka warning padho, phir 600 wapas karo. Public line ko authorized_keys jaisi ek demo file mein rakho, private file kabhi nahi. 203.0.113.10 pe sach mein login mat karo. Config ka sample demo folder mein likho, apni ~/.ssh/config ko overwrite mat karo.

## Q&A

:::qa
SSH session shuru hote hi kya hota hai?
---
Client server ke port 22, ya -p wale port, pe connect karta hai. Server apni host key dikhata hai. Pehli baar aap use known_hosts mein save karte ho. Baad mein mismatch pe SSH rukta hai. Phir authentication hota hai, password ya key se. Uske baad remote shell milti hai.

User@host mein user likho. Remote command us server ka process hai. 203.0.113.10 documentation address hai, live company host nahi. Host key change ko admin se confirm karo, line delete karke aage mat badho.
:::

:::qa
Key authentication password se kaise alag hai?
---
Password server check karta hai. Key mein server ke paas sirf public key hoti hai, authorized_keys ki ek line. Private key laptop pe rehti hai aur client usse prove karta hai. Server ko private file nahi bhejni.

Passphrase key file ko encrypt karti hai. Woh account password nahi hai. ssh-agent use thodi der yaad rakhta hai. Private key leak ho to naya pair banao. .pub share ho sakti hai. BEGIN wali file kabhi share nahi hoti.
:::

:::qa
SSH permissions ko itna seriously kyun leta hai?
---
Agar group ya other private key padh lein, to koi bhi us account mein login kar sakta hai. SSH aisi key ko ignore karta hai aur UNPROTECTED PRIVATE KEY FILE kehta hai. Fix 600 hai. ~/.ssh 700 hai. authorized_keys tight honi chahiye. Home directory others ke liye writable nahi honi chahiye.

Public key 644 ho sakti hai. cp mode ko 644 kar sakta hai, isliye copy ke baad ls -l dekho. Yeh chmod wala chapter yahin apply hota hai.
:::

:::qa
authorized_keys mein kya hota hai aur kya nahi?
---
Sirf public key ki ek line, jo ssh-ed25519 se shuru hoti hai. Private file, BEGIN block, ya passphrase nahi. File us user ki home mein hoti hai jispe login karna hai. Galat user ki file login nahi banati.

Nayi key pehle add karo, doosre session se test karo, purana session khula rakho, phir purani line hatao. Ek hi key se apne aap ko lock mat karo. PasswordAuthentication server ki policy hai. Permission denied (publickey) ka matlab offer accept nahi hua.
:::

:::qa
ProxyJump kya karta hai?
---
Woh bastion ko hop banata hai jab final host ka private address seedha nahi khulta. ssh -J bastion user@final pehle bastion, phir tunnel. Aap dono pe auth karte ho. Private key bastion pe nahi jaati. Final encryption final host tak rehti hai.

Pehle bastion alag test karo, phir final, phir -J. 10.0.0.8 example hai. Agent forwarding -A remote ko aapki keys use karne deta hai. Use default mat banao.
:::

:::qa
SSH config ka Host aur HostName alag kyun hain?
---
Host woh short naam hai jo aap ssh ke baad type karte ho. HostName asli address hai. User, Port, aur IdentityFile usi block mein rehte hain. Specific blocks pehle aate hain, Host star baad mein, kyunki pehli match jeetti hai.

Sample file demo-notes mein likho. Asli ~/.ssh/config ko overwrite mat karo jab tak address sach na ho. ssh -v batata hai kaun si key offer hui. Us log ko share karne se pehle private cheezein hatao.
:::


---
title: "Network Commands"
slug: network-commands
section: git-devops
code: none
description: "Address aur port, ss se listening socket, curl ka HTTP status, aur ping ki seema."
tags: [linux, network, ss, curl]
---

## Introduction

Network pe do numbers matter karte hain: address aur port. Address batata hai kaun si machine, ya us machine ka kaun sa interface. Port us address pe kaun sa program sun raha hai. 127.0.0.1 loopback hai, sirf is machine ke andar. 0.0.0.0 listen karte waqt ka matlab hai saare local IPv4 interfaces. DNS naam ko address mein badalta hai. HTTP aksar 80 ya 443 use karta hai. Aapka app 8080 pe ho sakta hai. Is chapter mein ss, curl, aur ping hain. ss listening sockets dikhata hai. curl HTTP status dikhata hai. ping ICMP bhejta hai, HTTP port nahi.

curl ka exit code aur HTTP status alag hain. Bina --fail ke curl 404 page ko bhi success maan sakta hai, kyunki transfer poora ho gaya. HTTP 404 ka matlab server ne kaha path nahi hai. 200 ka matlab response bana. 500 ka matlab server fail hua. ping ka jawab na aana host down prove nahi karta, kyunki kai servers ICMP band karte hain. Port check ke liye curl ya ss use karo. Sample output example hai. example.com documentation domain hai. Yeh kisi company ka live latency number nahi hai.

## 1. Address aur port

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: Address aur port
subtitle: Jaise Uber Address aur port dikhaye
nodes: Name | Address | Port
captions: dns | host | app
pill: ok | focus
step: 1. Name | DNS naam ko address mein badalta hai. | focus: 0
step: 2. Address | Address interface ko chunta hai. | focus: 1
step: 3. Port | Port us address pe program chunta hai. | focus: 2
:::

### 1.1 Naam, address, port

:::steps
title: Naam, address, port
subtitle: Jaise Uber aur Naam, address, port
nodes: Name | Address | Port
captions: dns | host | app
pill: ok | focus
step: 1. Name | DNS naam ko address mein badalta hai. | focus: 0
step: 2. Address | Address interface ko chunta hai. | focus: 1
step: 3. Port | Port us address pe program chunta hai. | focus: 2
:::

Browser mein example.com/path likhne pe pehle naam resolve hota hai, phir us address ke port 443 pe connection jaata hai, phir path HTTP request mein jaata hai. Teen steps hain. Naam galat ho to aap server tak pahunchte hi nahi. Address galat ho to doosri machine. Port galat ho to sahi machine pe koi sun nahi raha, ya koi aur program sun raha hai. Isliye connection refused aur timeout alag hain. Refused ka matlab packet pahuncha aur us port pe koi listener nahi. Timeout ka matlab jawab hi nahi aaya, firewall ya rasta beech mein kha gaya.

127.0.0.1 hamesha local machine hai. Doosra laptop is address se aapka app nahi khol sakta. 0.0.0.0 ko browser mein destination mat samajhna. Listen address 0.0.0.0 ka matlab hai program har local IPv4 interface pe accept karega. :: IPv6 ka all-interfaces hai. localhost naam aksar 127.0.0.1 aur kabhi ::1 dono pe jaata hai. IPv4 aur IPv6 ko mix karne se aap sochte ho app band hai, jabki woh doosre protocol pe sun raha hai. ss dono dikha sakta hai. Pehle wahi chalao, phir guess karo.

### 1.2 Kaun si file nahi, kaun sa socket

:::steps
title: Kaun si file nahi, kaun sa socket
subtitle: Jaise Uber aur Kaun si file nahi, kaun sa socket
nodes: Listen | Estab | Local
captions: wait | open | bind
pill: ok | focus
step: 1. Listen | LISTEN ka matlab connection ka wait hai. | focus: 0
step: 2. Estab | ESTAB ka matlab connection khula hai. | focus: 1
step: 3. Local | Local address aur port bind hain. | focus: 2
:::

Socket network ka endpoint hai. Program bind karta hai, phir listen karta hai, phir accept karta hai. ss yeh state dikhata hai. LISTEN waiting hai. ESTAB established connection hai. Local Address:Port aapki side hai. Peer doosri side hai. Listen pe peer aksar 0.0.0.0:* hota hai, kyunki abhi koi client nahi. Recv-Q aur Send-Q queue hai. Interview mein queue ke exact kernel formula ki zaroorat nahi. Itna kaafi hai ki LISTEN aur ESTAB alag hain, aur port local address ke saath milkar socket banata hai.

Ek port pe ek listener hota hai us address ke liye. Doosra program same 127.0.0.1:8080 pe bind kare to address already in use aata hai. Doosra interface ya doosra port theek hai. Isliye 8080 busy ho to aap 8081 choose kar sakte ho, ya purana process band karte ho. Process chapter ka kill yahan kaam aata hai, lekin pehle ss se PID confirm karo. Bina PID ke port ko free karne ki koshish mat karo. Galat process band ho sakta hai. Sample PID 4242 phir se tutorial hai.

## 2. ss

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: ss
subtitle: Jaise Uber ss dikhaye
nodes: Listen | Numeric | Tcp
captions: -l | -n | -t
pill: ok | focus
step: 1. Listen | -l sirf listening sockets dikhata hai. | focus: 0
step: 2. Numeric | -n naam resolve nahi karta. | focus: 1
step: 3. Tcp | -t TCP dikhata hai aur -p process. | focus: 2
:::

### 2.1 Flags

:::steps
title: Flags
subtitle: Jaise Uber aur Flags
nodes: Listen | Numeric | Tcp
captions: -l | -n | -t
pill: ok | focus
step: 1. Listen | -l sirf listening sockets dikhata hai. | focus: 0
step: 2. Numeric | -n naam resolve nahi karta. | focus: 1
step: 3. Tcp | -t TCP dikhata hai aur -p process. | focus: 2
:::

ss -lntp roz ka command hai. -l listening. -n numeric, taaki DNS delay na ho. -t TCP. -p process name, jo aksar extra permission maangta hai. Bina permission ke socket dikhta hai aur process column khali reh sakta hai. UDP ke liye -u lagao, -t ki jagah ya saath. netstat purana command hai. Naye Linux pe ss seekho. netstat ho to bhi idea same hai: kaun sa port listen kar raha hai. Output ka exact spacing version pe badal sakta hai. State aur Local Address:Port columns yaad rakho.

ss -s summary deta hai, kitne TCP connections hain. Woh count ek moment ka hai, traffic ka business metric nahi. ss dst ya src filters se aap ek port tak simat sakte ho, jaise ss -lnt sport = :8080. Syntax thoda alag lagta hai. Pehle bina filter ke list dekho. Phir ek port. Established connections dekhni hon to -l hata do, warna aap sirf listeners dekhoge aur sochoge ki koi client nahi. Yeh chhoti galti debug mein aksar hoti hai.

### 2.2 Process se port

:::steps
title: Process se port
subtitle: Jaise Uber aur Process se port
nodes: Pid | Cmd | Stop
captions: ss | ps | term
pill: ok | focus
step: 1. Pid | ss -p PID ko socket se jodta hai. | focus: 0
step: 2. Cmd | ps us PID ka CMD confirm karta hai. | focus: 1
step: 3. Stop | Band karna ho to pehle SIGTERM. | focus: 2
:::

Port busy ho to ss -lntp se process nikalo. Phir ps -p PID -o pid,user,cmd se confirm karo ki yeh wahi demo hai. Phir kill -15. Phir ss dobara. Port gayab hona chahiye. Agar process gayab hai aur port ab bhi hai, to koi aur process ne use le liya, ya aap galat address dekh rahe ho. IPv6 alag line ho sakti hai. Sirf 127.0.0.1 wali line hatane se :: wali line reh sakti hai. Dono lines padho. Yahi reason hai ki numeric output useful hai. Naam localhost dono ko chhupa sakta hai.

lsof -i :8080 bhi port ka process dikha sakta hai, jahan lsof installed ho. ss kaafi hai is course ke liye. Dono ko root ke bina adhura dikh sakta hai. Permission denied ko mystery mat banao. Woh keh raha hai process column aapke user ko nahi dikhega. Socket phir bhi list ho sakta hai. Interview mein bolo: pehle ss se state aur port, phir ps se command, phir signal. Company ke production port numbers yahan invent nahi karne. 8080 demo hai.

## 3. curl

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: curl
subtitle: Jaise Uber curl dikhaye
nodes: Transfer | Http | Fail
captions: exit | code | flag
pill: ok | focus
step: 1. Transfer | curl ka exit transfer ke baare mein hai. | focus: 0
step: 2. Http | HTTP status body se pehle ka code hai. | focus: 1
step: 3. Fail | --fail 400 aur upar pe curl ko fail karta hai. | focus: 2
:::

### 3.1 Status alag hai exit se

:::steps
title: Status alag hai exit se
subtitle: Jaise Uber aur Status alag hai exit se
nodes: Transfer | Http | Fail
captions: exit | code | flag
pill: ok | focus
step: 1. Transfer | curl ka exit transfer ke baare mein hai. | focus: 0
step: 2. Http | HTTP status body se pehle ka code hai. | focus: 1
step: 3. Fail | --fail 400 aur upar pe curl ko fail karta hai. | focus: 2
:::

curl URL ka response lata hai. -s silent hai, progress bar nahi. -S silent mein bhi errors dikhata hai. -o /dev/null body ko phenk deta hai. -w "%{http_code}" sirf status number print karwata hai. Isse aap 200, 404, ya 500 dekhte ho bina HTML ke. Bina --fail ke exit code 0 ho sakta hai jab server ne 404 bheja, kyunki bytes aa gaye. --fail ya -f pe curl HTTP 400 aur upar ko apni failure maanta hai aur exit 22 deta hai. Script mein set -e tabhi HTTP error pe rukega jab -f ho. Yeh bahut common interview point hai.

-I ya --head sirf headers maangta hai. Kabhi server HEAD support nahi karta aur 405 deta hai. Tab normal GET use karo. -v verbose hai, request aur TLS detail dikhata hai. Debug ke liye useful hai, production log mein mat chhodna, kyunki headers mein token ho sakta hai. -L redirects follow karta hai. Bina -L ke aap 301 ya 302 pe ruk jaate ho aur sochte ho server khali hai. Location header asli URL batata hai. Sample example.com ko follow karne ki zaroorat nahi. Status code ka matlab yaad rakho.

### 3.2 Local app ko kaise poochte hain

:::steps
title: Local app ko kaise poochte hain
subtitle: Jaise Uber aur Local app ko kaise poochte hain
nodes: Local | Path | Down
captions: loop | url | refused
pill: ok | focus
step: 1. Local | 127.0.0.1:8080 local listener hai. | focus: 0
step: 2. Path | Path URL ka hissa hai, port nahi. | focus: 1
step: 3. Down | Connection refused ka matlab listener nahi. | focus: 2
:::

curl -sS -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8080/health local health ko poochta hai. Agar connection refused aaye, to us port pe koi sun nahi raha. Pehle ss -lnt. Agar timeout aaye, to aap galat address pe ho, jaise doosri machine ka private IP apne laptop se. 127.0.0.1 kabhi remote nahi hota. Health path 200 de sakta hai jab app up ho, aur 500 jab dependency fail ho. Status ko business success mat samajhna. Woh sirf is URL ka HTTP code hai. App khud decide karti hai ki 200 kab dena hai.

HTTPS local pe certificate error de sakta hai. curl default mein verify karta hai. -k insecure hai, certificate check band karta hai. Use sirf apne local demo pe, kabhi company API pe habit mat banao. Sahi fix certificate ko trust karna hai, check hatana nahi. Is chapter mein HTTP example kaafi hai. TLS ka detail baad ke security topics mein aata hai. Yahan itna jaano ki https:// port 443 assume karta hai jab tak aap :8443 na likho. http:// 80 assume karta hai. Explicit port URL mein colon ke baad aata hai.

## 4. ping ki seema

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: ping ki seema
subtitle: Jaise Uber ping ki seema dikhaye
nodes: Send | Reply | Block
captions: echo | alive | silent
pill: ok | focus
step: 1. Send | ping ICMP echo request bhejta hai. | focus: 0
step: 2. Reply | Jawab ka matlab host ne ICMP accept kiya. | focus: 1
step: 3. Block | Koi jawab nahi, host down prove nahi karta. | focus: 2
:::

### 4.1 ICMP echo

:::steps
title: ICMP echo
subtitle: Jaise Uber aur ICMP echo
nodes: Send | Reply | Block
captions: echo | alive | silent
pill: ok | focus
step: 1. Send | ping ICMP echo request bhejta hai. | focus: 0
step: 2. Reply | Jawab ka matlab host ne ICMP accept kiya. | focus: 1
step: 3. Block | Koi jawab nahi, host down prove nahi karta. | focus: 2
:::

ping -c 2 example.com do packets bhejta hai aur ruk jaata hai. Bina -c ke ping chalta rehta hai, Ctrl-C se ruko. Output mein address, sequence, ttl, aur time dikhta hai. Time us packet ki RTT hai, aapke users ka average nahi. TTL routing ka hint hai, is course ka focus nahi. Packet loss 0% is demo mein ho sakta hai aur aapke network pe nahi. Example output ko measurement mat kehna. Woh shape dikhane ke liye hai. Asli run aap khud karo aur apne numbers alag expect karo.

Kai production hosts ICMP block karte hain aur phir bhi HTTPS serve karte hain. Ping fail, curl 200, dono ek saath ho sakte hain. Ulta bhi: ping pass aur port band. Isliye health check ping nahi hota. Health check us port aur path pe hota hai jahan app sunti hai. traceroute ya tracepath beech ke hops dikhata hai. Use naam tak jaan lo. Har hop ka samajhna is chapter se bahar hai. Interview mein teen tools ka kaam alag bolo: ss local sockets, curl HTTP, ping ICMP.

### 4.2 Debug ka order

:::steps
title: Debug ka order
subtitle: Jaise Uber aur Debug ka order
nodes: Local | Http | Icmp
captions: ss | curl | ping
pill: ok | focus
step: 1. Local | Pehle local port ss se dekho. | focus: 0
step: 2. Http | Phir us URL pe curl chalao. | focus: 1
step: 3. Icmp | Ping aakhri hint hai, faisla nahi. | focus: 2
:::

App local hai aur browser fail ho raha hai. Pehle ss -lnt se dekho 8080 listen kar raha hai ya nahi, aur kis address pe. Sirf 127.0.0.1 pe hai to doosri machine se nahi khulega. Phir curl se status lo. 200 hai to network theek hai aur problem browser ya path mein hai. 500 hai to app chal rahi hai aur request fail ho rahi hai. Connection refused hai to process hi nahi sun raha. Timeout hai to rasta ya firewall. Ping ko is list mein step four rakho, step one nahi.

DNS alag fail ho sakta hai. curl: (6) Could not resolve host ka matlab naam address mein nahi badla. Ping bhi usi naam pe fail hoga. Tab /etc/resolv.conf ya company DNS ki jagah, apne demo mein, getent hosts example.com try kar sakte ho. getent resolver use karta hai. nslookup ya dig bhi hain. Ek tool kaafi hai. Agar getent address deta hai aur curl nahi, to problem naam ki nahi, port ya HTTP ki hai. Tools ko stack ki layer se yaad karo, ek bag of commands ki tarah nahi.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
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
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Output ka shape example hai. Process column bina permission ke khali ho sakta hai. 8080 aur PID 4242 demo hain.

```bash who-listens.sh
ss -lntp
```

Example output, CI mein nahi chalta:

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

example.com documentation domain hai. -w sirf HTTP code print karta hai. Bina --fail ke exit code 0 ho sakta hai chahe code 404 ho. Yeh live measurement nahi hai.

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

Example output, CI mein nahi chalta:

```output
200
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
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
line: An address picks the machine. A port picks the program. | Address machine chunta hai. Port program chunta hai.
line: 127.0.0.1 is only this machine. It is not a remote address. | 127.0.0.1 sirf is machine ka hai. Woh remote address nahi hai.
line: ss shows who is listening. I read the address and the port. | ss dikhata hai kaun sun raha hai. Main address aur port padhta hoon.
line: curl can exit zero on a 404 unless I pass fail. | curl 404 pe bhi zero exit kar sakta hai jab tak main fail na doon.
line: Ping checks ICMP. It does not prove the HTTP port is open. | Ping ICMP check karta hai. Woh HTTP port open hone ka proof nahi hai.
line: Connection refused means no listener. Timeout means no answer. | Connection refused ka matlab listener nahi. Timeout ka matlab jawab nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Address aur port.** Browser mein example.com/path likhne pe pehle naam resolve hota hai, phir us address ke port 443 pe connection jaata hai, phir path HTTP request mein jaata hai. Teen steps hain. Naam galat ho to aap server tak pahunchte hi nahi. Address galat ho to doosri machine. Port galat ho to sahi machine pe koi sun nahi raha, ya koi aur program sun raha hai. Isliye connection refused aur timeout alag hain. Refused ka matlab packet pahuncha aur us port pe koi listener nahi. Timeout ka matlab jawab hi nahi aaya, firewall ya rasta beech mein kha gaya.
- **2. ss.** ss -lntp roz ka command hai. -l listening. -n numeric, taaki DNS delay na ho. -t TCP. -p process name, jo aksar extra permission maangta hai. Bina permission ke socket dikhta hai aur process column khali reh sakta hai. UDP ke liye -u lagao, -t ki jagah ya saath. netstat purana command hai. Naye Linux pe ss seekho. netstat ho to bhi idea same hai: kaun sa port listen kar raha hai. Output ka exact spacing version pe badal sakta hai. State aur Local Address:Port columns yaad rakho.
- **3. curl.** curl URL ka response lata hai. -s silent hai, progress bar nahi. -S silent mein bhi errors dikhata hai. -o /dev/null body ko phenk deta hai. -w "%{http_code}" sirf status number print karwata hai. Isse aap 200, 404, ya 500 dekhte ho bina HTML ke. Bina --fail ke exit code 0 ho sakta hai jab server ne 404 bheja, kyunki bytes aa gaye. --fail ya -f pe curl HTTP 400 aur upar ko apni failure maanta hai aur exit 22 deta hai. Script mein set -e tabhi HTTP error pe rukega jab -f ho. Yeh bahut common interview point hai.
- **4. ping ki seema.** ping -c 2 example.com do packets bhejta hai aur ruk jaata hai. Bina -c ke ping chalta rehta hai, Ctrl-C se ruko. Output mein address, sequence, ttl, aur time dikhta hai. Time us packet ki RTT hai, aapke users ka average nahi. TTL routing ka hint hai, is course ka focus nahi. Packet loss 0% is demo mein ho sakta hai aur aapke network pe nahi. Example output ko measurement mat kehna. Woh shape dikhane ke liye hai. Asli run aap khud karo aur apne numbers alag expect karo.

## Practice Questions

1. 127.0.0.1 aur 0.0.0.0 mein kya farq hai?

:::answer
**Jawab:** 127.0.0.1 sirf is machine ke andar hai. Listen pe 0.0.0.0 saare local IPv4 interfaces hai.

1. Doosra laptop loopback se aapka app nahi khol sakta.
2. 0.0.0.0 ko browser destination mat banao.
3. :: IPv6 all-interfaces hai.
4. localhost kabhi sirf ek protocol hota hai.

**Edges:** ss dono lines dikha sakta hai. Ek line dekh kar yeh mat samajhna ki port band hai.
:::

2. Connection refused aur timeout alag kyun hain?

:::answer
**Jawab:** Refused ka matlab packet pahuncha aur listener nahi tha. Timeout ka matlab jawab nahi aaya.

1. Refused pe ss se port check karo.
2. Timeout pe address ya rasta galat ho sakta hai.
3. Firewall timeout jaisa dikh sakta hai.
4. Ping is sawal ka jawab nahi hai.

**Edges:** Address already in use ka matlab koi aur usi address aur port pe sun raha hai.
:::

3. ss -lntp ke flags kya hain?

:::answer
**Jawab:** -l listening, -n numeric, -t TCP, -p process.

1. Process column permission maang sakta hai.
2. UDP ke liye -u hai.
3. -l hataoge to established bhi dikhega.
4. netstat purana hai, idea same hai.

**Edges:** ss -s ka count ek moment hai, traffic metric nahi.
:::

4. curl 404 pe exit 0 kyun de sakta hai?

:::answer
**Jawab:** Bina --fail ke exit transfer ka hai. 404 page ke bytes aa gaye to transfer success hai.

1. -w http_code status number dikhata hai.
2. -f ya --fail 400 aur upar pe exit 22 deta hai.
3. set -e tabhi rukta hai jab curl khud fail ho.
4. -o /dev/null body chhupata hai.

**Edges:** -L ke bina 301 pe aap ruk jaate ho. Location header agli URL hai.
:::

5. Ping pass hone se HTTP up kyun nahi maanna chahiye?

:::answer
**Jawab:** Ping ICMP check karta hai. HTTP alag port pe hota hai. Dono alag fail ho sakte hain.

1. ICMP block hone pe ping fail aur curl 200 ho sakta hai.
2. Ping pass aur port band bhi ho sakta hai.
3. Health check us path pe hota hai jahan app sunti hai.
4. -c 2 ping ko do packets pe rokta hai.

**Edges:** Example output ka time aapka measurement nahi hai. Apna ping alag number dega.
:::

6. Local app debug ka pehla command kya hai?

:::answer
**Jawab:** ss -lnt, taaki pata chale port kis address pe listen kar raha hai.

1. Sirf loopback ho to door se nahi khulega.
2. Phir curl se HTTP code lo.
3. 200 aur 500 alag problems hain.
4. Ping ko aakhri hint rakho.

**Edges:** Could not resolve host DNS ki problem hai. getent hosts naam check karta hai.
:::

## Assignment

Apni machine pe ss -lnt chalao aur ek listening port likho: address, port, aur state. Agar koi local app na ho to sirf output ka shape note karo. Phir curl se https://example.com ka HTTP code -w se nikalo, -f ke bina aur -f ke saath, aur exit code $? turant save karke likho. Ping -c 2 example.com chalao aur ek line mein likho ki yeh HTTP health kyun nahi hai. Kisi company host ko scan mat karna. Sirf example.com ya apna localhost.

## Q&A

:::qa
Address aur port ko alag kaise samjhaoge?
---
Address machine ya interface chunta hai. Port us address pe program chunta hai. DNS naam ko address banata hai. 127.0.0.1 sirf local hai. Listen pe 0.0.0.0 saare IPv4 interfaces hain. URL ka path port nahi hai. Woh request ka hissa hai.

Connection refused listener ki kami hai. Timeout jawab ki kami hai. Address already in use ka matlab wahi bind pehle se hai. Browser fail ho to pehle ss, phir curl. Ping ko ICMP tak rakho.
:::

:::qa
ss -lntp kya dikhata hai?
---
Listening TCP sockets, numeric addresses, aur agar permission ho to process. LISTEN wait hai. ESTAB khula connection hai, jo -l ki wajah se is command mein nahi aata. Local address aur port aapki bind hai.

Process column khali ho sakta hai bina extra permission ke. netstat purana cousin hai. UDP ke liye -u hai. -l hataoge to clients bhi dikhenge. Count ko company metric mat banana. 8080 demo port hai.
:::

:::qa
curl ka exit code HTTP status kyun nahi hota?
---
Exit batata hai transfer hua ya nahi. Server 404 page bhej de to bytes aa gaye, exit 0 ho sakta hai. Status -w http_code se dikhta hai. --fail 400 aur usse upar ko curl ki apni failure banata hai, exit 22. set -e wahi tab pakadta hai.

-I sirf headers hai. -L redirect follow karta hai. -v token chhupa sakta hai, use log mein mat chhodna. -k certificate check band karta hai. Use local demo tak rakho.
:::

:::qa
Ping se service health kyun nahi maante?
---
Ping ICMP echo hai. Service TCP port aur HTTP path hai. Host ICMP block karke bhi 200 de sakta hai. Ping pass hote hue port band ho sakta hai. Health check curl us URL pe hota hai jahan app sunti hai.

-c count limit karta hai. Time ek packet ki RTT hai, user average nahi. Example output shape hai, aapka measurement nahi. traceroute beech ke hops dikhata hai. Use naam se jaano.
:::

:::qa
Localhost pe app door se kyun nahi khulti?
---
Agar ss sirf 127.0.0.1:8080 dikhata hai, to listener loopback pe hai. Doosri machine us address tak nahi pahunch sakti. Program ko 0.0.0.0 ya us machine ke real interface pe bind karna padta hai, aur firewall ko port allow karna padta hai.

Yeh config change hai, ping se nahi hota. Pehle ss se address confirm karo. Phir usi machine pe curl 127.0.0.1 se 200 dekho. Phir door se try karo. Timeout door se aaye to firewall ya bind address dono suspect hain.
:::

:::qa
DNS fail ko port fail se kaise alag karte ho?
---
curl Could not resolve host kahe to naam address nahi bana. getent hosts ya dig se resolver check karo. Agar address mil jaaye aur curl connection refused de, to DNS theek hai aur listener nahi hai. Timeout ho to rasta ya firewall.

Ping bhi naam use karta hai, isliye DNS fail pe ping bhi fail hoga. Use HTTP ka proof mat banana. Layer yaad rakho: naam, phir address, phir port, phir HTTP status.
:::


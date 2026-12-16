---
title: "Network Commands"
slug: network-commands
section: git-devops
description: "Address machine chunta hai, port program chunta hai, ss listener dikhata hai, aur curl ka HTTP status exit code se alag hai."
tags: ["linux", "network", "ss", "curl"]
code: none
template: concept
---

## Why it matters

App band lage aur asal mein galat port ya galat address ho, to aap process ko kill kar doge jo theek chal raha tha. Ping pass hone se HTTP port open prove nahi hota. Interviewer connection refused aur timeout, aur curl ke exit code aur HTTP status ka farq poochta hai. Asli job mein local health `127.0.0.1` pe sunti hai aur doosri machine se wahi address nahi khulta. Yeh chapter woh do numbers aur teen tools hain.

## Definition

Network pe do numbers matter karte hain. Address batata hai kaun si machine, ya us machine ka kaun sa interface. Port us address pe kaun sa program sun raha hai. Dono mil kar socket banate hain. `127.0.0.1` loopback hai, sirf is machine ke andar. Listen address `0.0.0.0` ka matlab hai saare local IPv4 interfaces. DNS naam ko address mein badalta hai.

Chhota example: `http://127.0.0.1:8080/health` isi machine ke port `8080` pe path `/health` maangta hai. Doosra laptop `127.0.0.1` se aapka app nahi khol sakta. Woh uska apna loopback hai.

## How it works

### Address, port, aur error ka matlab

Browser mein naam likhne pe pehle naam resolve hota hai, phir us address ke port pe connection jaata hai, phir path request mein jaata hai. Teen steps hain. Naam galat ho to aap server tak pahunchte hi nahi. Address galat ho to doosri machine. Port galat ho to sahi machine pe koi sun nahi raha, ya koi aur program sun raha hai. Connection refused ka matlab packet pahuncha aur us port pe listener nahi. Timeout ka matlab jawab hi nahi aaya. Firewall ya rasta beech mein kha gaya. Dono errors alag hain.

`localhost` aksar `127.0.0.1` aur kabhi `::1` dono pe jaata hai. `::` IPv6 ka all-interfaces hai. Sirf IPv4 line dekh kar yeh mat maan lena ki app band hai. Program doosre protocol pe sun raha ho sakta hai. Ek port pe ek listener hota hai us address ke liye. Doosra program same `127.0.0.1:8080` pe bind kare to address already in use aata hai. Doosra port theek hai, ya purana process band karo. Pehle PID confirm karo. `8080` aur `4242` demo hain, kisi company ka live port nahi.

Socket endpoint hai. Program bind karta hai, listen karta hai, phir accept. LISTEN waiting hai. ESTAB established connection hai. Listen pe peer aksar `0.0.0.0:*` hota hai, kyunki abhi client nahi. Recv-Q aur Send-Q queue hain. Interview mein kernel formula zaroori nahi. LISTEN aur ESTAB alag hain, itna kaafi hai.

### ss aur process

`ss -lntp` roz ka command hai. `-l` listening. `-n` numeric, taaki DNS delay na ho. `-t` TCP. `-p` process, jo aksar extra permission maangta hai. Bina permission ke socket dikhta hai aur process column khali reh sakta hai. UDP ke liye `-u`. `netstat` purana command hai. Naye Linux pe `ss` seekho. State aur Local Address:Port yaad rakho. Spacing version pe badal sakti hai.

`ss -lnt sport = :8080` ek port tak simat sakta hai. Pehle bina filter ke list dekho. Established connections dekhni hon to `-l` hatao, warna sirf listeners dikhenge aur aap sochoge koi client nahi. Port busy ho to `ss -lntp` se process nikalo, `ps -p` se CMD confirm karo, phir `kill -15`. Phir `ss` dobara. IPv6 alag line ho sakti hai. Sirf `127.0.0.1` wali line hatane se `::` wali line reh sakti hai. `lsof -i :8080` bhi process dikha sakta hai jahan tool ho. Permission denied ko mystery mat banao. Woh process column chhupa raha hai.

### curl, ping, aur debug ka order

`curl` body lata hai. `-s` progress band karta hai. `-S` errors dikhata hai. `-o /dev/null` body phenkta hai. `-w "%{http_code}"` status number print karwata hai. Bina `--fail` ke exit code `0` ho sakta hai jab server ne `404` bheja, kyunki bytes aa gaye. `--fail` HTTP 400 aur upar ko apni failure maanta hai aur exit `22` deta hai. Script mein `set -e` HTTP error pe tabhi rukega jab `-f` ho. `200` response bana. `404` path nahi. `500` server fail hua. Yeh business success nahi, is URL ka code hai.

`-I` sirf headers maangta hai. Server HEAD na support kare to `405` aa sakta hai. `-L` redirects follow karta hai. Bina `-L` ke aap `301` pe ruk jaate ho. `-v` request dikhata hai. Headers mein token ho sakta hai, isliye verbose log share mat karo. `http://` port `80` assume karta hai. `https://` port `443`. Explicit port colon ke baad aata hai. Local HTTPS certificate error de sakta hai. `-k` check band karta hai. Use sirf apne demo pe, habit mat banao.

`ping -c 2 example.com` do ICMP packets bhejta hai. Bina `-c` ke ping chalta rehta hai. Time us packet ki RTT hai, users ka average nahi. Kai hosts ICMP band karte hain aur phir bhi HTTPS serve karte hain. Ping fail aur curl `200` ek saath ho sakte hain. Ulta bhi: ping pass aur port band. Health check us port aur path pe hota hai jahan app sunti hai. `example.com` documentation domain hai.

Debug ka order yeh rakho. `ss -lnt` se dekho port kis address pe listen kar raha hai. Sirf `127.0.0.1` ho to doosri machine se nahi khulega. Phir curl se status lo. `200` ho to network us URL tak theek hai. `500` ho to app chal rahi hai aur request fail ho rahi hai. Connection refused ho to listener nahi. Timeout ho to rasta ya firewall. Ping is list mein aakhri hai. `curl: (6) Could not resolve host` naam ki failure hai. `getent hosts example.com` resolver use karta hai. Address mile aur curl fail ho to problem port ya HTTP ki hai, naam ki nahi.

| | `ss` | `curl` | `ping` |
| --- | --- | --- | --- |
| Kya hai | Local sockets ki list | HTTP request aur status | ICMP echo |
| Syntax | `ss -lntp` | `curl -sS -o /dev/null -w "%{http_code}" URL` | `ping -c 2 example.com` |
| Kab use karo | Kaun sa port sun raha hai | Is URL ka code kya hai | Packet jawab deta hai ya nahi |
| Speed ya memory | Snapshot, DNS `-n` se rukta hai | Body `-o /dev/null` se phenki ja sakti hai | Do packets, port prove nahi |
| Common pitfall | `-l` ke saath clients gayab | Bina `--fail` ke `404` pe exit `0` | ICMP band hone ko host down maan lena |

Port aur HTTP ke liye `ss` phir `curl` choose karo, ping ko aakhri rakho, kyunki ping sirf ICMP dekhta hai aur listener ya status code nahi dikhata.

## Example

Output ka shape example hai. Process column bina permission ke khali ho sakta hai. Neeche ka text example output hai, live server nahi.

```bash who-listens.sh
ss -lntp
```

Neeche ka text example output hai, live server nahi.

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

`example.com` documentation domain hai. `-w` sirf HTTP code print karta hai. Neeche ka text example output hai, live server nahi.

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

Neeche ka text example output hai, live server nahi.

```output
200
```

Pehli line `127.0.0.1:8080` pe listener dikhati hai, PID `4242` ke saath. Doosri line `200` hai. Bina `--fail` ke exit code `0` ho sakta hai chahe code `404` ho. Yeh live measurement nahi hai.

Khud try karo. Connection refused timeout se kaise alag hai, aur curl `404` pe exit `0` kab deta hai?

:::answer
Refused ka matlab us port pe listener nahi. Timeout ka matlab jawab nahi aaya. Bina `--fail` ke curl transfer complete hone pe `0` deta hai, chahe HTTP status `404` ho. `-f` use `22` banata hai.
:::

## Common mistakes

- `127.0.0.1` ko remote address samajhna. Woh sirf is machine ka loopback hai.
- `0.0.0.0` ko browser ka destination banana. Woh listen ka all-interfaces hai.
- `ss -l` dekh kar yeh maan lena ki koi client nahi. `-l` sirf listeners dikhata hai.
- `curl` ke exit `0` ko HTTP `200` samajhna. Bina `--fail` ke `404` bhi `0` ho sakta hai.
- Ping ko health check banana. ICMP band hone pe bhi port `443` khula ho sakta hai.

## Summary

- **Numbers.** Address machine chunta hai. Port program chunta hai. Dono mil kar socket hain.
- **Errors.** Refused ka matlab listener nahi. Timeout ka matlab jawab nahi. DNS alag failure hai.
- **ss.** `-lntp` listeners, numbers, TCP, aur process dikhata hai. `-l` clients chhupa deta hai.
- **curl.** HTTP code `-w` se aata hai. `--fail` `400` aur upar ko exit failure banata hai.
- **ping.** ICMP echo hai. Port open hone ka proof nahi. Debug mein yeh aakhri step hai.

Agle chapter SSH mein aap key, file mode, aur jump host padhoge.

## Practice

1. App sirf `127.0.0.1:8080` pe listen kare to doosri machine se kyun nahi khulti?

:::answer
`127.0.0.1` loopback hai. Packet is machine se bahar nahi jaata. Doosra laptop apna loopback dekhta hai, aapka nahi. Doosri machine se khulna ho to program us interface pe listen kare jo bahar se pahunch sake, `0.0.0.0` ya us machine ka address. Pehle `ss -lnt` se address padho.
:::

2. `curl` ne `404` print kiya aur script `set -e` pe nahi ruki. Kyun?

:::answer
Bina `--fail` ke curl transfer complete hone ko success maanta hai. HTTP `404` body ke saath aa sakta hai, isliye exit code `0` rehta hai. `set -e` `0` pe nahi rukta. `-f` ya `--fail` status `400` aur upar ko exit `22` banata hai. Tab strict mode script rokta hai.
:::

## Interview Q&A

:::qa
Address aur port alag kya karte hain?
---
Address machine ya interface chunta hai. Port us address pe program chunta hai. `127.0.0.1` sirf is machine ka loopback hai. Listen pe `0.0.0.0` saare local IPv4 interfaces ka matlab hai, browser ka destination nahi. Connection refused ka matlab us port pe listener nahi. Timeout ka matlab jawab nahi aaya. DNS fail ho to aap address tak pahunchte hi nahi. Ek port pe us address ka ek listener hota hai.
:::

:::qa
`ss -lntp` ke flags kya kehte hain?
---
`-l` sirf listening sockets dikhata hai. `-n` numbers rakhta hai, taaki DNS rukawat na ho. `-t` TCP hai. `-p` process ka naam maangta hai, aur bina permission ke column khali reh sakta hai. Established clients dekhne hon to `-l` hatao. IPv4 aur IPv6 alag lines ho sakti hain. Sirf `127.0.0.1` wali line hatane se `::` wali line reh sakti hai. Port busy ho to pehle PID aur CMD confirm karo, phir signal.
:::

:::qa
curl ka exit code HTTP status se alag kyun hai?
---
Bina `--fail` ke curl success maanta hai jab bytes aa jaayen, chahe server ne `404` ya `500` bheja ho. `-w "%{http_code}"` status number print karwata hai. `--fail` HTTP `400` aur upar ko exit `22` banata hai. Tab `set -e` script rokta hai. `200` ka matlab response bana, business success nahi. `-L` ke bina aap redirect pe ruk jaate ho. `-k` certificate check band karta hai, aur use habit nahi banana.
:::

:::qa
Ping health check kyun nahi hai?
---
Ping ICMP echo bhejta hai. Kai hosts ICMP band karte hain aur HTTPS phir bhi serve karte hain. Ping fail aur curl `200` ek saath ho sakte hain. Ping pass aur port band bhi ho sakta hai. Health check us port aur path pe hota hai jahan app sunti hai. Debug pehle `ss` se address aur port dekhta hai, phir curl se status, aur ping ko aakhri rakhta hai. `example.com` documentation domain hai, live measurement nahi.
:::

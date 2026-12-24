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

Kabhi-kabhi sirf port ya listen address galat hone par app band lagti hai, aur log bina soche chalte hue process ko kill kar dete hain. Isi tarah `ping` pass hone se yeh sabit nahi hota ki HTTP port khula hai. Interviews mein connection refused aur timeout ka farq, aur `curl` ke exit code aur HTTP status ka farq poocha jaata hai. Asli kaam mein aksar health endpoint `127.0.0.1` par chalta hai isliye local machine par khulta hai par doosri machine se nahi—yeh chapter unhi do numbers aur teen tools ko samjhata hai.

## Definition

Network par do numbers sabse zaroori hain: *address* batata hai kaun si machine ya interface, aur *port* batata hai ki us address par kaun sa program sun raha hai—dono mil kar ek socket banate hain. `127.0.0.1` loopback hai (sirf isi machine ke andar), `0.0.0.0` saare local IPv4 interfaces par listen karta hai, aur DNS naam ko IP address mein badalta hai.

Chhote example se samjhein: `http://127.0.0.1:8080/health` isi machine ke port `8080` par `/health` maangta hai, jabki doosra laptop `127.0.0.1` se aapka app nahi khol sakta kyunki woh uska apna loopback hai.

## How it works

### Address, port, aur error ka matlab

Browser mein URL dene par teen steps hote hain: DNS naam resolve karta hai, TCP us IP ke port se judta hai, aur HTTP path bhejta hai. Naam galat ho to DNS fail hota hai, IP galat ho to doosri machine milti hai, aur port galat ho to koi listener nahi milta. *Connection refused* ka matlab hai ki packet machine tak pahuncha par us port par koi sun nahi raha, jabki *timeout* ka matlab hai ki koi jawab hi wapas nahi aaya—aksar firewall ya network path ki wajah se.

`localhost` aksar `127.0.0.1` aur IPv6 `::1` dono par jaata hai (`::` saare IPv6 interfaces hain), isliye sirf IPv4 dekh kar app ko band na maanein. Ek address aur port par ek waqt mein ek hi listener baith sakta hai; doosra program bind kare to "address already in use" aata hai, isliye purane PID ko confirm kar ke hi band karein (`8080` aur `4242` yahan demo ports hain).

Socket bind, listen, aur accept se guzarta hai: `LISTEN` ka matlab hai connection ka wait karna (peer `0.0.0.0:*`), aur `ESTAB` ka matlab hai active connection.

### ss aur process

`ss -lntp` roz kaam aane wali command hai: `-l` listening sockets dikhata hai, `-n` DNS delay rokta hai, `-t` TCP dikhata hai, aur `-p` process dikhata hai (jiske liye kabhi-kabhi sudo/extra permission chahiye; UDP ke liye `-u` lagayein). Naye Linux par `ss` ne purane `netstat` ki jagah li hai.

Ek port dekhne ke liye `ss -lnt sport = :8080` chalayein, aur active client connections (`ESTAB`) dekhne ke liye `-l` hata dein. Port busy ho to `ss -lntp` (ya `lsof -i :8080`) se PID nikaalein, `ps -p` se verify karein, `kill -15` bhejein, aur `ss` dubara check karein—IPv6 `::` line ko bhi dekhna na bhoolein.

### curl, ping, aur debug ka order

`curl` HTTP response laata hai: `-s` progress bar band karta hai, `-S` errors dikhata hai, `-o /dev/null` body phenkta hai, aur `-w "%{http_code}"` status code print karta hai. Dhyan rakhein ki bina `--fail` (`-f`) ke `curl` `404` ya `500` par bhi exit code `0` deta hai kyunki transfer poora ho gaya; `--fail` HTTP `400+` par exit `22` deta hai taaki `set -e` scripts sahi se ruk sakein.

`-I` sirf headers maangta hai, `-L` redirects follow karta hai, aur `-v` poori request dikhata hai (token wale verbose logs kabhi share na karein). `http://` port `80` aur `https://` port `443` use karta hai, aur `-k` sirf local demo mein TLS check skip karne ke liye hota hai.

`ping -c 2 example.com` do ICMP packets bhejta hai (bina `-c` ke chalta rehta hai). Kyunki kai servers ICMP block kar ke bhi HTTPS serve karte hain—aur ulta bhi ho sakta hai—`ping` kabhi port open hone ka proof nahi hai.

Debug ka sahi order yeh rakhein: pehle `ss -lnt` se listen address dekhein (agar `127.0.0.1` hai to bahar se nahi khulega), phir `curl` se HTTP status dekhein (`200` matlab reachable, `500` matlab app fail ho rahi hai, connection refused matlab koi listener nahi, timeout matlab firewall/rasta, aur exit `(6)` matlab DNS fail—jise `getent hosts example.com` se check karein), aur `ping` ko sabse aakhir mein rakhein.

| | `ss` | `curl` | `ping` |
| --- | --- | --- | --- |
| Kya hai | Local sockets ki list | HTTP request aur status | ICMP echo |
| Syntax | `ss -lntp` | `curl -sS -o /dev/null -w "%{http_code}" URL` | `ping -c 2 example.com` |
| Kab use karo | Kaun sa port sun raha hai | Is URL ka code kya hai | Packet jawab deta hai ya nahi |
| Speed ya memory | Snapshot, DNS `-n` se rukta hai | Body `-o /dev/null` se phenki ja sakti hai | Do packets, port prove nahi |
| Common pitfall | `-l` ke saath clients gayab | Bina `--fail` ke `404` pe exit `0` | ICMP band hone ko host down maan lena |

Port aur HTTP ke liye `ss` phir `curl` choose karo, ping ko aakhri rakho, kyunki ping sirf ICMP dekhta hai aur listener ya status code nahi dikhata.

## Example

Output ka shape example hai. Process column bina permission ke khali ho sakta hai.

```bash who-listens.sh
ss -lntp
```

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

`example.com` documentation domain hai. `-w` sirf HTTP code print karta hai. 

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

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

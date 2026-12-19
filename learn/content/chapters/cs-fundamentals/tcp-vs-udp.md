---
title: "TCP aur UDP"
slug: tcp-vs-udp
section: cs-fundamentals
description: "TCP 3-way handshake, sequence numbers, aur flow/congestion control se reliable byte stream deta hai, jabki UDP bina handshake ke low-latency datagrams bhejta hai."
tags: [tcp, udp, handshake, datagram]
template: concept
code: none
---

## Why it matters

Jab aap video call karte ho to ek lost frame skip karna better hota hai wait karne se, lekin jab aap bank transfer ya SQL query bhejte ho to ek single byte miss ya out-of-order hona system tod sakta hai. Production mein TCP tuning, `TIME_WAIT` sockets, aur head-of-line blocking samajhna backend aur distributed systems interviews ka core hissa hai. Interviewer TCP 3-way handshake, flow vs congestion control, aur UDP ke use cases (DNS, QUIC/HTTP3, WebRTC) zaroor poochte hain.

## Definition

**TCP (Transmission Control Protocol)** ek connection-oriented, reliable transport protocol hai jo data bhejne se pehle 3-way handshake karta hai aur sequence numbers, acknowledgements (ACK), retries, flow control, aur congestion control ke zariye ordered byte stream ki guarantee deta hai. **UDP (User Datagram Protocol)** ek connectionless transport protocol hai jo bina handshake, bina retransmission, aur bina ordering guarantee ke independent datagrams bhejta hai taaki latency aur overhead minimum rahe.

Socho TCP ek registered courier hai jahan sender aur receiver pehle phone par confirm karte hain, har box par number hota hai, aur missing box dobara bheja jaata hai. UDP ek live radio broadcast hai: jo packets pahunch gaye woh play ho jaate hain, aur jo drop ho gaye unka intezaar nahi hota.

## How it works

### TCP 3-Way Handshake aur Reliable Delivery

Data exchange se pehle client aur server **3-way handshake** se initial sequence numbers synchronize karte hain:

1. **SYN:** Client apna initial sequence number (`seq = x`) bhejta hai aur `SYN_SENT` state mein jaata hai.
2. **SYN-ACK:** Server `SYN` receive karke apna `seq = y` aur `ack = x + 1` bhejta hai (`SYN_RCVD` state).
3. **ACK:** Client `ack = y + 1` bhejta hai, aur dono `ESTABLISHED` ho jaate hain.

Connection band karne ke liye 4-way teardown (`FIN` -> `ACK` -> `FIN` -> `ACK`) hota hai, jiske baad active closer kuch der `TIME_WAIT` mein rehta hai taaki network mein bhatakte hue delayed packets naye connection ko corrupt na karein.

### Flow Control vs Congestion Control aur UDP

TCP do alag cheezon ko control karta hai. **Flow Control** receiver ko bachata hai: receiver har ACK mein apna `rwnd` (receive window) bhejta hai taaki fast sender slow receiver ka buffer overflow na kare. **Congestion Control** network routers ko bachata hai: sender `cwnd` (congestion window) rakhta hai, slow start se ramp up karta hai, aur packet loss ya ECN signal par rate kam karta hai.

**UDP** sirf 8-byte ka minimal header (source port, destination port, length, checksum) lagata hai — TCP ka minimum header 20 bytes hota hai. UDP mein koi handshake ya head-of-line blocking nahi hoti; agar reliability chahiye (jaise **HTTP/3 / QUIC**), to application khud UDP ke upar per-stream reliability implement karti hai.

:::diagram
title: TCP 3-way handshake sequence
caption: Client aur server SYN, SYN-ACK, aur ACK exchange karke sequence numbers sync karte hain isse pehle ki application data chale.
lane: Client (SYN seq=x) | Server (SYN-ACK seq=y, ack=x+1) | Client (ACK ack=y+1) | ESTABLISHED Stream
:::

### TCP vs UDP comparison

| Aspect | TCP | UDP |
| --- | --- | --- |
| Connection setup | Connection-oriented (3-way handshake) | Connectionless (0-RTT send) |
| Reliability | Guaranteed delivery via ACKs and retries | Best-effort; lost packets are not retried |
| Ordering | Strict in-order byte stream | No ordering; packets can arrive out of order |
| Header overhead | 20 to 60 bytes | Fixed 8 bytes |
| Traffic control | Flow control (`rwnd`) + Congestion control (`cwnd`) | None built-in |
| Common protocols | HTTP/1.1, HTTP/2, SSH, PostgreSQL, Kafka | DNS, QUIC (HTTP/3), WebRTC, VoIP, Gaming |

## Example

`tcpdump` se aap ek live TCP 3-way handshake aur teardown ke exact `Flags [S]`, `[S.]`, `[.]`, aur `[F.]` packets wire par dekh sakte ho.

```sh
tcpdump -i eth0 -nn -c 4 'host 203.0.113.10 and port 80'
```

```output
14:22:01.001120 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [S], seq 1000, win 64240, options [mss 1460], length 0
14:22:01.019450 IP 203.0.113.10.80 > 192.0.2.15.52410: Flags [S.], seq 5000, ack 1001, win 65160, options [mss 1460], length 0
14:22:01.019510 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [.], ack 5001, win 64240, length 0
14:22:01.045890 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [P.], seq 1001:1079, ack 5001, win 64240, length 78
```

Yahan pehli teen lines 3-way handshake hain: `Flags [S]` (`seq 1000`), phir server ka `Flags [S.]` (SYN-ACK with `seq 5000, ack 1001`), aur phir client ka `Flags [.]` (`ack 5001`). Chauthi line par client 78 bytes ka HTTP payload (`seq 1001:1079`) bhejta hai. Saath hi `win 64240` aur `mss 1460` dikhate hain ki receiver window aur maximum segment size handshake mein hi advertise ho gaye.

## Common mistakes

- Flow control aur congestion control ko ek hi bol dena. Flow control receiver ke buffer (`rwnd`) ko bachata hai; congestion control network links aur routers (`cwnd`) ko overload hone se bachata hai.
- Yeh sochna ki UDP unreliable hone ki wajah se corrupted data deliver karta hai. UDP header mein checksum hota hai — agar packet corrupt ho to woh drop kar diya jaata hai, bas missing packet ko retry nahi kiya jaata.
- TCP ko "packet-based" samajh lena. TCP ek **byte stream** hai — application ke do `write()` calls receiver par ek `read()` mein merge ho sakte hain, isliye HTTP/gRPC ko framing ya delimiters chahiye.
- `TIME_WAIT` sockets dekh kar ghabra jaana. `TIME_WAIT` normal TCP behavior hai jo delayed packets ko naye connection mein ghusne se rokta hai; connection pooling aur `SO_REUSEADDR` se port reuse manage hota hai.

## Summary

- **TCP guarantees.** 3-way handshake, sequence numbers, ACKs, aur retransmissions milkar ordered, reliable byte stream dete hain.
- **UDP speed.** Bina handshake aur 8-byte header ke saath UDP minimal latency deta hai, jahan lost packets retry nahi hote.
- **Flow vs Congestion.** Flow control (`rwnd`) receiver buffer protect karta hai, jabki congestion control (`cwnd`) network saturation rokta hai.
- **Head-of-line blocking.** TCP mein ek lost packet peeche ke saare bytes rok deta hai; QUIC/HTTP/3 UDP par chal kar per-stream independence deta hai.
- **Wire inspection.** `tcpdump` mein `[S]`, `[S.]`, `[.]`, aur `win` fields se handshake, window size, aur payload sequence turant verify hote hain.

## Practice

1. Agar TCP 3-way handshake mein client `seq = 4000` bhejta hai aur server `seq = 9000` chunta hai, to server ke `SYN-ACK` aur client ke final `ACK` mein `ack` numbers kya honge?

:::answer
Server ke `SYN-ACK` mein `seq = 9000` aur `ack = 4001` hoga (kyunki `SYN` ek sequence number consume karta hai). Client ke final `ACK` mein `seq = 4001` aur `ack = 9001` hoga.
:::

2. Aap ek live multiplayer game bana rahe ho jahan har player ki position 30 baar per second update hoti hai. TCP aur UDP mein se kaunsa choose karoge aur kyun?

:::answer
UDP choose karoge. Live game mein 100 ms purani lost position ko retransmit karne ka koi fayda nahi hota kyunki tab tak nayi position aa chuki hoti hai. TCP ki retransmission aur head-of-line blocking gameplay mein lag spikes paida karegi, jabki UDP latest state ko bina wait kiye deliver karta hai.
:::

## Interview Q&A

:::qa
TCP 3-way handshake kyun zaroori hai, 2-way handshake kyun nahi?
---
3-way handshake dono sides ko confirm karta hai ki woh packets bhej bhi sakte hain aur receive bhi kar sakte hain, aur dono apne initial sequence numbers (`ISN`) sync kar lete hain. 2-way handshake mein server ko yeh confirmation nahi milta ki client ne uska `SYN-ACK` aur sequence number receive kiya ya nahi.
:::

:::qa
Flow control aur congestion control mein kya difference hai?
---
Flow control end-to-end receiver protection hai jahan receiver apna available buffer size (`rwnd`) advertise karta hai taaki sender uski memory na bhar de. Congestion control network-wide protection hai jahan sender `cwnd` adjust karke routers aur intermediate links par packet loss aur queue buildup rokta hai.
:::

:::qa
HTTP/3 ne TCP chhod kar UDP (QUIC) kyun apnaya?
---
HTTP/2 ek single TCP connection par multiple streams chalata hai, lekin agar ek TCP packet lost ho jaaye to OS kernel poori stream aur baaki saari streams ko block kar deta hai (TCP head-of-line blocking). QUIC UDP ke upar chalta hai aur har stream ke liye independent loss recovery deta hai, saath hi TLS 1.3 ko handshake mein merge karke 1-RTT ya 0-RTT setup deta hai.
:::

:::qa
TCP mein `TIME_WAIT` state kyun hoti hai?
---
Connection close karne wala side 2 * MSL (Maximum Segment Lifetime) tak `TIME_WAIT` mein rehta hai do reasons se: pehla, agar uska final `ACK` lost ho jaaye to woh peer ke retransmitted `FIN` ka jawab de sake; doosra, network mein ghoom rahe purane delayed packets expire ho jaayein aur same IP:port par khulne wale naye connection ko corrupt na karein.
:::

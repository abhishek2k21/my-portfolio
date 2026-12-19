---
title: "OSI aur TCP/IP"
slug: osi-and-tcpip
section: cs-fundamentals
description: "OSI saat layers ki conceptual map hai, jabki internet TCP/IP ke chaar layers par chalta hai jahan har layer packet par apna header jodti hai."
tags: [osi, tcpip, layers, network]
template: concept
code: none
---

## Why it matters

Jab production mein ek service doosri service se connect nahi ho paati, to debugging layer-by-layer hoti hai: kya cable/NIC link up hai (Layer 1/2), kya IP route aur ping chal raha hai (Layer 3), kya TCP port open hai (Layer 4), ya TLS/HTTP handshake fail ho raha hai (Layer 7)? OSI aur TCP/IP models aapko exact vocabulary dete hain taaki aap load balancers (L4 vs L7), firewalls, aur `tcpdump` packet captures ko sahi layer par diagnose kar sakein.

## Definition

**OSI (Open Systems Interconnection)** ek 7-layer conceptual reference model hai jo network communication ko Physical, Data Link, Network, Transport, Session, Presentation, aur Application layers mein baant-ta hai. **TCP/IP** internet ka practical 4-layer model hai jo OSI ki upari teen layers ko **Application** mein aur neeche ki do layers ko **Link (Network Access)** mein mila deta hai, beech mein **Transport** aur **Internet** rakhta hai.

Socho ek courier parcel: aap letter likhte ho (Application), use envelope par recipient door number (Port / Transport) likh kar daalte ho, phir shehar aur pin code (IP / Internet) likh kar outer box par lagate ho, aur delivery van (Ethernet Frame / Link) local road par chalaati hai.

## How it works

### Encapsulation aur Decapsulation

Jab koi application data bhejti hai (jaise ek HTTP `GET` request), to data stack mein upar se neeche utarta hai. Har layer neeche jaate waqt pichli layer ke payload ke aage apna header (aur Link layer par trailer/FCS) lagati hai — ise **encapsulation** kehte hain.

- **Application Layer (L7):** HTTP, DNS, SMTP jaise protocols raw message bytes banate hain.
- **Transport Layer (L4):** TCP ya UDP port numbers, sequence numbers, aur checksum jod kar **Segment** (ya UDP Datagram) banata hai.
- **Internet / Network Layer (L3):** Source aur destination IP address jod kar **Packet** banta hai, jise routers hop-by-hop aage bhejte hain.
- **Link & Physical Layer (L2/L1):** Next-hop MAC address (Ethernet header) aur CRC trailer jod kar **Frame** banta hai, jo wire ya Wi-Fi par bits bankar jaata hai.

Receiver par ulta process (**decapsulation**) hota hai: har layer apna header padh kar validate karti hai, use hataati hai, aur bacha hua payload upar wali layer ko de deti hai.

### L4 vs L7 Load Balancing aur Routers

Networking devices aur cloud load balancers isi layering par kaam karte hain. Ek Ethernet switch Layer 2 par MAC addresses dekh kar frames forward karta hai. Ek router Layer 3 par IP headers dekh kar packets route karta hai. Ek L4 load balancer sirf IP aur TCP/UDP port dekh kar connections forward karta hai (fast, TLS inspect nahi karta), jabki ek L7 load balancer (jaise Nginx ya ALB) HTTP path, headers, aur cookies dekh kar routing decision leta hai.

:::diagram
title: TCP/IP encapsulation from application to wire
caption: Har layer upar se neeche jaate waqt apna header jodti hai; receiver side par har layer apna header strip karti hai.
lane: Application (HTTP Data) | Transport (TCP Header + Data) | Internet (IP Header + Segment) | Link (MAC Frame + FCS)
:::

### OSI vs TCP/IP comparison

| OSI Layer | TCP/IP Layer | PDU Name | Key Protocols & Devices |
| --- | --- | --- | --- |
| 7. Application, 6. Presentation, 5. Session | 4. Application | Data / Message | HTTP, HTTPS, TLS, DNS, gRPC, SSH |
| 4. Transport | 3. Transport | Segment (TCP) / Datagram (UDP) | TCP, UDP, QUIC; L4 Load Balancer |
| 3. Network | 2. Internet | Packet | IPv4, IPv6, ICMP, BGP; Routers |
| 2. Data Link, 1. Physical | 1. Link (Network Access) | Frame / Bits | Ethernet, Wi-Fi (802.11), ARP; Switches, NIC |

## Example

Linux par `tcpdump -e` chalakar aap ek hi packet ke andar Link layer (MAC addresses), Internet layer (IP addresses), aur Transport layer (TCP ports aur flags) teeno ko real wire par dekh sakte ho.

```sh
tcpdump -i eth0 -nn -e -c 2 port 443
```

```output
11:04:12.184210 02:42:ac:11:00:02 > 02:42:ac:11:00:05, ethertype IPv4 (0x0800), length 74: 192.0.2.15.51422 > 203.0.113.10.443: Flags [S], seq 291840122, win 64240, options [mss 1460], length 0
11:04:12.185940 02:42:ac:11:00:05 > 02:42:ac:11:00:02, ethertype IPv4 (0x0800), length 74: 203.0.113.10.443 > 192.0.2.15.51422: Flags [S.], seq 881024911, ack 291840123, win 65160, options [mss 1460], length 0
```

Is output mein har layer saaf dikh rahi hai: `02:42:ac:11:00:02 > 02:42:ac:11:00:05` Layer 2 Ethernet MAC addresses hain; `ethertype IPv4` aur `192.0.2.15 > 203.0.113.10` Layer 3 IP headers hain; aur `.51422 > .443: Flags [S]` Layer 4 TCP SYN segment dikhata hai. Jab TLS handshake complete ho jaayega, tab isi TCP connection ke andar Layer 7 HTTP payload encrypted bytes ke roop mein chalega.

## Common mistakes

- Yeh maanna ki internet strictly OSI ki 7 alag-alag layers implement karta hai. Real internet TCP/IP ke 4 layers par chalta hai; Session aur Presentation ka kaam aksar Application protocols (jaise TLS aur HTTP) khud handle karte hain.
- MAC address aur IP address ka role mix kar dena. MAC address sirf current local link (hop-to-hop) par frame pahunchaata hai aur har router hop par badalta hai, jabki IP address end-to-end source se destination tak same rehta hai (NAT ko chhod kar).
- TLS ko Layer 4 protocol samajh lena. TLS TCP (Layer 4) ke upar chalta hai aur Application data ko encrypt/authenticate karta hai, isliye use Layer 6/7 ke beech ya Application layer par rakha jaata hai.
- Debugging mein seedha Application logs check karna jabki Layer 3 route ya Layer 4 firewall port hi blocked ho.

## Summary

- **Two models.** OSI 7-layer ek reference vocabulary hai, jabki TCP/IP 4-layer (Application, Transport, Internet, Link) practical internet stack hai.
- **Encapsulation.** Data neeche utarte waqt har layer apna header jodti hai (Message -> Segment -> Packet -> Frame) aur receiver par strip karti hai.
- **MAC vs IP.** MAC address local link hop ke liye hota hai, jabki IP address end-to-end routing ke liye use hota hai.
- **L4 vs L7.** L4 devices IP aur ports par route karte hain; L7 proxies HTTP paths, headers, aur TLS terminate karke decision leti hain.
- **Packet inspection.** `tcpdump -e` ek hi line mein L2 MAC, L3 IP, aur L4 TCP flags dikha kar layer-by-layer debugging aasaan bana deta hai.

## Practice

1. Jab aapka laptop ek router ke through remote server ko packet bhejta hai, to har router hop par source/destination MAC address aur source/destination IP address mein se kya badalta hai aur kya same rehta hai?

:::answer
Har router hop par source aur destination **MAC addresses** badalte hain kyunki Layer 2 frame sirf agle local hop (laptop -> router -> next router) tak jaata hai. End-to-end **IP addresses** (bina NAT ke) same rehte hain kyunki Layer 3 routing final destination tak pahunchaati hai.
:::

2. Aapki service `curl https://api.example.com` par timeout ho rahi hai. Layer-by-layer check karne ke liye aap `ping` (L3) aur `nc -zv` (L4) kis order mein use karoge?

:::answer
Pehle DNS resolve hone ke baad `ping` (ya `traceroute`) se Layer 3 IP reachability check karo. Agar IP reachable hai, to `nc -zv api.example.com 443` se Layer 4 TCP port 443 open hai ya firewall blocked hai yeh verify karo; uske baad hi Layer 7 TLS/HTTP (`curl -v`) check karo.
:::

## Interview Q&A

:::qa
OSI aur TCP/IP models mein kya difference hai?
---
OSI ek 7-layer conceptual reference model hai (Physical, Data Link, Network, Transport, Session, Presentation, Application). TCP/IP ek 4-layer practical model hai jo real internet par chalta hai: yeh OSI ki top 3 layers ko Application mein aur bottom 2 layers ko Link mein merge karta hai, aur beech mein Transport aur Internet layers rakhta hai.
:::

:::qa
Encapsulation kya hota hai aur PDU names har layer par kaise badalte hain?
---
Encapsulation woh process hai jisme har layer upper layer se aaye data par apna control header lagati hai. Application layer par ise Data/Message kehte hain, Transport layer par Segment (TCP) ya Datagram (UDP), Internet layer par Packet (IP), aur Link layer par Frame (Ethernet).
:::

:::qa
L4 Load Balancer aur L7 Load Balancer mein kya antar hai?
---
L4 load balancer sirf Transport layer (IP address aur TCP/UDP port) padh kar packets forward karta hai, isliye yeh fast hota hai aur encrypted TLS traffic ko bina decrypt kiye pass kar sakta hai. L7 load balancer Application layer par TLS terminate karke HTTP URL path, headers, ya cookies dekh kar smart routing kar sakta hai.
:::

:::qa
Agar ping kaam kar raha hai par HTTP request fail ho rahi hai, to kaun si layers healthy hain aur problem kahan ho sakti hai?
---
Agar `ping` (ICMP) kaam kar raha hai, to Layer 1, 2, aur 3 (Link aur Internet routing) healthy hain. Problem Layer 4 par ho sakti hai (port 80/443 firewall se blocked ya server listen nahi kar raha) ya Layer 7 par (TLS certificate error, wrong Host header, ya application 5xx error).
:::

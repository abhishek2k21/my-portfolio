---
title: "DNS: naam se address"
slug: dns
section: cs-fundamentals
description: "DNS human-readable domain names ko IP addresses mein badalta hai. Recursive resolver, root, TLD, aur authoritative servers TTL ke saath milkar lookup karte hain."
tags: [dns, a-record, nxdomain, ttl]
template: concept
code: none
---

## Why it matters

Agar DNS down ho jaaye ya galat record cache ho jaaye, to aapka backend server `100%` healthy hone ke baad bhi users tak nahi pahunchta. Production migrations mein TTL kam na karna ghanton tak purane server par traffic bhejta rehta hai, aur microservice clusters mein DNS caching bugs stale IPs par requests fail kara dete hain. Interviewer DNS hierarchy, record types, TTL caching, aur `NXDOMAIN` vs timeout ka difference zaroor check karte hain.

## Definition

**DNS (Domain Name System)** internet ki distributed, hierarchical phonebook hai jo human-readable domain names (jaise `api.example.com`) ko machine-routable IP addresses (jaise `203.0.113.10` ya IPv6 address) mein translate karti hai. Har DNS record ke saath ek **TTL (Time To Live)** seconds mein aata hai jo batata hai ki resolvers us jawab ko kitni der tak cache mein rakh sakte hain.

Socho ek company directory: aap reception (recursive resolver) se kisi ka naam poochte ho. Agar reception ke paas sticky note (cache) par number likha hai, to woh turant de deta hai; warna woh building directory (root), phir floor directory (TLD), aur phir department desk (authoritative server) se exact extension pooch kar laata hai.

## How it works

### Recursive Resolution Hierarchy

Jab client `api.example.com` ka IP maangta hai, to pehle local OS cache aur `/etc/hosts` check hota hai. Cache miss hone par query **Recursive Resolver** (aksar ISP ya `1.1.1.1` / `8.8.8.8`) ke paas jaati hai. Agar resolver ke cache mein bhi entry nahi hai, to woh iterative queries chalaata hai:

1. **Root Nameserver (`.`):** Resolver root se poochta hai; root jawab deta hai ki `.com` ke TLD nameservers kahan milenge.
2. **TLD Nameserver (`.com`):** Resolver TLD server se poochta hai; woh `example.com` ke **Authoritative Nameserver** ka address (`NS` record) deta hai.
3. **Authoritative Nameserver:** Yeh domain ka final source of truth hai; yeh `api.example.com` ka `A` record (`203.0.113.10`) aur uska `TTL` return karta hai.

Recursive resolver is record ko `TTL` seconds ke liye cache karta hai aur client ko wapas bhejta hai. Agar domain exist hi nahi karta, to authoritative server **`NXDOMAIN`** (Non-Existent Domain) status return karta hai — iska matlab domain galat hai, network down nahi.

### DNS over UDP vs TCP aur Caching

Standard DNS queries **UDP port 53** par chalti hain kyunki ek single packet request aur single packet response mein 3-way handshake ka overhead nahi hota. Lekin jab response 512 bytes se bada ho (jaise DNSSEC signatures ya bade `TXT` records) ya zone transfer (`AXFR`) ho raha ho, to DNS **TCP port 53** par fallback karta hai. Modern browsers privacy ke liye **DoH (DNS over HTTPS)** ya **DoT (DNS over TLS)** bhi use karte hain.

:::diagram
title: Recursive DNS resolution flow
caption: Cache miss hone par recursive resolver root, TLD, aur authoritative nameservers se step-by-step IP resolve karta hai.
lane: Client App | Recursive Resolver (Cache Check) | Root NS (.) | TLD NS (.com) | Authoritative NS (example.com)
:::

### Common DNS record types

| Record Type | Maps From -> To | Purpose | Example Value |
| --- | --- | --- | --- |
| `A` | Hostname -> IPv4 address | Connects domain to IPv4 server | `203.0.113.10` |
| `AAAA` | Hostname -> IPv6 address | Connects domain to IPv6 server | `2001:db8::10` |
| `CNAME` | Alias -> Canonical domain | Points one hostname to another name | `cdn.example.net.` |
| `NS` | Domain -> Nameserver | Delegates zone to authoritative servers | `ns1.example.com.` |
| `MX` | Domain -> Mail server | Routes incoming email with priority | `10 mail.example.com.` |
| `TXT` | Domain -> Arbitrary text | SPF/DKIM email auth, domain verification | `"v=spf1 include:..."` |

## Example

`dig` command se aap kisi bhi domain ka exact DNS record type, TTL, status code (`NOERROR` vs `NXDOMAIN`), aur answering resolver dekh sakte ho.

```sh
dig api.example.com A +noall +answer +comments
```

```output
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 48219
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1

;; ANSWER SECTION:
api.example.com.        298     IN      A       203.0.113.10
```

Is output mein `status: NOERROR` batata hai ki lookup safal raha, aur `ANSWER SECTION` mein `298` bacha hua TTL seconds mein hai (matlab agar initial TTL `300` tha, to yeh cache se 2 second baad aaya hai). Agar aap koi non-existent subdomain query karoge jaise `dig missing.example.com A`, to header mein `status: NXDOMAIN` aayega aur `ANSWER: 0` dikhega — jisse turant pata chal jaata hai ki TCP connect try karne ka koi matlab nahi.

## Common mistakes

- Yeh maanna ki DNS change karte hi poori duniya mein turant update ho jaata hai. Resolvers purane record ko tab tak cache rakhte hain jab tak uska purana `TTL` expire na ho jaaye, isliye migration se pehle TTL ko `60` seconds par kam karna padta hai.
- `CNAME` record ko zone apex (`example.com` bina `www` ke) par lagana. DNS spec ke mutabiq apex par `NS` aur `SOA` records hona zaroori hai, isliye wahan `CNAME` invalid hota hai (providers `ALIAS` ya `ANAME` flatteners use karte hain).
- `NXDOMAIN` aur DNS timeout ko ek hi samajhna. `NXDOMAIN` ek authoritative jawab hai ki domain exist nahi karta; timeout ka matlab hai DNS server ya UDP port 53 reachable hi nahi hai.
- JVM ya application-level DNS caching bhool jaana: kuch runtimes DNS results ko indefinitely ya lambe waqt tak cache kar lete hain jab tak `networkaddress.cache.ttl` configure na ho.

## Summary

- **Hierarchical lookup.** DNS domain names ko IP addresses mein badalta hai: client -> recursive resolver -> root -> TLD -> authoritative nameserver.
- **TTL caching.** Har record ka Time To Live batata hai ki resolvers aur OS kitni der tak jawab cache kar sakte hain.
- **Key record types.** `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `NS` (nameserver delegation), `MX` (mail), aur `TXT` (verification).
- **NXDOMAIN vs NOERROR.** `NOERROR` valid answer deta hai, jabki `NXDOMAIN` batata hai ki domain exist hi nahi karta aur aage TCP connect nahi hoga.
- **UDP 53 aur TCP 53.** Normal lookups fast UDP 53 par chalte hain; bade responses, DNSSEC, aur zone transfers TCP 53 use karte hain.

## Practice

1. Aap apni production API ko naye IP address par migrate karne wale ho, aur abhi `A` record ka TTL `86400` seconds (24 hours) hai. Migration se ek din pehle aapko kya change karna chahiye aur kyun?

:::answer
Migration se kam se kam 24 ghante pehle `A` record ka TTL `86400` se ghata kar `60` seconds kar dena chahiye. Agar aap bina TTL kam kiye IP badloge, to duniya bhar ke recursive resolvers purane IP ko 24 ghante tak cache mein rakh sakte hain aur users purane server par jaate rahenge.
:::

2. `dig checkout.example.com A` chalane par `status: NXDOMAIN` aur `ANSWER: 0` milta hai. Kya iske baad `curl` TCP handshake shuru karega?

:::answer
Nahi. `NXDOMAIN` ka matlab hai authoritative nameserver ne confirm kar diya hai ki `checkout.example.com` exist nahi karta. Bina destination IP address mile client TCP `SYN` packet bhej hi nahi sakta, isliye connection DNS step par hi ruk jaata hai.
:::

## Interview Q&A

:::qa
Recursive resolver aur authoritative nameserver mein kya farq hai?
---
Recursive resolver client ki taraf se poori lookup journey karta hai — woh pehle apna cache check karta hai, aur miss hone par root, TLD, aur authoritative servers se pooch kar final IP laata hai. Authoritative nameserver kisi specific domain zone (jaise `example.com`) ka actual owner aur final source of truth hota hai.
:::

:::qa
DNS mainly UDP par kyun chalta hai, aur TCP kab use hota hai?
---
DNS queries chhoti hoti hain aur aksar ek packet request aur ek packet response mein fit ho jaati hain, isliye UDP port 53 TCP 3-way handshake ki extra round-trip latency bachata hai. TCP port 53 tab use hota hai jab response 512 bytes se bada ho (bina EDNS0 ya truncation flag `TC=1` aane par), DNSSEC payloads bade hon, ya zone transfers (`AXFR`) chal rahe hon.
:::

:::qa
`A` record aur `CNAME` record mein kya difference hai?
---
`A` record ek domain name ko seedha IPv4 address (`203.0.113.10`) par map karta hai. `CNAME` (Canonical Name) ek alias record hai jo ek domain ko doosre domain name par point karta hai (jaise `www.example.com -> example.cdn.net`), jiske liye resolver ko phir target domain ka `A`/`AAAA` lookup karna padta hai.
:::

:::qa
Agar DNS server down ho jaaye to kya already-connected users par asar padega?
---
Jo users pehle se active TCP/TLS connection par hain ya jinke OS/resolver cache mein valid TTL ke saath IP maujood hai, unka traffic TTL expire hone tak chalta rahega. Naye clients ya TTL expire hone ke baad wale requests domain resolve nahi kar paayenge aur fail ho jaayenge.
:::

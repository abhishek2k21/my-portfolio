---
title: "DNS: name to address"
slug: dns
section: cs-fundamentals
description: "DNS translates human-readable domain names into IP addresses through recursive resolvers, root, TLD, and authoritative nameservers with TTL caching."
tags: [dns, a-record, nxdomain, ttl]
template: concept
code: none
---

## Why it matters

If DNS fails or serves stale records, your backend can be `100%` healthy and still remain unreachable to users. Forgetting to lower TTL before a production migration keeps sending traffic to the old server for hours, and stale DNS caches inside microservice runtimes can cause mysterious connection failures. Interviewers test DNS hierarchy, record types, TTL caching, and the difference between `NXDOMAIN` and a network timeout.

## Definition

**DNS (Domain Name System)** is the internet's distributed, hierarchical phonebook that translates human-readable domain names (such as `api.example.com`) into routable IP addresses (such as `203.0.113.10` or an IPv6 address). Every DNS record carries a **TTL (Time To Live)** in seconds telling resolvers how long they may cache the answer before querying again.

Think of a large company directory: you ask the reception desk (recursive resolver) for someone's extension. If reception has a fresh sticky note (cache), it answers immediately; otherwise it checks the main building index (root), the floor index (TLD), and finally the department desk (authoritative server).

## How it works

### Recursive Resolution Hierarchy

When an application requests the IP for `api.example.com`, the OS checks its local cache and `/etc/hosts` first. On a cache miss, the query goes to a **Recursive Resolver** (such as an ISP resolver or `1.1.1.1` / `8.8.8.8`). If the resolver also misses its cache, it runs iterative queries down the tree:

1. **Root Nameserver (`.`):** The resolver asks a root server, which replies with the `.com` TLD nameservers.
2. **TLD Nameserver (`.com`):** The resolver asks the `.com` TLD server, which returns the **Authoritative Nameserver** (`NS` record) for `example.com`.
3. **Authoritative Nameserver:** This is the final source of truth for the domain; it returns the `A` record (`203.0.113.10`) and its `TTL`.

The recursive resolver caches the answer for `TTL` seconds and returns it to the client. If the domain does not exist, the authoritative server returns **`NXDOMAIN`** (Non-Existent Domain) — meaning the name is invalid, not that the network is down.

### DNS over UDP vs TCP and Caching

Standard DNS queries run over **UDP port 53** because a single-packet request and single-packet response avoid TCP's 3-way handshake overhead. However, DNS falls back to **TCP port 53** when a response exceeds size limits (such as large `TXT` or DNSSEC payloads, indicated by the `TC` truncation flag) or during zone transfers (`AXFR`). Modern clients also use **DoH (DNS over HTTPS)** or **DoT (DNS over TLS)** for privacy.

Negative answers are cached too: when an authoritative server returns `NXDOMAIN`, it includes an `SOA` (Start of Authority) record with a minimum TTL so recursive resolvers cache the non-existence briefly instead of hammering root and authoritative servers for typos. Many cloud environments also use split-horizon DNS, where internal cluster names like `orders.internal` resolve to private VPC IPs inside the cluster while public names resolve externally.

:::diagram
title: Recursive DNS resolution flow
caption: On a cache miss, the recursive resolver queries root, TLD, and authoritative nameservers in sequence to resolve the IP.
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

The `dig` utility lets you inspect the exact record type, remaining TTL, response status (`NOERROR` vs `NXDOMAIN`), and answer section from a resolver.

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

In this output, `status: NOERROR` confirms a valid lookup, and `298` in the `ANSWER SECTION` is the remaining TTL in seconds (if the original TTL was `300`, this came from a cache 2 seconds after being fetched). Querying a non-existent host like `dig missing.example.com A` returns `status: NXDOMAIN` with `ANSWER: 0`, telling you immediately not to expect a TCP connection.

## Common mistakes

- Expecting DNS changes to propagate worldwide instantly. Resolvers keep serving cached records until the old `TTL` expires, so you must lower the TTL (for example, to `60` seconds) well ahead of a migration.
- Placing a `CNAME` record at the zone apex (`example.com` without `www`). Because the apex requires `NS` and `SOA` records, standard DNS forbids a `CNAME` there (providers offer `ALIAS` or `ANAME` flattening instead).
- Confusing `NXDOMAIN` with a DNS timeout. `NXDOMAIN` is an authoritative answer saying the domain does not exist; a timeout means the DNS server or UDP port 53 is unreachable.
- Overlooking runtime DNS caching: some language runtimes (including older JVM defaults) cache resolved IPs aggressively unless configured via `networkaddress.cache.ttl`.

## Summary

- **Hierarchical lookup.** DNS resolves names to IPs via client -> recursive resolver -> root -> TLD -> authoritative nameserver.
- **TTL caching.** Every record's Time To Live controls how long resolvers and OS caches may reuse the answer.
- **Key record types.** `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `NS` (nameserver delegation), `MX` (mail), and `TXT` (verification).
- **NXDOMAIN vs NOERROR.** `NOERROR` returns valid records, while `NXDOMAIN` proves the domain does not exist and stops the request before TCP.
- **UDP 53 and TCP 53.** Standard lookups use fast UDP 53; truncated/large responses, DNSSEC, and zone transfers fall back to TCP 53.

## Practice

1. You are migrating a production API to a new IP address tomorrow, and the current `A` record has a TTL of `86400` seconds (24 hours). What should you change a day before the migration, and why?

:::answer
At least 24 hours before the migration, lower the `A` record TTL from `86400` down to `60` seconds. If you swap the IP without lowering the TTL first, recursive resolvers worldwide may keep caching the old IP for up to 24 hours and continue routing users to the old server.
:::

2. Running `dig checkout.example.com A` returns `status: NXDOMAIN` and `ANSWER: 0`. Will `curl` initiate a TCP handshake afterward?

:::answer
No. `NXDOMAIN` means the authoritative nameserver confirmed `checkout.example.com` does not exist. Without a resolved IP address, the client cannot send a TCP `SYN` packet, so the request fails right at the DNS step.
:::

## Interview Q&A

:::qa
What is the difference between a recursive resolver and an authoritative nameserver?
---
A recursive resolver does the legwork on behalf of the client: it checks its cache and, on a miss, queries root, TLD, and authoritative servers until it gets the IP. An authoritative nameserver is the official owner and final source of truth for a specific domain zone such as `example.com`.
:::

:::qa
Why does DNS primarily use UDP, and when does it switch to TCP?
---
Most DNS queries and replies fit inside a single small packet, so UDP port 53 avoids the extra round-trip latency of TCP's 3-way handshake. DNS switches to TCP port 53 when a response exceeds size limits (indicated by the `TC` truncation flag), for large DNSSEC payloads, or during zone transfers (`AXFR`).
:::

:::qa
How does an `A` record differ from a `CNAME` record?
---
An `A` record maps a hostname directly to an IPv4 address (`203.0.113.10`). A `CNAME` (Canonical Name) is an alias that maps one hostname to another hostname (such as `www.example.com -> example.cdn.net`), requiring the resolver to perform another lookup for the target's `A` or `AAAA` record.
:::

:::qa
If a DNS server goes down, what happens to already-connected users?
---
Users with active TCP/TLS connections or whose OS and recursive resolver still hold a cached entry within its TTL will continue working until the TTL expires or connections reset. New lookups after cache expiry will fail until DNS recovers.
:::

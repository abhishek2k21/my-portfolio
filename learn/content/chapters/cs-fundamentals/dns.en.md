---
title: "DNS: name to address"
slug: dns
section: cs-fundamentals
description: "The A record for example.local is 203.0.113.10. missing.local gets NXDOMAIN. There is no live lookup."
tags: [dns, a-record, nxdomain, ttl]
---

## Introduction

DNS means Domain Name System. It turns a name into an address. example.local is a name. An IP address is a machine's number. IPv4 is the dotted form, such as 203.0.113.10. An A record is the row that joins a name to an IPv4 address. A zone is the table of those rows. A resolver is the program that asks the question. The program in this chapter is not a resolver. It is a local map, and the comment says concept-model, because no DNS server is running.

203.0.113.10 is from a documentation range, the kind reserved for examples. It is not a shop and it is not a Google server. The first program asks question A example.local and answers 203.0.113.10. The second program asks missing.local and answers NXDOMAIN. NXDOMAIN means Non-Existent Domain: the name is not in the zone. We do not invent a new address. We are not running their resolver.

## 1. The A record

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: The A record
subtitle: Like Google showing one name joined to one dotted address
nodes: Ask | Zone | Answer
captions: A example.local | map | 203.0.113.10
pill: ok | focus
step: 1. Ask | The ask line is question A example.local. | focus: 0
step: 2. Zone | The zone map holds the name and the address. | focus: 1
step: 3. Answer | The answer prints 203.0.113.10. | focus: 2
:::

### 1.1 Question and answer

:::steps
title: Question and answer
subtitle: Like Google and Question and answer
nodes: Ask | Zone | Answer
captions: A example.local | map | 203.0.113.10
pill: ok | focus
step: 1. Ask | The ask line is question A example.local. | focus: 0
step: 2. Zone | The zone map holds the name and the address. | focus: 1
step: 3. Answer | The answer prints 203.0.113.10. | focus: 2
:::

DnsLookupDemo prints two lines: question A example.local, then answer 203.0.113.10. A means an IPv4 address is wanted. AAAA would be for IPv6, and it is not here. The map is a LinkedHashMap so the order stays stable. Get returns the value for the key. This is not a recursive resolver. Recursive means the resolver keeps asking further servers until an answer arrives. We put the whole zone in one map, so there is no second round. A packet does not leave the laptop.

The name must be exact in this map, including case and the dot. example.local and Example.Local would be different keys, because a Java string compare looks at case. Real DNS often ignores case. We are not running that rule. In an interview, say: the lesson map is case-sensitive, and a zone often is not. Do not treat them as one. A wrong key returns null, and the next program turns that null into NXDOMAIN.

concept-model: the map is the zone. question A example.local, answer 203.0.113.10. No live lookup.

```java DnsLookupDemo.java run
public class DnsLookupDemo {
    public static void main(String[] args) {
        // concept-model: a map stands in for a DNS zone. No live lookup.
        java.util.Map<String, String> zone = new java.util.LinkedHashMap<>();
        zone.put("example.local", "203.0.113.10");
        String name = "example.local";
        System.out.println("question A " + name);
        System.out.println("answer " + zone.get(name));
    }
}
```

**Expected output**

```output
question A example.local
answer 203.0.113.10
```

### 1.2 The documentation range

:::steps
title: The documentation range
subtitle: Like Google and The documentation range
nodes: Range | Not | Safe
captions: 203.0.113 | not a shop | example
pill: ok | focus
step: 1. Range | The range 203.0.113 is reserved for examples. | focus: 0
step: 2. Not | This is not a Google machine. | focus: 1
step: 3. Safe | It is safe because no real site was touched. | focus: 2
:::

Test networks are addresses written in examples so that a real machine is not the target. 203.0.113.10 is from that family. If you sent a packet to this number, it would not arrive at a lesson shop. We did not send a packet either. The address of a Google homepage is not here. The company name is only there to say that a large system resolves names. Their zone file is not in this repo.

A CNAME sends one name to another name, not to an address. MX is for mail. NS is the names of the zone's servers. TXT is short text rows. We kept only an A record, because the question was an IP address. In an interview, say these four names in one line, then say this program has only A. Do not build code for extra types when the question is A.

## 2. NXDOMAIN

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: NXDOMAIN
subtitle: Like Google showing no address invented for a missing name
nodes: Ask | Null | Nx
captions: missing.local | no row | NXDOMAIN
pill: ok | focus
step: 1. Ask | The ask is missing.local. | focus: 0
step: 2. Null | Null comes from map.get. | focus: 1
step: 3. Nx | The nx line is answer NXDOMAIN. | focus: 2
:::

### 2.1 The name was not found

:::steps
title: The name was not found
subtitle: Like Google and The name was not found
nodes: Ask | Null | Nx
captions: missing.local | no row | NXDOMAIN
pill: ok | focus
step: 1. Ask | The ask is missing.local. | focus: 0
step: 2. Null | Null comes from map.get. | focus: 1
step: 3. Nx | The nx line is answer NXDOMAIN. | focus: 2
:::

DnsMissDemo keeps example.local in the zone, then asks missing.local. map.get returns null. Do not turn null into an address. The program prints null as answer NXDOMAIN. NXDOMAIN means the name does not exist, not that the server is down. SERVFAIL is when the resolver itself fails. We do not print SERVFAIL, because the map worked and the row was absent. Keep this difference clear in an interview. Bad code turns null into 0.0.0.0, which is a lie.

A browser does not start TCP on NXDOMAIN. The URL chapter will show that stop. Here only the DNS answer is present. If you connect anyway, you are guessing. A guess can be the wrong machine. So stop on a missing name. example.local was found. missing.local was not. The two programs are different questions. Do not mix one output with the other.

concept-model: null for missing.local, print answer NXDOMAIN. No address is invented.

```java DnsMissDemo.java run
public class DnsMissDemo {
    public static void main(String[] args) {
        // concept-model: an unknown name gets NXDOMAIN. No address is invented.
        java.util.Map<String, String> zone = new java.util.LinkedHashMap<>();
        zone.put("example.local", "203.0.113.10");
        String name = "missing.local";
        String answer = zone.get(name);
        System.out.println("question A " + name);
        System.out.println(answer == null ? "answer NXDOMAIN" : "answer " + answer);
    }
}
```

**Expected output**

```output
question A missing.local
answer NXDOMAIN
```

### 2.2 Negative cache

:::steps
title: Negative cache
subtitle: Like Google and Negative cache
nodes: Miss | Remember | Ask
captions: NXDOMAIN | for a while | again later
pill: ok | focus
step: 1. Miss | A miss is NXDOMAIN once. | focus: 0
step: 2. Remember | A cache can remember that miss for a while. | focus: 1
step: 3. Ask | Ask again later when the record exists. | focus: 2
:::

A negative cache means you also remember a missing-name answer for a while, so every click does not send the full question. TTL, time to live, is the seconds a cache may keep an answer. NXDOMAIN can have a TTL too. We did not print a TTL, because the map has no clock. Say: the lesson has no cache, only one get. A real resolver asks again after the TTL. Do not stick an old NXDOMAIN on forever.

If a name is added later and your cache still holds the old NXDOMAIN, you will not see the site until the TTL ends. It looks like a bug, and it is the design. In a debug, think of a cache flush first, then the zone. Our program is a fresh map every run, so this bug does not appear here. In an interview, give the example, and do not change the code. A TTL without a clock is a lie.

## 3. Cache and TTL

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Cache and TTL
subtitle: Like Google showing an answer kept by a count of seconds
nodes: Row | Seconds | Stale
captions: A record | TTL | old
pill: ok | focus
step: 1. Row | The row is the A record. | focus: 0
step: 2. Seconds | Seconds are the TTL, how long to keep it. | focus: 1
step: 3. Stale | Stale is when those seconds are already over. | focus: 2
:::

### 3.1 What TTL is

:::steps
title: What TTL is
subtitle: Like Google and What TTL is
nodes: Row | Seconds | Stale
captions: A record | TTL | old
pill: ok | focus
step: 1. Row | The row is the A record. | focus: 0
step: 2. Seconds | Seconds are the TTL, how long to keep it. | focus: 1
step: 3. Stale | Stale is when those seconds are already over. | focus: 2
:::

A resolver keeps an answer in a cache so the next page opens faster. A short TTL shows a change sooner, and the questions are more. A long TTL means fewer questions, and an old address keeps working longer. In the lesson we do not choose a TTL. We are not writing their number, because it is private or it changes. Say: TTL is a tradeoff, and there is no single correct second.

An authoritative server is the one that holds the real copy of the zone. A cache server holds a copy. Our map behaves a bit like authoritative, because it is the only copy, and it is still not a server. The concept-model comment says that. If two copies differ, the cache is stale. In a debug, compare with the authoritative copy. There is no compare here. There is one map.

### 3.2 Where the resolver sits

:::steps
title: Where the resolver sits
subtitle: Like Google and Where the resolver sits
nodes: App | Stub | Full
captions: browser | asks | walks
pill: ok | focus
step: 1. App | The app, the browser, gives the name. | focus: 0
step: 2. Stub | A stub is the small resolver by the operating system. | focus: 1
step: 3. Full | A full recursive resolver asks further servers. | focus: 2
:::

A browser does not keep the zone file itself. It asks a stub, the stub asks a recursive resolver, and the resolver can start at the root and walk to the zone. Root, a TLD such as .com, then authoritative. We did not print that walk. One get is enough for the lesson question. In an interview, say the names of the walk, then say the code is only map.get. Building the full walk is a different project, and it needs servers that are not here.

A hosts file is a local override that can match before DNS. If example.local is in hosts at some other number, the map's 203.0.113.10 will not be used. We did not touch a hosts file. Say: the lesson's source of truth is this Java map, not the machine's file. If you mix the two, the print and the browser will give different answers.

## 4. This is not a server

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: This is not a server
subtitle: Like Google showing the map kept apart from a resolver
nodes: Hit | Miss | Stop
captions: 203.0.113.10 | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Hit | The hit is the address of example.local. | focus: 0
step: 2. Miss | The miss is NXDOMAIN for missing.local. | focus: 1
step: 3. Stop | Stop here. TCP does not open in this chapter. | focus: 2
:::

### 4.1 What printed

:::steps
title: What printed
subtitle: Like Google and What printed
nodes: Hit | Miss | Stop
captions: 203.0.113.10 | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Hit | The hit is the address of example.local. | focus: 0
step: 2. Miss | The miss is NXDOMAIN for missing.local. | focus: 1
step: 3. Stop | Stop here. TCP does not open in this chapter. | focus: 2
:::

Remember the two prints. Hit: question A example.local, answer 203.0.113.10. Miss: question A missing.local, answer NXDOMAIN. Both are concept models. A public Google name is not in this output. Their TTL is not here. The next chapter is TCP and UDP, where a connection and a datagram are different. The DNS answer should arrive before TCP, or you will start a handshake without a number.

If an interviewer asks for the recursive walk, say the names: stub, recursive, root, TLD, authoritative, cache, TTL, NXDOMAIN, SERVFAIL. Then say this file only showed map.get. More code makes that question muddy. A short print, a clear difference. That is the account of this chapter. Say the names before the one line of code.

### 4.2 What not to do

:::steps
title: What not to do
subtitle: Like Google and What not to do
nodes: Invent | Live | Mix
captions: no 0.0.0.0 | no socket | no company zone
pill: ok | focus
step: 1. Invent | Do not invent an address from null. | focus: 0
step: 2. Live | Do not run a live DNS server in this lesson. | focus: 1
step: 3. Mix | Do not join a company's zone to this map. | focus: 2
:::

Do not turn 0.0.0.0 or 127.0.0.1 into the answer for a missing name. 127.0.0.1 is loopback, your own machine. That is not NXDOMAIN. A bad mapping makes you talk to yourself when you thought it was a far site. This program did not do that. Null became NXDOMAIN directly. Repeat this line in an interview.

A company's internal DNS, split horizon, and a private zone are not here. Split horizon means a different answer inside and outside. We kept one map. For Google too, the public story is only that a name can be resolved. Not an internal design. The next question is the TCP handshake, three packets, sequence numbers that belong to the lesson.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: DNS turns example.local into 203.0.113.10 with an A record. | The map is a concept model.
line: NXDOMAIN means the name is missing. I do not invent an address. | Not 0.0.0.0.
line: 203.0.113.10 is a documentation address, not a Google server. | No packet left.
line: TTL is a tradeoff. This program has no clock, so no TTL printed. | No company number.
line: The code is map.get. The recursive walk is only names I can say. | Stub, root, TLD, authoritative.
line: A hosts file is not the source of this lesson. | One map is the truth here.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The A record.** DnsLookupDemo prints two lines: question A example.local, then answer 203.0.113.10. A means an IPv4 address is wanted. AAAA would be for IPv6, and it is not here. The map is a LinkedHashMap so the order stays stable. Get returns the value for the key. This is not a recursive resolver. Recursive means the resolver keeps asking further servers until an answer arrives. We put the whole zone in one map, so there is no second round. A packet does not leave the laptop.
- **2. NXDOMAIN.** DnsMissDemo keeps example.local in the zone, then asks missing.local. map.get returns null. Do not turn null into an address. The program prints null as answer NXDOMAIN. NXDOMAIN means the name does not exist, not that the server is down. SERVFAIL is when the resolver itself fails. We do not print SERVFAIL, because the map worked and the row was absent. Keep this difference clear in an interview. Bad code turns null into 0.0.0.0, which is a lie.
- **3. Cache and TTL.** A resolver keeps an answer in a cache so the next page opens faster. A short TTL shows a change sooner, and the questions are more. A long TTL means fewer questions, and an old address keeps working longer. In the lesson we do not choose a TTL. We are not writing their number, because it is private or it changes. Say: TTL is a tradeoff, and there is no single correct second.
- **4. This is not a server.** Remember the two prints. Hit: question A example.local, answer 203.0.113.10. Miss: question A missing.local, answer NXDOMAIN. Both are concept models. A public Google name is not in this output. Their TTL is not here. The next chapter is TCP and UDP, where a connection and a datagram are different. The DNS answer should arrive before TCP, or you will start a handshake without a number.

## Practice Questions

1. What does an A record hold?

:::answer
**Answer:** A name to an IPv4 address. example.local to 203.0.113.10.

1. AAAA would be IPv6, and it is not here.
2. A CNAME is another name, not an address.
3. Get returns the value from the map.

**Edges:** This is not the recursive walk.
:::

2. What is the difference between NXDOMAIN and SERVFAIL?

:::answer
**Answer:** NXDOMAIN means the name is absent. SERVFAIL means the resolver failed. We print only NXDOMAIN.

1. Do not turn null into 0.0.0.0.
2. missing.local is not in the zone.
3. example.local is found.

**Edges:** A browser does not open TCP on NXDOMAIN.
:::

3. Why was 203.0.113.10 chosen?

:::answer
**Answer:** It is a documentation range. Not a shop, and not a Google server.

1. A packet was not sent.
2. A homepage address is not here.
3. The zone file is not the company's.

**Edges:** A test range is for examples.
:::

4. What tradeoff is TTL?

:::answer
**Answer:** A short TTL shows change sooner and asks more. A long TTL asks less and keeps an old address.

1. There is no clock in the program.
2. A company's second was not written.
3. A negative cache also keeps NXDOMAIN.

**Edges:** A number without a TTL clock is a lie.
:::

5. How are stub and authoritative different?

:::answer
**Answer:** A stub is the small asker. Authoritative holds the real copy of the zone.

1. The browser does not keep the zone file.
2. Our map is not a server.
3. The walk did not print.

**Edges:** A hosts file is not the source of this lesson.
:::

6. Why is case different in the lesson and in DNS?

:::answer
**Answer:** A Java key looks at case. Real DNS often does not. Do not call them one.

1. example.local must be exact.
2. A wrong key is null.
3. Null becomes NXDOMAIN.

**Edges:** The rule was not changed in the code.
:::

## Assignment

Put example.local to 203.0.113.10 in a map. Print question A example.local and the answer. Then turn null for missing.local into answer NXDOMAIN, not 0.0.0.0. Write concept-model in a comment and say this is not a Google zone. Do not open a socket.

## Q&A

:::qa
What do DNS, an A record, and a zone mean?
---
DNS turns a name into an address. An A record joins a name to IPv4. A zone is the table of those rows. A resolver asks the question. Our program is not a resolver. It is a map.

203.0.113.10 is a documentation range. Not a Google server. The comment says concept-model because no DNS server is running. A packet does not leave.
:::

:::qa
When does NXDOMAIN print?
---
When map.get returns null, as with missing.local. It means the name is not in the zone. Not SERVFAIL, because the map worked. Do not turn null into 0.0.0.0 or 127.0.0.1.

127.0.0.1 is loopback, your machine. That is not the answer for a missing name. A browser does not open TCP on this answer. The URL chapter will show that stop.
:::

:::qa
What do TTL and a negative cache do?
---
TTL is the seconds a cache may keep an answer. A short TTL shows change sooner and asks more. A long one does the opposite. A negative cache also keeps NXDOMAIN for a while.

There is no clock in the program, so a TTL did not print. A company's second was not written. Do not stick an old NXDOMAIN on forever. Flush, then the zone.
:::

:::qa
How do I say the recursive walk apart from the code?
---
The names: stub, recursive resolver, root, TLD, authoritative. The browser does not keep the zone. The code is only map.get. The full walk needs servers that are not here.

Authoritative is the real copy. A cache is a copy. If two copies differ, it is stale. Here there is one map, and no compare. A hosts file was not touched.
:::

:::qa
What is one line for CNAME, MX, NS, and TXT?
---
CNAME is another name. MX is mail. NS is the zone's servers. TXT is short text. The program has only A, because the question was an IP address.

Do not build extra types when the question is A. Case matters in Java, and real DNS often ignores it. Say that difference.
:::

:::qa
Why is this map not called Google's DNS?
---
Their name is not in the output, their TTL is not, and their zone file is not. The company only says a large system can resolve a name. The address is documentation.

Split horizon and a private zone are not here. One map, one answer. The next chapter is the TCP handshake. The DNS number is needed before that.
:::


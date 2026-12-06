---
title: "Typing a URL"
slug: typing-a-url
section: cs-fundamentals
description: "Browser, DNS, TCP, TLS, HTTP, server, response. In that order. On missing.local, stop before TCP."
tags: [url, dns, tcp, tls, http]
---

## Introduction

A browser is the program that shows the address bar and starts the request. URL means Uniform Resource Locator, the whole address: scheme, host, and path. The scheme is https, which means HTTP together with TLS. The host is example.local, the machine's name. The path is /menu, the resource. This URL is not an Amazon shop. We are not typing their homepage. example.local is a study name. TypeUrlDemo prints seven lines in this order: browser, DNS, TCP, TLS, HTTP, server, response.

DNS is the Domain Name System. It turns a name into an IP address. An IP address is a machine's number. 203.0.113.10 is a documentation range, not a shop's server. TCP is the Transmission Control Protocol, a connection. The handshake is the three messages of that connection. A port is the number that picks the program on that machine. 443 is the usual port for HTTPS. TLS is Transport Layer Security, the encryption. HTTP is the Hypertext Transfer Protocol, the request and the response. The server is the program that builds the answer. A response is a status and a body. 200 means success. The body here is idli. No socket opens. The comment says concept-model.

## 1. The browser

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The browser
subtitle: Like Amazon showing the first line read from the address bar
nodes: Scheme | Host | Path
captions: https | example.local | /menu
pill: ok | focus
step: 1. Scheme | The scheme is https, HTTP with TLS. | focus: 0
step: 2. Host | The host is example.local, the name. | focus: 1
step: 3. Path | The path is /menu, the resource. | focus: 2
:::

### 1.1 Three pieces of the URL

:::steps
title: Three pieces of the URL
subtitle: Like Amazon and Three pieces of the URL
nodes: Scheme | Host | Path
captions: https | example.local | /menu
pill: ok | focus
step: 1. Scheme | The scheme is https, HTTP with TLS. | focus: 0
step: 2. Host | The host is example.local, the name. | focus: 1
step: 3. Path | The path is /menu, the resource. | focus: 2
:::

The first print line is: 1 browser reads https://example.local/menu. The browser has not touched the network yet. It split the string into scheme, host, and path. A query string, the part after ?, is not here. A fragment, after #, does not even go to the server. It stays inside the browser. We did not write a fragment. An Amazon product path is not here. Only /menu is here, so the later lines stay on one resource.

https and http are different schemes. http assumes port 80 and no TLS. https assumes port 443 and asks for TLS. The browser looks at the scheme and chooses the next work. The wrong scheme can make you talk without encryption. In this walk the scheme is https, so line 4 is TLS. Do not treat the scheme as the host. The host is the name. The scheme is the rule.

### 1.2 The order of seven lines

:::steps
title: The order of seven lines
subtitle: Like Amazon and The order of seven lines
nodes: Read | Name | Rest
captions: browser | then DNS | then the rest
pill: ok | focus
step: 1. Read | Read is line 1, the browser. | focus: 0
step: 2. Name | Name is line 2, DNS. | focus: 1
step: 3. Rest | Rest is lines 3 to 7: TCP, TLS, HTTP, server, response. | focus: 2
:::

The order in TypeUrlDemo must not be swapped. 1 browser. 2 DNS from example.local to 203.0.113.10. 3 TCP handshake to that address on port 443. 4 TLS handshake. 5 HTTP GET /menu. 6 server builds the menu. 7 response 200 body=idli. If you put TLS before DNS, you do not have a number yet. If you send HTTP before TLS, the path can sit in the open on the wire. The order is the right machine and the protection. We are not touching their machine.

Each line depends on the one before it. The browser splits the URL. DNS gives the number. TCP builds a connection to that number. TLS encrypts that connection. HTTP asks for the path. The server builds the body. The response gives the client 200 and idli. Remember this paragraph. The later sections open this same order, not the reverse. No line jumps to the middle.

concept-model: 1 browser, 2 DNS, 3 TCP port 443, 4 TLS, 5 HTTP GET /menu, 6 server, 7 response 200 body=idli.

```java TypeUrlDemo.java run
public class TypeUrlDemo {
    public static void main(String[] args) {
        // concept-model: browser, DNS, TCP, TLS, HTTP, server, response. Sample addresses only.
        System.out.println("1 browser reads https://example.local/menu");
        System.out.println("2 DNS example.local -> 203.0.113.10");
        System.out.println("3 TCP handshake with 203.0.113.10 port 443");
        System.out.println("4 TLS handshake");
        System.out.println("5 HTTP GET /menu");
        System.out.println("6 server builds the menu");
        System.out.println("7 response 200 body=idli");
    }
}
```

**Expected output**

```output
1 browser reads https://example.local/menu
2 DNS example.local -> 203.0.113.10
3 TCP handshake with 203.0.113.10 port 443
4 TLS handshake
5 HTTP GET /menu
6 server builds the menu
7 response 200 body=idli
```

## 2. DNS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: DNS
subtitle: Like Amazon showing the host turned into a documentation address
nodes: Host | Ask | Ip
captions: example.local | A | 203.0.113.10
pill: ok | focus
step: 1. Host | The host is example.local. | focus: 0
step: 2. Ask | The ask wants an A record, IPv4. | focus: 1
step: 3. Ip | The IP 203.0.113.10 is a documentation range. | focus: 2
:::

### 2.1 Name to number

:::steps
title: Name to number
subtitle: Like Amazon and Name to number
nodes: Host | Ask | Ip
captions: example.local | A | 203.0.113.10
pill: ok | focus
step: 1. Host | The host is example.local. | focus: 0
step: 2. Ask | The ask wants an A record, IPv4. | focus: 1
step: 3. Ip | The IP 203.0.113.10 is a documentation range. | focus: 2
:::

Line 2 is: 2 DNS example.local -> 203.0.113.10. An A record joins a name to IPv4. IPv4 is the dotted number. A resolver is the piece that asks. Here the resolver is a map, as in the earlier chapter, and this file did not write the map again. It printed the answer directly. 203.0.113.10 is a test range. An Amazon IP address was not written here. If the number is wrong, the other six lines go to the wrong machine. That is why DNS is second, the first network step.

A cache can keep an old answer. TTL is how long. This walk has no cache line, so the order stays clear. Say: a real browser can look at a cache, then ask. The lesson shows the answer directly. NXDOMAIN, meaning the name is not in the zone, is not the success path of this section. The last section will stop the walk there. Here the name was found.

### 2.2 No further step without a number

:::steps
title: No further step without a number
subtitle: Like Amazon and No further step without a number
nodes: Need | Have | Next
captions: IP | 203.0.113.10 | TCP
pill: ok | focus
step: 1. Need | TCP needs a number. | focus: 0
step: 2. Have | Line 2 has given the number. | focus: 1
step: 3. Next | Next is the handshake on line 3. | focus: 2
:::

TCP joins a number in this picture, not a hostname. The browser does DNS first, then sends SYN. If you write line 3 before line 2, the reader thinks the handshake is in the air. The print kept this order. Port 443 is on line 3, beside the number. A port alone is not enough. The same port exists on many machines. The machine is chosen by the IP address, and the program is chosen by the port.

IPv6 would be an AAAA record. It is not in this walk. Say: the lesson shows IPv4. Do not collapse the two families into one number. Amazon could have many addresses. We are not writing even one of theirs. A documentation number is enough to understand the order. The walk stays on IPv4 only.

## 3. TCP then TLS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: TCP then TLS
subtitle: Like Amazon showing encryption after the connection
nodes: Ip | Port | Tcp
captions: 203.0.113.10 | 443 | handshake
pill: ok | focus
step: 1. Ip | The IP is the number from line 2. | focus: 0
step: 2. Port | Port 443 is the usual door for HTTPS. | focus: 1
step: 3. Tcp | TCP on line 3 is the handshake, not the data yet. | focus: 2
:::

### 3.1 Handshake on port 443

:::steps
title: Handshake on port 443
subtitle: Like Amazon and Handshake on port 443
nodes: Ip | Port | Tcp
captions: 203.0.113.10 | 443 | handshake
pill: ok | focus
step: 1. Ip | The IP is the number from line 2. | focus: 0
step: 2. Port | Port 443 is the usual door for HTTPS. | focus: 1
step: 3. Tcp | TCP on line 3 is the handshake, not the data yet. | focus: 2
:::

Line 3: 3 TCP handshake with 203.0.113.10 port 443. The handshake is SYN, SYN-ACK, and ACK, with the numbers from the previous chapter. This file did not write seq=100 again, so the walk line stays short. The app sends bytes only after the connection is established. Port 443 means the program on this machine that listens for HTTPS. 80 would be HTTP, without TLS. We did not pick 80 in this walk, because the scheme is https. The right IP on the wrong port is still the wrong program.

The client has its own port too, ephemeral, for one connection. It is not on this line. The server port 443 is the fixed part of the story. The client port will arrive as 51515 in a later chapter. It is hidden here so the server's door stays clear in the seven lines. The two ports together identify the connection. One port alone does not.

### 3.2 The TLS handshake

:::steps
title: The TLS handshake
subtitle: Like Amazon and The TLS handshake
nodes: Tcp | Tls | Hide
captions: open | keys | path hidden
pill: ok | focus
step: 1. Tcp | TCP is the connection first. | focus: 0
step: 2. Tls | TLS on line 4 builds keys. | focus: 1
step: 3. Hide | After hide, the path does not stay plain on the wire. | focus: 2
:::

Line 4: 4 TLS handshake. TLS sits above TCP and below HTTP. Keys first, then the HTTP bytes are encrypted. A certificate checks the server's name, so you do not talk to the wrong machine if DNS or someone in the middle misleads you. This print has no certificate. A real cert for example.local was not built. Say: the order is TCP, then TLS, then HTTP. A certificate byte dump is a different question. On the wire, idli will not show, the ciphertext from the earlier HTTP chapter.

If TLS fails, do not start HTTP line 5. Ignoring a warning and continuing is the mistake a certificate is there to avoid. A failed TLS did not print in the lesson. The success path is line 5 after line 4. A stop is shown only when DNS itself is missing, in the last program. Two stops are different: no name, or a name but TLS did not agree. Do not call them one.

## 4. HTTP, the server, the response

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: HTTP, the server, the response
subtitle: Like Amazon showing 200 and a body after GET
nodes: Http | Server | Resp
captions: GET /menu | builds | 200 idli
pill: ok | focus
step: 1. Http | HTTP line 5 is GET /menu. | focus: 0
step: 2. Server | The server on line 6 builds the menu. | focus: 1
step: 3. Resp | The response on line 7 is status 200 and body idli. | focus: 2
:::

### 4.1 The last three lines

:::steps
title: The last three lines
subtitle: Like Amazon and The last three lines
nodes: Http | Server | Resp
captions: GET /menu | builds | 200 idli
pill: ok | focus
step: 1. Http | HTTP line 5 is GET /menu. | focus: 0
step: 2. Server | The server on line 6 builds the menu. | focus: 1
step: 3. Resp | The response on line 7 is status 200 and body idli. | focus: 2
:::

Line 5 is HTTP GET /menu. GET is the method, a read, and it does not send a body. The path is the one the browser took from the URL. Line 6 is server builds the menu. The server is the application that reads the request and builds the answer. It is not TCP. Line 7 is response 200 body=idli. Status code 200 means success. The body is the data, here idli. 404 would happen if the path were missing. We did not put 404 in this success walk. This is not an Amazon order page. idli is an example.

The whole walk in one breath: the browser reads the URL, DNS gives the number, TCP builds a connection on 443, TLS hides the bytes, HTTP GET asks, the server builds the menu, the response returns 200 and idli. Seven numbers, seven jobs. In an interview, say them in this order. Add the name QUIC or HTTP/2 only when someone asks. The default walk is these seven lines. Do not add a company's latency number.

### 4.2 Stop when the name is missing

:::steps
title: Stop when the name is missing
subtitle: Like Amazon and Stop when the name is missing
nodes: Browser | Nx | Stop
captions: missing.local | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Browser | The browser reads missing.local. | focus: 0
step: 2. Nx | NXDOMAIN is the DNS answer. | focus: 1
step: 3. Stop | Stop means TCP, TLS, and HTTP do not start. | focus: 2
:::

UrlFailDemo has five lines. 1 browser reads https://missing.local/menu. 2 DNS missing.local -> NXDOMAIN. stop before TCP. no TLS. no HTTP. NXDOMAIN means the name is not in the zone. Do not turn null into an address, which is what the DNS chapter said. Here the effect shows: no handshake without a number. People still try some old IP address. That is a guess. A guess can open the wrong shop. Do not write a fallback to some Amazon IP address. The print stops.

The only difference between the two programs is whether the name is found. example.local goes through seven lines. missing.local stops after two. Both are concept models. Neither turns example.local into a company. The next chapter is the port and the socket: 443, 80, 53, and the client's 51515. That is the door number. This chapter was the order of reaching those doors.

concept-model: missing.local NXDOMAIN, stop before TCP, no TLS, no HTTP. No address is invented.

```java UrlFailDemo.java run
public class UrlFailDemo {
    public static void main(String[] args) {
        // concept-model: DNS has no answer, so TCP, TLS, and HTTP never start.
        System.out.println("1 browser reads https://missing.local/menu");
        System.out.println("2 DNS missing.local -> NXDOMAIN");
        System.out.println("stop before TCP");
        System.out.println("no TLS");
        System.out.println("no HTTP");
    }
}
```

**Expected output**

```output
1 browser reads https://missing.local/menu
2 DNS missing.local -> NXDOMAIN
stop before TCP
no TLS
no HTTP
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I type a URL and I say seven steps: browser, DNS, TCP, TLS, HTTP, server, response. | The order stays fixed.
line: The scheme is https, the host is example.local, and the path is /menu. | Not an Amazon shop.
line: DNS gives 203.0.113.10, a documentation address, before any handshake. | No company IP address.
line: TCP connects on port 443, then TLS, then HTTP GET /menu. | Do not send GET in the open.
line: The server builds the menu and the response is 200 with body idli. | 200 means success.
line: On missing.local I stop at NXDOMAIN, before TCP, TLS, and HTTP. | I do not guess an old address.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The browser.** The first print line is: 1 browser reads https://example.local/menu. The browser has not touched the network yet. It split the string into scheme, host, and path. A query string, the part after ?, is not here. A fragment, after #, does not even go to the server. It stays inside the browser. We did not write a fragment. An Amazon product path is not here. Only /menu is here, so the later lines stay on one resource.
- **2. DNS.** Line 2 is: 2 DNS example.local -> 203.0.113.10. An A record joins a name to IPv4. IPv4 is the dotted number. A resolver is the piece that asks. Here the resolver is a map, as in the earlier chapter, and this file did not write the map again. It printed the answer directly. 203.0.113.10 is a test range. An Amazon IP address was not written here. If the number is wrong, the other six lines go to the wrong machine. That is why DNS is second, the first network step.
- **3. TCP then TLS.** Line 3: 3 TCP handshake with 203.0.113.10 port 443. The handshake is SYN, SYN-ACK, and ACK, with the numbers from the previous chapter. This file did not write seq=100 again, so the walk line stays short. The app sends bytes only after the connection is established. Port 443 means the program on this machine that listens for HTTPS. 80 would be HTTP, without TLS. We did not pick 80 in this walk, because the scheme is https. The right IP on the wrong port is still the wrong program.
- **4. HTTP, the server, the response.** Line 5 is HTTP GET /menu. GET is the method, a read, and it does not send a body. The path is the one the browser took from the URL. Line 6 is server builds the menu. The server is the application that reads the request and builds the answer. It is not TCP. Line 7 is response 200 body=idli. Status code 200 means success. The body is the data, here idli. 404 would happen if the path were missing. We did not put 404 in this success walk. This is not an Amazon order page. idli is an example.

## Practice Questions

1. What is the order of the seven lines?

:::answer
**Answer:** Browser, DNS, TCP port 443, TLS, HTTP GET /menu, server builds the menu, response 200 body=idli.

1. The scheme is https.
2. The host is example.local.
3. The path is /menu.

**Edges:** Do not reverse the order.
:::

2. What are the pieces of the URL?

:::answer
**Answer:** The scheme is the rule, the host is the name, the path is the resource. A fragment does not go to the server.

1. http assumes 80, https assumes 443.
2. There is no query here.
3. There is no Amazon path.

**Edges:** example.local is a study name.
:::

3. What does DNS give in this walk?

:::answer
**Answer:** example.local to 203.0.113.10. A documentation range. Not a company's IP address.

1. An A record is IPv4.
2. Without a number there is no TCP.
3. There is no cache line in this print.

**Edges:** The wrong number sends the later lines to the wrong machine.
:::

4. Why is TLS before HTTP?

:::answer
**Answer:** So the path and the body are not plain on the wire. TCP first, then TLS, then GET.

1. A certificate is not in this print.
2. Do not start GET if TLS fails.
3. 80 is not in this walk, because the scheme is https.

**Edges:** Ciphertext was in the earlier HTTP chapter.
:::

5. What are 200 and the body?

:::answer
**Answer:** 200 is the success status. The body is the data, idli. The server built the menu.

1. GET reads, and it does not send a body.
2. 404 is not in this success walk.
3. The server is not TCP.

**Edges:** Do not add a company's latency number.
:::

6. What stops on missing.local?

:::answer
**Answer:** DNS answers NXDOMAIN, then stop before TCP, no TLS, no HTTP.

1. Do not try an old IP address.
2. There is no Amazon IP address fallback.
3. Both programs are concept models.

**Edges:** A missing name and a TLS failure are different stops.
:::

## Assignment

Print seven lines: browser https://example.local/menu, DNS to 203.0.113.10, TCP port 443, TLS, HTTP GET /menu, server builds the menu, response 200 body=idli. Then on missing.local, after NXDOMAIN, stop before TCP, no TLS, no HTTP. Comment concept-model. Do not write an Amazon path or IP address. Do not open a socket.

## Q&A

:::qa
Which seven jobs happen, in order, when a URL is typed?
---
The browser reads the URL. DNS gives the name an IP address. TCP does the handshake on port 443. TLS encrypts. HTTP sends GET /menu. The server builds the menu. The response returns 200 and body idli.

Do not swap the order. A number is required before TLS. TLS comes before HTTP, or the path can stay in the open. example.local is not an Amazon shop. The address is a documentation range.
:::

:::qa
How are scheme, host, path, and fragment different?
---
The scheme is the rule, https or http. The host is the name, example.local. The path is the resource, /menu. A fragment after # stays inside the browser and does not go to the server.

http is port 80 and no TLS. https is port 443 and TLS. A query after ? is not here. An Amazon product path is not in this string.
:::

:::qa
How do line 2 and line 3 depend on each other?
---
Line 2 gives 203.0.113.10 from DNS. Line 3 does the handshake to that number on port 443. Without a number the handshake is in the air. A port alone does not choose the machine.

An A record is IPv4. IPv6 is not in this walk. The wrong IP address sends the later lines to the wrong machine. A company address was not written.
:::

:::qa
Where does TLS sit in this walk?
---
After TCP and before HTTP, line 4. Keys, then GET is encrypted. A certificate checks the name, and this print has no certificate.

If TLS fails, do not start GET. That stop is different from the NXDOMAIN stop. On NXDOMAIN, TCP itself does not start. idli does not show in the plain on the wire.
:::

:::qa
What do the server and the response mean?
---
The server is the application that builds the menu, line 6. It is not TCP. The response on line 7 is status 200 and body idli. 200 is success. GET did not send a body.

404 is not in the success walk. Say QUIC or HTTP/2 only when asked. Do not add a company's latency. idli is an example.
:::

:::qa
Where does missing.local cut the walk?
---
The browser reads the URL, DNS returns NXDOMAIN, then stop before TCP, no TLS, no HTTP. No name means no number, so no handshake.

Do not try an old IP address and do not write a fallback to a company's address. The example.local program goes through seven lines. Both are concept models.
:::


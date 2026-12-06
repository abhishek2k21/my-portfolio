---
title: "HTTP and HTTPS"
slug: http-and-https
section: cs-fundamentals
description: "A GET request and a 200 response. HTTPS is the same HTTP after TLS. On the wire, idli is cipher."
tags: [http, https, tls, status]
---

## Introduction

HTTP is an application protocol. The client sends a request and the server sends a response. The request line is a method, a path, and a version, such as GET /menu HTTP/1.1. A header is extra information, such as Host. A body is there when data must be sent. GET has no body. A response starts with a status line, such as 200 OK. This file is not a feed from LinkedIn. The path /menu is an example.

HTTPS is HTTP on top of TLS. TLS does a handshake first, then the HTTP bytes are encrypted. The word idli does not show on the wire. Ciphertext shows. The first program prints plain HTTP: the request, Host example.local, 200, and body idli. The second program prints TCP, TLS, then HTTP, then status 200, then ciphertext on the wire. example.local is not a real company. No socket opens.

## 1. The request

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The request
subtitle: Like LinkedIn showing a GET line and a Host header
nodes: Line | Header | Body
captions: GET | Host | none
pill: ok | focus
step: 1. Line | The line is method, path, and version. | focus: 0
step: 2. Header | The header Host is example.local. | focus: 1
step: 3. Body | The body is empty on GET. | focus: 2
:::

### 1.1 Three parts

:::steps
title: Three parts
subtitle: Like LinkedIn and Three parts
nodes: Line | Header | Body
captions: GET | Host | none
pill: ok | focus
step: 1. Line | The line is method, path, and version. | focus: 0
step: 2. Header | The header Host is example.local. | focus: 1
step: 3. Body | The body is empty on GET. | focus: 2
:::

The method says what to do. GET reads, POST sends, PUT changes, DELETE removes. The path is the resource, /menu. The version is HTTP/1.1. The Host header says which site, because one IP can have many names. Without Host the server can pick the wrong site. HttpTraceDemo prints this line and header. No body, because GET is not sending data. POST would have a body, such as a form. Not here.

A safe method means it does not change server state. GET is treated as safe. POST is not. Idempotent means one time or many times, the same effect. PUT and DELETE are often idempotent. POST is not. Twice means two orders. This meets the idempotent idea from delivery. When you choose an HTTP method, say these two words. The wrong method makes two orders on two clicks.

Plain HTTP: GET /menu HTTP/1.1, Host example.local, status 200, body idli. No socket.

```java HttpTraceDemo.java run
public class HttpTraceDemo {
    public static void main(String[] args) {
        // A minimal HTTP request and the status line that answers it.
        System.out.println("request GET /menu HTTP/1.1");
        System.out.println("header Host example.local");
        System.out.println("response HTTP/1.1 200 OK");
        System.out.println("body idli");
    }
}
```

**Expected output**

```output
request GET /menu HTTP/1.1
header Host example.local
response HTTP/1.1 200 OK
body idli
```

### 1.2 The status code

:::steps
title: The status code
subtitle: Like LinkedIn and The status code
nodes: 200 | 404 | 500
captions: ok | missing | server
pill: ok | focus
step: 1. 200 | 200 means the work succeeded. | focus: 0
step: 2. 404 | 404 means the resource was not found. | focus: 1
step: 3. 500 | 500 means a fault inside the server. | focus: 2
:::

Status codes come in three families. 2xx is success, 200 OK, 201 created. 4xx is the client's fault, 400 bad request, 401 not logged in, 403 refused, 404 not found, 429 too many requests. 5xx is the server's fault. Our print is 200 because the menu was found. 404 happens when the path is wrong. 500 happens when the server hits an exception. On 500 the client may think about a retry. On 404 it should fix the path. Do not retry blindly on both.

The body is the response data, here idli. The Content-Type header says whether this is text or JSON. We did not print that header, so the line stays short. In an interview, say: status first, then headers, then body. The wrong order breaks a parser. HTTP/1.1 is text. HTTP/2 is binary frames, and the idea is the same. Here the text is 1.1.

## 2. HTTPS

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: HTTPS
subtitle: Like LinkedIn showing HTTP hidden after the TLS handshake
nodes: Tcp | Tls | Http
captions: connected | handshake | inside
pill: ok | focus
step: 1. Tcp | TCP connects first. | focus: 0
step: 2. Tls | The TLS handshake builds keys. | focus: 1
step: 3. Http | HTTP GET runs inside that. | focus: 2
:::

### 2.1 TLS first

:::steps
title: TLS first
subtitle: Like LinkedIn and TLS first
nodes: Tcp | Tls | Http
captions: connected | handshake | inside
pill: ok | focus
step: 1. Tcp | TCP connects first. | focus: 0
step: 2. Tls | The TLS handshake builds keys. | focus: 1
step: 3. Http | HTTP GET runs inside that. | focus: 2
:::

HttpsExtraDemo's order is: TCP connected, TLS handshake done, HTTP GET /menu inside TLS, status 200, wire shows ciphertext. Without TLS the first program shows idli. With TLS the wire does not show idli. A router in the middle cannot read the path. That was end to end in the OSI chapter. A certificate proves the server's name. There is no certificate for example.local here. There is no handshake byte either. The order is enough.

The TLS version and the cipher suite are not here. The old SSL name is TLS now. When people say SSL, keep the meaning TLS, not the old broken protocol. If a certificate expires, the browser shows a warning. We did not print a warning. Say: the name must match, or you can talk to the wrong server. We are not showing their certificate.

TCP, then TLS, then HTTP. Status 200. The wire shows ciphertext, not idli.

```java HttpsExtraDemo.java run
public class HttpsExtraDemo {
    public static void main(String[] args) {
        // HTTPS is HTTP after TLS. The wire carries ciphertext, not the word idli.
        System.out.println("TCP connected");
        System.out.println("TLS handshake done");
        System.out.println("HTTP GET /menu inside TLS");
        System.out.println("status 200");
        System.out.println("wire shows ciphertext");
    }
}
```

**Expected output**

```output
TCP connected
TLS handshake done
HTTP GET /menu inside TLS
status 200
wire shows ciphertext
```

### 2.2 Cookie and cache

:::steps
title: Cookie and cache
subtitle: Like LinkedIn and Cookie and cache
nodes: Cookie | Cache | Care
captions: session | 304 | private
pill: ok | focus
step: 1. Cookie | A cookie is a small token kept by the client. | focus: 0
step: 2. Cache | A cache can reuse an old response. | focus: 1
step: 3. Care | Do not leave private data in a shared cache. | focus: 2
:::

A cookie is small data from the server that the browser sends back on the next request. A session id is kept here. The HttpOnly flag stops JavaScript from reading the cookie. The Secure flag sends it only on HTTPS. We did not print a cookie. The names are enough. Do not put a session in the URL. It leaks into logs. Keep it in the cookie header.

Cache-Control says how long a response may be kept. 304 Not Modified says do not send the body again. The old one is fine. This saves bandwidth. Do not put a public cache on a private page, or another user can see your menu. The Redis cache was different. It sat by the server. Here the cache is the browser. Both can be stale. Do not call them one.

## 3. The wrong status

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The wrong status
subtitle: Like LinkedIn showing 200 and an error kept apart
nodes: Ok | Empty | Lie
captions: 200 | body | error inside
pill: ok | focus
step: 1. Ok | Say 200 only when the work really happened. | focus: 0
step: 2. Empty | An empty body can still be 200, but it is not an error. | focus: 1
step: 3. Lie | A lie is an error JSON inside 200. | focus: 2
:::

### 3.1 200 means data

:::steps
title: 200 means data
subtitle: Like LinkedIn and 200 means data
nodes: Ok | Empty | Lie
captions: 200 | body | error inside
pill: ok | focus
step: 1. Ok | Say 200 only when the work really happened. | focus: 0
step: 2. Empty | An empty body can still be 200, but it is not an error. | focus: 1
step: 3. Lie | A lie is an error JSON inside 200. | focus: 2
:::

Many APIs hide an error in the body of a 200. The client thinks it succeeded, then a field is missing. Keep the status true. 4xx means the client should fix it. 5xx means the server should fix it. 200 is for when the data is like menu idli. Our body is idli, not an error. This small honesty saves a lot of debugging.

A redirect 301 or 302 gives another URL. The browser itself makes a new request. We did not show a redirect. A loop forms when two URLs send each other. One redirect is enough as an example, not in the code. Say: 3xx means do not stay here, go there.

### 3.2 Timeout

:::steps
title: Timeout
subtitle: Like LinkedIn and Timeout
nodes: Wait | Retry | Stop
captions: slow | once | limit
pill: ok | focus
step: 1. Wait | Wait means the client should stop if the server does not answer. | focus: 0
step: 2. Retry | Retry only a safe method, or an idempotent one. | focus: 1
step: 3. Stop | Stop means unlimited retries make the server sicker. | focus: 2
:::

A timeout is how long the client waits. After that, an error. You can retry GET once. Do not retry POST unless there is an idempotency key. Otherwise two orders. If 429 arrives, do not retry immediately. Wait a little. This meets the Redis rate. Here the word is HTTP. There is no clock in this program, so a timeout did not print.

Connection reuse is HTTP/1.1 keep-alive. Many requests on one TCP. The handshake cost is saved. HTTP/2 has many streams on one connection. The idea: do not open TCP again and again. We showed one request. A second request can sit on the same connection. Not in the code. The name is enough.

## 4. Next is DNS

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Next is DNS
subtitle: Like LinkedIn showing the Host name kept before the address
nodes: Name | Not | Next
captions: host | a company | dns
pill: ok | focus
step: 1. Name | The name is in the Host header. | focus: 0
step: 2. Not | This is not a company's site. | focus: 1
step: 3. Next | Next, DNS will turn this name into an address. | focus: 2
:::

### 4.1 example.local

:::steps
title: example.local
subtitle: Like LinkedIn and example.local
nodes: Name | Not | Next
captions: host | a company | dns
pill: ok | focus
step: 1. Name | The name is in the Host header. | focus: 0
step: 2. Not | This is not a company's site. | focus: 1
step: 3. Next | Next, DNS will turn this name into an address. | focus: 2
:::

The account of the HTTP chapter: GET /menu HTTP/1.1, Host example.local, 200, body idli. On HTTPS the same request is inside TLS, and the wire is ciphertext. 200 means the data is real. Cookie and cache are names, not a print. We are not writing their path.

The next chapter is DNS. The browser turns the Host name into an IP, then TCP. Without DNS, nobody knows which machine should receive the GET. The address of example.local in the next program will be a documentation range. Right now there is only the name. No live lookup runs in this file.

### 4.2 What is on the wire

:::steps
title: What is on the wire
subtitle: Like LinkedIn and What is on the wire
nodes: Plain | Cipher | Same
captions: idli | hidden | 200
pill: ok | focus
step: 1. Plain | Plain HTTP shows the body idli. | focus: 0
step: 2. Cipher | Cipher hides it on HTTPS. | focus: 1
step: 3. Same | The same status 200 is in both. | focus: 2
:::

The only difference between the two programs is TLS. The request is the same. The status is the same. The wire is different. In an interview, show these two prints together. Then say the certificate name must match. Then say do not hide an error inside 200. Three points. A company's certificate fingerprint is not here.

The method GET is safe in this example. POST would have a body, and two clicks would be two orders. An idempotency key would then be required. Here we are reading a menu, not writing. That is why GET. Do not change the demo with the wrong method. The body stays empty.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The request line is GET /menu HTTP/1.1, and the Host is example.local. | No body on GET.
line: Status 200 means the body idli is real data, not a hidden error. | 404 is a missing path.
line: HTTPS is HTTP after TLS. The wire shows ciphertext, not idli. | End to end.
line: I retry GET. I do not retry POST without an idempotency key. | Two clicks, two orders.
line: A cookie is not a session in the URL. URLs leak into logs. | HttpOnly and Secure.
line: example.local is a study name. It is not a company's path. | No socket opened.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The request.** The method says what to do. GET reads, POST sends, PUT changes, DELETE removes. The path is the resource, /menu. The version is HTTP/1.1. The Host header says which site, because one IP can have many names. Without Host the server can pick the wrong site. HttpTraceDemo prints this line and header. No body, because GET is not sending data. POST would have a body, such as a form. Not here.
- **2. HTTPS.** HttpsExtraDemo's order is: TCP connected, TLS handshake done, HTTP GET /menu inside TLS, status 200, wire shows ciphertext. Without TLS the first program shows idli. With TLS the wire does not show idli. A router in the middle cannot read the path. That was end to end in the OSI chapter. A certificate proves the server's name. There is no certificate for example.local here. There is no handshake byte either. The order is enough.
- **3. The wrong status.** Many APIs hide an error in the body of a 200. The client thinks it succeeded, then a field is missing. Keep the status true. 4xx means the client should fix it. 5xx means the server should fix it. 200 is for when the data is like menu idli. Our body is idli, not an error. This small honesty saves a lot of debugging.
- **4. Next is DNS.** The account of the HTTP chapter: GET /menu HTTP/1.1, Host example.local, 200, body idli. On HTTPS the same request is inside TLS, and the wire is ciphertext. 200 means the data is real. Cookie and cache are names, not a print. We are not writing their path.

## Practice Questions

1. What is the request line of GET /menu?

:::answer
**Answer:** GET /menu HTTP/1.1, Host example.local, no body.

1. The method is GET.
2. The path is /menu.
3. Without Host the wrong site can be chosen.

**Edges:** POST would have a body. Not here.
:::

2. What is the difference between 200 and 404?

:::answer
**Answer:** 200 means the data was found. 404 means the path was not found. 500 is the server's fault.

1. The body idli is with 200.
2. On 404, fix the path.
3. Do not hide an error inside 200.

**Edges:** 4xx is the client. 5xx is the server.
:::

3. What does the wire show on HTTPS?

:::answer
**Answer:** Ciphertext, not idli. The status is still 200.

1. First TCP, then TLS, then HTTP.
2. A router cannot read the path.
3. The certificate name must match.

**Edges:** SSL is an old name. Keep the meaning TLS.
:::

4. Why is a GET retry safe?

:::answer
**Answer:** GET does not change state. POST twice can make two orders.

1. Idempotent means the same effect many times.
2. PUT is often idempotent.
3. Do not retry immediately on 429.

**Edges:** A timeout did not print in this program.
:::

5. Why is a cookie better than a session in the URL?

:::answer
**Answer:** A URL leaks into logs. A cookie stays in a header.

1. HttpOnly stops JavaScript.
2. Secure means HTTPS only.
3. There is no cookie in the print.

**Edges:** Do not put a public cache on a private page.
:::

6. Why is example.local not a company?

:::answer
**Answer:** It is a study name. It is not a LinkedIn path.

1. The address comes in the next chapter.
2. No socket opened.
3. The body idli is an example.

**Edges:** A certificate was not shown here.
:::

## Assignment

Print plain HTTP: GET /menu HTTP/1.1, Host example.local, 200, body idli. Then the HTTPS order: TCP, TLS, GET inside TLS, 200, ciphertext on the wire. In a comment, say do not hide an error in a 200 body, and do not retry POST without an idempotency key. Do not open a socket.

## Q&A

:::qa
What are the three parts of an HTTP request?
---
The request line: method, path, version. Headers, such as Host. A body, when there is data. GET has no body. Without Host, one IP can choose the wrong site.

A response starts with the status, then headers, then the body. On 200, idli. 404 is the path. 500 is the server. Do not hide an error inside 200.
:::

:::qa
What does HTTPS do that HTTP does not?
---
The TLS handshake comes first, then HTTP is encrypted. On the wire, not idli, ciphertext. The status 200 can stay the same. A router in the middle cannot read the path.

A certificate proves the server's name. A warning appears on expiry or a mismatch. Keep the old SSL name as meaning TLS. A certificate did not print here.
:::

:::qa
What is the retry difference between GET and POST?
---
GET is safe. It does not change state. One retry can be fine. POST twice can make two orders unless there is an idempotency key.

Do not retry immediately on 429. Wait a little. A timeout needs a clock, and it did not print in this program. A blind retry makes the server sicker.
:::

:::qa
How are a cookie and a browser cache different?
---
A cookie is a small token sent back on the next request, for a session. A cache reuses an old response, saving the body with 304.

HttpOnly and Secure flags expose the cookie less. Do not put a session in the URL. Do not put a public cache on a private page. The Redis cache sat by the server. This one is the browser.
:::

:::qa
What do the status families mean?
---
2xx is success. 3xx means go somewhere else. 4xx means the client should fix it, 404 the path, 429 the rate. 5xx means the server should fix it. 200 is for when the data is true.

A redirect loop is two URLs sending each other. We did not print 3xx. The client should choose an action from the family, not a blind retry.
:::

:::qa
Why is example.local not treated as a company?
---
It is a study Host. Not a LinkedIn path. The body idli is an example. No socket opened and no certificate was shown.

The next chapter will give this name an address, in a documentation range. Right now only the HTTP shape is here. A company's fingerprint is not here.
:::


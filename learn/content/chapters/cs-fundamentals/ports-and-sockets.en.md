---
title: "Ports and sockets"
slug: ports-and-sockets
section: cs-fundamentals
description: "53 is DNS, 80 is HTTP, 443 is HTTPS, and the client port is 51515. A socket is an IP address plus a port. Nothing binds."
tags: [port, socket, listen, ephemeral]
---

## Introduction

A port is a number that picks the program on a machine. The range is 0 to 65535, because the number is 16 bits. Well-known ports are the small numbers people already agree on: 53 for DNS, 80 for HTTP, 443 for HTTPS. An ephemeral port is a high number the client takes for one connection. In this lesson that number is fixed at 51515, so the print does not change. A real operating system picks some free high port, and the number can change every run. A Zerodha login port is not here. We are not connecting to their server.

A socket is one end: an IP address, a port, and a protocol. The protocol is TCP or UDP. A connection is a pair of sockets, client and server. Listen means the server socket waits. Accept means one incoming connection was taken and reading and writing can start. Bind means attaching a socket to an address and a port. This chapter does not bind. SocketTraceDemo says concept-model in the comment, because no real port opens. PortMapDemo only prints names. 203.0.113.10 and 198.51.100.20 are both documentation ranges.

## 1. Well-known ports

### 1.1 Three doors

PortMapDemo prints four lines: port 53 DNS, port 80 HTTP, port 443 HTTPS, ephemeral client port 51515. This program does not pretend to be a server. The comment says it does not open these ports. DNS questions arrive on 53, often UDP, sometimes TCP. Plain HTTP sits on 80. HTTPS sits on 443, which means HTTP after TLS. The scheme chose the port in the URL chapter. Here the same number stands alone, so you can remember it. We do not know their extra ports and we are not writing them.

Ports from 0 to 1023 are often treated as privileged. Binding them usually needs extra permission on the machine. We did not bind at all, so the permission question does not come up. A high number such as 8080 is often used by an app without that permission, during development. The lesson's server number is 443, in the story. 8080 did not print. The right IP address on the wrong port is still the wrong program, the same point as the URL walk.

Names only: 53 DNS, 80 HTTP, 443 HTTPS, client 51515. No port is opened.

```java PortMapDemo.java run
public class PortMapDemo {
    public static void main(String[] args) {
        // Names of well-known ports. This program does not open any of them.
        System.out.println("port 53 DNS");
        System.out.println("port 80 HTTP");
        System.out.println("port 443 HTTPS");
        System.out.println("ephemeral client port 51515");
    }
}
```

**Expected output**

```output
port 53 DNS
port 80 HTTP
port 443 HTTPS
ephemeral client port 51515
```

### 1.2 The client port

When a client talks to a server, it has its own port. The server listens on 443. The client sends from 51515 in this print. Together they identify the connection. Two browsers can reach the same server port 443 from different client ports. The server keeps them apart. If the client port is also the same and the IP address is the same, it is one connection. The lesson wrote 51515 because a random call would change the print. Say: the number is frozen, the operating system is not.

Ephemeral means a short life. When the connection closes, that number can return to the pool, after TIME_WAIT, which was a name in the TCP chapter. A wait does not print here. Do not treat 51515 as the client port forever. The next connection can be 51516 on a real machine. In an interview, say the difference: well-known belongs to the server, ephemeral belongs to the client.

## 2. The socket

### 2.1 Two ends

The first two lines of SocketTraceDemo are: server socket 203.0.113.10:443 listen, client socket 198.51.100.20:51515. The colon joins the IP address and the port. 203.0.113.10 is the same documentation server as in the URL walk. 198.51.100.20 is a second documentation range, for the client. Neither is a real Zerodha machine. Assume the protocol is TCP on this line, because GET is read later. A UDP socket can exist too, and it is not in this trace. Four things identify the ends: two IP addresses, two ports. The protocol is the fifth.

A file descriptor is the operating system's number that points at a socket inside a process. We did not print that number. Java has Socket and ServerSocket classes that really bind. We did not use them. The print is a string. If you call those classes here, the program can block on a port or ask for permission. The lesson stays deterministic because it is a string, not a network.

concept-model: server 203.0.113.10:443 listen, client 198.51.100.20:51515, accept, read GET /menu, write 200. No bind.

```java SocketTraceDemo.java run
public class SocketTraceDemo {
    public static void main(String[] args) {
        // concept-model: sockets named as ip and port. Nothing binds a real port.
        System.out.println("server socket 203.0.113.10:443 listen");
        System.out.println("client socket 198.51.100.20:51515");
        System.out.println("accept connection");
        System.out.println("read GET /menu");
        System.out.println("write 200");
    }
}
```

**Expected output**

```output
server socket 203.0.113.10:443 listen
client socket 198.51.100.20:51515
accept connection
read GET /menu
write 200
```

### 2.2 Listen and accept

The last three lines are: accept connection, read GET /menu, write 200. The listen socket stays, and accept hands back a new connected socket in this picture. If many clients come, the listen socket accepts again and again. We showed one client. The backlog is the line of connections waiting for accept. A backlog number did not print, because there is no queue. Say: listen is the door, accept is one guest. Do not treat them as one object.

Read and write happen on the connected socket, not on the listen socket. GET /menu is the same request as line 5 of the URL walk. 200 is the same success status. The body idli is not written in this trace, so the socket question stays separate. If you want the whole page, look at the URL program. Here the question is which IP address and which port. The flavor of the data already arrived earlier.

## 3. What did not bind

### 3.1 The concept model

concept-model is written because the print looks like a server and is not one. No thread slept on accept. No firewall rule changed. There is no port conflict, because the port was never taken. If two students bind real 443 on the same machine, the second fails. In the lesson both prints must stay the same. The string is that guarantee. This program does not go to Zerodha on 443. The address is documentation.

localhost, 127.0.0.1, is your own machine. We did not choose it either, so nobody can say the program took a port on your laptop. A documentation range is not a lesson shop even if a packet were sent. And we sent no packet. Say both: the address is a fake target, and the call never happened.

### 3.2 A UDP socket is different

A TCP socket is the end of a connection. A UDP socket is a number where a datagram arrives, without a handshake. Port 53 is often UDP. Port 443 in this trace is TCP, because HTTPS wants a connection. The same number 53 can also be open on TCP for DNS, for a large answer. A port without a protocol is incomplete. In an interview, say five things: client IP address, client port, server IP address, server port, protocol.

NAT, network address translation, on a home router turns a private address into one public address and can change the port too. We did not print NAT. The documentation addresses are already public-looking test numbers, not private 10.x. Say: NAT happens on a real path, not in this string. Do not push it into the definition of a socket.

## 4. The interview

### 4.1 Thirty seconds

The speaking order: a port is a 16-bit number. 53, 80, and 443 are well-known. 51515 is the lesson's ephemeral number. A socket is one end. A connection is two sockets. Listen is the wait. Accept is one client. Read and write are on the connected socket. Then say the print is a string, not the ServerSocket class, and concept-model is there where it looks like a server. A Zerodha host was not touched. That is under fifty seconds if you do not change the examples.

A wrong answer is that a socket is only a port, or that 443 is always open on your machine, or that 51515 is every client's permanent number. All three are wrong. A port alone is not a socket. 443 is open only when someone binds. 51515 is the lesson's choice. Remember these three corrections. Without them the diagram looks unfinished.

### 4.2 The whole journey

The URL walk gave the order from the browser to the response. DNS gave the name 203.0.113.10. TCP gave three messages. HTTP gave GET and 200. This chapter sits them on a socket: server 203.0.113.10:443, client 198.51.100.20:51515, accept, GET, 200. One story, separate questions. Do not merge the questions. Show the print that was asked for.

There is no live lab later in this module. If you ever write a real server, then use ServerSocket, bind, and a port that is free, and only on your own machine. Do not send a packet at a documentation address and do not make a company's 443 the test target. Up to here a string was enough. The print is deterministic. That is the account for the exam.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Port 53 is DNS, 80 is HTTP, and 443 is HTTPS. | The program does not open them.
line: 51515 is a fixed ephemeral client port for this lesson. | A real OS may pick another.
line: A socket is an IP address, a port, and a protocol. A connection is two sockets. | Documentation addresses only.
line: Listen is the door. Accept is one guest. Read is on the connected socket. | One client in the print.
line: I did not bind. The trace is a concept model, a string, not ServerSocket. | No Zerodha host.
line: Five words: client IP, client port, server IP, server port, protocol. | NAT is not in the string.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Well-known ports.** PortMapDemo prints four lines: port 53 DNS, port 80 HTTP, port 443 HTTPS, ephemeral client port 51515. This program does not pretend to be a server. The comment says it does not open these ports. DNS questions arrive on 53, often UDP, sometimes TCP. Plain HTTP sits on 80. HTTPS sits on 443, which means HTTP after TLS. The scheme chose the port in the URL chapter. Here the same number stands alone, so you can remember it. We do not know their extra ports and we are not writing them.
- **2. The socket.** The first two lines of SocketTraceDemo are: server socket 203.0.113.10:443 listen, client socket 198.51.100.20:51515. The colon joins the IP address and the port. 203.0.113.10 is the same documentation server as in the URL walk. 198.51.100.20 is a second documentation range, for the client. Neither is a real Zerodha machine. Assume the protocol is TCP on this line, because GET is read later. A UDP socket can exist too, and it is not in this trace. Four things identify the ends: two IP addresses, two ports. The protocol is the fifth.
- **3. What did not bind.** concept-model is written because the print looks like a server and is not one. No thread slept on accept. No firewall rule changed. There is no port conflict, because the port was never taken. If two students bind real 443 on the same machine, the second fails. In the lesson both prints must stay the same. The string is that guarantee. This program does not go to Zerodha on 443. The address is documentation.
- **4. The interview.** The speaking order: a port is a 16-bit number. 53, 80, and 443 are well-known. 51515 is the lesson's ephemeral number. A socket is one end. A connection is two sockets. Listen is the wait. Accept is one client. Read and write are on the connected socket. Then say the print is a string, not the ServerSocket class, and concept-model is there where it looks like a server. A Zerodha host was not touched. That is under fifty seconds if you do not change the examples.
- **5. Edge.** An extra company port was not written.

## Practice Questions

1. What are 53, 80, and 443 for?

:::answer
**Answer:** 53 is DNS, 80 is HTTP, 443 is HTTPS. The lesson client port is 51515.

1. The program does not open the port.
2. 53 is often UDP.
3. 443 wants a TCP connection.

**Edges:** An extra company port was not written.
:::

2. What identifies a socket?

:::answer
**Answer:** IP address, port, and protocol. A connection is a pair of sockets.

1. Server 203.0.113.10:443.
2. Client 198.51.100.20:51515.
3. Both are documentation addresses.

**Edges:** A file descriptor did not print.
:::

3. Why are listen and accept different?

:::answer
**Answer:** Listen is the door. Accept is one client. Read happens on the connected socket.

1. A backlog number did not print.
2. One client was shown.
3. GET /menu is the line from the URL walk.

**Edges:** The body idli is not in this trace.
:::

4. Why is 51515 ephemeral?

:::answer
**Answer:** A high client port, fixed in the lesson. An OS can change it on a real run.

1. A random call would change the print.
2. Well-known belongs to the server.
3. Two clients can reach the same 443 from different ports.

**Edges:** TIME_WAIT did not print here.
:::

5. Why was there no bind?

:::answer
**Answer:** A string is deterministic. A real 443 brings a conflict and a permission.

1. The ServerSocket class was not used.
2. A firewall did not change.
3. It did not go to Zerodha.

**Edges:** 127.0.0.1 was not chosen either.
:::

6. What are the five things of a connection?

:::answer
**Answer:** Client IP address, client port, server IP address, server port, protocol.

1. There is no handshake on UDP.
2. NAT is not in this string.
3. The same port can differ on TCP and UDP.

**Edges:** Private 10.x was not used.
:::

## Assignment

Print four port lines: 53 DNS, 80 HTTP, 443 HTTPS, ephemeral client port 51515. Then the socket trace: server 203.0.113.10:443 listen, client 198.51.100.20:51515, accept, read GET /menu, write 200. Write concept-model in the program that looks like a server. Do not call ServerSocket. Do not write a Zerodha host.

## Q&A

:::qa
What do a port and the well-known numbers mean?
---
A port is a 16-bit number, 0 to 65535, that picks the program. 53 is DNS, 80 is HTTP, 443 is HTTPS. 51515 is the lesson's client port, ephemeral, fixed so the print stays the same.

0 to 1023 are privileged. We did not bind, so no extra permission is needed. 8080 did not print. An extra Zerodha port was not written.
:::

:::qa
What is the difference between a socket and a connection?
---
A socket is one end: IP address, port, protocol. A connection is a pair of sockets. Server 203.0.113.10:443 and client 198.51.100.20:51515. Both are documentation addresses.

A file descriptor is the operating system's number, and it did not print. Java's Socket class was not used. A UDP socket is not in this trace, because GET assumes TCP.
:::

:::qa
How are listen, accept, and read different?
---
Listen is the wait, the door. Accept takes one client and returns a connected socket. Read and write are on that connected socket, not on the listen socket.

There is no backlog number. There is one client. GET /menu and 200 belong to earlier chapters. The body idli is left out of this trace on purpose.
:::

:::qa
Why is concept-model on the socket trace?
---
The print looks like a server and is not one. No thread slept, no port was taken, no firewall changed. A string keeps the print the same every run.

If two people bind real 443, the second fails. The lesson does not want that conflict. The program does not go to Zerodha on 443. 127.0.0.1 was not chosen either.
:::

:::qa
How are a TCP socket and a UDP socket different on one port?
---
TCP is the end of a connection, with listen and accept. UDP is a number for a datagram, without a handshake. The same number 53 can be a different socket on each protocol.

Five things: client IP address, client port, server IP address, server port, protocol. NAT can change a port on a real path. NAT is not in this string.
:::

:::qa
Why should the URL walk and this chapter stay apart?
---
The URL is the order of seven lines, from the browser to the response. This chapter is the door number and two sockets. It is one story, and the questions are separate.

Show the print that was asked for. There is no live lab later. If there is a real server, use your own machine, a free port, and not a company's 443 as the target.
:::


---
title: "OSI and TCP/IP"
slug: osi-and-tcpip
section: cs-fundamentals
description: "Seven OSI layers and four TCP/IP layers. A packet goes down and comes back up. There is no wire."
tags: [osi, tcpip, layers, network]
---

## Introduction

OSI is a model, seven layer names, so people can split a packet's trip into separate jobs. A layer is one part of the work, not the whole app. TCP/IP does the same trip in fewer names: application, transport, internet, and link. This file is not a tile server from Google Maps. The program prints lines. No socket opens. Bits do not go onto a wire.

The first program takes hello down seven layers: application, presentation, session, transport, network, data link, and physical. Then bits on the wire, then back up to application hello. The second program takes the same GET /menu down four TCP/IP names and reaches the peer application. Menu here is an example path, not a company's private API.

## 1. Seven names

### 1.1 The downward order

Application is what the user sees, such as GET or hello. Presentation is the old place for format and encryption. Session names the conversation of a connection. Transport is port and reliability, and TCP sits here. Network finds a machine by an IP address. Data link is one hop, a MAC address, a frame. Physical is the bit, a cable or a radio. Memorizing seven names is not enough. Say one job for each name. LayerWalkDemo prints this order, down 1 through down 7.

On the way down each layer adds its header. On the way up it is removed. So the receiver walks the opposite order: physical first, application last. The program prints only one line upward, up physical then application hello, so you remember the reverse. A byte dump of every header is not here. The idea is encapsulation of headers, not the OOP encapsulation. The name is the same. The meaning is hiding inside the packet.

Hello goes down seven layers, onto bits, then back up to the application.

```java LayerWalkDemo.java run
public class LayerWalkDemo {
    public static void main(String[] args) {
        // A short hello walks down seven OSI layers. The peer walks back up.
        String[] layers = {"application", "presentation", "session", "transport", "network", "data link", "physical"};
        for (int i = 0; i < layers.length; i++) {
            System.out.println("down " + (i + 1) + " " + layers[i]);
        }
        System.out.println("bits on the wire");
        System.out.println("up physical then application hello");
    }
}
```

**Expected output**

```output
down 1 application
down 2 presentation
down 3 session
down 4 transport
down 5 network
down 6 data link
down 7 physical
bits on the wire
up physical then application hello
```

### 1.2 Which ones are alive today

Applications today say TCP and IP directly. Presentation and session are rarely separate products. Their work moved into TLS and into the app. If someone still asks for OSI, the seven names should be in the right order. The wrong order, such as network below physical, breaks the packet. Remember the order: down from application to physical. Up is the reverse.

A map tile request uses these same layers. The app asks for a tile. Transport keeps it in TCP. Network takes it to the server by IP. Link is one hop. Physical is radio or cable. We are not writing their tile size. The path /menu is an example, not their URL.

## 2. Four names

### 2.1 From application to link

TcpIpWalkDemo goes down four lines: application HTTP GET /menu, transport TCP, internet IP, link ethernet. Then the peer application receives GET /menu. Link is written as ethernet here, one example. Wi-Fi is also link. The internet layer's name matches the network layer in OSI. Transport is the same TCP. The application holds HTTP, DNS, and much more. Four names are a summary of seven, not a replacement when someone asks for seven.

A peer means the same layer on the other side. The application talks to the peer application, and the middle layers stay hidden from them. That is why you write HTTP and not the cable. The cable is still required. The model hides it so you can change one layer. Change ethernet for Wi-Fi, and GET can stay the same. That is the benefit of layering.

GET /menu goes down through application, TCP, IP, and ethernet, and reaches the peer application.

```java TcpIpWalkDemo.java run
public class TcpIpWalkDemo {
    public static void main(String[] args) {
        // TCP/IP uses fewer names for the same trip down the stack.
        System.out.println("application HTTP GET /menu");
        System.out.println("transport TCP");
        System.out.println("internet IP");
        System.out.println("link ethernet");
        System.out.println("peer application receives GET /menu");
    }
}
```

**Expected output**

```output
application HTTP GET /menu
transport TCP
internet IP
link ethernet
peer application receives GET /menu
```

### 2.2 Each header is a different job

Do not mix three addresses. Port 443 chooses the application, the TLS one. An IP address chooses the machine, such as a documentation address in a later chapter. A MAC address is the hardware address of one local hop, and it changes after a router. A packet can take a new MAC on every hop and keep the same IP. So do not call MAC end to end. IP is end to end in this simple picture. The port is end to end too, up to the application.

The PDU name shows up on exams. Application data, a transport segment, a network packet, a link frame, physical bits. Memorizing the name is less important than the job. The job is that the header grows on the way down. We did not print PDU. If someone asks: a segment is TCP, a packet is IP, a frame is the link. Three words.

## 3. What the model does not do

### 3.1 No packet left

These programs do not use a network interface. There is no DNS lookup and no TCP handshake. Those are later chapters. Here only the order of names. If you think hello reached a server, that is wrong. The print is local. The concept is adding a header on the way down and removing it on the way up. The implementation comes later.

OSI is sometimes mistaken for a protocol suite. It is a model. The TCP/IP suite actually runs. Do not call them one product. A model is for asking: which layer owns this job? A suite is code. This difference saves you from a wrong byte dump in an interview, because the model is not a packet you can capture.

### 3.2 Where security sits

HTTPS opens in the next chapter. Here this much: TLS encrypts application data before giving it to TCP. Link layer encryption, such as a Wi-Fi password, is only one hop. It can open after a router. End to end needs TLS. In OSI people put it near presentation. In TCP/IP it is a practical place below the application and above transport. Fighting over the name matters less than keeping the place right.

A firewall often filters at transport or network, by port and IP. It does not see the whole application meaning when TLS is on, because the bytes are cipher. So allowing only port 443 cannot see the HTTP path. Say this limit. Security is not one layer. Each layer has a different question.

## 4. Next is HTTP

### 4.1 The order of names

Both programs are one trip. Seven names are the model. Four names are the suite's language. GET /menu went down and came back to the peer, in the print. No tile was downloaded. We are not calling their server. The next chapter is the HTTP request and TLS for HTTPS.

In an interview, seven names in one breath, then one job for each, then the map to four names. Say port, IP, and MAC as three different addresses. IP and port are end to end. MAC is one hop. That is a fifty second answer. Do not start a byte dump until someone asks.

### 4.2 What has not happened yet

This chapter only gave the order. DNS, the TCP handshake, and the HTTP status are still ahead. Do not stuff them in here. Each chapter is one question. Here the question is the layer's name and its job. The next question is what a request looks like and where TLS sits. Then DNS. Then TCP and UDP. Then the whole URL. Then the port and the socket. Do not throw one question into the next chapter.

The path /menu and hello are both examples. Not a company's internal path. A documentation address has not arrived yet. When it does, it will be a test range such as 203.0.113, not a real machine. Right now there are only names. The next chapter opens the request line, and DNS gives the address after that. The packet did not leave here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: OSI goes down from application to physical, seven names. | Up is the reverse.
line: TCP/IP says application, transport, internet, and link. | A summary, not a replacement.
line: A port chooses the app. An IP address chooses the machine. A MAC address is one hop. | Do not mix them.
line: TLS is end to end. A Wi-Fi password is one hop. | HTTPS comes next.
line: OSI is a model. TCP/IP is the suite that runs. | Do not call them one product.
line: This print did not open a socket. | The packet stayed local.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Seven names.** Application is what the user sees, such as GET or hello. Presentation is the old place for format and encryption. Session names the conversation of a connection. Transport is port and reliability, and TCP sits here. Network finds a machine by an IP address. Data link is one hop, a MAC address, a frame. Physical is the bit, a cable or a radio. Memorizing seven names is not enough. Say one job for each name. LayerWalkDemo prints this order, down 1 through down 7.
- **2. Four names.** TcpIpWalkDemo goes down four lines: application HTTP GET /menu, transport TCP, internet IP, link ethernet. Then the peer application receives GET /menu. Link is written as ethernet here, one example. Wi-Fi is also link. The internet layer's name matches the network layer in OSI. Transport is the same TCP. The application holds HTTP, DNS, and much more. Four names are a summary of seven, not a replacement when someone asks for seven.
- **3. What the model does not do.** These programs do not use a network interface. There is no DNS lookup and no TCP handshake. Those are later chapters. Here only the order of names. If you think hello reached a server, that is wrong. The print is local. The concept is adding a header on the way down and removing it on the way up. The implementation comes later.
- **4. Next is HTTP.** Both programs are one trip. Seven names are the model. Four names are the suite's language. GET /menu went down and came back to the peer, in the print. No tile was downloaded. We are not calling their server. The next chapter is the HTTP request and TLS for HTTPS.
- **5. Edge.** The wrong order breaks the packet.

## Practice Questions

1. In what order are the seven OSI names on the way down?

:::answer
**Answer:** Application, presentation, session, transport, network, data link, physical.

1. On the way up, the reverse.
2. Each layer adds a header.
3. Physical is bits.

**Edges:** The wrong order breaks the packet.
:::

2. What are the four TCP/IP names?

:::answer
**Answer:** Application, transport, internet, and link.

1. GET /menu is the application.
2. TCP is transport.
3. Ethernet is one example of the link.

**Edges:** Four are a summary of seven. If someone asks for seven, still say seven.
:::

3. How are port, IP, and MAC different?

:::answer
**Answer:** The port is the application. IP is the machine. MAC is one hop and can change after a router.

1. 443 is the TLS application.
2. IP is end to end in this simple picture.
3. MAC is not end to end.

**Edges:** Do not call the three addresses one thing.
:::

4. Where does TLS sit?

:::answer
**Answer:** It encrypts application data before TCP. Link encryption is one hop.

1. HTTPS is in the next chapter.
2. A Wi-Fi password is not end to end.
3. A firewall sees the port, not the path, when the bytes are cipher.

**Edges:** Security is not one layer.
:::

5. Why is OSI not a suite?

:::answer
**Answer:** It is a model. The TCP/IP suite runs. A model asks the question. A suite is code.

1. Session is often hidden in the app today.
2. The seven names should still be there.
3. There is no byte dump here.

**Edges:** GET /menu is not a company's private path.
:::

6. Why did this program not open a socket?

:::answer
**Answer:** Only the order of names was needed. A packet did not leave.

1. DNS and the handshake are later chapters.
2. The print is local.
3. No tile was downloaded.

**Edges:** A company's tile size was not written.
:::

## Assignment

Print the seven OSI names in downward order, then one line back up to the application. Then show GET /menu going down through application, TCP, IP, and ethernet. In a comment, say port, IP, and MAC are three different addresses, and no socket opened. Do not write a company's URL path.

## Q&A

:::qa
What is one line of work for each of the seven OSI layers?
---
Application is the user's message. Presentation is format. Session names the conversation. Transport is port and reliability. Network is IP to the machine. Data link is one hop. Physical is bits.

On the way down each layer adds a header. On the way up it removes it. The order is application down to physical. The reverse order breaks the packet. The seven names are a model, not a suite.
:::

:::qa
How does TCP/IP fold seven into four?
---
The application holds HTTP and DNS. Transport is TCP. Internet is IP, like the OSI network. Link is ethernet or Wi-Fi, part of data link and physical. Session and presentation often hide in the app and in TLS.

Four names are a summary. If someone asks for seven, say seven. GET /menu goes down and reaches the peer application, in the print. No socket opened.
:::

:::qa
Why not call port, IP, and MAC one address?
---
A port chooses the application, such as 443. An IP address chooses the machine. A MAC address is only this hop's hardware and can change after a router. IP and port are end to end in this picture. MAC is not.

A packet can take a new MAC and keep the same IP. So do not call MAC end to end. Three questions, three numbers.
:::

:::qa
How is TLS different from link encryption?
---
TLS encrypts application data before TCP, end to end. A Wi-Fi password is one hop. It can open after a router. End to end needs TLS.

A firewall sees port 443 and not the path inside the cipher. Security is not one layer. HTTPS opens in the next chapter.
:::

:::qa
What are three PDU names?
---
A segment is TCP. A packet is IP. A frame is the link. The header grows on the way down. The name is less important than the job, and it still shows up on exams.

We did not give a byte dump. The idea is adding and removing a header. Encapsulation here means hiding inside the packet, not a class's private field.
:::

:::qa
Why did this chapter not touch the network?
---
The question was the order of names. DNS, the handshake, and the HTTP status are later chapters. The print is local. Hello did not reach a server.

 Their tile size and their path are not here. /menu is an example.
:::


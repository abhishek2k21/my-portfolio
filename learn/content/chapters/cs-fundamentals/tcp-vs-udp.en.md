---
title: "TCP and UDP"
slug: tcp-vs-udp
section: cs-fundamentals
description: "TCP has three steps: SYN, SYN-ACK, ACK. UDP sends and does not wait for an ack. One datagram stays lost in this story."
tags: [tcp, udp, handshake, datagram]
---

## Introduction

TCP means Transmission Control Protocol. It builds a connection, then tries to deliver bytes in order. The handshake is three messages: client SYN, server SYN-ACK, client ACK. SYN means synchronize, the start of a new sequence number. ACK means acknowledgement, I have received up to this number. The sequence numbers 100 and 500 in this program belong to the lesson. They are not a packet from a capture. A socket does not open. The comment says concept-model.

UDP means User Datagram Protocol. A datagram is a short packet that travels alone. UDP does not build a connection and does not wait for an ack. If a datagram is lost, the sender does not retry in this story. The second program prints that. That is not their protocol. We are not touching their server.

## 1. Three steps

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Three steps
subtitle: Like WhatsApp showing a connection established from SYN to ACK
nodes: Syn | SynAck | Ack
captions: seq 100 | ack 101 | ack 501
pill: ok | focus
step: 1. Syn | SYN is the client sending seq=100. | focus: 0
step: 2. SynAck | SYN-ACK is the server sending seq=500 and ack=101. | focus: 1
step: 3. Ack | ACK is the client sending ack=501, then connection established. | focus: 2
:::

### 1.1 The handshake

:::steps
title: The handshake
subtitle: Like WhatsApp and The handshake
nodes: Syn | SynAck | Ack
captions: seq 100 | ack 101 | ack 501
pill: ok | focus
step: 1. Syn | SYN is the client sending seq=100. | focus: 0
step: 2. SynAck | SYN-ACK is the server sending seq=500 and ack=101. | focus: 1
step: 3. Ack | ACK is the client sending ack=501, then connection established. | focus: 2
:::

TcpHandshakeDemo has four lines. client SYN seq=100. server SYN-ACK seq=500 ack=101. client ACK ack=501. connection established. ack=101 is there because the next byte expected from the client, after 100, is 101. ack=501 is after the server's 500. That is the small arithmetic of a sequence. Real TCP options, the window, and the checksum are not here. In an interview, say the three names, then these numbers. Do not invent a capture dump.

Connection established means both sides may send data now. The handshake itself is not the data. The menu GET is not in this program. It was in the HTTP chapter, and it will return in the URL chapter. Here the question is only the three steps. If the third ACK is lost, the connection stays unfinished. We did not show that loss in this print. The UDP program is where the loss is. Do not make them one story.

concept-model: SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established. No socket.

```java TcpHandshakeDemo.java run
public class TcpHandshakeDemo {
    public static void main(String[] args) {
        // concept-model: three steps before any payload. No socket is opened.
        System.out.println("client SYN seq=100");
        System.out.println("server SYN-ACK seq=500 ack=101");
        System.out.println("client ACK ack=501");
        System.out.println("connection established");
    }
}
```

**Expected output**

```output
client SYN seq=100
server SYN-ACK seq=500 ack=101
client ACK ack=501
connection established
```

### 1.2 The sequence number

:::steps
title: The sequence number
subtitle: Like WhatsApp and The sequence number
nodes: Start | Next | Ack
captions: 100 | 101 | 501
pill: ok | focus
step: 1. Start | Start is the client's first number, 100. | focus: 0
step: 2. Next | Next is the server expecting 101. | focus: 1
step: 3. Ack | Ack is the client saying 501 after the server's 500. | focus: 2
:::

A sequence number is a count of bytes, not a packet serial, in this simple picture. Each new byte increases the number. An ack says I want this number next. So the ack of 100 is 101, not 100 again. People get stuck here. Remember: the ack is the next number wanted, not the last one received. The lesson picked 100 and 500 so the arithmetic is easy to see. Not a random number, so the print stays the same every run.

An ISN, the initial sequence number, is hard to guess in real TCP, for security. We kept 100 and 500 fixed. Say: this is not an ISN, these are board numbers. If someone asks where the real ISN is, say it is not in this file. A security chapter would be separate. Here only the order of three messages is present.

## 2. What TCP promises

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: What TCP promises
subtitle: Like WhatsApp showing order and retry kept apart from the handshake
nodes: Send | Miss | Again
captions: bytes | timeout | retransmit
pill: ok | focus
step: 1. Send | Send means bytes go with a sequence. | focus: 0
step: 2. Miss | On a miss, the receiver sees a gap. | focus: 1
step: 3. Again | Again means the sender sends the same bytes after a timeout. | focus: 2
:::

### 2.1 Order and loss

:::steps
title: Order and loss
subtitle: Like WhatsApp and Order and loss
nodes: Send | Miss | Again
captions: bytes | timeout | retransmit
pill: ok | focus
step: 1. Send | Send means bytes go with a sequence. | focus: 0
step: 2. Miss | On a miss, the receiver sees a gap. | focus: 1
step: 3. Again | Again means the sender sends the same bytes after a timeout. | focus: 2
:::

TCP's promise is: the bytes that arrive are in order, or the gap gets filled. Retransmit means send the same bytes again when the ack does not arrive in time. A timeout is how long you waited. We did not print a timeout, because there is no clock. The handshake program is only the setup. The reliability code is not in this file. In an interview, say the promise, then say there is no retry line in the print. Do not add a lie.

Flow control is the window: the receiver says you may send this many more bytes. Congestion control slows down when the network is full. Both are names in this chapter, not code. Do not mix them with the handshake sequence. A window is permission for bytes. A sequence is a count of bytes. Congestion is a guess about the path. Three different questions.

### 2.2 Closing

:::steps
title: Closing
subtitle: Like WhatsApp and Closing
nodes: Fin | Ack | Half
captions: close | confirm | one side
pill: ok | focus
step: 1. Fin | FIN means one side wants to close. | focus: 0
step: 2. Ack | ACK means the other side confirms. | focus: 1
step: 3. Half | Half is when one side is closed and the other is still sending. | focus: 2
:::

A close often uses FIN, up to four messages, because the two sides close separately. Half-close means one direction is shut and the other is still open. We did not print FIN. Opening with the handshake and closing are different questions. In an interview, say the three steps open it, FIN closes it, and this file has no FIN. RST is when one side breaks it at once. RST did not print either.

TIME_WAIT is a short period when the port is not reused quickly, so an old packet does not enter a new connection. Remember the name, and do not invent the number. We did not print a wait. The port opens in the next chapter after this one, in the ports lesson. Here only this: after a close, old bytes can still be on the path.

## 3. UDP

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: UDP
subtitle: Like WhatsApp showing a datagram sent with no wait for an ack
nodes: One | Two | Lost
captions: sent | sent | no retry
pill: ok | focus
step: 1. One | One is datagram 1 sent. | focus: 0
step: 2. Two | Two is datagram 2 sent. | focus: 1
step: 3. Lost | Lost means datagram 2 is gone in this story, and the sender does not retry. | focus: 2
:::

### 3.1 Send and move on

:::steps
title: Send and move on
subtitle: Like WhatsApp and Send and move on
nodes: One | Two | Lost
captions: sent | sent | no retry
pill: ok | focus
step: 1. One | One is datagram 1 sent. | focus: 0
step: 2. Two | Two is datagram 2 sent. | focus: 1
step: 3. Lost | Lost means datagram 2 is gone in this story, and the sender does not retry. | focus: 2
:::

UdpSendDemo has five lines. datagram 1 sent. datagram 2 sent. no ack waited. datagram 2 lost in this story. sender does not retry. The program chose the loss itself, not with a random call, so the output stays the same every run. A real network might drop 2, or might not. The lesson fixes one story. Say: this is not a probability, this is a written loss. UDP itself does not retry. An app can retry from above if it wants.

A checksum can exist in UDP, to drop a corrupt packet. We did not print a checksum. There is no promise of order: datagram 2 can arrive first, and 1 later. In this print the order is the send order, and the loss is a separate line. Say: send order and arrival order can differ. TCP fills that gap itself. UDP does not.

concept-model: two datagrams sent, no ack, datagram 2 lost, no retry. Not random.

```java UdpSendDemo.java run
public class UdpSendDemo {
    public static void main(String[] args) {
        // concept-model: UDP sends and does not wait. A lost datagram stays lost here.
        System.out.println("datagram 1 sent");
        System.out.println("datagram 2 sent");
        System.out.println("no ack waited");
        System.out.println("datagram 2 lost in this story");
        System.out.println("sender does not retry");
    }
}
```

**Expected output**

```output
datagram 1 sent
datagram 2 sent
no ack waited
datagram 2 lost in this story
sender does not retry
```

### 3.2 When UDP

:::steps
title: When UDP
subtitle: Like WhatsApp and When UDP
nodes: Live | File | App
captions: no wait | handshake | retry above
pill: ok | focus
step: 1. Live | A live short line can go without a wait. | focus: 0
step: 2. File | A file needs order, so think TCP. | focus: 1
step: 3. App | An app can add its own retry above UDP. | focus: 2
:::

Voice and a live location often do not want the old packet. The next packet is newer, and a retry of the old one only adds delay. UDP fits there. A file, a payment, and a menu page need order, so TCP fits. We do not know which line is which for them, and we are not writing a number. The question is the transport choice, not a company dump.

QUIC is another transport that brings connection-like behavior on top of UDP, often with HTTP. The name is enough. We did not print QUIC. Do not mix it with the TCP handshake in this chapter. When someone asks, say: QUIC is separate, and here we have three TCP steps and a UDP loss. That is all.

## 4. The choice

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: The choice
subtitle: Like WhatsApp showing the handshake and the loss kept in separate prints
nodes: Tcp | Udp | Pick
captions: established | lost | by job
pill: ok | focus
step: 1. Tcp | TCP stops at connection established. | focus: 0
step: 2. Udp | UDP shows datagram 2 lost and no retry. | focus: 1
step: 3. Pick | The pick follows the job, not the company name. | focus: 2
:::

### 4.1 Two prints

:::steps
title: Two prints
subtitle: Like WhatsApp and Two prints
nodes: Tcp | Udp | Pick
captions: established | lost | by job
pill: ok | focus
step: 1. Tcp | TCP stops at connection established. | focus: 0
step: 2. Udp | UDP shows datagram 2 lost and no retry. | focus: 1
step: 3. Pick | The pick follows the job, not the company name. | focus: 2
:::

A menu page, a seat booking, a payment: TCP, because a loss should not hide and order matters. A live dot on a map, one voice blip: you can think UDP, because the old blip is useless. Both programs are concept models. A WhatsApp message id is not in this output. Their port list is not here. The next long walk is the URL chapter, where this handshake comes after DNS, then TLS.

If you send a payment on UDP without your own retry and idempotency, the money can happen twice or zero times. TCP is not exactly-once for the application either. It can send bytes again. The app may still have to ignore the same payment id. That is the delivery idea. The transport alone does not finish it.

### 4.2 What is not in the file

:::steps
title: What is not in the file
subtitle: Like WhatsApp and What is not in the file
nodes: NoSock | NoRand | NoCo
captions: local | fixed | public story
pill: ok | focus
step: 1. NoSock | No socket means no port was bound. | focus: 0
step: 2. NoRand | No random means the loss and the sequence are fixed. | focus: 1
step: 3. NoCo | No company protocol is written here. | focus: 2
:::

A socket, a bind, and a port number come in later chapters, after the URL walk. 443 did not print here either. The handshake did not go to an address, because the address was in the DNS chapter and this program did not use it. Joining them is the job of the URL walk. Do not treat this file as a copy of that walk. Here there are only three messages and one lost datagram.

The interview order: what TCP means, the three steps, the ack is the next number, retransmit is a name and not a print, UDP does not wait, the loss is written, the choice follows the job. Fifty seconds. No packet dump. No WhatsApp internals. That is enough for this chapter.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: TCP opens with SYN, SYN-ACK, and ACK. Then the connection is established. | seq 100 and seq 500 are lesson numbers.
line: The ack is the next byte, so 100 is acked as 101. | Not the last byte received.
line: Retransmit is a promise I can name. It is not a line in this print. | No clock.
line: UDP sent datagram 2 and did not retry when the story lost it. | The loss is written, not random.
line: A file wants TCP. A stale live blip can use UDP. | Not a WhatsApp protocol dump.
line: This file did not bind a port and did not open a socket. | The port comes later.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three steps.** TcpHandshakeDemo has four lines. client SYN seq=100. server SYN-ACK seq=500 ack=101. client ACK ack=501. connection established. ack=101 is there because the next byte expected from the client, after 100, is 101. ack=501 is after the server's 500. That is the small arithmetic of a sequence. Real TCP options, the window, and the checksum are not here. In an interview, say the three names, then these numbers. Do not invent a capture dump.
- **2. What TCP promises.** TCP's promise is: the bytes that arrive are in order, or the gap gets filled. Retransmit means send the same bytes again when the ack does not arrive in time. A timeout is how long you waited. We did not print a timeout, because there is no clock. The handshake program is only the setup. The reliability code is not in this file. In an interview, say the promise, then say there is no retry line in the print. Do not add a lie.
- **3. UDP.** UdpSendDemo has five lines. datagram 1 sent. datagram 2 sent. no ack waited. datagram 2 lost in this story. sender does not retry. The program chose the loss itself, not with a random call, so the output stays the same every run. A real network might drop 2, or might not. The lesson fixes one story. Say: this is not a probability, this is a written loss. UDP itself does not retry. An app can retry from above if it wants.
- **4. The choice.** A menu page, a seat booking, a payment: TCP, because a loss should not hide and order matters. A live dot on a map, one voice blip: you can think UDP, because the old blip is useless. Both programs are concept models. A WhatsApp message id is not in this output. Their port list is not here. The next long walk is the URL chapter, where this handshake comes after DNS, then TLS.

## Practice Questions

1. What are the four lines of the handshake?

:::answer
**Answer:** SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established.

1. ack 101 is the next byte, not 100.
2. The numbers belong to the lesson, not a capture.
3. No socket opened.

**Edges:** GET is not in this print.
:::

2. Why is the ack not the last byte?

:::answer
**Answer:** The ack is the next number wanted. The ack of 100 is 101.

1. The ack of 500 is 501.
2. The ISN here is a fixed board number.
3. Not random, so the print stays the same.

**Edges:** A security ISN is not in this file.
:::

3. Why is retransmit not in the print?

:::answer
**Answer:** There is no clock. Say the promise, and do not add the line.

1. A timeout is how long you waited.
2. The window is flow control.
3. Congestion is a different question.

**Edges:** The handshake is only the setup.
:::

4. What do the five UDP lines say?

:::answer
**Answer:** Two sent, no ack waited, datagram 2 lost, the sender does not retry.

1. The loss is not random. It is written.
2. An app can retry from above.
3. There is no promise of order.

**Edges:** A checksum did not print.
:::

5. Why might a file and a live blip use different transports?

:::answer
**Answer:** A file needs order, so TCP. An old blip is useless, so you can think UDP.

1. A WhatsApp protocol is not here.
2. A payment on UDP is a risk.
3. TCP is not exactly-once for the app either.

**Edges:** Idempotency can remain the app's job.
:::

6. Why is FIN not in this file?

:::answer
**Answer:** Close is a different question. The three steps only open.

1. RST did not print either.
2. A TIME_WAIT number was not invented.
3. The port comes later.

**Edges:** 443 is not in this program.
:::

## Assignment

Print the four TCP lines: SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established. Then UDP: datagram 1 sent, datagram 2 sent, no ack waited, datagram 2 lost in this story, sender does not retry. Write concept-model in a comment. Do not use random or a socket. Do not write a company's protocol.

## Q&A

:::qa
What are the three messages of the TCP handshake?
---
Client SYN seq=100, server SYN-ACK seq=500 ack=101, client ACK ack=501. Then connection established. SYN is the start, and the ack is the next number. This is not a capture. The numbers belong to the lesson.

No socket opened. Options, the window, and the checksum are not in this print. GET is not either. If the third ACK is lost, the connection stays unfinished, and that loss is not shown here.
:::

:::qa
Why is the ack 101 and not 100?
---
The ack is the next byte wanted, not the last one received. After 100 comes 101. After the server's 500, the client says 501. People get stuck by saying the last byte.

100 and 500 are board numbers, not a security ISN. Not random, so the print stays the same. A real ISN is not in this file.
:::

:::qa
How are retransmit, the window, and congestion different?
---
Retransmit is the same bytes again, when the ack is late. The window is the receiver's permission for how many more bytes. Congestion is speed when the path is full. Three questions. No line in the print, and no clock.

FIN is close, and the handshake is open. RST is a sudden break. TIME_WAIT keeps an old packet away from a new connection. Do not invent the number. They did not print here.
:::

:::qa
What does UDP do in this story?
---
It sends two datagrams, does not wait for an ack, leaves datagram 2 lost, and the sender does not retry. The loss is written, not random. UDP itself does not retry.

There is no promise of order. An app can add a retry above. A checksum did not print. QUIC is a separate transport, and it is not this chapter's print.
:::

:::qa
What is the choice for a file and for a live blip?
---
A file, a payment, a menu: TCP, because order matters and a loss should not hide. A live blip: you can think UDP, because the old packet is useless. WhatsApp could keep both. Their protocol is not here.

A UDP payment without idempotency can happen twice or zero times. TCP is not application exactly-once either, because bytes can be sent again. The transport alone does not finish the account.
:::

:::qa
Why did this chapter not use an address?
---
The address was in the DNS map. Here the question was three messages and one datagram. 443 did not print. A socket was not bound.

The URL chapter will join DNS, the handshake, and TLS in order. Do not treat this file as a copy of that walk. There is no company message id.
:::


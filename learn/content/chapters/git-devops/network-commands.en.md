---
title: "Network Commands"
slug: network-commands
section: git-devops
code: none
description: "Address and port, listening sockets with ss, HTTP status with curl, and the limit of ping."
tags: [linux, network, ss, curl]
---

## Introduction

Two numbers matter on a network: an address and a port. The address says which machine, or which interface on that machine. The port says which program is listening on that address. 127.0.0.1 is loopback, only inside this machine. 0.0.0.0 while listening means all local IPv4 interfaces. DNS turns a name into an address. HTTP often uses 80 or 443. Your app can use 8080. This chapter covers ss, curl, and ping. ss shows listening sockets. curl shows an HTTP status. ping sends ICMP, not a test of the HTTP port.

curl's exit code and the HTTP status are different. Without --fail, curl can treat a 404 page as success, because the transfer finished. HTTP 404 means the server said the path is not there. 200 means it produced a response. 500 means the server failed. No answer from ping does not prove the host is down, because many servers block ICMP. Use curl or ss for the port. The sample output is an example. example.com is a documentation domain. This is not a live latency number from a company.

## 1. Address and port

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: Address and port
subtitle: Like Uber showing Address and port
nodes: Name | Address | Port
captions: dns | host | app
pill: ok | focus
step: 1. Name | DNS turns a name into an address. | focus: 0
step: 2. Address | The address selects an interface. | focus: 1
step: 3. Port | The port selects the program on that address. | focus: 2
:::

### 1.1 Name, address, port

:::steps
title: Name, address, port
subtitle: Like Uber and Name, address, port
nodes: Name | Address | Port
captions: dns | host | app
pill: ok | focus
step: 1. Name | DNS turns a name into an address. | focus: 0
step: 2. Address | The address selects an interface. | focus: 1
step: 3. Port | The port selects the program on that address. | focus: 2
:::

When you type example.com/path in a browser, the name resolves first, then a connection goes to port 443 on that address, then the path goes in the HTTP request. There are three steps. A wrong name means you never reach a server. A wrong address means another machine. A wrong port means nobody is listening on the right machine, or a different program is listening. That is why connection refused and timeout are different. Refused means the packet arrived and no listener is on that port. Timeout means no answer came back. A firewall or the path ate it.

127.0.0.1 is always the local machine. Another laptop cannot open your app through that address. Do not treat 0.0.0.0 as a destination in the browser. A listen address of 0.0.0.0 means the program will accept on every local IPv4 interface. :: is all IPv6 interfaces. The name localhost often goes to 127.0.0.1 and sometimes also to ::1. Mixing IPv4 and IPv6 makes you think the app is down, while it is listening on the other protocol. ss can show both. Run that first, then guess.

### 1.2 Not a file, a socket

:::steps
title: Not a file, a socket
subtitle: Like Uber and Not a file, a socket
nodes: Listen | Estab | Local
captions: wait | open | bind
pill: ok | focus
step: 1. Listen | LISTEN means waiting for a connection. | focus: 0
step: 2. Estab | ESTAB means the connection is open. | focus: 1
step: 3. Local | The local address and port are the bind. | focus: 2
:::

A socket is an endpoint on the network. A program binds, then listens, then accepts. ss shows that state. LISTEN is waiting. ESTAB is an established connection. Local Address:Port is your side. Peer is the other side. On a listener the peer is often 0.0.0.0:*, because there is no client yet. Recv-Q and Send-Q are queues. You do not need the exact kernel formula for the queue in an interview. It is enough that LISTEN and ESTAB are different, and that a port together with a local address makes the socket.

One listener owns a port on that address. If another program binds the same 127.0.0.1:8080, you get address already in use. Another interface or another port is fine. So if 8080 is busy you can choose 8081, or you stop the old process. kill from the process chapter belongs here, but confirm the PID with ss first. Do not try to free a port without a PID. The wrong process can stop. The sample PID 4242 is a tutorial again.

## 2. ss

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: ss
subtitle: Like Uber showing ss
nodes: Listen | Numeric | Tcp
captions: -l | -n | -t
pill: ok | focus
step: 1. Listen | -l shows only listening sockets. | focus: 0
step: 2. Numeric | -n does not resolve names. | focus: 1
step: 3. Tcp | -t shows TCP and -p shows the process. | focus: 2
:::

### 2.1 Flags

:::steps
title: Flags
subtitle: Like Uber and Flags
nodes: Listen | Numeric | Tcp
captions: -l | -n | -t
pill: ok | focus
step: 1. Listen | -l shows only listening sockets. | focus: 0
step: 2. Numeric | -n does not resolve names. | focus: 1
step: 3. Tcp | -t shows TCP and -p shows the process. | focus: 2
:::

ss -lntp is the everyday command. -l is listening. -n is numeric, so there is no DNS delay. -t is TCP. -p is the process name, which often needs extra permission. Without that permission the socket still shows and the process column can stay empty. For UDP add -u, instead of or along with -t. netstat is the older command. Learn ss on current Linux. If netstat is what you have, the idea is the same: which port is listening. Exact spacing of the output can change by version. Remember the State and Local Address:Port columns.

ss -s gives a summary, how many TCP connections exist. That count is one moment, not a business traffic metric. With dst or src filters you can narrow to one port, such as ss -lnt 'sport = :8080'. The syntax looks a little different. First look at the list without a filter. Then one port. If you want established connections, drop -l, or you only see listeners and think there are no clients. This small mistake happens often in debug.

### 2.2 From process to port

:::steps
title: From process to port
subtitle: Like Uber and From process to port
nodes: Pid | Cmd | Stop
captions: ss | ps | term
pill: ok | focus
step: 1. Pid | ss -p joins a PID to a socket. | focus: 0
step: 2. Cmd | ps confirms the CMD of that PID. | focus: 1
step: 3. Stop | If you must stop it, use SIGTERM first. | focus: 2
:::

When a port is busy, get the process from ss -lntp. Then ps -p PID -o pid,user,cmd confirms it is the demo you think it is. Then kill -15. Then ss again. The port should be gone. If the process is gone and the port remains, another process took it, or you are looking at the wrong address. IPv6 can be a separate line. Removing only the 127.0.0.1 line can leave the :: line. Read both lines. That is why numeric output helps. The name localhost can hide both.

lsof -i :8080 can also show the process for a port, where lsof is installed. ss is enough for this course. Both can look incomplete without root. Do not turn permission denied into a mystery. It says the process column will not be shown to your user. The socket can still be listed. In an interview, say: first state and port from ss, then the command from ps, then the signal. Do not invent a company's production port numbers here. 8080 is a demo.

## 3. curl

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: curl
subtitle: Like Uber showing curl
nodes: Transfer | Http | Fail
captions: exit | code | flag
pill: ok | focus
step: 1. Transfer | curl's exit is about the transfer. | focus: 0
step: 2. Http | The HTTP status is the code before the body. | focus: 1
step: 3. Fail | --fail makes curl fail on 400 and above. | focus: 2
:::

### 3.1 Status is not the exit code

:::steps
title: Status is not the exit code
subtitle: Like Uber and Status is not the exit code
nodes: Transfer | Http | Fail
captions: exit | code | flag
pill: ok | focus
step: 1. Transfer | curl's exit is about the transfer. | focus: 0
step: 2. Http | The HTTP status is the code before the body. | focus: 1
step: 3. Fail | --fail makes curl fail on 400 and above. | focus: 2
:::

curl fetches the response of a URL. -s is silent, no progress bar. -S still shows errors while silent. -o /dev/null throws away the body. -w "%{http_code}" prints only the status number. You see 200, 404, or 500 without the HTML. Without --fail the exit code can be 0 when the server sent 404, because the bytes arrived. With --fail or -f, curl treats HTTP 400 and above as its own failure and exits 22. A script with set -e stops on an HTTP error only when -f is present. This is a very common interview point.

-I or --head asks for headers only. Sometimes a server does not support HEAD and returns 405. Then use a normal GET. -v is verbose and shows the request and TLS detail. It is useful for debug. Do not leave it in a production log, because headers can contain a token. -L follows redirects. Without -L you stop on 301 or 302 and think the server is empty. The Location header tells the real URL. The example.com sample does not need a follow. Remember what the status code means.

### 3.2 How you ask a local app

:::steps
title: How you ask a local app
subtitle: Like Uber and How you ask a local app
nodes: Local | Path | Down
captions: loop | url | refused
pill: ok | focus
step: 1. Local | 127.0.0.1:8080 is a local listener. | focus: 0
step: 2. Path | The path is part of the URL, not the port. | focus: 1
step: 3. Down | Connection refused means no listener. | focus: 2
:::

curl -sS -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8080/health asks a local health URL. If you get connection refused, nobody is listening on that port. Run ss -lnt first. If you get a timeout, you are on the wrong address, such as another machine's private IP from your laptop. 127.0.0.1 is never remote. A health path can return 200 when the app is up, and 500 when a dependency failed. Do not treat the status as business success. It is only the HTTP code of this URL. The app itself decides when to return 200.

HTTPS on localhost can produce a certificate error. curl verifies by default. -k is insecure and turns the certificate check off. Use it only on your own local demo, and do not make it a habit against a company API. The right fix is to trust the certificate, not to remove the check. HTTP is enough for the example in this chapter. TLS detail belongs to later security topics. For now, know that https:// assumes port 443 unless you write :8443. http:// assumes 80. An explicit port comes after a colon in the URL.

## 4. The limit of ping

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: The limit of ping
subtitle: Like Uber showing The limit of ping
nodes: Send | Reply | Block
captions: echo | alive | silent
pill: ok | focus
step: 1. Send | ping sends an ICMP echo request. | focus: 0
step: 2. Reply | A reply means the host accepted ICMP. | focus: 1
step: 3. Block | No reply does not prove the host is down. | focus: 2
:::

### 4.1 ICMP echo

:::steps
title: ICMP echo
subtitle: Like Uber and ICMP echo
nodes: Send | Reply | Block
captions: echo | alive | silent
pill: ok | focus
step: 1. Send | ping sends an ICMP echo request. | focus: 0
step: 2. Reply | A reply means the host accepted ICMP. | focus: 1
step: 3. Block | No reply does not prove the host is down. | focus: 2
:::

ping -c 2 example.com sends two packets and stops. Without -c, ping keeps going. Stop it with Ctrl-C. The output shows an address, a sequence, a ttl, and a time. The time is the RTT of that packet, not the average of your users. TTL is a routing hint, not the focus of this course. Packet loss can be 0% in this demo and not on your network. Do not call the example output a measurement. It shows the shape. Run it yourself and expect different numbers.

Many production hosts block ICMP and still serve HTTPS. Ping can fail and curl can return 200 at the same time. The reverse is also true: ping succeeds and the port is closed. So a health check is not ping. A health check hits the port and the path where the app listens. traceroute or tracepath shows the hops in between. Know them by name. Understanding every hop is outside this chapter. In an interview, separate the three tools: ss for local sockets, curl for HTTP, and ping for ICMP.

### 4.2 The order of debug

:::steps
title: The order of debug
subtitle: Like Uber and The order of debug
nodes: Local | Http | Icmp
captions: ss | curl | ping
pill: ok | focus
step: 1. Local | First look at the local port with ss. | focus: 0
step: 2. Http | Then run curl against that URL. | focus: 1
step: 3. Icmp | Ping is a last hint, not the decision. | focus: 2
:::

The app is local and the browser is failing. First use ss -lnt to see whether 8080 is listening, and on which address. If it is only on 127.0.0.1, another machine cannot open it. Then take the status with curl. 200 means the network is fine and the problem is the browser or the path. 500 means the app is running and the request is failing. Connection refused means the process is not listening. Timeout means the path or a firewall. Keep ping as step four on this list, not step one.

DNS can fail on its own. curl: (6) Could not resolve host means the name did not become an address. Ping will fail on that same name. Then, instead of a company DNS story, in your demo you can try getent hosts example.com. getent uses the resolver. nslookup or dig exist too. One tool is enough. If getent returns an address and curl does not connect, the problem is not the name. It is the port or HTTP. Remember the tools by the layer of the stack, not as a bag of commands.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber dekh sakti hai ki kaun sa port sun raha hai. Yeh Uber ka private network map nahi hai, sirf ss aur curl ka idea hai.
en: A team like Uber can see which port is listening. This is not a private network map from Uber. It is the ordinary ss and curl idea.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

The shape of the output is an example. The process column can be empty without permission. 8080 and PID 4242 are demos.

```bash who-listens.sh
ss -lntp
```

Example output, not run in CI:

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

example.com is a documentation domain. -w prints only the HTTP code. Without --fail the exit code can be 0 even when the code is 404. This is not a live measurement.

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

Example output, not run in CI:

```output
200
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An address picks the machine. A port picks the program. | Use this as the first network sentence.
line: 127.0.0.1 is only this machine. It is not a remote address. | Use this when a laptop cannot open a local bind.
line: ss shows who is listening. I read the address and the port. | Use this before you kill a process to free a port.
line: curl can exit zero on a 404 unless I pass fail. | Use this when a script ignores HTTP errors.
line: Ping checks ICMP. It does not prove the HTTP port is open. | Use this when someone says the server is down because ping failed.
line: Connection refused means no listener. Timeout means no answer. | Use this to separate the two errors.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Address and port.** When you type example.com/path in a browser, the name resolves first, then a connection goes to port 443 on that address, then the path goes in the HTTP request. There are three steps. A wrong name means you never reach a server. A wrong address means another machine. A wrong port means nobody is listening on the right machine, or a different program is listening. That is why connection refused and timeout are different. Refused means the packet arrived and no listener is on that port. Timeout means no answer came back. A firewall or the path ate it.
- **2. ss.** ss -lntp is the everyday command. -l is listening. -n is numeric, so there is no DNS delay. -t is TCP. -p is the process name, which often needs extra permission. Without that permission the socket still shows and the process column can stay empty. For UDP add -u, instead of or along with -t. netstat is the older command. Learn ss on current Linux. If netstat is what you have, the idea is the same: which port is listening. Exact spacing of the output can change by version. Remember the State and Local Address:Port columns.
- **3. curl.** curl fetches the response of a URL. -s is silent, no progress bar. -S still shows errors while silent. -o /dev/null throws away the body. -w "%{http_code}" prints only the status number. You see 200, 404, or 500 without the HTML. Without --fail the exit code can be 0 when the server sent 404, because the bytes arrived. With --fail or -f, curl treats HTTP 400 and above as its own failure and exits 22. A script with set -e stops on an HTTP error only when -f is present. This is a very common interview point.
- **4. The limit of ping.** ping -c 2 example.com sends two packets and stops. Without -c, ping keeps going. Stop it with Ctrl-C. The output shows an address, a sequence, a ttl, and a time. The time is the RTT of that packet, not the average of your users. TTL is a routing hint, not the focus of this course. Packet loss can be 0% in this demo and not on your network. Do not call the example output a measurement. It shows the shape. Run it yourself and expect different numbers.

## Practice Questions

1. What is the difference between 127.0.0.1 and 0.0.0.0?

:::answer
**Answer:** 127.0.0.1 is only inside this machine. 0.0.0.0 while listening means all local IPv4 interfaces.

1. Another laptop cannot open your app through loopback.
2. Do not use 0.0.0.0 as a browser destination.
3. :: is all IPv6 interfaces.
4. localhost is sometimes only one protocol.

**Edges:** ss can show both lines. Do not decide the port is closed after seeing only one line.
:::

2. Why are connection refused and timeout different?

:::answer
**Answer:** Refused means the packet arrived and there was no listener. Timeout means no answer came back.

1. On refused, check the port with ss.
2. On timeout, the address or the path can be wrong.
3. A firewall can look like a timeout.
4. Ping is not the answer to this question.

**Edges:** Address already in use means someone else is already listening on that address and port.
:::

3. What are the flags in ss -lntp?

:::answer
**Answer:** -l is listening, -n is numeric, -t is TCP, and -p is the process.

1. The process column can require permission.
2. UDP uses -u.
3. Drop -l and established sockets show too.
4. netstat is older. The idea is the same.

**Edges:** The count from ss -s is one moment, not a traffic metric.
:::

4. Why can curl exit 0 on a 404?

:::answer
**Answer:** Without --fail, the exit is about the transfer. If the 404 page bytes arrived, the transfer succeeded.

1. -w http_code shows the status number.
2. -f or --fail exits 22 on 400 and above.
3. set -e stops only when curl itself fails.
4. -o /dev/null hides the body.

**Edges:** Without -L you stop on a 301. The Location header is the next URL.
:::

5. Why should a successful ping not mean HTTP is up?

:::answer
**Answer:** Ping checks ICMP. HTTP is a different port. Each can fail on its own.

1. When ICMP is blocked, ping can fail and curl can still return 200.
2. Ping can pass while the port is closed.
3. A health check hits the path where the app listens.
4. -c 2 stops ping after two packets.

**Edges:** The time in the example output is not your measurement. Your own ping will show a different number.
:::

6. What is the first command when a local app will not open?

:::answer
**Answer:** ss -lnt, so you learn which address the port is listening on.

1. If it is only loopback, it will not open from far away.
2. Then take the HTTP code with curl.
3. 200 and 500 are different problems.
4. Keep ping as a last hint.

**Edges:** Could not resolve host is a DNS problem. getent hosts checks the name.
:::

## Assignment

On your own machine, run ss -lnt and write one listening port: address, port, and state. If you have no local app, just note the shape of the output. Then use curl to print the HTTP code of https://example.com with -w, once without -f and once with -f, and save $? immediately. Run ping -c 2 example.com and write one line on why this is not an HTTP health check. Do not scan a company host. Use only example.com or your own localhost.

## Q&A

:::qa
How would you explain an address and a port apart?
---
An address selects a machine or an interface. A port selects the program on that address. DNS turns a name into an address. 127.0.0.1 is local only. While listening, 0.0.0.0 means all IPv4 interfaces. The path in a URL is not the port. It is part of the request.

Connection refused is a missing listener. Timeout is a missing answer. Address already in use means that bind is already taken. When a browser fails, use ss first, then curl. Keep ping for ICMP.
:::

:::qa
What does ss -lntp show?
---
Listening TCP sockets, numeric addresses, and the process if you have permission. LISTEN is waiting. ESTAB is an open connection, which this command hides because of -l. The local address and port are your bind.

The process column can be empty without extra permission. netstat is the older cousin. UDP uses -u. Drop -l and clients show up too. Do not turn a count into a company metric. 8080 is a demo port.
:::

:::qa
Why is curl's exit code not the HTTP status?
---
The exit says whether the transfer worked. If the server sends a 404 page, the bytes arrived and the exit can be 0. The status shows up with -w http_code. --fail turns 400 and above into curl's own failure, exit 22. set -e catches it only then.

-I is headers only. -L follows redirects. -v can reveal a token, so do not leave it in a log. -k turns the certificate check off. Keep that for a local demo.
:::

:::qa
Why is ping not a service health check?
---
Ping is an ICMP echo. A service is a TCP port and an HTTP path. A host can block ICMP and still return 200. Ping can succeed while the port is closed. A health check is curl against the URL where the app listens.

-c limits the count. The time is one packet's RTT, not a user average. The example output is a shape, not your measurement. traceroute shows the hops in between. Know it by name.
:::

:::qa
Why does an app on localhost not open from far away?
---
If ss shows only 127.0.0.1:8080, the listener is on loopback. Another machine cannot reach that address. The program has to bind to 0.0.0.0 or to the machine's real interface, and a firewall has to allow the port.

That is a config change, not a ping. First confirm the address with ss. Then on the same machine, curl 127.0.0.1 and look for 200. Then try from far away. If the far side times out, both the firewall and the bind address are suspects.
:::

:::qa
How do you separate a DNS failure from a port failure?
---
If curl says Could not resolve host, the name did not become an address. Check the resolver with getent hosts or dig. If you get an address and curl says connection refused, DNS is fine and there is no listener. A timeout points at the path or a firewall.

Ping uses the name too, so a DNS failure fails ping as well. Do not use it as proof of HTTP. Remember the layers: name, then address, then port, then HTTP status.
:::


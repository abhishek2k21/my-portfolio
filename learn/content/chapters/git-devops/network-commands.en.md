---
title: "Network Commands"
slug: network-commands
section: git-devops
description: "An address picks the machine, a port picks the program, ss shows the listener, and the HTTP status from curl is separate from the exit code."
tags: ["linux", "network", "ss", "curl"]
code: none
template: concept
---

## Why it matters

An app can look down when the port or the address is wrong, and you will kill a process that was running fine. A passing ping does not prove the HTTP port is open. An interviewer asks how connection refused differs from a timeout, and how curl's exit code differs from the HTTP status. Where you'll see this in a real job is when local health listens on `127.0.0.1` and the same address does not open from another machine. This chapter is those two numbers and three tools.

## Definition

Two numbers matter on the network. The address says which machine, or which interface on that machine. The port says which program is listening on that address. Together they make a socket. `127.0.0.1` is loopback, only inside this machine. A listen address of `0.0.0.0` means all local IPv4 interfaces. DNS turns a name into an address.

A tiny example: `http://127.0.0.1:8080/health` asks this machine, on port `8080`, for the path `/health`. Another laptop cannot open your app through `127.0.0.1`. That is its own loopback.

## How it works

### Address, port, and what the error means

When a browser is given a name, the name is resolved first, then a connection goes to the port on that address, then the path goes in the request. There are three steps. A wrong name means you never reach a server. A wrong address means another machine. A wrong port means nobody is listening on the right machine, or a different program is listening. Connection refused means the packet arrived and that port has no listener. A timeout means no answer came back. A firewall or the path ate it. The two errors differ.

`localhost` often goes to both `127.0.0.1` and sometimes `::1`. `::` is all IPv6 interfaces. Do not decide the app is down from only the IPv4 line. The program may be listening on the other protocol. One port has one listener for that address. If another program binds the same `127.0.0.1:8080`, you get address already in use. Another port is fine, or stop the old process. Confirm the PID first. `8080` and `4242` are demos, not a live company port.

A socket is an endpoint. A program binds, then listens, then accepts. LISTEN is waiting. ESTAB is an established connection. On a listen socket the peer is often `0.0.0.0:*`, because there is no client yet. Recv-Q and Send-Q are queues. The kernel formula is not required in an interview. LISTEN and ESTAB differ, and that is enough.

### ss and the process

`ss -lntp` is the everyday command. `-l` is listening. `-n` is numeric, so DNS does not delay it. `-t` is TCP. `-p` is the process, and it often needs extra permission. Without permission the socket still shows and the process column can stay empty. Use `-u` for UDP. `netstat` is the older command. On a new Linux, learn `ss`. Remember State and Local Address:Port. Spacing can change with the version.

`ss -lnt sport = :8080` can narrow to one port. Look at the list without a filter first. If you want established connections, drop `-l`, or you will see only listeners and think there is no client. When a port is busy, take the process from `ss -lntp`, confirm CMD with `ps -p`, then `kill -15`. Then run `ss` again. IPv6 can be a separate line. Removing only the `127.0.0.1` line can leave the `::` line. `lsof -i :8080` can also show the process where the tool exists. Do not turn permission denied into a mystery. It is hiding the process column.

### curl, ping, and the order of debug

`curl` fetches a body. `-s` turns the progress meter off. `-S` still shows errors. `-o /dev/null` throws the body away. `-w "%{http_code}"` prints the status number. Without `--fail` the exit code can be `0` when the server sent `404`, because the bytes arrived. `--fail` treats HTTP 400 and above as its own failure and exits `22`. In a script, `set -e` stops on an HTTP error only when `-f` is present. `200` means a response was built. `404` means the path is missing. `500` means the server failed. That is the code for this URL, not business success.

`-I` asks only for headers. If the server does not support HEAD, you can get `405`. `-L` follows redirects. Without `-L` you stop on `301`. `-v` shows the request. A header can contain a token, so do not share a verbose log. `http://` assumes port `80`. `https://` assumes port `443`. An explicit port comes after the colon. Local HTTPS can fail the certificate check. `-k` turns the check off. Use it only on your own demo, and do not make it a habit.

`ping -c 2 example.com` sends two ICMP packets. Without `-c`, ping keeps going. The time is the RTT of that packet, not the average of your users. Many hosts block ICMP and still serve HTTPS. Ping can fail while curl returns `200`. The reverse happens too: ping passes and the port is closed. A health check hits the port and the path where the app listens. `example.com` is a documentation domain.

Keep this debug order. Use `ss -lnt` to see which address the port listens on. If it is only `127.0.0.1`, it will not open from another machine. Then take the status with curl. If it is `200`, the network reaches that URL. If it is `500`, the app is running and the request is failing. Connection refused means no listener. A timeout means the path or a firewall. Ping is last on this list. `curl: (6) Could not resolve host` is a name failure. `getent hosts example.com` uses the resolver. If an address comes back and curl fails, the problem is the port or HTTP, not the name.

| | `ss` | `curl` | `ping` |
| --- | --- | --- | --- |
| What it is | A list of local sockets | An HTTP request and a status | ICMP echo |
| Syntax | `ss -lntp` | `curl -sS -o /dev/null -w "%{http_code}" URL` | `ping -c 2 example.com` |
| When to use | Which port is listening | What code this URL returns | Whether a packet gets an answer |
| Speed or memory | A snapshot, and `-n` avoids DNS | The body can be dropped with `-o /dev/null` | Two packets, and it does not prove a port |
| Common pitfall | Clients disappear when `-l` is set | Exit `0` on `404` without `--fail` | Treating a blocked ICMP host as down |

For a port and for HTTP, pick `ss` and then `curl`, and keep ping last, because ping only sees ICMP and does not show a listener or a status code.

## Example

The shape of the output is an example. The process column can be empty without permission. The text below is example output, not a live server.

```bash who-listens.sh
ss -lntp
```

The text below is example output, not a live server.

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

`example.com` is a documentation domain. `-w` prints only the HTTP code. The text below is example output, not a live server.

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

The text below is example output, not a live server.

```output
200
```

The first line shows a listener on `127.0.0.1:8080`, with PID `4242`. The second line is `200`. Without `--fail` the exit code can be `0` even when the code is `404`. This is not a live measurement.

Try it yourself. How is connection refused different from a timeout, and when does curl exit `0` on a `404`?

:::answer
Refused means that port has no listener. A timeout means no answer came back. Without `--fail`, curl returns `0` when the transfer completes, even if the HTTP status is `404`. `-f` makes that exit `22`.
:::

## Common mistakes

- Treating `127.0.0.1` as a remote address. It is only this machine's loopback.
- Using `0.0.0.0` as a browser destination. It means all interfaces for a listen socket.
- Looking at `ss -l` and deciding there is no client. `-l` shows only listeners.
- Treating curl exit `0` as HTTP `200`. Without `--fail`, `404` can also be `0`.
- Making ping the health check. Port `443` can be open while ICMP is blocked.

## Summary

- **Numbers.** The address picks the machine. The port picks the program. Together they are a socket.
- **Errors.** Refused means no listener. A timeout means no answer. DNS is a separate failure.
- **ss.** `-lntp` shows listeners, numbers, TCP, and the process. `-l` hides clients.
- **curl.** The HTTP code comes from `-w`. `--fail` turns `400` and above into an exit failure.
- **ping.** It is ICMP echo. It is not proof a port is open. In debug it is the last step.

Next, SSH shows a key, the file mode, and a jump host.

## Practice

1. Why does an app that listens only on `127.0.0.1:8080` not open from another machine?

:::answer
`127.0.0.1` is loopback. The packet does not leave this machine. The other laptop sees its own loopback, not yours. To open from another machine, the program must listen on an interface that can be reached from outside, `0.0.0.0` or that machine's address. Read the address with `ss -lnt` first.
:::

2. curl printed `404` and the script did not stop under `set -e`. Why?

:::answer
Without `--fail`, curl treats a completed transfer as success. HTTP `404` can arrive with a body, so the exit code stays `0`. `set -e` does not stop on `0`. `-f` or `--fail` turns status `400` and above into exit `22`. Then strict mode stops the script.
:::

## Interview Q&A

:::qa
What do an address and a port do that is different?
---
The address picks the machine or the interface. The port picks the program on that address. `127.0.0.1` is only this machine's loopback. On a listen socket, `0.0.0.0` means all local IPv4 interfaces, not a browser destination. Connection refused means that port has no listener. A timeout means no answer came back. If DNS fails, you never reach an address. One port has one listener for that address.
:::

:::qa
What do the flags of `ss -lntp` say?
---
`-l` shows only listening sockets. `-n` keeps numbers, so DNS does not stall the command. `-t` is TCP. `-p` asks for the process name, and without permission the column can stay empty. Drop `-l` when you want established clients. IPv4 and IPv6 can be separate lines. Removing only the `127.0.0.1` line can leave the `::` line. When a port is busy, confirm the PID and CMD first, then send a signal.
:::

:::qa
Why is curl's exit code separate from the HTTP status?
---
Without `--fail`, curl treats the call as success when the bytes arrive, even if the server sent `404` or `500`. `-w "%{http_code}"` prints the status number. `--fail` turns HTTP `400` and above into exit `22`. Then `set -e` stops the script. `200` means a response was built, not that the business succeeded. Without `-L` you stop on a redirect. `-k` turns the certificate check off, and it should not become a habit.
:::

:::qa
Why is ping not a health check?
---
Ping sends ICMP echo. Many hosts block ICMP and still serve HTTPS. Ping can fail while curl returns `200`. Ping can also pass while the port is closed. A health check hits the port and the path where the app listens. Debug looks at the address and the port with `ss` first, then the status with curl, and keeps ping last. `example.com` is a documentation domain, not a live measurement.
:::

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

An app can look down when only the port or listen address is wrong, tempting you to kill a healthy process. Likewise, a passing `ping` never proves an HTTP port is open. Interviewers ask how connection refused differs from a timeout, and how `curl`'s exit code differs from the HTTP status code. In production, a health endpoint often binds to `127.0.0.1` so it works locally yet fails from every other machine—this chapter covers those two numbers and three core tools.

## Definition

Two numbers define a network endpoint: the *address* picks the machine or network interface, and the *port* picks which program is listening on it—together forming a socket. `127.0.0.1` is loopback (reachable only inside the same machine), `0.0.0.0` listens on all local IPv4 interfaces, and DNS translates hostnames into IP addresses.

For example, `http://127.0.0.1:8080/health` asks this machine on port `8080` for `/health`, whereas another laptop cannot reach your app at `127.0.0.1` because that address is its own loopback.

## How it works

### Address, port, and what the error means

When you request a URL by hostname, three steps happen: DNS resolves the name, TCP connects to the port on that IP address, and HTTP sends the path. A wrong hostname fails DNS, a wrong IP hits the wrong machine, and a wrong port hits no listener (or the wrong service). *Connection refused* means your packet reached the machine and nothing is listening on that port, whereas a *timeout* means no reply ever came back—usually dropped by a firewall or routing path.

`localhost` often resolves to both `127.0.0.1` and IPv6 `::1` (`::` listens on all IPv6 interfaces), so never assume a service is down from the IPv4 line alone—it might be listening on IPv6. Only one process can bind a given address and port at a time; binding twice triggers "address already in use", so confirm the existing PID before stopping it (`8080` and `4242` here are demo ports).

A socket moves through bind, listen, and accept: `LISTEN` means waiting for connections (with peer `0.0.0.0:*`), while `ESTAB` means an active established connection.

### ss and the process

`ss -lntp` is your everyday socket command: `-l` shows listening sockets, `-n` skips slow DNS lookups, `-t` filters to TCP, and `-p` shows the owning process (which may require elevated permissions; `-u` shows UDP). `ss` replaces the older `netstat` on modern Linux.

Use `ss -lnt sport = :8080` to filter to one port after checking the full list, and drop `-l` when you want to see `ESTAB` client connections instead of just listeners. When a port is busy, find the PID with `ss -lntp` (or `lsof -i :8080`), confirm the command with `ps -p`, send `kill -15`, and re-run `ss`—checking IPv6 lines too so a `::` listener doesn't stay behind.

### curl, ping, and the order of debug

`curl` fetches HTTP responses: `-s` hides progress bars, `-S` keeps errors visible, `-o /dev/null` discards the body, and `-w "%{http_code}"` prints the status code. Crucially, without `--fail` (`-f`), `curl` exits `0` even on a `404` or `500` because the HTTP transfer completed; `--fail` makes HTTP `400+` exit `22` so `set -e` scripts stop properly.

`-I` requests headers only (some servers return `405` if `HEAD` is disabled), `-L` follows redirects like `301`, and `-v` prints full request/response details (never share `-v` logs containing auth tokens). `http://` defaults to port `80`, `https://` to `443`, and `-k` skips TLS certificate checks for local demos only.

`ping -c 2 example.com` sends two ICMP echo packets (without `-c`, it runs forever). Because many servers block ICMP while serving HTTPS—and vice versa—`ping` passing or failing never proves a TCP port is open.

Follow this debugging order: first check `ss -lnt` to verify the listen address (if it is `127.0.0.1`, remote clients cannot connect), next check the HTTP status with `curl` (`200` means reachable, `500` means the app is failing, connection refused means no listener, timeout means firewall/network, and exit `(6)` means DNS failed—verify with `getent hosts example.com`), and run `ping` last.

| | `ss` | `curl` | `ping` |
| --- | --- | --- | --- |
| What it is | A list of local sockets | An HTTP request and a status | ICMP echo |
| Syntax | `ss -lntp` | `curl -sS -o /dev/null -w "%{http_code}" URL` | `ping -c 2 example.com` |
| When to use | Which port is listening | What code this URL returns | Whether a packet gets an answer |
| Speed or memory | A snapshot, and `-n` avoids DNS | The body can be dropped with `-o /dev/null` | Two packets, and it does not prove a port |
| Common pitfall | Clients disappear when `-l` is set | Exit `0` on `404` without `--fail` | Treating a blocked ICMP host as down |

For a port and for HTTP, pick `ss` and then `curl`, and keep ping last, because ping only sees ICMP and does not show a listener or a status code.

## Example

The shape of the output is an example. The process column can be empty without permission.

```bash who-listens.sh
ss -lntp
```

```output
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      128        127.0.0.1:8080      0.0.0.0:*    users:(("demo",pid=4242,fd=3))
```

`example.com` is a documentation domain. `-w` prints only the HTTP code. 

```bash http-code.sh
curl -sS -o /dev/null -w "%{http_code}\n" https://example.com
```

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

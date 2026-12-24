---
title: "SSH"
slug: ssh
section: git-devops
description: "SSH is an encrypted remote login. The public key stays on the server, the private key stays on your machine, and a loose mode makes SSH reject the key."
tags: ["ssh", "keys", "linux", "bastion"]
code: none
template: concept
---

## Why it matters

With password login, your secret travels to the server on every connection; with key login, the private key never leaves your laptop. Missing that distinction leads to pasting a private key into chat or leaving it at mode `644`, which causes SSH to reject it silently. Interviewers ask about public versus private keys, `700` versus `600`, and jump hosts. In production, you reach private servers through a bastion while keeping your private key strictly on your own machine—this chapter walks through that session.

## Definition

*SSH* is an encrypted remote shell where the client proves possession of a *private key* that pairs with a *public key* stored in the server's `authorized_keys`. Your private key stays on your local machine, while the one-line public key goes to the server (default port `22`). On the first connection, the server's host key is saved in `known_hosts`, and SSH aborts if that host key ever changes unexpectedly.

For example, `ssh dev@203.0.113.10` logs in as user `dev` on that host (`203.0.113.10` is a documentation IP range, not a real server).

## How it works

### Session, host key, and password

Omitting the username defaults to your local username, which may not exist on the server—so always specify `user@host`, and use lowercase `-p 2222` when connecting to a non-default port (`exit` or Ctrl-D closes the session). Any command you run executes on the remote machine, not your laptop.

On first connection, SSH displays the server's fingerprint and saves it to `known_hosts` once you confirm. If a future connection warns that the host identification changed, either the server was rebuilt or someone is intercepting the connection—verify the new fingerprint with an admin before deleting that line.

Unlike password auth, key auth never sends your private key over the wire. Always protect real private keys with a passphrase (so reading the file alone isn't enough to log in), never commit private keys to Git, and use an empty passphrase (`-N ""`) only for local `~/demo` exercises.

### Key files and the mode

`ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""` generates a key pair: `demo_key` (private) and `demo_key.pub` (one public line starting with `ssh-ed25519`). Append only the `.pub` line to `~/.ssh/authorized_keys` on the server—never the private key starting with `-----BEGIN`, which if pasted anywhere must be treated as leaked and replaced.

When rotating keys, append the new public key first, test a second login while keeping your old session open, and only then remove the old key. `Permission denied (publickey)` means the server rejected the offered key.

SSH refuses any private key readable by group or others (`UNPROTECTED PRIVATE KEY FILE`), so set `chmod 600` on private keys and `authorized_keys`, `700` on `~/.ssh`, and keep your home directory non-writable by others. `644` is right for `.pub` files and wrong for private keys—always check `ls -l` after `cp`, since `umask 022` defaults new files to `644`.

### Config and a jump host

`~/.ssh/config` stores host aliases (`Host demo` with `HostName`, `User`, `IdentityFile`, and `Port`) so you can just run `ssh demo`. Put specific `Host` blocks above `Host *` because SSH applies the first matching setting; use `ssh -v` to see which keys were tried and why auth failed (never share verbose logs if they expose sensitive details).

Because app servers often lack public IPs, you connect through a *bastion* (jump host) using `ssh -J bastion dev@10.0.0.8` or `ProxyJump` in `~/.ssh/config`. You authenticate at both hops while end-to-end encryption reaches the final host—keeping your private key on your laptop rather than copying it to the bastion (`10.0.0.8` is an example private IP). Prefer `ProxyJump` over agent forwarding (`ssh -A`) so the remote host cannot use your local agent.

| | Password | Key pair |
| --- | --- | --- |
| What it is | The account secret, checked on every login | A private file you keep, and a public line on the server |
| Syntax | A password at the prompt | `ssh-keygen -t ed25519` and `authorized_keys` |
| When to use | A short demo before a key exists | Everyday login, so the password is not stored on the server |
| Speed or memory | Each session sends a new secret | One setup, then a signature |
| Common pitfall | The password stays in a chat | SSH ignores the private file when it is `644` |

Pick a key for everyday login, with a passphrase, because the server never receives the private key and a loose mode makes that file practically public.

## Example

The empty passphrase is only for this demo. Do not share the private file. The fingerprint will differ on your machine.

```bash make-key.sh
mkdir -p ~/demo
ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""
ls -l ~/demo/demo_key ~/demo/demo_key.pub
```

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo/demo_key
Your public key has been saved in /home/dev/demo/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo/demo_key.pub
```

This file is created in `~/demo`. The real `~/.ssh/config` is not overwritten. 

```bash ssh-config-demo.sh
cat > ~/demo/ssh-config-demo <<'EOF'
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/demo/demo_key
  Port 22
EOF
cat ~/demo/ssh-config-demo
```

```output
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/demo/demo_key
  Port 22
```

The private file shows `600`, and the public file shows `644`. `203.0.113.10` is a documentation address, not a live host. Single quotes on the heredoc mean the tilde is not expanded, so the path stays text.

Try it yourself. Why does the private key not go into `authorized_keys`, and why does SSH drop it at `644`?

:::answer
The server needs only the public line. Anyone with the private file can make a login. If group or other can read it, SSH ignores the key. Apply `chmod 600` and keep the directory at `700`.
:::

## Common mistakes

- Pasting a private key into a chat, a ticket, or a repo. Treat it as a leak and create a new pair.
- Leaving the private file at `644`. SSH ignores an unprotected key.
- Deleting a host key warning without confirming it. The host in the middle may be real.
- Removing the old key before a new session is tested. A wrong file locks you out.
- Giving the private key to the bastion, or making `ssh -A` the default. The key stays on the laptop.

## Summary

- **Session.** `ssh user@host` is an encrypted shell. The host key in `known_hosts` must match.
- **Pair.** The public line goes into the server `authorized_keys`. The private file stays on your machine.
- **Mode.** The directory is `700`, and the private key is `600`. SSH drops a private key at `644`.
- **Config.** A `Host` alias holds `HostName`, `User`, and `IdentityFile`. Write the specific block first.
- **Jump.** `ssh -J` reaches the final host through a bastion. Do not store the private key on the bastion.

Next, the Docker course covers an image and a container. Learn to enter a container with SSH only after an image is clear.

## Practice

1. Which file's line goes into `authorized_keys`, and what does the wrong paste mean?

:::answer
One line from `.pub` goes in, and it starts with `ssh-ed25519`. The private file starts with `-----BEGIN` and must not appear in that file. If the private file was pasted, the key is a leak. Remove it from `authorized_keys` and create a new pair. Keep the old session open until the new login is tested.
:::

2. Why does a jump host not need the private key?

:::answer
`ssh -J` builds a tunnel through the bastion. The encryption of the final session goes to the final host. Auth uses the private key on your laptop. The bastion is a hop, not a key store. `ssh -A` lets the remote use your agent, so do not make it the default. ProxyJump is separate from that forwarding.
:::

## Interview Q&A

:::qa
What is the difference between a password login and a key login?
---
A password travels to the server inside the encrypted channel, and the server checks it. In a key login the server keeps only the public key, one line in `authorized_keys`. The client proves it with the private key, and the private file never reaches the server. A passphrase is the password of the key file, not the account password. Without a passphrase, anyone who can read the file can log in. Do not paste a private key into a repo or a chat.
:::

:::qa
Why does SSH reject a private key at `644`?
---
If group or other can read the file, the key is practically public. SSH warns, UNPROTECTED PRIVATE KEY FILE, and ignores the key. Apply `chmod 600` to the private file. `~/.ssh` should be `700`, and `authorized_keys` should be `600` too. Home must not be writable by others. `umask 022` makes a new file `644`. Read `ls -l` after `cp`, because a copy can leave the mode loose. `644` is fine on the public `.pub` file.
:::

:::qa
What does a changed host key warning mean?
---
On the first connection the fingerprint is saved in `known_hosts`. The next time, if the saved key and today's key differ, SSH stops. The server may have been reinstalled, or someone may be in the middle. Do not delete the line without confirming it. Get the new fingerprint from an admin. `ssh -v` says which key was offered. The demo address `203.0.113.10` is a documentation range, not a live host, so a failed connection there is expected.
:::

:::qa
What does ProxyJump do, and where does the private key stay?
---
`ssh -J bastion user@host` connects to the bastion first, then builds a tunnel to the final host. `ProxyJump` in the config does the same work. You authenticate on the bastion and on the final host. The encryption goes to the final host. The private key stays on the laptop. Do not give the key to the bastion. `10.0.0.8` is an example from a private range, not a real company server. Test the bastion alone first, then the final host, then the jump. Agent forwarding is a larger risk than this hop.
:::

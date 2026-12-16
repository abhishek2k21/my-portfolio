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

A password travels to the server on every login. In a key login the server never receives the private key. Miss that split and you will paste the private file into a chat, or a key at mode `644` will be ignored by the tool with no login. An interviewer asks about public and private, `700` and `600`, and a jump host. Where you'll see this in a real job is when you reach the final host through a bastion, and the private key stays on the laptop. This chapter is that session.

## Definition

SSH is an encrypted remote shell. The client proves that the private key is the pair of the public key the server keeps in `authorized_keys`. The private key stays on your machine. The public key is one line that goes to the server. The default port is `22`. The first time, the server host key is saved in `known_hosts`. If the key changes later, SSH stops.

A tiny example: `ssh dev@203.0.113.10` asks to log in as user `dev` on that host. `203.0.113.10` is an address from a documentation range, not a live company server.

## How it works

### Session, host key, and password

If you omit the user, the local user name is used, and that name does not have to exist on the server. Always write the user. To change the port, use `ssh -p 2222 user@host`. The SSH flag is a lowercase `-p`. `exit` or Ctrl-D closes the session. A remote command is a process on that machine, not on your laptop.

On the first connection SSH shows a fingerprint and saves it in `known_hosts` after you say yes. The next time it must match. A changed host identification means the saved key and today's key differ. The server may have been rebuilt, or someone may be in the middle. Confirm the new fingerprint with an admin before you delete the line. A connection to the demo address will fail.

A password reaches the server inside the encrypted channel, and the server checks it. In key authentication the server keeps only the public key, and the client proves identity with the private key. Do not commit that private file. The `.pub` file is public. A passphrase locks the key file, not the server account. Without it, anyone who can read the file can log in. The demo uses an empty passphrase so the command does not ask. Put a passphrase on a real key, and keep the file in `~/demo`.

### Key files and the mode

`ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""` creates a pair. `-C` is a comment. `-f` is the path. `-N` is the passphrase. An empty `-N` is only for the demo. Two files appear: `demo_key` and `demo_key.pub`. The pub file is one line that starts with `ssh-ed25519`. That same line is appended to `~/.ssh/authorized_keys` on the server. The whole private file is never appended. If the private file was pasted, treat it as a leak, remove the key, and create a new pair.

Keep a new key as ed25519 when the server accepts it. Add the public line first, test a new session, keep the old session open, then remove the old key. A wrong `authorized_keys` locks you out. The file belongs in that user's home, such as `/home/dev/.ssh/authorized_keys`. A private key starts with `-----BEGIN` and must not be pasted there. `Permission denied (publickey)` means the key was not accepted.

SSH ignores a private key when group or other can read it. The warning is UNPROTECTED PRIVATE KEY FILE. Apply `chmod 600` to the key, make `~/.ssh` `700`, and keep `authorized_keys` at `600`. Home must not be writable by others. `644` is fine on the public key and wrong on the private key. `umask 022` creates files at `644`, and `cp` can leave that mode, so read `ls -l` after a copy.

### Config and a jump host

`~/.ssh/config` holds an alias. Under `Host demo` you write `HostName`, `User`, `IdentityFile`, and `Port`. Then `ssh demo` is enough. Put specific `Host` blocks first, and `Host *` later. SSH uses the first match. The sample writes a file in `~/demo` and does not overwrite the real config. With a wrong `IdentityFile`, SSH tries other keys. `ssh -v` says which key was offered and why auth failed. A verbose log must not contain the private key. If it does, do not share it.

On many networks the private address of an app server does not open directly. A bastion, or jump host, is a machine your network can reach. `ssh -J bastion dev@10.0.0.8` connects to the bastion first, then to the final host. `ProxyJump` in the config does the same work. You authenticate in both places. The encryption of the final session goes to the final host. Do not give the private key to the bastion. The key stays on the laptop. `10.0.0.8` is an example from a private range, not a real company IP. `203.0.113.10` is a documentation range. Do not turn these numbers into a scan target.

ProxyJump fails when the bastion login fails, or when port `22` from the bastion to the final host is closed. Test the bastion, then the final host, then add `-J`. Do not make `ssh -A` the default. Agent forwarding lets the remote host use your local keys. Keep the private key and the passphrase out of logs. The public key is fine.

| | Password | Key pair |
| --- | --- | --- |
| What it is | The account secret, checked on every login | A private file you keep, and a public line on the server |
| Syntax | A password at the prompt | `ssh-keygen -t ed25519` and `authorized_keys` |
| When to use | A short demo before a key exists | Everyday login, so the password is not stored on the server |
| Speed or memory | Each session sends a new secret | One setup, then a signature |
| Common pitfall | The password stays in a chat | SSH ignores the private file when it is `644` |

Pick a key for everyday login, with a passphrase, because the server never receives the private key and a loose mode makes that file practically public.

## Example

The empty passphrase is only for this demo. Do not share the private file. The fingerprint will differ on your machine. The text below is example output, not a live server.

```bash make-key.sh
mkdir -p ~/demo
ssh-keygen -t ed25519 -C "you@example.com" -f ~/demo/demo_key -N ""
ls -l ~/demo/demo_key ~/demo/demo_key.pub
```

The text below is example output, not a live server.

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo/demo_key
Your public key has been saved in /home/dev/demo/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo/demo_key.pub
```

This file is created in `~/demo`. The real `~/.ssh/config` is not overwritten. The text below is example output, not a live server.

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

The text below is example output, not a live server.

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

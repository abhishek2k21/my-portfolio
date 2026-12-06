---
title: SSH
slug: ssh
section: git-devops
code: none
description: "An SSH session, an ed25519 key, the file modes SSH accepts, and a bastion with ProxyJump."
tags: [ssh, keys, linux, bastion]
---

## Introduction

SSH is an encrypted remote shell. ssh dev@203.0.113.10 logs in as user dev on that host. The default port is 22. -p changes the port. The first time, the server host key is saved in known_hosts. The next time, if the key changed, SSH stops, because it might be a different machine, or the server was reinstalled. Do not delete a host key without thinking. 203.0.113.10 is an address from the documentation range TEST-NET-3. It is not a live server of a company. In this chapter you learn keys, permissions, and config.

A key pair is better than a password. ssh-keygen -t ed25519 creates a private key and a .pub file. The public key goes into authorized_keys on the server. The private key stays on your machine. Do not paste it into a chat, a ticket, or a repository. A passphrase encrypts the private key file. The demo uses an empty -N so the command does not stop and ask. Put a passphrase on a real key. SSH ignores a private key when the mode is loose, such as 644. The directory ~/.ssh should be 700 and the key 600. This is the permissions chapter again, now enforced by a tool.

## 1. The session

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: The session
subtitle: Like IRCTC showing The session
nodes: User | Host | Port
captions: login | addr | 22
pill: ok | focus
step: 1. User | The user is the account you log in as. | focus: 0
step: 2. Host | The host is a name or an address. | focus: 1
step: 3. Port | The default port is 22. | focus: 2
:::

### 1.1 User, host, port

:::steps
title: User, host, port
subtitle: Like IRCTC and User, host, port
nodes: User | Host | Port
captions: login | addr | 22
pill: ok | focus
step: 1. User | The user is the account you log in as. | focus: 0
step: 2. Host | The host is a name or an address. | focus: 1
step: 3. Port | The default port is 22. | focus: 2
:::

ssh user@host is the command. If you omit the user, your local user name is sent, and it does not have to exist on the server. Always write the user in a demo. To change the port, ssh -p 2222 user@host. scp and other tools can use capital -P. Remember lowercase -p for SSH. After the connection you get a remote shell. exit or Ctrl-D closes the session. A command you run remotely is a process on that machine, not on your laptop. ps there is a different list.

On the first connection, SSH shows the host key fingerprint and asks. Yes saves the key in known_hosts. The next time the fingerprint should match. WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED means the saved key and today's key differ. The server may have been rebuilt. Someone may be in the middle. Do not delete the known_hosts line blindly. Confirm the new fingerprint with an admin. The demo address 203.0.113.10 is not a real host, so the connection there will fail. The failure is worth learning too.

### 1.2 Password and key

:::steps
title: Password and key
subtitle: Like IRCTC and Password and key
nodes: Pass | Key | Agent
captions: once | pair | memory
pill: ok | focus
step: 1. Pass | A password can be asked on every login. | focus: 0
step: 2. Key | A key pair is a public file and a private file. | focus: 1
step: 3. Agent | ssh-agent remembers the passphrase for a while. | focus: 2
:::

A password is sent to the server, inside the encrypted channel, and the server checks it. In key authentication the server never receives the private key. The server stores the public key. Your client proves who you are with the private key. If the private key file is lost, nobody can make a new login with it, unless another key is authorized. So keep an encrypted backup of the private key, and do not commit it in git. The .pub file can be committed, because it is public. Still, put it in a company repository only when that is the team rule.

A passphrase is the password of the key file, not the account password on the server. Without a passphrase, anyone who can read the file can log in. ssh-agent lets you type the passphrase once and then keeps the key in memory. Leaving an agent unlocked all day is convenient and also a risk, if someone uses your screen. Lock the laptop. The demo key has an empty passphrase so the generator does not stop and ask. Keep it in the demo-notes folder, not in place of a real ~/.ssh/id_ed25519. Put a passphrase on the real key.

## 2. Keys

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Keys
subtitle: Like IRCTC showing Keys
nodes: Type | Pub | Priv
captions: ed25519 | share | keep
pill: ok | focus
step: 1. Type | ed25519 is the practical choice today. | focus: 0
step: 2. Pub | The .pub file goes to the server. | focus: 1
step: 3. Priv | The file without an extension is private. | focus: 2
:::

### 2.1 ssh-keygen

:::steps
title: ssh-keygen
subtitle: Like IRCTC and ssh-keygen
nodes: Type | Pub | Priv
captions: ed25519 | share | keep
pill: ok | focus
step: 1. Type | ed25519 is the practical choice today. | focus: 0
step: 2. Pub | The .pub file goes to the server. | focus: 1
step: 3. Priv | The file without an extension is private. | focus: 2
:::

ssh-keygen -t ed25519 -C "you@example.com" -f demo_key -N "" creates a pair. -C is a comment. It does not have to be an email. -f is the path. -N is the passphrase. An empty -N is only for the demo. The command creates two files: demo_key and demo_key.pub. The pub file is one line that starts with ssh-ed25519. That same line is appended to ~/.ssh/authorized_keys on the server. The whole private file is never appended. If you pasted the private file, treat it as a leak, remove the key, and create a new pair. Delete the old public key from authorized_keys.

RSA is still around in many places. Keep a new key as ed25519 when the server accepts it. Do not break an old RSA key until you have another way to log in. Locking yourself out with one key is a common accident. Add the new public key first, test from a new session, keep the old session open, then remove the old key. Two sessions matter, because a bad authorized_keys locks you out. Recovery is then a console or another admin. Practice this on a demo, not alone on production.

### 2.2 authorized_keys

:::steps
title: authorized_keys
subtitle: Like IRCTC and authorized_keys
nodes: Line | File | Perm
captions: one | server | strict
pill: ok | focus
step: 1. Line | Each public key is one line. | focus: 0
step: 2. File | The file is in that user's home on the server. | focus: 1
step: 3. Perm | SSH can ignore the file when the mode is loose. | focus: 2
:::

authorized_keys lives on the server, not on your laptop, except when you are on that server yourself. The path ~/.ssh/authorized_keys belongs to the user who will log in. For user dev that is /home/dev/.ssh/authorized_keys. Root has a different home. Putting the key in the wrong user's file will not log you in as that user. Each line of the file is one key. Extra spaces or a broken line break the key. Keep the whole pub on one line. A comment can sit at the end. A private key starts with -----BEGIN. That line should not appear in authorized_keys.

The server sshd config can set PasswordAuthentication no and turn passwords off. Then only keys work. That is team policy. Do not edit sshd_config on production in this chapter. Reading it on a local demo is enough. AllowUsers and PermitRootLogin are ideas in that same file. Keeping root login off is common hardening. More than the details, remember that the server decides which methods are allowed. The client only offers. Permission denied (publickey) means the key was not accepted. It does not always mean you needed a password.

## 3. Modes SSH cares about

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Modes SSH cares about
subtitle: Like IRCTC showing Modes SSH cares about
nodes: Dir | Key | Pub
captions: 700 | 600 | 644
pill: ok | focus
step: 1. Dir | The ~/.ssh directory should be 700. | focus: 0
step: 2. Key | The private key should be 600. | focus: 1
step: 3. Pub | The public key can be 644. | focus: 2
:::

### 3.1 700 and 600

:::steps
title: 700 and 600
subtitle: Like IRCTC and 700 and 600
nodes: Dir | Key | Pub
captions: 700 | 600 | 644
pill: ok | focus
step: 1. Dir | The ~/.ssh directory should be 700. | focus: 0
step: 2. Key | The private key should be 600. | focus: 1
step: 3. Pub | The public key can be 644. | focus: 2
:::

SSH ignores a private key when group or other can read it. The warning UNPROTECTED PRIVATE KEY FILE is exactly that. The fix is chmod 600 on the key. Make the directory ~/.ssh 700, so nobody else can list that folder or open the files. Keep authorized_keys at 600 too. The home directory should not be writable by others, or someone can replace your .ssh. These checks exist because a loose permission makes the key practically public. After chmod, try ssh again. The old error stays until the mode is tight.

644 is fine on a public key, because it is not a secret. 644 is wrong on a private key. The two file names look similar, so read the type with ls -l. The private file is longer and contains a BEGIN line. The pub file is one short line. Leaving chmod 644 on the wrong file is the same bug. umask 022 makes a new file 644. ssh-keygen usually sets the private key to 600 itself. If you cp the file somewhere, the mode can become 644. Always look at ls -l after a copy.

### 3.2 The config file

:::steps
title: The config file
subtitle: Like IRCTC and The config file
nodes: Host | Name | File
captions: alias | real | key
pill: ok | focus
step: 1. Host | Host is a short name you type. | focus: 0
step: 2. Name | HostName is the real address. | focus: 1
step: 3. File | IdentityFile is the path of the private key. | focus: 2
:::

~/.ssh/config is a text file. Host demo is an alias. Under it you write HostName 203.0.113.10, User dev, IdentityFile, and Port. Then ssh demo is enough. Indent with spaces. A wrong Host block can also catch other hosts if you put Host * first. Put specific Host blocks first and generic ones later. SSH uses the first match. Keep the config at 600 or 644, and the directory at 700. The sample here writes a file in demo-notes. It does not overwrite your real config. Read it to understand, and add it to your config only when the address is real.

If IdentityFile is wrong, SSH tries other keys and you think it is asking for a password. ssh -v shows extra log: which key was offered, what the host key was, and why auth failed. -v is the first debug step. -vvv is more. The log should not contain the contents of the private key. If it does, do not share it. Before you paste verbose output into a ticket, remove host names and user names if they are sensitive. Pasting the demo address is fine, because it is a documentation range.

## 4. A jump host

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: A jump host
subtitle: Like IRCTC showing A jump host
nodes: Bastion | Jump | End
captions: hop | -J | auth
pill: ok | focus
step: 1. Bastion | A bastion is the machine in the middle that your laptop can reach directly. | focus: 0
step: 2. Jump | -J or ProxyJump uses that hop. | focus: 1
step: 3. End | You still authenticate to the final host with your key. | focus: 2
:::

### 4.1 ProxyJump

:::steps
title: ProxyJump
subtitle: Like IRCTC and ProxyJump
nodes: Bastion | Jump | End
captions: hop | -J | auth
pill: ok | focus
step: 1. Bastion | A bastion is the machine in the middle that your laptop can reach directly. | focus: 0
step: 2. Jump | -J or ProxyJump uses that hop. | focus: 1
step: 3. End | You still authenticate to the final host with your key. | focus: 2
:::

In many networks the private address of an app server does not open directly from a laptop. A bastion, or jump host, is a machine whose address is reachable from your network. ssh -J bastion dev@10.0.0.8 connects to the bastion first, then builds a tunnel through it to the final host. ProxyJump in the config does the same job. You authenticate to the bastion and also to the final host. The encryption of the final session goes to the final host. Do not put your private key on the bastion. The key stays on your laptop. The bastion is only a hop.

10.0.0.8 is an example from a private range, fine for documentation, not a real company IP. 203.0.113.10 is a public documentation range. Do not turn these numbers into a scan target. ProxyJump fails when the bastion login fails, or when port 22 from the bastion to the final host is closed. Those are different errors. -v shows where it stopped. First ssh to the bastion and look. Then the final host. Then -J. Do not debug all three at once. That short order looks good in an interview.

### 4.2 What not to share

:::steps
title: What not to share
subtitle: Like IRCTC and What not to share
nodes: Priv | Pass | Host
captions: never | phrase | ask
pill: ok | focus
step: 1. Priv | A private key is never pasted. | focus: 0
step: 2. Pass | A passphrase is not shared either. | focus: 1
step: 3. Host | Confirm a host key change with an admin. | focus: 2
:::

Remove the private key and the passphrase from logs, screenshots, and pull request descriptions. The public key is fine. A line in known_hosts also identifies a host. Do not publish it without a need. Agent forwarding, ssh -A, lets the remote machine use your local agent. It is convenient and also dangerous, because the remote host can connect onward with your keys while the session is open. Do not make -A the default in this chapter. Prefer ProxyJump. Use forwarding only when you understand the risk.

The practical thread of this whole Git and Linux course is this. From objects to history, from a branch to review, from files to permissions, from a process to a signal, from a script to quotes, from a network to a port, and from SSH to a key. Every demo number is fake. A company server, key, or process list is not here. You can run the commands on your laptop. On production the same commands run with care: read first, then write, and do not share a private thing. The next course is Docker, where an image and a container show up. Entering a container over SSH can wait until an image is clear.

## 5. Commands and config

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: Ek team jaise IRCTC server pe SSH key se login kar sakti hai. Yeh IRCTC ka private host nahi hai, sirf SSH ka idea hai.
en: A team like IRCTC can log in to a server with an SSH key. This is not a private host from IRCTC. It is the ordinary SSH idea.
:::

:::steps
title: Config
subtitle: Like IRCTC reading a config file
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
subtitle: Like IRCTC keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

The empty passphrase is only for this demo so the command does not ask a question. Put a passphrase on a real key. The fingerprint line can differ. Never share the private file.

```bash make-key.sh
mkdir -p "$HOME/demo-notes"
ssh-keygen -t ed25519 -C "you@example.com" -f "$HOME/demo-notes/demo_key" -N ""
ls -l "$HOME/demo-notes/demo_key" "$HOME/demo-notes/demo_key.pub"
```

Example output, not run in CI:

```output
Generating public/private ed25519 key pair.
Your identification has been saved in /home/dev/demo-notes/demo_key
Your public key has been saved in /home/dev/demo-notes/demo_key.pub
-rw------- 1 dev dev 411 Dec  6 10:20 /home/dev/demo-notes/demo_key
-rw-r--r-- 1 dev dev  96 Dec  6 10:20 /home/dev/demo-notes/demo_key.pub
```

This file is created in demo-notes. It does not overwrite your real ~/.ssh/config. 203.0.113.10 is a documentation address, not a live host.

```bash ssh-config-demo.sh
cat > "$HOME/demo-notes/ssh-config-demo" <<'EOF'
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/.ssh/id_ed25519
  Port 22
EOF
cat "$HOME/demo-notes/ssh-config-demo"
```

Example output, not run in CI:

```output
Host demo
  HostName 203.0.113.10
  User dev
  IdentityFile ~/.ssh/id_ed25519
  Port 22
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like IRCTC running one command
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
line: SSH logs me in with a key. The private key stays on my machine. | Use this as the definition.
line: I never paste a private key into a chat or a repository. | Use this before you share debug output.
line: If SSH says the key is unprotected, I chmod it to 600. | Use this for the permissions warning.
line: A changed host key is a stop sign until an admin confirms it. | Use this instead of deleting known_hosts immediately.
line: ProxyJump uses a bastion as a hop. My key does not sit on the bastion. | Use this when a private server is not directly reachable.
line: I test the new key from a second session before I remove the old one. | Use this so you do not lock yourself out.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The session.** ssh user@host is the command. If you omit the user, your local user name is sent, and it does not have to exist on the server. Always write the user in a demo. To change the port, ssh -p 2222 user@host. scp and other tools can use capital -P. Remember lowercase -p for SSH. After the connection you get a remote shell. exit or Ctrl-D closes the session. A command you run remotely is a process on that machine, not on your laptop. ps there is a different list.
- **2. Keys.** ssh-keygen -t ed25519 -C "you@example.com" -f demo_key -N "" creates a pair. -C is a comment. It does not have to be an email. -f is the path. -N is the passphrase. An empty -N is only for the demo. The command creates two files: demo_key and demo_key.pub. The pub file is one line that starts with ssh-ed25519. That same line is appended to ~/.ssh/authorized_keys on the server. The whole private file is never appended. If you pasted the private file, treat it as a leak, remove the key, and create a new pair. Delete the old public key from authorized_keys.
- **3. Modes SSH cares about.** SSH ignores a private key when group or other can read it. The warning UNPROTECTED PRIVATE KEY FILE is exactly that. The fix is chmod 600 on the key. Make the directory ~/.ssh 700, so nobody else can list that folder or open the files. Keep authorized_keys at 600 too. The home directory should not be writable by others, or someone can replace your .ssh. These checks exist because a loose permission makes the key practically public. After chmod, try ssh again. The old error stays until the mode is tight.
- **4. A jump host.** In many networks the private address of an app server does not open directly from a laptop. A bastion, or jump host, is a machine whose address is reachable from your network. ssh -J bastion dev@10.0.0.8 connects to the bastion first, then builds a tunnel through it to the final host. ProxyJump in the config does the same job. You authenticate to the bastion and also to the final host. The encryption of the final session goes to the final host. Do not put your private key on the bastion. The key stays on your laptop. The bastion is only a hop.

## Practice Questions

1. What is the default SSH port, and how do you change it?

:::answer
**Answer:** The default is 22. The SSH flag is lowercase -p.

1. Writing the user in user@host is safer in a demo.
2. The scp port flag can be capital.
3. A remote command is a process on that machine.
4. exit closes the session.

**Edges:** 203.0.113.10 is a documentation address. Do not expect a real login there.
:::

2. Why does SSH stop when the host key changes?

:::answer
**Answer:** The saved key and today's key differ. That can be another machine or a reinstall.

1. The first time, the key is saved in known_hosts.
2. Do not clear the warning with a blind delete.
3. Confirm the new fingerprint with an admin.
4. An attacker in the middle can also change the key.

**Edges:** The demo address will not connect. Understanding the failure is useful too.
:::

3. Where do the private key and the public key go?

:::answer
**Answer:** The private key stays on your machine. The public key is one line in authorized_keys on the server.

1. ed25519 is practical for a new key.
2. The .pub file starts with ssh-ed25519.
3. A BEGIN line belongs to the private file.
4. On a leak, create a new pair and remove the old pub.

**Edges:** Test a new session before you remove the old key, or you lock yourself out.
:::

4. Why does SSH ignore a loose private key?

:::answer
**Answer:** If group or other can read the key, it is practically public. chmod 600 is the fix.

1. ~/.ssh should be 700.
2. Keep authorized_keys tight too.
3. The public .pub file can be 644.
4. After cp, the mode can change.

**Edges:** umask 022 makes a new file 644. That is wrong for a private key.
:::

5. Why does ProxyJump not put the private key on the bastion?

:::answer
**Answer:** The key stays on the laptop. The bastion is only a hop. Your client encrypts through to the final host.

1. -J bastion user@final is the command.
2. You authenticate to both the bastion and the final host.
3. Test the bastion on its own first.
4. -A agent forwarding is not the default.

**Edges:** 10.0.0.8 is an example private address, not a company IP.
:::

6. When would you run ssh -v?

:::answer
**Answer:** When login fails and you want to see which key was offered and what the host key was.

1. -v is the first debug level.
2. The private key contents should not be in the log.
3. Remove names before you paste verbose output.
4. Permission denied (publickey) means the key was not accepted.

**Edges:** In the config, specific Host blocks come before a generic Host star.
:::

## Assignment

In demo-notes, create an ed25519 pair with ssh-keygen. You can leave the passphrase empty for the demo, but write in your notes that a real key needs a passphrase. Show with ls -l that the private key is 600. chmod 644, try ssh -i with that key, read the warning, then put 600 back. Put the public line in a demo file shaped like authorized_keys, never the private file. Do not actually log in to 203.0.113.10. Write the config sample in the demo folder. Do not overwrite your real ~/.ssh/config.

## Q&A

:::qa
What happens as an SSH session starts?
---
The client connects to port 22 on the server, or to the port from -p. The server shows its host key. The first time you save it in known_hosts. Later, on a mismatch, SSH stops. Then authentication happens, with a password or a key. After that you get a remote shell.

Write the user in user@host. A remote command is a process on that server. 203.0.113.10 is a documentation address, not a live company host. Confirm a host key change with an admin. Do not delete the line and continue.
:::

:::qa
How is key authentication different from a password?
---
The server checks a password. With a key, the server has only the public key, one line in authorized_keys. The private key stays on the laptop and the client proves itself with it. You do not send the private file to the server.

A passphrase encrypts the key file. It is not the account password. ssh-agent remembers it for a while. If the private key leaks, create a new pair. The .pub file can be shared. The file with BEGIN is never shared.
:::

:::qa
Why does SSH take permissions so seriously?
---
If group or other can read the private key, anyone can log in as that account. SSH ignores such a key and says UNPROTECTED PRIVATE KEY FILE. The fix is 600. ~/.ssh is 700. authorized_keys should be tight. The home directory should not be writable by others.

A public key can be 644. cp can leave the mode at 644, so look at ls -l after a copy. The chmod chapter applies right here.
:::

:::qa
What belongs in authorized_keys, and what does not?
---
Only one line of a public key, starting with ssh-ed25519. Not the private file, not a BEGIN block, and not a passphrase. The file is in the home of the user you want to log in as. The wrong user's file does not create that login.

Add the new key first, test from a second session, keep the old session open, then remove the old line. Do not lock yourself out with a single key. PasswordAuthentication is server policy. Permission denied (publickey) means the offer was not accepted.
:::

:::qa
What does ProxyJump do?
---
It uses a bastion as a hop when the private address of the final host does not open directly. ssh -J bastion user@final goes to the bastion first, then a tunnel. You authenticate to both. The private key does not go to the bastion. The final encryption stays with the final host.

Test the bastion alone first, then the final host, then -J. 10.0.0.8 is an example. Agent forwarding with -A lets the remote use your keys. Do not make that the default.
:::

:::qa
Why are Host and HostName different in an SSH config?
---
Host is the short name you type after ssh. HostName is the real address. User, Port, and IdentityFile live in that same block. Specific blocks come first and Host star comes later, because the first match wins.

Write the sample file in demo-notes. Do not overwrite the real ~/.ssh/config until the address is real. ssh -v says which key was offered. Remove private things before you share that log.
:::


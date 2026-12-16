---
title: "Shell Scripting"
slug: shell-scripting
section: git-devops
description: "The shebang tells the kernel to use bash, set -euo pipefail stops a hidden failure, and quotes keep a space inside one argument."
tags: ["bash", "shell", "script", "exit-code"]
code: none
template: concept
---

## Why it matters

A short script still hands `rm` or `cp` the wrong target when a variable is empty or a space splits it. Without strict mode the next line keeps running and the first failure stays hidden. An interviewer asks about `set -euo pipefail`, quotes, and the exit status. Where you'll see this in a real job is when a deploy script deletes quietly on an empty path. This chapter is how to run that text file safely.

## Definition

A shell script is a text file that the shell runs line by line. The first line can be a shebang, such as `#!/usr/bin/env bash`. From that line the kernel knows to read the file with bash. Every command leaves an exit status. `0` is success. Non-zero is failure. `set -euo pipefail` turns on three separate stop rules together. Quotes keep a variable as one argument.

A tiny example: after `name="dal fry"`, `echo $name` can become two arguments. `echo "$name"` is one argument. A file name with a space reaches the wrong `cp` through that split.

## How it works

### Shebang and strict mode

The shebang must be the very first line of the file, with no space before it. Otherwise the kernel does not treat it as a shebang. `env bash` finds bash on PATH, so it breaks less often than a hard-coded path. `#!/bin/sh` is dash on many systems, not bash. Arrays and `[[ ]]` are safe when the interpreter is bash. The extension `.sh` is for a person. The kernel does not look at the extension. `chmod +x` is required when you run `./script.sh`. `bash script.sh` calls the interpreter directly, so `x` is not required in that case.

`set -e` stops on a non-zero status. Without `-e` the next line runs and you do not learn that the first command failed. `set -u` turns an unset variable into an error. An empty string is set, it is only empty. Unset means the variable was never created. `set -o pipefail` treats the pipeline as failed when any part fails, not only the last command. `false | true` is success without pipefail, because `true` is success. With pipefail the pipeline fails. Writing all three as `set -euo pipefail` is a common habit.

`set -e` does not stop on every failure. Failure inside the condition of `if`, `while`, or `until` is expected. In `cmd1 && cmd2`, a failure of `cmd1` does not end the script, because `&&` is handling that failure. Do not say in an interview that `-e` always exits on every error. Inside a pipe, `-e` without pipefail looks at the last command. Keep both flags. The two sides of a pipe can be separate processes. An assignment inside a loop can vanish after a pipe, because it happens in a subshell.

### Quotes, arguments, and status

Always write `"$var"` unless you mean to split. Inside single quotes `$name` does not expand. That is useful when a dollar sign should stay text. A glob can also apply to an unquoted value. `"$name_file"` looks up a variable named `name_file`. `"${name}_file"` joins `_file` after the value of `name`. `${1:-demo}` uses `demo` when the first argument is unset or empty. `${1-demo}` defaults only when it is unset, not when the string is empty.

`$0` is the path of the script. `$1` is the first argument. `$#` is the count. `"$@"` passes every argument with its boundaries. `"$*"` joins them into one string. In a wrapper, write `tool "$@"`. `shift` removes the first argument. A wrong shift turns data into a flag. Write usage on stderr, `echo ... >&2`, and `exit 2`. `2` is the convention for bad usage. `0` is success, and `1` is a general failure. Save `$?` at once, `status=$?`, because the next command overwrites it. After `echo`, `$?` is often `0`.

`[[ -z "$name" ]]` is true when the string is empty. `-n` is non-empty, `-f` is a file, and `-d` is a directory. `[[ ]]` is a bash builtin. `[` is a command and needs spaces inside it. `>` truncates a file. `>>` appends. `2>&1` sends stderr where stdout is going now. Order matters: point stdout at the file first, then `2>&1`. Do not run `cp` or `rm` on an empty destination. Write a guard such as `[[ -n "$dest" ]]`, then the command.

### The loop

`for file in *.txt; do echo "$file"; done` walks the matches. The quotes belong on the echo. The glob in the `for` list is unquoted because you want the expansion. If no txt file exists, bash by default loops once on the literal `*.txt`. `shopt -s nullglob` turns an empty match into an empty list. On a long tree, use `find`. `while IFS= read -r line; do ...; done < file` reads line by line and keeps a leading space. Feeding `while` from a pipe can create a subshell, so a count inside the loop shows as zero outside. The redirect `< file` does not have that bug. Avoid `ls | while read`.

A function is `name() { ... }`. Without the `local` keyword a variable stays global. The status of a function is its last command. `return` gives a number, not text. Echo text on stdout and debug on stderr. Keep this order: shebang, strict mode, argument check, then the real work. At the end the status of the last command becomes the status of the script, unless you write `exit 0`.

| | `"$var"` | Unquoted `$var` |
| --- | --- | --- |
| What it is | One argument, spaces included | Shell split and glob |
| Syntax | `cp "$src" "$dest"` | `cp $src $dest` |
| When to use | A path, a name, or any value that must stay one piece | When you mean several arguments |
| Speed or memory | One string, no extra copy | Several arguments, and a wrong target is not cheap |
| Common pitfall | `"$name_file"` looks up a different variable | An empty value hands `rm` the wrong path |

Pick quotes for a path and a name, because a space and an empty string without quotes can reach another file or the root.

## Example

`~/demo/hello.sh` prints the default `demo` when you run it with no argument. This file is not executed here. The text below is example output, not a live server.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

The text below is example output, not a live server.

```output
hello demo
```

The first line has no pipefail. The second line turns it on. `set -e` is absent here so echo can run. The text below is example output, not a live server.

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

The text below is example output, not a live server.

```output
no-pipefail:0
pipefail:1
```

Without pipefail the status belongs to `true`, which is `0`. pipefail counts the `false` in the middle, so the status is `1`.

Try it yourself. Why does `set -e` not stop inside `if`, and how does `"$@"` differ from `"$*"`?

:::answer
Failure in the condition of `if` is expected, so `-e` does not end the script. `"$@"` keeps arguments separate. `"$*"` joins them into one string.
:::

## Common mistakes

- Leaving a blank line above the shebang. The kernel ignores it.
- Treating `set -e` as a guarantee on every error. A condition and `&&` are exceptions.
- Calling a pipeline strict while forgetting pipefail. The `false` in the middle stays hidden.
- Putting a path into `rm` or `cp` without quotes. Spaces become two arguments.
- Reading `$?` after echo. Echo overwrites it with `0`.

## Summary

- **Shebang.** `#!/usr/bin/env bash` tells the kernel to use bash. The kernel does not look at a `.sh` extension.
- **Strict.** `-e` stops on a command error, `-u` stops on unset, and pipefail counts a failure in the middle.
- **Quotes.** `"$var"` is one argument. `${name}_file` makes the boundary clear. `"$@"` keeps arguments apart.
- **Status.** `0` is success. Usage goes to stderr with `exit 2`. Save `$?` at once.
- **Loop.** An unquoted glob expands. `while read < file` does not create a subshell. A pipe can.

Next, Network Commands shows an address, a port, `ss`, and `curl`.

## Practice

1. Why does `false | true` return `0` without pipefail?

:::answer
The default status of a pipeline is the status of the last command. `true` is success, so the status is `0`. The `false` in the middle stays hidden. `set -o pipefail` makes a failure in any part the status of the pipeline, so the status is `1`. `set -e` catches this pipe only when pipefail is also on.
:::

2. What is the difference between `${1:-demo}` and `${1-demo}`?

:::answer
The form with the colon supplies the default when the first argument is unset or an empty string. The form without the colon supplies the default only when it is unset. An empty string stays empty there. The form with the colon is the useful one in an ordinary script, because a caller who passed `""` should still get demo.
:::

## Interview Q&A

:::qa
What do the three parts of `set -euo pipefail` do?
---
`-e` stops on commands that return a non-zero status and are not part of a condition. `if` and `&&` are exceptions. `-u` turns an unset variable into an error. An empty string is not unset. `pipefail` treats the pipeline as failed when any part fails, not only the last command. `false | true` is `0` without pipefail and `1` with pipefail. Write all three together, or a failure in the middle stays hidden.
:::

:::qa
How do quotes protect a variable?
---
Without quotes the shell splits on spaces and can apply a glob. With `name="dal fry"`, `echo $name` can become two arguments. `"$name"` is one argument. Keep a path in quotes for that reason, or `cp` and `rm` see the wrong target. `"$@"` keeps the boundaries of the arguments. `"$*"` joins them into one string. `"${name}_file"` joins text after the value of name. `"$name_file"` looks up a different variable.
:::

:::qa
What do exit statuses `0`, `1`, and `2` mean?
---
`0` is success. Non-zero is failure. `1` is a common choice for a general failure. `2` is the convention for bad usage, not a law of the kernel. Write usage on stderr, `>&2`, so a pipe does not treat it as data. The next command overwrites `$?`, so save it at once. After `echo` the status is often `0`. The status of the script is the status of the last command, unless you write `exit`.
:::

:::qa
What does `for *.txt` do in an empty directory?
---
By default bash loops once on the literal string `*.txt` when nothing matches. You then process a file name that does not exist. `shopt -s nullglob` turns an empty match into an empty list. Keep quotes on the echo so a space in the name stays one argument. On a long tree, use `find`. `ls | while read` can create a subshell, so a count inside the loop does not show outside. The redirect `< file` does not have that bug.
:::

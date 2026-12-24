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

Even a short shell script can hand `rm` or `cp` the wrong target when a variable is empty or contains a space that splits into two arguments. Without strict mode, the script keeps running past a failed command and hides the root cause. Interviewers ask about `set -euo pipefail`, quoting, and exit statuses. In production, an unquoted empty variable in a deploy script can silently wipe the wrong path—this chapter teaches you how to run shell scripts safely.

## Definition

A *shell script* is a plain text file executed line by line by a shell. Starting the first line with a *shebang* like `#!/usr/bin/env bash` tells the kernel which interpreter to launch, and every command exits with a status code (`0` for success, non-zero for failure). Enabling `set -euo pipefail` activates three strict safety checks, while double quotes keep a variable's value together as a single argument.

For example, after `name="dal fry"`, unquoted `echo $name` splits into two arguments, whereas `echo "$name"` stays one—preventing filenames with spaces from breaking `cp`.

## How it works

### Shebang and strict mode

The shebang must sit on line 1 with no leading spaces or blank lines above it, or the kernel ignores it. Using `#!/usr/bin/env bash` locates `bash` via `PATH` (more portable than a fixed path), whereas `#!/bin/sh` points to `dash` on many Linux systems and lacks `bash` features like arrays and `[[ ]]`. The `.sh` extension is only for humans; run `./script.sh` with `chmod +x`, or invoke `bash script.sh` directly.

Strict mode combines three flags: `set -e` exits on a non-zero status so failures don't cascade silently; `set -u` treats unset variables as errors (distinguishing an empty string `""` from an undefined variable); and `set -o pipefail` fails a pipeline if *any* stage fails rather than only the last (`false | true` exits `0` without `pipefail`, and `1` with it).

Note that `set -e` does not abort inside `if`, `while`, or `until` conditions or on the left side of `&&` (since those test for failure intentionally). Also remember that pipes run each side in a subshell, so variable assignments inside a piped loop vanish when the pipe finishes.

### Quotes, arguments, and status

Always quote variables as `"$var"` unless you intentionally want word splitting and globbing; use single quotes when `$name` must stay literal text. Use braces like `"${name}_file"` so Bash doesn't look for a variable named `name_file`, and use `${1:-demo}` to fall back to `demo` when `$1` is unset or empty (whereas `${1-demo}` only falls back when unset).

Special variables track arguments and status: `$0` is the script path, `$1` is the first argument, `$#` is the argument count, `"$@"` preserves each argument's boundaries (always use `tool "$@"` in wrappers), and `"$*"` joins them into one string. Use `shift` carefully, print usage errors to stderr (`echo ... >&2`) with `exit 2`, and capture `$?` immediately (`status=$?`) before the next command like `echo` overwrites it.

For tests, `[[ -z "$name" ]]` checks empty strings (`-n` non-empty, `-f` file, `-d` directory) using Bash's safer `[[ ]]` builtin. Redirections follow order: `> file 2>&1` sends stdout to the file first and then points stderr there too (`>>` appends). Always guard destructive commands with `[[ -n "$dest" ]]` before running `cp` or `rm`.

### The loop

`for file in *.txt; do echo "$file"; done` lets the unquoted glob expand while quoting `"$file"` inside the loop (`shopt -s nullglob` avoids looping over literal `*.txt` when no files match, and `find` handles deep trees). To read lines cleanly without subshell variable bugs or losing leading spaces, use `while IFS= read -r line; do ...; done < file` instead of piping `ls | while read`.

Functions use `name() { ... }`—declare variables with `local` so they don't leak globally, and note that `return` passes a numeric status while text output goes to stdout. Structure scripts cleanly: shebang, strict mode, argument validation, then main logic.

| | `"$var"` | Unquoted `$var` |
| --- | --- | --- |
| What it is | One argument, spaces included | Shell split and glob |
| Syntax | `cp "$src" "$dest"` | `cp $src $dest` |
| When to use | A path, a name, or any value that must stay one piece | When you mean several arguments |
| Speed or memory | One string, no extra copy | Several arguments, and a wrong target is not cheap |
| Common pitfall | `"$name_file"` looks up a different variable | An empty value hands `rm` the wrong path |

Pick quotes for a path and a name, because a space and an empty string without quotes can reach another file or the root.

## Example

`~/demo/hello.sh` prints the default `demo` when you run it with no argument. This file is not executed here.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

```output
hello demo
```

The first line has no pipefail. The second line turns it on. `set -e` is absent here so echo can run. 

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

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

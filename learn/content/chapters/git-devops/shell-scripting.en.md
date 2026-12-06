---
title: "Shell Scripting"
slug: shell-scripting
section: git-devops
code: none
description: "Bash shebang, set -euo pipefail, quotes, exit status, and the common mistakes in a loop."
tags: [bash, shell, script, exit-code]
---

## Introduction

A shell script is a text file the shell runs line by line. The first line can be a shebang, such as #!/usr/bin/env bash. The kernel uses that line to read the file with bash. env finds bash on PATH, which is better than hard-coding one path. The script needs chmod +x if you run it as ./script.sh. bash script.sh calls the interpreter directly, so the x bit is not required in that case. This chapter is about bash. sh and bash are not the same. [[ ]] is a bash test. Portable sh uses [ ].

Even a short script can do damage if a variable is empty and you drop it into rm or cp without quotes. So learn strict mode: set -euo pipefail. -e stops on an error. -u stops on an unset variable. pipefail treats a pipeline as failed when any part fails, not only the last command. Quotes keep a variable as one argument. Exit status 0 is success. Non-zero is failure. $? is the status of the previous command. The sample script does not run in CI. It is an example. A company production script is not here.

## 1. Shebang and strict mode

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Shebang and strict mode
subtitle: Like Paytm showing Shebang and strict mode
nodes: Shebang | Env | Run
captions: first | path | invoke
pill: ok | focus
step: 1. Shebang | The first line names the interpreter. | focus: 0
step: 2. Env | env finds bash on PATH. | focus: 1
step: 3. Run | ./ runs when the x bit is set. | focus: 2
:::

### 1.1 Which shell

:::steps
title: Which shell
subtitle: Like Paytm and Which shell
nodes: Shebang | Env | Run
captions: first | path | invoke
pill: ok | focus
step: 1. Shebang | The first line names the interpreter. | focus: 0
step: 2. Env | env finds bash on PATH. | focus: 1
step: 3. Run | ./ runs when the x bit is set. | focus: 2
:::

Keep #!/usr/bin/env bash as the very first line of the file, with no space before it. Otherwise the kernel does not treat it as a shebang. Bash features, such as arrays and [[ ]], are safe only when the interpreter is bash. If the shebang is /bin/sh, sh is not bash on many systems. On Ubuntu, sh is often dash, which fails on bashisms. If you mean bash, write bash. The .sh extension is only for people. The kernel does not look at the extension. It looks at the shebang or at the command you typed.

set -e stops the script when a command returns a non-zero status. Without -e, the script continues to the next line and you do not notice that the first command failed. set -u turns an unset variable into an error. That is different from an empty string. An empty string is set, it is just empty. Unset means the variable was never created. set -o pipefail does not limit the pipeline status to the last command. false | true is success without pipefail, because true succeeded. With pipefail the pipeline fails, because false failed. Writing all three as set -euo pipefail is a common habit.

### 1.2 Exceptions to set -e

:::steps
title: Exceptions to set -e
subtitle: Like Paytm and Exceptions to set -e
nodes: If | And | Read
captions: test | chain | status
pill: ok | focus
step: 1. If | An if condition is allowed to fail. The script does not stop. | focus: 0
step: 2. And | A failure inside an and-or chain can also be a test. | focus: 1
step: 3. Read | Read the status message. Do not trust set alone. | focus: 2
:::

set -e does not stop on every failure. A failure in the condition of if, while, or until is expected, so the script does not die there. In cmd1 && cmd2, a failure of cmd1 does not kill the whole script, because && is handling that failure. This exception is useful and also confusing. Do not say in an interview that set -e always exits on every error. Say that it exits on commands that are not part of a condition. You can still check the status yourself after an important command. Strict mode is insurance, not a replacement for thinking.

Inside a pipe, set -e without pipefail looks at the last command. So without pipefail you can think the script is strict while a false in the middle stays hidden. Keep both flags together. Also be careful when you capture a pipeline into a variable. A pipe with mapfile or read can run in a subshell, so the variable is not visible outside. That is an advanced bug. For now, remember that the two sides of a pipe can be separate processes. An assignment inside a loop can vanish after the pipe. If you need the value, think of a temporary file or process substitution instead of the pipe.

## 2. Quotes

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Quotes
subtitle: Like Paytm showing Quotes
nodes: Double | Single | None
captions: expand | literal | split
pill: ok | focus
step: 1. Double | Double quotes expand variables and keep spaces. | focus: 0
step: 2. Single | Single quotes keep almost everything literal. | focus: 1
step: 3. None | Without quotes, the shell splits words. | focus: 2
:::

### 2.1 Double, single, and none

:::steps
title: Double, single, and none
subtitle: Like Paytm and Double, single, and none
nodes: Double | Single | None
captions: expand | literal | split
pill: ok | focus
step: 1. Double | Double quotes expand variables and keep spaces. | focus: 0
step: 2. Single | Single quotes keep almost everything literal. | focus: 1
step: 3. None | Without quotes, the shell splits words. | focus: 2
:::

After name="dal fry", echo $name can become two arguments, dal and fry. echo "$name" is one argument. If a file name contains a space, this bug hands cp and rm the wrong target. Always write "$var" unless you intentionally want the split. Inside single quotes, $name does not expand. That is useful when you want the dollar sign as text, such as in a remote command. Putting a single quote inside single quotes is awkward. Close the quote, concatenate, or use double quotes if you want expansion.

A glob can also apply to an unquoted variable. If the value is *.txt and you use it without quotes, the shell substitutes the names of matching files. Quotes stop the glob. A dollar with curly braces, such as ${name}, marks the end of the variable when you add letters after it. "$name_file" looks up a variable named name_file. "${name}_file" adds _file after the value of name. The default ${1:-demo} uses demo when the first argument is unset or empty. ${1-demo} defaults only when it is unset, not when it is an empty string. The form with the colon is the more useful everyday one.

### 2.2 Arguments and shift

:::steps
title: Arguments and shift
subtitle: Like Paytm and Arguments and shift
nodes: Zero | One | All
captions: script | first | list
pill: ok | focus
step: 1. Zero | $0 is the name of the script. | focus: 0
step: 2. One | $1 is the first argument. | focus: 1
step: 3. All | "$@" keeps every argument separate. | focus: 2
:::

$0 is the path of the script, as the user typed it. $1 and $2 are the following arguments. $# is the count. "$@" passes every argument with its original boundaries. "$*" joins them into one string. When you forward them to a loop or to another command, "$@" is the right one. Without quotes, $@ splits. So in a wrapper script you write tool "$@". That is how you give the next command the same arguments you received. People mix up $*. In an interview, say that star joins and at, inside quotes, keeps them separate.

shift removes $1 and moves the remaining arguments forward by one. Use it when you have consumed the first flag. A wrong shift makes you treat a data argument as a flag. getopts is optional. In a short script, $1 and a usage message are enough. Write usage to stderr, echo ... >&2, and exit 2. Exit 2 meaning bad usage is a convention, not a kernel law. 0 is success and 1 is a general failure. Keep those two numbers consistent in your script so another script can understand your status.

## 3. Exit status

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Exit status
subtitle: Like Paytm showing Exit status
nodes: Zero | Other | Ask
captions: ok | fail | dollar
pill: ok | focus
step: 1. Zero | 0 is success. | focus: 0
step: 2. Other | 1 through 255 is failure. | focus: 1
step: 3. Ask | $? is the status of the previous command. | focus: 2
:::

### 3.1 Zero and the rest

:::steps
title: Zero and the rest
subtitle: Like Paytm and Zero and the rest
nodes: Zero | Other | Ask
captions: ok | fail | dollar
pill: ok | focus
step: 1. Zero | 0 is success. | focus: 0
step: 2. Other | 1 through 255 is failure. | focus: 1
step: 3. Ask | $? is the status of the previous command. | focus: 2
:::

Every command leaves a small integer behind. The shell stores it in $?, but the next command overwrites it. So save the status immediately: status=$?. Then check that variable. if command; then is the success branch. if treats a failure of command as false, and set -e does not treat that if as a script-ending error. [[ -z "$name" ]] is true when the string is empty. -n checks non-empty. -f means the file exists. -d means a directory. You can write these tests with [ ] too, but spaces inside [ are required, because [ is a command.

[[ ]] is a bash builtin and is safer with quotes. [ ] or test is the older command. Inside it, > can become a redirect if you are not careful. The scripts in this course use [[ ]], which is why the shebang is bash. Do not mix the status with echo. echo is almost always success, so after echo "$status" the new $? becomes 0. Save first, then print. The pipeline status depends on pipefail. The sample shows two separate bash -c lines: 0 without pipefail, and 1 with pipefail. Run that same command on your machine and compare.

### 3.2 Stderr and stdout

:::steps
title: Stderr and stdout
subtitle: Like Paytm and Stderr and stdout
nodes: Out | Err | Both
captions: 1 | 2 | redirect
pill: ok | focus
step: 1. Out | 1 is stdout, the normal result. | focus: 0
step: 2. Err | 2 is stderr, for errors and usage. | focus: 1
step: 3. Both | 2>&1 joins errors with stdout. | focus: 2
:::

echo hello goes to stdout. echo hello >&2 goes to stderr. Usage and errors should go to stderr so a program that pipes the result does not treat them as data. > file sends stdout to a file and cuts the old file. >> appends. 2> sends errors to a separate file. 2>&1 means send stderr to wherever stdout is going now. Order matters. Point stdout at the file first, then 2>&1, or the error can stay on the terminal. This is the same redirect from the file chapter, now inside a script.

set -e does not make redirection magic. A wrong > can still truncate a file, and the truncate itself can count as success. So check the destination variable first. Write a guard such as [[ -n "$dest" ]] && cp "$src" "$dest". Do not run cp or rm on an empty dest. The rm -rf "$dir/" bug from the previous file chapter comes from here. Make dir a required argument in the script and exit 2 when it is empty. A silent delete is more dangerous than a silent success.

## 4. Loops

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Loops
subtitle: Like Paytm showing Loops
nodes: Glob | Empty | Body
captions: names | literal | do
pill: ok | focus
step: 1. Glob | for file in *.txt walks a list of names. | focus: 0
step: 2. Empty | Without nullglob, no match leaves the literal *.txt. | focus: 1
step: 3. Body | do and done wrap the body. | focus: 2
:::

### 4.1 for and a glob

:::steps
title: for and a glob
subtitle: Like Paytm and for and a glob
nodes: Glob | Empty | Body
captions: names | literal | do
pill: ok | focus
step: 1. Glob | for file in *.txt walks a list of names. | focus: 0
step: 2. Empty | Without nullglob, no match leaves the literal *.txt. | focus: 1
step: 3. Body | do and done wrap the body. | focus: 2
:::

for file in *.txt; do echo "$file"; done walks the matches in the current directory. The quotes belong on echo. The glob itself is unquoted in the for list, because you want the shell to expand it. If there is no txt file, bash by default loops once over the literal string *.txt. You then process a file that does not exist. shopt -s nullglob turns an empty match into an empty list. Turn nullglob on in the script when you want that behavior, and remember that it is a shell option. find is better when the tree is deep.

while read -r line; do ...; done < file reads the file line by line. -r stops a backslash from becoming an escape. IFS= read keeps a leading space. Feeding while from a pipe can create a subshell, so a counter inside the loop shows zero outside. The redirect < file does not have that bug. Avoid ls | while read. Names contain spaces and newlines. find -print0 and read -d '' are the advanced safe pattern. For now, learn while read with a file redirect. Treat the output as lines, not as names, until you use a null delimiter.

### 4.2 The shape of a short script

:::steps
title: The shape of a short script
subtitle: Like Paytm and The shape of a short script
nodes: Top | Check | Work
captions: strict | args | last
pill: ok | focus
step: 1. Top | Put the shebang and set at the top. | focus: 0
step: 2. Check | Then check the arguments. | focus: 1
step: 3. Work | Do the work after that, and keep the exit status clear. | focus: 2
:::

A readable script has this order. Shebang. set -euo pipefail. Then the argument check, usage on stderr, exit 2. Then use variables with quotes. Then the real work. Write exit 0 at the end when you want success to be explicit. Otherwise the status of the last command becomes the status of the script. With set -e, a failing last command fails the script anyway. The demo hello script only prints a name. Run it in your home. Do not put a production path, a password, or a customer file in this sample.

Functions inside a script are function name() { ... }. Use the local keyword for local variables, or they stay global and spoil the next call. The status of a function is its last command. return can give a status number, but it does not return text. For text, echo and let the caller capture it. Keep debug echo on stderr so the result stays clean. This is enough for an SDE who reads a deploy script. You do not need the whole bash manual. Strict mode, quotes, and exit codes are the everyday work.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm repeat hone wale kaam ko shell script mein rakh sakti hai. Yeh Paytm ka private script nahi hai, sirf bash ka idea hai.
en: A team like Paytm can keep a repeated task in a shell script. This is not a private script from Paytm. It is the ordinary bash idea.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This script prints hello demo when you run it with no argument, because the default is demo. CI does not execute this file.

```bash hello.sh
#!/usr/bin/env bash
set -euo pipefail
name="${1:-demo}"
echo "hello ${name}"
```

Example output, not run in CI:

```output
hello demo
```

The first line has no pipefail, so the status belongs to true, which is 0. The second line enables pipefail, so you see 1 from false. set -e is absent here so echo can still run.

```bash pipefail.sh
bash -c 'false | true; echo no-pipefail:$?'
bash -c 'set -o pipefail; false | true; echo pipefail:$?'
```

Example output, not run in CI:

```output
no-pipefail:0
pipefail:1
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Paytm running one command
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
line: The shebang tells the kernel to run this file with bash. | Use this when someone says the .sh extension chooses the shell.
line: set -e stops on a real command error, not on an if test. | Use this so strict mode is not oversold.
line: pipefail makes a failure in the middle count. | Use this when someone only checks the last command of a pipe.
line: I quote variables so spaces stay one argument. | Use this before rm or cp in a script.
line: Exit zero is success. I save dollar-question before the next command. | Use this when you need the previous status.
line: A glob with no match can become the literal star pattern. | Use this when a loop touches a file named star dot txt.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Shebang and strict mode.** Keep #!/usr/bin/env bash as the very first line of the file, with no space before it. Otherwise the kernel does not treat it as a shebang. Bash features, such as arrays and [[ ]], are safe only when the interpreter is bash. If the shebang is /bin/sh, sh is not bash on many systems. On Ubuntu, sh is often dash, which fails on bashisms. If you mean bash, write bash. The .sh extension is only for people. The kernel does not look at the extension. It looks at the shebang or at the command you typed.
- **2. Quotes.** After name="dal fry", echo $name can become two arguments, dal and fry. echo "$name" is one argument. If a file name contains a space, this bug hands cp and rm the wrong target. Always write "$var" unless you intentionally want the split. Inside single quotes, $name does not expand. That is useful when you want the dollar sign as text, such as in a remote command. Putting a single quote inside single quotes is awkward. Close the quote, concatenate, or use double quotes if you want expansion.
- **3. Exit status.** Every command leaves a small integer behind. The shell stores it in $?, but the next command overwrites it. So save the status immediately: status=$?. Then check that variable. if command; then is the success branch. if treats a failure of command as false, and set -e does not treat that if as a script-ending error. [[ -z "$name" ]] is true when the string is empty. -n checks non-empty. -f means the file exists. -d means a directory. You can write these tests with [ ] too, but spaces inside [ are required, because [ is a command.
- **4. Loops.** for file in *.txt; do echo "$file"; done walks the matches in the current directory. The quotes belong on echo. The glob itself is unquoted in the for list, because you want the shell to expand it. If there is no txt file, bash by default loops once over the literal string *.txt. You then process a file that does not exist. shopt -s nullglob turns an empty match into an empty list. Turn nullglob on in the script when you want that behavior, and remember that it is a shell option. find is better when the tree is deep.

## Practice Questions

1. What does each part of set -euo pipefail do?

:::answer
**Answer:** -e stops on an error, -u stops on an unset variable, and pipefail makes a middle failure the pipeline status too.

1. Without -e, the script continues to the next line.
2. An empty string is not unset.
3. false | true is success without pipefail.
4. An if condition does not kill the script under set -e.

**Edges:** Do not say that set -e always exits on every possible failure. Conditions are the exception.
:::

2. What is the difference between "$name" and $name?

:::answer
**Answer:** Quotes keep one argument. Without quotes, a space splits and a glob can apply.

1. dal fry can become two words.
2. Single quotes do not expand.
3. ${name}_file adds text after name.
4. ${1:-demo} uses demo when the value is unset or empty.

**Edges:** In rm and cp, an empty or spaced name without quotes becomes the wrong target.
:::

3. Why are "$@" and "$*" different?

:::answer
**Answer:** Quoted at keeps every argument separate. Quoted star joins them into one string.

1. $0 is the script name.
2. $# is the count.
3. In a wrapper, write tool "$@".
4. shift removes the first argument.

**Edges:** Without quotes, $@ splits too. Do not drop the quotes.
:::

4. What does exit status 0 mean?

:::answer
**Answer:** 0 is success. Any non-zero value is failure. Save $? immediately.

1. The next command overwrites $?.
2. After echo, $? is often 0.
3. exit 2 is the convention for a usage error.
4. [[ -z ]] is true on an empty string.

**Edges:** Without pipefail, the pipeline status is the status of the last command.
:::

5. What does a glob loop do in an empty directory?

:::answer
**Answer:** By default bash treats the literal *.txt as one item. nullglob makes an empty list.

1. for file in *.txt wants expansion.
2. Keep quotes on echo "$file".
3. shopt -s nullglob is an option.
4. find is better on a deep tree.

**Edges:** ls | while read is unsafe for names. while read with a file redirect is safer.
:::

6. Where do you write a usage message?

:::answer
**Answer:** On stderr, with echo >&2, and exit 2. Leave stdout for the result.

1. > file truncates the file.
2. Use 2>&1 after stdout already points at the file.
3. Do not run copy on an empty dest.
4. local stops a global leak inside functions.

**Edges:** return can give a status, not text. Use echo for text.
:::

## Assignment

In your home, write hello.sh. Keep a shebang on the first line, then set -euo pipefail. If $1 is empty or missing, write usage on stderr and exit 2. Otherwise print hello and the argument with quotes. Run the script with a normal argument, a spaced argument, and no argument. Then use bash -c to compare the status of false | true without pipefail and with pipefail. Do not copy a company script. Do not put rm or a production path in this file.

## Q&A

:::qa
Why do you write a shebang?
---
The shebang tells the kernel which interpreter should read the file. #!/usr/bin/env bash finds bash on PATH. /bin/sh is often not bash, such as dash on Ubuntu. Write bash when you want bash features. The kernel does not read the .sh extension.

./script.sh needs the x bit. bash script.sh starts the interpreter directly. There should be no character before the first line. That is why the script can run the same way on two machines, when bash is installed.
:::

:::qa
Explain set -euo pipefail in simple words.
---
-e stops the script on a non-zero command, except in conditions such as if. -u errors on a variable that was never set. pipefail fails a pipeline if any command in it fails, not only the last. false | true shows the difference: status 0 without the flag, and 1 with the flag.

This is not complete safety. A wrong redirect can still cut a file. An empty variable still needs quotes and an explicit check. Strict mode is insurance.
:::

:::qa
When does dropping quotes get expensive?
---
Without quotes, a space splits words and * can become a glob. cp and rm then touch the wrong files. "$var" keeps one argument. Single quotes turn expansion off. ${name}_file makes the boundary clear.

"$@" keeps arguments separate. "$*" joins them. Use quoted at in a wrapper. ${1:-demo} turns a missing argument into demo. Do not replace a required check with a default when an empty value is dangerous.
:::

:::qa
How do you use an exit code in a script?
---
0 is success. 1 is a general failure. 2 is the convention for a usage error. $? is overwritten by the next command, so write status=$? immediately. After echo, $? becomes 0, so save first.

if treats a command failure as a test and set -e does not end the script there. [[ -z "$name" ]] is the empty check. [ ] is a command and needs spaces. The last command of your script becomes the status if you do not write exit.
:::

:::qa
What is the mistake in a for *.txt loop?
---
When no file matches, bash treats the literal *.txt as one name. You then process a missing file. shopt -s nullglob gives an empty list. Keep quotes on echo, and leave the glob unquoted in the for list because you want expansion.

Do not parse ls. while read < file is fine for lines. A while fed by a pipe can run in a subshell and the counter never comes out. Use find in a deep directory. Turn nullglob on on purpose.
:::

:::qa
How do you get text out of a function?
---
return can only give a status number. For text, the function should echo and the caller should capture it with command substitution. Keep debug echo on stderr, or it mixes into the result. Write local for variables, or they stay global and change the next call.

Keep the script order: shebang, strict mode, argument check, work, clear status. The sample hello script shows that shape. Do not paste a company script. Secrets and rm do not belong in this lesson's demo.
:::


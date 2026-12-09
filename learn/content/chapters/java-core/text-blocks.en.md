---
title: Text blocks
slug: text-blocks
section: java-core
description: Three quotes hold a multi-line string. The indent shared by every line is removed. A runtime value is still joined from outside.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

A query written with `\n` and escaped quotes is hard to read. It is also easy to miscount. A text block is a string that keeps the line breaks you can see. Interviewers want the three quotes. They want which indent is removed. They want why the block is not a slot for the user's name. Where you'll see this in a real job: a two-line select prints `select name` and `from card`, with no leading spaces.

## Definition

A text block starts with `"""` and a newline. It ends at `"""`. The content is a `String`. The indent shared by every content line is removed. When the closing delimiter sits on that same indent, the shared indent is incidental. A runtime value is still joined from outside. The block is not a format string. It is not a query builder.

Tiny example: the content lines are `select name` and `from card`. `print` shows those two lines.

## How it works

### The margin that goes away

The opening `"""` must be followed by a line break. Content starts on the next line. In the sample both content lines are indented by the same spaces. The closing `"""` sits on that same indent. That is the indent of the method body. The shared indent is incidental. It is removed. The printed lines have no leading spaces. The call is `System.out.print`. It is not `println`. The only trailing newline is the one the block itself ends with. The expected output is two lines. There is no extra blank line from a second println.

A line indented past the closing delimiter keeps the extra spaces. If `from card` sat four spaces to the right of `select name`, those four would remain. The sample lines both lines up with the closing quotes. Both lose the same margin. Do not mix tabs and spaces in that margin. The count will not match. A space will remain.

The result is an ordinary `String`. You can pass it to a method that takes a `String`. `length` counts the characters that remain, including the newline between the lines. The sample prints the text. It does not print the length. The lines are what you need to see.

### Not a template

A text block does not interpolate. `$name` is characters. `{name}` is characters. Neither one is Meera's name. When you need a value, concatenate it from outside. Or use a method you already trust. Do not paste a name the student typed into the block to build SQL. A quote inside the name changes the query. The sample query has no input. It is a fixed string.

Escape sequences still apply. `\"` is a quote. A line that ends in `\` continues. You need these less often when the point of the block is to escape less. The JSON object `{"name":"Meera"}` fits on one content line. `print` shows that object, plus the block's own trailing newline. There is no extra indent.

A text block is not a file. The file chapter writes bytes to disk. A block is source code that becomes a string when the class loads. Changing the query means changing the program. A note the user saves belongs in `Files.writeString`. It is not a new text block for every note.

The position of the opening delimiter does not set the margin. The closing delimiter does, together with the least-indented content line. Put the closing `"""` on the indent you want removed. Put it in column 0 and the body indent stays in the string. That is a common surprise. The samples put the closer at the same indent as the content.

| | text block | escaped string | file |
| --- | --- | --- | --- |
| What it is | A multi-line String in source | One line with `\n` | Bytes on disk |
| Syntax | `"""` then lines then `"""` | `"select name\n"` | `Files.writeString` |
| When to use | A fixed query or a fixed JSON line | A short one-line message | A note that must survive the run |
| Performance or memory | One String, indent stripped at compile time | The same String at run time | A path and a read |
| Common pitfall | Expecting `$name` to become Meera | A missed escape | Using a block as if it were a saved file |

Which one should you pick? A fixed multi-line literal in source is a text block. A user's value stays outside it. A saved note is a file. A one-line message can stay a normal string.

The block is still immutable, like every `String`. In these samples `print` does not add its own newline. `println` adds another one, and the expected output would show a blank line. The programs use `print`.

## Example

A two-line query, then a one-line JSON object. Guess the text.

```java SqlBlock.java run
public class SqlBlock {
    public static void main(String[] args) {
        // incidental indent is removed
        String sql = """
                select name
                from card
                """;
        System.out.print(sql);
    }
}
```

**Expected output**

```output
select name
from card
```

```java JsonBlock.java run
public class JsonBlock {
    public static void main(String[] args) {
        // the closing quotes sit on their own line
        String json = """
                {"name":"Meera"}
                """;
        System.out.print(json);
    }
}
```

**Expected output**

```output
{"name":"Meera"}
```

Both content lines of the query share the closing delimiter's indent. The margin is removed. `print` keeps the block's newline. It does not add its own. The JSON line is one content line. The quotes inside are ordinary characters. They are not the closing delimiter. The closing `"""` is on the next line. No string contains a value the student typed.

Try it yourself. Two content lines, `select name` and `from card`, line up with the closing `"""`. What are the printed lines? Do they start with spaces?

:::answer
select name, then from card. The shared indent is removed, so there are no leading spaces. print does not add a second newline after the block's ending newline. A line indented past the closer keeps the extra spaces. This query is not indented past it.
:::

## Common mistakes

- Expecting `$name` inside the block to become a value.
- Putting the closing `"""` in column 0, so the body indent stays in the output.
- Mixing tabs and spaces in the incidental margin.
- Using `println` and then being surprised by a blank line.
- Joining user input into an SQL block.
- Treating the block as a file the next run can read.

## Summary

- **Quotes.** `"""` opens on its own line and closes on its own line.
- **Query.** The print is `select name` then `from card`, with no leading spaces.
- **Margin.** The indent shared by every line is removed.
- **JSON.** `{"name":"Meera"}` is one content line. The quotes inside stay.
- **Outside.** A typed name is not interpolated. A runtime value is joined from outside the block.

Next, a sealed type names the types allowed to implement it. A switch can list every permitted type.

## Practice

1. A text block whose content is `select name` and `from card`, lined up with the closing delimiter, printed with `print`. What are the lines? Why are there no leading spaces?

:::answer
select name, then from card. The indent shared by the content and the closing """ is incidental and is removed. print writes the string as it is, with the newline the block already holds, and does not add a second one. println would add a blank line. The newline after the opening """ means the content starts on the next source line.
:::

2. A block whose only content line is `{"name":"Meera"}`. What is printed? Does `{name}` change?

:::answer
{"name":"Meera"}. The braces and the quotes are characters. A text block does not interpolate. Nothing in the program replaces name from a variable. If the name came from a student, it would be concatenated outside the block, or bound as a query parameter. It would not be pasted into the SQL or the JSON.
:::

## Interview Q&A

:::qa
Which indent does a text block remove?
---
The incidental indent: the spaces shared by every content line and the closing delimiter. In SqlBlock the two lines and the closer sit on one column, so the printed query has no leading spaces. A line further to the right keeps the extra spaces. The opening delimiter does not set that margin. Putting the closer in column 0 keeps the method body's indentation in the string, which is usually not what you wanted. Tabs and spaces should not be mixed in that margin.
:::

:::qa
Why print and not println?
---
The block ends with a newline after the last content line. print writes that string and stops. println would write one more newline, and the output would show a blank line that is not in the query. The expected text is select name, then from card. The same idea holds for the JSON line. The newline between the two SQL lines is a character in the string. print did not invent it.
:::

:::qa
Does a text block insert variables?
---
No. $name and {name} are characters. The JSON sample prints {"name":"Meera"} because those characters are in the source, not because a variable was substituted. Concatenate a value from outside, or pass it beside the string. Do not paste a name the student typed into an SQL block. A quote in that name changes the query. The samples are fixed literals. They have no input.
:::

:::qa
How is this different from a file?
---
A text block is source that becomes a String when the class loads. Changing it means a recompile. A file from the file chapter is bytes in the working directory, written with Files.writeString and read with readString or a BufferedReader. A note the user saves belongs in the file. A query the program always runs can stay in the block. The block is immutable, like any String.
:::

:::qa
Why three quotes and a newline?
---
""" opens the block, and the line break after it starts the content. The closing """ ends it. One quote is an ordinary string and cannot spread across lines without \n. The block exists so the query looks like the query. Escapes still work when you need a quote or a continued line, and the JSON sample does not need an escape because the quotes inside are not the delimiter. The delimiter is three quotes on their own line.
:::

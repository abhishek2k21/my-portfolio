---
title: Text blocks
slug: text-blocks
section: java-core
description: Three quotes hold a multi-line string. The incidental indent is stripped. The block is still a String, not a template for user input.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

A query written with `\n` and escaped quotes is hard to read and easy to mis-count. A text block is a string that keeps the line breaks you see. Interviewers want the three quotes, which indent is removed, and why this is not a place to paste a user's name. Where you'll see this in a real job: a two-line select that prints as `select name` and `from card`, with no leading spaces.

## Definition

A text block starts with `"""` and a newline, and ends with `"""`. The content is a `String`. Java strips the incidental indent, the spaces shared by every content line and the closing delimiter. Escape sequences still work. The block is not a format string and not a query builder.

Think of a poem copied onto a card with the left margin cut off. The lines stay in order. The margin that every line shared is not part of the poem. A name a student typed is not a line of that poem. You still concatenate or bind it outside the block.

Tiny example: a block whose content lines are `select name` and `from card` prints those two lines when you `print` the string.

## How it works

### The margin that goes away

The opening `"""` must be followed by a line break. The content starts on the next line. In the sample both content lines and the closing `"""` are indented by the same number of spaces, the indent of the method body. That shared indent is incidental. It is removed. The printed lines have no leading spaces. `System.out.print` is used, not `println`, so the only trailing newline is the one the block itself ends with. The expected output is the two lines and no extra blank line from a second println.

A line that is indented further than the closing delimiter keeps the extra spaces. If `from card` sat four spaces to the right of `select name`, those four spaces would remain. The sample lines up both lines with the closing quotes, so both lose the same margin. Do not mix tabs and spaces in that margin. The count would not match, and a space would survive.

The result is an ordinary `String`. You can pass it to a method that takes a `String`. `length` counts the characters that remain, including the newline between the lines. The sample prints the text instead of the length, because the lines are what you need to see.

### Not a template

A text block does not interpolate. `$name` or `{name}` is those characters, not Meera's name. If you need a value in the text, concatenate, or use a method you already trust. Do not build SQL by gluing a student's typed name into the block. That is how a quote in a name changes the query. The sample's query has no input in it. It is a fixed string.

Escape sequences still apply. `\"` is a quote. A line that ends with `\` continues. You rarely need them when the point of the block is to avoid escapes. A JSON object `{"name":"Meera"}` fits on one content line. Printed with `print`, the line is that object and the block's own trailing newline. There is no extra indent.

A text block is not a file. The file chapter writes bytes to disk. The block is source code that becomes a string when the class loads. Changing the query means changing the program. A note a user saves belongs in `Files.writeString`, not in a new text block per note.

The opening delimiter's position does not set the margin. The closing delimiter does, together with the least-indented content line. Keep the closing `"""` at the indent you want removed. Put it at column 0 and you keep the body indent in the string, which is a common surprise. The samples put the closer at the same indent as the content.

| | text block | escaped string | file |
| --- | --- | --- | --- |
| What it is | A multi-line String in source | One line with `\n` | Bytes on disk |
| Syntax | `"""` then lines then `"""` | `"select name\n"` | `Files.writeString` |
| When to use | A fixed query or a fixed JSON line | A short one-line message | A note that must survive the run |
| Performance or memory | One String, indent stripped at compile time | The same String at run time | A path and a read |
| Common pitfall | Expecting `$name` to become Meera | A missed escape | Using a block as if it were a saved file |

Which one should you pick? A fixed multi-line literal in source is a text block. A user's value stays outside it. A saved note is a file. A one-line message can stay a normal string.

The block is still immutable, like every `String`. `print` does not add a newline of its own in these samples. `println` would add one more, and the expected output would show a blank line. The programs use `print`.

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

Both content lines of the query share the indent of the closing delimiter, so the margin is removed. `print` keeps the newline that ends the block and adds none of its own. The JSON line is one content line. The quotes inside it are ordinary characters because they are not the closing delimiter. The closing `"""` is on the following line. Neither string contains a student-typed value.

Try it yourself. The two content lines are `select name` and `from card`, aligned with the closing `"""`. What are the printed lines, and do they start with spaces?

:::answer
select name, then from card. The shared indent is stripped, so there are no leading spaces. print does not add a second newline after the block's own ending newline. A line indented past the closer would keep those extra spaces. This query is not indented past it.
:::

## Common mistakes

- Expecting `$name` inside the block to become a value.
- Putting the closing `"""` at column 0 and keeping the body indent in the output.
- Mixing tabs and spaces in the incidental margin.
- Using `println` and then wondering about a blank line.
- Gluing user input into a SQL block.
- Treating the block as a file that the next run can read.

## Summary

- **Quotes.** `"""` opens on its own line and closes on its own line.
- **Query.** The print is `select name` then `from card`, with no leading spaces.
- **Margin.** The indent shared with the closer is removed.
- **JSON.** `{"name":"Meera"}` is one content line. The inner quotes stay.
- **Fixed.** A typed name is not interpolated. User text stays outside the block.

Next, a sealed type names the classes that may implement it, and a switch can list every one.

## Practice

1. A text block with content `select name` and `from card`, aligned with the closing delimiter, printed with `print`. What are the lines, and why are there no leading spaces?

:::answer
select name, then from card. The indent shared by the content and the closing """ is incidental and is removed. print writes the string as it is, including the newline the block already has, and does not add another. println would add a blank line. The opening """ is followed by a newline, so the content starts on the next source line.
:::

2. A block whose only content line is `{"name":"Meera"}`. What is printed, and does `{name}` get replaced?

:::answer
{"name":"Meera"}. The braces and quotes are characters. A text block does not interpolate. Nothing in the program replaces name with a variable. If the name came from a student, it would be concatenated outside the block or bound as a query parameter, not pasted into the SQL or the JSON.
:::

## Interview Q&A

:::qa
What indent does a text block remove?
---
The incidental indent: the spaces that every content line and the closing delimiter share. In SqlBlock the two lines and the closer line up, so the printed query has no leading spaces. A line pushed further right keeps the extra spaces. The opening delimiter does not set that margin. Putting the closer at column 0 keeps the indentation of the method body in the string, which is usually not what you wanted. Tabs and spaces must not be mixed in that margin.
:::

:::qa
Why print and not println?
---
The block already ends with a newline after the last content line. print writes that string and stops. println would write an additional newline, and the output would show a blank line that the query does not have. The expected text is select name, then from card, and the same idea for the JSON line. The newline between the two SQL lines is a character in the string, not something print invents.
:::

:::qa
Does a text block insert variables?
---
No. $name and {name} are characters. The JSON sample prints {"name":"Meera"} because those characters are in the source, not because a variable was substituted. Concatenate a value, or pass it beside the string. Do not paste a student-typed name into a SQL block. A quote in that name would change the query. The samples are fixed literals with no input in them.
:::

:::qa
How is this different from a file?
---
A text block is source that becomes a String when the class is loaded. Changing it means recompiling. A file from the file chapter is bytes in the working directory, written with Files.writeString and read back with readString or a BufferedReader. A note the user saves belongs in a file. A query the program always runs can live in a block. The block is immutable, like any other String.
:::

:::qa
Why three quotes and a newline?
---
""" starts the block, and the line break after it starts the content. A closing """ ends it. One quote is an ordinary string and cannot span lines without \n. The block exists so the query can look like the query. Escapes still work if you need a quote or a continued line, and the JSON sample does not need an escape because the inner quotes are not the delimiter. The delimiter is the three quotes on their own line.
:::

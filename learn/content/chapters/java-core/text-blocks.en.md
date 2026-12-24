---
title: Text blocks
slug: text-blocks
section: java-core
description: Three quotes hold a multi-line string. The indent shared by every line is removed. A runtime value is still joined from outside.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

Writing a multi-line query with `\n` and escaped quotes is hard to read and easy to miscount. A text block lets you write a multi-line `String` with the exact line breaks visible in your source code. Interviewers often ask about the triple-quote syntax, how incidental indentation is stripped, and why a text block is not an interpolation template for user input. Where you'll see this in a real job: writing a two-line SQL query (`select name` and `from card`) cleanly without leading spaces.

## Definition

A text block starts with `"""` followed by a newline and ends with `"""`, producing an ordinary `String`. Any indentation shared by every content line and the closing `"""` is incidental and removed automatically, while runtime values must still be joined from outside because a text block is not a template or format string.

Tiny example: a block with `select name` and `from card` prints those two lines cleanly when passed to `print`.

## How it works

### The margin that goes away

The opening `"""` must be followed by a line break, with the content starting on the next line. In our example, both content lines and the closing `"""` sit at the same indentation inside `main`, so that shared incidental margin is stripped and the printed lines have no leading spaces. Notice the code uses `System.out.print` instead of `println`, because the block already ends with a trailing newline before the closing `"""`.

Any line indented further to the right than the closing delimiter keeps its extra spaces—if `from card` sat four spaces past `select name`, those four spaces would remain. Keep spaces consistent and never mix tabs and spaces in that margin.

The result is a regular `String`, so `length()` counts the remaining characters including the newline between lines.

### Not a template

Text blocks do not interpolate variables: `$name` and `{name}` are treated as literal characters, not Meera's name. If you need a runtime value, concatenate or pass it from outside—and never paste raw user input into an SQL text block, because a quote in the input can break or alter the query.

Standard escape sequences like `\"` or line-continuation `\` still work when needed, though you rarely need them. In `JsonBlock`, `{"name":"Meera"}` fits cleanly on one line without escaping the inner quotes.

A text block is source code compiled into a `String`, not a file on disk. Changing it requires recompiling, whereas user notes that need to be saved belong in `Files.writeString`.

Finally, remember that the closing `"""` (along with the least-indented content line) determines how much indentation is stripped. If you place the closing `"""` at column 0, the method body's indentation stays inside the string—which is why our samples align the closing `"""` with the content.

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

Here is a two-line SQL query followed by a one-line JSON object, both written as text blocks. Guess the output.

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

In `SqlBlock`, both lines share the exact same indentation as the closing `"""`, so that incidental margin is stripped cleanly and `System.out.print(sql)` outputs the text with the block's own trailing newline (without adding an extra blank line). In `JsonBlock`, the inner double quotes stay literal without escaping because only `"""` closes the block.

Try it yourself: two content lines, `select name` and `from card`, align with the closing `"""`. What is printed, and do the lines start with spaces?

:::answer
`select name` followed by `from card`, with no leading spaces because the shared incidental indent is removed. Using `print` rather than `println` avoids adding a second trailing newline after the block's own ending newline. (Any line indented further right than the closing `"""` would keep its extra spaces.)
:::

## Common mistakes

- Expecting `$name` or `{name}` inside a text block to interpolate a variable.
- Placing the closing `"""` at column `0`, which leaves the method body's indentation inside the string.
- Mixing tabs and spaces in the shared leading margin.
- Calling `System.out.println` on a text block that ends with a newline before `"""`, producing an unexpected blank line.
- Concatenating raw user input directly into an SQL text block.
- Treating a text block as if it were a saved file on disk rather than a compiled `String` literal.

## Summary

- **Triple quotes:** A text block opens with `"""` plus a newline and closes with `"""`.
- **Clean queries:** `SqlBlock` prints `select name` then `from card` with no leading spaces.
- **Incidental indent:** Leading spaces shared by every content line and the closing `"""` are stripped automatically.
- **Unescaped quotes:** `{"name":"Meera"}` needs no `\"` escapes inside a text block.
- **No interpolation:** Text blocks are literal strings, so runtime values must be supplied from outside.

Next, `sealed` types declare the exact subtypes allowed to implement or extend them so a `switch` can be checked for completeness.

## Practice

1. A text block contains `select name` and `from card` aligned with the closing `"""`, and is printed with `System.out.print`. What is output, and why are there no leading spaces?

:::answer
`select name` then `from card`. The indentation shared by the content lines and the closing `"""` is incidental and removed at compile time. `print` outputs the string with its built-in trailing newline without adding an extra blank line like `println` would.
:::

2. A text block's single content line is `{"name":"Meera"}`. What is printed, and does `{name}` get replaced?

:::answer
`{"name":"Meera"}`. The braces and quotes are literal characters because Java text blocks do not perform variable interpolation; any dynamic value would have to be concatenated or bound as a query parameter outside the literal.
:::

## Interview Q&A

:::qa
Which indentation does a text block remove?
---
It removes incidental indentation—the leading whitespace shared by every content line and the closing `"""`. In `SqlBlock`, both lines and the closing `"""` sit in the same column, so no leading spaces remain, while any line indented further right keeps its extra spaces. Placing the closing `"""` at column `0` keeps the method body's indentation in the string, and you should never mix tabs and spaces in that margin.
:::

:::qa
Why use print instead of println here?
---
Because the closing `"""` sits on its own line, the text block already ends with a trailing newline character. Calling `print` writes the block's exact lines, whereas `println` would append a second newline and print an extra blank line.
:::

:::qa
Does a text block interpolate variables?
---
No. Characters like `$name` or `{name}` are treated literally—`JsonBlock` prints `{"name":"Meera"}` because that text is written in source, not because a variable was substituted. Join or bind runtime values outside the text block, and never paste raw user input into an SQL block where quotes could alter the query.
:::

:::qa
How is a text block different from reading a file?
---
A text block is source code compiled into an immutable `String` literal—changing it requires editing source and recompiling. A file stores bytes on disk via `Files.writeString` and `Files.readString`, which is where user-saved notes or runtime data belong.
:::

:::qa
Why does a text block require """ followed by a newline?
---
The opening `"""` plus line break signals that the content starts on the next line so multi-line SQL or JSON can be formatted naturally without `\n` escapes. Standard escapes still work if needed, and single `"` quotes inside the block (like in `JsonBlock`) do not need escaping because only three quotes close the block.
:::

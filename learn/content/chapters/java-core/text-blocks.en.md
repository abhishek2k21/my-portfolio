---
title: Text blocks
slug: text-blocks
section: java-core
description: Text blocks (""") hold multi-line strings cleanly in source code while automatically stripping shared incidental indentation.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

If you have ever tried embedding a 5-line SQL query or a JSON payload in classic Java, you know the pain: `"{\n" + "  \"name\": \"Meera\"\n" + "}"`. Every quote has to be escaped with `\"`, every newline needs `\n`, and one missing `+` breaks the whole block. Java 15 text blocks let you paste multi-line SQL, JSON, or HTML straight into your source file with zero quote-escaping clutter.

## Definition

A **text block** is a multi-line `String` literal that opens with `"""` followed immediately by a newline and closes with `"""`.

At compile time, `javac` strips the shared leading whitespace—called **incidental indentation**—so your code stays neatly indented inside methods without putting extra spaces into the actual `String`. Text blocks produce ordinary immutable `String` objects, do **not** interpolate variables (`$name` and `{name}` stay literal text), and include a trailing `\n` whenever the closing `"""` sits on its own line.

## How it works

### How the compiler strips incidental indentation

Here is the exact rule `javac` uses to decide how many spaces to chop off from the left. It looks at every non-blank content line *and* the closing `"""` line, finds the smallest common leading indentation, and strips that exact prefix from every line.

```java
String sql = """
        select name
        from card
        """; // closing """ is at column 8, matching the content -> 0 leading spaces!
```

Now notice what happens if you move that closing `"""` all the way left to column `0`: suddenly the common prefix drops to `0` spaces, so all 8 spaces of your method's indentation end up inside `sql`! Aligning the closing `"""` with your content keeps the output clean, and never mixing tabs and spaces in that margin prevents surprises.

Also watch the last line: when `"""` sits on its own line, there is a real `\n` right before it. That's why calling `System.out.print(sql)` prints two clean lines, whereas `System.out.println(sql)` adds a second newline and leaves a blank line underneath.

### Text blocks vs. escaped strings vs. files

| | Text block | Escaped string | File on disk |
| --- | --- | --- | --- |
| What it is | Multi-line `String` literal | Single-line `String` with `\n` | Persistent bytes on disk |
| Syntax | `""" ... """` | `"select name\n"` | `Files.writeString` |
| When to use | Fixed SQL, JSON, HTML | Short single-line messages | User data saved across runs |
| Common pitfall | Expecting `$var` interpolation | Missing `\"` or `\n` escapes | Concatenating raw user input into SQL |

Keep text blocks for static multi-line templates in source code. When you need runtime values inside them, pass them through `.formatted(...)` or SQL prepared-statement parameters—never glue raw user input into a SQL text block with `+`.

## Example

First, write a two-line SQL query with clean alignment and print it with `System.out.print`.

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

Next, write a JSON snippet without escaping inner double quotes.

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

### Try it yourself

Two content lines, `select name` and `from card`, align with the closing `"""`. What is printed, and do the lines start with spaces?

:::answer
`select name` followed by `from card`, with no leading spaces because the shared incidental indentation is stripped at compile time.
:::

## Common mistakes

- Expecting variable interpolation like `$name` or `{name}` inside `""" ... """`—Java leaves them as literal characters, so use `.formatted(...)` or prepared statements.
- Placing the closing `"""` at column `0`, which pulls your method's indentation into the final `String`.
- Mixing tabs and spaces in the leading margin, which throws off the compiler's indentation stripping.
- Calling `println` on a block whose closing `"""` is on its own line, which appends a second `\n` and prints an unintended blank line.

## Summary

- A text block opens with `"""` + newline and closes with `"""`, producing a standard immutable `String`.
- Shared incidental indentation up to the closing `"""` (and least-indented line) is stripped automatically.
- Inner double quotes (`"`) do not need escaping inside a text block.
- Text blocks do not interpolate variables (`$x`, `{x}`); pass runtime values from outside.
- Placing the closing `"""` on its own line includes a trailing newline (`print` avoids an extra blank line).

## Practice

1. A text block contains `select name` and `from card` aligned with the closing `"""`, and is printed with `System.out.print`. What is output, and why are there no leading spaces?

:::answer
`select name` then `from card`. The shared incidental indentation is removed at compile time, and `print` uses the block's trailing newline without adding an extra blank line.
:::

2. A text block's single content line is `{"name":"Meera"}`. What is printed, and does `{name}` get replaced?

:::answer
`{"name":"Meera"}`. `{name}` is not replaced because Java text blocks do not perform variable interpolation.
:::

## Interview Q&A

:::qa
Which indentation does a text block remove?
---
It removes incidental indentation—the leading whitespace shared by all non-blank content lines and the closing `"""` delimiter. Any line indented further right keeps its extra spaces.
:::

:::qa
Why use print instead of println on a block ending with a newline?
---
When the closing `"""` is on its own line, the text block already ends with `\n`. Using `println` appends a second newline, producing an extra blank line.
:::

:::qa
Does a text block interpolate variables?
---
No. Text blocks are plain `String` literals. Use `String.formatted(...)` or prepared statement parameters for dynamic values, and never concatenate untrusted input into SQL text blocks.
:::

:::qa
Why must the opening """ be followed by a newline?
---
Java requires a line terminator immediately after the opening `"""` so the content block starts cleanly on the next line; putting content on the opening line is a compile error.
:::

### Say this in the interview:

- "Text blocks (`"""`) preserve multi-line JSON, SQL, and HTML cleanly without manual `\n` concatenations or escaped double quotes."
- "Java strips incidental indentation using the leftmost non-blank line—including the closing `"""` line—so shifting the closing delimiter left adds leading spaces."
- "A text block still compiles to a regular `java.lang.String`, supporting `.formatted(...)` and every standard `String` method."

---
title: Text blocks
slug: text-blocks
section: java-core
description: Text blocks (""") hold multi-line strings cleanly in source code while automatically stripping shared incidental indentation.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

Writing multi-line SQL, JSON, or HTML with `\n` and escaped quotes (`\"`) makes queries hard to read and easy to break. Text blocks let you write multi-line `String` literals directly with clean formatting and unescaped quotes.

Where you'll see this in a real job: embedding SQL queries, JSON test fixtures, GraphQL payloads, or email templates in Java source.

## Definition

A **text block** is a multi-line `String` literal opened with `"""` plus a newline and closed with `"""`.
- **Incidental indentation** shared by all content lines and the closing `"""` is stripped at compile time.
- **No interpolation:** Text blocks are plain `String` literals (`$name` and `{name}` stay literal).
- **Trailing newline:** Putting the closing `"""` on its own line includes a trailing `\n` (so use `print`, not `println`, to avoid an extra blank line).

## How it works

### 1. Incidental Indentation & Delimiter Placement

The closing `"""` (along with the least-indented content line) controls how much leading whitespace is stripped. Aligning `"""` with the content removes all shared margin; placing `"""` at column `0` keeps the method body's indentation inside the string.

```text
String sql = """
        select name
        from card
        """; // aligned with content -> no leading spaces
```

Never mix tabs and spaces in that leading margin.

### 2. Text Block vs. Escaped String vs. File

| | Text block | Escaped string | File on disk |
| --- | --- | --- | --- |
| What it is | Multi-line `String` literal | Single-line `String` with `\n` | Persistent bytes on disk |
| Syntax | `""" ... """` | `"select name\n"` | `Files.writeString` |
| When to use | Fixed SQL, JSON, HTML | Short single-line messages | User data saved across runs |
| Common pitfall | Expecting `$var` interpolation | Missing `\"` or `\n` escapes | Concatenating raw user input into SQL |

Which one should you pick? Use text blocks for fixed multi-line literals in source, and bind runtime values safely with prepared statements or `.formatted(...)`—never concatenate raw user input into SQL.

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

- **Expecting variable interpolation:** `$name` or `{name}` inside `""" ... """` stays literal; pass runtime values via `.formatted(...)` or query parameters.
- **Putting closing `"""` at column `0`:** Leaves the surrounding method's indentation inside the string.
- **Mixing tabs and spaces in margins:** Causes inconsistent indentation stripping.
- **Calling `println` on a newline-terminated block:** Adds a second trailing newline and prints an extra blank line.

## Summary

- A text block opens with `"""` + newline and closes with `"""`, producing a standard immutable `String`.
- Shared incidental indentation up to the closing `"""` (and least-indented line) is stripped automatically.
- Inner double quotes (`"`) do not need escaping inside a text block.
- Text blocks do not interpolate variables (`$x`, `{x}`); pass runtime values from outside.
- Placing the closing `"""` on its own line includes a trailing newline (`print` avoids an extra blank line).

Next, `Sealed classes` restricts which subtypes can implement an interface so `switch` expressions are checked for completeness.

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
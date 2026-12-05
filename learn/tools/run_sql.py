#!/usr/bin/env python3
"""Run one SQL script on a fresh SQLite database and print result sets.

Used by learn/build.mjs. A script that only creates or changes rows prints
nothing. Each query prints a header line, then one line per row. Cells are
separated by |. NULL is the word NULL. EXPLAIN QUERY PLAN prints only the
plan detail, under the header "plan".
"""

import sqlite3
import sys


def split_sql(text):
    parts = []
    buf = []
    in_single = False
    in_double = False
    i = 0
    n = len(text)
    while i < n:
        ch = text[i]
        if not in_single and not in_double and text.startswith("--", i):
            nl = text.find("\n", i)
            if nl == -1:
                break
            i = nl + 1
            continue
        if not in_single and not in_double and text.startswith("/*", i):
            end = text.find("*/", i + 2)
            if end == -1:
                raise SystemExit("unclosed block comment")
            i = end + 2
            continue
        if ch == "'" and not in_double:
            if in_single and i + 1 < n and text[i + 1] == "'":
                buf.append("''")
                i += 2
                continue
            in_single = not in_single
            buf.append(ch)
            i += 1
            continue
        if ch == '"' and not in_single:
            in_double = not in_double
            buf.append(ch)
            i += 1
            continue
        if ch == ";" and not in_single and not in_double:
            parts.append("".join(buf))
            buf = []
            i += 1
            continue
        buf.append(ch)
        i += 1
    tail = "".join(buf).strip()
    if tail:
        parts.append("".join(buf))
    return parts


def cell(value):
    if value is None:
        return "NULL"
    if isinstance(value, float):
        if value != value:
            return "NaN"
        nearest = round(value)
        if abs(value - nearest) < 1e-9:
            return str(int(nearest))
        return f"{value:.10f}".rstrip("0").rstrip(".")
    return str(value)


def main():
    if len(sys.argv) != 2:
        raise SystemExit("usage: run_sql.py script.sql")
    with open(sys.argv[1], "r", encoding="utf-8") as handle:
        script = handle.read()
    connection = sqlite3.connect(":memory:")
    connection.isolation_level = None
    cursor = connection.cursor()
    cursor.execute("PRAGMA foreign_keys = ON")
    blocks = []
    try:
        for statement in split_sql(script):
            if not statement.strip():
                continue
            cursor.execute(statement)
            if cursor.description is None:
                continue
            columns = [item[0] for item in cursor.description]
            rows = cursor.fetchall()
            if "detail" in columns and statement.lstrip().upper().startswith("EXPLAIN"):
                index = columns.index("detail")
                lines = ["plan", *[cell(row[index]) for row in rows]]
            else:
                lines = ["|".join(columns)]
                for row in rows:
                    lines.append("|".join(cell(value) for value in row))
            blocks.append("\n".join(lines))
    except sqlite3.Error as error:
        sys.stderr.write(f"{error}\n")
        raise SystemExit(1)
    sys.stdout.write("\n\n".join(blocks))
    if blocks:
        sys.stdout.write("\n")


if __name__ == "__main__":
    main()

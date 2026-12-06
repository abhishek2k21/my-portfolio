---
title: A row's own identity
date: 2026-12-08
tags: [sql, keys]
description: A row's own identity, and another table's hand on it.
---

Today was [Keys and constraints](../../course/sql/keys-constraints/). A primary key holds one row. Two rows cannot share an id, and the id is not NULL.

A foreign key points at another table's primary key. A child row cannot appear until the parent exists, when the constraint is on. `ON DELETE CASCADE` removes the child with the parent. `ON DELETE SET NULL` keeps the child and clears the link.

I ran that delete on H2. After parent 1 left, the child `12|2|3` remained. That was not a printed line. The query returned the row.

Tomorrow I will do joins again. An inner join drops a row that does not match. A left join keeps it with NULL.

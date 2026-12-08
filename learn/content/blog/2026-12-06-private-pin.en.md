---
title: Today, a private field
date: 2026-12-06
tags: [java, encapsulation]
description: The PIN stayed in the field, and the outside only got yes or no.
---

Today I opened the [Java Core](../../course/java-core/) list again. The encapsulation chapter is still marked Coming soon. I used to think private only means "you may not write this". The real gate is a method.

The locker's PIN field is private. `main` cannot read that field with a dot. It calls `open(1234)` and gets `true` or `false`. The secret does not come out. The decision does.

`static` is a different word. It belongs to the class, not to one object. A hundred lockers can share one count. Do not make the PIN static. Two users would start seeing each other's number.

Tomorrow I will write a small program where a wrong try returns `false` and a right try returns `true`. I will write the output on paper first.

---
title: Modules
slug: modules
section: typescript
code: js
description: "One file is one module. The export surface is what the outside sees. A type import is erased, and a value function remains at runtime."
tags: [typescript, modules, export, import-type]
---

## Introduction

Give the picture a name before you touch the tools. The name is A module. A module is one file with a private inside and a small exported surface, so other files cannot touch every name. An Amazon cart file can hide the item array and export add and count, which is what the sample prints as 1, 2, and count 2. If another file can push into the array directly, the module did not hide it. Types on that surface are compile time. import type disappears in the bundle, while the functions remain to run. When you speak, keep the private list separate from the export.

Say the trap out loud so you can hear it. Every function and the raw array are exported so the next file can do whatever it wants. A wide surface means a change to the array shape breaks every caller, including ones that should only have asked for a count. Export the operations you intend, and keep the storage private. The sample cart never returns the array. Callers only see the numbers from add and count. A module hides storage and exports operations. A type-only import does not survive into the bundle.

## 1. A file is a module

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a private cart list and an exported add function. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: A file is a module
subtitle: Like Amazon showing how a cart list stays inside the file
nodes: Inside | Export | Count
captions: list | add | number
pill: ok | focus
step: 1. Inside | The list stays inside the module. | focus: 0
step: 2. Export | add is an exported name. | focus: 1
step: 3. Count | count returns only a number. | focus: 2
:::

### 1.1 Hiding names

:::steps
title: Hiding names
subtitle: Like Amazon and Hiding names
nodes: Inside | Export | Count
captions: list | add | number
pill: ok | focus
step: 1. Inside | The list stays inside the module. | focus: 0
step: 2. Export | add is an exported name. | focus: 1
step: 3. Count | count returns only a number. | focus: 2
:::

Privacy is the idea to name first. Names that are not exported stay in the file, so a caller cannot reach the array and change it behind add. The Amazon sample adds rice then dal and prints narrowed:1, narrowed:2, and count:2 without ever showing the array. Search the return value. If it is the array itself, the privacy is already gone. This privacy is a runtime fact of the closure. The exported type of add is still a compile-time annotation on that function. When you speak, keep the closure separate from the exported function.

Retire this slip before it becomes a habit. add returns the inner array so the caller can chain, and the caller then pops an item. Returning the storage gives away the module's only secret. Return a count or a copy. Do not return the live array. An Amazon cart that returns a copy can be displayed, and a later pop on that copy does not empty the real cart. I export operations and numbers. I do not export the live list.

This file is plain Node. The export surface is only add and count, and the inner list stays hidden. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js CartExport.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function createCart() {
  const items = [];
  return {
    add(name) {
      items.push(name);
      return items.length;
    },
    count() {
      return items.length;
    },
  };
}
const cart = createCart();
console.log("narrowed:" + cart.add("rice"));
console.log("narrowed:" + cart.add("dal"));
console.log("count:" + cart.count());
```

**Expected output**

```output
narrowed:1
narrowed:2
count:2
```

### 1.2 A named export

:::steps
title: A named export
subtitle: Like Amazon and A named export
nodes: export | import | Same
captions: name | braces | spelling
pill: ok | focus
step: 1. export | The export keyword sends a name out. | focus: 0
step: 2. import | A named import sits in curly braces. | focus: 1
step: 3. Same | The spelling stays the same in both files. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A named export. A named export publishes one binding under a spelling both files share, such as add or count. An Amazon checkout file can import add and count from the cart file and cannot invent a third name that was never exported. If the import spelling differs from the export spelling, the module loader will not find the name. A default export is one unnamed slot. It is easy to rename at the import, which is handy for a single component and muddy for two functions. When you speak, keep a named export separate from a default export.

Say the trap out loud so you can hear it. Both functions are default-exported from different versions of the file, so the import name becomes a local nickname. A nickname hides which file the value came from when you read the call site. Use named exports for add and count so the call site says the real names. checkout.add(rice) is clearer than cartThing(rice) when the Amazon file is reviewed later. I use named exports when a file has several operations. I reserve default for a single main value.

## 2. Boundaries

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a private cart list and an exported add function. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Boundaries
subtitle: Like Amazon showing how to keep cart and pay out of a cycle
nodes: Cart | Pay | Call
captions: items | money | one way
pill: ok | focus
step: 1. Cart | The cart keeps items. | focus: 0
step: 2. Pay | Pay talks about money. | focus: 1
step: 3. Call | The call should go one way. | focus: 2
:::

### 2.1 Two modules

:::steps
title: Two modules
subtitle: Like Amazon and Two modules
nodes: Cart | Pay | Call
captions: items | money | one way
pill: ok | focus
step: 1. Cart | The cart keeps items. | focus: 0
step: 2. Pay | Pay talks about money. | focus: 1
step: 3. Call | The call should go one way. | focus: 2
:::

One case you can retell is enough to show that you understand One direction. Cart should not import pay if pay already imports cart. One direction keeps the graph readable. An Amazon pay module can receive a total number from the cart, and the cart does not need to know how the charge is sent. Draw an arrow for each import. If two arrows form a loop, the boundary is tangled. A third file can hold a shared type alias. Both modules import that file, and neither imports the other. When you speak, keep one direction separate from a loop.

Write the wrong move down, then replace it. Pay imports the cart to read items, and the cart imports pay to start a charge at the top of the file. While the first file is still evaluating, the second file's export can still be undefined. Pass the total into pay as an argument, and move shared types to a third file. An Amazon charge function that accepts a number does not need to import the cart module at all. I pass data across the boundary. I do not let the two modules import each other.

### 2.2 A cycle is a smell

:::steps
title: A cycle is a smell
subtitle: Like Amazon and A cycle is a smell
nodes: Loop | Half | Split
captions: two files | init | third
pill: ok | focus
step: 1. Loop | Two files import each other. | focus: 0
step: 2. Half | One export is not initialised yet. | focus: 1
step: 3. Split | A third file breaks the cycle. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A cycle. A cycle is a loop of imports. It is a smell because one module is asked for a value before it has finished starting. An Amazon cart that calls pay while pay's first line reads the cart can see an export that is still undefined. If a bug appears only when the real app starts, and a direct test of one file passes, look for a cycle. The fix is structural. Move the shared piece out so the arrows point the same way. When you speak, keep a loop separate from a third file.

In review, hunt for this pattern first. The cycle is left in place because a lucky order of imports works on one machine. Another bundler or a small edit can change which file evaluates first. Break the cycle even if today's run looks fine. An Amazon checkout that works in one dev server and fails in the production bundle is a classic cycle story. A cycle that works today is still a smell. I split the shared import into its own file.

## 3. Types across files

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a private cart list and an exported add function. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Types across files
subtitle: Like Amazon showing a type import is erased and a function remains
nodes: Alias | Guard | Print
captions: erased | string | A1
pill: ok | focus
step: 1. Alias | A type alias is not a runtime value. | focus: 0
step: 2. Guard | The function rejects an empty string. | focus: 1
step: 3. Print | A1 prints as narrowed. | focus: 2
:::

### 3.1 Export a type

:::steps
title: Export a type
subtitle: Like Amazon and Export a type
nodes: Alias | Guard | Print
captions: erased | string | A1
pill: ok | focus
step: 1. Alias | A type alias is not a runtime value. | focus: 0
step: 2. Guard | The function rejects an empty string. | focus: 1
step: 3. Print | A1 prints as narrowed. | focus: 2
:::

Exporting a type is the idea to name first. You can export a type alias so other files share a shape, and that alias is erased from the JavaScript that runs. The Amazon sample prints alias:erased, then narrowed:A1 for a real SKU string, and rejected for an empty one. Look in the bundle for the type name. Absence is erasure, not a missing file. The function readSku is a value, so it stays. The guard inside it is the runtime narrow. When you speak, keep a type export separate from a value export.

Retire this slip before it becomes a habit. Code calls Sku(A1) because the type was exported next to the function. A type is not a function. After erasure there is nothing to call. Call the value function, and use the type only in annotations. An Amazon SKU checker is readSku, a function. Sku as a type only tells the checker what a good string is. I call functions. I do not call types, because types are erased.

This file is plain Node. A type alias is not a runtime value, and a SKU string prints after it is narrowed. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js TypeGone.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function readSku(input) {
  if (typeof input === "string" && input.length > 0) return "narrowed:" + input;
  return "rejected";
}
const typeAlias = undefined;
console.log(readSku("A1"));
console.log(readSku(""));
console.log("alias:" + (typeAlias === undefined ? "erased" : "present"));
```

**Expected output**

```output
narrowed:A1
rejected
alias:erased
```

### 3.2 A type-only import

:::steps
title: A type-only import
subtitle: Like Amazon and A type-only import
nodes: import | Erase | Value
captions: type | bundle | separate
pill: ok | focus
step: 1. import | import type is only for the checker. | focus: 0
step: 2. Erase | That import does not remain in the bundle. | focus: 1
step: 3. Value | A value import stays on a separate line. | focus: 2
:::

Give the picture a name before you touch the tools. The name is import type. import type tells the compiler the name is erased, so the bundle will not try to load it as a runtime value. An Amazon file can import type Sku from the types module and import readSku as a value from the cart module. If you only use a name in annotations, import type is the honest import. Mixing them on one line is legal in newer TypeScript, and beginners can still split the lines so the erasure is obvious. When you speak, keep import type separate from a value import.

Say the trap out loud so you can hear it. A type-only import is later used as a function because the name looked callable. The checker may allow a mistake if the import was not actually type-only, and the bundle then crashes. Keep value names and type names visually separate, and never call a type-only name. readSku(A1) is a call. Sku in an annotation is not a call, and the sample shows the value path with narrowed:A1. import type is erased. A function import runs. I do not mix those two jobs.

## 4. An everyday habit

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a private cart list and an exported add function. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: An everyday habit
subtitle: Like Amazon showing a small surface and a straight dependency
nodes: Need | Hide | Change
captions: count | array | inside
pill: ok | focus
step: 1. Need | The caller often needs only a count. | focus: 0
step: 2. Hide | Do not export the array. | focus: 1
step: 3. Change | An inside change does not break the outside call. | focus: 2
:::

### 4.1 A small surface

:::steps
title: A small surface
subtitle: Like Amazon and A small surface
nodes: Need | Hide | Change
captions: count | array | inside
pill: ok | focus
step: 1. Need | The caller often needs only a count. | focus: 0
step: 2. Hide | Do not export the array. | focus: 1
step: 3. Change | An inside change does not break the outside call. | focus: 2
:::

One case you can retell is enough to show that you understand A small surface. A small surface is the shortest list of exports that lets callers do their job without seeing storage. An Amazon product page can ask the cart for a count and never import the array that stores rice and dal. Delete an export in your head. If no caller breaks, the export was not part of the real surface. A smaller surface also makes the compile-time types easier, because there are fewer shapes to import. When you speak, keep operations separate from storage.

Write the wrong move down, then replace it. A barrel file re-exports the whole folder, so one import pulls every module. The page then depends on code it does not call, and a cycle can hide inside the barrel. Import the file you use. Add a barrel only when the folder is a deliberate public package. An Amazon page that only needs the cart should import the cart file, not a folder index that also loads payments. I import the file I call. A barrel is optional, not the default.

### 4.2 Narrow at the boundary

:::steps
title: Narrow at the boundary
subtitle: Like Amazon and Narrow at the boundary
nodes: In | Test | Out
captions: unknown | string | sku
pill: ok | focus
step: 1. In | A value from outside can be unknown. | focus: 0
step: 2. Test | An empty string is rejected. | focus: 1
step: 3. Out | Only a clean SKU goes forward. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Boundary narrow. The module boundary is the right place to narrow outside data, so the inside of the module can trust a clean value. readSku prints narrowed:A1 and rejected for an empty string, which is the Amazon door of the module. If the inside of the module still checks the same string again and again, the boundary guard is missing or ignored. The type of the inner function can then be string. The unknown stays at the door, which is both a compile-time and a runtime story. When you speak, keep the door separate from the inside.

In review, hunt for this pattern first. The module trusts a JSON body because a type annotation said it was a SKU. The annotation was erased, and the network can send a number or an empty string. Narrow at the door with a runtime test, then pass a string inward. An Amazon add-to-cart endpoint should reject an empty SKU before it touches the private list. Types describe the inside. The door still narrows what the network sends.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A module hides storage and exports operations. | The list stays inside, and the count goes out.
line: Named exports keep the real spelling at the call site. | Named exports are the better fit for two functions.
line: I pass data across a boundary instead of importing in a loop. | An export can be undefined inside a cycle.
line: I call functions. I do not call types. | A type alias gets erased.
line: import type is for the checker, and it leaves the bundle. | A value import stays on its own line.
line: I narrow outside data at the module door. | The inner function trusts a clean string.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A file is a module.** Privacy is the idea to name first. Names that are not exported stay in the file, so a caller cannot reach the array and change it behind add. The Amazon sample adds rice then dal and prints narrowed:1, narrowed:2, and count:2 without ever showing the array. Search the return value. If it is the array itself, the privacy is already gone. This privacy is a runtime fact of the closure. The exported type of add is still a compile-time annotation on that function. When you speak, keep the closure separate from the exported function.
- **2. Boundaries.** One case you can retell is enough to show that you understand One direction. Cart should not import pay if pay already imports cart. One direction keeps the graph readable. An Amazon pay module can receive a total number from the cart, and the cart does not need to know how the charge is sent. Draw an arrow for each import. If two arrows form a loop, the boundary is tangled. A third file can hold a shared type alias. Both modules import that file, and neither imports the other. When you speak, keep one direction separate from a loop.
- **3. Types across files.** Exporting a type is the idea to name first. You can export a type alias so other files share a shape, and that alias is erased from the JavaScript that runs. The Amazon sample prints alias:erased, then narrowed:A1 for a real SKU string, and rejected for an empty one. Look in the bundle for the type name. Absence is erasure, not a missing file. The function readSku is a value, so it stays. The guard inside it is the runtime narrow. When you speak, keep a type export separate from a value export.
- **4. An everyday habit.** One case you can retell is enough to show that you understand A small surface. A small surface is the shortest list of exports that lets callers do their job without seeing storage. An Amazon product page can ask the cart for a count and never import the array that stores rice and dal. Delete an export in your head. If no caller breaks, the export was not part of the real surface. A smaller surface also makes the compile-time types easier, because there are fewer shapes to import. When you speak, keep operations separate from storage.

## Practice Questions

1. What does a module file hide?

:::answer
**Answer:** A module hides inner names and shows only the exported surface to the outside.

1. The items array does not escape.
2. add and count are the exports.
3. Another file imports those two functions.

**Edges:** Exporting everything removes the benefit of hiding.
:::

2. What does a named import do?

:::answer
**Answer:** A named import brings one exported name into another file, and the name stays the same.

1. Curly braces show a named import.
2. A default is one main value of a file.
3. A cart's two functions should stay named.

**Edges:** A default can be renamed locally, which makes it harder to read.
:::

3. What does a circular import break?

:::answer
**Answer:** In a circular import one file imports the other while that other file is still unfinished.

1. Cart and pay should not import each other at the top.
2. A third file in the middle can hold shared types.
3. At runtime you can receive an undefined export.

**Edges:** A cycle can appear to work and then break on a later call.
:::

4. What does a type-only import leave at runtime?

:::answer
**Answer:** import type is only for the checker, and that import does not remain in the emitted JavaScript.

1. A Sku type alias is erased.
2. The readSku function remains at runtime.
3. The sample prints alias:erased.

**Edges:** Calling a type as if it were a value fails at runtime.
:::

5. What is the risk of a barrel file?

:::answer
**Answer:** A barrel file gathers every export at one door, and it can pull code a page does not need.

1. Importing from the real file keeps the dependency clear.
2. A barrel can create a cycle.
3. A barrel can be fine in a small app.

**Edges:** One page import starts to behave like the whole library.
:::

6. How do you narrow a value at a module boundary?

:::answer
**Answer:** A boundary receives unknown or a string, and the export narrows it into a clear result.

1. An empty SKU is rejected.
2. A1 prints as narrowed.
3. Do not return the inner array directly.

**Edges:** A caller can mutate an array and break the module's rule.
:::

## Assignment

Write one small file yourself today and run it. Build a small cart that adds two names and prints the count, and do not hand the list out. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Amazon. It is your practice, so do not invent a private number.

## Q&A

:::qa
What is the difference between an export and a private name?
---
The direct answer is this. A module hides inner names and shows only the exported surface to the outside. The items array does not escape. A small Amazon scene makes the point concrete. add and count are the exports. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Exporting everything removes the benefit of hiding. It matters because a later review gets stuck on this part. Another file imports those two functions. If that part is missing, the happy path still sounds fine and the review fails later. When you write a cart, keep the list inside and export add and count.
:::

:::qa
When would you choose a default export, and when a named export?
---
The direct answer is this. A named import brings one exported name into another file, and the name stays the same. Curly braces show a named import. A small Amazon scene makes the point concrete. A default is one main value of a file. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A default can be renamed locally, which makes it harder to read. It matters because a later review gets stuck on this part. A cart's two functions should stay named. If that part is missing, the happy path still sounds fine and the review fails later. When you have two functions, keep named exports.
:::

:::qa
What happens when two files import each other?
---
The direct answer is this. In a circular import one file imports the other while that other file is still unfinished. Cart and pay should not import each other at the top. A small Amazon scene makes the point concrete. A third file in the middle can hold shared types. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A cycle can appear to work and then break on a later call. It matters because a later review gets stuck on this part. At runtime you can receive an undefined export. If that part is missing, the happy path still sounds fine and the review fails later. When you see a cycle, move the shared part into a third file.
:::

:::qa
How does import type relate to erasure?
---
The direct answer is this. import type is only for the checker, and that import does not remain in the emitted JavaScript. A Sku type alias is erased. A small Amazon scene makes the point concrete. The readSku function remains at runtime. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling a type as if it were a value fails at runtime. It matters because a later review gets stuck on this part. The sample prints alias:erased. If that part is missing, the happy path still sounds fine and the review fails later. When you only need a shape, write import type and keep the value import separate.
:::

:::qa
When does exporting everything from an index file get heavy?
---
The direct answer is this. A barrel file gathers every export at one door, and it can pull code a page does not need. Importing from the real file keeps the dependency clear. A small Amazon scene makes the point concrete. A barrel can create a cycle. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. One page import starts to behave like the whole library. It matters because a later review gets stuck on this part. A barrel can be fine in a small app. If that part is missing, the happy path still sounds fine and the review fails later. When the bundle feels large, drop the barrel and import the real file.
:::

:::qa
Why does an exported function not hand the inner list out?
---
The direct answer is this. A boundary receives unknown or a string, and the export narrows it into a clear result. An empty SKU is rejected. A small Amazon scene makes the point concrete. A1 prints as narrowed. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A caller can mutate an array and break the module's rule. It matters because a later review gets stuck on this part. Do not return the inner array directly. If that part is missing, the happy path still sounds fine and the review fails later. When the caller needs a count, return a number, not the list.
:::


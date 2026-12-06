---
title: Functions
slug: functions
section: javascript
code: js
description: "Declaring a function, parameters, return, scope, and arrows."
tags: [javascript, functions, return, arrow]
---

## Introduction

A function is a named job you call. You write it once and run it with many numbers. area(4, 5) gives 20. area(2, 2) gives 4. Same body, different inputs. This chapter covers a declaration, parameters, return, and an arrow function. Return is the value that shows up where the call was. Without return, the function gives undefined.

A parameter is the name that catches the call's value. width and height are parameters. 4 and 5 are arguments. An argument is the value you send. A default parameter applies when you skip the argument. An arrow function is a shorter syntax. It does not get its own this. this is the object in front of the dot when a method is called. The objects chapter will finish that idea. For now, use an arrow to return a value.

## 1. Declare and call

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Declare and call
subtitle: Like Zerodha showing an area function
nodes: Name | Params | Body
captions: area | width height | return
pill: ok | focus
step: 1. Name | function area creates the name. | focus: 0
step: 2. Parameters | Parentheses hold the input names. | focus: 1
step: 3. Body | The work sits inside curly braces. | focus: 2
:::

### 1.1 A declaration

:::steps
title: A declaration
subtitle: Like Zerodha and A declaration
nodes: Name | Params | Body
captions: area | width height | return
pill: ok | focus
step: 1. Name | function area creates the name. | focus: 0
step: 2. Parameters | Parentheses hold the input names. | focus: 1
step: 3. Body | The work sits inside curly braces. | focus: 2
:::

function area(width, height) { return width * height; } is a declaration. The name area becomes a function in the file. A declaration is hoisted: you can call it before the line, because the whole function moves up. A function expression const area = function () {} is not hoisted that way. Calling it earlier is an error, like let. In a new file, keep a declaration or a const arrow. Use a verb for the name when it is a job, such as area or total. Use a noun when it builds a value.

The call area(4, 5) runs the body. width is 4, height is 5, and return is 20. console.log prints that 20. The second call gives new numbers and does not remember the old ones. Each call gets its own parameters. The sample Area.js prints 20 and 4. If you remove return, the print is undefined. The function still runs. It does not give a value. Lines after return do not run. Keep return at the end of the body unless you want an early exit.

area multiplies width and height and returns the product. 4 by 5 is 20. 2 by 2 is 4.

```js Area.js run
// A function returns a value to the caller
function area(width, height) {
  return width * height;
}
console.log(area(4, 5));
console.log(area(2, 2));
```

**Expected output**

```output
20
4
```

### 1.2 How many arguments

:::steps
title: How many arguments
subtitle: Like Zerodha and How many arguments
nodes: Fewer | More | Rest
captions: undefined | ignored | array
pill: ok | focus
step: 1. Fewer | Fewer arguments leave the missing parameter undefined. | focus: 0
step: 2. More | Extra arguments are ignored quietly. | focus: 1
step: 3. Rest | Three dots keep extra arguments in an array. | focus: 2
:::

If you call area(4), height is undefined and the return is NaN, because a number times undefined is NaN. A default parameter stops that: height = 1. Then area(4) is 4. An extra argument in area(4, 5, 9) ignores 9 unless you write rest. function sum(...nums) keeps every argument in one array nums. Rest must be the last parameter. At the start, keep two fixed parameters, such as width and height. Use rest when the count is unknown.

The arguments object is old and it does not exist inside an arrow function. Use rest. A default and rest can sit together, but the default comes before rest. A parameter name is not visible outside the body. It is local. If a width exists outside, the inside width hides it. That hiding is called shadowing. Avoid shadowing by keeping a different name. The sample parameters width and height do not collide with any other name in the file.

## 2. Return

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Return
subtitle: Like Zerodha showing a product
nodes: return | undefined | Use
captions: sends | forgot | caller
pill: ok | focus
step: 1. Send it back | return gives the value to the caller. | focus: 0
step: 2. Forgot | Without return the result is undefined. | focus: 1
step: 3. Use it | The caller can keep that value in a variable. | focus: 2
:::

### 2.1 A value comes back

:::steps
title: A value comes back
subtitle: Like Zerodha and A value comes back
nodes: return | undefined | Use
captions: sends | forgot | caller
pill: ok | focus
step: 1. Send it back | return gives the value to the caller. | focus: 0
step: 2. Forgot | Without return the result is undefined. | focus: 1
step: 3. Use it | The caller can keep that value in a variable. | focus: 2
:::

return stops the function there and sends the value out. const result = area(4, 5) sets result to 20. If you only write area(4, 5) and do not save it, the value is calculated and dropped. console.log(area(4, 5)) is fine for a print. You cannot return two things. Return one object: return { width, height, area: width * height }. The arrays chapter will return a list. For now one number or one string is enough. An early return can sit inside if: if (width <= 0) return 0.

console.log is not return. It is a side effect, text on the screen. A function that only prints is less useful in a test, because you cannot take the value forward. The sample prints so the course can match output. A real function should return, and the caller should print. That split makes a later test easy. Mixing a side effect and a value in one body is common at the start. As soon as the function is needed in a second place, move the print outside.

### 2.2 Scope

:::steps
title: Scope
subtitle: Like Zerodha and Scope
nodes: Inside | Outside | Block
captions: local | visible | braces
pill: ok | focus
step: 1. Inside | A parameter and an inner let live for the body. | focus: 0
step: 2. Outside | An outer const is visible inside. | focus: 1
step: 3. Block | A let inside if is not visible outside if. | focus: 2
:::

A function body is a scope. A let inside it is not visible outside. An outer const is visible inside, unless an inner name shadows it. A parameter is like a let inside. Two calls do not see each other's parameters. The width 4 from the first call does not survive into the second. That is why area is pure: same inputs, same output, and it does not depend on a changing value outside. Changing an outer let from inside works, and it makes the function harder to read. Take input from parameters. Give output with return.

Block scope is also inside if and for. i in for (let i = 0...) inside a function is not visible after the loop, and not after the function. var would be. So keep let inside the loop too. A nested function will bring its own scope in a later chapter. For now, one function, its parameters, and return. A global let, at the top of the file, is visible to every function. Keep those few. In the sample files the only global is the const that holds the function, such as greet. The numbers arrive inside the function.

## 3. An arrow

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: An arrow
subtitle: Like Zerodha showing a greeting
nodes: Const | Arrow | Return
captions: name | => | value
pill: ok | focus
step: 1. Bind the name | const greet binds the name to the function. | focus: 0
step: 2. The arrow | => joins the parameters to the body. | focus: 1
step: 3. Return | return inside the body sends the value. | focus: 2
:::

### 3.1 Syntax

:::steps
title: Syntax
subtitle: Like Zerodha and Syntax
nodes: Const | Arrow | Return
captions: name | => | value
pill: ok | focus
step: 1. Bind the name | const greet binds the name to the function. | focus: 0
step: 2. The arrow | => joins the parameters to the body. | focus: 1
step: 3. Return | return inside the body sends the value. | focus: 2
:::

const greet = (name = "guest") => { return "Hello " + name; } is an arrow. With one parameter, parentheses are optional: name => name. With zero or many parameters, parentheses are required. If the body is one expression, you can drop the braces and return: (name = "guest") => "Hello " + name. Both forms give the same value. The form with braces is what you want when the body has two lines. The sample keeps braces so return is visible. The default guest applies when greet() runs with no argument.

An arrow function is not hoisted like a declaration. Calling greet before the const line is an error. Do not put it above a call if you call from higher in the file. The sample writes const greet first, then the calls. The output is Hello Asha and Hello guest. A template literal also works: `Hello ${name}`. The plus form connects to the operators chapter, so the sample keeps plus. An arrow means a short function. Do not turn everything into an arrow. A method will stay a normal function in the objects chapter, because it needs this.

The arrow function uses the default parameter guest when no name is passed. The first call prints Asha. The second prints guest.

```js Greet.js run
// An arrow function with a default parameter
const greet = (name = "guest") => {
  return "Hello " + name;
};
console.log(greet("Asha"));
console.log(greet());
```

**Expected output**

```output
Hello Asha
Hello guest
```

### 3.2 this, briefly

:::steps
title: this, briefly
subtitle: Like Zerodha and this, briefly
nodes: Dot | Method | Arrow
captions: object | own this | outer this
pill: ok | focus
step: 1. The dot | In obj.method(), this is obj. | focus: 0
step: 2. A method | A normal function takes this from the call. | focus: 1
step: 3. An arrow | An arrow keeps the this from outside. | focus: 2
:::

this is not a parameter you write in the parentheses. It is set by how you call. In obj.add(), this is obj, inside add. In const fn = obj.add; fn(), this is no longer obj, because the dot is gone. That will be the main example in the objects chapter. An arrow function does not set its own this. It uses the this of the function outside it. So do not make an object method an arrow if it needs this. A callback that only returns a value is fine as an arrow. greet does not need this, so an arrow is right.

arguments, super, and new are also different on an arrow. new greet() is an error. You do not build a constructor from an arrow. The classes chapter will show a constructor. For now it is enough that an arrow is a short function, it can take a default parameter, and it does not take this from the call. The sample proves that with two calls: the name you pass, or guest when you pass nothing. Stopping functions here is fine. The arrays chapter will run these same functions over a list, such as map, which calls a function on each item.

## 4. A small design

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: A small design
subtitle: Like Zerodha showing a pure function
nodes: In | Work | Out
captions: args | math | return
pill: ok | focus
step: 1. Inputs | All data arrives through parameters. | focus: 0
step: 2. Work | The body only calculates. | focus: 1
step: 3. Output | return gives the value. It does not print. | focus: 2
:::

### 4.1 Keep it pure

:::steps
title: Keep it pure
subtitle: Like Zerodha and Keep it pure
nodes: In | Work | Out
captions: args | math | return
pill: ok | focus
step: 1. Inputs | All data arrives through parameters. | focus: 0
step: 2. Work | The body only calculates. | focus: 1
step: 3. Output | return gives the value. It does not print. | focus: 2
:::

A pure function does not change an outer let and gives the same value for the same arguments. area is like that. Testing it is direct: two calls, two numbers. An impure function calls console.log or changes a global total. That is sometimes needed, and you keep it at the edge. The sample prints because the output is part of the course file. In the assignment you can leave area on return and keep the print outside. That split helps reading. One function does one job. area should not also compute a discount.

Make the name long enough that the call explains the job. a(4, 5) says nothing. area(4, 5) does. Parameters too. width and height are better than w and h unless the formula is a single letter from a book. Give a magic number a const name outside the function, or make it a parameter. Do not leave 18 as a tax rate with no name. const taxRate = 18 can be a parameter or a const. The body should hold only the number that belongs to this call. These small habits keep later code readable.

### 4.2 One call waits for another

:::steps
title: One call waits for another
subtitle: Like Zerodha and One call waits for another
nodes: Caller | Callee | Back
captions: log | area | 20
pill: ok | focus
step: 1. Caller | console.log calls the function. | focus: 0
step: 2. Callee | area runs and returns. | focus: 1
step: 3. Back | log receives 20 and prints it. | focus: 2
:::

When one function calls another, the first waits until the second returns. In console.log(area(4, 5)), area runs first, gives 20, then log prints that 20. That is the order. You can read it from the inside out: the innermost call finishes first. A later chapter will give this list a name. For now, remember the order. Calling area again from inside area is recursion. Do not write recursion at the start unless the stop condition is clear. Otherwise it is the same infinite loop, in the shape of a function.

The functions chapter ends here. You can write a declaration, return, a default, scope, and an arrow. The full account of this is in objects. Running a function over a list is in arrays. A function that remembers another function comes later, and it has no name yet. The sample files run in Node. There is no browser button yet. When you can make area return correctly, later chapters will apply that same function to every item in a list. First one call, then many.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A function returns a value to the caller. | A function gives a value to the caller.
line: A parameter is the name. An argument is the value. | Parameter is the name. Argument is the value.
line: Without return, the function gives undefined. | No return means undefined.
line: A default parameter fills a skipped argument. | A default fills a skipped argument.
line: An arrow does not take this from the call. | An arrow does not take this from the call.
line: A pure function depends only on its arguments. | A pure function depends only on its arguments.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Declare and call.** function area(width, height) { return width * height; } is a declaration. The name area becomes a function in the file. A declaration is hoisted: you can call it before the line, because the whole function moves up. A function expression const area = function () {} is not hoisted that way. Calling it earlier is an error, like let. In a new file, keep a declaration or a const arrow. Use a verb for the name when it is a job, such as area or total. Use a noun when it builds a value.
- **2. Return.** return stops the function there and sends the value out. const result = area(4, 5) sets result to 20. If you only write area(4, 5) and do not save it, the value is calculated and dropped. console.log(area(4, 5)) is fine for a print. You cannot return two things. Return one object: return { width, height, area: width * height }. The arrays chapter will return a list. For now one number or one string is enough. An early return can sit inside if: if (width <= 0) return 0.
- **3. An arrow.** const greet = (name = "guest") => { return "Hello " + name; } is an arrow. With one parameter, parentheses are optional: name => name. With zero or many parameters, parentheses are required. If the body is one expression, you can drop the braces and return: (name = "guest") => "Hello " + name. Both forms give the same value. The form with braces is what you want when the body has two lines. The sample keeps braces so return is visible. The default guest applies when greet() runs with no argument.
- **4. A small design.** A pure function does not change an outer let and gives the same value for the same arguments. area is like that. Testing it is direct: two calls, two numbers. An impure function calls console.log or changes a global total. That is sometimes needed, and you keep it at the edge. The sample prints because the output is part of the course file. In the assignment you can leave area on return and keep the print outside. That split helps reading. One function does one job. area should not also compute a discount.

## Practice Questions

1. What does area(4, 5) return?

:::answer
**Answer:** 20. The product of width 4 and height 5.

1. return stops the body.
2. The second call with 2, 2 gives 4.
3. Without return you get undefined.

**Edges:** area(4) can give NaN because height is undefined.
:::

2. What is the difference between a parameter and an argument?

:::answer
**Answer:** A parameter is the name in the definition. An argument is the value in the call.

1. width is a parameter.
2. 4 is an argument.
3. An extra argument is ignored unless you use rest.

**Edges:** Rest must be the last parameter.
:::

3. When does a default parameter apply?

:::answer
**Answer:** When the argument is skipped. greet() uses guest.

1. greet("Asha") uses Asha.
2. An undefined argument also applies the default.
3. A default comes before rest.

**Edges:** An arrow has no arguments object.
:::

4. Why is a function expression not hoisted?

:::answer
**Answer:** Using the name before the const line is an error. A declaration moves the whole function up.

1. Write const greet first, then the call.
2. function area can be called from above.
3. Keep one style in a new file.

**Edges:** The temporal dead zone is here too, as with let.
:::

5. Why should an arrow not be a method when you need this?

:::answer
**Answer:** An arrow does not take this from the call. It keeps the this from outside.

1. In obj.method(), this is obj.
2. If you remove the dot, this is no longer obj.
3. greet does not need this, so an arrow is fine.

**Edges:** new on an arrow is an error.
:::

6. What is a pure function?

:::answer
**Answer:** Same value for the same arguments, and it does not touch an outer let.

1. Take input from parameters.
2. Give output with return.
3. Let the caller print.

**Edges:** console.log is not a return.
:::

## Assignment

Run Area.js and match 20 and 4. Then remove return, see undefined, and put return back. Add a default height = 1 and run area(4). Run Greet.js. Then call greet before its line and see the error. Rewrite the arrow as an expression form without braces and keep the same output. In a note, write that a parameter and an argument differ, and that this with a method arrives in the objects chapter. Also try new greet() and write the error.

## Q&A

:::qa
Why can a function declaration run before the call line?
---
A declaration is hoisted. The whole function moves up. A const expression or an arrow does not. Calling it earlier is an error.

Keep one style in a new file. Use a verb for the name. Keep return in the body if the caller needs a value.
:::

:::qa
Why are return and console.log different?
---
return gives the value to the caller and stops the function. console.log puts text on the screen and returns undefined. Printing is not giving a value.

const result = area(4, 5) holds 20 only when return is there. Without return, result is undefined. The sample prints because the output has to match.
:::

:::qa
How is a default parameter different from undefined?
---
Without a default, a missing argument is undefined and multiply can give NaN. A default applies when the argument is skipped or undefined.

greet() uses guest. greet("Asha") does not touch the default. Rest is an array of extra arguments and must be last.
:::

:::qa
What does scope hide inside a function?
---
A parameter and an inner let are not visible outside. An outer const is visible inside unless it is shadowed. Two calls do not see each other's parameters.

Changing an outer let from inside makes the function harder. Input through parameters, output through return. Keep global lets few.
:::

:::qa
How does an arrow function treat this?
---
An arrow does not set its own this from the call. It keeps the this of the outer function. So a method that uses this should not be an arrow.

In obj.method(), a normal function's this is obj. Remove the dot and this goes away. greet does not need this, so an arrow is fine. new on an arrow is an error.
:::

:::qa
Why is a pure function easy in a test?
---
Same arguments, same return, no outer let changes. area(4, 5) is always 20. You can compare two calls.

console.log is a side effect. Keep it on the caller when the function is needed in a second place. One function does one job.
:::


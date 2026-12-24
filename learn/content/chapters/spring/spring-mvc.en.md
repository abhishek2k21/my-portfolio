---
title: "Spring MVC"
slug: spring-mvc
section: spring
description: "A Controller returns the view name home and puts Meera on the Model. A RestController writes the card object as the body."
tags: ["mvc", "controller", "restcontroller"]
code: none
template: concept
---

## Why it matters

One request asks for an HTML page, while another asks for a card object. If you treat a view name as the response body, the caller receives the plain text `home` instead of a page; if you treat a card object as a view name, Spring cannot turn that object into the name of a page. Interviewers ask for the difference between a view name and a response body. Where you'll see this in a real job: `/home` returns the view name `home` and puts `Meera` on the `Model`, while `/cards/{id}` writes the card object directly into the body.

## Definition

Spring MVC routes an incoming HTTP request to one handler method. The front object that receives every request first and picks the matching method is called `DispatcherServlet`. Depending on the controller annotation, the method returns either a view name (a string used to look up a page template) or a body (the object or text the caller reads directly): `@Controller` returns a view name, while `@RestController` writes the return value into the body.

A small example: `/home` returns the string `home` and puts the name `Meera` on the `Model`, while `/cards/c1` returns the card object.

## How it works

### The view name is the name of the page

A `@Controller` class handles requests that expect a rendered page. `@GetMapping("/home")` binds GET `/home` to the `home` method, which accepts a `Model` and calls `model.addAttribute("name", "Meera")` to place `name` into the page's data. Returning `"home"` supplies the view name rather than the response body—when the page is rendered, Spring looks up that template name and places `Meera` on it, so the caller receives HTML instead of the word `home`.

Writing the return value straight into the response would hand the caller the word `home` instead of a page, and the annotation is what tells Spring the difference. The string itself does not say whether it is a template name or body text; `@Controller` treats it as a name, which is why the method returns a `String` without sending `"home"` as the body.

The `Model` is not the method's return value—it is the container that holds the page's data. `Meera` is not concatenated into the return string; it sits on the `name` attribute for the page template to read. Writing the full template is outside this chapter's scope; the key distinction here is that the view name is `home` and the data is `Meera`.

### The body is the card object

A `@RestController` class writes its return value directly into the response body. `@GetMapping("/cards/{id}")` binds GET to that path, and the method returns a `Card` with the `id` from the path, holder `Meera`, and fee `40`. That object becomes the body, so the caller reads the JSON `{"id":"c1","holder":"Meera","fee":40}` without any view lookup.

If that same method sat on `@Controller` and returned a `Card`, Spring could not use an object as a view name because a page lookup requires a string. That is why the card API uses `@RestController` while page requests use `@Controller`—do not mix both behaviors under one annotation.

Under `@RestController`, a plain string becomes the body as well: if a method returns `"home"`, the caller receives the text `home`, not a rendered page. The annotation—not the class name—controls what the return value means.

### One front object picks the method

Every request passes through `DispatcherServlet`, which reads the path and HTTP method (such as GET `/home` or GET `/cards/c1`) and picks the method whose mapping matches both. You do not write a separate servlet for each path; one front object handles the dispatch, while the business rule lives inside the chosen method.

On `/home`, `home` is selected with view name `home` and `Meera` on the `Model`. On `/cards/c1`, `card` is selected with the card object as the body. A request to `/missing` has no mapping (covered separately); here, contrasting a view name with a response body is enough.

| | @Controller | @RestController |
| --- | --- | --- |
| What it is | Returns a view name | Turns an object or text into the body |
| Syntax | `return "home"` and a `Model` | `return new Card(...)` |
| When to use | A page, with data on the Model | The card's JSON for the caller |
| Speed or memory | A page is built | The object is written directly |
| Common pitfall | Treating a card object as a view name | Treating the string `home` as a page |

Choose `@Controller` when you want a page, and choose `@RestController` when you want the card object directly, because the first gives a view name and the second writes the body.

This page does not start a server.

## Example

Guess whether `/home` gives the caller the text `home`, or the view name `home` with `Meera` on the Model, before you read the result.

```java
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
class HomeController {
    @GetMapping("/home")
    String home(Model model) {
        model.addAttribute("name", "Meera");
        return "home";
    }
}
```

The result below is a sample.

```output
view home
name Meera
```

`@Controller` treats the return as a view name. The string `home` is the name of the page. `addAttribute` puts the name `Meera` on the Model. The caller does not receive the word `home` as the body. The page is built from that name, and `Meera` is the data for that page.

Now `/cards/c1`. Guess whether the body will be the card object or a view name, before you read the next result.

```java
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

record Card(String id, String holder, int fee) {}

@RestController
class CardController {
    @GetMapping("/cards/{id}")
    Card card(@PathVariable String id) {
        return new Card(id, "Meera", 40);
    }
}
```

```output
{"id":"c1","holder":"Meera","fee":40}
```

`@RestController` turns `Card` into the body. The id `c1` comes from the path. The holder is `Meera` and the fee is `40`. No view name `Card` is looked up. The caller reads this object. On `@Controller` this same return cannot become the name of a page.

Try it yourself. Change `CardController` to `@Controller` and have the method return `"home"`. What does the caller receive, a page or text?

:::answer
`@Controller` treats the string as a view name, so `"home"` is the name of the page and not the text of the body. Under `@RestController` that same string would be the body text `home`, not a page. The card object is the body on `@RestController`. Do not turn it into a view name on `@Controller`.
:::

## Common mistakes

- Returning `"home"` from `@RestController` and expecting a page. The caller receives the text `home`.
- Returning a `Card` from `@Controller` and expecting JSON. A view name is a string.
- Joining `Meera` into the return string. It stays on the Model attribute `name`.
- Building a new servlet for every path. One front object picks the method.
- Mixing the view name and the body on one annotation. The page and the card want different classes.

## Summary

- **View name.** `@Controller` on `/home` returns the string `home`, and that is the name of the page.
- **Model.** `addAttribute` puts the name `Meera` there, not inside the return string.
- **Body.** `@RestController` turns `Card` into a JSON body, id `c1`, holder `Meera`, fee `40`.
- **Annotation.** The same string is a name on `@Controller` and text for the body on `@RestController`.
- **Picking.** One front object picks the method from the path and the HTTP method.

The next chapter is Path and request params, where a piece of the URL and the query arrive separately.

## Practice

1. What does `HomeController.home` return, and where does `Meera` stay?

:::answer
The method returns the string `home`. `@Controller` treats it as a view name, not as the text of the body. `Meera` stays on the Model from `model.addAttribute("name", "Meera")`. It is not joined into the return value. The page is built from that name and reads the attribute `name`.
:::

2. What does the caller read when `CardController` returns a `Card` on `@RestController`?

:::answer
The caller reads the JSON body, `{"id":"c1","holder":"Meera","fee":40}`. The object does not become a view name. The id comes from the path. The holder and the fee are set inside the method. On `@Controller` this same object cannot become the name of a page, so the card class is a `@RestController`.
:::

## Interview Q&A

:::qa
What is the difference between @Controller and @RestController?
---
`@Controller` returns a view name. `/home` gives the string `home` and puts `Meera` on the Model. `@RestController` writes the return value into the body. `Card` becomes JSON and reaches the caller. The same string `home` is text for the body on Rest and the name of the page on Controller. The annotation tells the meaning, not the string.
:::

:::qa
Why is Meera not inside the return value?
---
`home` is the view name. `Meera` is the page's data. `model.addAttribute("name", "Meera")` puts it on the Model. Join the name and the data in the return string and the page name becomes `home Meera`, which is not a template. The name stays separate. The data stays on the attribute.
:::

:::qa
Why can a card object not become a view name?
---
A view name is a string, such as `home`. `Card` is an object, with an id, a holder, and a fee. `@Controller` cannot look that object up as the name of a page. `@RestController` turns it into the body. That is why the page class and the card class keep different annotations. Both jobs do not fall out of one return type.
:::

:::qa
How does a request reach a method?
---
One front object takes every request. It reads the path and the HTTP method, such as GET `/home` or GET `/cards/c1`. Then it picks the method with the matching mapping. `/home` gives the view name. `/cards/c1` gives the card body. You do not build a separate servlet for every path. The rule is written inside the method.
:::

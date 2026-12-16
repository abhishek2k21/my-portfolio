---
title: "Spring MVC"
slug: spring-mvc
section: spring
description: "Spring MVC takes one request, picks a method, and returns a view name or a body."
tags: ["mvc", "dispatcher", "controller"]
code: java
template: concept
---

## Why it matters

One request sometimes asks for a page and sometimes asks for plain text, and the two answers leave in different shapes. Treat a view name as a body and the caller receives the page name, not the card text. Treat a body as a view name and the server looks for a file named Meera and the page is missing. An interviewer wants the difference between DispatcherServlet, `@Controller`, and `@RestController`. Where you'll see this in a real job: path home returns the view home, and path missing returns 404, with no new server.

## Definition

Spring MVC carries one HTTP request to one method. The method returns either a view name or a body. The English name for this flow is Spring MVC. The object that takes every request first is called DispatcherServlet.

A view name is the string used to find a page. A body is the text the caller reads directly. `@Controller` returns a view name. `@ResponseBody` and `@RestController` write the return value into the body. The string itself does not say which one it is. The annotation does.

Tiny example: path home returns the view home. Path missing returns 404.

## How it works

### One servlet takes every request

The embedded server listens on a socket. It does not hand each request straight to a method. It hands the request to DispatcherServlet. That is one servlet object. Its job is to choose a method. The card rule is not written inside it.

The choice has three steps. First the servlet reads the path and the HTTP method, such as GET and `/home`. Then RequestMappingHandlerMapping looks at the methods that carry a mapping. The method that matches both the path and the HTTP method is the one that runs. HandlerAdapter calls that method. You do not turn the method into a new servlet. The servlet stays one.

A separate HttpServlet for every path would mean a new class and a new `doGet` for every screen. DispatcherServlet is registered once. A new path is a new method. The container does not know that method. The mapping does. When no method matches, the call never starts. A catch inside the controller does not see that 404, because the catch runs only after the method has started. Program 1 prints that word. No server starts.

### A view name and a body do different work

The method returns a `String`. A `String` does not say whether it is a page name or the caller's text. The annotation says that.

With `@Controller` on the class, the `String` is a logical view name. `home` is not HTML. A ViewResolver looks up a page by that name. InternalResourceViewResolver joins a prefix and a suffix to build a file path. ModelAndView is the same idea in one object: the view name, and the values the page will print later. The program prints only the name.

With `@ResponseBody` on the method, the return value is the body. The ViewResolver is not called. StringHttpMessageConverter writes that `String` into the response bytes. `@RestController` puts both `@Controller` and `@ResponseBody` on the class, so every method writes a body. The course already uses `@RestController` when the caller wants text. This chapter does not run that sample again.

The fork exists because a page needs a template and an API caller wants the value. Return `Meera` under `@Controller` and the resolver looks for a view named Meera. When the page is absent, the caller does not receive that string as the body. Return `home` under `@RestController` and the caller receives the letters home, not a page. The return type is `String` both times. The annotation makes the choice.

Program 1 returns the view name `home` for path `home`. Path `missing` has no method, so the result is `404`. Program 2 keeps `Meera` from `writeBody`, with no suffix. `viewFile` builds `card.html`. Add the suffix in one place. Put `.html` in the method and again in the resolver, and the lookup looks for `card.html.html`.

### An HttpServlet writes the bytes itself

`jakarta.servlet.http.HttpServlet` is the raw type. You override `doGet`, write text with `response.getWriter`, and set the status yourself. That flow has no view name. One servlet, one pattern. DispatcherServlet is the front object in that same family. Controller methods are not servlets. Choose a raw HttpServlet when Spring MVC is not on that request. Text in this course stays on `@RestController`. A page stays on `@Controller`.

| | @Controller | @RestController | HttpServlet |
| --- | --- | --- | --- |
| What it is | The method returns a view name | The return value is written into the body | You write the response yourself |
| Syntax | `@Controller`, return `"home"` | `@RestController` or `@ResponseBody` | `extends HttpServlet`, `doGet` |
| When to use | An HTML page from a template | A caller that reads text | When Spring MVC is not on that request |
| Performance or memory | A view lookup reads a template | The lookup is skipped, bytes go out directly | No lookup, you write the routing |
| Common pitfall | Treating the string as the body | Expecting a page | A new servlet for every path |

Which one should you pick? Pick `@RestController` for an API because the caller reads the body, pick `@Controller` for a page because it needs a template, and pick HttpServlet when Spring MVC is not on that request.

## Example

Path home and path missing. Guess both lines before the output.

```java ViewDispatch.java run
public class ViewDispatch {
    public static void main(String[] args) {
        // path home returns the view name; a missing path is 404
        System.out.println(dispatch("home"));
        System.out.println(dispatch("missing"));
    }

    static String dispatch(String path) {
        if ("home".equals(path)) {
            return "home";
        }
        return "404";
    }
}
```

**Expected output**

```output
home
404
```

The first line is the view name `home`. A method was chosen, and the return value is the logical name of a page, not HTML. The second line is `404`. There is no branch for `missing`, so no handler is found. DispatcherServlet does not call a method for a path like that either. No port opens here. Both words are prints from `main`, so the choice is visible.

Now the body and the page file. The first line is the body. The second is the view file. Guess them.

```java BodyVersusView.java run
public class BodyVersusView {
    public static void main(String[] args) {
        // a body keeps the value; a view name becomes the page file
        System.out.println(writeBody("Meera"));
        System.out.println(viewFile("card"));
    }

    static String writeBody(String value) {
        return value;
    }

    static String viewFile(String name) {
        return name + ".html";
    }
}
```

**Expected output**

```output
Meera
card.html
```

`writeBody("Meera")` returns `Meera`. The letters stay as they are, because a body writer does not add a suffix. That is what `@ResponseBody` does. `viewFile("card")` returns `card.html`. That is the page file name, not text sent to the caller as a body. If this return sat under `@RestController`, the client would read the letters `card.html` and no file would open. The annotation is what says which line is the body and which line is the page.

Try it yourself. What does `writeBody("home")` return, and what does `viewFile("home")` return?

:::answer
`writeBody("home")` returns `home`. That is body text. `viewFile("home")` returns `home.html`. That is a page file. Both contain the letters home, and the jobs differ. `@ResponseBody` keeps the first line. `@Controller` looks up a page the way the second line does.
:::

## Common mistakes

- Treating a `@Controller` `String` as the body. The resolver looks for a page, and the caller does not get the raw text.
- Expecting an HTML page from `@RestController`. The caller receives the text of the return value, not a template.
- Expecting 200 on a path that has no method. That result is `404`, and a catch inside the method does not run.
- Turning every controller into its own HttpServlet. One DispatcherServlet handles the mappings.
- Adding the suffix in the method and again in the resolver. The lookup looks for `card.html.html`.

## Summary

- **Front servlet.** DispatcherServlet takes every request and chooses one method from the mappings.
- **View name.** A `String` from `@Controller` is the logical name of a page, not body text.
- **Body.** `@ResponseBody` and `@RestController` write the return value into the response.
- **Missing path.** A path with no method is `404`, because the method is never called.
- **Raw servlet.** An HttpServlet writes the bytes itself when Spring MVC is not on that request.

The next chapter is Path and request params.

## Practice

1. What does `ViewDispatch` print for path `missing`, and why does the method not run?

:::answer
The print is `404`. There is no branch other than `home`, so no handler is found. DispatcherServlet does not call a method for a path like that either. A catch inside the controller does not run, because the method never starts. The program prints that word without starting a server.
:::

2. The class is `@Controller` and the method returns `Meera`. What does the caller receive?

:::answer
The caller does not receive a body `Meera`. The return value is a view name, so the resolver looks for a page named Meera. When the page is absent, the raw string is still not the body. The body is written when `@ResponseBody` or `@RestController` is present. The text API in this course uses that annotation.
:::

## Interview Q&A

:::qa
What does DispatcherServlet do?
---
It is the front servlet. Every HTTP request arrives there first. RequestMappingHandlerMapping chooses a method from the path and the HTTP method, and HandlerAdapter calls that method. When no method matches, the result is 404 and your method never runs. This chapter prints that choice and does not start a server.
:::

:::qa
What is the difference between @Controller and @RestController?
---
A String from @Controller is a logical view name. A ViewResolver looks up a page by that name. @RestController also places @ResponseBody on the class, so the return value is written into the body and the view lookup does not run. Both can return a String. The annotation says whether that string is a name or text. The text API in this course uses @RestController.
:::

:::qa
Why is a missing path 404, and not 200?
---
200 is what you get when a method returns in the normal way. missing has no mapping, so HandlerAdapter never calls a method. A catch written inside the controller does not run. The second line of ViewDispatch prints 404. That word is the name of the status, not a packet on a socket.
:::

:::qa
When would you write a raw HttpServlet, and how does DispatcherServlet relate to it?
---
You write an HttpServlet when Spring MVC is not on that request and you want to write the bytes yourself with response.getWriter. There is no view name there, and each path is its own servlet. DispatcherServlet is itself a servlet, the front one. Your controller methods are not servlets. The text in this course stays on @RestController.
:::

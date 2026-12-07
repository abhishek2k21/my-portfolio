---
title: Forms
slug: forms
section: html-css
code: none
description: "From zero: the form, the label, inputs, choices, and browser checks."
tags: [html, forms, label, input]
---

## Introduction

A form is the place where a visitor sends text and choices. When you pay a bill, you type a UPI id and choose an amount. Those words do not only sit on the page. They travel to a server. That is why every control has a name. Without a name, the browser does not know which key should carry the value. In this chapter you will connect a label, an input, a radio group, and a submit button from zero.

A browser can do a few checks itself, such as an empty required field. Those checks help, but they are not security. Anyone can send the request from outside the browser. The real check happens on the server. Here you are learning the HTML controls so the right thing is submitted and a wrong thing shows up early. CSS only makes those controls easier to read.

## 1. The form element

### 1.1 action and method

The form element is a group of controls that submit together. The action attribute is the URL where the browser will send the data. The method attribute is the way it sends them. get puts values in the query string of the URL. That is fine for a search, because the result can be bookmarked. post puts values in the request body. A payment, a login, and any change should be post. Do not put a password or a UPI id in get, because the URL shows up in logs and history.

action can be relative, such as /pay, or absolute. If action is missing, many browsers submit to the URL of the current page. Do not leave that to a guess. Write the method too. The default is get, and get is the wrong default for a payment. An input that sits outside the form does not travel with that form, unless you connect it with a form attribute, which is a later topic. At the start, keep every control inside the form.

This is a small payment form. Read the label, the inputs, the radio buttons, and the submit button. The file is not run here.

```html PayForm.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Pay a bill</title>
</head>
<body>
  <h1>Pay a bill</h1>
  <form action="/pay" method="post">
    <label for="upi">UPI id</label>
    <input id="upi" name="upi" type="text" autocomplete="off" required>
    <fieldset>
      <legend>Amount</legend>
      <label><input type="radio" name="amount" value="100" checked> 100</label>
      <label><input type="radio" name="amount" value="500"> 500</label>
    </fieldset>
    <button type="submit">Pay</button>
  </form>
</body>
</html>
```

### 1.2 The name is what gets submitted

When a form submits, the browser sends the name and value of each successful control. name="upi" and the typed text asha@bank reach the server as a pair. If there is no name attribute, that control is not part of the successful submission. The id attribute does a different job. id should be unique on the page, and the label connects to it. name does not have to be unique. Radio buttons share one name. You can use the same word for id and name, but they are not the same thing.

A disabled control is not submitted. A checkbox that is not checked is not sent either. In a radio group, only the checked value is sent. That is why a value attribute matters on choices. The value of a text input is what the user typed, or what you started with a value attribute. A placeholder is not a value. It is a faint hint that disappears as soon as someone types. Do not turn a hint into the label. A label stays visible.

## 2. Labels and text

### 2.1 A label is tied to the input

Every text field needs a label. A label can connect in two ways. First, the for attribute of the label equals the id of the input, such as for="upi" and id="upi". Second, put the input inside the label, which is common for radio buttons. Both ways enlarge the click area. That helps on a small screen. Do not rely on a placeholder alone. A placeholder disappears, and its contrast is often weak. The label should stay above the field or beside it.

The type of an input tells the browser what to expect. type="text" is one line of text. type="email" hints at an email shape and can open an email keyboard on a phone. type="password" hides the characters, but it is not encryption. type="number" can offer a number keyboard. These types do not stop a bad value from reaching the server. They only help the browser. The server still checks the value. The autocomplete attribute tells the browser whether to offer a saved value.

### 2.2 One line and many lines

A short id fits in an input. A long note, such as the reason for a payment, belongs in a textarea. textarea is not void. It has a start tag and an end tag, and the text between them is the initial value. The rows and cols attributes give a starting size, but CSS controls the width better. Both input and textarea can keep the browser's small default font. font: inherit gives them the font of the page. That one CSS line makes the form look like the rest of the page.

A short help line can sit under a field, such as Use the id your bank shows. Keep it in a p or a span, and connect it to the input with aria-describedby when you reach the accessibility chapter. For now it is enough that help text is not the label. The label says what the field is. The help says how to fill it. Do not fold both into one string. An error message should also be separate text, with color as a partner, not only a red border.

## 3. Choices

### 3.1 Radio and checkbox

Radio buttons pick one. They share a name and have different values. The browser treats radios with the same name as one group, so checking one clears the other. A checkbox can turn many choices on together. Two checkboxes can share a name when the server wants a list, and the values stay different. The checked attribute is the starting state. It is not the value. The value is a separate attribute. If 100 and 500 are radios, the name is amount and the values are 100 and 500.

fieldset draws a group and legend is the name of that group. Amount is the legend, and the radios sit inside it. A legend works like a label for the group. Without a legend, the meaning of two radios is less clear to a screen reader. Each radio also needs its own label, which shows the value. The legend is the question for the group. The label is the answer for each option. Do not fake the group with a div when fieldset already does this job.

### 3.2 select and option

The select element is a dropdown. Its children are option elements. The text of an option is what the user sees. The value of an option is what gets submitted. If there is no value attribute, the text becomes the value. Showing a bank name and sending a bank code works this way: text Example Bank, value EXBK. The first option is sometimes Select one, with an empty value, and a required select will not accept it. That pushes the user to make a real choice.

For two or three choices, radio is often better, because every option stays visible. A long list, such as a hundred banks, fits a select better. optgroup can give options a heading, such as public banks and private banks. The multiple attribute lets a select take many choices, but its UI is often harder. Keep a single select at the start. A select needs a label too, with for and id, just like a text input.

## 4. Submit and checks

### 4.1 The button type

The control that sends a form should be a button, not a div. Inside a form, the default type of button is submit. That means a button with no type will send the form. If the button only shows a hint and should not send the form, write type="button". Writing type="submit" is clear, so you rely less on the default. An input with type submit also sends the form, but button is better because it can hold text and a little markup. Write the word Pay inside the button, not hidden on a value attribute.

A user can also submit by pressing Enter while focus is in a text field. That is why you should not let the wrong button become the default submit. Keep one primary submit in a form. A second button can be reset, but reset often wipes people's data, so do not offer it until you truly need it. After submit, the server answers. HTML only builds the request. A success message comes from the response, not automatically from the click.

### 4.2 required and limits

required is a boolean attribute. If the field is empty, the browser does not send the form and shows a message. min and max are limits on a number or a date. minlength and maxlength are limits on the length of text. pattern is a regular expression that the whole value must match. These tools catch mistakes early. Do not treat them as the only proof. Do not write a pattern so tight that a valid UPI id gets rejected. A simple required and a clear label are enough at the start. Do not show a message by color alone.

The novalidate attribute on a form turns browser checks off. Use it when you are showing your own error UI, not to end checks. The server should check every value again, because someone can remove the HTML and still send the request. A client check only helps the person. The CSS below makes labels and the text input easier to read. Width is 100 percent, but max-width keeps the field from stretching across the whole window. font inherit makes the input look like the page.

This CSS makes labels blocks and gives inputs the page font. It is not executed here.

```css PayForm.css
label {
  display: block;
  margin-bottom: 0.35rem;
}
input[type="text"] {
  font: inherit;
  width: 100%;
  max-width: 24rem;
  padding: 0.5rem;
}
button {
  font: inherit;
  padding: 0.5rem 1rem;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The action is the address where the form sends data. | action is the URL.
line: Use post when the form changes something. | If it changes something, use post.
line: The name is the key that gets submitted. | name is the key that is submitted.
line: A label should stay visible. | The label should remain visible.
line: Radio buttons that share a name are one group. | Radios with one name are one group.
line: A browser check is help, not security. | A browser check helps. It is not security.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The form element.** The form element is a group of controls that submit together. The action attribute is the URL where the browser will send the data. The method attribute is the way it sends them. get puts values in the query string of the URL. That is fine for a search, because the result can be bookmarked. post puts values in the request body. A payment, a login, and any change should be post. Do not put a password or a UPI id in get, because the URL shows up in logs and history.
- **2. Labels and text.** Every text field needs a label. A label can connect in two ways. First, the for attribute of the label equals the id of the input, such as for="upi" and id="upi". Second, put the input inside the label, which is common for radio buttons. Both ways enlarge the click area. That helps on a small screen. Do not rely on a placeholder alone. A placeholder disappears, and its contrast is often weak. The label should stay above the field or beside it.
- **3. Choices.** Radio buttons pick one. They share a name and have different values. The browser treats radios with the same name as one group, so checking one clears the other. A checkbox can turn many choices on together. Two checkboxes can share a name when the server wants a list, and the values stay different. The checked attribute is the starting state. It is not the value. The value is a separate attribute. If 100 and 500 are radios, the name is amount and the values are 100 and 500.
- **4. Submit and checks.** The control that sends a form should be a button, not a div. Inside a form, the default type of button is submit. That means a button with no type will send the form. If the button only shows a hint and should not send the form, write type="button". Writing type="submit" is clear, so you rely less on the default. An input with type submit also sends the form, but button is better because it can hold text and a little markup. Write the word Pay inside the button, not hidden on a value attribute.
- **5. Edge.** If you omit method, the default is get.

## Practice Questions

1. What is the difference between get and post?

:::answer
**Answer:** get puts values in the URL. post puts them in the request body.

1. A search can be get.
2. A payment and a login should be post.
3. Do not put a password in the URL.

**Edges:** If you omit method, the default is get.
:::

2. Why are name and id different?

:::answer
**Answer:** name is the submission key. id connects to the label's for and is unique on the page.

1. A control with no name is not submitted.
2. Radios share one name.
3. id should not clash with another element.

**Edges:** The same word can sit in both, and the meanings stay different.
:::

3. How do you connect a label to an input?

:::answer
**Answer:** Set for equal to the input id, or put the input inside the label.

1. The label stays visible.
2. A placeholder is not a label.
3. A click on the label focuses the field.

**Edges:** If for points at the wrong id, the click goes nowhere.
:::

4. How does a radio group keep one choice?

:::answer
**Answer:** Radios with the same name are one group. The different value is what gets submitted.

1. checked is the starting state.
2. fieldset and legend name the group.
3. Each option has its own label.

**Edges:** An unchecked checkbox is not submitted.
:::

5. What is the default type of a button inside a form?

:::answer
**Answer:** The default type is submit. Write type button on a button that should not send the form.

1. Write type submit so it stays clear.
2. Enter can submit from a text field too.
3. Do not make a div the submit control.

**Edges:** A reset button often wipes the data.
:::

6. Why is required not security?

:::answer
**Answer:** The browser can stop an empty field, but the request can still be sent without the HTML.

1. required shows a mistake early.
2. The server checks the value again.
3. novalidate is not for ending checks.

**Edges:** A pattern that is too tight can reject a valid id.
:::

## Assignment

Build PayForm.html. Give the form method post and action /pay. Add a text input for a UPI id, connect its label with for and id, and mark it required. Add two radio buttons for amounts 100 and 500, with the same name, inside a fieldset and legend. The submit button should have type submit and the text Pay. Add one extra button with type button that does not send the form. In PayForm.css make the label a block and give the text input font inherit, a width, and padding. In a browser, try an empty submit and read the required message.

## Q&A

:::qa
What do action and method do on a form?
---
action is the URL where the browser sends the data. method says whether values go in the query string or in the request body. get is fine for a search. post is for a payment and a login.

If you omit method, the default is get. A password and a UPI id should not go in the URL, because a URL can stay in history and logs. Do not leave action to a guess.
:::

:::qa
Why is a label better than a placeholder?
---
A label always shows what the field means. A placeholder disappears as soon as someone types, and it is often a faint color. With for and id, a click on the label focuses the field.

Putting the input inside the label is the other sound way, especially on a radio. Keep help text separate. Do not use a placeholder in place of a label.
:::

:::qa
What data do radio and checkbox send?
---
A radio group shares a name, and only the checked value is sent. A checkbox that is not checked is not submitted. The value attribute is the data. checked is only the state.

fieldset and legend state the question for the group. Each option needs its own label. For two or three options, radio can be clearer than select.
:::

:::qa
How are a select option's value and text different?
---
The text of an option is what the user sees. The value is what gets submitted. A bank name can be the text and a bank code the value. If there is no value attribute, the text becomes the value.

A first option with an empty value lets a required select wait until the user makes a real choice. A select needs a label too. Keep a long list in a select and a short list in radios.
:::

:::qa
What is the difference between button type submit and type button?
---
submit sends the form. type button does not. Inside a form the default of button is submit, so writing the type is better. The Enter key can also run submit from a text field.

The submit control should not be a div. Keep visible text inside the button. Reset often wipes data, so do not offer it casually.
:::

:::qa
Why is browser validation not security?
---
required, min, max, and pattern show a mistake to the user early. Someone can remove those attributes and still send a request to the same URL. That is why the server should check every value again.

novalidate only turns off the browser bubble. Use it to show your own error text, not to end checks. A client check is help, not proof.
:::


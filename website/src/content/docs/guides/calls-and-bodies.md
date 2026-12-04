---
title: Calls and bodies
description: What the monitor records for a call, and how it shows each kind of body.
sidebar:
  order: 6
---

## A call

Each network attempt is one call. Its screen has three pages: **Summary**, **Request** and
**Response**.

The **Summary** has the status, then the URL, method, protocol, attempt, request and response
times, duration, and the request, response and total sizes. A call still waiting shows *In
progress*; one that ended with no status (a timeout, no connection) shows *Failed* with the error.

**Request** and **Response** show the headers, then the body. The headers and the body can each be
copied.

## Attempts

A retry, a token refresh and a redirect are attempts of their own, each a row of its own with the
headers that really went out. The *Attempt* field counts them: `2, retry of an earlier attempt`.
This needs the monitor attached after the plugins that retry; see
[Where to attach](../where-to-attach/).

## Body views

A body is shown in the views that apply to it, and opens in the first:

| View | When |
|---|---|
| **Stream** | a server-sent event stream, shown live as events arrive |
| **Preview** | an image (PNG, JPEG, GIF, WebP, SVG) or Markdown, rendered |
| **Code** | a body in a language the monitor formats, highlighted and folding |
| **Text** | any body that is text |
| **Hex** | always: the bytes, with offsets |

The **Code** view formats and highlights:

- JSON, including a text body that is JSON under another content type;
- XML and HTML;
- forms (`application/x-www-form-urlencoded`) and multipart, part by part;
- CSS, JavaScript, YAML and Markdown.

A body cut short at `maxContentLength` is marked *(truncated)* and has no Preview or Code view: it
cannot be parsed reliably. Its Text and Hex views still show what was kept.

## Content badges

Each row in the list carries a badge for its response's content type: `JSON`, `XML`, `HTML`,
`TEXT`, `CSS`, `JS`, `YAML`, `MD`, `FORM`, `MULTI`, `IMG`, `FONT`, `AUDIO`, `VIDEO`, `PDF`, `SSE`,
`WS` (a `ws://` or `wss://` URL), `BIN` for anything else, and `—` for no body.

## Streams

A streamed body is read once, by the app. The monitor passes it through and keeps a copy as it
goes, so the app gets every byte as before, and the call's body grows while the stream runs.

**Server-sent events** sent through Ktor's SSE plugin are copied as the plugin reads them, and show
live in the **Stream** view. When the plugin turns a response down (an error status, another
content type), the body is recorded like any other.

A live body is written to the history at once for the first chunk, then at regular intervals rather
than per chunk, and once more when the stream ends. When the app stops reading a stream early,
that is not counted as a failure of the call.

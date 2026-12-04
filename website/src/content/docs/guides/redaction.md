---
title: Redaction
description: Keep tokens, passwords and other secrets out of the history.
sidebar:
  order: 4
---

Nothing is redacted by default. The monitor is a debug tool, pointed at development backends, where
the tokens are what you want to see. When a build points at real data, or a history may be shared,
redact what should not be kept.

Redacted values are replaced before the call is stored: they are never written to the history, and
never reach an export or the notification.

## Headers

```kotlin
KtorMonitor(app) {
    sanitizeHeaders("Authorization", "Cookie", "Set-Cookie")
}
```

Names match in any letter case, in both request and response headers. For a rule of your own, use
`sanitizeHeader` with a predicate:

```kotlin
sanitizeHeader { name -> name.startsWith("X-Api-", ignoreCase = true) }
```

Both take a `placeholder`, `***` by default.

## Query parameters

```kotlin
redactQueryParameters("access_token", "api_key")
```

The values of these parameters are replaced in the recorded URL, in any letter case.

## Body fields

```kotlin
redactBodyFields("password", "refreshToken")
```

Replaces the values of these fields, in any letter case, in request and response bodies:

- **JSON:** keys at any depth, in a JSON body or in a text body that is JSON.
- **Forms:** fields of an `application/x-www-form-urlencoded` body.

Other bodies, multipart included, are recorded as they are.

:::caution
A JSON body that should be redacted but cannot be parsed (cut short at `maxContentLength`, or
malformed) is **not recorded at all**, so a secret in it is never kept. If a body you expect is
missing, raise `maxContentLength` or check that the server's JSON is valid.
:::

The recorded size follows the redacted body: a placeholder is shorter than most secrets, and a body
that was whole does not show as cut short.

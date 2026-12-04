---
title: Configuration
description: Every option of the monitor, with its default.
sidebar:
  order: 3
---

The monitor is configured once, when it is created. The defaults record everything and redact
nothing, which is what you want against a development backend.

```kotlin
val monitor = KtorMonitor(app) {
    retention = Retention.OneDay
    maxCalls = 500
    sanitizeHeaders("Authorization", "Cookie", "Set-Cookie")
    redactQueryParameters("access_token")
    redactBodyFields("password", "refreshToken")
    filter { request -> request.url.host != "analytics.example.com" }
    onInternalError = { error -> Log.w("KtorMonitor", error) }
}
```

On iOS the same block goes to `KtorMonitor { … }`, which takes no context.

`Retention` is `uz.jahonov.ktormonitor.capture.Retention`.

## Options

| Option | Default | |
|---|---|---|
| `isActive` | `true` | `false` records nothing and shows no notification |
| `retention` | `Retention.OneHour` | how long a call is kept: `OneHour`, `OneDay`, `OneWeek`, `Forever` |
| `maxCalls` | `1000` | most calls kept, at least 1; the oldest go first |
| `maxContentLength` | `250000` | bytes kept per body, at least 0; the rest is counted, not stored |
| `showNotification` | `true` | the notification with the latest calls; `false` also removes one already shown |
| `appName` | from the platform | the app named in exports (HAR `creator`, JSON `app`) |
| `appVersion` | from the platform | the version named in exports |
| `onInternalError` | ignore | any failure of the monitor itself, such as a database error |

And the functions:

| Function | |
|---|---|
| `filter { request -> … }` | record only the calls a predicate accepts; with no filter, every call is recorded |
| `sanitizeHeader(placeholder) { name -> … }` | replace the values of every header the predicate accepts |
| `sanitizeHeaders(vararg names, placeholder)` | the same, by name, in any letter case |
| `redactQueryParameters(vararg names)` | replace the values of these URL query parameters |
| `redactBodyFields(vararg names)` | replace the values of these JSON keys and form fields |

The placeholder is `***` unless you give another. Redaction is described in detail in
[Redaction](../redaction/).

## Notes

**Retention and `maxCalls`** both apply: a call goes when it is older than the retention period, or
when it is past the newest `maxCalls`. Calls that expired while the app was not running are removed
when the monitor is created.

**`maxContentLength`** keeps the first bytes of a body and counts the rest, so the size the monitor
shows is still the real one. A body that was cut short is marked *(truncated)*.

**`filter`** sees the request builder, so it can look at the URL, the method and the headers.
Several filters can be added; a call is recorded when any of them accepts it.

**`appName` and `appVersion`** default to the app's label and `versionName` on Android, and to
`CFBundleName` and `CFBundleShortVersionString` on iOS.

**`onInternalError`** is where a failure of the monitor goes: the database, a parser, the bridge.
Whatever happens there, the app's call is never failed, delayed or changed.

**`isActive = false`** is a way to keep the dependency in a build and turn recording off, for
example behind a developer setting read at startup.

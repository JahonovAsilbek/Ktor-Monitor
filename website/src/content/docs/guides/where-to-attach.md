---
title: Where to attach
description: Which client to attach, in what order, and in which process.
sidebar:
  order: 2
---

`monitor.attach(client)` records every network attempt of that client. Three things decide whether
you see what you expect.

## The client the app really uses

Attach the instance that makes the calls: the one your DI module, singleton or factory hands out.
Attaching a client that is built and never used shows nothing.

An app with several clients attaches each of them; they all go into one history. Attaching the same
client twice does nothing, so a call is never recorded twice.

Attaching a client that was built earlier is fine: the monitor installs an `HttpSend` interceptor,
which can be added to a client at any time.

## After plugins that retry

Attach the monitor **after** any plugin that retries requests, such as a token refresh or
`HttpRequestRetry`. It then sees each attempt with the headers that actually went out:

- a 401, the token refresh and the retry show as three calls;
- the retry shows the new token, not the old one;
- each call's *Attempt* field says when it is a retry of an earlier attempt.

Attached before such a plugin, the monitor sees the request as the app built it, before the plugin
changed it.

## One process

`Application.onCreate` runs in every process of an Android app: a `:remote` service or a push
process runs it too. Install the monitor in the main process only:

```kotlin
override fun onCreate() {
    super.onCreate()
    if (isMainProcess()) installDebugTools(this, httpClient)
}
```

where `isMainProcess()` is however your app already tells its processes apart (for example
`Application.getProcessName() == packageName` on API 28 and later).

## One monitor

Create one `KtorMonitor` per app and keep it for the app's lifetime. Should there be more, they
share one history.

On Android, install the UI in `Application.onCreate` and nowhere else. After the system kills the
process, the monitor's screen or its notification can come back before any of the app's
activities, and without the monitor installed by then, they have nothing to show.

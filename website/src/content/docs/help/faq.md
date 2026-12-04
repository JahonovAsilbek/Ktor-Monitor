---
title: FAQ
description: Common questions about Ktor Monitor.
sidebar:
  order: 2
---

## Does it slow down my app's calls?

No call waits for the monitor. It records on a queue of its own, off the call's path, and a failure
inside it never fails, delays or changes the call. Bodies are kept up to `maxContentLength` bytes
each (250,000 by default).

## Can it crash my app?

A failure inside the monitor (the database, a parser, the UI's bridge) goes to `onInternalError`
and is dropped. It never reaches the app's call.

## Can I ship it in a release build?

Do not. It records everything, tokens included, and a shake opens it. Ship it in debug or internal
builds only; see [Keeping it out of release builds](../../guides/release-builds/).

## Where is the history stored, and for how long?

In a database in the app's cache directory, for the `retention` period (an hour by default) and up
to `maxCalls` calls (1,000 by default). The system may clear the cache when the device runs low on
space.

## I have several `HttpClient`s.

Attach each of them. All their calls go into one history. Attaching the same client twice does
nothing.

## Does it work with any Ktor engine?

It hooks into the client's send pipeline (an `HttpSend` interceptor), not into a particular engine,
so it records calls the same way on OkHttp, Darwin, CIO or any other engine your client uses.

## Is it the same as `ro.cosminmihu.ktor:ktor-monitor`?

No. That is another library with a similar name. This one's Maven group is `uz.jahonov`; the two
are unrelated.

## Does it support Intel iOS simulators?

No. It targets `iosArm64` (devices) and `iosSimulatorArm64` (Apple silicon simulators).

## Why does it not redact anything by default?

It is meant for development backends, where the tokens are what you want to see. When that is not
the case, [redaction](../../guides/redaction/) takes one line per kind of secret.

## Does it bring Material or another design system into my app?

No. The Android screens use Compose foundation with a theme of their own, and no DI framework or
logging library comes with it.

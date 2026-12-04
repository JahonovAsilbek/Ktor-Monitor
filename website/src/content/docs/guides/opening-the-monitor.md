---
title: Opening the monitor
description: The notification, a shake of the device, or one call from code.
sidebar:
  order: 1
---

There are three ways in, on both platforms.

## The notification

While the app runs, a notification lists the latest calls, newest first:

```text
200 GET /cards
⏳ GET /cards
❌ GET /cards
```

`⏳` is a call still waiting for its response, `❌` one that failed with no status at all (a
timeout, no connection). A tap opens the monitor. The notification is updated in place, never
stacked, and at most as often as the system accepts updates.

It needs notification permission: on Android 13 and later, and on iOS. When the app does not have
it, the monitor shows a banner that asks for it. The shake and the code call work without it.

What the notification shows is kept safe for a lock screen: only its title shows there, and its
lines leave out query strings, which may carry tokens.

To turn it off, set `showNotification = false` in the [configuration](../configuration/). That also
removes one already shown.

## A shake of the device

Shake the device and the monitor opens over the app. In the iOS simulator, use *Device → Shake*
(⌃⌘Z).

To turn the shake off, install the UI with `shakeToOpen = false`:

```kotlin
// Android
KtorMonitorUi.install(app, monitor, shakeToOpen = false)
```

```swift
// iOS
KtorMonitorUI.install(bridge: Monitor.shared.bridge, shakeToOpen: false)
```

## From code

Open it from a debug menu, a button in a developer screen, or anywhere else:

| | Android | iOS |
|---|---|---|
| Over the app | `KtorMonitorUi.open(context)` | `KtorMonitorUI.present()` |
| Inside your own screen | | `KtorMonitorView(bridge:onClose:)` |

On iOS, `present()` does nothing while the monitor is already on screen, even under a sheet of its
own. To show it inside your own navigation instead, see [iOS integration](../ios-integration/).

## Clearing the history

The list's menu has *Clear all*. From code, `monitor.clear()` (a suspend function) deletes the whole
history; a failure goes to `onInternalError`.

---
title: Troubleshooting
description: When calls do not show up, the notification does not come, or Swift cannot see the bridge.
sidebar:
  order: 1
---

## No calls show up

- `attach(client)` runs on a different client than the one making the calls. Attach the instance
  your DI module or singleton hands out; see [Where to attach](../../guides/where-to-attach/).
- A `filter` in the configuration drops them.
- `isActive` is `false`.
- On Android, the monitor was installed in another process than the one making the calls.

## A call I expect is missing, or has no body

- Its JSON body was to be [redacted](../../guides/redaction/) but could not be parsed, because it
  was cut short at `maxContentLength` or is malformed. Such a call is not recorded at all, so a
  secret in it is never kept. Raise `maxContentLength`, or fix the JSON.
- It is older than the `retention` period, or past the newest `maxCalls`.

## A retry shows the old token

Attach the monitor after the plugin that refreshes it. Attached before, it sees the request as the
app built it.

## A body shows no Code or Preview view

The body was cut short at `maxContentLength` (it is marked *(truncated)*) and cannot be parsed
reliably. Raise `maxContentLength` for bodies this large.

## No notification

On Android 13 and later and on iOS, the app needs notification permission; the monitor shows a
banner to ask for it. Shaking and opening from code work without it.

On iOS, an app with its own `UNUserNotificationCenterDelegate` must pass the monitor's notifications
on; see [iOS integration](../../guides/ios-integration/#an-app-with-its-own-notification-delegate).

## `KtorMonitorBridge` is unknown in Swift

The framework must `export` the core, and the dependency must be `api`:

```kotlin
it.binaries.framework {
    export("uz.jahonov:ktor-monitor:{{version}}")
}
sourceSets.commonMain.dependencies {
    api("uz.jahonov:ktor-monitor:{{version}}")
}
```

## Swift does not compile `@retroactive`

`@retroactive` needs Xcode 16. On older versions, drop the keyword.

## Nothing happens on shake in the simulator

Use *Device → Shake* (⌃⌘Z). Also check that the UI was installed with `shakeToOpen` left on.

## The iOS build fails for an Intel simulator

Intel simulators (`iosX64`) are not supported. Build for `iosSimulatorArm64` on an Apple silicon
Mac.

## The monitor itself fails

Pass `onInternalError` in the [configuration](../../guides/configuration/) to see what went wrong:

```kotlin
KtorMonitor(app) {
    onInternalError = { error -> Log.w("KtorMonitor", error) }
}
```

If it looks like a bug in the monitor, please
[open an issue](https://github.com/JahonovAsilbek/Ktor-Monitor/issues) with what it logs.

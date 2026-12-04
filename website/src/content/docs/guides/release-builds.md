---
title: Keeping it out of release builds
description: Ship the monitor in debug and internal builds only.
sidebar:
  order: 5
---

The monitor records everything, tokens included, and a shake opens it. Ship it in debug or internal
builds only.

## Android

Use `debugImplementation`, or the configuration of the build type or flavor your internal builds
use (`internalImplementation`, `stagingImplementation`):

```kotlin
dependencies {
    debugImplementation("uz.jahonov:ktor-monitor:{{version}}")
    debugImplementation("uz.jahonov:ktor-monitor-ui:{{version}}")
}
```

Then create the monitor in a source set that release builds do not compile, with a do-nothing
version of the same function for the others:

```kotlin
// src/debug/kotlin/com/example/DebugTools.kt
fun installDebugTools(app: Application, client: HttpClient) {
    val monitor = KtorMonitor(app)
    monitor.attach(client)
    KtorMonitorUi.install(app, monitor)
}

// src/release/kotlin/com/example/DebugTools.kt
fun installDebugTools(app: Application, client: HttpClient) = Unit
```

Every build type that does not get the monitor needs the empty version, or it does not compile.

`ktor-monitor-ui` adds the `POST_NOTIFICATIONS` permission to the app's manifest. A release build
that does not depend on it does not ask for it either.

## iOS

Export `ktor-monitor` only from the framework your debug or internal builds link, and keep the Swift
lines behind `#if DEBUG` (or the condition of your internal builds):

```swift
#if DEBUG
import KtorMonitorUI

extension KtorMonitorBridge: @retroactive KtorMonitorUIBridge {}
#endif
```

```swift
init() {
    #if DEBUG
    KtorMonitorUI.install(bridge: Monitor.shared.bridge)
    #endif
}
```

## Check it

Build the release variant and make sure it compiles without the monitor:

```sh
./gradlew :app:assembleRelease
```

On Android, `./gradlew :app:dependencies --configuration releaseRuntimeClasspath` should not list
`uz.jahonov`.

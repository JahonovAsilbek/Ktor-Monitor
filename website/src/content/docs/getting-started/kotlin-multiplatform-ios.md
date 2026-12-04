---
title: Kotlin Multiplatform + iOS
description: Add Ktor Monitor to a Kotlin Multiplatform app with an iOS target.
sidebar:
  order: 2
---

**1. Depend on the core in the shared module, and export it from the iOS framework**, so Swift sees
`KtorMonitorBridge`:

```kotlin
// shared/build.gradle.kts
kotlin {
    listOf(iosArm64(), iosSimulatorArm64()).forEach {
        it.binaries.framework {
            baseName = "Shared"
            export("uz.jahonov:ktor-monitor:{{version}}")
        }
    }
    sourceSets.commonMain.dependencies {
        api("uz.jahonov:ktor-monitor:{{version}}")
    }
}
```

The history is kept with the sqlite3 your app links, never a copy of its own. The framework asks
for the system one (`-lsqlite3`) by itself; an app that links SQLCipher keeps using SQLCipher, which
provides the same functions. Nothing to add in Xcode.

**2. Create the monitor on the iOS side of the shared code** and attach it to your client:

```kotlin
// shared/src/iosMain/kotlin/com/example/Monitor.kt
object Monitor {
    private val monitor = KtorMonitor()
    val bridge = KtorMonitorBridge(monitor)

    fun attach(client: HttpClient) = monitor.attach(client)
}
```

**3. Add the Swift package.** In Xcode: *File → Add Package Dependencies…*, enter
`https://github.com/JahonovAsilbek/Ktor-Monitor`, pick version `{{version}}` (the same version as
the Kotlin artifacts) and add the `KtorMonitorUI` product to your app.

**4. Connect the two and install it:**

```swift
import Shared
import SwiftUI
#if DEBUG
import KtorMonitorUI

// The one line that connects the Kotlin bridge to the SwiftUI package.
extension KtorMonitorBridge: @retroactive KtorMonitorUIBridge {}
#endif

@main
struct MyApp: App {
    init() {
        #if DEBUG
        KtorMonitorUI.install(bridge: Monitor.shared.bridge)
        #endif
    }

    var body: some Scene {
        WindowGroup { ContentView() }
    }
}
```

Shake the device (*Device → Shake* in the simulator) to open it. `@retroactive` needs Xcode 16;
drop it on older versions.

---
title: Android
description: Add Ktor Monitor to an Android app, for debug builds only.
sidebar:
  order: 1
---

**1. Add the dependencies**, for debug builds only:

```kotlin
// app/build.gradle.kts
dependencies {
    debugImplementation("uz.jahonov:ktor-monitor:{{version}}")
    debugImplementation("uz.jahonov:ktor-monitor-ui:{{version}}")
}
```

**2. Create the monitor and attach it to your client.** Release builds do not compile `src/debug`,
so put it there, and give `src/release` the same function doing nothing:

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

**3. Call it** from `Application.onCreate`:

```kotlin
class App : Application() {
    override fun onCreate() {
        super.onCreate()
        installDebugTools(this, httpClient)
    }
}
```

Run the app, make a call, then shake the device or tap the notification.

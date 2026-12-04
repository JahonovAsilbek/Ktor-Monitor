---
title: How it works
description: Capture, history, and how one Kotlin core drives native screens on both platforms.
---

## The parts

| Part | Kind | What it holds |
|---|---|---|
| `ktor-monitor` | Kotlin Multiplatform library (Android, `iosArm64`, `iosSimulatorArm64`) | capture, the history, body analysis, exports, the screens' view models, the iOS bridge |
| `ktor-monitor-ui` | Android library | Compose screens, the activity, the notification, the shake, sharing |
| `KtorMonitorUI` | Swift package | SwiftUI screens, the notification, the shake, the share sheet |

Everything a screen decides is shared Kotlin: which calls a filter keeps, how a body is formatted,
what an export contains. The two UIs draw the same state, so both platforms show the same screens
with the same behaviour.

## Capture

`attach(client)` installs an `HttpSend` interceptor. It runs for every attempt the client sends,
after the plugins installed before it, so it sees each retry and refresh with its final headers.
Each attempt is recorded once, as it starts, and then updated as its response and body arrive.

Nothing the monitor does can fail or hold up the app's call:

- writes go to a queue that runs on a coroutine scope of the monitor's own, in the order they
  happened;
- any failure of the monitor (the database, a parser, the bridge) goes to `onInternalError` and is
  dropped;
- an ordinary body is kept in memory by Ktor, so the monitor reads it without taking it from the
  app; a streamed body is passed through to the app while a copy is kept;
- server-sent events are copied inside the engine, where Ktor's SSE plugin takes the body, so the
  plugin still gets every event.

A call deleted while it is still running does not come back when its response arrives.

## History

The history is a Room database in the app's cache directory. On iOS it uses the sqlite3 the app
already links (the system one, or SQLCipher when the app links that), never a copy of its own.

Expired calls are removed when the monitor is created and as new calls come in, by `retention` and
`maxCalls`.

## The iOS bridge

Kotlin types reach Swift only through the app's own framework, whose name the Swift package cannot
know in advance. So the package talks to the monitor through a protocol of its own,
`KtorMonitorUIBridge`, made of strings and closures only:

```swift
public protocol KtorMonitorUIBridge: AnyObject {
    var isNotificationEnabled: Bool { get }
    func openList(onState: @escaping (String) -> Void, onEffect: @escaping (String) -> Void) -> String
    func openCall(callId: String, onState: @escaping (String) -> Void, onEffect: @escaping (String) -> Void) -> String
    func observeNotification(onUpdate: @escaping (String) -> Void) -> String
    func send(sessionId: String, event: String)
    func close(sessionId: String)
    func clear()
}
```

States, effects and events cross it as JSON. The Kotlin class `KtorMonitorBridge` has exactly
these members, which is why one line connects the two:

```swift
extension KtorMonitorBridge: @retroactive KtorMonitorUIBridge {}
```

The JSON contract is pinned by fixtures in the repository: the Kotlin tests write them and the Swift
tests read them, so a change on one side that the other does not follow fails the build. This is
also why the Swift package and the Kotlin artifacts must have the same version.

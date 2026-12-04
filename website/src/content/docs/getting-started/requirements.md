---
title: Requirements
description: Kotlin, Ktor, Android and iOS versions Ktor Monitor needs.
sidebar:
  order: 3
---

| | |
|---|---|
| Kotlin | 2.3 or later |
| Ktor | 3.6 or later (which itself needs Kotlin 2.3) |
| Android | minSdk 24 |
| Android UI | Compose foundation 1.8, activity-compose 1.10, core 1.13 and lifecycle 2.8 or later |
| iOS | 16 or later |
| iOS targets | `iosArm64` (devices) and `iosSimulatorArm64` (Apple silicon simulators) |
| Xcode | 16 for `@retroactive`; drop the keyword on older versions |

Intel simulators (`iosX64`) are not supported.

## Artifacts

| Artifact | Where | What |
|---|---|---|
| `uz.jahonov:ktor-monitor:{{version}}` | Maven Central | The Kotlin Multiplatform core: capture, history, exports |
| `uz.jahonov:ktor-monitor-ui:{{version}}` | Maven Central | The Android screens, notification and shake |
| `KtorMonitorUI` | Swift package at `https://github.com/JahonovAsilbek/Ktor-Monitor`, version `{{version}}` | The iOS screens, notification and shake |

Use the same version for all three: the Swift package and the Kotlin core talk through a contract
that changes with them.

The Maven group is `uz.jahonov`. Another library with a similar name exists
(`ro.cosminmihu.ktor:ktor-monitor`); the two are unrelated.

## What it brings into your app

No Material, no DI framework, no logging library. On Android the screens are built on Compose
foundation, with a theme of their own that yours never leaks into; on iOS they are SwiftUI.

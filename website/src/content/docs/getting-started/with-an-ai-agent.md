---
title: With an AI agent
description: Let a coding agent add Ktor Monitor to your project.
sidebar:
  order: 0
---

Copy this into Claude Code, Cursor, Copilot or any coding agent that can read a URL:

```text
Add Ktor Monitor to this project, for debug builds only. Follow the instructions at
https://raw.githubusercontent.com/JahonovAsilbek/Ktor-Monitor/master/llms.txt
```

The agent reads [`llms.txt`](https://github.com/JahonovAsilbek/Ktor-Monitor/blob/master/llms.txt),
setup steps written for agents, and applies them to your project:

1. It finds the `HttpClient` your app really uses, and checks Kotlin, Ktor, minSdk and iOS versions
   against the [requirements](../requirements/). If the project is
   below them, it stops and tells you instead of upgrading anything.
2. It works out whether the project is Android only or Kotlin Multiplatform with iOS, and follows
   the matching steps: [Android](../android/) or
   [Kotlin Multiplatform + iOS](../kotlin-multiplatform-ios/).
3. It keeps the monitor out of release builds, attaches it after any retry plugin, and leaves the
   client's plugins and logging as they are.
4. It builds both the debug and the release variant, and tells you how to open the monitor.

Adding the Swift package means editing the Xcode project. If the agent cannot do that reliably, it
asks you to add it in Xcode and goes on with the code.

:::tip
Review the change like any other: the dependencies should be debug-only, and the release variant
should still build without the monitor.
:::

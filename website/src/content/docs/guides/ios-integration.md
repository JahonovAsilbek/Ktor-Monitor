---
title: iOS integration
description: Show the monitor in your own screen, and work with an app's own notification delegate.
sidebar:
  order: 9
---

## The monitor inside your own screen

`KtorMonitorUI.present()` opens the monitor full screen over the app. To show it yourself instead,
in a sheet, a tab or a debug menu, use `KtorMonitorView`:

```swift
#if DEBUG
import KtorMonitorUI

struct DebugMenu: View {
    @State private var showsMonitor = false

    var body: some View {
        Button("Network calls") { showsMonitor = true }
            .sheet(isPresented: $showsMonitor) {
                KtorMonitorView(bridge: Monitor.shared.bridge) {
                    showsMonitor = false
                }
            }
    }
}
#endif
```

`onClose` is called when the monitor's close button is tapped; dismiss the view there.

While a `KtorMonitorView` is on screen, `present()` and a shake do not open a second monitor over it.

The view adapts to the size class: on an iPad or in a wide window, the list and a call show side by
side. Search, filters and the selection are kept through a rotation or a change of split.

## An app with its own notification delegate

The monitor posts its notification through `UNUserNotificationCenter`. When the app sets its own
`UNUserNotificationCenterDelegate`, pass the monitor's notifications to it:

```swift
extension AppDelegate: UNUserNotificationCenterDelegate {
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        #if DEBUG
        if KtorMonitorUI.handleNotificationResponse(response) {
            completionHandler()
            return
        }
        #endif
        // The app's own handling.
        completionHandler()
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        #if DEBUG
        if let options = KtorMonitorUI.presentationOptions(for: notification) {
            completionHandler(options)
            return
        }
        #endif
        // The app's own handling.
        completionHandler([.banner, .sound])
    }
}
```

- `handleNotificationResponse(_:)` returns `true` when the response was a tap on the monitor's
  notification, which it then handles by opening the monitor.
- `presentationOptions(for:)` returns the options for the monitor's notification (in the list only:
  no banner, no sound), or `nil` for any other notification.

Without a delegate of the app's own, there is nothing to do: the monitor handles its notification
itself.

## Opening from a notification at launch

When a tap on the notification launches the app, there is no window yet. `present()` waits until
the app's scene is active, then opens the monitor.

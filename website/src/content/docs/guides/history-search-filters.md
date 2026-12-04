---
title: History, search and filters
description: Find a call in the history.
sidebar:
  order: 7
---

## History

Calls are kept in a database, so they survive restarts of the app, for the
[retention period](../configuration/) (an hour by default) and up to `maxCalls` (1,000 by default).
The database is in the app's cache directory: the system may clear it when the device runs out of
space.

## Search

Search looks in the URL, the method, the status code and the request and response bodies of every
call.

## Errors only

One switch shows only the calls that went wrong: a status outside `1xx`–`3xx`, or no status at all.

## Filters

| Filter | Values |
|---|---|
| Host | the hosts in the history |
| Method | the methods in the history |
| Content type | the response content types in the history, without parameters |
| Status | `1xx`, `2xx`, `3xx`, `4xx`, `5xx`, and *Failed*: a call that ended with no status at all |
| Duration | `< 200 ms`, `200 ms – 1 s`, `1 – 5 s`, `> 5 s` |

Within a filter, a call passes when it matches any of the chosen values; across filters, it has to
pass every filter that has a value chosen.

## Sorting

Newest first (the default), size (smallest or largest first), or duration (fastest or slowest
first). Calls without a size or a duration yet, such as those still in progress, go last.

## Selecting calls

A long press on a row, or *Select* in the list's menu, starts a selection. Selected calls can be
shared in any [export format](../exports/) or deleted. *Clear all* in the menu deletes the whole
history.

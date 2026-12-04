---
title: Exports
description: Copy a call, or share one call or many as a file.
sidebar:
  order: 8
---

## One call

From a call's screen, *Copy or share*:

| Copy | |
|---|---|
| Copy URL | the URL, as recorded |
| Copy as cURL | a `curl` command that repeats the request |
| Copy as wget | a `wget` command that repeats the request |
| Copy as text | the request and the response, as text |

| Share | |
|---|---|
| Share as .txt file | the request and the response, as text |
| Share as .http file | the request, ready to send again from an HTTP client file; the response follows after `###` as `#` comments, so it is never sent |
| Share as Markdown | the call, as a Markdown document |
| Share as HAR | the call, as a HAR file |

## Many calls

[Select calls](../history-search-filters/#selecting-calls) in the list and share them in any of these
formats:

| Format | File | |
|---|---|---|
| JSON | `.json` | the calls as structured data, with the app's name and version |
| Text | `.txt` | requests and responses, as text |
| Markdown | `.md` | a Markdown document |
| cURL | `.sh` | one `curl` command per call |
| wget | `.sh` | one `wget` command per call |
| URL list | `.txt` | one URL per line |
| HAR | `.har` | opens in Chrome DevTools, Charles and Proxyman |

Files are named after the time of the export, such as `ktormonitor-2026-09-30-142501.har`.

In a cURL or wget command, a binary request body is left out and a cut-short one goes in as far as
it was kept; a comment above the command says which, such as
`# body truncated: 250000 of 812000 bytes kept`.

The app named in a HAR's `creator` and a JSON export's `app` is `appName` and `appVersion` from the
[configuration](../configuration/), which default to the app's own.

:::note
Exports contain what the history contains. Anything you
[redact](../redaction/) is already replaced before it is stored, so it is not in an export either.
:::

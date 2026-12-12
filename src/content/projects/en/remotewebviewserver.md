---
title: Remote WebView Server
description: "A fork of a headless browser server that streams web pages as image tiles over WebSocket to small ESP32 displays."
category: open-source
year: 2026
tone: magenta
icon: monitor
tags:
  - esp32
  - chromium
  - fork
repo: https://github.com/micoli/RemoteWebViewServer
order: 30
---

This is a fork of [strange-v/RemoteWebViewServer](https://github.com/strange-v/RemoteWebViewServer), not an original project.

The server renders target pages, such as Home Assistant dashboards, in headless Chromium and streams only the changed parts as JPEG tiles over WebSocket to lightweight clients, such as ESP32 displays running [Remote WebView Client](/projects/remotewebviewclient/). It serves several clients at once, each with its own resolution, orientation and quality settings, and skips work when nobody is watching. Touch events and client-driven navigation are bridged back to the page. It also offers a self-test page, a health endpoint and an option to inject a script, for example an on-screen keyboard.

---
title: Remote WebView Client
description: "A fork of an ESPHome component that shows a remotely rendered web page on an ESP32 display and sends touches back."
category: open-source
year: 2026
tone: magenta
icon: monitor
tags:
  - esp32
  - esphome
  - fork
repo: https://github.com/micoli/RemoteWebViewClient
order: 29
---

This is a fork of [strange-v/RemoteWebViewClient](https://github.com/strange-v/RemoteWebViewClient), not an original project.

The client connects to the Remote WebView Server, which renders pages such as Home Assistant dashboards in a headless browser and streams them as image tiles over WebSocket. The client is an ESPHome external component that uses the display and touchscreen components to draw the tiles and report touch input. The upstream README gives a full configuration for a Guition ESP32-S3-4848S040 panel.

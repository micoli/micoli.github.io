---
title: Pill Dispenser
description: "An automatic pill dispenser built on an ESP32-S3: eight rotary silos, an LVGL touchscreen and a React web app for remote management."
category: open-source
year: 2026
tone: magenta
icon: pill
tags:
  - esp32
  - esphome
  - react
  - hardware
repo: https://github.com/micoli/pill-dispenser
order: 15
---

Pill Dispenser is an automatic pill dispenser driven by an ESP32-S3. It has eight rotary silos and a touchscreen interface built with LVGL.

The firmware is an ESPHome configuration of 14 packages and 27 modular YAML files, with custom C++ headers and a driver for the external CST328 touchscreen. Data is kept in the chip's non-volatile storage and exposed through a REST API on port 80. A React 18 web app, built with Vite as a PWA, manages the device remotely.

The repository documents the hardware, the data model, the five LVGL pages, the REST API, the web app and the YAML packages in separate pages, and includes photos of the assembled box.

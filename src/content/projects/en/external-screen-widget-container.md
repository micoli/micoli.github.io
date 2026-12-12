---
title: Cover Widget Container
description: "An Android app that hosts home-screen widgets and draws them, live and interactive, on the cover screen of a Samsung Galaxy Z Flip."
category: open-source
year: 2026
tone: emerald
icon: smartphone
tags:
  - android
  - kotlin
  - samsung
repo: https://github.com/micoli/external-screen-widget-container
order: 13
---

Cover Widget Container hosts home-screen widgets and displays them on the cover screen of a Samsung Galaxy Z Flip, where clicks, checkboxes and lists keep working.

It declares 20 empty "Container" widgets for the cover launcher. An accessibility service finds each container placed on the cover screen and draws the hosted widgets in an overlay on top of it. Widgets are hosted by an `AppWidgetHost` inside the app, and a container with several pages gets a page bar. The main-screen app manages the widget library and the content of each container.

It needs Android 14 or later and the accessibility service enabled. Because the overlay follows the current Samsung cover launcher, a One UI update can break it. Builds are made with Gradle and installed with `adb`; a Makefile wraps these steps.

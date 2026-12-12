---
title: Pan Tilt Camera for Home Assistant
description: "A Home Assistant custom integration to control the pan and tilt of an IPC360 camera, installable through HACS."
category: open-source
year: 2026
tone: emerald
icon: camera
tags:
  - home-assistant
  - python
  - camera
repo: https://github.com/micoli/ha-camera-ptz
order: 14
---

This Home Assistant custom component adds pan and tilt control for an IPC360 camera.

It installs through HACS as a custom repository, or by copying the `pan_tilt_camera` folder into `custom_components/`. The camera needs a session token, and the repository includes a `get_token.py` script that reads it from the camera's traffic while you move the camera in the IPC360 app. It restores the network's ARP tables afterwards.

Development happens in a devcontainer, with `make` commands described in the repository.

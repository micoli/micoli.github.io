---
title: Lanfarer
description: "A self-hosted web interface to manage a home router and several Wi-Fi access points. Runs as a Docker container or a Home Assistant add-on."
category: open-source
year: 2026
tone: violet
icon: network
tags:
  - networking
  - react
  - typescript
  - home-assistant
repo: https://github.com/micoli/lanfarer
order: 12
---

Lanfarer is a self-hosted web interface for a router and several Wi-Fi access points on a local network. It supports Cudy, KuWFi and Apple AirPort devices next to a Bbox gateway, and ships as a standalone Docker image or as a Home Assistant add-on.

- **Dashboard** with live WAN bandwidth, uptime and router information in configurable widgets.
- **Bandwidth graphs** for every router, discovered from the configuration.
- **Connected hosts** with MAC vendor lookup, and Wi-Fi settings and stations per access point.
- **3D network map** of access points and their clients, drawn with Three.js.
- **DHCP** reservations and custom options, plus an active subnet scanner (ping, TCP, ARP, mDNS, port probes).

A Node.js server proxies the routers and handles their authentication. Each router backend is a plugin found automatically under `plugins/`, and the React front end picks up plugin views at build time. The menu is defined in `config.yaml`.

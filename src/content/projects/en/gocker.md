---
title: Gocker
description: "A terminal UI for local Docker, inspired by K9s: logs, inspection, shells, sorting and docker-compose control."
category: open-source
year: 2022
tone: emerald
icon: container
tags:
  - docker
  - python
  - tui
repo: https://github.com/micoli/gocker
order: 17
---

Gocker, short for "GUI on Docker", is a terminal UI for local Docker instances, largely inspired by [K9s](https://k9scli.io/).

From one screen you can:

- view the logs of a container, or all logs together;
- inspect a container;
- sort containers by name, CPU or memory usage;
- kill a container or open a shell in it;
- start and stop docker-compose services;
- interact with a supervisord instance running inside a container.

The interface is built in Python with urwid, and a key list is available with `?` or `gocker --action shortcut-list`. A recorded demo is available on asciinema.

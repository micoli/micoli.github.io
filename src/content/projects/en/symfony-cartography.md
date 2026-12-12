---
title: Symfony Cartography
description: "A Symfony development bundle that analyses your code statically and draws a map of all possible method calls to and from a class method."
category: open-source
year: 2023
tone: emerald
icon: map
tags:
  - php
  - symfony
  - static-analysis
repo: https://github.com/micoli/symfony-cartography
order: 20
---

Symfony Cartography is a bundle for development and test environments that analyses a project's code base: its classes, a categorisation of them, and the calls from one service or class to another.

From that analysis it draws a map of every possible call from and to a given `class::method`. The map comes from static analysis, so it shows all possible calls, not the ones made during a particular execution.

It installs with Composer as a dev dependency, is served under a `/_cartography` route and is configured in `config/packages/symfony_cartography.yaml`. Filters include or exclude classes and method calls by namespace, and message-bus dispatchers can be declared so calls routed through Messenger buses appear on the map. It needs PHP 8.1 and the PDO SQLite extension.

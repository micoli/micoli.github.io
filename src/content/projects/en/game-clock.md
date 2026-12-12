---
title: Game Clock
description: "An ESP32 clock on an LED matrix that also plays Pong and a brick-breaker game."
category: open-source
year: 2022
tone: magenta
icon: clock
tags:
  - esp32
  - arduino
  - c++
  - hardware
repo: https://github.com/micoli/game-clock
order: 22
---

Game Clock is an Arduino sketch for an ESP32 that shows the time on an LED matrix and doubles as a small game console with Pong and a block breaker.

The repository has no README, so this description comes from the code. The display is an Adafruit HT1632 LED matrix drawn with a 3x5 digit font. The time comes from an NTP server with a Central European timezone, and the sketch has a timezone clock class and a clock display class. The games are separate classes for Pong and for bricks, with a ball, a bat and bricks. A small web server answers on port 80 with the current game state and accepts over-the-air updates, and the code also declares pins for a relay, a DHT11 temperature sensor and a light sensor.

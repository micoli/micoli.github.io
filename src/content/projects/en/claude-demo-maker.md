---
title: Claude Demo Maker
description: "Two Claude Code skills that produce demo videos: record a web walkthrough with Playwright, or make Blender avatars speak a script."
category: open-source
year: 2026
tone: violet
icon: clapperboard
tags:
  - claude-code
  - video
  - playwright
  - blender
repo: https://github.com/micoli/claude-demo-maker
order: 10
---

Claude Demo Maker is a set of two Claude Code skills for producing demonstration videos.

`/demo-maker` records a web walkthrough with Playwright and overlays a dialogue of one to four speakers. `/avatar-narrator` makes Blender avatars talk from a text or a recording. The repository holds the scripts and 30 reusable avatars.

Rendering relies on Node.js, Python, Blender (Eevee), FFmpeg, Docker for Kokoro text-to-speech, and Rhubarb Lip Sync for the mouth movements. The skills live under `.claude/skills/`, so Claude Code discovers them when launched from the repository root, and they can be copied into another project.

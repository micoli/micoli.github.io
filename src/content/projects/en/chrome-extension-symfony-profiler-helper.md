---
title: Symfony Profiler Helper
description: "A Chrome extension that lists the HTTP calls of a Symfony app with their details, a cURL copy button and links to the profiler."
category: open-source
year: 2023
tone: magenta
icon: puzzle
tags:
  - chrome-extension
  - symfony
  - react
  - typescript
repo: https://github.com/micoli/chrome-extension-symfony-profiler-helper
order: 19
---

This Chrome extension helps Symfony developers by listing the HTTP calls an application makes and giving direct access to their details.

- Copy a request to the clipboard as a cURL command with one button.
- Read the request body and payload, and the request and response headers.
- Follow a link to the request's profiler page.

It is built on Manifest V3 with React 18, TypeScript, Vite and Sass, from a Chrome extension boilerplate. To use it, build the project and load the `dist` folder as an unpacked extension.

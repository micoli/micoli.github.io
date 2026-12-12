---
title: Transport DX
description: "A local SMTP server with a web interface to read the emails an application sends, built with Symfony, ReactPHP and React."
category: open-source
year: 2021
tone: magenta
icon: mail
tags:
  - php
  - symfony
  - reactphp
  - react
repo: https://github.com/micoli/transport-dx
order: 24
---

Transport DX combines Symfony 5, ReactPHP and an SMTP server to catch emails during development. It is inspired by `smalot/smtp-server` and by MailDev.

A React interface, started from the Devias material dashboard kit, shows the received messages. The code includes GraphQL queries to list messages and groups, mark messages as read and delete them, and a WebSocket connection pool. A Docker setup with nginx and PHP-FPM, a Makefile and a CI workflow are included.

The SMTP side is built on [react-php-smtp-server](/projects/react-php-smtp-server/).

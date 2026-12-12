---
title: ReactPHP SMTP Server
description: "An SMTP server library for PHP built on ReactPHP, with LOGIN, PLAIN and CRAM-MD5 authentication."
category: open-source
year: 2021
tone: violet
icon: mail
tags:
  - php
  - reactphp
  - smtp
repo: https://github.com/micoli/react-php-smtp-server
order: 25
---

This library implements an SMTP server in PHP on top of ReactPHP's event loop.

The repository has almost no README, so this description comes from the code. It has one class per SMTP command (EHLO, AUTH, MAIL FROM, RCPT TO, DATA, RSET, QUIT) and events for each step of a connection, such as authentication accepted or refused and state changes. Authentication supports the LOGIN, PLAIN and CRAM-MD5 methods behind an identity validator interface. It comes with PHPUnit tests, a Docker setup and a CI workflow.

It is the base of [Transport DX](/projects/transport-dx/).

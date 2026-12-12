---
title: FRP SSL Proxy
description: "A plugin for Fast Reverse Proxy that obtains Let's Encrypt certificates and exposes tunnels over HTTPS."
category: open-source
year: 2021
tone: emerald
icon: shield-check
tags:
  - frp
  - nodejs
  - docker
  - reverse-proxy
repo: https://github.com/micoli/frp-ssl-proxy
order: 26
---

FRP SSL Proxy is a plugin for [Fast Reverse Proxy](https://github.com/fatedier/frp). It listens for new tunnel connections from FRP clients, gets a certificate for each from Let's Encrypt and exposes the tunnel on a secure URL.

A local store remembers previous client hosts and their certificates. It is built on the RedBird Node.js reverse proxy and inspired by ACMEProxy.

It is configured through environment variables: the Let's Encrypt email and production flag, the HTTP and HTTPS ports, the main tunnel domain, the internal FRP server and the plugin API port. The `example` folder has a `docker-compose.yml` for the tunnel server and an `frp.ini` for the client.

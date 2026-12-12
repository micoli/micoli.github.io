---
title: k8s-clean
description: "A Symfony experiment in clean architecture, with a ball component, a Helm chart and Kubernetes notes from a football demo."
category: open-source
year: 2019
tone: violet
icon: boxes
tags:
  - php
  - symfony
  - kubernetes
  - clean-architecture
repo: https://github.com/micoli/k8s-clean
order: 27
---

k8s-clean is a PHP and Symfony project that explores clean architecture on Kubernetes.

The README is only a list of working notes, so this description comes from the code. The source is split into a `Core` with domain components, ports and a shared kernel, an `Infrastructure` layer with HTTP clients, persistence, a template engine and a UUID generator, and a `Presentation` layer with web and console entry points. The only component is a `Ball`. The project has a Dockerfile, a Helm chart, a GitLab CI file and a Makefile, and the notes mention deptrac for checking layer dependencies and a football stadium demo spread over several services.

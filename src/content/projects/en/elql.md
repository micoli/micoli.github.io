---
title: Elql
description: "A PHP flat-file database manager: each model is read from and saved to a YAML or JSON file, queried with expression-language strings."
category: open-source
year: 2023
tone: violet
icon: database
tags:
  - php
  - symfony
  - yaml
  - json
url: https://packagist.org/packages/micoli/elql
urlLabel: View on Packagist
repo: https://github.com/micoli/Elql
order: 18
---

Elql is a PHP library that treats files as a small database. Each model type is persisted in its own YAML or JSON file inside a directory.

It builds on `symfony/serializer`, so any model the serializer can handle works, and on `symfony/expression-language`: constraints for selecting, updating and deleting records are written as expression strings, where a `record` object represents the record being evaluated.

Records are loaded into memory before each operation if they are not already. The library requires PHP 8.0 or later, installs with Composer, follows semver and is still in an early stage.

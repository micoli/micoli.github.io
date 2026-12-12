---
title: Multitude
description: "A PHP collection library with mutable and immutable sets and maps, designed with fluent methods."
category: open-source
year: 2023
tone: violet
icon: layers
tags:
  - php
  - library
url: https://packagist.org/packages/micoli/multitude
urlLabel: View on Packagist
repo: https://github.com/micoli/multitude
order: 21
---

Multitude is a collection library for PHP with two kinds of collection:

- **Sets** (`MutableSet` and `ImmutableSet`): sequences of unique values of any type.
- **Maps** (`MutableMap` and `ImmutableMap`): key-value pairs with unique keys, where keys and values can be of any type.

On the immutable classes, a method that changes the content returns a new instance; on the mutable ones, the same methods change the collection in place. Methods are as fluent as possible. The library is a complete rewrite based on ideas from a library by Benjamin Morel.

It requires PHP 8.0 or later, installs with Composer, follows semver and is still in an early stage.

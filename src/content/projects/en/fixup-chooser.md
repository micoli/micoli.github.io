---
title: Fixup Chooser
description: "A Python terminal tool that picks the git commit to fix up from your staged files."
category: open-source
year: 2022
tone: emerald
icon: git-branch
tags:
  - git
  - python
  - tui
repo: https://github.com/micoli/fixup-chooser
order: 23
---

Fixup Chooser selects the git commit to fix up from the files you have staged. It is inspired by `git-fixup`.

Run `fixupChooser` with staged changes and it shows, in an ncurses-style terminal interface, the commits that touched those files: the date and short hash, the committer, the message and the staged files concerned, next to the full commit. You pick the target commit from there.

It installs with `pip` from the repository. Its ideas were later carried on by [gatomic](/projects/gatomic/).

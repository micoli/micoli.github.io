---
title: gatomic
description: "A terminal UI in Rust to build atomic, linear git history: stage exact hunks or lines and attach them to the right past commit as fixups."
category: open-source
year: 2026
tone: emerald
icon: git-branch
tags:
  - git
  - rust
  - tui
repo: https://github.com/micoli/gatomic
order: 11
---

`gatomic` is a terminal UI that helps keep git history atomic and linear. It commits exactly the hunks, or even individual lines, you choose from your working tree, then attaches them to the right earlier commit, without leaving the interface.

It is the successor of `fixup-helper`, which found the commit to fix up but handed hunk selection to `git add -p`. gatomic does that selection itself.

- **Four panes:** files, hunks and lines, recent commits, and the `git show` of the selected commit.
- **Evident matches:** when exactly one listed commit touched a modified file, it is marked as the obvious fixup target. A triage screen lists these matches and creates one `git commit --fixup` per target in a single step.
- **Guided review:** accept, reject or split hunks in the style of `git add -p`; selections are staged immediately.
- **Mouse support** and an interface available in English and French.

It runs on the commits unique to the current branch by default, or on the last `-n` commits, or on a range from a given ref.

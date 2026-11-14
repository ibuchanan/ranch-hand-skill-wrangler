---
okf_version: "0.2.0"
type: Tool Reference
title: "CSpell command-line reference"
description: >-
  Command and option summary for the CSpell CLI, used to guide README spelling checks.
sources:
  - id: cspell-cli
    resource: "https://github.com/streetsidesoftware/cspell"
    title: "CSpell CLI help output"
generated:
  by: agent:rovo
  at: "2026-11-14"
---

# CSpell command-line reference

Usage: cspell [options] [command]

Spelling Checker for Code

Options:
-V, --version output the version number
-h, --help display help for command

Commands:
lint [options] [globs...] Check spelling
trace [options] [words...] Trace words -- Search for words in the
configuration and dictionaries.
check [options] <files...> Spell check file(s) and display the
result. The full file is displayed in
color.
suggestions|sug [options] [words...] Spelling Suggestions for words.
init [options] Initialize a CSpell configuration file.
link Link dictionaries and other settings to
the cspell global config.
dictionaries [options] List dictionaries
help [command] display help for command

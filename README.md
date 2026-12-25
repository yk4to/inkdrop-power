# Inkdrop Power Plugin

> Inkdrop plugin that turns on power mode

![version](https://inkdrop-plugin-badge.vercel.app/api/version/power) ![downloads](https://inkdrop-plugin-badge.vercel.app/api/downloads/power) ![license](https://img.shields.io/github/license/yk4to/inkdrop-power?style=plastic)

![demo](./demo.gif)

_Recorded in a CodeMirror 6 editor outside Inkdrop, with shake turned on. Colors follow your theme._

Particles fly from the cursor as you type, and the editor can shake too.

It is built on [codemirror-power-mode](https://github.com/yk4to/codemirror-power-mode). The effects originally come from [chinchang/code-blast-codemirror](https://github.com/chinchang/code-blast-codemirror).

## Install

```shell
ipm install power
```

Requires Inkdrop v6.5.0 or later.

## Settings

Preferences -> Plugins -> power -> Settings

| Title     | Default | Description                                                                     |
| --------- | ------- | ------------------------------------------------------------------------------- |
| Effect    | `spark` | `spark` throws small squares upwards, `float` scatters shrinking bubbles.       |
| Particles | `10`    | Maximum number of particles per keystroke, up to 100. Set `0` to turn them off. |
| Shake     | `0`     | Shake distance in pixels, up to 50. Set `0` to turn it off.                     |

Nothing moves if your system is set to reduce motion.

## Changelog

### 2.0.0

- Support Inkdrop v6 and require v6.5.0 or later
- Rewrite with [codemirror-power-mode](https://github.com/yk4to/codemirror-power-mode)
- Replace the settings: choose the effect by name, and set the amount of particles and shake
- Apply setting changes right away
- Fix the plugin needing a reload after being turned off

### 1.0.1

- Fixed a bug that tried to getComputedStyle from a non-existent node.

### 1.0.0 - First Release

- Every feature added
- Every bug fixed

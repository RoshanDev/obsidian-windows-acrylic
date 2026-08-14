# Obsidian Windows Acrylic

A small desktop-only Obsidian plugin and a set of sanitized presets for a dark,
native Windows 11 Acrylic workspace.

The plugin asks Electron to apply the native `acrylic` background material. The
included CSS then adds a dark neutral tint, readable text, translucent panels,
subtle borders, and restrained amber accents.

![Sanitized Obsidian Windows Acrylic preview](assets/obsidian-windows-acrylic-preview.png)

> Sanitized illustrative preview based on the working configuration. It contains
> no vault content, usernames, local paths, dates, or machine-specific data.

## What is included

- `plugin/`: the local Obsidian plugin (`main.js`, `manifest.json`, and `styles.css`)
- `examples/appearance.example.json`: the relevant Obsidian appearance keys
- `examples/style-settings.example.json`: settings for the Transparent theme
- `assets/obsidian-windows-acrylic-preview.png`: metadata-clean public preview

No vault notes, local paths, installed-plugin inventory, runtime status, or
machine-specific font configuration are included.

## Requirements

- Windows 11 22H2 or newer
- Obsidian desktop
- [Transparent theme](https://github.com/Oczko24/Obsidian-transparent)
- [Style Settings plugin](https://github.com/community-archive/obsidian-style-settings)

The bridge uses Obsidian's Electron window wrapper. This is an internal surface,
so a future Obsidian/Electron update may require an adjustment.

## Install

1. Install and enable the Transparent theme and Style Settings plugin.
2. Copy the contents of `plugin/` into:

   ```text
   <your-vault>/.obsidian/plugins/windows-acrylic-bridge/
   ```

3. In Obsidian, open **Settings → Community plugins** and enable
   **Windows Acrylic Bridge**.
4. Select the dark color scheme and the Transparent theme.
5. Merge the relevant keys from `examples/appearance.example.json` and
   `examples/style-settings.example.json` into your existing configuration.
   Do not replace unrelated settings.
6. Save the current note, open the command palette, and run
   **Reload Obsidian (without saving current edits)**.

`Ctrl+R` does not trigger an effective reload in every Obsidian build. The
command-palette reload is more reliable, but save your note first.

## Verify

After the plugin loads, Obsidian creates `data.json` in the plugin directory.
Its `status` should be `active` and `material` should be `acrylic`.

Possible statuses:

- `active`: native Acrylic was applied
- `api-unavailable`: the current platform or Electron wrapper does not expose the API
- `error`: applying the material failed; inspect the stored error message

`data.json` is runtime-only and intentionally ignored by Git.

## Tune the look

The main visual controls are in `plugin/styles.css`:

- `.app-container::after`: global dark-glass tint
- `.workspace-split.mod-root .workspace-leaf-content`: editor surface opacity
- side-dock rules: navigation and backlinks opacity
- text variables under `.theme-dark`: contrast and accent colors

Lower alpha values reveal more of the desktop; higher values improve contrast.
The effect is visually strongest in a floating window because Windows restores
the rounded frame and visible desktop border.

## Disable or remove

Disable **Windows Acrylic Bridge** in Community plugins. Its unload hook removes
the CSS classes and asks Electron to restore the background material to `none`.
The repository does not modify notes or vault content.

## Credits

This repository does not redistribute third-party theme or plugin source code.
Install the Transparent theme and Style Settings plugin from their respective
upstream projects.

## License

MIT

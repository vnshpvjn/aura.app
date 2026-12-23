# AURA Screenshots Folder

Drop real PNG screenshots into this directory using the naming convention below. The website automatically loads matching PNG files and falls back to built-in UI preview cards when a file is missing—so you never see broken image icons.

## Naming Pattern

`{screen}-{version}-{device}.png`

- **Screens:** `home`, `plan`, `manage`, `medicine`, `grocery`, `insights`
- **Versions:** `latest`, `mobile-refresh`, `desktop-split`
- **Devices:** `mobile`, `tablet`, `desktop`

### Quick Examples
- `home-latest-mobile.png`
- `home-latest-desktop.png`
- `plan-latest-tablet.png`
- `medicine-mobile-refresh-mobile.png`
- `grocery-latest-mobile.png`
- `insights-desktop-split-desktop.png`

> You can also customize the filenames in `docs/app.js` inside the `SITE_CONFIG` and `SCREENSHOT_SETS` sections.

# FlatPark Install Button

A small browser extension for [FlatPark](https://flatpark.org). It makes the
**Install** button on an app page open the app in your default software manager
(GNOME Software, KDE Discover, …), the same way Flathub's "Install" button does.
The "Copy install command" action moves into the menu next to the button.

Works in Firefox and in Chromium-based browsers (Chrome, Brave, Edge, …).

## What it does

On FlatPark, the Install button copies a `flatpak install …` command to the
clipboard by default. With this extension:

| Action | Before | After |
| --- | --- | --- |
| Click **Install** | Copies `flatpak install …` | Opens `flatpak+https://dl.flatpark.org/<app-id>.flatpakref` in your software manager |
| Open the menu next to it | Download `.flatpakref` | Download `.flatpakref`, **Copy install command** |

The browser passes the `flatpak+https://` link to whichever application handles
the `x-scheme-handler/flatpak+https` MIME type. On most desktops that is the
software center. The first time, the browser may ask whether to open the link
with that application.

## Install

- **Firefox:** [addons.mozilla.org](https://addons.mozilla.org/firefox/addon/flatpark-install-button/) *(pending review)*
- **Chrome / Brave / Edge:** [Chrome Web Store](https://chromewebstore.google.com/detail/flatpark-install-button/bkchogpeedgcnpegbadlakjehmkcdapg)

### Install from source

Firefox:

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and choose `src/manifest.json`.

Chrome, Brave, Edge:

1. Open `chrome://extensions` (or `brave://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and choose the `src/` folder.

## Permissions and privacy

The extension asks for no permissions. It runs a content script only on
`flatpark.org` pages, collects no data and makes no network requests of its own.
See [PRIVACY.md](PRIVACY.md).

## Repository layout

```
src/             The extension itself (load this folder unpacked)
  manifest.json
  content.js
  icons/
scripts/build.sh Builds store packages into dist/
store/           Store listing text and screenshots
PRIVACY.md       Privacy policy (linked from the store listings)
```

## Building packages

```sh
./scripts/build.sh
```

This writes to `dist/`:

- `flatpark-install-button-<version>-chrome.zip`: for the Chrome Web Store. The
  Firefox-only `browser_specific_settings` key is removed.
- `flatpark-install-button-<version>-firefox.zip`: for addons.mozilla.org.
- `flatpark-install-button-<version>-source.zip`: a source archive of `HEAD`.

To release a new version, bump `version` in `src/manifest.json`, run the build,
and upload the zip files to each store.

## How it works

`content.js` finds each install widget (`[data-install]`) on the page and:

1. Sets the main button to open `flatpak+` + the `.flatpakref` URL from the
   site's own download link. If there is no such link, it builds the URL from
   the app ID in the install command.
2. Swaps the button's copy icon for the download icon.
3. Adds a **Copy install command** item to the dropdown menu.

A capture-phase click listener runs before the site's own copy handler. A
`MutationObserver` and the `astro:page-load` event handle content that loads
after the page does.

## License

[MIT](LICENSE)

FlatPark is not affiliated with this extension.

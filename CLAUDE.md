# FlatPark Install Button

## Layout & build
- `src/` is the extension itself (load unpacked from here); `store/` holds listing text and screenshots.
- `./scripts/build.sh` - writes chrome/firefox/source zips to `dist/` (Chrome zip has `browser_specific_settings` stripped).
- Release flow: use the `/release-browser-extension` skill.

## Manifest rules (stores reject otherwise)
- `description` ≤ 132 chars (Chrome limit).
- Keep `gecko.id`, `data_collection_permissions: none` and `strict_min_version: 140.0` (AMO needs them).
- No extension permissions by design; don't add any.

## Scope (owner's decision)
- Keep it minimal: FlatPark only, no options page, no Flathub support.
- Collections and Wine-dependent apps are a known limitation; don't add handling for them.
- If flatpark.org adopts the layout from flatpark/flatpark#1581, the extension gets removed from the stores.

## Testing
- No test suite. To check a change: open a flatpark.org app page (e.g. `/apps/org.gnome.Software/`) and inject `src/content.js` with the browser's `javascript_tool`.
- Site hooks it depends on: `[data-install]`, `[data-install-copy]`, `[data-install-menu]`, `[data-install-toggle]`.

## Stores
- AMO slug `flatpark-install-button`; Chrome Web Store ID `bkchogpeedgcnpegbadlakjehmkcdapg`.
- Chrome Web Store pages can't be automated by browser extensions; the owner uploads there by hand.

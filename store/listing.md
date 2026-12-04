# Store listing text

Copy these into the Chrome Web Store and addons.mozilla.org forms.

## Name

FlatPark Install Button

## Summary (Chrome: max 132 characters; AMO: max 250)

Makes FlatPark's Install button open apps in your software manager and moves "Copy install command" into the menu next to it.

## Description

On FlatPark (flatpark.org), the Install button copies a "flatpak install" command to your clipboard. This extension makes it work like Flathub's Install button instead: one click opens the app in your default software manager, such as GNOME Software or KDE Discover.

What changes on an app page:
• Install opens the app's .flatpakref in your software manager through a flatpak+https:// link.
• The menu next to the button gets a "Copy install command" item, so the terminal command is still one click away.

The first time, your browser may ask which application should open flatpak+https links. Pick your software center.

Privacy: the extension asks for no permissions, runs only on flatpark.org, and collects no data.

Source code: https://github.com/erenseymen/flatpark-install-button

This extension is not affiliated with FlatPark.

## Category

- Chrome: Tools (Productivity → Tools)
- AMO: Other

## Single purpose (Chrome)

Changes the Install button on flatpark.org app pages to open the app in the system's software manager, and adds a "Copy install command" item to its menu.

## Permission justifications (Chrome)

- Host access to flatpark.org (content script): needed to change the Install button on flatpark.org pages. No other sites.
- Remote code: No. All code is in the package.

## Data usage (Chrome)

Collects no user data. Certify all three statements (not sold, not used for unrelated purposes, not used for creditworthiness).

## Links

- Homepage: https://github.com/erenseymen/flatpark-install-button
- Support: https://github.com/erenseymen/flatpark-install-button/issues
- Privacy policy: https://github.com/erenseymen/flatpark-install-button/blob/main/PRIVACY.md

## License (AMO)

MIT License

## Notes for reviewers (AMO)

No build step and no minified code. The package is the src/ folder of the repository zipped as-is.
To test: open any app page on https://flatpark.org, click Install (it opens a flatpak+https:// link), and open the menu next to it to find "Copy install command".

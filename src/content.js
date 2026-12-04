// FlatPark Install Button
// Install button: opens flatpak+https://dl.flatpark.org/<app-id>.flatpakref, the same
// approach as Flathub's "Open in software manager". The browser hands the link to the
// default handler for x-scheme-handler/flatpak+https (usually the software center).
// "flatpak install ..." command copying: moved into the menu next to the button.

(() => {
  "use strict";

  const DONE = "fpgsEnhanced";

  function flatpakrefUrl(root, copyCmd) {
    const link = root.querySelector('[data-install-menu] a[href$=".flatpakref"]');
    if (link) return new URL(link.getAttribute("href"), location.href).href;
    // Fallback: the last word of the install command is the app id
    const appId = (copyCmd || "").trim().split(/\s+/).pop();
    return appId ? `https://dl.flatpark.org/${appId}.flatpakref` : null;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  function closeMenu(root) {
    const menu = root.querySelector("[data-install-menu]");
    const toggle = root.querySelector("[data-install-toggle]");
    if (menu) menu.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function enhance(root) {
    if (root.dataset[DONE]) return;
    const btn = root.querySelector("[data-install-copy]");
    const menu = root.querySelector("[data-install-menu]");
    if (!btn || !menu) return;

    const cmd = btn.getAttribute("data-install-copy");
    const refUrl = flatpakrefUrl(root, cmd);
    if (!refUrl) return;
    root.dataset[DONE] = "1";

    const openUrl = "flatpak+" + refUrl; // flatpak+https://dl.flatpark.org/<id>.flatpakref

    // --- Main button: open in the software manager ---
    btn.title = "Open in software manager";
    btn.dataset.fpgsOpen = openUrl;
    const downloadSvg = menu.querySelector("a svg");
    const btnSvg = btn.querySelector("svg");
    if (downloadSvg && btnSvg) {
      const icon = downloadSvg.cloneNode(true);
      icon.setAttribute("class", btnSvg.getAttribute("class") || "h-4 w-4");
      btnSvg.replaceWith(icon);
    }

    // --- "Copy install command" menu item ---
    const template = menu.querySelector("a");
    const item = document.createElement("button");
    item.type = "button";
    item.dataset.fpgsCopy = cmd;
    item.className = (template && template.className) || "flex items-start gap-3 px-4 py-3";
    item.classList.add("w-full", "text-left", "cursor-pointer");
    item.style.borderTop = "1px solid var(--color-line, rgba(127,127,127,.25))";

    if (btnSvg) {
      const copyIcon = btnSvg.cloneNode(true);
      copyIcon.setAttribute("class", "mt-0.5 h-4 w-4 text-muted shrink-0");
      item.appendChild(copyIcon);
    }
    const textWrap = document.createElement("span");
    textWrap.className = "min-w-0";
    const title = document.createElement("span");
    title.className = "block text-sm font-semibold text-ink";
    title.textContent = "Copy install command";
    const sub = document.createElement("span");
    sub.className = "block text-xs text-muted font-mono truncate";
    sub.textContent = cmd;
    textWrap.append(title, sub);
    item.appendChild(textWrap);
    menu.appendChild(item);

    item.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const ok = await copyText(cmd);
      title.textContent = ok ? "Copied!" : "Copy failed";
      setTimeout(() => {
        title.textContent = "Copy install command";
        closeMenu(root);
      }, 1200);
    });
  }

  // Capture phase, so this runs before the site's own copy handler.
  window.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest && e.target.closest("[data-fpgs-open]");
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = btn.dataset.fpgsOpen;
    },
    true
  );

  const scan = () => document.querySelectorAll("[data-install]").forEach(enhance);
  scan();
  // For Astro view transitions / dynamically added content
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("astro:page-load", scan);
})();

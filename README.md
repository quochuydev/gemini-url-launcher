# Gemini URL Launcher

Send a prompt to [Google Gemini](https://gemini.google.com/app) straight from a URL.

Just open a link like this and Gemini will answer automatically — no typing, no clicking:

```
https://gemini.google.com/app?q=Explain quantum entanglement in one paragraph
```

Perfect for bookmarks, launchers (Raycast, Alfred, PopClip), browser search shortcuts, and automations.

---

## Install

1. **Download** this repository as a ZIP
   → Click the green **Code** button above → **Download ZIP** → unzip it somewhere you won't delete it.

2. **Open** `chrome://extensions` in Chrome (also works in Edge, Brave, Arc, Opera).

3. **Turn on** **Developer mode** (toggle in the top-right corner).

4. **Click** **Load unpacked** and select the unzipped `gemini-url-launcher` folder.

5. **Done!** You'll see _Gemini URL Launcher_ in your extensions list.

> 💡 Tip: click the puzzle-piece icon in the toolbar and pin the extension so you know it's active.

---

## Try it

### URL format

```
https://gemini.google.com/app?q=<prompt>
```

### Example: longer prompt

```
https://gemini.google.com/app?q=A minimalist Chrome extension icon, 512×512, centered on a transparent background. Design: a stylized URL address bar at the bottom transforming upward into a glowing, multicolor spark — blending Google's signature blue, red, yellow, and green — shaped like the Gemini constellation (two connected stars). Soft gradient, subtle depth, clean geometric shapes, rounded corners, modern flat design with gentle glow. No text, no letters. High contrast, readable at 16×16 pixels. Vector-style, polished, Material You aesthetic.
```

---

## Troubleshooting

**The prompt isn't being sent?**
Gemini occasionally updates its page layout. Check this repo for updates, or open an issue.

**The extension disappeared after restarting Chrome?**
Make sure **Developer mode** is still on at `chrome://extensions`.

---

## Privacy

This extension collects nothing. It runs only on `gemini.google.com` and never sends data anywhere.

## License

MIT

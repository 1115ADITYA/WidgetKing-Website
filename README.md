# WidgetKing Website

[Previously published website](https://widgetking-desktop-studio.reflectivebroth16384.chatgpt.site/)

A browser-based preview of WidgetKing for Windows and macOS. Move the clock, try the stopwatch and focus timer, or compare five colour themes across three wallpapers. The system monitor uses sample readings.

## Animated wallpapers

Open the latest version locally to see the animated sky. The alpine and sunset scenes have drifting clouds and gliding birds. Northern lights adds a moving glow, twinkling stars and an occasional shooting star.

Select **Customize widgets → Animate wallpaper** to turn motion on or off. The page remembers your choice when local storage is available. It respects reduced motion, defaults to still backgrounds with Data Saver and pauses the sky when the tab or the hero is hidden.

## Run locally

Open `dist/index.html` in a browser, or serve the site from the repository root with Python 3.

```sh
python -m http.server 8000 --directory dist --bind 127.0.0.1
```

Then open [localhost](http://127.0.0.1:8000/).

## Offline playground

Open `dist/WidgetKing.html` directly in your browser to use the playground offline. It bundles the scripts, styles, images and fonts into one HTML file.

After editing the website, rebuild the offline file with Node.js.

```sh
node build.cjs
```

## Project files

- `dist/index.html` contains the homepage and interactive preview.
- `dist/style.css` defines the layout, themes and transitions.
- `dist/app.js` handles the widgets, loading screen, scrolling and pointer feedback.
- `dist/*-LICENSE.txt` contains the licences for the bundled fonts.

Publish the contents of `dist/` on a static web server. This repository contains the website and browser demo only. Desktop app code and installers are separate.

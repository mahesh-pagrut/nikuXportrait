# nikuXportrait

An animated ASCII portrait experience that transforms a portrait into a living, interactive canvas.

## Overview

The project converts portrait image data into a grid of ASCII characters and animates the result in the browser. The current rendering includes a timed portrait reveal, a gradual face-centered zoom, flowing hair and ambient effects, and cursor-driven character movement and ripples. The optional Rainbow Effect icon adds reversible contour colour and silhouette particles without changing the generated portrait data.

## Project structure

```text
index.html                  Browser entry point
styles.css                  Full-screen canvas styling
wallpaper.js                Canvas renderer and animation
rainbow-effect.js           Optional per-character colour transitions
portrait-data.js            Generated ASCII portrait cells
tools/
  asset/niku.png             Source portrait image
  build_portrait_data.py     Generates portrait-data.js
```

## Run

Open `index.html` in a modern web browser to view the portrait.

To regenerate `portrait-data.js`, install Python dependencies NumPy and Pillow, then run:

```bash
python tools/build_portrait_data.py
```

## Status

🚧 Under Development

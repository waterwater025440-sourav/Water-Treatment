# Service & Page Image Slots

Drop your photographs into this folder using the filenames below, then add them to each service's `images` array in `../../script.js` to activate its single or multi-photo lightbox gallery:

```js
images: [
  { src: "assets/images/iron-removal-plant.jpg", caption: "Main installation" },
  { src: "assets/images/iron-removal-2.jpg", caption: "Valve & piping view" },
]
```

| Slot | Filename | Recommended Size | Aspect Ratio |
|------|----------|------------------|--------------|
| Hero Banner | `hero-facility.jpg` | 1200 × 900 px | `4:3` |
| About Section | `about-team.jpg` | 1200 × 900 px | `4:3` |
| 01 — Iron Removal Plant | `iron-removal-plant.jpg` | 1200 × 750 px | `16:10` |
| 02 — Commercial Reverse Osmosis | `commercial-ro.jpg` | 1200 × 750 px | `16:10` |
| 03 — Swimming Pool | `swimming-pool.jpg` | 1200 × 750 px | `16:10` |
| 04 — Fountain | `fountain.jpg` | 1200 × 750 px | `16:10` |
| 05 — Effluent Treatment Plant | `effluent-treatment-plant.jpg` | 1200 × 750 px | `16:10` |
| 06 — Sewage Treatment Plant | `sewage-treatment-plant.jpg` | 1200 × 750 px | `16:10` |
| 07 — Demineralised Plant | `demineralised-plant.jpg` | 1200 × 750 px | `16:10` |

## Tips
- `.jpg` or `.webp` formats keep page load times fast.
- Landscape photos matching the aspect ratios above avoid awkward cropping (`object-fit: cover`).
- When you share the images with me, I can wire them into `script.js` and optimize their `alt` text automatically.

// Auto-generated catalog for Tool Kraft
export const CATEGORIES_12 = [
  {
    "id": "all",
    "label": "All",
    "count": 576
  },
  {
    "id": "image",
    "label": "Image",
    "count": 87
  },
  {
    "id": "pdf",
    "label": "PDF",
    "count": 63
  },
  {
    "id": "data",
    "label": "Data",
    "count": 25
  },
  {
    "id": "developer",
    "label": "Developer",
    "count": 101
  },
  {
    "id": "text",
    "label": "Text",
    "count": 61
  },
  {
    "id": "design",
    "label": "Design",
    "count": 38
  },
  {
    "id": "files",
    "label": "File",
    "count": 12
  },
  {
    "id": "utilities",
    "label": "Utilities",
    "count": 85
  },
  {
    "id": "business",
    "label": "Business",
    "count": 24
  },
  {
    "id": "social",
    "label": "Social",
    "count": 17
  },
  {
    "id": "security",
    "label": "Security",
    "count": 21
  },
  {
    "id": "media",
    "label": "Media",
    "count": 42
  }
];

export const CATALOG_551 = [
  {
    "id": "photo-editor",
    "title": "Photo Editor",
    "category": "image",
    "desc": "Crop, adjust, filter, annotate and layer photos.",
    "icon": "IMG",
    "theme": "theme-yellow",
    "btnClass": "btn-yellow",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "screenshot-studio",
    "title": "Screenshot Studio",
    "category": "image",
    "desc": "Frame screenshots with backgrounds, shadows and annotations.",
    "icon": "IMG",
    "theme": "theme-pink",
    "btnClass": "btn-coral",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-compress",
    "title": "Image Compressor",
    "category": "image",
    "desc": "Make images smaller with a live quality preview.",
    "seoTitle": "Image Compressor — Compress JPG, PNG & WebP in Your Browser | TOOL KRAFT",
    "seoDesc": "Shrink JPG, PNG and WebP files with a live quality slider and see the saved percentage before you download. Compression runs entirely in your browser — no uploads, no signup.",
    "seoSections": [
          {
                "h": "How image compression works here",
                "ps": [
                      "Photographs compress well because they tolerate small, invisible losses. This tool re-encodes your image on the spot at the quality you choose: lower quality numbers mean smaller files with more visible artifacts, higher numbers keep detail but save less space. The compressed size is compared with the original before you download anything.",
                      "For the smallest results at good quality, WebP is usually the best pick; JPEG is the safe universal choice that opens anywhere. PNG is lossless, so it keeps every pixel and transparency but compresses far less — for PNG, most of the savings come from the optional max-width downscale rather than the quality slider.",
                      "Need a different format as well as a smaller size? The same workspace covers it, or use the companion [Image Format Converter](t:image-convert) to switch formats without changing quality."
                ]
          }
    ],
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "COMPRESS",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-convert",
    "title": "Image Converter",
    "category": "image",
    "desc": "Convert between PNG, JPEG, WebP and AVIF.",
    "seoTitle": "Image Format Converter — PNG, JPG & WebP Online | TOOL KRAFT",
    "seoDesc": "Convert PNG, JPG, WebP, AVIF, BMP and GIF images to another format in your browser, one file or a whole batch. No uploads — conversion happens on your device.",
    "seoSections": [
          {
                "h": "Which image format should you choose?",
                "ps": [
                      "PNG is lossless and keeps transparency, which makes it right for screenshots, logos, and anything with sharp text or flat colors. JPEG is made for photographs: much smaller files, but it discards detail and always fills transparency with a solid color (you pick which one below). WebP usually beats both for web use — smaller than JPEG at similar quality and it supports transparency.",
                      "A few honest limits: animated GIFs are converted using their first frame, and AVIF or BMP decoding depends on the browser you are using — current versions of Chrome, Edge and Firefox handle them. Conversions run on the HTML5 canvas, so nothing is uploaded and nothing times out on slow connections.",
                      "Converting to a lossy format (JPEG or WebP) at lower quality is effectively compression too — if size is the only goal and you want to stay in the same format, use the [Image Compressor](t:image-compress)."
                ]
          }
    ],
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-resize",
    "title": "Image Resizer",
    "category": "image",
    "desc": "Resize by pixels or percentage with aspect lock.",
    "seoTitle": "Image Resizer — Resize Images Online Without Uploading | TOOL KRAFT",
    "seoDesc": "Resize images by exact pixels or quick percentages with an aspect-ratio lock and live preview. Everything runs in your browser — your photos are never uploaded.",
    "seoSections": [
          {
                "h": "How to resize an image without stretching it",
                "ps": [
                      "Stretching happens when width and height are changed independently. With the aspect lock on, editing the width automatically recalculates the height (or the other way round), so the picture keeps its original proportions. The quick-scale presets (25%, 50%, 75%, 150%, 200%) are the fastest way to hit a relative size.",
                      "Common pixel targets: 1920×1080 for a desktop wallpaper, 1080×1080 for a square social post, 1280×720 for a presentation slide. If you only know one side, set it and let the lock fill in the other.",
                      "Downscaling almost always looks clean; upscaling beyond about 150% starts to soften detail because the browser is inventing pixels that were never captured. For shrinking file size rather than dimensions, use the [Image Compressor](t:image-compress) instead."
                ]
          }
    ],
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-crop",
    "title": "Image Cropper",
    "category": "image",
    "desc": "Crop to any aspect ratio, then export.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-rotate",
    "title": "Image Rotator",
    "category": "image",
    "desc": "Rotate, flip and straighten images.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-metadata",
    "title": "Image Metadata",
    "category": "image",
    "desc": "Inspect EXIF, camera, GPS and dimensions.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "remove-metadata",
    "title": "Remove Metadata",
    "category": "image",
    "desc": "Strip EXIF and GPS data, losslessly for JPEG, PNG and WebP.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-optimizer",
    "title": "Image Optimizer",
    "category": "image",
    "desc": "One-click WebP optimization for the web.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "batch-resize",
    "title": "Batch Resize",
    "category": "image",
    "desc": "Resize dozens of images at once.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "batch-convert",
    "title": "Batch Converter",
    "category": "image",
    "desc": "Convert many images to one format.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "batch-compress",
    "title": "Batch Compressor",
    "category": "image",
    "desc": "Compress a whole folder of images.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "COMPRESS",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-redact",
    "title": "Blur & Redact",
    "category": "image",
    "desc": "Hide faces, names and numbers before sharing.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-pixelate",
    "title": "Pixelate",
    "category": "image",
    "desc": "Pixelate selected areas of an image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-split",
    "title": "Image Splitter",
    "category": "image",
    "desc": "Cut an image into a grid of tiles.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-combine",
    "title": "Image Combiner",
    "category": "image",
    "desc": "Join images side by side or stacked.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "contact-sheet",
    "title": "Contact Sheet",
    "category": "image",
    "desc": "Lay out many images in a captioned grid.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "color-extractor",
    "title": "Color Extractor",
    "category": "image",
    "desc": "Pull the dominant colors out of an image.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-palette",
    "title": "Palette from Image",
    "category": "image",
    "desc": "Turn a photo into a CSS-ready palette.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-dimensions",
    "title": "Image Dimensions",
    "category": "image",
    "desc": "Width, height, aspect ratio and megapixels.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-compare",
    "title": "Image Compare",
    "category": "image",
    "desc": "Compare two images with a slider or difference view.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-watermark",
    "title": "Image Watermark",
    "category": "image",
    "desc": "Stamp text across one or many images.",
    "seoTitle": "Watermark Images Online — Add Text Watermarks Free | TOOL KRAFT",
    "seoDesc": "Add a text watermark to any photo with position, size, opacity and outline controls, previewed live and saved locally. No uploads, free, no signup.",
    "seoSections": [
          {
                "h": "How to watermark photos without ruining them",
                "ps": [
                      "A watermark should be legible but not loud. In practice that means: place it in a corner, keep opacity around 0.4–0.7, and size it to roughly 4–8% of the image width — big enough to read, small enough not to fight the photo. The dark outline keeps white text visible on light skies and pale text visible on dark ground.",
                      "Positioning matters if the watermark is there to deter uncredited reuse: bottom corners survive most social-media crops better than the center, though a center mark is harder to clone out. One modest mark per image is the norm — tiling or oversized marks read as spam.",
                      "Every watermark is drawn on the HTML5 canvas locally, so client photos never leave the device — worth mentioning if you watermark work you have not published yet."
                ]
          }
    ],
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-watermark-remover",
    "title": "Remove Watermark from Image",
    "category": "image",
    "desc": "Paint over a watermark, logo or object and fill it from the surrounding pixels.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-filters",
    "title": "Image Filters",
    "category": "image",
    "desc": "Apply film looks like Noir, Warm and Matte.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-effects",
    "title": "Image Effects",
    "category": "image",
    "desc": "21 effects: duotone, halftone, sketch, emboss, edges, posterize and more.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "grayscale-image",
    "title": "Grayscale Image",
    "category": "image",
    "desc": "Convert a photo to black and white.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "sepia-filter",
    "title": "Sepia Filter",
    "category": "image",
    "desc": "Warm vintage brown tones.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "invert-image",
    "title": "Invert Colors",
    "category": "image",
    "desc": "Negative of an image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "duotone-generator",
    "title": "Duotone Effect",
    "category": "image",
    "desc": "Map shadows and highlights to two colors.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "posterize-image",
    "title": "Posterize Image",
    "category": "image",
    "desc": "Reduce to a few color levels.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "threshold-image",
    "title": "Black & White Threshold",
    "category": "image",
    "desc": "Pure black and white, adjustable cutoff.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "emboss-image",
    "title": "Emboss Effect",
    "category": "image",
    "desc": "Raised relief look.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "edge-detection",
    "title": "Edge Detection",
    "category": "image",
    "desc": "Sobel edges: outlines of an image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "photo-to-sketch",
    "title": "Photo to Pencil Sketch",
    "category": "image",
    "desc": "Turn a photo into a pencil drawing.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "halftone-generator",
    "title": "Halftone Generator",
    "category": "image",
    "desc": "Comic-style dot screens.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "pixel-art-maker",
    "title": "Pixelate Image",
    "category": "image",
    "desc": "Blocky pixel-art look for the whole image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "colorize-image",
    "title": "Colorize Image",
    "category": "image",
    "desc": "Tint a whole image with one color.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "vignette-effect",
    "title": "Vignette",
    "category": "image",
    "desc": "Darken the edges to focus attention.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "film-grain",
    "title": "Film Grain",
    "category": "image",
    "desc": "Add analog grain and noise.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "blur-image",
    "title": "Blur Image",
    "category": "image",
    "desc": "Blur a whole image (for backgrounds).",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "sharpen-image",
    "title": "Sharpen Image",
    "category": "image",
    "desc": "Crisper detail.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "gamma-correction",
    "title": "Gamma Correction",
    "category": "image",
    "desc": "Brighten or darken midtones.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "hue-shift",
    "title": "Hue Shift",
    "category": "image",
    "desc": "Rotate every color around the color wheel.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "solarize-image",
    "title": "Solarize",
    "category": "image",
    "desc": "Partially inverted, surreal tones.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-color-blindness",
    "title": "Color Blindness Check (Image)",
    "category": "image",
    "desc": "Preview a screenshot or chart under four types of color blindness.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-viewer",
    "title": "Image Viewer",
    "category": "image",
    "desc": "Zoom, pan and flip through images with the keyboard.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-transform",
    "title": "Rotate, Flip & Crop (Batch)",
    "category": "image",
    "desc": "Rotate, flip, crop to a ratio and frame, one image or hundreds.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-flip",
    "title": "Image Flipper",
    "category": "image",
    "desc": "Mirror an image horizontally or vertically.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "batch-rotate",
    "title": "Batch Rotate",
    "category": "image",
    "desc": "Rotate or flip many images at once.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "batch-crop",
    "title": "Batch Crop to Ratio",
    "category": "image",
    "desc": "Crop many images to 1:1, 4:5, 16:9 and more.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-border",
    "title": "Add Border & Frame",
    "category": "image",
    "desc": "Borders, padding, shadows and a background around photos.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "rounded-corners",
    "title": "Rounded Corners",
    "category": "image",
    "desc": "Round the corners of any image (transparent PNG).",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "circle-crop",
    "title": "Circle Crop",
    "category": "image",
    "desc": "Crop to a circle, for avatars and profile photos.",
    "seoTitle": "Circle Crop Tool — Round Profile Pictures Online | TOOL KRAFT",
    "seoDesc": "Crop any photo into a perfect circle with transparent corners, pick the focus point and export a square PNG for avatars. Runs 100% in your browser.",
    "seoSections": [
          {
                "h": "Why avatars are circle-cropped squares",
                "ps": [
                      "Almost every platform — Slack, Discord, GitHub, LinkedIn — masks profile photos into a circle inside a square frame. Supplying a square image with a circular subject and transparent corners means it looks right everywhere, without the platform guessing where to crop.",
                      "The horizontal and vertical focus sliders choose which part of the photo sits at the center of the circle: center them for portraits, slide them toward a face or logo as needed. The exported PNG keeps the corners transparent, so the circle survives on any background.",
                      "For a non-circular cut with rounded corners or a frame, the generic [Image Workspace](t:image-effects) covers those shapes; this page is specialized for the avatar circle."
                ]
          }
    ],
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "screenshot-stitch-vertical",
    "title": "Stitch Screenshots (Vertical)",
    "category": "image",
    "desc": "Combine screenshots into one long image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "screenshot-stitch-horizontal",
    "title": "Stitch Images (Side by Side)",
    "category": "image",
    "desc": "Join images left to right.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "browser-mockup",
    "title": "Browser Mockup",
    "category": "image",
    "desc": "Put a screenshot in a browser window.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "macos-window-frame",
    "title": "macOS Window Frame",
    "category": "image",
    "desc": "Screenshot in a macOS window with traffic lights.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "windows-window-frame",
    "title": "Windows Window Frame",
    "category": "image",
    "desc": "Screenshot in a Windows-style title bar.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "phone-mockup",
    "title": "Phone Mockup",
    "category": "image",
    "desc": "Screenshot inside a modern phone frame.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "laptop-mockup",
    "title": "Laptop Mockup",
    "category": "image",
    "desc": "Screenshot on a laptop screen.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "jpg-to-png",
    "title": "JPG to PNG",
    "category": "image",
    "desc": "Convert JPG images to PNG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "png-to-jpg",
    "title": "PNG to JPG",
    "category": "image",
    "desc": "Convert PNG images to JPG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "jpg-to-webp",
    "title": "JPG to WebP",
    "category": "image",
    "desc": "Convert JPG images to WebP, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "png-to-webp",
    "title": "PNG to WebP",
    "category": "image",
    "desc": "Convert PNG images to WebP, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "webp-to-jpg",
    "title": "WebP to JPG",
    "category": "image",
    "desc": "Convert WebP images to JPG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "webp-to-png",
    "title": "WebP to PNG",
    "category": "image",
    "desc": "Convert WebP images to PNG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "avif-to-jpg",
    "title": "AVIF to JPG",
    "category": "image",
    "desc": "Convert AVIF images to JPG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "avif-to-png",
    "title": "AVIF to PNG",
    "category": "image",
    "desc": "Convert AVIF images to PNG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "bmp-to-png",
    "title": "BMP to PNG",
    "category": "image",
    "desc": "Convert BMP images to PNG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "gif-to-png",
    "title": "GIF to PNG",
    "category": "image",
    "desc": "Convert GIF images to PNG, one or many.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "gif-maker",
    "title": "GIF Maker",
    "category": "image",
    "desc": "Animated GIFs from a sequence of images.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "favicon-generator",
    "title": "Favicon Generator",
    "category": "image",
    "desc": "favicon.ico, PNG favicons, Apple touch and PWA icons from a logo or letter.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "text-favicon",
    "title": "Letter / Emoji Favicon",
    "category": "image",
    "desc": "A favicon from a letter, initials or an emoji.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-to-ico",
    "title": "Image to ICO",
    "category": "image",
    "desc": "Convert PNG, JPG or SVG to a multi-size .ico file.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "app-icon-generator",
    "title": "App Icon Generator",
    "category": "image",
    "desc": "Every iOS and Android launcher icon size from one image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "remove-background",
    "title": "Remove Solid Background",
    "category": "image",
    "desc": "Make plain or white backgrounds transparent, logos, products, signatures.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "remove-white-background",
    "title": "Remove White Background",
    "category": "image",
    "desc": "Turn white pixels transparent, including inside letters.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "signature-extractor",
    "title": "Signature Extractor",
    "category": "image",
    "desc": "Lift a handwritten signature off paper as a transparent PNG.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "green-screen-remover",
    "title": "Green Screen Remover",
    "category": "image",
    "desc": "Chroma-key green or blue backgrounds with spill suppression.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "meme-generator",
    "title": "Meme Generator",
    "category": "image",
    "desc": "Classic top and bottom text on any image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "add-caption",
    "title": "Add Caption to Image",
    "category": "image",
    "desc": "A clean caption bar above or below an image.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "add-text-to-image",
    "title": "Add Text to Image",
    "category": "image",
    "desc": "Place text with outline, font and position on a photo.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-to-ascii",
    "title": "Image to ASCII Art",
    "category": "image",
    "desc": "Text art from an image, plain, Unicode blocks or coloured HTML.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "sprite-sheet-generator",
    "title": "Sprite Sheet Generator",
    "category": "image",
    "desc": "Pack icons or frames into one PNG with CSS and JSON.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "placeholder-image",
    "title": "Placeholder Image Generator",
    "category": "image",
    "desc": "Dummy images of any size as PNG, JPG, WebP or SVG.",
    "icon": "IMG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "IMAGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "image-to-base64",
    "title": "Image to Base64",
    "category": "image",
    "desc": "Encode an image as a Base64 data URI for HTML or CSS.",
    "icon": "64",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "images-to-pdf",
    "title": "Images to PDF",
    "category": "pdf",
    "desc": "Combine images into a single PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "image/"
    ]
  },
  {
    "id": "pdf-editor",
    "title": "PDF Editor",
    "category": "pdf",
    "desc": "Add text, images and signatures, fill forms, organize pages and redact PDFs.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-studio",
    "title": "PDF Studio",
    "category": "pdf",
    "desc": "Organize, annotate, sign and watermark, all in one workspace.",
    "icon": "PDF",
    "theme": "theme-yellow",
    "btnClass": "btn-yellow",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-viewer",
    "title": "PDF Viewer",
    "category": "pdf",
    "desc": "Fast, private PDF reading with zoom and search.",
    "seoTitle": "PDF Viewer — Read PDFs in Your Browser, Privately | TOOL KRAFT",
    "seoDesc": "Open and read PDF files directly in your browser with page navigation and zoom. Documents render locally through pdf.js — nothing is uploaded.",
    "seoSections": [
          {
                "h": "Why view a PDF here instead of the default viewer",
                "ps": [
                      "The browser opens PDFs in its built-in viewer, which is fine — until you are reviewing a document you would rather not keep in your download history or send through a preview service. Here the file is read straight from your disk and rendered page by page through pdf.js inside this tab: no upload, no copy in a cache you did not choose.",
                      "Navigation is keyboard-friendly: the ◀ ▶ buttons or your arrow keys move between pages, and the zoom selector steps from 60% to 200% for dense documents. Page position shows as current/total so you always know where you are in the document.",
                      "Once you have found the pages you need, extract them with the [PDF Splitter](t:pdf-split) or pull the text with [PDF to Text](t:pdf-to-text)."
                ]
          }
    ],
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-compress",
    "title": "Compress PDF",
    "category": "pdf",
    "desc": "Reduce PDF file size locally.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "COMPRESS",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-merge",
    "title": "Merge PDF",
    "category": "pdf",
    "desc": "Combine multiple PDFs in any order.",
    "seoTitle": "Merge PDF — Combine PDF Files Online Free | TOOL KRAFT",
    "seoDesc": "Combine multiple PDFs into one document in any order, with page counts shown per file. Merging runs in your browser with pdf-lib — files never leave your device.",
    "seoSections": [
          {
                "h": "How to combine PDF files in the right order",
                "ps": [
                      "Select two or more PDFs and they appear as an ordered list with page counts, so you can sanity-check the line-up before merging. The arrows move each file up or down, and the merged document is built in exactly the order shown.",
                      "Merging copies pages with pdf-lib inside your browser tab: the source files are read locally and the combined PDF is assembled in memory, then handed to you as a download. There is no upload step, so confidential contracts, invoices or medical documents stay on your machine.",
                      "Need the opposite operation — one PDF divided into parts? The [PDF Splitter](t:pdf-split) produces a separate file per page or per range."
                ]
          }
    ],
    "icon": "PDF",
    "theme": "theme-coral",
    "btnClass": "btn-coral",
    "actionLabel": "MERGE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-split",
    "title": "Split PDF",
    "category": "pdf",
    "desc": "Split by ranges, every page or every N pages.",
    "seoTitle": "Split PDF — Extract Pages Into Separate PDFs | TOOL KRAFT",
    "seoDesc": "Split a PDF into separate files — one PDF per page or custom ranges like 1-3, 4-6. Runs locally in your browser with pdf-lib, no uploads.",
    "seoSections": [
          {
                "h": "When to split a PDF",
                "ps": [
                      "Typical jobs: sending someone just one chapter instead of a whole book, separating the pages of a scanned stack, extracting a signed agreement from a combined contract, or archiving sections as standalone files. Every-page mode gives you one PDF per page; custom ranges group pages the way you list them (1-3, 4-6, 7).",
                      "Each piece is created by copying pages with pdf-lib directly in your browser — the original file is read locally and each output PDF gets its own download link with its page range in the filename.",
                      "If you want pages removed from a copy of the original document (rather than separate files), the [PDF Organizer](t:pdf-organizer) deletes and reorders pages in one pass."
                ]
          }
    ],
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-extract",
    "title": "Extract Pages",
    "category": "pdf",
    "desc": "Pick pages and save them as a new PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-delete-pages",
    "title": "Delete Pages",
    "category": "pdf",
    "desc": "Remove unwanted pages.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-reorder",
    "title": "Reorder Pages",
    "category": "pdf",
    "desc": "Drag pages into a new order.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-rotate",
    "title": "Rotate Pages",
    "category": "pdf",
    "desc": "Turn individual pages or all of them.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-duplicate",
    "title": "Duplicate Pages",
    "category": "pdf",
    "desc": "Copy pages within a document.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-reverse",
    "title": "Reverse Pages",
    "category": "pdf",
    "desc": "Flip the page order.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-organizer",
    "title": "Page Organizer",
    "category": "pdf",
    "desc": "Visual page grid for any document.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-annotate",
    "title": "PDF Annotator",
    "category": "pdf",
    "desc": "Highlight, underline, draw and comment.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-sign",
    "title": "Sign PDF",
    "category": "pdf",
    "desc": "Draw or type a signature and place it.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-images",
    "title": "PDF to Images",
    "category": "pdf",
    "desc": "Render pages to PNG, JPEG or WebP at up to 300 DPI.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-text",
    "title": "PDF to Text",
    "category": "pdf",
    "desc": "Extract the text layer from every page.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-inspector",
    "title": "PDF Metadata",
    "category": "pdf",
    "desc": "View and edit title, author and document info.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-remove-metadata",
    "title": "Remove PDF Metadata",
    "category": "pdf",
    "desc": "Strip author, software and XMP metadata.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-size-analyzer",
    "title": "PDF Size Analyzer",
    "category": "pdf",
    "desc": "See what makes a PDF large: images, fonts, pages.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-watermark",
    "title": "Add Watermark",
    "category": "pdf",
    "desc": "Stamp text diagonally across pages.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-watermark-remover",
    "title": "Remove PDF Watermark",
    "category": "pdf",
    "desc": "Find and remove watermarks, stamps and overlays added to PDF pages.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-page-numbers",
    "title": "Add Page Numbers",
    "category": "pdf",
    "desc": "Number pages with your choice of format and position.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-images",
    "title": "Extract PDF Images",
    "category": "pdf",
    "desc": "Save the images embedded inside a PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-screenshot",
    "title": "PDF Screenshot",
    "category": "pdf",
    "desc": "Capture a region of a page as a crisp PNG.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-delete-blank",
    "title": "Remove Pages by Range",
    "category": "pdf",
    "desc": "Drop page ranges like 2-4, 9.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-compare",
    "title": "Compare PDFs",
    "category": "pdf",
    "desc": "Side-by-side, overlay, blink and difference views with per-page change scores.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-redact",
    "title": "Redact PDF (secure)",
    "category": "pdf",
    "desc": "Black out text so it’s truly removed, search or draw, then flatten.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-header-footer",
    "title": "PDF Header & Footer",
    "category": "pdf",
    "desc": "Add file name, dates and page numbers to the top and bottom.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-add-date",
    "title": "Add Date to PDF",
    "category": "pdf",
    "desc": "Stamp today’s (or any) date on every page.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-bates",
    "title": "Bates Numbering",
    "category": "pdf",
    "desc": "Sequential legal numbering like ACME-000001.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-flatten",
    "title": "Flatten PDF Form",
    "category": "pdf",
    "desc": "Turn filled-in form fields into fixed page content.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-structure",
    "title": "PDF Structure Inspector",
    "category": "pdf",
    "desc": "Version, pages, fonts, attachments, color spaces and annotations.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-page-counter",
    "title": "PDF Page Counter",
    "category": "pdf",
    "desc": "How many pages: plus paper sizes and orientation.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-page-dimensions",
    "title": "PDF Page Size & Orientation",
    "category": "pdf",
    "desc": "Exact size, paper name, rotation and boxes for every page.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-version",
    "title": "PDF Version Checker",
    "category": "pdf",
    "desc": "PDF version, encryption, tagging and fast web view.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-fonts",
    "title": "PDF Font Inspector",
    "category": "pdf",
    "desc": "Which fonts are used, embedded or substituted.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-attachments",
    "title": "PDF Attachment Extractor",
    "category": "pdf",
    "desc": "List and save files embedded inside a PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-color-space",
    "title": "PDF Color Space Inspector",
    "category": "pdf",
    "desc": "Image color spaces (RGB, CMYK, gray) and annotation types.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "text-to-pdf",
    "title": "Text to PDF",
    "category": "pdf",
    "desc": "Turn plain text into a clean, paginated PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "markdown-to-pdf",
    "title": "Markdown to PDF",
    "category": "pdf",
    "desc": "Print Markdown as a styled PDF (any language).",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "docx-to-pdf",
    "title": "Word to PDF",
    "category": "pdf",
    "desc": "Convert Word documents (DOCX) to PDF with selectable text.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pptx-to-pdf",
    "title": "PowerPoint to PDF",
    "category": "pdf",
    "desc": "Convert PowerPoint slides (PPTX) to a PDF, one slide per page.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "xlsx-to-pdf",
    "title": "Excel to PDF",
    "category": "pdf",
    "desc": "Convert Excel spreadsheets (XLSX) and CSV files to PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "html-to-pdf",
    "title": "HTML to PDF",
    "category": "pdf",
    "desc": "Print sanitized HTML as a PDF via your browser.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-word-counter",
    "title": "PDF Word Counter",
    "category": "pdf",
    "desc": "Words, characters, reading time and per-page counts.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-html",
    "title": "PDF to HTML",
    "category": "pdf",
    "desc": "Convert the text layer into simple semantic HTML.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-presentation",
    "title": "PDF Presentation Mode",
    "category": "pdf",
    "desc": "Full-screen slides with keyboard navigation.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-webp",
    "title": "PDF to WebP",
    "category": "pdf",
    "desc": "Render pages as WebP images (where the browser supports it).",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-jpg",
    "title": "PDF to JPG",
    "category": "pdf",
    "desc": "Render pages as JPEG images.",
    "seoTitle": "PDF to JPG — Convert PDF Pages to Images Online | TOOL KRAFT",
    "seoDesc": "Turn every PDF page into a JPG, PNG or WebP image at 1×–3× resolution, right in your browser. No page limits, no uploads.",
    "seoSections": [
          {
                "h": "PDF to JPG vs PDF to PNG",
                "ps": [
                      "JPG is the practical pick for sharing: photos and mixed pages become small files that open everywhere. PNG is lossless and keeps sharp text and flat color crisp — better for pages that are mostly typography or screenshots. WebP usually gives JPG-like size with good quality and is accepted by most modern sites.",
                      "Resolution follows the scale you choose: 1× is roughly screen resolution (72–96 DPI), 2× is a good default for readable shared images, 3× suits printing or zooming. Pages render through pdf.js on a local canvas, so a 200-page PDF simply takes 200 downloads rather than a queue on someone else's server.",
                      "Going the other way — images into a PDF — is the [Images to PDF](t:images-to-pdf) tool."
                ]
          }
    ],
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-to-png",
    "title": "PDF to PNG",
    "category": "pdf",
    "desc": "Render pages as lossless PNG images.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-extract-odd-even",
    "title": "Extract Odd or Even Pages",
    "category": "pdf",
    "desc": "Split out odd or even pages (e.g. for duplex scans).",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-unlock",
    "title": "Unlock PDF",
    "category": "pdf",
    "desc": "Remove a PDF’s password or printing/copying restrictions.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-protect",
    "title": "Protect PDF",
    "category": "pdf",
    "desc": "Encrypt a PDF with a password (AES-256).",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-change-password",
    "title": "Change PDF Password",
    "category": "pdf",
    "desc": "Replace the password or permissions of a protected PDF.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-restrict",
    "title": "Restrict PDF Permissions",
    "category": "pdf",
    "desc": "Block copying, editing or printing without an open password.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-n-up",
    "title": "N-up PDF (Pages per Sheet)",
    "category": "pdf",
    "desc": "Put 2, 4, 6, 9 or 16 pages on each sheet to save paper.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-booklet",
    "title": "PDF Booklet Maker",
    "category": "pdf",
    "desc": "Impose pages for printing and folding into a booklet.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-crop",
    "title": "Crop PDF",
    "category": "pdf",
    "desc": "Trim page margins, with automatic white-space detection.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-resize",
    "title": "Resize PDF Pages",
    "category": "pdf",
    "desc": "Scale pages to A4, Letter, A3, A5 or Legal.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-margins",
    "title": "Add Margins to PDF",
    "category": "pdf",
    "desc": "Add white space around pages for binding or notes.",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "pdf-interleave",
    "title": "Merge Front & Back Scans",
    "category": "pdf",
    "desc": "Interleave two PDFs: front 1, back 1, front 2….",
    "icon": "PDF",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PDF",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      ".pdf",
      "application/pdf"
    ]
  },
  {
    "id": "csv-studio",
    "title": "CSV Studio",
    "category": "data",
    "desc": "Explore, profile, clean, chart and export tabular data.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-studio",
    "title": "JSON Studio",
    "category": "data",
    "desc": "Format, validate, explore and convert JSON.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-analyzer",
    "title": "CSV Analyzer",
    "category": "data",
    "desc": "Column types, statistics, distributions and outliers.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-cleaner",
    "title": "CSV Cleaner",
    "category": "data",
    "desc": "Trim, dedupe, rename, split and convert columns.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-chart",
    "title": "CSV Charts",
    "category": "data",
    "desc": "Bar, line, histogram, scatter and pie charts.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-duplicates",
    "title": "Duplicate Row Finder",
    "category": "data",
    "desc": "Count and remove exact duplicate rows.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-missing",
    "title": "Missing Value Analyzer",
    "category": "data",
    "desc": "Find empty cells per column at a glance.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-split-column",
    "title": "Column Splitter",
    "category": "data",
    "desc": "Split one column into several by a delimiter.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-merge-columns",
    "title": "Column Merger",
    "category": "data",
    "desc": "Join columns into one with a separator.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MERGE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-sort-filter",
    "title": "Sort & Filter Data",
    "category": "data",
    "desc": "Sort by any column and filter rows instantly.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-to-json",
    "title": "CSV to JSON",
    "category": "data",
    "desc": "Turn CSV rows into a JSON array of objects.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-to-csv",
    "title": "JSON to CSV",
    "category": "data",
    "desc": "Flatten JSON arrays into a spreadsheet.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-formatter",
    "title": "JSON Formatter",
    "category": "data",
    "desc": "Beautify or minify JSON with your indentation.",
    "icon": "{..}",
    "theme": "theme-yellow",
    "btnClass": "btn-yellow",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-validator",
    "title": "JSON Validator",
    "category": "data",
    "desc": "Find syntax errors with exact line and column.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-viewer",
    "title": "JSON Viewer",
    "category": "data",
    "desc": "Collapsible tree view for large documents.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-schema",
    "title": "JSON Schema Generator",
    "category": "data",
    "desc": "Infer a JSON Schema from sample data.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "json-diff",
    "title": "JSON Diff",
    "category": "data",
    "desc": "Compare two JSON documents, key order ignored.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "tsv-to-csv",
    "title": "TSV to CSV",
    "category": "data",
    "desc": "Tab-separated to comma-separated, with correct quoting.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-to-tsv",
    "title": "CSV to TSV",
    "category": "data",
    "desc": "Comma-separated to tab-separated.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-delimiter-converter",
    "title": "CSV Delimiter Converter",
    "category": "data",
    "desc": "Switch between comma, semicolon, tab and pipe.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-validator",
    "title": "CSV Validator",
    "category": "data",
    "desc": "Find ragged rows, duplicate headers and parse errors.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "csv-formatter",
    "title": "CSV Formatter",
    "category": "data",
    "desc": "Normalize quoting, trim cells and fix line endings.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "statistics-calculator",
    "title": "Statistics Calculator",
    "category": "data",
    "desc": "Mean, median, mode, standard deviation, percentiles and outliers.",
    "icon": "DAT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "standard-deviation",
    "title": "Standard Deviation Calculator",
    "category": "data",
    "desc": "Sample and population standard deviation and variance.",
    "icon": "DAT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "percentile-calculator",
    "title": "Percentile Calculator",
    "category": "data",
    "desc": "Quartiles, IQR and P10–P99.",
    "icon": "DAT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DATA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".csv",
      ".json",
      ".tsv",
      "text/csv",
      "application/json"
    ]
  },
  {
    "id": "regex-tester",
    "title": "Regex Tester",
    "category": "developer",
    "desc": "Live matching, capture groups and replace.",
    "icon": "{x}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "regex-library",
    "title": "Regex Patterns",
    "category": "developer",
    "desc": "Ready-made patterns for emails, URLs, dates and more.",
    "icon": "{x}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "diff-checker",
    "title": "Diff Checker",
    "category": "developer",
    "desc": "Compare text, JSON or code side by side.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "jwt-decoder",
    "title": "JWT Decoder",
    "category": "developer",
    "desc": "Decode header and claims, verify HMAC signatures.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "base64",
    "title": "Base64 Encoder",
    "category": "developer",
    "desc": "Encode text or files as Base64 and data URLs.",
    "icon": "64",
    "theme": "theme-coral",
    "btnClass": "btn-coral",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "base64-decode",
    "title": "Base64 Decoder",
    "category": "developer",
    "desc": "Decode Base64 back to text or a file.",
    "icon": "64",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "url-encoder",
    "title": "URL Encoder",
    "category": "developer",
    "desc": "Percent-encode text and parse query strings.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "url-decoder",
    "title": "URL Decoder",
    "category": "developer",
    "desc": "Decode percent-encoded URLs and parameters.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-entities",
    "title": "HTML Encoder",
    "category": "developer",
    "desc": "Escape text as HTML entities.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-decode",
    "title": "HTML Decoder",
    "category": "developer",
    "desc": "Turn &amp; and &#x27; back into characters.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "hash-generator",
    "title": "Hash Generator",
    "category": "developer",
    "desc": "SHA-1, SHA-256, SHA-384, SHA-512 and HMAC.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "*"
    ]
  },
  {
    "id": "uuid-generator",
    "title": "UUID Generator",
    "category": "developer",
    "desc": "Generate UUID v4 and time-ordered v7 IDs.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "nanoid-generator",
    "title": "Nano ID Generator",
    "category": "developer",
    "desc": "Short, URL-safe random IDs with custom alphabets.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "timestamp-converter",
    "title": "Timestamp Converter",
    "category": "developer",
    "desc": "Unix time, ISO 8601 and time zones.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sql-formatter",
    "title": "SQL Formatter",
    "category": "developer",
    "desc": "Format and highlight SQL for many dialects.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sql-minifier",
    "title": "SQL Minifier",
    "category": "developer",
    "desc": "Collapse SQL onto a single line.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "yaml-formatter",
    "title": "YAML Formatter",
    "category": "developer",
    "desc": "Validate and format YAML, convert to JSON.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "yaml-json",
    "title": "YAML ⇄ JSON",
    "category": "developer",
    "desc": "Convert between YAML and JSON both ways.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "xml-formatter",
    "title": "XML Formatter",
    "category": "developer",
    "desc": "Pretty-print, minify and validate XML.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "xml-validator",
    "title": "XML Validator",
    "category": "developer",
    "desc": "Check that XML is well-formed.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cron-helper",
    "title": "Cron Expression Helper",
    "category": "developer",
    "desc": "Explain cron schedules and preview next runs.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "http-status",
    "title": "HTTP Status Codes",
    "category": "developer",
    "desc": "Every status code with meaning and usage.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mime-lookup",
    "title": "MIME Type Lookup",
    "category": "developer",
    "desc": "Find the MIME type for an extension, or the reverse.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "user-agent",
    "title": "User-Agent Inspector",
    "category": "developer",
    "desc": "Parse browser, engine, OS and device from a UA string.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "browser-info",
    "title": "Browser Info",
    "category": "developer",
    "desc": "Screen, features and capabilities of this browser.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "keyboard-tester",
    "title": "Keyboard Inspector",
    "category": "developer",
    "desc": "See key, code and modifiers for any keypress, plus app shortcuts.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "hex-encoder",
    "title": "Hex Encoder",
    "category": "developer",
    "desc": "Text to hexadecimal UTF-8 bytes.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "hex-decoder",
    "title": "Hex Decoder",
    "category": "developer",
    "desc": "Hexadecimal bytes back to text.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "binary-converter",
    "title": "Text ⇄ Binary",
    "category": "developer",
    "desc": "Text to 8-bit binary and back.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ascii-converter",
    "title": "Text ⇄ ASCII Codes",
    "category": "developer",
    "desc": "Characters to decimal byte values and back.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "octal-converter",
    "title": "Text ⇄ Octal",
    "category": "developer",
    "desc": "Characters to octal byte values.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "unicode-converter",
    "title": "Unicode Escape Converter",
    "category": "developer",
    "desc": "Text ⇄ \\u escapes, code points and back.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "code-point-converter",
    "title": "Text ⇄ Unicode Code Points",
    "category": "developer",
    "desc": "U+0041 notation for every character.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "base32-encoder",
    "title": "Base32 Encode / Decode",
    "category": "developer",
    "desc": "RFC 4648 Base32 (used by TOTP secrets).",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "rot13",
    "title": "ROT13",
    "category": "developer",
    "desc": "The classic letter-rotation cipher.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "morse-code",
    "title": "Morse Code Translator",
    "category": "developer",
    "desc": "Text ⇄ Morse code.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "unicode-inspector",
    "title": "Unicode Character Inspector",
    "category": "developer",
    "desc": "Code point, UTF-8/16 bytes and type of every character.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-minifier",
    "title": "JSON Minifier",
    "category": "developer",
    "desc": "Remove whitespace and see the size saved.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-sort-keys",
    "title": "JSON Sort Keys",
    "category": "developer",
    "desc": "Alphabetize keys at every level.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-flatten",
    "title": "JSON Flatten",
    "category": "developer",
    "desc": "Nested objects to dot-path keys.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-unflatten",
    "title": "JSON Unflatten",
    "category": "developer",
    "desc": "Dot-path keys back to nested JSON.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-escape",
    "title": "JSON Escape",
    "category": "developer",
    "desc": "Turn text into a JSON string literal.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-unescape",
    "title": "JSON Unescape",
    "category": "developer",
    "desc": "Turn a JSON string literal back into text.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-path",
    "title": "JSONPath Tester",
    "category": "developer",
    "desc": "Query JSON with $.store.book[*].title and filters.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-to-typescript",
    "title": "JSON to TypeScript",
    "category": "developer",
    "desc": "Generate interfaces from a JSON sample.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "url-parser",
    "title": "URL Parser",
    "category": "developer",
    "desc": "Break a URL into protocol, host, path, query and fragment.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "url-cleaner",
    "title": "URL Cleaner",
    "category": "developer",
    "desc": "Strip utm_, fbclid, gclid and other tracking from links.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "utm-cleaner",
    "title": "UTM Cleaner",
    "category": "developer",
    "desc": "Remove UTM campaign parameters from a link.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "query-string-builder",
    "title": "Query String Builder",
    "category": "developer",
    "desc": "Build properly encoded ?key=value strings.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "query-string-parser",
    "title": "Query String Parser",
    "category": "developer",
    "desc": "See every parameter in a URL, decoded.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "utm-builder",
    "title": "UTM Link Builder",
    "category": "developer",
    "desc": "Campaign URLs with utm_source, medium and campaign.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "http-client",
    "title": "HTTP Client",
    "category": "developer",
    "desc": "Send GET, POST, PUT, PATCH and DELETE requests from your browser.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "curl-converter",
    "title": "cURL Converter",
    "category": "developer",
    "desc": "Turn a cURL command into fetch, Axios, Python, Go or PHP.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "curl-generator",
    "title": "cURL Generator",
    "category": "developer",
    "desc": "Build a cURL command from a request form.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "fetch-generator",
    "title": "fetch() Code Generator",
    "category": "developer",
    "desc": "JavaScript fetch code for any request.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "axios-generator",
    "title": "Axios Code Generator",
    "category": "developer",
    "desc": "Axios request code for any request.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "httpie-generator",
    "title": "HTTPie Command Generator",
    "category": "developer",
    "desc": "HTTPie commands for any request.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "http-headers-reference",
    "title": "HTTP Headers Reference",
    "category": "developer",
    "desc": "What every common request and response header does.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "git-commands",
    "title": "Git Command Reference",
    "category": "developer",
    "desc": "Everyday git commands, with undo recipes.",
    "icon": "GIT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ascii-table",
    "title": "ASCII Table",
    "category": "developer",
    "desc": "All 128 ASCII characters with decimal, hex, octal and binary.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "gitignore-generator",
    "title": "Gitignore Generator",
    "category": "developer",
    "desc": "Combine templates for Node, Python, Go, Rust, Next.js, IDEs and OSes.",
    "icon": "GIT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "conventional-commit",
    "title": "Conventional Commit Builder",
    "category": "developer",
    "desc": "Well-formed commit messages with type, scope and breaking changes.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "git-branch-name",
    "title": "Git Branch Name Generator",
    "category": "developer",
    "desc": "Clean branch names from a ticket and description.",
    "icon": "GIT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "semver-calculator",
    "title": "SemVer Calculator",
    "category": "developer",
    "desc": "Parse, compare and bump versions; check npm ranges.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "semver-parser",
    "title": "SemVer Parser",
    "category": "developer",
    "desc": "Major, minor, patch, pre-release and build parts.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "github-url-parser",
    "title": "GitHub URL Parser",
    "category": "developer",
    "desc": "Owner, repo, branch and path, plus raw, clone and ZIP links.",
    "icon": "GIT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "csv-to-sql",
    "title": "CSV to SQL INSERT",
    "category": "developer",
    "desc": "INSERT statements (and CREATE TABLE) from CSV.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "json-to-sql",
    "title": "JSON to SQL INSERT",
    "category": "developer",
    "desc": "INSERT statements from an array of JSON objects.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sql-insert-generator",
    "title": "SQL INSERT Generator",
    "category": "developer",
    "desc": "Batch INSERTs for PostgreSQL, MySQL, SQLite and SQL Server.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sql-in-clause",
    "title": "SQL IN Clause Generator",
    "category": "developer",
    "desc": "Turn a list of values into IN (…).",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mock-data-generator",
    "title": "Mock Data Generator",
    "category": "developer",
    "desc": "Synthetic users, orders and more, JSON, CSV, SQL or TypeScript.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mock-json",
    "title": "Mock JSON Generator",
    "category": "developer",
    "desc": "Synthetic JSON records from a schema.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mock-csv",
    "title": "Mock CSV Generator",
    "category": "developer",
    "desc": "Synthetic CSV datasets from a schema.",
    "icon": "CSV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-formatter",
    "title": "HTML Formatter",
    "category": "developer",
    "desc": "Beautify HTML with consistent indentation.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-minifier",
    "title": "HTML Minifier",
    "category": "developer",
    "desc": "Remove whitespace and comments from HTML.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-formatter",
    "title": "CSS Formatter",
    "category": "developer",
    "desc": "Beautify CSS rules and media queries.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-minifier",
    "title": "CSS Minifier",
    "category": "developer",
    "desc": "Smaller CSS with strings and comments handled safely.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-playground",
    "title": "HTML / CSS / JS Playground",
    "category": "developer",
    "desc": "Write code and see it run in a locked-down sandbox.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-playground",
    "title": "CSS Playground",
    "category": "developer",
    "desc": "Try CSS against live HTML.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "javascript-playground",
    "title": "JavaScript Playground",
    "category": "developer",
    "desc": "Run JavaScript with a console, no network access.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "regex-escape",
    "title": "Regex Escape",
    "category": "developer",
    "desc": "Escape special characters so text matches literally.",
    "icon": "{x}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "regex-splitter",
    "title": "Regex Splitter",
    "category": "developer",
    "desc": "Split text on a regular expression.",
    "icon": "{x}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "regex-match-extractor",
    "title": "Regex Match Extractor",
    "category": "developer",
    "desc": "Pull every match or capture group into a list.",
    "icon": "{x}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "jwt-generator",
    "title": "JWT Generator / Signer",
    "category": "developer",
    "desc": "Sign JWTs with HS256, RS256, PS256, ES256 or EdDSA.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "subnet-calculator",
    "title": "Subnet / CIDR Calculator",
    "category": "developer",
    "desc": "Network, broadcast, host range and mask for any IPv4 CIDR.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cidr-splitter",
    "title": "Subnet Splitter",
    "category": "developer",
    "desc": "Divide a network into equal smaller subnets.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ip-range-to-cidr",
    "title": "IP Range to CIDR",
    "category": "developer",
    "desc": "The smallest set of CIDR blocks covering a range.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ipv6-calculator",
    "title": "IPv6 Calculator",
    "category": "developer",
    "desc": "Compress, expand and analyse IPv6 addresses and prefixes.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ip-converter",
    "title": "IP Address Converter",
    "category": "developer",
    "desc": "IPv4 as integer, hex, binary and IPv4-mapped IPv6.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "chmod-calculator",
    "title": "chmod Calculator",
    "category": "developer",
    "desc": "Unix permissions: checkboxes, octal, symbolic and umask.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DEVELOPER",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "code-to-image",
    "title": "Code to Image",
    "category": "developer",
    "desc": "Beautiful highlighted code screenshots for slides and posts.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-editor",
    "title": "Markdown Editor",
    "category": "text",
    "desc": "Write Markdown with a live, sanitized preview.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".md",
      ".markdown",
      "text/markdown"
    ]
  },
  {
    "id": "markdown-preview",
    "title": "Markdown Preview",
    "category": "text",
    "desc": "Render a Markdown file full-width.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".md",
      ".markdown",
      "text/markdown"
    ]
  },
  {
    "id": "latex-editor",
    "title": "LaTeX Editor",
    "category": "text",
    "desc": "Write LaTeX and compile real PDFs in your browser with TeX Live.",
    "seoTitle": "LaTeX Editor \u2014 Compile LaTeX to PDF in Your Browser | TOOL KRAFT",
    "seoDesc": "Write LaTeX and compile it to a real PDF without installing a TeX distribution. The editor and compiler run entirely in your browser, free and with no signup.",
    "seoSections": [
      {
        "h": "What LaTeX compilation means",
        "ps": [
          "LaTeX is not WYSIWYG: you describe a document in plain text with commands like \\section{} and \\begin{equation}, and a compiler turns that source into typeset output, normally a PDF. That compile step is what most people mean by a \u201cLaTeX compiler\u201d \u2014 the traditional ones are TeX Live, MiKTeX and friends, which usually mean a multi-gigabyte install.",
          "This page keeps the same source-to-PDF flow but moves it into the browser: you write LaTeX in the editor and the compilation runs locally, so no document text or source files are sent to a server. It suits math homework, papers, CVs and other standard documents, while heavyweight packages may not all be available in the in-browser TeX environment.",
          "If you only need the text of a document rather than its typeset PDF, the companion [Markdown to PDF](t:markdown-to-pdf) tool is a lighter-weight option that skips LaTeX syntax entirely."
        ]
      }
    ],    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "text-cleaner",
    "title": "Text Cleaner",
    "category": "text",
    "desc": "Trim, dedupe, sort and clean up messy text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "text-analyzer",
    "title": "Text Analyzer",
    "category": "text",
    "desc": "Words, sentences, paragraphs, reading time.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "word-counter",
    "title": "Word Counter",
    "category": "text",
    "desc": "Count words as you type or paste.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "character-counter",
    "title": "Character Counter",
    "category": "text",
    "desc": "Characters with and without spaces, bytes.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "reading-time",
    "title": "Reading Time",
    "category": "text",
    "desc": "Estimate reading and speaking time.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "remove-duplicate-lines",
    "title": "Remove Duplicate Lines",
    "category": "text",
    "desc": "Keep the first of every repeated line.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sort-lines",
    "title": "Sort Lines",
    "category": "text",
    "desc": "Alphabetical, natural or by length.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "reverse-lines",
    "title": "Reverse Lines",
    "category": "text",
    "desc": "Flip the order of lines.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "remove-empty-lines",
    "title": "Remove Empty Lines",
    "category": "text",
    "desc": "Delete blank lines.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-urls",
    "title": "Extract URLs",
    "category": "text",
    "desc": "Pull every link out of text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-emails",
    "title": "Extract Emails",
    "category": "text",
    "desc": "Find every email address.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-hashtags",
    "title": "Extract Hashtags",
    "category": "text",
    "desc": "Collect #hashtags from posts.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-mentions",
    "title": "Extract Mentions",
    "category": "text",
    "desc": "Collect @mentions from posts.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "case-converter",
    "title": "Case Converter",
    "category": "text",
    "desc": "UPPER, lower, Title, Sentence and code cases.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "camel-case",
    "title": "camelCase",
    "category": "text",
    "desc": "Convert text to camelCase.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "pascal-case",
    "title": "PascalCase",
    "category": "text",
    "desc": "Convert text to PascalCase.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "snake-case",
    "title": "snake_case",
    "category": "text",
    "desc": "Convert text to snake_case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "kebab-case",
    "title": "kebab-case",
    "category": "text",
    "desc": "Convert text to kebab-case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "slug-generator",
    "title": "Slug Generator",
    "category": "text",
    "desc": "Turn titles into clean URL slugs.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "lorem-ipsum",
    "title": "Lorem Ipsum",
    "category": "text",
    "desc": "Placeholder paragraphs, sentences or words.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "text-diff",
    "title": "Text Diff",
    "category": "text",
    "desc": "Compare two versions of any text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "find-replace",
    "title": "Find & Replace",
    "category": "text",
    "desc": "Replace text with plain or regex search.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "line-numbers",
    "title": "Line Numbers",
    "category": "text",
    "desc": "Add or remove line numbers.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "whitespace-visualizer",
    "title": "Whitespace Visualizer",
    "category": "text",
    "desc": "Reveal tabs, NBSPs and invisible characters.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-to-html",
    "title": "Markdown to HTML",
    "category": "text",
    "desc": "Convert Markdown to clean, sanitized HTML.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "html-to-markdown",
    "title": "HTML to Markdown",
    "category": "text",
    "desc": "Convert HTML (sanitized first) into Markdown.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-toc",
    "title": "Markdown TOC Generator",
    "category": "text",
    "desc": "Table of contents with GitHub-style anchors.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-link-extractor",
    "title": "Markdown Link Extractor",
    "category": "text",
    "desc": "Every link, image and reference in a Markdown file.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-formatter",
    "title": "Markdown Formatter",
    "category": "text",
    "desc": "Consistent headings, bullets and spacing.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "duplicate-word-finder",
    "title": "Duplicate Word Finder",
    "category": "text",
    "desc": "Overused words and accidental doubles like “the the”.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "repeated-phrase-finder",
    "title": "Repeated Phrase Finder",
    "category": "text",
    "desc": "Phrases you used more than once.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "shuffle-lines",
    "title": "Shuffle Lines",
    "category": "text",
    "desc": "Randomize the order of lines.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "trim-whitespace",
    "title": "Trim Whitespace",
    "category": "text",
    "desc": "Remove spaces at the start and end of every line.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "remove-extra-spaces",
    "title": "Remove Extra Spaces",
    "category": "text",
    "desc": "Collapse runs of spaces into one.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "strip-html-tags",
    "title": "Strip HTML Tags",
    "category": "text",
    "desc": "Plain text from HTML markup.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "smart-quotes",
    "title": "Smart Quotes to Straight",
    "category": "text",
    "desc": "Replace curly quotes and apostrophes with straight ones.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-numbers",
    "title": "Extract Numbers",
    "category": "text",
    "desc": "Pull every number out of text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "extract-phone-numbers",
    "title": "Extract Phone Numbers",
    "category": "text",
    "desc": "Find phone numbers in text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "constant-case",
    "title": "CONSTANT_CASE",
    "category": "text",
    "desc": "Convert text to CONSTANT_CASE.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "dot-case",
    "title": "dot.case",
    "category": "text",
    "desc": "Convert text to dot.case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "path-case",
    "title": "path/case",
    "category": "text",
    "desc": "Convert text to path/case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "lowercase",
    "title": "lowercase",
    "category": "text",
    "desc": "Convert text to lowercase.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "uppercase",
    "title": "UPPERCASE",
    "category": "text",
    "desc": "Convert text to UPPERCASE.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "title-case",
    "title": "Title Case",
    "category": "text",
    "desc": "Convert text to Title Case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sentence-case",
    "title": "Sentence case",
    "category": "text",
    "desc": "Convert text to Sentence case.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sentence-counter",
    "title": "Sentence Counter",
    "category": "text",
    "desc": "Sentences, average length and readability.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "paragraph-counter",
    "title": "Paragraph Counter",
    "category": "text",
    "desc": "How many paragraphs, words per paragraph.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "line-counter",
    "title": "Line Counter",
    "category": "text",
    "desc": "Lines, blank lines and the longest line.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "markdown-diff",
    "title": "Markdown Diff",
    "category": "text",
    "desc": "Compare two Markdown documents line by line.",
    "icon": "MD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "fancy-text-generator",
    "title": "Fancy Text Generator",
    "category": "text",
    "desc": "30 Unicode styles: bold, script, bubbles, upside-down, that paste anywhere.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "bold-text-generator",
    "title": "Bold Text Generator",
    "category": "text",
    "desc": "𝐁𝐨𝐥𝐝 Unicode text for posts and bios.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "italic-text-generator",
    "title": "Italic Text Generator",
    "category": "text",
    "desc": "𝘐𝘵𝘢𝘭𝘪𝘤 Unicode text that pastes anywhere.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cursive-text-generator",
    "title": "Cursive Text Generator",
    "category": "text",
    "desc": "𝒮𝒸𝓇𝒾𝓅𝓉 and cursive Unicode letters.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "strikethrough-text",
    "title": "Strikethrough Text",
    "category": "text",
    "desc": "S̶t̶r̶i̶k̶e̶ through text with combining marks.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "upside-down-text",
    "title": "Upside Down Text",
    "category": "text",
    "desc": "Flip text upside down (ʇxǝʇ uʍop ǝpısdn).",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "small-caps-text",
    "title": "Small Caps Text",
    "category": "text",
    "desc": "sᴍᴀʟʟ ᴄᴀᴘs Unicode text.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "bubble-text",
    "title": "Bubble Text",
    "category": "text",
    "desc": "Ⓒⓘⓡⓒⓛⓔⓓ and squared letters.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "TEXT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "fancy-to-plain-text",
    "title": "Fancy Text to Plain Text",
    "category": "text",
    "desc": "Turn Unicode-styled text back into normal letters.",
    "icon": "TXT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "color-tools",
    "title": "Color Picker",
    "category": "design",
    "desc": "Pick and convert HEX, RGB, HSL and HSV.",
    "icon": "CLR",
    "theme": "theme-pink",
    "btnClass": "btn-coral",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "palette-generator",
    "title": "Palette Generator",
    "category": "design",
    "desc": "Harmonies, shades, tints and full scales.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "gradient-generator",
    "title": "Gradient Generator",
    "category": "design",
    "desc": "Linear, radial and conic CSS gradients.",
    "icon": "UI",
    "theme": "theme-pink",
    "btnClass": "btn-coral",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-shadow",
    "title": "Shadow Generator",
    "category": "design",
    "desc": "Layered CSS box-shadows with live preview.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "border-radius",
    "title": "Border Radius",
    "category": "design",
    "desc": "Per-corner border-radius CSS.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "contrast-checker",
    "title": "Contrast Checker",
    "category": "design",
    "desc": "WCAG 2 contrast ratio for text and UI.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "type-scale",
    "title": "Type Scale",
    "category": "design",
    "desc": "Modular typographic scale as CSS.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "font-pairing",
    "title": "Font Pairing",
    "category": "design",
    "desc": "Try heading and body font combinations.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "font-inspector",
    "title": "Font Preview",
    "category": "design",
    "desc": "Preview local font files and type specimens.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "svg-tools",
    "title": "SVG Viewer",
    "category": "design",
    "desc": "Preview and inspect SVG safely.",
    "icon": "SVG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "svg-optimizer",
    "title": "SVG Optimizer",
    "category": "design",
    "desc": "Minify SVG and strip editor metadata.",
    "icon": "SVG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "svg-to-png",
    "title": "SVG to PNG",
    "category": "design",
    "desc": "Rasterize SVG at any size.",
    "icon": "SVG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "svg-inspector",
    "title": "SVG Inspector",
    "category": "design",
    "desc": "viewBox, dimensions, elements and safety report.",
    "seoTitle": "SVG Checker \u2014 Validate and Inspect SVG Files Online | TOOL KRAFT",
    "seoDesc": "Check any SVG file in seconds: viewBox, dimensions, element breakdown and a safety report. Free SVG validation that runs entirely in your browser \u2014 no uploads.",
    "seoSections": [
      {
        "h": "How to check an SVG file for errors",
        "ps": [
          "An SVG file is XML, so checking one means two things: is the markup well-formed, and will it actually render the way you expect? A file can parse without errors and still look broken because of a missing viewBox, absolute pixel sizes where relative ones were intended, or id attributes that clash when the file is inlined into a page.",
          "The usual suspects: an unclosed tag or stray character that stops the whole file from parsing; a missing or mismatched viewBox, which makes the image scale unpredictably in different containers; oversized decimal coordinates that needlessly bloat the file; and embedded scripts or external references, which many contexts block for security reasons.",
          "Paste or load an SVG into the checker and it reads the markup locally, reporting the viewBox, the rendered dimensions, an element-by-element breakdown, and a safety report that flags scripts and other risky parts \u2014 with no upload anywhere."
        ]
      }
    ],    "icon": "SVG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "spacing-calculator",
    "title": "Spacing Calculator",
    "category": "design",
    "desc": "px ⇄ rem and spacing scales as CSS tokens.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "text-shadow-generator",
    "title": "Text Shadow Generator",
    "category": "design",
    "desc": "Layered, 3D and neo-brutal text shadows.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "glassmorphism-generator",
    "title": "Glassmorphism Generator",
    "category": "design",
    "desc": "Frosted-glass cards with backdrop blur.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "neumorphism-generator",
    "title": "Neumorphism Generator",
    "category": "design",
    "desc": "Soft UI surfaces: flat, concave, convex, pressed.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "neo-brutalism-generator",
    "title": "Neo-Brutalism Generator",
    "category": "design",
    "desc": "Thick borders, hard shadows and tactile states.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-button-generator",
    "title": "CSS Button Generator",
    "category": "design",
    "desc": "Solid, outline, soft and neo-brutal buttons with hover states.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-blob-generator",
    "title": "CSS Blob Generator",
    "category": "design",
    "desc": "Organic blob shapes with pure border-radius.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-noise-generator",
    "title": "CSS Noise Generator",
    "category": "design",
    "desc": "Grain texture as a tiny inline SVG.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "clamp-generator",
    "title": "CSS clamp() Generator",
    "category": "design",
    "desc": "Fluid font sizes and spacing between two viewport widths.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "responsive-font-calculator",
    "title": "Responsive Font Calculator",
    "category": "design",
    "desc": "Font size that scales with the viewport, as clamp().",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "color-blindness-simulator",
    "title": "Color Blindness Simulator",
    "category": "design",
    "desc": "See images and palettes as people with color vision deficiencies do.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "background-generator",
    "title": "Background Generator",
    "category": "design",
    "desc": "Wallpapers: mesh, gradients, noise and patterns at any size.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mesh-gradient-generator",
    "title": "Mesh Gradient Generator",
    "category": "design",
    "desc": "Soft, blended multi-color gradients.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "pattern-generator",
    "title": "Pattern Generator",
    "category": "design",
    "desc": "Dots, grids, stripes, waves, checks and geometric patterns.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "noise-texture-generator",
    "title": "Noise Texture Generator",
    "category": "design",
    "desc": "Grainy textures as PNG.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "css-pattern-generator",
    "title": "CSS Pattern Generator",
    "category": "design",
    "desc": "Patterns you can copy as pure CSS backgrounds.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "px-to-rem",
    "title": "px ⇄ rem / em Converter",
    "category": "design",
    "desc": "Pixels to rem and em (and back) for any root size.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "viewport-calculator",
    "title": "Viewport Unit Calculator",
    "category": "design",
    "desc": "vw, vh, vmin and vmax to pixels.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "grid-calculator",
    "title": "8px Grid Calculator",
    "category": "design",
    "desc": "Snap sizes to an 8-point (or any) grid.",
    "icon": "GRD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "golden-ratio",
    "title": "Golden Ratio Calculator",
    "category": "design",
    "desc": "Split a size by φ and build a golden type scale.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "batch-images",
    "title": "Batch Image Processor",
    "category": "files",
    "desc": "Resize, convert and compress many images to a ZIP.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ]
  },
  {
    "id": "file-inspector",
    "title": "File Inspector",
    "category": "files",
    "desc": "Type, signature, metadata and hex for any file.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "*"
    ]
  },
  {
    "id": "zip-tool",
    "title": "ZIP Extractor",
    "category": "files",
    "desc": "Browse a ZIP and extract selected files.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "zip-create",
    "title": "ZIP Creator",
    "category": "files",
    "desc": "Bundle files and folders into a ZIP.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "file-type-detector",
    "title": "File Type Detector",
    "category": "files",
    "desc": "Identify a file by its contents, not its name.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "file-size-analyzer",
    "title": "File Size Analyzer",
    "category": "files",
    "desc": "See what takes up space in a folder.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "batch-rename",
    "title": "Batch Rename",
    "category": "files",
    "desc": "Rename many files with patterns, then download as ZIP.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "BATCH",
      "OFFLINE"
    ]
  },
  {
    "id": "duplicate-files",
    "title": "Duplicate File Finder",
    "category": "files",
    "desc": "Find identical files by content hash.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "file-compare",
    "title": "File Compare",
    "category": "files",
    "desc": "Check whether two files are byte-for-byte identical.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "folder-inspector",
    "title": "Folder Overview",
    "category": "files",
    "desc": "Count files by type across a dropped folder.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "zip-browser",
    "title": "Archive Browser",
    "category": "files",
    "desc": "Look inside ZIP files without extracting.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "hex-viewer",
    "title": "Hex Viewer",
    "category": "files",
    "desc": "Raw bytes of any file in hex and ASCII, with search and an inspector.",
    "icon": "FIL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FILES",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "*"
    ]
  },
  {
    "id": "unix-timestamp",
    "title": "Unix Timestamp",
    "category": "utilities",
    "desc": "Current epoch time and conversions.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "aspect-ratio",
    "title": "Aspect Ratio Calculator",
    "category": "utilities",
    "desc": "Calculate and scale dimensions by ratio.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "scientific-calculator-pro",
    "title": "Scientific Calculator Pro",
    "category": "utilities",
    "desc": "Full scientific calculator: trig, logs, powers, roots, factorials, nCr, memory and history.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "unit-converter",
    "title": "Unit Converter",
    "category": "utilities",
    "desc": "Length, mass, temperature, data, speed and more.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "length-converter",
    "title": "Length Converter",
    "category": "utilities",
    "desc": "Convert length units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "weight-converter",
    "title": "Weight Converter",
    "category": "utilities",
    "desc": "Convert weight units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "temperature-converter",
    "title": "Temperature Converter",
    "category": "utilities",
    "desc": "Convert temperature units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "speed-converter",
    "title": "Speed Converter",
    "category": "utilities",
    "desc": "Convert speed units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "area-converter",
    "title": "Area Converter",
    "category": "utilities",
    "desc": "Convert area units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "volume-converter",
    "title": "Volume Converter",
    "category": "utilities",
    "desc": "Convert volume units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "bytes-converter",
    "title": "Bytes Converter",
    "category": "utilities",
    "desc": "Convert bytes units instantly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "percentage-calculator",
    "title": "Percentage Calculator",
    "category": "utilities",
    "desc": "Percent of, what percent, change and difference.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "percentage-change",
    "title": "Percentage Change",
    "category": "utilities",
    "desc": "Increase or decrease between two values.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ratio-calculator",
    "title": "Ratio Calculator",
    "category": "utilities",
    "desc": "Simplify ratios and solve a : b = c : x.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "compound-interest",
    "title": "Compound Interest",
    "category": "utilities",
    "desc": "Growth with contributions, year by year.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/compound-interest/",
      "anchor": "Centwise's compound-interest calculator",
      "text": "Prefer a finance-focused view of the same numbers? [[Centwise's compound-interest calculator]] breaks down interest vs principal over the full schedule."
    }
  },
  {
    "id": "cagr-calculator",
    "title": "CAGR Calculator",
    "category": "utilities",
    "desc": "Compound annual growth rate between two values.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/average-return/",
      "anchor": "average-return calculator",
      "text": "CAGR smooths growth into one rate; if you also want the plain mean of yearly returns, Centwise's [[average-return calculator]] shows the difference."
    }
  },
  {
    "id": "loan-calculator",
    "title": "Loan Calculator",
    "category": "utilities",
    "desc": "Monthly payment, total interest and amortization.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/loan/",
      "anchor": "loan calculator with amortization",
      "text": "For comparing lenders before you commit, the [[loan calculator with amortization]] on Centwise lays out payment schedules in a finance-friendly format."
    }
  },
  {
    "id": "emi-calculator",
    "title": "EMI Calculator",
    "category": "utilities",
    "desc": "Equated monthly installment for any loan.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "discount-calculator",
    "title": "Discount Calculator",
    "category": "utilities",
    "desc": "Sale price, savings and stacked discounts.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/discount/",
      "anchor": "Centwise's discount calculator",
      "text": "Stacked offers and coupon codes get messy fast \u2014 [[Centwise's discount calculator]] untangles stacked percentage and fixed discounts."
    }
  },
  {
    "id": "tip-calculator",
    "title": "Tip Calculator",
    "category": "utilities",
    "desc": "Tip and split the bill.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "time-calculator",
    "title": "Time Calculator",
    "category": "utilities",
    "desc": "Add and subtract hours, minutes and seconds.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "date-difference",
    "title": "Date Difference",
    "category": "utilities",
    "desc": "Days, weeks and business days between dates.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "timezone-converter",
    "title": "Time Zone Converter",
    "category": "utilities",
    "desc": "Compare a moment across time zones.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "dpi-calculator",
    "title": "DPI & Print Size",
    "category": "utilities",
    "desc": "Pixels, inches and DPI for printing.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "resolution-calculator",
    "title": "Resolution Calculator",
    "category": "utilities",
    "desc": "Megapixels, aspect ratio and pixel density.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "scientific-calculator",
    "title": "Scientific Calculator",
    "category": "utilities",
    "desc": "Trigonometry, logs, powers, factorials and history.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "simple-interest",
    "title": "Simple Interest",
    "category": "utilities",
    "desc": "Interest on a principal without compounding.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sip-calculator",
    "title": "SIP Calculator",
    "category": "utilities",
    "desc": "Future value of a monthly investment plan.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "inflation-calculator",
    "title": "Inflation Calculator",
    "category": "utilities",
    "desc": "Future cost and purchasing power over time.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "savings-goal",
    "title": "Savings Goal Calculator",
    "category": "utilities",
    "desc": "How long until you reach a savings target.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "rule-of-72",
    "title": "Rule of 72",
    "category": "utilities",
    "desc": "Years for an investment to double.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "unit-price",
    "title": "Unit Price Comparison",
    "category": "utilities",
    "desc": "Which pack is better value per gram, ml or piece.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "vat-calculator",
    "title": "VAT / GST / Sales Tax",
    "category": "utilities",
    "desc": "Add or remove tax from a price.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/vat/",
      "anchor": "Centwise's VAT calculator",
      "text": "Need VAT broken out per rate or per line? [[Centwise's VAT calculator]] covers multi-rate VAT alongside this single-rate add/remove."
    }
  },
  {
    "id": "average-calculator",
    "title": "Average Calculator",
    "category": "utilities",
    "desc": "Mean, sum and count of a list of numbers.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "weighted-average",
    "title": "Weighted Average",
    "category": "utilities",
    "desc": "Average where each value has a weight.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "prime-checker",
    "title": "Prime Number Checker",
    "category": "utilities",
    "desc": "Is it prime? Prime factorization and the next prime.",
    "seoTitle": "Prime Number Checker \u2014 Is This Number Prime? | TOOL KRAFT",
    "seoDesc": "Paste any number to see instantly whether it is prime, with the prime factorization and the next prime after it. Free, no signup, runs entirely in your browser.",
    "seoSections": [
      {
        "h": "How to check if a number is prime",
        "ps": [
          "A prime number is a whole number greater than 1 whose only divisors are 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23 and so on. By definition 1 is not prime, and 0 and negative numbers are excluded too.",
          "The direct method is trial division: try dividing the number n by every whole number from 2 up to the square root of n. If none divides it evenly, n is prime. The square-root cutoff is enough because whenever n = a \u00d7 b, at least one of the two factors is at most \u221an, so anything beyond that would only repeat work you have already done.",
          "Quick divisibility rules settle most small cases: an even last digit means divisible by 2; a digit sum divisible by 3 means divisible by 3; a last digit of 0 or 5 means divisible by 5. For 7, double the last digit, subtract it from the rest, and repeat until the result is small enough to judge \u2014 for example 203 becomes 20 \u2212 6 = 14, which is divisible by 7, so 203 is not prime.",
          "Enter any number in the checker above and it runs these tests for you, reporting whether the number is prime, its prime factorization when it is not, and the next prime after it \u2014 all computed locally in your browser."
        ]
      }
    ],    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "gcd-lcm",
    "title": "GCD & LCM Calculator",
    "category": "utilities",
    "desc": "Greatest common divisor and least common multiple.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "factorial-calculator",
    "title": "Factorial Calculator",
    "category": "utilities",
    "desc": "Exact n! for large numbers.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "exponent-calculator",
    "title": "Exponent & Root Calculator",
    "category": "utilities",
    "desc": "Powers and nth roots.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "logarithm-calculator",
    "title": "Logarithm Calculator",
    "category": "utilities",
    "desc": "log in any base, ln and log₂.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "modulo-calculator",
    "title": "Modulo Calculator",
    "category": "utilities",
    "desc": "Modulo vs. remainder, and the integer quotient.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "quadratic-solver",
    "title": "Quadratic Equation Solver",
    "category": "utilities",
    "desc": "Real and complex roots of ax² + bx + c.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "fraction-calculator",
    "title": "Fraction Calculator",
    "category": "utilities",
    "desc": "Add, subtract, multiply and divide fractions.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "split-bill",
    "title": "Split Bill Calculator",
    "category": "utilities",
    "desc": "Split a bill and tip between people.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "proportion-calculator",
    "title": "Proportion Calculator",
    "category": "utilities",
    "desc": "Solve a : b = c : x and simplify ratios.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "mortgage-calculator",
    "title": "Mortgage Calculator",
    "category": "utilities",
    "desc": "Monthly payment, total interest and amortization.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/mortgage/",
      "anchor": "mortgage calculator on Centwise",
      "text": "House math has extra moving parts \u2014 property tax, insurance, PMI. The [[mortgage calculator on Centwise]] folds those into the monthly payment."
    }
  },
  {
    "id": "world-clock",
    "title": "World Clock",
    "category": "utilities",
    "desc": "Current time across cities and time zones.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "qr-generator",
    "title": "QR Code Generator",
    "category": "utilities",
    "desc": "Links, text, Wi-Fi, contacts and more, PNG or SVG.",
    "icon": "QR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "wifi-qr",
    "title": "Wi-Fi QR Code",
    "category": "utilities",
    "desc": "Let guests join your Wi-Fi by scanning.",
    "icon": "QR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "vcard-qr",
    "title": "Contact QR Code (vCard)",
    "category": "utilities",
    "desc": "A scannable business card.",
    "icon": "QR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "qr-scanner",
    "title": "QR Code Scanner",
    "category": "utilities",
    "desc": "Read QR codes from images, screenshots or your camera.",
    "icon": "QR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "barcode-generator",
    "title": "Barcode Generator",
    "category": "utilities",
    "desc": "Code 128, EAN-13, UPC-A, EAN-8 and Code 39.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ean-barcode",
    "title": "EAN-13 Barcode",
    "category": "utilities",
    "desc": "Retail product barcodes with automatic check digit.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "upc-barcode",
    "title": "UPC-A Barcode",
    "category": "utilities",
    "desc": "US/Canada retail barcodes.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "week-number",
    "title": "Week Number",
    "category": "utilities",
    "desc": "ISO week number, day of year and week date ranges.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "iso-8601-formatter",
    "title": "ISO 8601 Formatter",
    "category": "utilities",
    "desc": "A date in ISO 8601, RFC 2822, Unix and more.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "relative-time",
    "title": "Relative Time",
    "category": "utilities",
    "desc": "“3 days ago” or “in 2 hours” for any date.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "countdown-timer",
    "title": "Countdown",
    "category": "utilities",
    "desc": "Live countdown to (or time since) any date.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "duration-calculator",
    "title": "Duration Calculator",
    "category": "utilities",
    "desc": "Add durations like 1h 30m + 2:20:00, convert to ISO 8601.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "working-days",
    "title": "Working Days Calculator",
    "category": "utilities",
    "desc": "Business days between dates, skipping weekends and holidays.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "add-days",
    "title": "Add / Subtract Days",
    "category": "utilities",
    "desc": "The date N days before or after another.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "random-number",
    "title": "Random Number Generator",
    "category": "utilities",
    "desc": "Secure random numbers in any range, unique or sorted.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "random-color",
    "title": "Random Color Generator",
    "category": "utilities",
    "desc": "Random colors with HEX, RGB and HSL.",
    "icon": "CLR",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "random-name",
    "title": "Random Name Generator",
    "category": "utilities",
    "desc": "Made-up names and usernames for testing.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "random-picker",
    "title": "Random Picker",
    "category": "utilities",
    "desc": "Pick winners or shuffle a list fairly.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "dice-roller",
    "title": "Dice Roller & Coin Flip",
    "category": "utilities",
    "desc": "Roll any dice (d4–d100) or flip a coin.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "number-base-converter",
    "title": "Number Base Converter",
    "category": "utilities",
    "desc": "Binary, octal, decimal, hex and any base 2–36, any size.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "roman-numerals",
    "title": "Roman Numeral Converter",
    "category": "utilities",
    "desc": "Numbers to Roman numerals and back (1–3999).",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "number-to-words",
    "title": "Number to Words",
    "category": "utilities",
    "desc": "Write any number out in English words.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "amount-in-words",
    "title": "Amount in Words (Cheque Writer)",
    "category": "utilities",
    "desc": "Money amounts written out for cheques and invoices.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "stopwatch",
    "title": "Stopwatch",
    "category": "utilities",
    "desc": "Precise stopwatch with lap times.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "timer",
    "title": "Countdown Timer",
    "category": "utilities",
    "desc": "Minutes-and-seconds timer with an alarm.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "pomodoro-timer",
    "title": "Pomodoro Timer",
    "category": "utilities",
    "desc": "Focus and break rounds (25/5/15) with sound.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "bmi-calculator",
    "title": "BMI Calculator",
    "category": "utilities",
    "desc": "Body mass index and the healthy weight range for your height.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "calorie-calculator",
    "title": "Calorie Calculator (TDEE)",
    "category": "utilities",
    "desc": "Daily calories to maintain, lose or gain weight.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "age-calculator",
    "title": "Age Calculator",
    "category": "utilities",
    "desc": "Exact age in years, months and days, and the next birthday.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "fuel-cost-calculator",
    "title": "Fuel Cost Calculator",
    "category": "utilities",
    "desc": "Trip fuel cost from distance, economy and price.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "electricity-cost-calculator",
    "title": "Electricity Cost Calculator",
    "category": "utilities",
    "desc": "Running cost of a device per day, month and year.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "pace-calculator",
    "title": "Running Pace Calculator",
    "category": "utilities",
    "desc": "Pace, speed and race-time predictions.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "UTILITIES",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "invoice-generator",
    "title": "Invoice Generator",
    "category": "business",
    "desc": "Professional invoices with line items, tax and discounts, saved as PDF.",
    "icon": "DOC",
    "theme": "theme-yellow",
    "btnClass": "btn-yellow",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/invoice/",
      "anchor": "Centwise's invoice calculator",
      "text": "Putting together a billable job? [[Centwise's invoice calculator]] adds line-item tax and totals on top of the PDF you export here."
    }
  },
  {
    "id": "receipt-generator",
    "title": "Receipt Generator",
    "category": "business",
    "desc": "Payment receipts as printable PDFs.",
    "icon": "DOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "quote-generator",
    "title": "Quote / Estimate Generator",
    "category": "business",
    "desc": "Price quotes with validity dates.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "bill-generator",
    "title": "Simple Bill Generator",
    "category": "business",
    "desc": "A quick bill for a customer.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "expense-report",
    "title": "Expense Report",
    "category": "business",
    "desc": "Itemized expenses for reimbursement.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/budget/",
      "anchor": "a monthly budget planner",
      "text": "Reimbursements add up faster than they look. [[a monthly budget planner]] like Centwise's budget calculator helps you see where the reimbursed amounts actually go."
    }
  },
  {
    "id": "packing-slip",
    "title": "Packing Slip",
    "category": "business",
    "desc": "Shipment contents without prices.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "profit-margin",
    "title": "Profit Margin Calculator",
    "category": "business",
    "desc": "Margin, markup and profit from cost and price.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/margin/",
      "anchor": "Centwise's margin calculator",
      "text": "Once you know your margin here, [[Centwise's margin calculator]] is handy for stress-testing different sale prices side by side."
    }
  },
  {
    "id": "markup-calculator",
    "title": "Markup Calculator",
    "category": "business",
    "desc": "Selling price from cost and markup.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "break-even-calculator",
    "title": "Break-even Calculator",
    "category": "business",
    "desc": "Units and revenue needed to cover costs.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/payback-period/",
      "anchor": "payback-period calculator",
      "text": "After you break even, the next question is when the investment pays itself back \u2014 Centwise's [[payback-period calculator]] answers exactly that."
    }
  },
  {
    "id": "revenue-calculator",
    "title": "Revenue Calculator",
    "category": "business",
    "desc": "Revenue now and projected with monthly growth.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "commission-calculator",
    "title": "Commission Calculator",
    "category": "business",
    "desc": "Sales commission and total earnings.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/commission/",
      "anchor": "Centwise's commission calculator",
      "text": "If your deal is commission-based instead of flat pay, [[Centwise's commission calculator]] handles tiered rates and total earnings."
    }
  },
  {
    "id": "salary-calculator",
    "title": "Hourly ↔ Annual Salary",
    "category": "business",
    "desc": "Convert between hourly, weekly, monthly and yearly pay.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/take-home-paycheck/",
      "anchor": "take-home-paycheck calculator",
      "text": "Gross pay is only half the story; the [[take-home-paycheck calculator]] on Centwise estimates what lands in your account after tax withholdings."
    }
  },
  {
    "id": "roi-calculator",
    "title": "ROI Calculator",
    "category": "business",
    "desc": "Return on investment, with annualized return.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ],
    "xref": {
      "url": "https://centwise.cc/roi/",
      "anchor": "ROI calculator on Centwise",
      "text": "Want the same math against other asset types? The [[ROI calculator on Centwise]] compares returns across investments you don't control from code."
    }
  },
  {
    "id": "roas-calculator",
    "title": "ROAS Calculator",
    "category": "business",
    "desc": "Return on ad spend.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "conversion-rate",
    "title": "Conversion Rate Calculator",
    "category": "business",
    "desc": "Conversions as a share of visitors.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "ctr-calculator",
    "title": "CTR Calculator",
    "category": "business",
    "desc": "Click-through rate from impressions and clicks.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cpm-calculator",
    "title": "CPM Calculator",
    "category": "business",
    "desc": "Cost per thousand impressions.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cpc-calculator",
    "title": "CPC Calculator",
    "category": "business",
    "desc": "Cost per click.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "invoice-hours",
    "title": "Timesheet to Invoice",
    "category": "business",
    "desc": "Turn hours × rate into an invoice.",
    "icon": "DOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "purchase-order",
    "title": "Purchase Order Generator",
    "category": "business",
    "desc": "Purchase orders to send to suppliers.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "proforma-invoice",
    "title": "Proforma Invoice",
    "category": "business",
    "desc": "A preliminary invoice for quotes and customs.",
    "icon": "DOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "credit-note",
    "title": "Credit Note",
    "category": "business",
    "desc": "Credit notes for refunds and invoice corrections.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "freelance-rate-calculator",
    "title": "Freelance Rate Calculator",
    "category": "business",
    "desc": "Hourly and day rate from your income goal, costs and tax.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUSINESS",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "social-image-maker",
    "title": "Social Image Maker",
    "category": "social",
    "desc": "Post images for every platform, photo, background, headline.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "social-image-resizer",
    "title": "Social Image Resizer",
    "category": "social",
    "desc": "Fit a photo to any platform size with safe areas.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "instagram-post-image",
    "title": "Instagram Post (1080×1080)",
    "category": "social",
    "desc": "Square posts.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "instagram-story-image",
    "title": "Instagram Story (1080×1920)",
    "category": "social",
    "desc": "Stories and Reels covers with safe areas.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "x-post-image",
    "title": "X / Twitter Post Image (1600×900)",
    "category": "social",
    "desc": "In-feed images that don’t get cropped.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "x-header-image",
    "title": "X / Twitter Header (1500×500)",
    "category": "social",
    "desc": "Profile header with avatar overlap guide.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "linkedin-post-image",
    "title": "LinkedIn Post (1200×627)",
    "category": "social",
    "desc": "Feed images and article covers.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "linkedin-banner-image",
    "title": "LinkedIn Banner (1584×396)",
    "category": "social",
    "desc": "Profile background banner.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "youtube-thumbnail-image",
    "title": "YouTube Thumbnail (1280×720)",
    "category": "social",
    "desc": "Bold thumbnails with big readable text.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "youtube-banner-image",
    "title": "YouTube Banner (2560×1440)",
    "category": "social",
    "desc": "Channel art with the TV/desktop/mobile safe area.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "og-image-maker",
    "title": "Open Graph Image (1200×630)",
    "category": "social",
    "desc": "Link-preview images for websites and blogs.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "profile-picture-maker",
    "title": "Profile Picture Maker",
    "category": "social",
    "desc": "Square or round avatars from any photo.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "social-character-counter",
    "title": "Social Character Counter",
    "category": "social",
    "desc": "Live limits for X, Instagram, LinkedIn, TikTok, YouTube, SEO and SMS.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SOCIAL",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "caption-formatter",
    "title": "Caption Formatter",
    "category": "social",
    "desc": "Instagram-safe line breaks and tidy hashtags.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "line-break-formatter",
    "title": "Line Break Formatter",
    "category": "social",
    "desc": "Keep blank lines in Instagram and LinkedIn posts.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "hashtag-formatter",
    "title": "Hashtag Formatter",
    "category": "social",
    "desc": "Turn words into clean, unique #CamelCase hashtags.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "FORMAT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "thread-splitter",
    "title": "Thread Splitter",
    "category": "social",
    "desc": "Split long text into numbered posts for X, Threads, Bluesky or Mastodon.",
    "icon": "SOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SPLIT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "password-generator",
    "title": "Password Generator",
    "category": "security",
    "desc": "Strong random passwords with entropy estimate.",
    "icon": "KEY",
    "theme": "theme-coral",
    "btnClass": "btn-coral",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "passphrase-generator",
    "title": "Passphrase Generator",
    "category": "security",
    "desc": "Memorable multi-word passphrases.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "random-string",
    "title": "Random String Generator",
    "category": "security",
    "desc": "Random strings from any character set.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "secret-generator",
    "title": "Secret Key Generator",
    "category": "security",
    "desc": "256-bit keys as hex, Base64 or Base64URL.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "exif-viewer",
    "title": "EXIF Viewer",
    "category": "security",
    "desc": "See exactly what your photos reveal.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "exif-remover",
    "title": "EXIF Remover",
    "category": "security",
    "desc": "Remove location and camera data from photos.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "text-redactor",
    "title": "Text Redactor",
    "category": "security",
    "desc": "Black out emails, phone numbers, cards and names.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "jwt-inspect",
    "title": "Token Inspector",
    "category": "security",
    "desc": "Check a JWT’s claims and expiry before using it.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "random-hex",
    "title": "Random Hex Generator",
    "category": "security",
    "desc": "Secure random hexadecimal strings.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "random-base64",
    "title": "Random Base64 / Key Generator",
    "category": "security",
    "desc": "Secure random bytes as hex, Base64 and Base64URL.",
    "icon": "64",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "pin-generator",
    "title": "PIN Generator",
    "category": "security",
    "desc": "Random numeric PINs.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "file-hash",
    "title": "File Hash / Checksum",
    "category": "security",
    "desc": "SHA-256, SHA-384, SHA-512 and SHA-1 of any file, verify downloads.",
    "icon": "256",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ],
    "accepts": [
      "*"
    ]
  },
  {
    "id": "encrypt-file",
    "title": "Encrypt File",
    "category": "security",
    "desc": "Lock any file with a password (AES-256-GCM).",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "decrypt-file",
    "title": "Decrypt File",
    "category": "security",
    "desc": "Open a .enc file encrypted with Encrypt File.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "encrypt-text",
    "title": "Encrypt Text",
    "category": "security",
    "desc": "Turn a message into password-protected Base64.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "decrypt-text",
    "title": "Decrypt Text",
    "category": "security",
    "desc": "Read a message encrypted with Encrypt Text.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SECURITY",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "totp-generator",
    "title": "2FA Code Generator (TOTP)",
    "category": "security",
    "desc": "Live authenticator codes from a secret or otpauth:// link, plus setup QR codes.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "key-pair-generator",
    "title": "Key Pair Generator",
    "category": "security",
    "desc": "Ed25519, RSA and ECDSA keys as OpenSSH, PEM and JWK.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "ssh-key-generator",
    "title": "SSH Key Generator",
    "category": "security",
    "desc": "id_ed25519 / id_rsa key pairs ready for ~/.ssh and GitHub.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "rsa-key-generator",
    "title": "RSA Key Generator",
    "category": "security",
    "desc": "2048–4096-bit RSA keys in PEM (SPKI / PKCS#8).",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "audio-inspector",
    "title": "Audio Inspector",
    "category": "media",
    "desc": "Format, duration, sample rate, tags and waveform.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-waveform",
    "title": "Waveform Viewer",
    "category": "media",
    "desc": "Render a waveform image for any audio file.",
    "seoTitle": "Audio Waveform Generator — Visualize Sound Online | TOOL KRAFT",
    "seoDesc": "Visualize any audio file as a waveform with duration, channels, sample rate and peak level, then download the waveform as a PNG. Runs locally in your browser.",
    "seoSections": [
          {
                "h": "What a waveform tells you",
                "ps": [
                      "A waveform is the amplitude of your audio over time. Tall sections are loud passages, flat sections are silence, and the overall shape shows structure: song intros, speech pauses, applause at the end of a recording. Producers use it to spot clipping or dead air at a glance.",
                      "Alongside the drawing, the tool reports the real facts of the file: duration, mono or stereo, sample rate in kHz, sample count, and the peak level in dBFS — a peak at 0 dB means the file touches digital full scale, while a very low peak means it will need volume normalization.",
                      "The waveform image downloads as a PNG, handy for podcast show notes, presentations or documentation. To cut a clip based on what you see, use the [Audio Trimmer](t:audio-trimmer)."
                ]
          }
    ],
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-trimmer",
    "title": "Audio Trimmer",
    "category": "media",
    "desc": "Cut a section of audio and save it as WAV.",
    "seoTitle": "Audio Trimmer — Cut MP3 & WAV Files Online | TOOL KRAFT",
    "seoDesc": "Cut a clip from any audio file with a visual waveform: set the start and end, preview the selection, and export as WAV. All in your browser, no upload.",
    "seoSections": [
          {
                "h": "How to cut a song or voice recording",
                "ps": [
                      "Load a file and its waveform appears — loud passages rise, quiet ones fall — so you can see verse boundaries, silence and speech gaps instead of guessing from numbers. The yellow band marks your selection: drag the Start and End sliders to cover the part you want to keep.",
                      "Preview the selection before exporting to check the cut points, then export. The result is a 16-bit WAV built from the decoded samples, which is lossless for the region you selected — no extra compression artifacts on top of the ones your source file already has.",
                      "WAV is uncompressed, so long clips make big files. If you need a smaller MP3 or M4A afterwards, re-encode it in your usual audio app — doing that honestly requires an MP3 encoder, which this page deliberately does not pretend to be."
                ]
          }
    ],
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-inspector",
    "title": "Video Metadata",
    "category": "media",
    "desc": "Duration, resolution and frame preview.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-frames",
    "title": "Video Frame Extractor",
    "category": "media",
    "desc": "Save frames at any time or interval as images.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-thumbnails",
    "title": "Video Thumbnails",
    "category": "media",
    "desc": "A grid of evenly spaced thumbnails from a video.",
    "seoTitle": "Video Thumbnail Maker — Grab Frames as PNG | TOOL KRAFT",
    "seoDesc": "Grab evenly spaced frames from any video as PNG thumbnails — perfect for YouTube thumbnails, previews and storyboards. Runs locally in your browser.",
    "seoSections": [
          {
                "h": "Choosing good thumbnail frames",
                "ps": [
                      "A single frame rarely captures a video at its best, so this tool grabs several — one, four, six, up to twelve — evenly spaced across the timeline. You pick the sharpest, best-lit one and delete the rest, instead of scrubbing through the whole video hunting for a moment.",
                      "Frames are captured at the resolution you choose (480, 720 or 1080 px wide) straight from the decoded video, so what you download is exactly what the camera recorded at that moment, as a lossless PNG. Everything happens locally: the video is read from your disk and drawn onto a canvas, never uploaded.",
                      "For editing or resizing the picked frame, the [Image Resizer](t:image-resize) handles dimensions and the [Image Compressor](t:image-compress) shrinks it for the web."
                ]
          }
    ],
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-to-gif",
    "title": "Video to GIF",
    "category": "media",
    "desc": "Turn a short clip into an animated GIF.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "gif-frames",
    "title": "GIF Frame Extractor",
    "category": "media",
    "desc": "Split an animated GIF into individual frames.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-spectrogram",
    "title": "Audio Spectrogram",
    "category": "media",
    "desc": "See frequencies over time; find the dominant pitch.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "extract-audio",
    "title": "Extract Audio from Video",
    "category": "media",
    "desc": "Save a video’s soundtrack as WAV (trim and fade optional).",
    "seoTitle": "Extract Audio from Video — Save Sound as WAV | TOOL KRAFT",
    "seoDesc": "Pull the audio track out of MP4, WebM and other video files and save it as a WAV, entirely in your browser. No uploads, free, no signup.",
    "seoSections": [
          {
                "h": "How audio extraction works here",
                "ps": [
                      "Your browser already knows how to decode the audio track inside video containers like MP4 (AAC audio) and WebM (Opus or Vorbis). This tool feeds the video file to the browser's decoder, keeps only the audio samples, and writes them to an uncompressed 16-bit WAV — the video frames are simply never touched.",
                      "That means the whole job runs on your device: a confidential recording, a client interview or a lecture video can be turned into audio without a byte of it reaching a server. The output quality matches the source track — a 128 kbps AAC soundtrack stays exactly as detailed as it was, no more.",
                      "If the browser cannot decode the track (rare codecs, DRM-protected streams), the tool says so rather than producing a silent file. For trimming the extracted audio, the [Audio Trimmer](t:audio-trimmer) works directly on the WAV."
                ]
          }
    ],
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-volume",
    "title": "Change Audio Volume",
    "category": "media",
    "desc": "Make audio louder or quieter, with fades.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-fade",
    "title": "Audio Fade In / Out",
    "category": "media",
    "desc": "Add smooth fades to a clip.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-trim",
    "title": "Trim Video",
    "category": "media",
    "desc": "Cut a clip out of a video and save it (re-encoded in real time).",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-crop",
    "title": "Crop Video",
    "category": "media",
    "desc": "Crop to 1:1, 9:16, 4:5 or 16:9.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-compress",
    "title": "Compress Video",
    "category": "media",
    "desc": "Smaller video by lowering resolution and bitrate.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "COMPRESS",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-resize",
    "title": "Resize Video",
    "category": "media",
    "desc": "Scale a video down to any size.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "mute-video",
    "title": "Remove Audio from Video",
    "category": "media",
    "desc": "A silent copy of your video.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "gif-maker-media",
    "title": "Images to GIF",
    "category": "media",
    "desc": "Turn a set of images into an animated GIF.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "screen-recorder",
    "title": "Screen Recorder",
    "category": "media",
    "desc": "Record your screen, a window or a tab, with mic and system audio.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "webcam-recorder",
    "title": "Webcam Recorder",
    "category": "media",
    "desc": "Record video from your camera and microphone.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "voice-recorder",
    "title": "Voice Recorder",
    "category": "media",
    "desc": "Record audio from your microphone, save as WebM/M4A or WAV.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "webcam-photo",
    "title": "Webcam Photo",
    "category": "media",
    "desc": "Take photos with your camera, with a countdown.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-speed",
    "title": "Change Audio Speed",
    "category": "media",
    "desc": "Speed up or slow down audio (pitch follows, like a tape).",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-tempo",
    "title": "Change Tempo (Keep Pitch)",
    "category": "media",
    "desc": "Faster or slower audio without the chipmunk effect.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-pitch",
    "title": "Pitch Shifter",
    "category": "media",
    "desc": "Shift pitch up or down in semitones, keeping the length.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "reverse-audio",
    "title": "Reverse Audio",
    "category": "media",
    "desc": "Play a recording backwards.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "normalize-audio",
    "title": "Normalize Audio",
    "category": "media",
    "desc": "Raise the level so the loudest peak hits a target.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "remove-silence",
    "title": "Remove Silence",
    "category": "media",
    "desc": "Cut long pauses and trim silent starts and ends.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "stereo-to-mono",
    "title": "Stereo ↔ Mono",
    "category": "media",
    "desc": "Mix to mono, duplicate to stereo, swap or extract channels.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-converter",
    "title": "Audio to WAV Converter",
    "category": "media",
    "desc": "Convert MP3, M4A, Ogg, FLAC or video audio to WAV (16/24/32-bit, any sample rate).",
    "seoTitle": "Audio Converter to WAV — Convert Audio Online Free | TOOL KRAFT",
    "seoDesc": "Convert MP3, M4A, OGG and more to 16-bit WAV, with optional resampling to 48/44.1/22 kHz. Decoding happens in your browser — no uploads.",
    "seoSections": [
          {
                "h": "Why convert to WAV",
                "ps": [
                      "WAV is uncompressed PCM: every editing app, DAW, and most hardware accepts it, and there is no second generation of lossy compression stacked on your source file. Converting MP3 or M4A to WAV does not restore quality the encoder threw away — but it gives editors a clean, artifact-free container to work from.",
                      "Sample rate matters at the edges of the pipeline: 48 kHz is the video and podcast standard, 44.1 kHz is CD and most music distribution, and 22.05 kHz suits voice memos. Resampling happens through the browser's high-quality offline audio context, and the output is 16-bit PCM.",
                      "Expect the WAV to be much larger than the source — that is the point of losing compression. To visualize or cut the result, the [Audio Waveform](t:audio-waveform) and [Audio Trimmer](t:audio-trimmer) tools work on the same decoded audio."
                ]
          }
    ],
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "audio-joiner",
    "title": "Audio Joiner",
    "category": "media",
    "desc": "Merge several audio files into one, with gaps or crossfades.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "tone-generator",
    "title": "Tone Generator",
    "category": "media",
    "desc": "Sine, square, saw and triangle tones at any frequency.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "noise-generator",
    "title": "White / Pink / Brown Noise",
    "category": "media",
    "desc": "Noise for focus, sleep or acoustic testing.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "frequency-sweep",
    "title": "Frequency Sweep",
    "category": "media",
    "desc": "A tone gliding from low to high, test speakers and hearing.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "binaural-beats",
    "title": "Binaural Beats",
    "category": "media",
    "desc": "Slightly different tones in each ear (headphones).",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "dtmf-generator",
    "title": "DTMF Tone Generator",
    "category": "media",
    "desc": "Telephone keypad tones for any number.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "metronome",
    "title": "Metronome",
    "category": "media",
    "desc": "Accurate clicks with accents, 30–260 BPM.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-rotate",
    "title": "Rotate / Flip Video",
    "category": "media",
    "desc": "Turn a sideways video upright or mirror it.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-speed",
    "title": "Change Video Speed",
    "category": "media",
    "desc": "Speed up or slow down a video (audio pitch is kept).",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "MEDIA",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "video-converter",
    "title": "Video Converter (WebM / MP4)",
    "category": "media",
    "desc": "Re-encode a video to WebM or MP4, whatever this browser can encode.",
    "icon": "MED",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      "audio/",
      "video/"
    ]
  },
  {
    "id": "llm-token-counter",
    "title": "LLM Token & Cost Counter",
    "category": "developer",
    "desc": "Estimate LLM tokens and API input cost across GPT-4o, Claude, and Gemini locally.",
    "icon": "LLM",
    "theme": "theme-yellow",
    "btnClass": "btn-yellow",
    "actionLabel": "COUNT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "env-file-editor",
    "title": ".env File Editor & Converter",
    "category": "developer",
    "desc": "Parse, sort, mask secrets, and convert .env files to JSON or Docker flags.",
    "icon": "ENV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "EDIT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".env"
    ]
  },
  {
    "id": "json-schema-validator",
    "title": "JSON Schema Validator",
    "category": "developer",
    "desc": "Validate JSON payloads against a JSON Schema locally with error paths.",
    "icon": "{..}",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "VALIDATE",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".json",
      "application/json"
    ]
  },
  {
    "id": "git-command-builder",
    "title": "Git Command Builder",
    "category": "developer",
    "desc": "Build safe Git commands for rebase, undo, cherry-pick, stash, and branch cleanup.",
    "icon": "GIT",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUILD",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "docker-compose-gen",
    "title": "Docker Compose Generator",
    "category": "developer",
    "desc": "Generate ready-to-run docker-compose.yml stacks for Postgres, Redis, Nginx, and Node.",
    "icon": "DCK",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "cors-header-generator",
    "title": "CORS Header Generator",
    "category": "developer",
    "desc": "Generate CORS headers for Express, Nginx, Cloudflare Workers, and Vercel.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "robots-txt-generator",
    "title": "robots.txt Generator",
    "category": "developer",
    "desc": "Create robots.txt rules for search engines, AI crawlers, and sitemaps.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "meta-tag-generator",
    "title": "SEO & Open Graph Meta Builder",
    "category": "developer",
    "desc": "Generate HTML meta, Open Graph, and Twitter Card tags in one click.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUILD",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "readme-generator",
    "title": "README.md Generator",
    "category": "developer",
    "desc": "Build clean project README.md files with install, usage, and license sections.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "changelog-generator",
    "title": "Changelog Generator",
    "category": "developer",
    "desc": "Convert commit messages into structured Keep-a-Changelog Markdown.",
    "icon": "DEV",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "GENERATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "csp-header-builder",
    "title": "CSP Header Builder",
    "category": "security",
    "desc": "Build and copy a Content-Security-Policy HTTP security header.",
    "icon": "SEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUILD",
    "tags": [
      "LOCAL",
      "OFFLINE"
    ]
  },
  {
    "id": "css-grid-generator",
    "title": "CSS Grid Generator",
    "category": "design",
    "desc": "Visually configure CSS Grid columns, rows, and gaps and copy the CSS.",
    "icon": "GRD",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "flexbox-playground",
    "title": "Flexbox Playground",
    "category": "design",
    "desc": "Test flex-direction, justify-content, align-items, and gap with live CSS.",
    "icon": "FLX",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DESIGN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "tailwind-color-matcher",
    "title": "Tailwind Color Matcher",
    "category": "design",
    "desc": "Match any HEX color to the closest Tailwind CSS palette shade and class.",
    "icon": "CLR",
    "theme": "theme-pink",
    "btnClass": "btn-coral",
    "actionLabel": "MATCH",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "svg-to-jsx",
    "title": "SVG to React JSX Converter",
    "category": "design",
    "desc": "Convert raw SVG markup into React JSX/TSX component code.",
    "icon": "SVG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".svg",
      "image/svg+xml"
    ]
  },
  {
    "id": "mermaid-editor",
    "title": "Mermaid Diagram Editor",
    "category": "design",
    "desc": "Write Mermaid flowcharts & sequence diagrams with live SVG preview.",
    "icon": "UI",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "DIAGRAM",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "srt-subtitle-editor",
    "title": "SRT Subtitle Time Shifter",
    "category": "media",
    "desc": "Shift and resync SRT subtitle timestamps forward or backward in milliseconds.",
    "icon": "SUB",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SHIFT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".srt"
    ]
  },
  {
    "id": "vtt-to-srt",
    "title": "VTT ↔ SRT Converter",
    "category": "media",
    "desc": "Convert WebVTT (.vtt) subtitles to SubRip (.srt) and back locally.",
    "icon": "SUB",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ],
    "accepts": [
      ".vtt",
      ".srt"
    ]
  },
  {
    "id": "resume-builder",
    "title": "ATS Resume Builder",
    "category": "business",
    "desc": "Build a clean, ATS-friendly resume locally and print or save as PDF.",
    "icon": "DOC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "BUILD",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "whiteboard-sketch",
    "title": "Quick Whiteboard Sketchpad",
    "category": "utilities",
    "desc": "Fast local canvas whiteboard for quick sketches with PNG export.",
    "icon": "UTL",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "SKETCH",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "work-hours-calculator",
    "title": "Work Hours & Break Calculator",
    "category": "utilities",
    "desc": "Calculate net shift hours, unpaid break deductions, overtime, and estimated pay.",
    "icon": "HRS",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CALCULATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "business-days-calculator",
    "title": "Business Days Calculator",
    "category": "utilities",
    "desc": "Add or subtract working days from any start date while skipping weekends.",
    "icon": "BIZ",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CALCULATE",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "meeting-time-planner",
    "title": "Global Meeting Time Planner",
    "category": "utilities",
    "desc": "Compare overlapping working hours across global IANA time zones.",
    "icon": "MTG",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "PLAN",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "decimal-time-converter",
    "title": "Decimal Time Converter",
    "category": "utilities",
    "desc": "Convert HH:MM:SS durations to decimal hours and back for timesheets.",
    "icon": "DEC",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CONVERT",
    "tags": [
      "LOCAL"
    ]
  },
  {
    "id": "sleep-cycle-calculator",
    "title": "Sleep Cycle Calculator",
    "category": "utilities",
    "desc": "Find optimal bedtimes in 90-minute sleep cycles for your target wake time.",
    "icon": "SLP",
    "theme": "",
    "btnClass": "btn-lavender",
    "actionLabel": "CALCULATE",
    "tags": [
      "LOCAL"
    ]
  }
];

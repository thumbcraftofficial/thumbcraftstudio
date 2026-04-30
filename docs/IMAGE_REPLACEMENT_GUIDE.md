# Image Replacement Guide

## Overview

All images in Thumbcraft Studio are stored in `/public/assets/` and can be replaced without touching any code.

## Image Locations

### Hero Section (`/public/assets/hero/`)
| File | Description | Dimensions |
|------|-------------|------------|
| `floating-thumbnail-1.jpg` | Left floating thumbnail | 1920×1080px (16:9) |
| `floating-thumbnail-2.jpg` | Right floating thumbnail | 1920×1080px (16:9) |
| `floating-thumbnail-3.jpg` | Bottom floating thumbnail | 1920×1080px (16:9) |

### Before/After Proof (`/public/assets/proof/`)
| File | Description |
|------|-------------|
| `gaming-before.jpg` | Gaming thumbnail before |
| `gaming-after.jpg` | Gaming thumbnail after |
| `documentary-before.jpg` | Documentary thumbnail before |
| `documentary-after.jpg` | Documentary thumbnail after |
| `finance-before.jpg` | Finance thumbnail before |
| `finance-after.jpg` | Finance thumbnail after |
| `digital-marketing-before.jpg` | Marketing thumbnail before |
| `digital-marketing-after.jpg` | Marketing thumbnail after |
| `podcast-before.jpg` | Podcast thumbnail before |
| `podcast-after.jpg` | Podcast thumbnail after |
| `tech-before.jpg` | Tech thumbnail before |
| `tech-after.jpg` | Tech thumbnail after |
| `vlog-before.jpg` | Vlog thumbnail before |
| `vlog-after.jpg` | Vlog thumbnail after |

### Category Portfolio (`/public/assets/categories/{category}/`)
Each category folder contains 6 pairs:
- `thumb-1-before.jpg` / `thumb-1-after.jpg`
- `thumb-2-before.jpg` / `thumb-2-after.jpg`
- ... through `thumb-6`

Categories: `digital-marketing`, `documentary`, `finance-trading`, `gaming`, `podcast`, `tech-gadgets`, `vlog-lifestyle`

### Testimonials (`/public/assets/testimonials/`)
| File | Description |
|------|-------------|
| `client-1.jpg` through `client-6.jpg` | Client profile photos |

## Image Specifications

### Thumbnails (16:9)
- **Aspect Ratio**: 16:9 (strict)
- **Recommended**: 1280×720px or 1920×1080px
- **Format**: JPG, PNG, or WebP
- **Max Size**: 500KB per image

### Profile Photos (1:1)
- **Aspect Ratio**: 1:1 (square)
- **Recommended**: 400×400px
- **Format**: JPG, PNG, or WebP
- **Max Size**: 100KB per image

## Step-by-Step Replacement

### 1. Prepare Your Image
- Crop to exact aspect ratio
- Compress to under max file size
- Save in correct format (JPG recommended)

### 2. Navigate to Folder
```
public/assets/[section]/
```

### 3. Replace File
- Delete or rename old file
- Add new file with **exact same name**
- Names are case-sensitive!

### 4. Verify
- Refresh browser
- Check both light and dark modes
- Test on mobile viewport

## Optimization Tips

### Compression Tools
- [TinyPNG](https://tinypng.com/) - Online compression
- [Squoosh](https://squoosh.app/) - Google's image tool
- [ImageOptim](https://imageoptim.com/) - Mac app

### Best Practices
1. Use WebP format for smaller sizes
2. Keep thumbnails under 300KB
3. Use consistent visual style across all images
4. Ensure text is readable at small sizes
5. Test images on both light and dark backgrounds

## Troubleshooting

### Image Not Showing
1. Check filename spelling (case-sensitive)
2. Verify file is in correct folder
3. Clear browser cache
4. Check browser console for errors

### Poor Quality
1. Use higher resolution source
2. Don't over-compress
3. Use appropriate format (JPG for photos, PNG for graphics)

### Layout Issues
1. Ensure correct aspect ratio
2. Don't use non-standard dimensions
3. Test on multiple screen sizes

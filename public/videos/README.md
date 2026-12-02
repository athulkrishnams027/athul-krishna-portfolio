# Portfolio Background Video Assets

Place your background video files in this directory (`/public/videos/`). Vite serves files inside `public/` directly from the root URL path (`/videos/...`).

## Expected Filenames

1. **Primary Desktop & Tablet Video (Required for video playback):**
   - Path: `public/videos/portfolio-background.mp4`
   - Served at: `/videos/portfolio-background.mp4`

2. **Optional Mobile-Optimized Video (Recommended for smaller screens):**
   - Path: `public/videos/portfolio-background-mobile.mp4`
   - Served at: `/videos/portfolio-background-mobile.mp4`
   - Enable on mobile by passing `mobileSrc="/videos/portfolio-background-mobile.mp4"` to `<VideoBackground />`. If omitted, mobile devices automatically display the lightweight static gradient fallback to preserve data and battery.

## Recommended Video Specifications

- **Aspect Ratio / Resolution:** 16:9 (`1920x1080` Full HD for desktop; `1280x720` or `720x1280` for mobile)
- **Format & Codec:** MP4 container (`H.264 / AVC`, `yuv420p` pixel format for universal Safari/Chrome/Firefox playback)
- **Frame Rate:** 24–30 fps
- **Duration:** 10–25 seconds seamless loop
- **Audio:** Stripped (no audio track, `-an` in ffmpeg) to reduce file size
- **File Size Target:** Under `5–8 MB` for desktop (`2–3 MB` for mobile) with `-movflags +faststart` enabled for instant streaming start

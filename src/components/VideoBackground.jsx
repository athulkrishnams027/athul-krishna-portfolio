import React, { memo, useEffect, useId, useRef, useState } from 'react';
import './VideoBackground.css';

// Module-level guard so multiple copies of the same video never play simultaneously
let activeVideoInstanceId = null;

// Reference counter so body class stays accurate across mounts/unmounts
let mountedInstanceCount = 0;

/**
 * Reusable futuristic ambient video background component.
 * Integrates seamlessly with the existing [data-theme="light" | "dark"] system,
 * layers beneath InteractiveBackground and page content, respects prefers-reduced-motion,
 * optimizes mobile playback, and degrades gracefully if the video asset is unavailable.
 */
function VideoBackground({
  src = '/videos/portfolio-background.mp4',
  mobileSrc = null,
  disableOnMobile = false,
  poster = null,
  overlayOpacity = null,
  className = '',
}) {
  const instanceId = useId();
  const videoRef = useRef(null);

  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isPrimaryHolder, setIsPrimaryHolder] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Track active mount state on document.body so InteractiveBackground's opaque base becomes transparent
  useEffect(() => {
    mountedInstanceCount += 1;
    document.body.classList.add('has-video-background');

    if (activeVideoInstanceId === null) {
      activeVideoInstanceId = instanceId;
      setIsPrimaryHolder(true);
    }

    // Defer mounting <video> until after initial frame so video loading never delays LCP/paint
    const rafId = requestAnimationFrame(() => {
      setShouldMountVideo(true);
    });

    return () => {
      cancelAnimationFrame(rafId);
      mountedInstanceCount = Math.max(0, mountedInstanceCount - 1);
      if (mountedInstanceCount === 0) {
        document.body.classList.remove('has-video-background');
      }
      if (activeVideoInstanceId === instanceId) {
        activeVideoInstanceId = null;
      }
    };
  }, [instanceId]);

  // Listen to responsive viewport & prefers-reduced-motion changes
  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMobileChange = (e) => {
      setIsMobile(e.matches);
      setIsVideoReady(false);
      setHasError(false);
    };

    const onMotionChange = (e) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };

    mobileQuery.addEventListener('change', onMobileChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      mobileQuery.removeEventListener('change', onMobileChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Determine the active video URL based on viewport & data-saver preferences
  // Mobile plays mobileSrc if provided, or falls back to src (unless disableOnMobile or Save-Data is enabled)
  const saveDataEnabled =
    typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);
  const activeSrc = isMobile
    ? (disableOnMobile || saveDataEnabled ? null : (mobileSrc || src))
    : src;
  const canRenderVideo =
    shouldMountVideo &&
    isPrimaryHolder &&
    !prefersReducedMotion &&
    !hasError &&
    Boolean(activeSrc);

  // Ensure muted + playsInline attributes are set natively on DOM node for strict mobile browsers (iOS Safari / Chrome)
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!canRenderVideo || !videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    videoEl.setAttribute('muted', '');
    videoEl.setAttribute('playsinline', '');

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsVideoReady(true);
        })
        .catch(() => {
          // Graceful handling if Low Power Mode / browser blocks autoplay
          setIsVideoReady(false);
        });
    }
  }, [canRenderVideo, activeSrc]);

  // Pause video when browser tab is hidden to conserve battery/CPU
  useEffect(() => {
    if (!canRenderVideo) return;

    const handleVisibilityChange = () => {
      const videoEl = videoRef.current;
      if (!videoEl) return;

      if (document.hidden) {
        videoEl.pause();
      } else if (!prefersReducedMotion) {
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay blocked by browser policy; fall back cleanly to static backdrop
            setIsVideoReady(false);
          });
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [canRenderVideo, prefersReducedMotion]);

  const handleVideoReady = () => {
    const videoEl = videoRef.current;
    if (!videoEl || prefersReducedMotion) return;

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsVideoReady(true);
        })
        .catch(() => {
          // Graceful handling when browser blocks autoplay
          setIsVideoReady(false);
        });
    } else {
      setIsVideoReady(true);
    }
  };

  const handleVideoError = () => {
    setHasError(true);
    setIsVideoReady(false);
  };

  const overlayStyle =
    overlayOpacity !== null && overlayOpacity !== undefined
      ? { '--vb-overlay-opacity': overlayOpacity }
      : undefined;

  return (
    <div
      className={`video-background-root ${isVideoReady ? 'vb-video-active' : 'vb-fallback-active'} ${className}`.trim()}
      aria-hidden="true"
      data-testid="video-background"
      data-video-state={
        prefersReducedMotion
          ? 'reduced-motion'
          : !activeSrc
          ? 'mobile-static-fallback'
          : hasError
          ? 'error-fallback'
          : isVideoReady
          ? 'playing'
          : 'loading'
      }
    >
      {/* Static Theme-Aware Tech Fallback (visible before load, on mobile without mobileSrc, in reduced motion, or if video is missing) */}
      <div
        className="vb-static-fallback"
        style={
          poster
            ? { backgroundImage: `url(${poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : undefined
        }
      />

      {/* Ambient Video Layer */}
      {canRenderVideo && (
        <video
          ref={videoRef}
          className={`vb-video ${isVideoReady ? 'is-ready' : ''}`}
          src={activeSrc}
          poster={poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          disablePictureInPicture
          onLoadedData={handleVideoReady}
          onCanPlay={handleVideoReady}
          onError={handleVideoError}
        />
      )}

      {/* Theme-Adaptive Overlay (Light: subtle white, Dark: subtle navy) */}
      <div className="vb-theme-overlay" style={overlayStyle} />
    </div>
  );
}

export default memo(VideoBackground);

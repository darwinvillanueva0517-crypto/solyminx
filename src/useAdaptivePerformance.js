import { useEffect, useState } from 'react';

const SESSION_KEY = 'solyminx-low-performance';

function hasStoredFallback() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function useAdaptivePerformance() {
  const [isLowPerformance, setIsLowPerformance] = useState(hasStoredFallback);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forcedLowMode = params.get('performance') === 'low';
    const mediaMatches = query => (
      typeof window.matchMedia === 'function' && window.matchMedia(query).matches
    );
    const reducedMotion = mediaMatches('(prefers-reduced-motion: reduce)');
    const mobileViewport = mediaMatches('(max-width: 900px)');
    const mobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    const enableFallback = () => {
      setIsLowPerformance(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // The fallback still works when storage is unavailable.
      }
    };

    if (forcedLowMode) {
      setIsLowPerformance(true);
      return undefined;
    }

    if (reducedMotion || hasStoredFallback()) {
      enableFallback();
      return undefined;
    }

    if (!mobileViewport && !mobileDevice) return undefined;

    // Very constrained devices start in the lighter mode instead of waiting
    // for an already-slow animation sample to finish.
    const memory = Number(navigator.deviceMemory || 0);
    const cores = Number(navigator.hardwareConcurrency || 0);
    if ((memory && memory <= 2) || (cores && cores <= 2)) {
      enableFallback();
      return undefined;
    }

    let animationFrameId;
    let previousTime;
    let windowStartedAt;
    let measuredFrames = 0;
    let slowFrames = 0;
    let verySlowFrames = 0;
    let consecutiveSlowWindows = 0;
    let cancelled = false;

    const resetSample = (timestamp) => {
      previousTime = timestamp;
      windowStartedAt = timestamp;
      measuredFrames = 0;
      slowFrames = 0;
      verySlowFrames = 0;
    };

    const measureFrame = (timestamp) => {
      if (cancelled || isLowPerformance) return;

      if (document.visibilityState !== 'visible') {
        resetSample(timestamp);
        animationFrameId = requestAnimationFrame(measureFrame);
        return;
      }

      if (previousTime == null || windowStartedAt == null) {
        resetSample(timestamp);
        animationFrameId = requestAnimationFrame(measureFrame);
        return;
      }

      const frameTime = timestamp - previousTime;
      const elapsed = timestamp - windowStartedAt;
      previousTime = timestamp;
      measuredFrames += 1;
      if (frameTime > 34) slowFrames += 1;
      if (frameTime > 70) verySlowFrames += 1;

      // Two consecutive three-second slow windows are required, so a single
      // loading hitch or scroll event does not permanently disable motion.
      if (elapsed >= 3000) {
        const fps = measuredFrames / (elapsed / 1000);
        const slowRatio = measuredFrames ? slowFrames / measuredFrames : 0;
        const windowIsSlow = fps < 42 || slowRatio > 0.26 || verySlowFrames >= 4;
        consecutiveSlowWindows = windowIsSlow ? consecutiveSlowWindows + 1 : 0;

        if (consecutiveSlowWindows >= 2) {
          enableFallback();
          return;
        }
        resetSample(timestamp);
      }

      animationFrameId = requestAnimationFrame(measureFrame);
    };

    animationFrameId = requestAnimationFrame(measureFrame);
    return () => {
      cancelled = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isLowPerformance]);

  return isLowPerformance;
}

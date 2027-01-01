import type Lenis from "lenis";

// One scroll lock for every overlay. Locks nest: the page unlocks only when the last one is released.
// The body is pinned with position: fixed, which stops iOS Safari and touch devices from scrolling
// the page behind an open sheet, and the scroll position is restored on release.
let lockCount = 0;
let savedY = 0;
let lenis: Lenis | null = null;

export function setScrollLockLenis(instance: Lenis | null) {
  lenis = instance;
}

export function acquireScrollLock(): () => void {
  if (typeof window === "undefined") return () => {};
  if (lockCount === 0) {
    savedY = window.scrollY;
    const s = document.body.style;
    s.position = "fixed";
    s.top = `-${savedY}px`;
    s.left = "0";
    s.right = "0";
    s.width = "100%";
    s.overflow = "hidden";
    lenis?.stop();
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount -= 1;
    if (lockCount > 0) return;
    const s = document.body.style;
    s.position = "";
    s.top = "";
    s.left = "";
    s.right = "";
    s.width = "";
    s.overflow = "";
    // Put the native scroll position back first. html has scroll-behavior: smooth, so ask for an instant jump.
    // Lenis ignores scrollTo while it is stopped, so it is restarted afterwards and synced to the position.
    window.scrollTo({ top: savedY, behavior: "instant" as ScrollBehavior });
    if (lenis) {
      lenis.start();
      lenis.scrollTo(savedY, { immediate: true });
    }
  };
}

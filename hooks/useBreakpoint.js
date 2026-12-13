import { useEffect, useState } from "react";

/**
 * Current Tailwind-aligned breakpoint, for the few places that need it in JS
 * (react-slick's `slidesToShow` cannot be expressed in CSS).
 *
 * Starts at "mobile" on purpose: the server cannot know the viewport, so SSR
 * and the first client render have to agree on something, and agreeing on the
 * mobile layout means phone visitors get the right markup on first paint.
 * Wider viewports correct themselves immediately after mount.
 *
 * Uses matchMedia rather than a `resize` listener, so it only re-renders when
 * a breakpoint is actually crossed instead of on every pixel of a resize.
 */
export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState("mobile");

  useEffect(() => {
    const tablet = window.matchMedia(
      "(min-width: 768px) and (max-width: 1023.98px)",
    );
    const desktop = window.matchMedia("(min-width: 1024px)");

    const read = () =>
      setBreakpoint(
        desktop.matches ? "desktop" : tablet.matches ? "tablet" : "mobile",
      );

    read();
    tablet.addEventListener("change", read);
    desktop.addEventListener("change", read);

    return () => {
      tablet.removeEventListener("change", read);
      desktop.removeEventListener("change", read);
    };
  }, []);

  return {
    isMobile: breakpoint === "mobile",
    isTablet: breakpoint === "tablet",
    isDesktop: breakpoint === "desktop",
  };
}

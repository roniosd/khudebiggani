import * as React from "react";

export function useIsMobile(breakpoint = 768) {
  const getMatches = () => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches;
  };

  const [isMobile, setIsMobile] = React.useState(getMatches);

  React.useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

    const listener = () => setIsMobile(media.matches);

    media.addEventListener("change", listener);
    setIsMobile(media.matches);

    return () => media.removeEventListener("change", listener);
  }, [breakpoint]);

  return isMobile;
}

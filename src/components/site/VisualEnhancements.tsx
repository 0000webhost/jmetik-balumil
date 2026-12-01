import { useEffect } from "react";

/**
 * Decorative motion only. Content is never hidden while waiting for JavaScript,
 * so the site remains readable if an observer or client script fails.
 */
export default function VisualEnhancements() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const targets = document.querySelectorAll(
      ".trajectory-logos figure, .about-gallery figure, .catalog-card",
    );

    targets.forEach((element) => {
      element.classList.add("jb-motion-ready");
    });

    return () => {
      targets.forEach((element) => element.classList.remove("jb-motion-ready"));
    };
  }, []);

  return null;
}

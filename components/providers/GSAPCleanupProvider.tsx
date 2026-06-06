"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Kills every active ScrollTrigger instance the moment the route changes,
 * while the DOM is still intact. This prevents the "removeChild" error that
 * occurs when GSAP tries to remove pin-spacer elements after React has
 * already unmounted the old page's DOM nodes.
 */
export default function GSAPCleanupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    return () => {
      // Route is about to change — kill all ScrollTriggers while DOM is alive
      ScrollTrigger.killAll();
    };
  }, [pathname]);

  return <>{children}</>;
}

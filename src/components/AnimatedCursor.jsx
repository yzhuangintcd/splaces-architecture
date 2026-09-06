"use client";

import AnimatedCursor from "animated-cursor";
import { useEffect, useState } from "react";

export default function SiteCursor() {
  const [canUseCursor, setCanUseCursor] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const updatePointer = () => setCanUseCursor(pointerQuery.matches);

    updatePointer();
    pointerQuery.addEventListener("change", updatePointer);

    return () => pointerQuery.removeEventListener("change", updatePointer);
  }, []);

  useEffect(() => {
    if (!canUseCursor) {
      return undefined;
    }

    const cursor = AnimatedCursor({
      color: "#eee2c9",
      outerAlpha: 0,
      outerBorderSize: 1,
      hasOuterBlendMode: true,
      hideNativeCursor: true,
      size: { inner: 7, outer: 34 },
      hoverScale: { inner: 0.8, outer: 1.6 },
      clickScale: { inner: 1.1, outer: 0.8 },
      trailingSpeed: 0.2,
      cursorOuterStyles: {
        borderColor: "#eee2c9",
        mixBlendMode: "exclusion",
        zIndex: 99999,
      },
      cursorInnerStyles: {
        backgroundColor: "#eee2c9",
        mixBlendMode: "exclusion",
        zIndex: 100000,
      },
    });

    cursor.init();

    return () => {
      document.querySelector("#cursor")?.remove();
      document.documentElement.style.cursor = "";
      document.body.style.cursor = "";
    };
  }, [canUseCursor]);

  if (!canUseCursor) {
    return null;
  }

  return (
    <div id="cursor" aria-hidden="true">
      <div id="cursor-outer" />
      <div id="cursor-inner" />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ScrollHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
      const hasMoreContent = main.scrollHeight > main.clientHeight + 8;
      const isNearTop = main.scrollTop < 48;
      setVisible(hasMoreContent && isNearTop);
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(main);
    const contentObserver = new MutationObserver(update);
    contentObserver.observe(main, { childList: true, subtree: true, characterData: true });
    main.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      contentObserver.disconnect();
      cancelAnimationFrame(frame);
      main.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => document.querySelector("main")?.scrollBy({ top: window.innerHeight * 0.7, behavior: "smooth" })}
      aria-label="Scroll down to see more content"
      className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-white/15 bg-black/85 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-zinc-100 shadow-lg backdrop-blur-md animate-bounce"
    >
      <span>Scroll down for more</span>
      <ChevronDown className="h-3.5 w-3.5" />
    </button>
  );
}

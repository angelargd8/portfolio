import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Portrait({ alt }) {
  const container = useRef(null);

  useEffect(() => {
    const portrait = container.current;
    let frame = 0;
    let previousOffset;

    function updatePosition() {
      frame = 0;
      const offset = Math.min(72, Math.max(0, window.scrollY * 0.16));
      if (offset !== previousOffset) {
        portrait.style.setProperty("--portrait-offset", offset + "px");
        previousOffset = offset;
      }
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    }

    updatePosition();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={container} className="portrait">
      <Image src="/pics/1.png" alt={alt} width={516} height={773}
        preload sizes="(max-width: 660px) 72vw, 44vw" />
    </div>
  );
}

import React, { FC, useId, useLayoutEffect, useRef, useState } from "react";

type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Props = {
  text: string;
  sizeKey?: number | string;
};

const FrostedText: FC<Props> = ({ text, sizeKey }) => {
  const rawId = useId();
  const maskId = `frosted-text-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const rootRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el || typeof el.getBBox !== "function") {
        return;
      }

      try {
        const bbox = el.getBBox();
        if (bbox.width > 0 && bbox.height > 0) {
          const next: Box = {
            x: Math.floor(bbox.x) - 2,
            y: Math.floor(bbox.y) - 2,
            width: Math.ceil(bbox.width) + 4,
            height: Math.ceil(bbox.height) + 4,
          };
          setBox((prev) =>
            prev &&
            prev.x === next.x &&
            prev.y === next.y &&
            prev.width === next.width &&
            prev.height === next.height
              ? prev
              : next,
          );
        }
      } catch {
        // Ignore measurement errors when detached or hidden
      }
    };

    measure();

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          measure();
        }
      });
    }

    const parent = rootRef.current?.parentElement;
    const resizeObserver =
      parent && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null;
    if (resizeObserver && parent) {
      resizeObserver.observe(parent);
    }

    const widget = rootRef.current?.closest(".Widget");
    const mutationObserver =
      widget && typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => measure())
        : null;
    if (mutationObserver && widget) {
      mutationObserver.observe(widget, {
        attributes: true,
        attributeFilter: ["style"],
      });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [text, sizeKey]);

  const tx = box ? -box.x : 0;
  const ty = box ? -box.y : 0;

  return (
    <span
      ref={rootRef}
      className="FrostedText"
      style={
        box
          ? {
              width: `${box.width}px`,
              height: `${box.height}px`,
            }
          : undefined
      }
    >
      <span
        className={
          box
            ? "FrostedText-fallback FrostedText-srOnly"
            : "FrostedText-fallback"
        }
      >
        {text}
      </span>

      <svg
        className="FrostedText-svg"
        width={box ? box.width : 0}
        height={box ? box.height : 0}
        aria-hidden="true"
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={box ? box.width : 0}
            height={box ? box.height : 0}
          >
            <text x={tx} y={ty} fill="white">
              {text}
            </text>
          </mask>
        </defs>

        <text ref={measureRef} x={0} y={0} fill="none">
          {text}
        </text>

        {box && (
          <text className="FrostedText-shadow" x={tx} y={ty + 6}>
            {text}
          </text>
        )}
      </svg>

      {box && (
        <span
          className="FrostedText-glass"
          aria-hidden="true"
          style={{
            mask: `url(#${maskId})`,
            WebkitMask: `url(#${maskId})`,
          }}
        />
      )}
    </span>
  );
};

export default FrostedText;

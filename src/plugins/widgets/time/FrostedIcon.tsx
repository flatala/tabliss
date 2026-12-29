import React, { FC, useId } from "react";
import { renderFeatherElements } from "../../../views/shared/icons/featherElements";

type Props = {
  name: string;
};

const FrostedIcon: FC<Props> = ({ name }) => {
  const rawId = useId();
  const maskId = `frosted-icon-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const elements = renderFeatherElements(name);

  if (!elements) return null;

  return (
    <span className="FrostedIcon" aria-hidden="true">
      <svg
        className="FrostedIcon-svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
      >
        <defs>
          <mask id={maskId} maskContentUnits="objectBoundingBox">
            <g
              transform="scale(0.0416666667)"
              fill="none"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {elements}
            </g>
          </mask>
        </defs>

        <g
          className="FrostedIcon-shadow"
          transform="translate(0 2)"
          fill="none"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {elements}
        </g>

        <g
          className="FrostedIcon-fallback"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {elements}
        </g>
      </svg>

      <span
        className="FrostedText-glass"
        style={{
          mask: `url(#${maskId})`,
          WebkitMask: `url(#${maskId})`,
        }}
      />
    </span>
  );
};

export default FrostedIcon;

import React, { FC, useMemo } from "react";

import { Props, defaultData } from "./types";
import { normalizeEmbedUrl } from "./utils";
import "./Embed.sass";

const Embed: FC<Props> = ({ data = defaultData }) => {
  const {
    url,
    width = defaultData.width,
    height = defaultData.height,
    borderRadius = defaultData.borderRadius,
    opacity = defaultData.opacity,
  } = data;

  const safeUrl = useMemo(() => normalizeEmbedUrl(url), [url]);

  if (!safeUrl) {
    return (
      <div className="Embed Embed--empty">
        Open settings to choose or paste an embed URL
      </div>
    );
  }

  return (
    <div
      className="Embed"
      style={{
        width: `min(${width}px, calc(100vw - 2rem))`,
        height: `${height}px`,
        borderRadius: `${borderRadius}px`,
        opacity: opacity / 100,
      }}
    >
      <iframe
        src={safeUrl}
        title="Embedded widget"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default Embed;

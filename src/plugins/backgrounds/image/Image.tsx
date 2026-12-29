import React from "react";
import { db } from "../../../db/state";
import { useObjectUrl } from "../../../hooks";
import { useValue } from "../../../lib/db/react";
import Backdrop from "../../../views/shared/Backdrop";
import "./Image.sass";
import { defaultCache, Props } from "./types";

const savePreview = (url: string, key: string, luminosity: number) => {
  if (localStorage.getItem("bg-preview-key") === key) return;

  const img = new window.Image();
  img.onload = () => {
    try {
      const maxWidth = 480;
      const scale = Math.min(1, maxWidth / Math.max(img.naturalWidth, 1));
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (luminosity) {
        ctx.filter = `brightness(${Math.max(0, 1 + luminosity)})`;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
      localStorage.setItem("bg-preview", dataUrl);
      localStorage.setItem("bg-preview-key", key);
      const root = document.documentElement.style;
      root.backgroundImage = `url("${dataUrl}")`;
      root.backgroundSize = "cover";
      root.backgroundPosition = "50% 50%";
      root.backgroundRepeat = "no-repeat";
    } catch {
      // Ignore storage quota or canvas errors
    }
  };
  img.src = url;
};

const Image: React.FC<Props> = ({ cache = defaultCache }) => {
  const background = useValue(db, "background");
  const luminosity = background.display.luminosity ?? 0;

  const index = React.useMemo(
    () => Math.floor(Math.random() * cache.length),
    [cache.length],
  );
  const file = cache[index];
  const url = useObjectUrl(file);

  React.useEffect(() => {
    if (cache.length === 0) {
      savePreview("/wallpaper.png", `default:${luminosity}`, luminosity);
      return;
    }

    if (!file || !url) return;

    const key = `${file.size}:${file.type}:${
      "lastModified" in file ? file.lastModified : 0
    }:${luminosity}`;
    savePreview(url, key, luminosity);
  }, [cache.length, file, luminosity, url]);

  if (cache.length === 0) {
    return (
      <Backdrop
        className="Image fullscreen"
        style={{ backgroundImage: 'url("/wallpaper.png")' }}
      />
    );
  }

  if (!url) return null;

  return (
    <Backdrop
      className="Image fullscreen"
      style={{ backgroundImage: `url(${url})` }}
    />
  );
};

export default Image;

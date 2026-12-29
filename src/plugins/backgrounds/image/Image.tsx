import React from "react";
import { useObjectUrl } from "../../../hooks";
import Backdrop from "../../../views/shared/Backdrop";
import "./Image.sass";
import { defaultCache, Props } from "./types";

const Image: React.FC<Props> = ({ cache = defaultCache }) => {
  const index = React.useMemo(
    () => Math.floor(Math.random() * cache.length),
    [cache.length],
  );
  const file = cache[index];
  const url = useObjectUrl(file);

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

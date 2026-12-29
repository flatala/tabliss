import React from "react";
import { db } from "../../db/state";
import { useValue } from "../../lib/db/react";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  ready?: boolean;
};

const Backdrop: React.FC<Props> = ({
  children,
  ready = true,
  style = {},
  ...rest
}) => {
  const focus = useValue(db, "focus");
  const background = useValue(db, "background");
  const { blur = 0, luminosity = 0 } = background.display;

  const nextStyle: React.CSSProperties = { ...style };
  const filters: string[] = [];

  if (blur && !focus) {
    filters.push(`blur(${blur}px)`);
    nextStyle.transform = `scale(${blur / 500 + 1})`;
  }

  if (luminosity && !focus) {
    filters.push(`brightness(${Math.max(0, 1 + luminosity)})`);
  }

  if (filters.length > 0) {
    nextStyle.filter = filters.join(" ");
  }

  return (
    <div className="fullscreen" style={{ opacity: ready ? 1 : 0 }}>
      <div style={nextStyle} {...rest}>
        {children}
      </div>
    </div>
  );
};

export default Backdrop;

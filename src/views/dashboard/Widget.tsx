import React from "react";
import { WidgetDisplay } from "../../db/state";

type Props = React.PropsWithChildren<
  WidgetDisplay & {
    arranging?: boolean;
    dragging?: boolean;
    onDragStart?: (event: React.PointerEvent<HTMLDivElement>) => void;
  }
>;

const Widget: React.FC<Props> = ({
  arranging,
  children,
  colour,
  dragging,
  fontFamily,
  fontSize = 24,
  fontWeight,
  onDragStart,
}) => (
  <div
    className={`Widget${arranging ? " Widget--arranging" : ""}${
      dragging ? " Widget--dragging" : ""
    }`}
    onPointerDown={arranging ? onDragStart : undefined}
    style={{
      color: colour,
      fontFamily,
      fontSize: `${fontSize}px`,
      fontWeight,
    }}
  >
    {children}
  </div>
);

export default Widget;

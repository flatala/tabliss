import React from "react";
import { WidgetAlign, WidgetState } from "../../db/state";
import { getConfig } from "../../plugins";
import Plugin from "../shared/Plugin";
import "./Slot.sass";
import Widget from "./Widget";

type Props = {
  align: WidgetAlign;
  y: number;
  arranging?: boolean;
  dragging?: boolean;
  onWidgetDragStart?: (
    widget: WidgetState,
    event: React.PointerEvent<HTMLDivElement>,
  ) => void;
  widget: WidgetState;
};

const Slot: React.FC<Props> = ({
  align,
  arranging,
  dragging,
  onWidgetDragStart,
  widget,
  y,
}) => {
  const { display, id, key } = widget;

  return (
    <div
      className={`Slot Slot--free align-${align}`}
      style={{ top: `${y}%` }}
    >
      <Widget
        {...display}
        arranging={arranging}
        dragging={dragging}
        onDragStart={(event) => onWidgetDragStart?.(widget, event)}
      >
        <Plugin id={id} component={getConfig(key).dashboardComponent} />
      </Widget>
    </div>
  );
};

export default Slot;

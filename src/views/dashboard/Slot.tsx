import React from "react";
import { WidgetAlign, WidgetPosition, WidgetState } from "../../db/state";
import { getConfig } from "../../plugins";
import Plugin from "../shared/Plugin";
import "./Slot.sass";
import Widget from "./Widget";

type Props = {
  position?: WidgetPosition;
  align?: WidgetAlign;
  y?: number;
  arranging?: boolean;
  draggingId?: string | null;
  onWidgetDragStart?: (
    widget: WidgetState,
    event: React.PointerEvent<HTMLDivElement>,
  ) => void;
  widgets: WidgetState[];
};

const Slot: React.FC<Props> = ({
  align,
  arranging,
  draggingId,
  onWidgetDragStart,
  position,
  widgets,
  y,
}) => {
  const isFree = y !== undefined;
  const className = isFree
    ? `Slot Slot--free align-${align ?? "centre"}`
    : `Slot ${position}`;

  return (
    <div className={className} style={isFree ? { top: `${y}%` } : undefined}>
      {widgets.map((widget) => {
        const { display, id, key } = widget;
        return (
          <Widget
            key={id}
            {...display}
            arranging={arranging}
            dragging={draggingId === id}
            onDragStart={(event) => onWidgetDragStart?.(widget, event)}
          >
            <Plugin id={id} component={getConfig(key).dashboardComponent} />
          </Widget>
        );
      })}
    </div>
  );
};

export default Slot;

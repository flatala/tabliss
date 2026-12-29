import React from "react";
import { UiContext } from "../../contexts/ui";
import { setWidgetDisplay } from "../../db/action";
import { selectWidgets } from "../../db/select";
import { db, WidgetAlign, WidgetPosition, WidgetState } from "../../db/state";
import { useSelector, useValue } from "../../lib/db/react";
import Slot from "./Slot";
import "./Widgets.sass";

type DragState = {
  id: string;
  startPointerY: number;
  startCenterY: number;
  align: WidgetAlign;
  y: number;
};

const inferAlign = (position: WidgetPosition): WidgetAlign => {
  if (position.endsWith("Left")) return "left";
  if (position.endsWith("Right")) return "right";
  return "centre";
};

const snapHorizontal = (clientX: number): WidgetAlign => {
  const ratio = clientX / Math.max(window.innerWidth, 1);
  if (ratio < 0.3) return "left";
  if (ratio > 0.7) return "right";
  return "centre";
};

const clampY = (percent: number): number =>
  Math.min(96, Math.max(4, Math.round(percent * 10) / 10));

const Widgets: React.FC = () => {
  const focus = useValue(db, "focus");
  const widgets = useSelector(db, selectWidgets);
  const { arranging, setArranging } = React.useContext(UiContext);
  const [drag, setDrag] = React.useState<DragState | null>(null);
  const dragRef = React.useRef<DragState | null>(null);
  dragRef.current = drag;

  React.useEffect(() => {
    if (!arranging) {
      setDrag(null);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setArranging(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [arranging, setArranging]);

  React.useEffect(() => {
    if (!drag) return;

    const handlePointerMove = (event: PointerEvent) => {
      const current = dragRef.current;
      if (!current) return;

      const nextCenterY =
        current.startCenterY + (event.clientY - current.startPointerY);
      const nextY = clampY((nextCenterY / Math.max(window.innerHeight, 1)) * 100);
      const nextAlign = snapHorizontal(event.clientX);

      setDrag((prev) =>
        prev && (prev.y !== nextY || prev.align !== nextAlign)
          ? { ...prev, y: nextY, align: nextAlign }
          : prev,
      );
    };

    const handlePointerUp = () => {
      const current = dragRef.current;
      if (current) {
        setWidgetDisplay(current.id, {
          align: current.align,
          y: current.y,
        });
      }
      setDrag(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [Boolean(drag)]);

  const handleWidgetDragStart = React.useCallback(
    (widget: WidgetState, event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();

      const rect = event.currentTarget.getBoundingClientRect();
      const startCenterY = rect.top + rect.height / 2;
      const y =
        widget.display.y ??
        clampY((startCenterY / Math.max(window.innerHeight, 1)) * 100);
      const align = widget.display.align ?? inferAlign(widget.display.position);

      setDrag({
        id: widget.id,
        startPointerY: event.clientY,
        startCenterY,
        align,
        y,
      });
    },
    [],
  );

  const slotWidgets: WidgetState[] = [];
  const freeWidgets: Array<{ widget: WidgetState; align: WidgetAlign; y: number }> = [];

  for (const widget of widgets) {
    if (drag && drag.id === widget.id) {
      freeWidgets.push({ widget, align: drag.align, y: drag.y });
    } else if (widget.display.y !== undefined) {
      freeWidgets.push({
        widget,
        align: widget.display.align ?? inferAlign(widget.display.position),
        y: widget.display.y,
      });
    } else {
      slotWidgets.push(widget);
    }
  }

  // TODO: one day we'll have `Array.groupBy` accepted by tc39
  const grouped = slotWidgets.reduce<
    Partial<Record<WidgetPosition, WidgetState[]>>
  >(
    (carry, widget) => ({
      ...carry,
      [widget.display.position]: [
        ...(carry[widget.display.position] ?? []),
        widget,
      ],
    }),
    {},
  );

  const slots = Object.entries(grouped) as [WidgetPosition, WidgetState[]][];

  return (
    <div
      className={`Widgets fullscreen${arranging ? " Widgets--arranging" : ""}`}
    >
      <div className="container">
        {drag && (
          <div
            className={`SnapGuide SnapGuide--${drag.align}`}
            aria-hidden="true"
          />
        )}

        {!focus &&
          slots.map(([position, groupedWidgets]) => (
            <Slot
              key={position}
              position={position}
              widgets={groupedWidgets}
              arranging={arranging}
              draggingId={drag?.id ?? null}
              onWidgetDragStart={handleWidgetDragStart}
            />
          ))}

        {!focus &&
          freeWidgets.map(({ widget, align, y }) => (
            <Slot
              key={widget.id}
              align={align}
              y={y}
              widgets={[widget]}
              arranging={arranging}
              draggingId={drag?.id ?? null}
              onWidgetDragStart={handleWidgetDragStart}
            />
          ))}
      </div>

      {arranging && (
        <div className="ArrangeBar">
          <span>Drag widgets · snaps left / centre / right</span>
          <button type="button" onClick={() => setArranging(false)}>
            Done
          </button>
        </div>
      )}
    </div>
  );
};

export default Widgets;

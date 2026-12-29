import React from "react";
import { UiContext } from "../../contexts/ui";
import { WidgetDisplay as WidgetDisplayType } from "../../db/state";
import "./WidgetDisplay.css";

type Props = {
  display: WidgetDisplayType;
  onChange: (display: Partial<WidgetDisplayType>) => void;
};

const WidgetDisplay: React.FC<Props> = ({ display, onChange }) => {
  const { setArranging } = React.useContext(UiContext);

  return (
    <div className="WidgetDisplay">
      <button
        type="button"
        className="button button--secondary"
        onClick={() => setArranging(true)}
      >
        Drag to arrange
      </button>

      <label>
        Size
        <br />
        <input
          type="range"
          value={display.fontSize ?? 24}
          min="2"
          max="100"
          step="2"
          onChange={(event) =>
            onChange({ fontSize: Number(event.target.value) })
          }
        />
      </label>
    </div>
  );
};

export default WidgetDisplay;

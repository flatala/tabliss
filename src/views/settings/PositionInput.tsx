import React from "react";
import { WidgetPosition } from "../../db/state";
import { Icon, IconButton } from "../shared";
import "./PositionInput.css";

const positions = [
  {
    value: "topLeft",
    icon: "arrow-up-left",
    title: "Top left",
  },
  {
    value: "topCentre",
    icon: "arrow-up",
    title: "Top centre",
  },
  {
    value: "topRight",
    icon: "arrow-up-right",
    title: "Top right",
  },
  {
    value: "upperLeft",
    icon: "chevron-left",
    title: "Upper left",
  },
  {
    value: "upperCentre",
    icon: "chevron-up",
    title: "Upper centre",
  },
  {
    value: "upperRight",
    icon: "chevron-right",
    title: "Upper right",
  },
  {
    value: "middleLeft",
    icon: "arrow-left",
    title: "Middle left",
  },
  {
    value: "middleCentre",
    icon: "move",
    title: "Middle centre",
  },
  {
    value: "middleRight",
    icon: "arrow-right",
    title: "Middle right",
  },
  {
    value: "bottomLeft",
    icon: "arrow-down-left",
    title: "Bottom left",
  },
  {
    value: "bottomCentre",
    icon: "arrow-down",
    title: "Bottom centre",
  },
  {
    value: "bottomRight",
    icon: "arrow-down-right",
    title: "Bottom right",
  },
] as const;

type Props = {
  value: WidgetPosition;
  onChange: (value: WidgetPosition) => void;
};

const PositionInput: React.FC<Props> = ({ value, onChange }) => (
  <div className="PositionInput">
    <label>Position</label>

    <div className="grid">
      {positions.map((position) => (
        <IconButton
          key={position.value}
          onClick={() => onChange(position.value)}
          primary={value === position.value}
          title={position.title}
        >
          <Icon name={position.icon} />
        </IconButton>
      ))}
    </div>
  </div>
);

export default PositionInput;

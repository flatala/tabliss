import icons from "feather-icons/dist/icons.json";
import React, { FC } from "react";

import {
  DownIcon,
  IconButton,
  RemoveIcon,
  UpIcon,
} from "../../../views/shared";
import { customIcons } from "./customIcons";
import LinkIcon from "./LinkIcon";
import { Link } from "./types";

type Props = Link & {
  number: number;
  onChange: (values: Partial<Link>) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove: () => void;
};

const iconList = Object.keys(icons);

const Input: FC<Props> = ({
  icon,
  name,
  number,
  url,
  onChange,
  onMoveUp,
  onMoveDown,
  onRemove,
}) => (
  <div className="LinkInput" role="group" aria-label={`Link ${number}`}>
    <span
      className="LinkInput-preview"
      title={number <= 9 ? `Keyboard shortcut ${number}` : undefined}
    >
      <LinkIcon icon={icon} url={url} />
    </span>

    <label>
      URL
      <input
        type="url"
        value={url}
        onChange={(event) => onChange({ url: event.target.value })}
      />
    </label>

    <label>
      Name
      <input
        type="text"
        value={name ?? ""}
        onChange={(event) => onChange({ name: event.target.value })}
      />
    </label>

    <label>
      Logo
      <select
        value={icon ?? ""}
        onChange={(event) => onChange({ icon: event.target.value })}
      >
        <option value="">None</option>
        <option value="_favicon">Website logo</option>
        <optgroup label="AI & Custom Icons">
          {customIcons.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </optgroup>
        <optgroup label="Feather Icons">
          {iconList.map((key) => (
            <option key={key}>{key}</option>
          ))}
        </optgroup>
      </select>
    </label>

    <div className="LinkInput-actions">
      <button
        type="button"
        className="button--icon"
        onClick={onMoveUp}
        disabled={!onMoveUp}
        aria-label="Move link up"
        title="Move link up"
      >
        <UpIcon />
      </button>
      <button
        type="button"
        className="button--icon"
        onClick={onMoveDown}
        disabled={!onMoveDown}
        aria-label="Move link down"
        title="Move link down"
      >
        <DownIcon />
      </button>
      <IconButton onClick={onRemove} title="Remove link">
        <RemoveIcon />
      </IconButton>
    </div>
  </div>
);

export default Input;

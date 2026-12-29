import React, { FC } from "react";

import { embedPresets } from "./presets";
import { Props, defaultData } from "./types";

const EmbedSettings: FC<Props> = ({ data = defaultData, setData }) => {
  const activePreset =
    embedPresets.find((preset) => preset.url === data.url)?.id ?? "custom";

  const handlePresetChange = (presetId: string) => {
    const preset = embedPresets.find((item) => item.id === presetId);
    if (!preset) return;

    setData({
      ...data,
      url: preset.url,
      width: preset.width,
      height: preset.height,
    });
  };

  return (
    <div className="EmbedSettings">
      <label>
        Preset
        <select
          value={activePreset}
          onChange={(event) => handlePresetChange(event.target.value)}
        >
          <option value="custom">Custom URL</option>
          {embedPresets.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Embed URL
        <input
          type="url"
          value={data.url}
          placeholder="https://open.spotify.com/playlist/..."
          onChange={(event) => setData({ ...data, url: event.target.value })}
        />
      </label>
      <p className="info">
        Paste any embed URL, or a normal Spotify / YouTube link.
      </p>

      <label>
        Width · {data.width ?? defaultData.width}px
        <br />
        <input
          type="range"
          min={200}
          max={900}
          step={10}
          value={data.width ?? defaultData.width}
          onChange={(event) =>
            setData({ ...data, width: event.target.valueAsNumber })
          }
        />
      </label>

      <label>
        Height · {data.height ?? defaultData.height}px
        <br />
        <input
          type="range"
          min={80}
          max={600}
          step={10}
          value={data.height ?? defaultData.height}
          onChange={(event) =>
            setData({ ...data, height: event.target.valueAsNumber })
          }
        />
      </label>

      <label>
        Corner radius · {data.borderRadius ?? defaultData.borderRadius}px
        <br />
        <input
          type="range"
          min={0}
          max={32}
          step={2}
          value={data.borderRadius ?? defaultData.borderRadius}
          onChange={(event) =>
            setData({ ...data, borderRadius: event.target.valueAsNumber })
          }
        />
      </label>

      <label>
        Opacity · {data.opacity ?? defaultData.opacity}%
        <br />
        <input
          type="range"
          min={50}
          max={100}
          step={5}
          value={data.opacity ?? defaultData.opacity}
          onChange={(event) =>
            setData({ ...data, opacity: event.target.valueAsNumber })
          }
        />
      </label>
    </div>
  );
};

export default EmbedSettings;

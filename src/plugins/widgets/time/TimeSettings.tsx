import React, { FC } from "react";

import {
  Props,
  defaultClockSize,
  defaultData,
  defaultGlassTransparency,
} from "./types";
import TimeZoneInput from "../../../views/shared/timeZone/TimeZoneInput";
import LocationInput from "../weather/LocationInput";

const TimeSettings: FC<Props> = ({ data = defaultData, setData }) => (
  <div className="TimeSettings">
    <label>
      Name
      <input
        type="text"
        value={data.name}
        placeholder="Optional name"
        onChange={(event) => setData({ ...data, name: event.target.value })}
      />
    </label>

    <label>
      Time Zone
      <TimeZoneInput
        timeZone={data.timeZone}
        onChange={(timeZone) => setData({ ...data, timeZone })}
      />
    </label>

    <label>
      <input
        type="radio"
        checked={data.mode === "analogue"}
        onChange={() => setData({ ...data, mode: "analogue" })}
      />{" "}
      Analogue
    </label>

    <label>
      <input
        type="radio"
        checked={data.mode === "digital" && data.hour12}
        onChange={() => setData({ ...data, mode: "digital", hour12: true })}
      />{" "}
      12-hour digital
    </label>

    <label>
      <input
        type="radio"
        checked={data.mode === "digital" && !data.hour12}
        onChange={() => setData({ ...data, mode: "digital", hour12: false })}
      />{" "}
      24-hour digital
    </label>

    <label>
      Time size · {data.timeSize ?? defaultClockSize}%
      <br />
      <input
        type="range"
        min={50}
        max={250}
        step={5}
        value={data.timeSize ?? defaultClockSize}
        onChange={(event) =>
          setData({ ...data, timeSize: event.target.valueAsNumber })
        }
      />
    </label>

    {(data.mode === "digital" || data.showDate || data.showWeather) && (
      <label>
        Glass transparency ·{" "}
        {data.glassTransparency ?? defaultGlassTransparency}%
        <br />
        <input
          type="range"
          min={0}
          max={80}
          step={5}
          value={data.glassTransparency ?? defaultGlassTransparency}
          onChange={(event) =>
            setData({ ...data, glassTransparency: event.target.valueAsNumber })
          }
        />
      </label>
    )}

    <label>
      <input
        type="checkbox"
        checked={data.showSeconds}
        onChange={() => setData({ ...data, showSeconds: !data.showSeconds })}
      />{" "}
      Display seconds
    </label>

    <label>
      <input
        type="checkbox"
        checked={data.showMinutes}
        onChange={() => setData({ ...data, showMinutes: !data.showMinutes })}
      />{" "}
      Display minutes
    </label>

    {data.mode === "digital" && data.hour12 && (
      <label>
        <input
          type="checkbox"
          checked={data.showDayPeriod}
          onChange={() =>
            setData({ ...data, showDayPeriod: !data.showDayPeriod })
          }
        />{" "}
        Display day period
      </label>
    )}

    <label>
      <input
        type="checkbox"
        checked={data.showDate}
        onChange={() => setData({ ...data, showDate: !data.showDate })}
      />{" "}
      Display date
    </label>
    {(data.showDate || data.showWeather) && (
      <label>
        Date &amp; weather size · {data.dateSize ?? defaultClockSize}%
        <br />
        <input
          type="range"
          min={50}
          max={250}
          step={5}
          value={data.dateSize ?? defaultClockSize}
          onChange={(event) =>
            setData({ ...data, dateSize: event.target.valueAsNumber })
          }
        />
      </label>
    )}

    <label>
      <input
        type="checkbox"
        checked={Boolean(data.showWeather)}
        onChange={() => setData({ ...data, showWeather: !data.showWeather })}
      />{" "}
      Display location &amp; weather
    </label>

    {data.showWeather && (
      <>
        <LocationInput
          latitude={data.latitude}
          longitude={data.longitude}
          onChange={({ name, ...coords }) =>
            setData({
              ...data,
              ...coords,
              locationName: name ?? data.locationName,
            })
          }
        />

        <label>
          Location name
          <input
            type="text"
            value={data.locationName || ""}
            placeholder="e.g. Berlin"
            onChange={(event) =>
              setData({
                ...data,
                locationName: event.target.value || undefined,
              })
            }
          />
        </label>

        <label>
          <input
            type="radio"
            checked={(data.weatherUnits ?? "si") === "si"}
            onChange={() => setData({ ...data, weatherUnits: "si" })}
          />{" "}
          Metric (°C)
        </label>

        <label>
          <input
            type="radio"
            checked={data.weatherUnits === "us"}
            onChange={() => setData({ ...data, weatherUnits: "us" })}
          />{" "}
          Imperial (°F)
        </label>
      </>
    )}
  </div>
);

export default TimeSettings;

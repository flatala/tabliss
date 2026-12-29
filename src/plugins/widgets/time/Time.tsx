import React, { FC } from "react";
import { useIntl } from "react-intl";

import { useCachedEffect, useTime } from "../../../hooks";
import { HOURS } from "../../../utils";
import { getForecast } from "../weather/api";
import { findCurrent, weatherCodes } from "../weather/conditions";
import Analogue from "./Analogue";
import Digital from "./Digital";
import FrostedIcon from "./FrostedIcon";
import FrostedText from "./FrostedText";
import {
  Props,
  defaultClockSize,
  defaultData,
  defaultGlassTransparency,
} from "./types";
import "./Time.sass";
import { utcToZonedTime } from "date-fns-tz";

const Time: FC<Props> = ({
  cache,
  data = defaultData,
  loader,
  setCache,
}) => {
  const {
    hour12,
    mode,
    name,
    showDate,
    showMinutes,
    showSeconds,
    timeZone,
    showDayPeriod = true,
    timeSize = defaultClockSize,
    dateSize = defaultClockSize,
    glassTransparency = defaultGlassTransparency,
    showWeather = false,
    latitude,
    longitude,
    locationName,
    weatherUnits = "si",
  } = data;
  const intl = useIntl();
  const absoluteTime = useTime("absolute");
  let time = useTime(timeZone ? "absolute" : "zoned");

  if (timeZone) {
    time = utcToZonedTime(time, timeZone);
  }

  useCachedEffect(
    () => {
      if (!showWeather || !latitude || !longitude) return;
      getForecast(
        { latitude, longitude, units: weatherUnits },
        loader,
      ).then(setCache);
    },
    cache ? cache.timestamp + 6 * HOURS : 0,
    [showWeather, latitude, longitude, weatherUnits],
  );

  const conditions =
    showWeather && cache && cache.conditions
      ? findCurrent(cache.conditions, absoluteTime.getTime())
      : null;

  const formattedDate = showDate
    ? intl.formatDate(time, {
        day: "numeric",
        month: "long",
        weekday: "long",
      })
    : "";

  const locationText = showWeather ? locationName?.trim() || "" : "";
  const temperatureText =
    showWeather && conditions ? `${Math.round(conditions.temperature)}°` : "";
  const weatherIcon =
    showWeather && conditions
      ? weatherCodes[conditions.weatherCode] ?? "cloud"
      : null;

  return (
    <div
      className="Time"
      style={
        {
          "--clock-time-size": `${timeSize}%`,
          "--clock-glass-transparency": `${glassTransparency}%`,
        } as React.CSSProperties
      }
    >
      {mode === "analogue" ? (
        <Analogue
          time={time}
          showMinutes={showMinutes}
          showSeconds={showSeconds}
        />
      ) : (
        <Digital
          time={time}
          hour12={hour12}
          showMinutes={showMinutes}
          showSeconds={showSeconds}
          showDayPeriod={showDayPeriod}
          sizeKey={timeSize}
        />
      )}
      {name && (
        <h2>
          <FrostedText text={name} />
        </h2>
      )}

      {showDate && (
        <h3
          className="ClockDate"
          style={{ fontSize: `${(1.4 * dateSize) / 100}em` }}
        >
          <FrostedText text={formattedDate} sizeKey={dateSize} />
        </h3>
      )}

      {(locationText || temperatureText || weatherIcon) && (
        <h3
          className="ClockWeather"
          style={{ fontSize: `${(1.25 * dateSize) / 100}em` }}
        >
          {locationText && (
            <FrostedText text={locationText} sizeKey={dateSize} />
          )}
          {(weatherIcon || temperatureText) && (
            <span className="ClockWeather-temp">
              {weatherIcon && <FrostedIcon name={weatherIcon} />}
              {temperatureText && (
                <FrostedText text={temperatureText} sizeKey={dateSize} />
              )}
            </span>
          )}
        </h3>
      )}
    </div>
  );
};

export default Time;

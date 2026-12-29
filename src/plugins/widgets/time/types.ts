import { API } from "../../types";
import { Cache as WeatherCache } from "../weather/types";

export const defaultClockSize = 100;
export const defaultGlassTransparency = 40;

type Data = {
  hour12: boolean;
  mode: "analogue" | "digital";
  showDate: boolean;
  showMinutes: boolean;
  showSeconds: boolean;
  showDayPeriod?: boolean;
  timeZone: string | null;
  name?: string;
  timeSize?: number;
  dateSize?: number;
  glassTransparency?: number;
  showWeather?: boolean;
  latitude?: number;
  longitude?: number;
  locationName?: string;
  weatherUnits?: "si" | "us";
};

export type Cache = WeatherCache;

export type Props = API<Data, Cache>;

export const defaultData: Data = {
  mode: "digital",
  hour12: false,
  showDate: false,
  showMinutes: true,
  showSeconds: false,
  showDayPeriod: true,
  timeZone: null,
  showWeather: false,
  weatherUnits: "si",
};

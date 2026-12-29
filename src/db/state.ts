import { DB, Storage } from "../lib";
import { defaultLocale } from "../locales";

/**
 * Database state
 */
export interface State {
  /** Background state */
  background: BackgroundState;
  /** Widget state */
  [key: `widget/${string}`]: WidgetState | null;
  /** Plugin data */
  [key: `data/${string}`]: unknown;
  /** Whether focus has been activated */
  focus: boolean;
  /** Locale selected */
  locale: string;
  /** Time zone selected, if any */
  timeZone: string | null;
}

export interface BackgroundState {
  id: string;
  key: string;
  display: BackgroundDisplay;
}

export interface BackgroundDisplay {
  blur?: number;
  luminosity?: number;
}

export interface WidgetState {
  id: string;
  key: string;
  order: number;
  display: WidgetDisplay;
}

export type WidgetAlign = "left" | "centre" | "right";

export interface WidgetDisplay {
  colour?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  position: WidgetPosition;
  align?: WidgetAlign;
  y?: number;
}

export type WidgetPosition =
  | "topLeft"
  | "topCentre"
  | "topRight"
  | "upperLeft"
  | "upperCentre"
  | "upperRight"
  | "middleLeft"
  | "middleCentre"
  | "middleRight"
  | "bottomLeft"
  | "bottomCentre"
  | "bottomRight";

// Init data for the store
const initData: State = {
  background: {
    id: "default-image",
    key: "background/image",
    display: {
      luminosity: -0.2,
      blur: 0,
    },
  },
  "widget/default-time": {
    id: "default-time",
    key: "widget/time",
    order: 0,
    display: {
      position: "middleCentre",
      align: "centre",
      y: 21.4,
    },
  },
  "data/default-time": {
    mode: "digital",
    hour12: false,
    showDate: true,
    showMinutes: true,
    showSeconds: true,
    showDayPeriod: true,
    timeZone: null,
    showWeather: true,
    weatherUnits: "si",
    timeSize: 50,
    dateSize: 75,
    glassTransparency: 45,
    latitude: 52.2298,
    longitude: 21.0118,
    locationName: "Warsaw",
  },
  "widget/default-links": {
    id: "default-links",
    key: "widget/links",
    order: 1,
    display: {
      position: "middleCentre",
      align: "centre",
      y: 4,
    },
  },
  "data/default-links": {
    columns: 1,
    layout: "horizontal",
    glassTransparency: 55,
    links: [
      {
        url: "https://mail.proton.me/u/1/inbox#category=primary",
        name: "Proton Mail",
        icon: "mail",
      },
      {
        url: "https://www.youtube.com/",
        name: "YouTube",
        icon: "youtube",
      },
      {
        url: "https://github.com/flatala",
        name: "GitHub",
        icon: "github",
      },
      {
        url: "https://chatgpt.com/",
        name: "ChatGPT",
        icon: "_openai",
      },
    ],
    visible: true,
    linkOpenStyle: false,
  },
  "widget/default-search": {
    id: "default-search",
    key: "widget/search",
    order: 2,
    display: {
      position: "middleCentre",
      align: "centre",
      y: 49.5,
    },
  },
  "data/default-search": {
    searchEngine: "duckduckgo",
  },
  focus: false,
  locale: defaultLocale,
  timeZone: null,
};

// Database storage
export const db = DB.init<State>(initData);

// Cache storage
export const cache = DB.init<Record<string, unknown | undefined>>();

// Persist data
export const dbStorage = Storage.extension(db, "tabliss/config", "sync");

export const cacheStorage = Storage.extension(cache, "tabliss/cache", "local");

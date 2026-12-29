import { Config } from "../../types";
import Time from "./Time";
import TimeSettings from "./TimeSettings";

const config: Config = {
  key: "widget/time",
  name: "Clock & Weather",
  description: "Time, date, and local weather.",
  dashboardComponent: Time,
  settingsComponent: TimeSettings,
};

export default config;

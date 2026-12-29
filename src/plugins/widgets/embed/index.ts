import { Config } from "../../types";
import Embed from "./Embed";
import EmbedSettings from "./EmbedSettings";

const config: Config = {
  key: "widget/embed",
  name: "Embed",
  description: "Embed Spotify, YouTube, weather radar, or any custom URL.",
  dashboardComponent: Embed,
  settingsComponent: EmbedSettings,
};

export default config;

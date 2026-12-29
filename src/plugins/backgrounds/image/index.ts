import { Config } from "../../types";
import Image from "./Image";
import ImageSettings from "./ImageSettings";

const config: Config = {
  key: "background/image",
  name: "Wallpaper",
  description: "Use the default wallpaper or upload your own.",
  dashboardComponent: Image,
  settingsComponent: ImageSettings,
  supportsBackdrop: true,
};

export default config;

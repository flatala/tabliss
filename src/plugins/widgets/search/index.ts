import { Config } from "../../types";
import Search from "./Search";
import SearchSettings from "./SearchSettings";

const config: Config = {
  key: "widget/search",
  name: "Search",
  description: "Search the web.",
  dashboardComponent: Search,
  settingsComponent: SearchSettings,
};

export default config;

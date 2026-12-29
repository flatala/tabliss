import links from "./links";
import search from "./search";
import time from "./time";

export const widgetConfigs = [links, search, time];

widgetConfigs.sort((a, b) => a.name.localeCompare(b.name));

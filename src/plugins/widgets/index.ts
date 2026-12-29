import embed from "./embed";
import links from "./links";
import search from "./search";
import time from "./time";

export const widgetConfigs = [embed, links, search, time];

widgetConfigs.sort((a, b) => a.name.localeCompare(b.name));

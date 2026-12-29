import React, { FC } from "react";
import { Icon } from "../../../views/shared";
import { customIconMap } from "./customIcons";
import { Link } from "./types";

const LinkIcon: FC<Pick<Link, "icon" | "url">> = ({ icon, url }) => {
  if (icon && icon in customIconMap) {
    return (
      <i>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={customIconMap[icon].path} />
        </svg>
      </i>
    );
  }

  if (icon !== "_favicon") {
    return icon ? <Icon name={icon} /> : null;
  }

  try {
    const { hostname, protocol } = new URL(url);
    if (!hostname || !["https:", "http:"].includes(protocol)) return null;

    return (
      <i>
        <img
          alt={hostname}
          referrerPolicy="no-referrer"
          src={`https://icons.duckduckgo.com/ip3/${hostname}.ico`}
        />
      </i>
    );
  } catch {
    return null;
  }
};

export default LinkIcon;

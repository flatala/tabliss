import React, { FC } from "react";

import { useKeyPress, useToggle } from "../../../hooks";
import { Icon } from "../../../views/shared";
import Display from "./Display";
import {
  Props,
  defaultData,
  defaultGlassTransparency,
  defaultMaxWidth,
} from "./types";
import "./Links.sass";

const Links: FC<Props> = ({ data = defaultData }) => {
  const [visible, toggleVisible] = useToggle();

  useKeyPress(
    ({ key }) => {
      const index = Number(key) - 1;
      if (data.links[index]) {
        data.linkOpenStyle
          ? window.open(data.links[index].url, "_blank")
          : window.location.assign(data.links[index].url);
      }
    },
    ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  );

  const layout = data.layout ?? (data.columns > 1 ? "horizontal" : "vertical");
  const glassTransparency = data.glassTransparency ?? defaultGlassTransparency;
  const maxWidth = data.maxWidth ?? defaultMaxWidth;

  return (
    <div
      className={`Links Links--${layout}`}
      style={
        {
          "--links-glass-transparency": `${glassTransparency}%`,
          "--links-max-width": `${maxWidth}vw`,
        } as React.CSSProperties
      }
    >
      {data.visible || visible ? (
        data.links.map((link, index) => (
          <Display
            key={index}
            number={index + 1}
            linkOpenStyle={data.linkOpenStyle}
            {...link}
          />
        ))
      ) : (
        <a onClick={toggleVisible} title="Show quick links">
          <Icon name="link-2" />
        </a>
      )}
    </div>
  );
};

export default Links;

import React, { FC } from "react";

import FrostedText from "./FrostedText";
import { useFormattedTime } from "./IntlTime";

type Props = {
  hour12: boolean;
  showMinutes: boolean;
  showSeconds: boolean;
  showDayPeriod: boolean;
  time: Date;
  sizeKey?: number;
};

const Digital: FC<Props> = ({ sizeKey, ...props }) => {
  const text = useFormattedTime(props);

  return (
    <div className="Time Digital">
      <h1>
        <FrostedText text={text} sizeKey={sizeKey} />
      </h1>
    </div>
  );
};

export default Digital;

import React from "react";
import { db } from "../../db/state";
import { useValue } from "../../lib/db/react";
import { getConfig } from "../../plugins";
import Plugin from "../shared/Plugin";

const Background: React.FC = () => {
  const background = useValue(db, "background");

  React.useEffect(() => {
    if (background.key !== "background/image") {
      localStorage.removeItem("bg-preview");
      localStorage.removeItem("bg-preview-key");
      document.documentElement.style.backgroundImage = "";
    }
  }, [background.key]);

  const { dashboardComponent } = getConfig(background.key);

  return (
    <div className="Background">
      <Plugin id={background.id} component={dashboardComponent} />
    </div>
  );
};

export default Background;

import React from "react";
import { createRoot } from "react-dom/client";
import Root from "./views/Root";

// Render app into root element
createRoot(document.getElementById("root")!).render(<Root />);

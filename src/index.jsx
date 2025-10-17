import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BriefItinerary } from "./screens/BriefItinerary";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <BriefItinerary />
  </StrictMode>
);

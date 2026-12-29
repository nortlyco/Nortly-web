import { createRoot } from "react-dom/client";
import { PAGES } from "./pages";
const path = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
const R = PAGES[path] || PAGES["/"];
const Comp = R.component;
createRoot(document.getElementById("root")!).render(<Comp />);

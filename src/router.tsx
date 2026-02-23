import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/home";
import type { RegionData } from "./type";

export async function regionLoader() {
  const res = await fetch("/indonesia_regions.json");
  const data: RegionData = await res.json();
  return data;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: regionLoader,
  },
]);

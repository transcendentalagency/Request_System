import { createBrowserRouter, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";


export const router = createBrowserRouter([
  {
    path: `/`,
    element: <Dashboard />
  },
]);
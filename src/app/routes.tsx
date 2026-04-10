import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Portfolio } from "./components/Portfolio";
import { Artists } from "./components/Artists";
import { Booking } from "./components/Booking";
import { About } from "./components/About";
import { LegalPlaceholder } from "./components/LegalPlaceholder";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "portfolio", Component: Portfolio },
      { path: "artists", Component: Artists },
      { path: "booking", Component: Booking },
      { path: "about", Component: About },
      {
        path: "mentions-legales",
        element: <LegalPlaceholder title="Mentions légales" />,
      },
      {
        path: "politique-confidentialite",
        element: <LegalPlaceholder title="Politique de confidentialité" />,
      },
    ],
  },
]);

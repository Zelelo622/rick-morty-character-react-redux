import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import { Suspense } from "react";
import Home from "../pages/Home";
import Spinner from "../components/Spinner/Spinner";
import Favorites from "../pages/Favorites";
import CharacterDetails from "../pages/CharacterDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Spinner />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "game/:id",
        element: (
          <Suspense fallback={<Spinner />}>
            <CharacterDetails />
          </Suspense>
        ),
      },
      {
        path: "favorites",
        element: (
          <Suspense fallback={<Spinner />}>
            <Favorites />
          </Suspense>
        ),
      },
    ],
  },
]);

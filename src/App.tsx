import { RouterProvider } from "react-router-dom";
import { router } from "./app/router";
import { ReactElement } from "react";

function App(): ReactElement {
  return <RouterProvider router={router} />;
}

export default App;

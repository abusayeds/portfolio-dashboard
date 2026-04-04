import { createBrowserRouter } from "react-router-dom";
import { dashboardItems } from "../constants/router.constants";
import Main from "../layouts/Main/Main";
import { routesGenerators } from "../utils/routesGenerators";

const router = createBrowserRouter([
  {
    element: (
      // <ProtectedRoute>
      <Main />
      // </ProtectedRoute>
    ),
    children: routesGenerators(dashboardItems),
  },
]);

export default router;

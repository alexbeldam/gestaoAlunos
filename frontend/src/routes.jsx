import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { MainLayout } from "./layouts";
import { Home, Class } from "./pages";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path='/' element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path='/class' element={<Class />} />
      </Route>
    </Route>
  )
);

export default function Routes() {
  return <RouterProvider router={router} />;
}

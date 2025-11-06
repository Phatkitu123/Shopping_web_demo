import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardLayout from "./layout/DasboardLayout";
import ProductPage from "./page/ProductPage";
import LoginPage from "./page/LoginPage";
import HomePage from "./page/HomePage";
import { Provider } from "react-redux";
import { persistor, store } from "./redux/store";
import ProfilePage from "./page/ProfilePage";
import { PersistGate } from "redux-persist/integration/react";
import ProductDetailPage from "./page/ProductDetailPage";
import CartPage from "./page/CartPage";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/profile",
      element: <ProfilePage />,
    },
    {
      path: "/cart-page",
      element: <CartPage />,
    },
    {
      path: "/detail/:id",
      element: <ProductDetailPage />,
    },
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [
        {
          path: "product",
          element: <ProductPage />,
        },
        {
          path: "user",
          element: <h1>User dashboard</h1>,
        },
      ],
    },
  ]);
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <RouterProvider router={router} />
        </PersistGate>
      </Provider>
    </>
  );
}

export default App;

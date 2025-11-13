import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayOut from "./LayOuts/RootLayOut.jsx";
import Home from "./Compoents/Home/Home.jsx";
import AllProducts from "./Compoents/AllProducts/AllProducts.jsx";
import AuthProvider from "./AuthProvider/AuthProvider.jsx";
import Register from "./Compoents/Register/Register.jsx";
import MyProducts from "./Compoents/MyProducts/MyProducts.jsx";
import MyBids from "./Compoents/MyBids/MyBids.jsx";
import ProductDetails from "./Compoents/ProductDetails/ProductDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayOut,
    children: [
      { index: true, Component: Home },
      { path: "/allProducts", Component: AllProducts },
      { path: "/register", Component: Register },
      { path: "/myProducts", element: <MyProducts></MyProducts> },
      { path: "/myBids", element: <MyBids></MyBids> },
      {
        path: "/productDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        Component: ProductDetails,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);

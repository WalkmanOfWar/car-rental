import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage.tsx";
import "./index.css";
import App from "./App.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import CarsPage from "./pages/CarsPage.tsx";
import CarDetailPage from "./pages/CarDetailPage.tsx";
import DashboardPage from "./pages/DashboardPage.tsx";
import AdminPage from "./pages/AdminPage.tsx";
import { RequireRole } from "./routes/RequireRole.tsx";
import { RequireAuth } from "./routes/RequireAuth.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import ForbiddenPage from "./pages/ForbiddenPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import VerifyEmailPage from "./pages/VerifyEmailPage.tsx";
import EditCarPage from "./pages/EditCarPage.tsx";
import NewCarPage from "./pages/NewCarPage.tsx";
import "./i18n";
const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      { path: "/", element: <HomePage /> },

      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/cars", element: <CarsPage /> },
      { path: "/cars/:id", element: <CarDetailPage /> },
      { path: "forbidden", element: <ForbiddenPage /> },
      { path: "/verify", element: <VerifyEmailPage /> },
      {
        path: "/dashboard",
        element: (
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        ),
      },
      {
        path: "/admin",
        element: (
          <RequireRole role="ROLE_ADMIN">
            <AdminPage />
          </RequireRole>
        ),
      },
      {
        path: "/admin/cars/:id/edit",
        element: (
          <RequireRole role="ROLE_ADMIN">
            <EditCarPage />
          </RequireRole>
        ),
      },
      {
        path: "/admin/cars/new",
        element: (
          <RequireRole role="ROLE_ADMIN">
            <NewCarPage />
          </RequireRole>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);

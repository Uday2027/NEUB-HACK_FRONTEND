import App from "@/App";
import DashboradLayout from "@/components/layout/DashboradLayout";
import { LoginForm } from "@/pages/auth/login-form";
import { SignupForm } from "@/pages/auth/signup-form";
import VerifyPage from "@/pages/auth/verify";
import Home from "@/pages/Home/Home";
import { generateRoutes } from "@/utils/generateRoutes";
import { createBrowserRouter } from "react-router-dom";
import { adminSidebarItems } from "./adminSidebarItems";
import { centerSidebarItems } from "./centerSidebarItems";
import VaccineDashboard from "@/pages/User/VaccineDashboard";
import NotificationsComponent from "@/pages/User/NotificationComponent";
import ApplyVaccine from "@/pages/User/ApplyVaccine";
import CenterMap from "@/pages/User/CenterMap";
import VaccinationCertificate from "@/pages/User/VaccinationCertificate";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: Home,
        path: "/",
      },
      {
        Component: VaccineDashboard,
        path: "dashboard",
      },
      {
        Component: NotificationsComponent,
        path: "notifications",
      },
      {
        Component: ApplyVaccine,
        path: "apply-vaccine",
      },
      {
        Component: CenterMap,
        path: "center-map",
      },
      {
        Component: VaccinationCertificate,
        path: "vaccination-certificate",
      },
    ],
  },
  {
    Component: DashboradLayout,
    path: "/admin",
    children: [...generateRoutes(adminSidebarItems)],
  },
  {
    Component: DashboradLayout,
    path: "/center",
    children: [...generateRoutes(centerSidebarItems)],
  },
  {
    Component: SignupForm,
    path: "signup",
  },
  {
    Component: LoginForm,
    path: "login",
  },
  {
    Component: VerifyPage,
    path: "verify",
  },
]);

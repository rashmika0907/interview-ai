import { lazy } from "react"
import { createBrowserRouter } from "react-router"
import Protected from "./features/auth/components/Protected"
import { SuspendedRoute } from "./router/RouteFrame.jsx"

const LandingPage = lazy(() => import("./marketing/LandingPage.jsx"))
const Login = lazy(() => import("./features/auth/pages/Login"))
const Register = lazy(() => import("./features/auth/pages/Register"))
const Home = lazy(() => import("./features/interview/pages/Home"))
const Interview = lazy(() => import("./features/interview/pages/Interview"))

export const router = createBrowserRouter([
    {
        path: "/",
        element: <SuspendedRoute><LandingPage /></SuspendedRoute>
    },
    {
        path: "/login",
        element: <SuspendedRoute><Login /></SuspendedRoute>
    },
    {
        path: "/register",
        element: <SuspendedRoute><Register /></SuspendedRoute>
    },
    {
        path: "/app",
        element: <SuspendedRoute><Protected><Home /></Protected></SuspendedRoute>
    },
    {
        path: "/app/interview/:interviewId",
        element: <SuspendedRoute><Protected><Interview /></Protected></SuspendedRoute>
    }
])

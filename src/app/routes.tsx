import { createBrowserRouter } from "react-router";
import { Onboarding } from "./components/Onboarding";
import { Login } from "./components/Login";
import { Home } from "./components/Home";
import { Challenges } from "./components/Challenges";
import { UploadProof } from "./components/UploadProof";
import { Leaderboard } from "./components/Leaderboard";
import { Achievements } from "./components/Achievements";
import { Profile } from "./components/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Onboarding,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/challenges",
    Component: Challenges,
  },
  {
    path: "/upload-proof/:challengeId",
    Component: UploadProof,
  },
  {
    path: "/leaderboard",
    Component: Leaderboard,
  },
  {
    path: "/achievements",
    Component: Achievements,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);

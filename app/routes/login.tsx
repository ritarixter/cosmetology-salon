import type { Route } from "./+types/login";
import { LoginPage } from "../pages/LoginPage/LoginPage";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login Page" }, { name: "description", content: "" }];
}

export default function Login() {
  return (
    <GuestOnly>
      <LoginPage />
    </GuestOnly>
  );
}

import type { Route } from "./+types/register";
import { RegisterPage } from "../pages/RegisterPage/RegisterPage";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Register Page" }, { name: "description", content: "" }];
}

export default function Register() {
  return (
    <GuestOnly>
      <RegisterPage />
    </GuestOnly>
  );
}

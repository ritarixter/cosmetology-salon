import type { Route } from "./+types/forgot-password";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage/ForgotPasswordPage";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Forgot Password" },
    { name: "description", content: "Reset your Cosmetology Salon account password." },
  ];
}

export default function ForgotPassword() {
  return (
    <GuestOnly>
      <ForgotPasswordPage />
    </GuestOnly>
  );
}

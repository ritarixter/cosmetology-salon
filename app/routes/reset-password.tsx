import type { Route } from "./+types/reset-password";
import { ResetPasswordPage } from "../pages/ResetPasswordPage/ResetPasswordPage";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Reset Password" },
    {
      name: "description",
      content: "Set a new password for your Cosmetology Salon account.",
    },
  ];
}

export default function ResetPassword() {
  return (
    <GuestOnly>
      <ResetPasswordPage />
    </GuestOnly>
  );
}

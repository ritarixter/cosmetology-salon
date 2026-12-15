import type { Route } from "./+types/verify-email";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";
import { VerifyEmailPage } from "../pages/VerifyEmailPage/VerifyEmailPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Verify Email" },
    {
      name: "description",
      content: "Verify your Cosmetology Salon email address.",
    },
  ];
}

export default function VerifyEmail() {
  return (
    <GuestOnly>
      <VerifyEmailPage />
    </GuestOnly>
  );
}

import type { Route } from "./+types/check-email";
import { CheckEmailPage } from "../pages/CheckEmailPage/CheckEmailPage";
import { GuestOnly } from "~/components/GuestOnly/GuestOnly";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Check Your Email" },
    {
      name: "description",
      content: "Check your email for a password reset link.",
    },
  ];
}

export default function CheckEmail() {
  return (
    <GuestOnly>
      <CheckEmailPage />
    </GuestOnly>
  );
}

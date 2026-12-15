import type { Route } from "./+types/not-found";

import { NotFoundPage } from "~/pages/NotFoundPage/NotFoundPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "404 - Page not found" },
    {
      name: "description",
      content: "The page you are looking for does not exist.",
    },
  ];
}

export default function NotFound() {
  return <NotFoundPage />;
}

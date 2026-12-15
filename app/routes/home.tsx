import type { Route } from "./+types/home";
import { HomePage } from "../pages/HomePage/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Cosmetology Salon" },
    { name: "description", content: "Cosmetology salon — beauty and skin care services." },
  ];
}

export default function Home() {
  return <HomePage />;
}

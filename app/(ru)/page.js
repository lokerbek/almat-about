import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import Landing from "@/components/Landing";

export default function Home() {
  return <Landing profile={profile} t={ui.ru} />;
}

import { profile } from "@/data/profile";
import { projectPages } from "@/data/pages";
import { ui } from "@/data/ui";
import Landing from "@/components/Landing";

export default function Home() {
  return <Landing profile={profile} pages={projectPages} t={ui.ru} />;
}

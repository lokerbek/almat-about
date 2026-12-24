import { profile } from "@/data/profile.en";
import { projectPages } from "@/data/pages.en";
import { ui } from "@/data/ui";
import Landing from "@/components/Landing";

export default function Home() {
  return <Landing profile={profile} pages={projectPages} t={ui.en} />;
}

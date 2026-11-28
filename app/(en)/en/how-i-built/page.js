import { profile } from "@/data/profile.en";
import { howIBuilt } from "@/data/pages.en";
import { ui } from "@/data/ui";
import { howIBuiltRoute } from "@/lib/routes";

const route = howIBuiltRoute({ data: howIBuilt, profile, t: ui.en });

export const metadata = route.metadata;
export default route.Page;

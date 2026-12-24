import { profile } from "@/data/profile";
import { howIBuilt } from "@/data/pages";
import { ui } from "@/data/ui";
import { howIBuiltRoute } from "@/lib/routes";

const route = howIBuiltRoute({ data: howIBuilt, profile, t: ui.ru });

export const metadata = route.metadata;
export default route.Page;

import { profile } from "@/data/profile.en";
import { projectPages } from "@/data/pages.en";
import { ui } from "@/data/ui";
import { projectRoute } from "@/lib/routes";

const route = projectRoute({ pages: projectPages, profile, t: ui.en });

// Неизвестный slug отсекает notFound() внутри страницы:
// с cacheComponents экспорт dynamicParams = false не поддерживается.
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

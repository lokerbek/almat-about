import { profile } from "@/data/profile";
import { projectPages } from "@/data/pages";
import { ui } from "@/data/ui";
import { projectRoute } from "@/lib/routes";

const route = projectRoute({ pages: projectPages, profile, t: ui.ru });

// Неизвестный slug отсекает notFound() внутри страницы:
// с cacheComponents экспорт dynamicParams = false не поддерживается.
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

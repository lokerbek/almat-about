import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import ProjectPage from "@/components/ProjectPage";
import HowIBuiltPage from "@/components/HowIBuiltPage";

// Логика страницы /projects/[slug] для любого языка. Роуты ru и en только передают свои данные.
export function projectRoute({ pages, profile, t }) {
  const find = (slug) => pages.find((page) => page.slug === slug);

  return {
    // Какие [slug] собрать заранее при npm run build: по одному HTML на каждый проект.
    generateStaticParams() {
      return pages.map((page) => ({ slug: page.slug }));
    },

    // <title> и description для конкретного проекта.
    async generateMetadata({ params }) {
      const page = find((await params).slug);
      if (!page) return {};
      return { title: `${page.title} · ${profile.name}`, description: page.task };
    },

    async Page({ params }) {
      const { slug } = await params;
      const page = find(slug);
      if (!page) notFound();
      return (
        <Shell profile={profile} t={t} subpath={`/projects/${slug}`}>
          <ProjectPage page={page} t={t} />
        </Shell>
      );
    },
  };
}

// Страница /how-i-built для любого языка.
export function howIBuiltRoute({ data, profile, t }) {
  return {
    metadata: { title: `${data.title} · ${profile.name}`, description: data.intro },

    Page() {
      return (
        <Shell profile={profile} t={t} subpath="/how-i-built">
          <HowIBuiltPage data={data} t={t} />
        </Shell>
      );
    },
  };
}

import { EffectsRouteView } from "@/components/EffectsRouteView";

export default async function EffectDetailSlugPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  return (
    <EffectsRouteView
      initialCategory={category === "featured" ? "featured" : category}
      preSelectedSlug={slug}
    />
  );
}

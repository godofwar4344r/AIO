import { EffectsRouteView } from "@/components/EffectsRouteView";

export default async function EffectsCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return (
    <EffectsRouteView
      initialCategory={category === "featured" ? "featured" : category}
    />
  );
}

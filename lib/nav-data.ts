export type MenuItem = {
  label: string;
  href: string;
  icon: string;
};

export type MenuColumn = {
  title: string;
  items: MenuItem[];
};

export type MenuKey = "categories" | "docs";

export const MENUS: Record<MenuKey, MenuColumn[]> = {
  categories: [
    {
      title: "Showcases",
      items: [
        { label: "All Modules", href: "/effects", icon: "/svgs/menu/home.svg" },
        { label: "Featured Kits", href: "/effects/featured", icon: "/svgs/menu/Featured.svg" },
        { label: "Case Studies", href: "/case-studies", icon: "/svgs/menu/Component.svg" },
        { label: "Vertical Kits", href: "/templates", icon: "/svgs/menu/Background.svg" },
      ],
    },
    {
      title: "Conversion UI",
      items: [
        { label: "Text Reveals", href: "/effects/text-animations", icon: "/svgs/menu/Text.svg" },
        { label: "Ambient Scenes", href: "/effects/backgrounds", icon: "/svgs/menu/Background.svg" },
        { label: "Action CTAs", href: "/effects/buttons", icon: "/svgs/menu/Button.svg" },
        { label: "Showcase Grids", href: "/effects/carousels", icon: "/svgs/menu/carousel.svg" },
        { label: "UI Systems", href: "/effects/components", icon: "/svgs/menu/Component.svg" },
        { label: "Navigation", href: "/effects/navigation", icon: "/svgs/menu/Navigation.svg" },
      ],
    },
    {
      title: "AI & Motion",
      items: [
        { label: "Scroll Engine", href: "/effects/scroll-effects", icon: "/svgs/menu/Scroll.svg" },
        { label: "Cursor Physics", href: "/effects/cursor-effects", icon: "/svgs/menu/Cursor.svg" },
        { label: "Transitions", href: "/effects/page-transitions", icon: "/svgs/menu/Transtion.svg" },
        { label: "Preloaders", href: "/effects/loaders", icon: "/svgs/menu/loader.svg" },
        { label: "WebGL Surfaces", href: "/effects/webgl-effects", icon: "/svgs/menu/webGL.svg" },
      ],
    },
  ],
  docs: [
    {
      title: "Architecture",
      items: [
        { label: "Platform Overview", href: "/docs", icon: "/svgs/menu/Introduction.svg" },
        { label: "Web Integration", href: "/docs/installation", icon: "/svgs/menu/Installation.svg" },
        { label: "Component CLI", href: "/docs/cli", icon: "/svgs/menu/CLI.svg" },
        { label: "AI Agent Tools", href: "/docs/mcp", icon: "/svgs/menu/mcp.svg" },
      ],
    },
    {
      title: "Commercial",
      items: [
        { label: "Retainer Pricing", href: "/pricing", icon: "/svgs/menu/Featured.svg" },
        { label: "Stack & Deps", href: "/docs/dependencies", icon: "/svgs/menu/Dependencies.svg" },
        { label: "Client Licensing", href: "/docs/license", icon: "/svgs/menu/license.svg" },
      ],
    },
  ],
};

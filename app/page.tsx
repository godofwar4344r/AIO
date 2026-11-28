import fs from "node:fs";
import path from "node:path";
import VaultClient from "@/components/VaultClient";

export default function Page() {
  const contentDir = path.join(process.cwd(), "app", "content");
  const siteHtml = fs.readFileSync(path.join(contentDir, "site.html"), "utf8");
  const loaderHtml = fs.readFileSync(path.join(contentDir, "loader.html"), "utf8");
  return <VaultClient siteHtml={siteHtml} loaderHtml={loaderHtml} />;
}

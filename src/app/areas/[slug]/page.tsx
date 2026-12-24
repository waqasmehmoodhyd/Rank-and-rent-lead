import { permanentRedirect } from "next/navigation";
import { locationsData, SERVICE_SLUG } from "@/config/locations-data";

export function generateStaticParams() {
  return locationsData.map((loc) => ({ slug: loc.slug }));
}

export default async function LegacyAreaRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/${SERVICE_SLUG}/${slug}/`);
}

import { notFound } from "next/navigation";
import LandingPage from "../../landing-page";
import { campaignSources, normalizeSource } from "../../../lib/campaign-sources.mjs";

export function generateStaticParams() {
  return campaignSources.map((source) => ({ source }));
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const source = normalizeSource((await params).source);
  if (!source) notFound();
  return <LandingPage source={source} />;
}

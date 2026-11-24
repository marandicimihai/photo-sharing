export const campaignSources = ["ig", "ig-story-a", "ig-story-final", "tt"];

export function normalizeSource(value) {
  return campaignSources.includes(value) ? value : undefined;
}

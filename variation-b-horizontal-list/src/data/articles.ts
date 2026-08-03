export type Article = {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryColor: 'primary' | 'secondary' | 'info' | 'success' | 'warning';
  readTimeMinutes: number;
  format: 'Article';
  imageSeed: string;
};

// Identical dataset shared across all three card variations so the layout —
// not the content — is the only variable under test.
export const articles: Article[] = [
  {
    id: 'design-systems-scale',
    title: 'How design systems scale past 100 components',
    description:
      'A look at the token architecture, governance model, and review process that keeps a growing component library consistent instead of collapsing under its own weight.',
    category: 'Design',
    categoryColor: 'secondary',
    readTimeMinutes: 7,
    format: 'Article',
    imageSeed: 'design-systems-scale',
  },
  {
    id: 'edge-caching-2026',
    title: 'Rethinking edge caching for 2026',
    description:
      'Why cache invalidation strategies built for monoliths break down in distributed edge networks, and what teams are doing instead.',
    category: 'Engineering',
    categoryColor: 'primary',
    readTimeMinutes: 9,
    format: 'Article',
    imageSeed: 'edge-caching-2026',
  },
  {
    id: 'roadmap-without-dates',
    title: 'The case for a roadmap with no dates',
    description:
      'Outcome-based planning is gaining ground among product teams tired of watching every quarterly date slip. Here is how three companies made the switch.',
    category: 'Product',
    categoryColor: 'info',
    readTimeMinutes: 5,
    format: 'Article',
    imageSeed: 'roadmap-without-dates',
  },
  {
    id: 'pricing-page-experiments',
    title: 'What 40 pricing page experiments taught us',
    description:
      'A retrospective on two years of pricing tests, including the three changes that actually moved conversion and the dozen that did nothing.',
    category: 'Business',
    categoryColor: 'success',
    readTimeMinutes: 11,
    format: 'Article',
    imageSeed: 'pricing-page-experiments',
  },
  {
    id: 'remote-onboarding',
    title: 'Fixing the first week of remote onboarding',
    description:
      'New hires forget most of what happens in week one. A simpler onboarding structure focused on fewer, better first tasks.',
    category: 'Culture',
    categoryColor: 'warning',
    readTimeMinutes: 6,
    format: 'Article',
    imageSeed: 'remote-onboarding',
  },
  {
    id: 'small-models-production',
    title: 'Small models are quietly taking over production',
    description:
      'Teams are swapping large general-purpose models for fine-tuned small ones in latency-sensitive paths. The tradeoffs are more interesting than the headlines suggest.',
    category: 'AI',
    categoryColor: 'primary',
    readTimeMinutes: 8,
    format: 'Article',
    imageSeed: 'small-models-production',
  },
];

export interface Review {
  name: string;
  quote: string;
  rating: number;
  isPlaceholder: boolean;
  role?: string;
  business?: string;
  source?: string;
}

export const reviews: Review[] = [
  {
    name: 'Daniel Mitchell',
    quote:
      'A great professional to work with! He helped us improve our Meta Ads automation, lead management, and GoHighLevel CRM workflows. What stood out most was his ability to understand our business, recommend practical improvements, and stay responsive throughout the project.',
    rating: 5,
    isPlaceholder: false,
  },
  {
    name: 'Oliver Thompson',
    quote:
      'He did an excellent job setting up our AI voice agents using Retell AI. He understood our business objectives, paid attention to the conversation flows, and made sure everything worked as expected. Great communication and outstanding technical support.',
    rating: 5,
    isPlaceholder: false,
  },
  {
    name: 'James Wilson',
    quote:
      'Excellent experience working together! He took the time to understand our business requirements before suggesting solutions and helped us streamline our GoHighLevel CRM and automation workflows. Communication was always clear, and he was consistently available whenever we needed support.',
    rating: 5,
    isPlaceholder: false,
  },
  {
    name: 'Michael Anderson',
    quote:
      'Highly knowledgeable in n8n and custom automation solutions. He understood our workflow requirements quickly, delivered exactly what we needed, and kept us updated throughout the process. Very reliable and easy to work with!',
    rating: 5,
    isPlaceholder: false,
  },
  {
    name: 'William Harris',
    quote:
      'Very impressed with his AI automation and integration skills. He connected multiple platforms, built custom n8n workflows, and helped automate several manual business processes. Always approachable, proactive, and available whenever clarification or assistance was needed.',
    rating: 5,
    isPlaceholder: false,
  },
  {
    name: 'Ethan Roberts',
    quote:
      "From AI agents and voice automation to CRM management and marketing workflows, he handled everything professionally. He communicates clearly, understands requirements without needing constant explanations, and genuinely focuses on delivering solutions that benefit the business. Would definitely recommend!",
    rating: 5,
    isPlaceholder: false,
  },
];

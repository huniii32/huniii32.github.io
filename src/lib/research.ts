export const researchFields = [
  { slug: 'ml', label: 'Machine Learning', venues: ['NeurIPS', 'ICML', 'ICLR'] },
  { slug: 'cv', label: 'Computer Vision', venues: ['CVPR', 'ICCV', 'ECCV', 'WACV'] },
  { slug: 'nlp', label: 'NLP & LLM', venues: ['ACL', 'EMNLP'] },
  { slug: 'ai', label: 'Artificial Intelligence', venues: ['AAAI', 'IJCAI'] },
  { slug: 'dm', label: 'Data Mining & Retrieval', venues: ['KDD', 'SIGIR'] },
] as const;

export type ResearchField = (typeof researchFields)[number]['slug'];
export const researchFieldSlugs = researchFields.map(({ slug }) => slug) as [ResearchField, ...ResearchField[]];

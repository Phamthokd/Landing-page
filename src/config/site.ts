export const SITE_CONFIG = {
  companySlug: 'nexacore',
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    x: 'https://x.com',
  },
  navSections: [
    { key: 'solutions', href: '#solutions' },
    { key: 'architecture', href: '#architecture' },
    { key: 'caseStudies', href: '#case-studies' },
    { key: 'engagement', href: '#engagement' },
    { key: 'faq', href: '#faq' },
  ] as const,
  techStack: [
    { name: 'Next.js 16', category: 'Frontend' },
    { name: 'TypeScript', category: 'Type Safety' },
    { name: 'Go / Node.js', category: 'Services' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Kubernetes', category: 'Orchestration' },
    { name: 'Terraform', category: 'IaC' },
    { name: 'AWS / GCP', category: 'Cloud' },
    { name: 'OpenAI / vLLM', category: 'Applied AI' },
  ],
} as const;

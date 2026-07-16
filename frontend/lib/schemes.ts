export const CATEGORIES = [
  'Education',
  'Agriculture',
  'Business',
  'Health',
  'Housing',
  'Women & Child',
] as const

export type Category = (typeof CATEGORIES)[number]

export type Scheme = {
  id: string
  title: string
  ministry: string
  category: Category
  benefit: string
  description: string
  beneficiaries: string
  tags: string[]
}

export const SCHEMES: Scheme[] = [
  {
    id: 'pmkisan',
    title: 'PM-KISAN Samman Nidhi',
    ministry: 'Ministry of Agriculture',
    category: 'Agriculture',
    benefit: '₹6,000 / year',
    description:
      'Income support of ₹6,000 per year in three equal installments to all landholding farmer families.',
    beneficiaries: '11 crore+ farmers',
    tags: ['farmer', 'income support', 'direct benefit'],
  },
  {
    id: 'nsp',
    title: 'National Scholarship (Post-Matric)',
    ministry: 'Ministry of Social Justice',
    category: 'Education',
    benefit: 'Up to ₹1.2L / year',
    description:
      'Financial assistance covering tuition and maintenance for students from SC, ST, OBC and minority communities.',
    beneficiaries: 'Students Class 11+',
    tags: ['scholarship', 'students', 'tuition'],
  },
  {
    id: 'mudra',
    title: 'Pradhan Mantri MUDRA Yojana',
    ministry: 'Ministry of Finance',
    category: 'Business',
    benefit: 'Loans up to ₹10L',
    description:
      'Collateral-free micro-loans for non-corporate, non-farm small and micro enterprises under Shishu, Kishor and Tarun.',
    beneficiaries: 'Small entrepreneurs',
    tags: ['loan', 'startup', 'msme', 'collateral-free'],
  },
  {
    id: 'ayushman',
    title: 'Ayushman Bharat (PM-JAY)',
    ministry: 'Ministry of Health',
    category: 'Health',
    benefit: '₹5L cover / family',
    description:
      'Health insurance cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
    beneficiaries: '55 crore people',
    tags: ['health insurance', 'hospitalization', 'family'],
  },
  {
    id: 'pmay',
    title: 'Pradhan Mantri Awas Yojana',
    ministry: 'Ministry of Housing',
    category: 'Housing',
    benefit: 'Up to ₹2.67L subsidy',
    description:
      'Interest subsidy on home loans and financial assistance to build a pucca house for eligible urban and rural families.',
    beneficiaries: 'EWS, LIG & MIG',
    tags: ['housing', 'home loan', 'subsidy'],
  },
  {
    id: 'sukanya',
    title: 'Sukanya Samriddhi Yojana',
    ministry: 'Ministry of Finance',
    category: 'Women & Child',
    benefit: '8.2% interest p.a.',
    description:
      'A small savings scheme for the girl child offering high, tax-free interest to fund education and marriage.',
    beneficiaries: 'Girls under 10',
    tags: ['savings', 'girl child', 'tax-free'],
  },
  {
    id: 'skillindia',
    title: 'Skill India (PMKVY)',
    ministry: 'Ministry of Skill Development',
    category: 'Education',
    benefit: 'Free certification',
    description:
      'Short-term skill training and industry-recognized certification with a monetary reward on successful completion.',
    beneficiaries: 'Youth 15–45 yrs',
    tags: ['skilling', 'training', 'youth', 'certification'],
  },
  {
    id: 'standupindia',
    title: 'Stand-Up India',
    ministry: 'Ministry of Finance',
    category: 'Business',
    benefit: '₹10L – ₹1Cr loan',
    description:
      'Bank loans for greenfield enterprises to at least one SC/ST and one woman borrower per bank branch.',
    beneficiaries: 'SC/ST & women',
    tags: ['loan', 'women', 'enterprise'],
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card',
    ministry: 'Ministry of Agriculture',
    category: 'Agriculture',
    benefit: 'Credit at 4% interest',
    description:
      'Timely, low-interest credit to farmers for cultivation, post-harvest expenses and allied activities.',
    beneficiaries: 'Farmers & fishers',
    tags: ['credit', 'farmer', 'low interest'],
  },
  {
    id: 'janaushadhi',
    title: 'PM Bhartiya Janaushadhi',
    ministry: 'Ministry of Chemicals',
    category: 'Health',
    benefit: '50–90% cheaper meds',
    description:
      'Quality generic medicines made available at affordable prices through dedicated Janaushadhi Kendras nationwide.',
    beneficiaries: 'All citizens',
    tags: ['medicine', 'affordable', 'generic'],
  },
  {
    id: 'ujjwala',
    title: 'PM Ujjwala Yojana',
    ministry: 'Ministry of Petroleum',
    category: 'Women & Child',
    benefit: 'Free LPG connection',
    description:
      'Free LPG connections to women from below-poverty-line households to promote clean cooking fuel.',
    beneficiaries: 'BPL women',
    tags: ['lpg', 'women', 'clean fuel'],
  },
  {
    id: 'startupindia',
    title: 'Startup India Seed Fund',
    ministry: 'DPIIT, Ministry of Commerce',
    category: 'Business',
    benefit: 'Up to ₹50L funding',
    description:
      'Financial assistance for proof of concept, prototype development, product trials and market entry for startups.',
    beneficiaries: 'DPIIT startups',
    tags: ['startup', 'seed fund', 'innovation'],
  },
]

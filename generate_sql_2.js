const fs = require('fs');

const moreSchemes = [
  // --- Women & Children ---
  {
    title: 'Sukanya Samriddhi Yojana (SSY)',
    description: 'A government-backed savings scheme targeted at the parents of girl children, offering high interest rates and tax savings to build education and marriage funds.',
    category: 'Women & Children',
    benefits: 'High interest rate (currently around 8.2%) with full tax exemption under Section 80C.',
    apply_link: 'https://www.myscheme.gov.in/schemes/ssy',
    required_documents: ['Birth Certificate of Girl Child', 'Identity Proof of Parents', 'Address Proof'],
    min_age: 0, max_age: 10, max_income: null, gender: 'Female',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },
  {
    title: 'Balika Samridhi Yojana',
    description: 'A scheme to support the education of the girl child and raise their status in society.',
    category: 'Women & Children',
    benefits: 'Post-birth grant of ₹500 and annual scholarships ranging from ₹300 to ₹1000 up to Class X.',
    apply_link: 'https://www.myscheme.gov.in/',
    required_documents: ['Birth Certificate', 'BPL Card', 'Aadhar Card'],
    min_age: 0, max_age: 16, max_income: 100000, gender: 'Female',
    caste_category: ['All'], occupations: ['Student'], states: ['All']
  },

  // --- Healthcare ---
  {
    title: 'Ayushman Bharat (PM-JAY)',
    description: 'The world\'s largest government-funded healthcare program targeting over 50 crore poor and vulnerable citizens.',
    category: 'Healthcare',
    benefits: 'Health cover of ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
    apply_link: 'https://pmjay.gov.in/',
    required_documents: ['Aadhar Card', 'Ration Card', 'PMJAY Golden Card'],
    min_age: 0, max_age: 120, max_income: 150000, gender: 'All',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },
  {
    title: 'National Child Health Programme (RBSK)',
    description: 'Aims at early identification and early intervention for children from birth to 18 years to cover 4 \'D\'s: Defects at birth, Deficiencies, Diseases, Development delays.',
    category: 'Healthcare',
    benefits: 'Free screening and free treatment including surgery at tertiary level for 30 identified health conditions.',
    apply_link: 'https://rbsk.gov.in/RBSKLive/',
    required_documents: ['Aadhar Card', 'Birth Certificate'],
    min_age: 0, max_age: 18, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Child', 'Student'], states: ['All']
  },

  // --- Business & Finance ---
  {
    title: 'Pradhan Mantri Mudra Yojana (PMMY)',
    description: 'A scheme to provide collateral-free loans up to ₹10 Lakhs to non-corporate, non-farm small/micro enterprises for business setup or expansion.',
    category: 'Business & Finance',
    benefits: 'Collateral-free loans up to ₹10 Lakhs categorized under Shishu (up to ₹50,000), Kishor (up to ₹5 Lakhs) and Tarun (up to ₹10 Lakhs).',
    apply_link: 'https://www.mudra.org.in/',
    required_documents: ['Aadhar Card', 'Business Plan', 'Voter ID', 'Quotations of Machinery', 'Caste Certificate (if SC/ST)'],
    min_age: 18, max_age: 65, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Entrepreneur', 'Business'], states: ['All']
  },
  {
    title: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)',
    description: 'Provides guarantees for collateral-free credit facilities to micro and small enterprises (MSEs) by banks and financial institutions.',
    category: 'Business & Finance',
    benefits: 'Credit guarantee cover of up to 85% for loans up to ₹2 Crore without collateral.',
    apply_link: 'https://www.cgtmse.in/',
    required_documents: ['Business Registration Proof', 'Project Report', 'Loan Application Form'],
    min_age: 18, max_age: 70, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Business', 'Entrepreneur'], states: ['All']
  },

  // --- Agriculture ---
  {
    title: 'National Mission on Edible Oils - Oil Palm (NMEO-OP)',
    description: 'A centrally sponsored scheme to increase the area and production of oil palm in India.',
    category: 'Agriculture',
    benefits: 'Financial assistance for planting materials, maintenance, and harvesting tools. Assured pricing for oil palm farmers.',
    apply_link: 'https://nmeo.dac.gov.in/',
    required_documents: ['Aadhar Card', 'Land Records', 'Bank Details'],
    min_age: 18, max_age: 100, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Farmer'], states: ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Assam', 'Tripura', 'All']
  },
  {
    title: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    description: 'Promotes organic farming through a cluster approach and Participatory Guarantee System (PGS) certification.',
    category: 'Agriculture',
    benefits: 'Financial assistance of ₹50,000 per hectare for 3 years, out of which ₹31,000 is given directly to the farmer through DBT.',
    apply_link: 'https://pgsindia-ncof.gov.in/',
    required_documents: ['Aadhar Card', 'Land holding documents', 'Bank Passbook'],
    min_age: 18, max_age: 100, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Farmer'], states: ['All']
  },

  // --- Education ---
  {
    title: 'Post Matric Scholarship Scheme for SC Students',
    description: 'Provides financial assistance to Scheduled Caste students to pursue post-matriculation courses.',
    category: 'Education',
    benefits: 'Covers compulsory non-refundable fees and provides a monthly maintenance allowance.',
    apply_link: 'https://scholarships.gov.in/',
    required_documents: ['Aadhar Card', 'SC Caste Certificate', 'Income Certificate', 'Fee Receipt', 'Marksheet'],
    min_age: 15, max_age: 30, max_income: 250000, gender: 'All',
    caste_category: ['SC'], occupations: ['Student'], states: ['All']
  },
  {
    title: 'Central Sector Scheme of Scholarship for College and University Students',
    description: 'Provides financial assistance to meritorious students from low-income families to meet their day-to-day expenses while pursuing higher studies.',
    category: 'Education',
    benefits: '₹12,000 per annum at Graduation level and ₹20,000 per annum at Post-Graduation level.',
    apply_link: 'https://scholarships.gov.in/',
    required_documents: ['Aadhar Card', 'Income Certificate', 'Class 12 Marksheet', 'Bank Passbook'],
    min_age: 17, max_age: 25, max_income: 450000, gender: 'All',
    caste_category: ['All'], occupations: ['Student'], states: ['All']
  },

  // --- Pension & Social Security ---
  {
    title: 'Atal Pension Yojana (APY)',
    description: 'A pension scheme focused on the unorganized sector, providing guaranteed minimum monthly pension.',
    category: 'Pension',
    benefits: 'Guaranteed minimum monthly pension ranging from ₹1,000 to ₹5,000 per month after age 60, based on contributions.',
    apply_link: 'https://npscra.nsdl.co.in/scheme-details.php',
    required_documents: ['Aadhar Card', 'Savings Bank Account Details', 'Nominee details'],
    min_age: 18, max_age: 40, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Unorganized Sector', 'All'], states: ['All']
  },
  {
    title: 'Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)',
    description: 'A voluntary and contributory pension scheme for unorganized workers for protection of their old age.',
    category: 'Pension',
    benefits: 'Assured minimum monthly pension of ₹3,000 after attaining the age of 60 years.',
    apply_link: 'https://maandhan.in/',
    required_documents: ['Aadhar Card', 'Savings Bank Account Details / Jan Dhan Account Details'],
    min_age: 18, max_age: 40, max_income: 180000, gender: 'All',
    caste_category: ['All'], occupations: ['Unorganized Sector', 'Laborer', 'Street Vendor'], states: ['All']
  },

  // --- Housing ---
  {
    title: 'Pradhan Mantri Awas Yojana - Urban (PMAY-U)',
    description: 'Aims to provide housing for all in urban areas with central assistance to implementing agencies.',
    category: 'Housing',
    benefits: 'Credit Linked Subsidy up to ₹2.67 lakhs for buying or constructing a house for EWS/LIG/MIG categories.',
    apply_link: 'https://pmaymis.gov.in/',
    required_documents: ['Aadhar Card', 'Income Proof', 'Property Documents', 'Bank Account Details'],
    min_age: 18, max_age: 70, max_income: 1800000, gender: 'All',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  }
];

const escapeSql = (str) => {
  if (str === null) return 'NULL';
  return "'" + String(str).replace(/'/g, "''") + "'";
};

const arrayToSql = (arr) => {
  if (!arr) return "'{}'";
  return "'{\"" + arr.join('","') + "\"}'";
};

let sql = '-- 1. Fix the broken NSAP URL you mentioned\n';
sql += "UPDATE schemes SET apply_link = 'https://www.myscheme.gov.in/schemes/ignoaps' WHERE title = 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)';\n\n";

sql += '-- 2. Insert new additional schemes\n';
sql += 'INSERT INTO schemes (title, description, category, benefits, apply_link, required_documents, min_age, max_age, max_income, gender, caste_category, occupations, states) VALUES\n';

const values = moreSchemes.map(s => {
  return "(" + 
    escapeSql(s.title) + ", " + 
    escapeSql(s.description) + ", " + 
    escapeSql(s.category) + ", " + 
    escapeSql(s.benefits) + ", " + 
    escapeSql(s.apply_link) + ", " + 
    arrayToSql(s.required_documents) + ", " + 
    s.min_age + ", " + 
    s.max_age + ", " + 
    s.max_income + ", " + 
    escapeSql(s.gender) + ", " + 
    arrayToSql(s.caste_category) + ", " + 
    arrayToSql(s.occupations) + ", " + 
    arrayToSql(s.states) + 
  ")";
});

sql += values.join(',\n') + ';';

fs.writeFileSync('seed_schemes_more.sql', sql);
console.log('Successfully generated seed_schemes_more.sql');

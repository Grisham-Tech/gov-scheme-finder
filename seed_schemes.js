const { createClient } = require('@supabase/supabase-js');


const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const newSchemes = [
  // --- Agriculture ---
  {
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'Comprehensive crop insurance scheme protecting farmers against non-preventable natural risks from pre-sowing to post-harvest.',
    category: 'Agriculture',
    benefits: 'Insurance cover and financial support to farmers in the event of failure of any of the notified crops as a result of natural calamities, pests & diseases.',
    apply_link: 'https://pmfby.gov.in/',
    required_documents: ['Aadhar Card', 'Bank Passbook', 'Land Ownership Proof (7/12 excerpt)', 'Sowing Certificate'],
    min_age: 18, max_age: 100, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Farmer'], states: ['All']
  },
  {
    title: 'Kisan Credit Card (KCC)',
    description: 'Provides farmers with timely and adequate credit support from the banking system under a single window.',
    category: 'Agriculture',
    benefits: 'Credit limits tailored to meet agricultural and other allied requirements. Low interest rates (often subvented to 4%).',
    apply_link: 'https://sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card',
    required_documents: ['Aadhar Card', 'PAN Card', 'Land holding documents', 'Passport Size Photo'],
    min_age: 18, max_age: 75, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Farmer', 'Fisheries', 'Animal Husbandry'], states: ['All']
  },
  {
    title: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)',
    description: 'Aims to enhance physical access of water on farm and expand cultivable area under assured irrigation (Har Khet ko Pani).',
    category: 'Agriculture',
    benefits: 'Subsidies on installation of drip/sprinkler irrigation systems to improve water use efficiency.',
    apply_link: 'https://pmksy.gov.in/',
    required_documents: ['Aadhar Card', 'Bank Account Details', 'Land Papers', 'Passport size photograph'],
    min_age: 18, max_age: 100, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Farmer'], states: ['All']
  },

  // --- Education ---
  {
    title: 'National Means-cum-Merit Scholarship (NMMS)',
    description: 'Award scholarships to meritorious students of economically weaker sections to arrest their drop out at class VIII.',
    category: 'Education',
    benefits: '₹12,000/- per annum (₹1000/- per month) per student from Class IX to Class XII.',
    apply_link: 'https://scholarships.gov.in/',
    required_documents: ['Income Certificate', 'Aadhar Card', 'Bank Passbook', 'Marksheet of Class VII'],
    min_age: 12, max_age: 16, max_income: 350000, gender: 'All',
    caste_category: ['All'], occupations: ['Student'], states: ['All']
  },
  {
    title: 'Pragati Scholarship Scheme for Girls',
    description: 'Scheme by AICTE aimed at providing assistance for advancement of girls pursuing technical education.',
    category: 'Education',
    benefits: '₹50,000 per annum for every year of study as a lump sum amount towards payment of college fee, purchase of computer, stationeries, etc.',
    apply_link: 'https://www.aicte-india.org/schemes/students-development-schemes/Pragati-Scholarship-Scheme',
    required_documents: ['Aadhar Card', 'Admission Letter', 'Previous Year Marksheet', 'Income Certificate', 'Bank Mandate'],
    min_age: 16, max_age: 25, max_income: 800000, gender: 'Female',
    caste_category: ['All'], occupations: ['Student'], states: ['All']
  },
  {
    title: 'Pre-Matric Scholarship for ST Students',
    description: 'Financial assistance to students belonging to Scheduled Tribes studying in classes IX and X.',
    category: 'Education',
    benefits: 'Maintenance allowance, books & ad-hoc grant. ₹225 to ₹525 per month depending on hosteller/day scholar status.',
    apply_link: 'https://scholarships.gov.in/',
    required_documents: ['Aadhar Card', 'ST Caste Certificate', 'Income Certificate', 'Bank Account Details'],
    min_age: 13, max_age: 17, max_income: 250000, gender: 'All',
    caste_category: ['ST'], occupations: ['Student'], states: ['All']
  },

  // --- Healthcare ---
  {
    title: 'Janani Suraksha Yojana (JSY)',
    description: 'A safe motherhood intervention under the National Health Mission (NHM) objective of reducing maternal and neonatal mortality.',
    category: 'Healthcare',
    benefits: 'Cash assistance with delivery and post-delivery care. Varies from ₹1,000 to ₹1,400 based on urban/rural classification.',
    apply_link: 'https://nhm.gov.in/',
    required_documents: ['Aadhar Card', 'BPL Ration Card', 'Janani Suraksha Card / MCH Card', 'Bank Passbook'],
    min_age: 19, max_age: 50, max_income: 150000, gender: 'Female',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },
  {
    title: 'Pradhan Mantri Surakshit Matritva Abhiyan',
    description: 'Provides assured, comprehensive, and quality antenatal care, free of cost, universally to all pregnant women on the 9th of every month.',
    category: 'Healthcare',
    benefits: 'Free medical check-ups, ultrasounds, and medicines for pregnant women during their 2nd and 3rd trimesters.',
    apply_link: 'https://pmsma.nhp.gov.in/',
    required_documents: ['Aadhar Card', 'Pregnancy Registration Card (MCP Card)'],
    min_age: 18, max_age: 50, max_income: null, gender: 'Female',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },

  // --- Business & Finance ---
  {
    title: 'Stand Up India Scheme',
    description: 'Facilitates bank loans between 10 lakh and 1 Crore to at least one SC/ST borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise.',
    category: 'Business & Finance',
    benefits: 'Bank loans from ₹10 Lakh to ₹1 Crore for setting up new manufacturing, trading, or service enterprises.',
    apply_link: 'https://www.standupmitra.in/',
    required_documents: ['Identity Proof', 'Address Proof', 'Business Plan / Project Report', 'Caste Certificate (if applicable)'],
    min_age: 18, max_age: 70, max_income: null, gender: 'All',
    caste_category: ['SC', 'ST', 'All'], occupations: ['Entrepreneur', 'Business'], states: ['All']
  },
  {
    title: 'Prime Minister’s Employment Generation Programme (PMEGP)',
    description: 'Credit-linked subsidy programme aiming to generate employment opportunities through establishment of micro-enterprises in rural as well as urban areas.',
    category: 'Business & Finance',
    benefits: 'Margin money subsidy ranging from 15% to 35% on projects costing up to ₹50 lakhs for manufacturing and ₹20 lakhs for service sector.',
    apply_link: 'https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp',
    required_documents: ['Aadhar Card', 'Project Report', 'Education Qualification', 'Caste Certificate (if applicable)'],
    min_age: 18, max_age: 100, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Unemployed', 'Entrepreneur'], states: ['All']
  },
  {
    title: 'PM Vishwakarma',
    description: 'A central sector scheme to support traditional artisans and craftspeople of rural and urban India.',
    category: 'Business & Finance',
    benefits: 'Collateral-free credit support up to ₹3 lakh, ₹15,000 toolkit incentive, and stipend of ₹500/day during skill training.',
    apply_link: 'https://pmvishwakarma.gov.in/',
    required_documents: ['Aadhar Card', 'Voter ID', 'Bank Account', 'Ration Card', 'Artisan Certificate'],
    min_age: 18, max_age: 70, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['Artisan', 'Craftsman', 'Self-Employed'], states: ['All']
  },

  // --- Housing ---
  {
    title: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
    description: 'Aims to provide a pucca house with basic amenities to all houseless householder and those households living in kutcha and dilapidated house in rural areas.',
    category: 'Housing',
    benefits: 'Financial assistance of ₹1.20 lakh in plain areas and ₹1.30 lakh in hilly states for construction of a house.',
    apply_link: 'https://pmayg.nic.in/',
    required_documents: ['Aadhar Card', 'Bank Passbook', 'Job Card of MGNREGA', 'Swachh Bharat Mission Number'],
    min_age: 18, max_age: 100, max_income: 300000, gender: 'All',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },

  // --- Women & Children ---
  {
    title: 'Beti Bachao Beti Padhao (BBBP)',
    description: 'Campaign of the Government of India that aims to generate awareness and improve the efficiency of welfare services intended for girls in India.',
    category: 'Women & Children',
    benefits: 'Survival & protection of the girl child, ensuring education and participation of the girl child.',
    apply_link: 'https://wcd.nic.in/bbbp-schemes',
    required_documents: ['Birth Certificate of Child', 'Identity Proof of Parents', 'Address Proof'],
    min_age: 0, max_age: 10, max_income: null, gender: 'Female',
    caste_category: ['All'], occupations: ['Student', 'Child'], states: ['All']
  },
  {
    title: 'Matru Vandana Yojana (PMMVY)',
    description: 'Maternity Benefit Programme providing partial compensation for the wage loss in terms of cash incentive so that the woman can take adequate rest before and after delivery.',
    category: 'Women & Children',
    benefits: 'Cash incentive of ₹5,000 in three installments (₹1,000, ₹2,000 and ₹2,000).',
    apply_link: 'https://pmmvy.nic.in/',
    required_documents: ['Aadhar Card', 'MCP Card', 'Bank Passbook', 'Child Birth Certificate (for 3rd installment)'],
    min_age: 19, max_age: 55, max_income: null, gender: 'Female',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  },

  // --- Pension & Social Security ---
  {
    title: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    description: 'Non-contributory scheme providing monthly pension to elderly citizens below the poverty line.',
    category: 'Pension',
    benefits: 'Monthly pension of ₹200 for persons aged 60-79 years. For persons aged 80 years and above, ₹500 per month.',
    apply_link: 'https://nsap.nic.in/',
    required_documents: ['Age Proof', 'BPL Card', 'Bank Account Details', 'Passport Size Photograph'],
    min_age: 60, max_age: 120, max_income: 50000, gender: 'All',
    caste_category: ['All'], occupations: ['Unemployed', 'Retired', 'All'], states: ['All']
  },
  {
    title: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    description: 'Life insurance scheme offering coverage for death due to any reason. It is a one-year cover, renewable from year to year.',
    category: 'Pension',
    benefits: 'Life cover of ₹2 Lakhs in case of death for any reason, with a highly subsidized premium of ₹436 per annum.',
    apply_link: 'https://jansuraksha.gov.in/',
    required_documents: ['Aadhar Card', 'Bank Account with Auto-Debit Consent', 'Nominee Details'],
    min_age: 18, max_age: 50, max_income: null, gender: 'All',
    caste_category: ['All'], occupations: ['All'], states: ['All']
  }
];

async function seedData() {
  console.log(`Preparing to insert ${newSchemes.length} schemes into Supabase...`);
  
  // We need to check if the scheme already exists to prevent duplicates if script is run multiple times
  let inserted = 0;
  
  for (const scheme of newSchemes) {
    const { data: existing } = await supabase
      .from('schemes')
      .select('title')
      .eq('title', scheme.title)
      .single();
      
    if (!existing) {
      const { error } = await supabase.from('schemes').insert([scheme]);
      if (error) {
        console.error(`Error inserting ${scheme.title}:`, error.message);
      } else {
        console.log(`✅ Inserted: ${scheme.title}`);
        inserted++;
      }
    } else {
      console.log(`⏩ Skipped (Already Exists): ${scheme.title}`);
    }
  }
  
  console.log(`\n🎉 Seeding complete! Successfully added ${inserted} new schemes.`);
}

seedData();

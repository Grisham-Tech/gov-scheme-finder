-- Create table for Government Schemes
CREATE TABLE IF NOT EXISTS schemes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    benefits TEXT NOT NULL,
    apply_link TEXT,
    required_documents TEXT[] NOT NULL DEFAULT '{}',
    -- Eligibility fields structured as separate columns for easy query-based filtering
    min_age INT DEFAULT 0,
    max_age INT DEFAULT 150,
    max_income INT DEFAULT NULL, -- NULL means no income limit
    gender VARCHAR(50) DEFAULT 'All', -- 'All', 'Male', 'Female'
    caste_category VARCHAR(50)[] DEFAULT '{"All"}', -- e.g. {'General', 'OBC', 'SC', 'ST', 'All'}
    occupations VARCHAR(100)[] DEFAULT '{"All"}', -- e.g. {'Student', 'Farmer', 'Unemployed', 'Self-Employed', 'All'}
    states VARCHAR(100)[] DEFAULT '{"All"}', -- e.g. {'Maharashtra', 'Delhi', 'All'}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;

-- Allow public read access to schemes (since it's a public finder app)
CREATE POLICY "Allow public read access" ON schemes
    FOR SELECT USING (true);

-- Seed Data (10 Realistic Indian Government Schemes)
INSERT INTO schemes (title, description, category, benefits, apply_link, required_documents, min_age, max_age, max_income, gender, caste_category, occupations, states) VALUES
(
    'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    'An initiative by the Government of India that provides up to ₹6,000 per year in three equal installments to all landholding farmer families.',
    'Agriculture',
    '₹6,000 per year in three direct bank transfers of ₹2,000 each.',
    'https://pmkisan.gov.in/',
    ARRAY['Aadhaar Card', 'Land Ownership Documents / Khata Uniport', 'Bank Account Passbook', 'Mobile Number'],
    18,
    100,
    NULL,
    'All',
    ARRAY['All'],
    ARRAY['Farmer'],
    ARRAY['All']
),
(
    'Pradhan Mantri Mudra Yojana (PMMY)',
    'A scheme to provide collateral-free loans up to ₹10 Lakhs to non-corporate, non-farm small/micro enterprises for business setup or expansion.',
    'Business & Finance',
    'Collateral-free loans up to ₹10 Lakhs categorized under Shishu (up to ₹50,000), Kishor (up to ₹5 Lakhs), and Tarun (up to ₹10 Lakhs).',
    'https://www.mudra.org.in/',
    ARRAY['Aadhaar Card', 'PAN Card', 'Proof of Business Identity / Address', 'Bank Statement (Last 6 Months)', 'Passport Size Photographs'],
    18,
    65,
    NULL,
    'All',
    ARRAY['All'],
    ARRAY['Self-Employed', 'Business Owner'],
    ARRAY['All']
),
(
    'Sukanya Samriddhi Yojana (SSY)',
    'A government-backed savings scheme targeted at the parents of girl children, offering high interest rates and tax savings to build education and marriage funds.',
    'Women & Children',
    'Attractive interest rate (currently around 8.2%) with full tax exemption under Section 80C.',
    'https://www.indiapost.gov.in/',
    ARRAY['Girl Child Birth Certificate', 'Aadhaar Card of Parent/Guardian', 'Address Proof of Parent/Guardian', 'PAN Card of Parent/Guardian'],
    0,
    10,
    NULL,
    'Female',
    ARRAY['All'],
    ARRAY['Student', 'All'],
    ARRAY['All']
),
(
    'Post Matric Scholarship Scheme for SC Students',
    'A centrally sponsored scheme providing financial assistance to Scheduled Caste students studying at post-matriculation or post-secondary stages to enable them to complete their education.',
    'Education',
    '100% reimbursement of compulsory non-refundable fees and a monthly maintenance allowance up to ₹1,200.',
    'https://scholarships.gov.in/',
    ARRAY['Aadhaar Card', 'Caste Certificate (SC)', 'Income Certificate', 'Previous Year Marksheet', 'Fee Receipt of Current Course', 'Bank Account Passbook'],
    15,
    30,
    250000,
    'All',
    ARRAY['SC'],
    ARRAY['Student'],
    ARRAY['All']
),
(
    'Ayushman Bharat (PM-JAY)',
    'The world''s largest government-funded healthcare program, providing free health insurance cover to low-income and vulnerable families.',
    'Healthcare',
    'Health insurance cover of up to ₹5 Lakhs per family per year for secondary and tertiary care hospitalization.',
    'https://dashboard.pmjay.gov.in/',
    ARRAY['Aadhaar Card', 'Ration Card / PM-JAY Letter', 'Income Certificate', 'Caste Certificate (if applicable)'],
    0,
    120,
    250000,
    'All',
    ARRAY['All'],
    ARRAY['All'],
    ARRAY['All']
),
(
    'Atal Pension Yojana (APY)',
    'A pension scheme focused on the unorganized sector workers, allowing contributors to secure a fixed monthly pension after retirement.',
    'Business & Finance',
    'Guaranteed minimum pension of ₹1,000 to ₹5,000 per month after the age of 60, based on contributions.',
    'https://www.npscra.nsdl.co.in/',
    ARRAY['Aadhaar Card', 'Mobile Number', 'Savings Bank Account Details'],
    18,
    40,
    NULL,
    'All',
    ARRAY['All'],
    ARRAY['Unemployed', 'Self-Employed'],
    ARRAY['All']
),
(
    'Pradhan Mantri Awas Yojana - Urban (PMAY-U)',
    'A housing mission to provide all-weather pucca houses to eligible urban households, offering credit-linked interest subsidies.',
    'Housing',
    'Interest subsidy up to 6.5% on home loans for up to 20 years, saving up to ₹2.67 Lakhs.',
    'https://pmay-urban.gov.in/',
    ARRAY['Aadhaar Card', 'PAN Card', 'Income Certificate / Salary Slip', 'Affidavit of not owning a Pucca House', 'Property Valuation Certificate'],
    18,
    99,
    1800000,
    'All',
    ARRAY['All'],
    ARRAY['All'],
    ARRAY['All']
),
(
    'Stand-Up India Scheme',
    'A credit scheme designed to promote entrepreneurship among women and Scheduled Castes or Scheduled Tribes, facilitating bank loans.',
    'Business & Finance',
    'Bank loans between ₹10 Lakhs and ₹1 Crore for setting up a greenfield enterprise in manufacturing, services, or trading.',
    'https://www.standupmitra.in/',
    ARRAY['Aadhaar Card', 'Caste Certificate (SC/ST, if applicable)', 'Proof of Business Address', 'Project Report / Business Plan', 'Balance Sheet / Income Tax Returns'],
    18,
    70,
    NULL,
    'All',
    ARRAY['SC', 'ST'],
    ARRAY['Business Owner', 'Self-Employed'],
    ARRAY['All']
),
(
    'Lakhpati Didi Scheme',
    'A skill-development program for women in Self-Help Groups (SHGs) to encourage them to start micro-enterprises and earn a sustainable annual income of at least ₹1 Lakh.',
    'Women & Children',
    'Free technical and business training (LED bulb making, tailoring, drone operation) and interest-free business capital support.',
    'https://lakhpatididi.gov.in/',
    ARRAY['Aadhaar Card', 'SHG Membership Certificate', 'Ration Card', 'Income Certificate', 'Bank Account Passbook'],
    18,
    55,
    150000,
    'Female',
    ARRAY['All'],
    ARRAY['Self-Employed', 'Unemployed'],
    ARRAY['All']
),
(
    'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)',
    'The flagship skill certification scheme aiming to enable a large number of Indian youth to take up industry-relevant skill training to secure a better livelihood.',
    'Education',
    'Free skill training, assessment, and certification with job placement support and monetary rewards for successful candidates.',
    'https://www.pmkvyofficial.org/',
    ARRAY['Aadhaar Card', 'Educational Certificates (SSC/HSC)', 'Bank Account Details', 'Passport Size Photographs'],
    15,
    45,
    NULL,
    'All',
    ARRAY['All'],
    ARRAY['Student', 'Unemployed'],
    ARRAY['All']
);

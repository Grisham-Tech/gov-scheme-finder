# GovSchemeFinder - Hackathon Project Report

## 1. Executive Summary
GovSchemeFinder is an AI-powered platform designed to bridge the gap between citizens and government welfare programs. By leveraging state-of-the-art vision models (Gemini 1.5 Flash), the platform allows users to instantly determine their eligibility for over 50+ government schemes, scholarships, and financial aid programs by simply uploading a secure photo of their ID.

## 2. Problem Statement
The Indian government offers thousands of welfare schemes, but the delivery mechanism is highly fragmented. 
- **Information Overload:** Citizens are forced to dig through complex, multi-page PDFs across dozens of different state and central portals to find eligibility criteria.
- **Low Awareness:** Millions of eligible citizens miss out on financial aid simply because they do not know the schemes exist.
- **Friction in Discovery:** Manually filtering schemes based on complex socio-economic parameters (caste, income, age, gender, occupation) is intimidating and time-consuming.

## 3. Our Solution
GovSchemeFinder simplifies discovery into a single click. 
Instead of answering 20+ questions, users upload a secure image of their Aadhaar or PAN card. Our platform uses Google's Gemini Vision AI to instantly parse the document, extract relevant demographic data, and construct a structured "Eligibility Profile". This profile is instantly cross-referenced against a vectorized database of schemes to surface personalized recommendations.

## 4. Key Features & Innovations
- **AI-Powered OCR & Parsing:** Uses Gemini 1.5 Flash Vision to extract unstructured data from ID cards and format it into strict JSON for system processing.
- **Smart Recommendation Engine:** Instantly filters schemes based on complex, overlapping criteria (e.g., "Only female students under 18 in Maharashtra earning less than 2LPA").
- **Native Localization:** Built-in translation engine supporting Hindi, Marathi, Bengali, Telugu, and Tamil to ensure accessibility for rural populations.
- **Personalized Vault:** Secure Supabase integration allows users to create accounts, save their eligibility profiles, and bookmark schemes for future application.
- **Graceful Fallbacks:** If an ID scan fails due to poor lighting, the user seamlessly falls back to a highly intuitive manual entry form.

## 5. Technical Architecture
The application is built on a modern, highly scalable serverless stack:

### Frontend
- **Framework:** Next.js 16 (App Router) for Server-Side Rendering (SSR) and optimized performance.
- **Styling:** Tailwind CSS with a custom glassmorphism design system.
- **Animations:** Framer Motion for fluid, app-like transitions.
- **State Management:** React Hooks and local storage for optimistic UI updates.

### Backend & Database
- **Database:** Supabase (PostgreSQL) storing complex JSONB arrays for scheme criteria.
- **Authentication:** Supabase Auth handling secure Email/Password logins and session management.
- **API Routes:** Next.js Serverless Functions securely handling AI requests and database queries without exposing API keys.

### Artificial Intelligence
- **Model:** Google Generative AI (`gemini-1.5-pro` & `gemini-1.5-flash`).
- **Implementation:** Custom prompt engineering utilizing `response_mime_type: "application/json"` to force the LLM to output strictly formatted eligibility objects.

## 6. User Flow
1. **Landing:** User arrives at the modern landing page and is prompted to "Scan ID to Match".
2. **Authentication:** User creates an account with their Full Name and Email.
3. **Data Extraction:** User uploads their ID. A loading skeleton appears while the Gemini AI processes the image in the background.
4. **Verification:** The extracted data (Age, Gender, State) is presented to the user for quick verification/editing.
5. **Matching:** The system queries the Supabase database and renders a tailored dashboard of eligible schemes.
6. **Action:** The user can read details, save the scheme to their vault, or click a link to apply directly on the official portal.

## 7. Future Scope & Roadmap
While the MVP successfully demonstrates the core AI-matching loop, future iterations will include:
- **Direct Application API:** Integrating with actual government APIs (where available) to allow users to apply for schemes directly within our app without redirecting.
- **WhatsApp Bot Integration:** Moving the AI scanner to a WhatsApp chatbot to reach citizens who do not have access to a web browser.
- **Document Verification:** Using AI to check if the user actually possesses the required documents (e.g., Income Certificate) before they begin an application.

## 8. Conclusion
GovSchemeFinder proves that by combining modern AI with thoughtful UX, we can democratize access to government welfare and ensure that financial aid reaches the citizens who need it most.

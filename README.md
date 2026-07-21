# GovSchemeFinder 🇮🇳

> An AI-powered platform to instantly match citizens with government schemes, scholarships, and financial aid using document scanning and smart eligibility matching.

![GovSchemeFinder Hero](public/hero.png) 
*Built for the Hackathon MVP*

---

## 🌟 The Problem
Navigating government portals to find applicable schemes is a fragmented, confusing, and time-consuming process. Many citizens miss out on crucial financial aid and scholarships simply because they are unaware they qualify, or the application criteria are buried in long PDFs.

## 💡 Our Solution
**GovSchemeFinder** eliminates the friction. By leveraging Google's **Gemini 3.5 Flash Vision AI**, users can securely upload their ID (like an Aadhaar or PAN card). The AI instantly extracts structured data (Age, State, Gender, etc.) and cross-references it against a database of 50+ government schemes to immediately show what the user qualifies for.

## ✨ Key Features
- **🤖 AI Document Scanner:** Powered by Gemini Vision API to parse user IDs and instantly build an eligibility profile.
- **⚡ Smart Matching Engine:** Instantly filters schemes based on complex criteria (Age, Income, Category, State, Gender).
- **🔒 Secure Authentication:** Handled via Supabase Auth (Email/Password) with protected routes and personalized profiles.
- **🔖 Saved & Tracked Schemes:** Users can bookmark schemes they want to apply for later in their private vault.
- **🌐 Native Localization:** Built-in Google Translate integration to support multiple Indian regional languages (Hindi, Marathi, Bengali, Telugu, Tamil).
- **🌓 Premium UI/UX:** Responsive, glassmorphism design with seamless dark mode support built on Tailwind CSS and Framer Motion.

## 🛠️ Tech Stack
- **Frontend:** Next.js 16 (App Router), React, Tailwind CSS, Framer Motion
- **Backend & Database:** Supabase (PostgreSQL), Supabase Auth
- **AI Integration:** Google Generative AI SDK (`gemini-1.5-pro` / `gemini-1.5-flash`)
- **Icons & UI:** Lucide React, Next Themes

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js 18+
- Supabase Project (Database & Auth)
- Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Grisham-Tech/gov-scheme-finder.git
   cd gov-scheme-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## 🗄️ Database Schema
The core of the application relies on the `schemes` table in Supabase:
- `id` (uuid)
- `name` (text)
- `description` (text)
- `department` (text)
- `category` (text)
- `eligibility_criteria` (jsonb) - *Contains age_min, age_max, income_max, caste_category, etc.*
- `documents_required` (text[])
- `benefits` (text)
- `application_link` (text)

---
*Developed with ❤️ for the Hackathon.*

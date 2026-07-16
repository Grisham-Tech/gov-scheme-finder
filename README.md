# 🏛️ Government Scheme Finder (PS22)

**Government Scheme Finder** is a modern, AI-powered web application designed to simplify the discovery of Indian government schemes, benefits, and scholarships for citizens. Built during a hackathon, it leverages Next.js, Supabase, and Google Gemini AI to deliver an instant, accessible experience.

## ✨ Features
- **Instant Search & Filtering**: A lightning-fast directory dashboard to find schemes by category.
- **Eligibility Wizard**: A multi-step engine that matches user profiles (age, income, demographics) directly to valid schemes using advanced Postgres overlap mapping.
- **AI Scheme Assistant**: Powered by Google Gemini AI, the floating chatbot can answer detailed questions, explain scheme benefits, and guide users on how to apply.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS
- **Backend APIs**: Next.js Serverless Functions
- **Database**: Supabase (PostgreSQL)
- **AI Integration**: `@google/generative-ai` (Gemini 1.5 Flash)
- **UI Components**: Lucide React icons, Custom glass-morphic design

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Grisham-Tech/gov-scheme-finder.git
cd gov-scheme-finder
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory and add your API keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Setup the Database
Navigate to the `supabase` folder, copy the contents of `setup.sql`, and run it in your Supabase SQL Editor. This will automatically create the `schemes` table and insert the seed data.

### 5. Run the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 👥 Contributors
- **Backend & AI Architecture Lead**: Grisham
- **Frontend UI & Design Lead**: [Teammate Name]

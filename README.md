# 📄 Docubot

![Status](https://img.shields.io/badge/Status-Active-green)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-orange)

Docubot is an intelligent document management system that transforms how organizations handle their paperwork. Leveraging AI-powered analysis, multilingual OCR capabilities, and automated compliance monitoring, Docubot turns documents into actionable insights.

## ✨ Features

- **🚀 Smart Document Processing**: Upload and instantly analyze documents with AI to extract key information
- **🔍 Advanced OCR**: Supports multiple languages including English and Malayalam
- **⚠️ Real-time Compliance Alerts**: Automatically flag documents that need regulatory attention
- **📊 Interactive Dashboard**: Visualize document metrics and derive insights from your repository
- **🔐 Secure Authentication**: Role-based access control for users and administrators
- **⚙️ Customizable Workflow**: Configure document processing pipelines to match your organization's needs

## Tech Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS with Shadcn UI components
- **State Management**: React Query
- **Backend**: Supabase
- **Authentication**: Supabase Auth
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kamakship18/Docubot.git
   cd Docubot
   ```

2. Install dependencies:
   ```bash
   npm install
   # or with bun
   bun install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Supabase credentials

4. Start the development server:
   ```bash
   npm run dev
   # or with bun
   bun run dev
   ```

5. Open your browser and navigate to `http://localhost:8080`

## Project Structure

```
docubot/
├── public/             # Static assets
├── src/
│   ├── components/     # UI components
│   ├── hooks/          # Custom React hooks
│   ├── integrations/   # External service integrations
│   ├── lib/            # Utility functions
│   └── pages/          # Application pages
├── supabase/           # Supabase configuration
└── ...
```

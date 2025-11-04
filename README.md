# EduSphere – Smart Learning Dashboard

An AI-powered EdTech assistant dashboard that helps students track learning progress, engage with gamified goals, and receive personalized AI insights.

## Features

- 📊 **Learning Analytics Dashboard** - Visual charts and progress stats per subject
- 🎮 **Gamification System** - XP points, streaks, levels, and badges
- 📚 **Course Library** - Filterable course listings by difficulty and subject
- 🤖 **AI Tutor Chat** - Powered by Google Gemini API for academic questions
- 📅 **Daily Study Planner** - Upcoming lessons, tasks, and daily goals
- 💡 **Motivation & Insights** - AI-generated daily encouragements and study insights
- 🌤️ **Weather Widget** - Real-time weather from Open-Meteo API

## Tech Stack

- **React** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Google Gemini API** for AI features
- **Open-Meteo API** for weather (no API key required)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Deployment to Vercel

1. Push your code to GitHub
2. Import your repository to Vercel
3. Add the environment variable `VITE_GEMINI_API_KEY` in Vercel's project settings
4. Deploy!

## API Keys

- **Gemini API**: Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **Open-Meteo**: No API key required - completely free and open

## License

MIT


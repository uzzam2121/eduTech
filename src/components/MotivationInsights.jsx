import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, BookOpen, Quote, RefreshCw } from 'lucide-react';
import { getGeminiResponse } from '../utils/api';
import { userStats, analyticsData } from '../data/mockData';

export default function MotivationInsights() {
  const [insight, setInsight] = useState('');
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    setLoading(true);

    // Generate personalized insight
    const progressContext = Object.entries(analyticsData)
      .map(([subject, data]) => `${subject}: ${data.progress}% progress, ${data.averageScore}% avg score`)
      .join(', ');

    const insightPrompt = `Based on this student's progress: ${progressContext}. They have ${userStats.totalXP} XP, a ${userStats.streak}-day streak, and completed ${userStats.completedLessons} lessons. Generate a brief, encouraging personalized study insight (2-3 sentences max) that highlights their strengths and suggests one area to focus on.`;

    const insightResponse = await getGeminiResponse(insightPrompt);
    setInsight(insightResponse.error || insightResponse.text || 'Keep up the great work! You\'re making excellent progress in your studies.');

    // Generate motivational quote
    const quotePrompt = 'Generate a short, inspiring motivational quote about learning and education (1 sentence, without quotes).';
    const quoteResponse = await getGeminiResponse(quotePrompt);
    setQuote(quoteResponse.error || quoteResponse.text || 'Every expert was once a beginner.');

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Brain className="w-6 h-4 text-secondary-400" />
        Daily Insights & Motivation
      </h2>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-5 border border-primary-200"
        >
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 mb-2">Your Personalized Insight</h3>
              {loading ? (
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                </div>
              ) : (
                <p className="text-gray-700 leading-relaxed">{insight}</p>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl p-5 border border-secondary-200"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
              <Quote className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 mb-2">Motivational Quote</h3>
              {loading ? (
                <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
              ) : (
                <p className="text-gray-700 italic leading-relaxed">"{quote}"</p>
              )}
            </div>
          </div>
        </motion.div>

        <button
          onClick={loadInsights}
          disabled={loading}
          className="w-full py-2.5 bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-lg font-medium hover:from-primary-800 hover:to-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md border border-secondary-400/40"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Generating...' : 'Refresh Insights'}
        </button>
      </div>
    </motion.div>
  );
}


import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const footerContent = {
  '/': {
    title: 'Study Tips & Strategies',
    tips: [
      { icon: '📚', title: 'Active Recall', tip: 'Test yourself regularly instead of just re-reading notes.' },
      { icon: '🧠', title: 'Spaced Repetition', tip: 'Review material at increasing intervals for better retention.' },
      { icon: '🎯', title: 'Set Clear Goals', tip: 'Break down large topics into smaller, manageable chunks.' },
    ],
  },
  '/analytics': {
    title: 'Analytics Tips',
    tips: [
      { icon: '📊', title: 'Track Progress', tip: 'Monitor your performance trends to identify strengths and areas for improvement.' },
      { icon: '📈', title: 'Set Targets', tip: 'Use analytics to set realistic goals based on your current performance levels.' },
      { icon: '🎓', title: 'Focus Areas', tip: 'Identify subjects that need more attention and allocate study time accordingly.' },
    ],
  },
  '/courses': {
    title: 'Course Learning Tips',
    tips: [
      { icon: '📖', title: 'Active Learning', tip: 'Take notes, ask questions, and apply concepts as you learn.' },
      { icon: '🔄', title: 'Regular Review', tip: 'Revisit completed chapters periodically to reinforce your understanding.' },
      { icon: '💡', title: 'Practice Problems', tip: 'Work through exercises and examples to master the material.' },
    ],
  },
  '/planner': {
    title: 'Planning Strategies',
    tips: [
      { icon: '⏰', title: 'Time Management', tip: 'Prioritize tasks by importance and deadlines to stay organized.' },
      { icon: '✅', title: 'Task Completion', tip: 'Break down assignments into smaller, actionable steps for better progress.' },
      { icon: '📅', title: 'Consistency', tip: 'Maintain a regular study schedule to build effective learning habits.' },
    ],
  },
  '/insights': {
    title: 'Motivation & Growth',
    tips: [
      { icon: '🌟', title: 'Stay Positive', tip: 'Celebrate small wins and maintain a growth mindset throughout your journey.' },
      { icon: '💪', title: 'Perseverance', tip: 'Challenges are opportunities to grow stronger and learn more effectively.' },
      { icon: '🚀', title: 'Continuous Learning', tip: 'Every day is a chance to improve and expand your knowledge.' },
    ],
  },
};

export default function PageFooter() {
  const location = useLocation();
  const content = footerContent[location.pathname] || footerContent['/'];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg mt-2"
    >
      <h2 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6 text-center">
        {content.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {content.tips.map((tip, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-primary-800/50 to-primary-700/40 rounded-xl p-4 sm:p-5 border border-secondary-400/30 text-center"
          >
            <div className="text-3xl mb-2">{tip.icon}</div>
            <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">{tip.title}</h3>
            <p className="text-xs sm:text-sm text-primary-200">{tip.tip}</p>
          </motion.div>
        ))}
      </div>
    </motion.footer>
  );
}


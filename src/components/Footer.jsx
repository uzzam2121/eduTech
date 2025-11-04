import { motion } from 'framer-motion';
import { BookOpen, Brain, Target } from 'lucide-react';

const studyTips = [
  {
    icon: BookOpen,
    title: 'Active Recall',
    tip: 'Test yourself regularly instead of just re-reading notes.',
  },
  {
    icon: Brain,
    title: 'Spaced Repetition',
    tip: 'Review material at increasing intervals for better retention.',
  },
  {
    icon: Target,
    title: 'Set Clear Goals',
    tip: 'Break down large topics into smaller, manageable chunks.',
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 shadow-lg mt-6"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
        Study Tips & Strategies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {studyTips.map((tip, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 border border-blue-100 text-center"
          >
            <tip.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-800 mb-2">{tip.title}</h3>
            <p className="text-sm text-gray-600">{tip.tip}</p>
          </motion.div>
        ))}
      </div>
    </motion.footer>
  );
}


import { motion } from 'framer-motion';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

const pageVariants = {
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
  exit: { opacity: 0, x: 20 },
};

export default function Analytics() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-3 sm:mb-4 md:mb-6 lg:mb-8 px-1"
      >
        Learning Analytics
      </motion.h1>
      <AnalyticsDashboard />
    </motion.div>
  );
}


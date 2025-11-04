import { motion } from 'framer-motion';
import GamificationCard from '../components/GamificationCard';
import AITutorChat from '../components/AITutorChat';
import Header from '../components/Header';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

export default function Home() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen pb-2"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="mb-4 sm:mb-6">
        <Header />
      </motion.div>

      {/* Main Content - Better Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-2">
        {/* AI Chat - Above on mobile, Left Sidebar on desktop */}
        <motion.div
          variants={itemVariants}
          className="order-1 lg:order-1"
        >
          <AITutorChat />
        </motion.div>

        {/* Progress Card - Below on mobile, Main Content on desktop */}
        <motion.div
          variants={itemVariants}
          className="order-2 lg:order-2"
        >
          <GamificationCard />
        </motion.div>
      </div>
    </motion.div>
  );
}

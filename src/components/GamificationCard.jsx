import { motion } from 'framer-motion';
import { Trophy, Flame, Award, Star } from 'lucide-react';
import { userStats } from '../data/mockData';

export default function GamificationCard() {
  const xpForNextLevel = 500;
  const xpProgress = (userStats.totalXP % xpForNextLevel / xpForNextLevel) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
      whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="glass rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-lg hover:shadow-2xl transition-shadow flex flex-col h-[500px] sm:h-[calc(100vh-260px)] sm:max-h-[600px]"
    >
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2 flex items-center gap-2"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Trophy className="w-6 h-4 text-secondary-400" />
        </motion.div>
        Your Progress
      </motion.h2>
      
      <div className="space-y-2 sm:space-y-3 flex-1 flex flex-col overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-2">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm font-medium text-primary-200"
            >
              Level {userStats.currentLevel}
            </motion.span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="text-sm font-bold text-secondary-300 bg-secondary-400/20 px-2 py-1 rounded border border-secondary-400/40"
            >
              {userStats.totalXP} XP
            </motion.span>
          </div>
                <div className="w-full bg-primary-900/70 rounded-full h-2.5 sm:h-3 overflow-hidden shadow-inner border border-primary-500/30">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1.5, ease: [0.6, -0.05, 0.01, 0.99], delay: 0.5 }}
              className="h-full bg-gradient-to-r from-secondary-700 via-secondary-600 to-secondary-700 rounded-full relative overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary-600/20 to-transparent"
              />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xs text-primary-200 mt-0.5"
          >
            {xpForNextLevel - (userStats.totalXP % xpForNextLevel)} XP to Level {userStats.currentLevel + 1}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-center gap-4 pt-2 border-t border-secondary-400/20"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            >
              <Flame className="w-5 h-5 text-secondary-400" />
            </motion.div>
            <div>
              <p className="text-xs text-primary-200">Streak</p>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                className="text-lg font-bold text-secondary-300"
              >
                {userStats.streak} days 🔥
              </motion.p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="pt-2"
        >
          <p className="text-sm font-medium text-white mb-2 flex items-center gap-2">
            <Award className="w-4 h-4" />
            Badges
          </p>
          <div className="flex flex-wrap gap-2">
            {userStats.badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm cursor-pointer transition-all ${
                  badge.earned
                    ? 'bg-gradient-to-r from-secondary-700/30 to-secondary-600/20 border border-secondary-700 shadow-md text-white'
                    : 'bg-primary-900/50 border border-primary-600/30 opacity-50 text-primary-300'
                }`}
              >
                <motion.span
                  animate={badge.earned ? { rotate: [0, 15, -15, 0] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  {badge.icon}
                </motion.span>
                <span className={badge.earned ? 'font-medium text-white' : 'text-primary-200'}>
                  {badge.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}


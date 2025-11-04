import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { studyPlanner } from '../data/mockData';

const priorityColors = {
  high: 'bg-red-100 text-red-700 border-red-300',
  medium: 'bg-secondary-100 text-secondary-700 border-secondary-300',
  low: 'bg-green-100 text-green-700 border-green-300',
};

const typeIcons = {
  quiz: '📝',
  reading: '📖',
  assignment: '📄',
  exam: '📋',
  review: '📊',
};

export default function StudyPlanner() {
  const handleComplete = (id) => {
    // In a real app, this would update the state
    console.log(`Task ${id} completed`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Calendar className="w-6 h-4 text-secondary-400" />
        Daily Study Planner
      </h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            Today's Tasks
          </h3>
          <div className="space-y-3">
            {studyPlanner.today.map((task) => (
              <motion.div
                key={task.id}
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleComplete(task.id)}
                    className="mt-1 flex-shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 hover:text-green-500 transition-colors" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xl flex-shrink-0">{typeIcons[task.type]}</span>
                        <h4 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{task.title}</h4>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${priorityColors[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        {task.time}
                      </span>
                      <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                        {task.subject}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-secondary-500" />
            Upcoming
          </h3>
          <div className="space-y-3">
            {studyPlanner.upcoming.map((task) => (
              <motion.div
                key={task.id}
                whileHover={{ scale: 1.01 }}
                className="bg-gradient-to-r from-secondary-50 to-white rounded-xl p-4 border border-secondary-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-1">{typeIcons[task.type]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{task.title}</h4>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${priorityColors[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="whitespace-nowrap">{task.date} • {task.time}</span>
                      </span>
                      <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                        {task.subject}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}


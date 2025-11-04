import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, BookOpen } from 'lucide-react';
import { analyticsData, subjects } from '../data/mockData';

const COLORS = ['#FF9933', '#ffad33', '#ffc266', '#ffd699', '#ffebcc'];

export default function AnalyticsDashboard() {
  const chartData = subjects.map((subject) => ({
    subject,
    progress: analyticsData[subject].progress,
    score: analyticsData[subject].averageScore,
  }));

  const pieData = subjects.map((subject) => ({
    name: subject,
    value: analyticsData[subject].lessonsCompleted,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-4 text-secondary-400" />
        Learning Analytics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        {subjects.map((subject) => (
          <motion.div
            key={subject}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl p-4 border border-secondary-200"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-secondary-900">{subject}</h3>
              <BookOpen className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-secondary-700">Progress</span>
                  <span className="font-bold text-secondary-700">{analyticsData[subject].progress}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${analyticsData[subject].progress}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-secondary-700 to-secondary-600 rounded-full"
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-secondary-700">
                <span>Avg Score: {analyticsData[subject].averageScore}%</span>
                <span>{analyticsData[subject].lessonsCompleted} lessons</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Progress by Subject</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffd699" />
              <XAxis dataKey="subject" stroke="#FF9933" tick={{ fontSize: 10 }} />
              <YAxis stroke="#FF9933" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff5e6',
                  border: '1px solid #FF9933',
                  borderRadius: '8px',
                  color: '#994d00',
                }}
              />
              <Bar dataKey="progress" fill="#FF9933" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Lessons Completed</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={60}
                fill="#FF9933"
                dataKey="value"
                labelStyle={{ fill: '#994d00', fontSize: '10px', fontWeight: 'bold' }}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff5e6',
                  border: '1px solid #FF9933',
                  borderRadius: '8px',
                  color: '#994d00',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}


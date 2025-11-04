import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Filter, Search, X, CheckCircle2, Circle, Play } from 'lucide-react';
import { courses, subjects } from '../data/mockData';

export default function CourseLibrary() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [openChapter, setOpenChapter] = useState(null); // { courseId, chapter }

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((course) => {
    const matchesSubject = selectedSubject === 'All' || course.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;
    const matchesSearch =
      searchQuery === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSubject && matchesDifficulty && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-bold text-secondary-600 flex items-center gap-2">
          <BookOpen className="w-6 h-4 text-secondary-600" />
          Course Library
        </h2>

        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-0 w-full sm:min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-black" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-secondary-50 border border-secondary-300 rounded-lg text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-black" />
          <span className="text-sm font-medium text-black">Filters:</span>
        </div>
        
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="px-3 py-1.5 bg-secondary-50 border border-secondary-300 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-secondary-500"
        >
          <option value="All">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="px-3 py-1.5 bg-secondary-50 border border-secondary-300 rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-secondary-500"
        >
          {difficulties.map((difficulty) => (
            <option key={difficulty} value={difficulty}>
              {difficulty}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCourses.map((course) => (
          <motion.div
            key={course.id}
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-4 sm:p-5 border border-blue-100 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">{course.icon}</div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                course.difficulty === 'Beginner'
                  ? 'bg-green-100 text-green-700'
                  : course.difficulty === 'Intermediate'
                  ? 'bg-secondary-100 text-secondary-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {course.difficulty}
              </span>
            </div>

            <h3 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">{course.title}</h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">{course.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-2 sm:mb-3">
              <span>{course.subject}</span>
              <span>{course.duration}</span>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-primary-200">Progress</span>
                <span className="font-semibold text-secondary-400">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-secondary-700 to-secondary-600 rounded-full"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <span className="text-sm font-semibold text-secondary-600">
                +{course.xpReward} XP
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}
                  className="px-3 sm:px-4 py-1.5 bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-primary-800 hover:to-primary-700 transition-all flex items-center gap-1.5 sm:gap-2 shadow-md border border-secondary-400/30"
              >
                <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Continue</span>
                <span className="sm:hidden">Go</span>
              </motion.button>
            </div>

            {/* Expanded Chapter View */}
            <AnimatePresence>
              {expandedCourse === course.id && course.chapters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      Course Chapters ({course.currentChapter || 0}/{course.totalChapters || 0})
                    </h4>
                    <button
                      onClick={() => setExpandedCourse(null)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {course.chapters.map((chapter, index) => {
                      const isNext = chapter.isNext;
                      const isCompleted = chapter.completed;
                      
                      return (
                        <motion.div
                          key={chapter.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: 1.02, x: 4 }}
                          className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                            isNext
                              ? 'bg-blue-50 border-blue-400 shadow-md'
                              : isCompleted
                              ? 'bg-green-50 border-green-200'
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-700">
                                  Chapter {chapter.id}: {chapter.title}
                                </span>
                                {isNext && (
                                  <span className="px-2 py-0.5 bg-primary-700 text-secondary-400 text-xs rounded-full font-medium border border-secondary-400/30">
                                    Next
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                  
                  {course.chapters.find(ch => ch.isNext) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3 bg-gradient-to-r from-primary-800/50 to-primary-700/40 rounded-lg border border-secondary-400/30"
                    >
                      <p className="text-sm text-primary-100">
                        <span className="font-semibold">Next up:</span>{' '}
                        {course.chapters.find(ch => ch.isNext)?.title}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          const nextChapter = course.chapters.find(ch => ch.isNext);
                          if (nextChapter) {
                            setOpenChapter({ course, chapter: nextChapter });
                          }
                        }}
                        className="mt-2 px-4 py-2 bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-lg text-sm font-medium hover:from-primary-800 hover:to-primary-700 transition-all w-full shadow-md border border-secondary-400/40"
                      >
                        Start Next Chapter
                      </motion.button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No courses found matching your filters.</p>
        </div>
      )}

      {/* Chapter View Modal */}
      <AnimatePresence>
        {openChapter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setOpenChapter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col m-2 sm:m-0"
            >
              {/* Header with Close Button */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  <span className="text-2xl sm:text-3xl flex-shrink-0">{openChapter.course.icon}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 truncate">
                      {openChapter.course.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">
                      Chapter {openChapter.chapter.id}: {openChapter.chapter.title}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenChapter(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0 ml-2"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                </button>
              </div>

              {/* Chapter Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                <div className="max-w-3xl mx-auto">
                  <div className="mb-4 sm:mb-6">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-3 sm:mb-4">
                      {openChapter.chapter.title}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                      Chapter {openChapter.chapter.id} of {openChapter.course.totalChapters} • {openChapter.course.subject}
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                    {getChapterContent(openChapter.chapter.title, openChapter.course.subject)}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Helper function to generate chapter content based on title and subject
function getChapterContent(chapterTitle, subject) {
  const content = {
    'Factoring Techniques': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Introduction</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          Factoring is one of the most fundamental skills in algebra. It allows us to break down complex expressions into simpler components, making equations easier to solve and understand.
        </p>
        <p className="mb-3 sm:mb-4">
          In this chapter, we will explore various factoring techniques including:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Factoring by grouping</li>
          <li>Factoring trinomials</li>
          <li>Difference of squares</li>
          <li>Perfect square trinomials</li>
        </ul>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Understanding Factors</h3>
        <p>
          A factor is a number or expression that divides evenly into another number or expression. For example, the factors of 12 are 1, 2, 3, 4, 6, and 12.
        </p>
      </>
    ),
    'Quantum States and Superposition': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Introduction to Quantum States</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          Quantum states represent the condition of a quantum system. Unlike classical physics, quantum systems can exist in multiple states simultaneously through a phenomenon called superposition.
        </p>
        <p className="mb-3 sm:mb-4">
          In quantum mechanics, particles don't have definite properties until they are measured. Instead, they exist in a superposition of all possible states.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Key Concepts</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Wave functions and probability amplitudes</li>
          <li>Quantum superposition principle</li>
          <li>Measurement and wave function collapse</li>
          <li>Quantum entanglement</li>
        </ul>
        <p>
          The famous Schrödinger's cat thought experiment illustrates how quantum superposition extends to macroscopic scales in theory.
        </p>
      </>
    ),
    'Ancient Greece': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">The Birth of Western Civilization</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          Ancient Greece is often called the cradle of Western civilization. From roughly 800 BCE to 146 BCE, Greek culture flourished, producing remarkable achievements in philosophy, art, science, and governance.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Major Periods</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Archaic Period (800-500 BCE): Foundation of city-states</li>
          <li>Classical Period (500-323 BCE): Golden Age of Athens</li>
          <li>Hellenistic Period (323-146 BCE): Spread of Greek culture</li>
        </ul>
        <p className="mb-3 sm:mb-4">
          Greek city-states, particularly Athens and Sparta, developed unique political systems that influenced modern democracy.
        </p>
        <p>
          Greek philosophy, with figures like Socrates, Plato, and Aristotle, laid the foundations for Western thought.
        </p>
      </>
    ),
    'Publishing Your Work': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Sharing Your Writing with the World</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          Publishing is the final step in the creative writing process. It's about sharing your unique voice and stories with readers who will connect with your words.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Publishing Options</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Traditional publishing through literary agents</li>
          <li>Self-publishing platforms</li>
          <li>Online literary magazines and journals</li>
          <li>Blogging and personal websites</li>
        </ul>
        <p className="mb-3 sm:mb-4">
          Each publishing path has its advantages. Traditional publishing offers prestige and marketing support, while self-publishing gives you complete creative control.
        </p>
        <p>
          Remember, every published author started with a first draft. Your voice matters, and there are readers waiting to discover your stories.
        </p>
      </>
    ),
    'Italian Renaissance Masters': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">The Great Masters</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          The Italian Renaissance produced some of history's most celebrated artists, whose works continue to inspire and captivate audiences today.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Legendary Artists</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Leonardo da Vinci (1452-1519): The Renaissance Man</li>
          <li>Michelangelo (1475-1564): Master of Sculpture and Painting</li>
          <li>Raphael (1483-1520): The Prince of Painters</li>
          <li>Donatello (1386-1466): Pioneer of Renaissance Sculpture</li>
        </ul>
        <p className="mb-3 sm:mb-4">
          These artists revolutionized techniques such as perspective, chiaroscuro (light and shadow), and sfumato (soft blending), creating more realistic and emotionally expressive art.
        </p>
        <p>
          Their mastery of human anatomy, combined with classical ideals, created works that balanced beauty, science, and spirituality.
        </p>
      </>
    ),
    'Derivatives - Basics': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Understanding Derivatives</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          The derivative is one of the most powerful concepts in calculus. It measures the rate at which a function changes at any given point, making it essential for understanding motion, optimization, and change.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">What is a Derivative?</h3>
        <p className="mb-3 sm:mb-4">
          Geometrically, the derivative represents the slope of the tangent line to a curve at a specific point. If f(x) is a function, its derivative f'(x) tells us how steep the curve is at point x.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Basic Rules</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Power Rule: If f(x) = xⁿ, then f'(x) = nxⁿ⁻¹</li>
          <li>Constant Rule: The derivative of a constant is zero</li>
          <li>Sum Rule: (f + g)' = f' + g'</li>
          <li>Product Rule: (fg)' = f'g + fg'</li>
        </ul>
        <p>
          Derivatives have countless real-world applications, from calculating velocity and acceleration in physics to finding maximum profit in economics.
        </p>
      </>
    ),
    'Functional Groups': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Introduction to Functional Groups</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          Functional groups are specific groups of atoms within molecules that determine the chemical properties and reactivity of organic compounds. Understanding functional groups is crucial for predicting how organic molecules will behave.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Common Functional Groups</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>Hydroxyl group (-OH): Found in alcohols</li>
          <li>Carbonyl group (C=O): Found in aldehydes and ketones</li>
          <li>Carboxyl group (-COOH): Found in carboxylic acids</li>
          <li>Amino group (-NH₂): Found in amines</li>
        </ul>
        <p className="mb-3 sm:mb-4">
          Each functional group imparts specific chemical properties. For example, hydroxyl groups make compounds more polar and able to form hydrogen bonds.
        </p>
        <p>
          Recognizing functional groups allows chemists to predict reactivity, solubility, and biological activity of organic compounds.
        </p>
      </>
    ),
    'King Lear': (
      <>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Shakespeare's Tragic Masterpiece</h3>
        <p className="text-base sm:text-lg mb-3 sm:mb-4">
          "King Lear" is one of Shakespeare's most powerful tragedies, exploring themes of family, power, madness, and the nature of human suffering. Written around 1605-1606, it remains one of the most performed and studied of all Shakespeare's plays.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Plot Overview</h3>
        <p className="mb-3 sm:mb-4">
          The play tells the story of King Lear, who decides to divide his kingdom among his three daughters based on their declarations of love for him. This decision leads to tragedy as familial bonds are tested and broken.
        </p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Key Themes</h3>
        <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
          <li>The complexity of parent-child relationships</li>
          <li>Blindness and insight (both literal and metaphorical)</li>
          <li>Madness and sanity</li>
          <li>Justice and injustice</li>
        </ul>
        <p>
          "King Lear" challenges audiences to consider what it means to be human, to love, and to rule, making it as relevant today as it was over 400 years ago.
        </p>
      </>
    ),
  };

  return content[chapterTitle] || (
    <>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Welcome to {chapterTitle}</h3>
      <p className="text-base sm:text-lg mb-3 sm:mb-4">
        This chapter will explore important concepts in {subject}. Let's begin our learning journey together.
      </p>
      <p className="mb-4">
        In this chapter, you'll learn about key principles, theories, and applications related to {chapterTitle.toLowerCase()}.
      </p>
      <p>
        Take your time to understand each concept, and don't hesitate to review previous material if needed. Learning is a process, and every step forward is progress.
      </p>
    </>
  );
}

